// src/kit/burg/world.ts — GEMEINSAM (Nashornalarm, Alte Mauern). Basis bauen und verteidigen: Siedler, Rohstoffe, Gebäude mit Stufen, Türme, Gegner.
// Das Spiel liefert Tabellen (Defs), eine Karte (Land) und seine eigenen Regeln als Unterklasse von World.
import { driver, type Level, type Match, type Seat } from "../rooms";
import { downhill, FAR, type Land, pack, SHUT, solid, spread, T } from "./land";

export const TICK_RATE = 15;
/** Rohstoffe in der Reihenfolge von Defs.goods, z. B. [Gold, Holz] */
export type Goods = number[];
export type Way = "pfeil" | "wucht" | "magie";
export type Shot = {
  way: Way; dmg: number; range: number; every: number;
  /** Kacheln je Sekunde, 0 = trifft sofort */
  speed: number;
  /** Halbmesser der Wirkung um den Einschlag */
  splash?: number;
  /** Rest-Tempo und Dauer */
  slow?: [number, number];
  /** Schaden je Sekunde und Dauer */
  burn?: [number, number];
  /** Springt auf so viele weitere Gegner über */
  chain?: number;
  /** Trifft fliegende Gegner nicht */
  ground?: boolean;
  /** Betäubt so viele Sekunden. Danach ist der Gegner eine Weile unempfindlich */
  stun?: number;
  /** Schießt auf so viele Ziele zugleich */
  multi?: number;
  /** Trifft alles in Reichweite auf einmal, ohne Geschoss */
  pulse?: boolean;
};
export type BuildDef = {
  id: string; name: string; text: string; size: 1 | 2;
  /** Wozu es gut ist, in zwei, drei Wörtern fürs Baumenü */
  short?: string;
  /** Je Stufe. cost[0] = Bau, cost[1] = Ausbau auf Stufe 2 … */
  hp: number[]; cost: Goods[]; secs: number;
  shot?: Shot[];
  /** Rohstoffe je Sekunde und Stufe */
  make?: Goods[];
  /** Muss auf einer Goldader stehen */
  vein?: boolean;
  /** Die Ader wird nie leer */
  deep?: boolean;
  /** Ausbaupfade: Auf der letzten Stufe wird das Gebäude zu einem von diesen. cost[0] dort ist der Preis dafür */
  into?: string[];
  /** Entsteht nur als Ausbaupfad aus diesem Gebäude, steht nicht im Baumenü */
  from?: string;
  /** Stärkt Türme im Umkreis, Zuschlag je Stufe (0.1 = 10 %). Von mehreren zählt die beste */
  aura?: { reach: number; dmg?: number[]; rate?: number[]; range?: number[] };
  /** Muss auf einem festen Bauplatz stehen */
  socket?: boolean;
  /** Holt Rohstoffe aus Kacheln dieser Art im Umkreis, bis sie leer sind */
  take?: { tile: T; good: number; rate: number[]; reach: number };
  /** Flickt Gebäude im Umkreis: Anteil der Haltbarkeit je Sekunde */
  mend?: { share: number[]; reach: number };
  /** Lockt Gegner aus diesem Umkreis an */
  lure?: number;
  /** Schaden für jeden, der dagegen läuft */
  thorns?: number[];
  /** So viel schneller schießen die Türme des Besitzers, je Stufe */
  drill?: number[];
  /** Erst möglich, wenn man dieses Gebäude hat */
  need?: string;
  most?: number;
  /** Nicht im Baumenü */
  hidden?: boolean;
};
export type MobDef = {
  id: string; name: string; hp: number; speed: number; size: number;
  /** Schaden an Gebäuden je Stoß */
  dmg: number; every: number;
  gold: number;
  /** Herzen, die ein Treffer kostet */
  bite: number;
  soft?: Partial<Record<Way, number>>;
  fly?: boolean; big?: boolean; boss?: boolean;
};
export type Tech = { id: string; name: string; text: string; cost: Goods[] };
export type Defs = { goods: string[]; start: Goods; builds: BuildDef[]; mobs: MobDef[]; techs: Tech[]; /** Vorrat je Baum, Ader, Schutthaufen */ store: Partial<Record<number, number>> };

export type Build = { id: number; k: number; x: number; y: number; lv: number; hp: number; max: number; who: number; /** Restzeit von Bau oder Ausbau */ left: number; ready: boolean; cd: number; spent: Goods; /** Ausbaupfad, der gerade entsteht, -1 = keiner */ next: number; /** Vorrat der Ader */ stock: number };
export type Mob = { id: number; k: number; x: number; y: number; a: number; hp: number; max: number; power: number; speed: number; slow: number; slowFor: number; burn: number; burnFor: number; burnBy: number; stun: number; cd: number; /** So lange nicht zu betäuben */ numb: number; goal: number; /** Anlauf: Restzeit und Richtung */ dash: number; dashCd: number; seen: number; act: number };
export type Order = [k: number, x: number, y: number];
export type Hero = {
  x: number; y: number; a: number; ix: number; iy: number;
  hp: number; /** 0 = dabei, sonst spielabhängig gefangen oder am Boden */ out: number; safe: number;
  run: number; runCd: number;
  way: Int32Array | null; to: number; job: number; queue: Order[]; act: number; busy: number;
  goods: Goods; tech: number[]; kills: number; falls: number; rescues: number; earned: number; built: number; /** Denkpause des Computers */ think: number; memo: Record<string, number>;
};
type Flying = { left: number; id: number; x: number; y: number; shot: Shot; who: number; mult: number };

/** Herz-Erholung, Reichweite beim Bauen und Arbeiten in Kacheln */
export const REACH = 3.4, HANDS = 1.75, HEARTS = 3, RUN_SECONDS = 2, RUN_PAUSE = 11, QUEUE = 40, TRADE = [60, 40], GIFT = 50;
const WALK = 4.1, CLIMB = 0.55;
const num = (v: unknown, lo: number, hi: number) => { const n = Number(v); return Number.isFinite(n) ? Math.max(lo, Math.min(hi, n)) : 0; };
const r2 = (v: number) => Math.round(v * 50) / 50;

/** Darf hier gebaut werden? Gilt am Server und für die Vorschau am Handy */
export function fits(land: Pick<Land, "w" | "h" | "tiles" | "veins" | "sockets">, taken: (cell: number) => boolean, d: BuildDef, x: number, y: number): boolean {
  if (!Number.isInteger(x) || !Number.isInteger(y) || x < 1 || y < 1 || x + d.size >= land.w || y + d.size >= land.h) return false;
  if (d.vein && !land.veins.some(([vx, vy]) => vx === x && vy === y)) return false;
  const on = land.sockets.some(([sx, sy]) => x < sx + 2 && x + d.size > sx && y < sy + 2 && y + d.size > sy);
  if (d.socket ? !land.sockets.some(([sx, sy]) => sx === x && sy === y) : on) return false;
  for (let i = 0; i < d.size * d.size; i++) {
    const c = (y + Math.floor(i / d.size)) * land.w + x + (i % d.size), t = land.tiles[c];
    if (taken(c) || (d.vein ? t !== T.Vein : solid(t) || t === T.Mud)) return false;
  }
  return true;
}
/** Angetippte Kachel → linke obere Ecke. Goldminen rasten auf der Ader ein */
export function snap(land: Pick<Land, "veins" | "sockets">, d: BuildDef, tx: number, ty: number): [number, number] {
  if (d.vein || d.socket) { const v = (d.vein ? land.veins : land.sockets).find(([x, y]) => tx >= x - 1 && tx <= x + 2 && ty >= y - 1 && ty <= y + 2); if (v) return [v[0], v[1]]; }
  return [Math.floor(tx - (d.size - 1) / 2), Math.floor(ty - (d.size - 1) / 2)];
}
export const price = (d: BuildDef, lv: number, factor = 1): Goods | null => d.cost[lv]?.map((v) => Math.round(v * factor)) ?? null;
export const canPay = (have: Goods, cost: Goods) => cost.every((v, i) => (have[i] ?? 0) >= v);

export abstract class World implements Match {
  over = false; win = false;
  time = 0;
  readonly heroes: Hero[] = [];
  readonly mobs = new Map<number, Mob>();
  readonly builds = new Map<number, Build>();
  /** Gebäude je Kachel, 0 = frei */
  readonly at: Int32Array;
  readonly cost: Int16Array;
  /** Wie cost, aber Lücken zwischen zwei Hindernissen sind für die Großen zu schmal */
  readonly costBig: Int16Array;
  protected readonly dt = 1 / TICK_RATE;
  protected ev: (string | number)[][] = [];
  private gone: Record<string, number> = {};
  private readonly stock = new Map<number, number>();
  private flying: Flying[] = [];
  private ids = 1; private drums: Build[] = [];
  private stale = true; private freshFor = 0;
  /** So viel Umweg (Zehntel-Kacheln) ist ein Punkt Haltbarkeit wert */
  protected grit = 1.1;

  constructor(protected readonly seats: readonly Seat[], readonly defs: Defs, readonly land: Land, protected readonly rnd: () => number) {
    this.at = new Int32Array(land.w * land.h);
    this.cost = new Int16Array(land.w * land.h); this.costBig = new Int16Array(land.w * land.h);
    seats.forEach((_, i) => {
      const [x, y] = land.starts[i % land.starts.length];
      this.heroes.push({ x, y, a: i, ix: 0, iy: 0, hp: HEARTS, out: 0, safe: 3, run: 0, runCd: 0, way: null, to: -1, job: -1, queue: [], act: 0, busy: 0, goods: [...defs.start], tech: defs.techs.map(() => 0), kills: 0, falls: 0, rescues: 0, earned: 0, built: 0, think: i * 0.13, memo: {} });
    });
    this.reroute();
  }

  // ---------- Vom Spiel zu füllen ----------
  /** Wellen, Sieg, Niederlage */
  protected abstract rules(): void;
  /** Ein Schritt eines Gegners. Meist: Ziel wählen, dann march() */
  protected abstract move(m: Mob): void;
  /** Der Computer spielt für diesen Platz */
  protected abstract play(h: Hero, i: number, level: Level): void;
  protected abstract extra(): object;
  /** Schaden, Reichweite, Takt eines Turms, z. B. durch Forschung oder Standort */
  protected boost(_b: Build): { dmg: number; range: number; rate: number } { return { dmg: 1, range: 1, rate: 1 }; }
  protected yieldOf(_b: Build): number { return 1; }
  protected tough(_who: number, _k: number): number { return 1; }
  protected priceFactor(_h: Hero, _k: number, _x: number, _y: number): number { return 1; }
  protected mayBuild(_h: Hero, _k: number, _x: number, _y: number): boolean { return true; }
  protected walk(_h: Hero): number { return 1; }
  protected razed(_b: Build): void {}
  protected slain(_m: Mob, _who: number): void {}
  protected done(_b: Build): void {}
  protected command(_h: Hero, _i: number, _m: Record<string, unknown>): void {}

  // ---------- Hilfen ----------
  cell(x: number, y: number): number { return Math.max(0, Math.min(this.land.h - 1, Math.floor(y))) * this.land.w + Math.max(0, Math.min(this.land.w - 1, Math.floor(x))); }
  kind(id: string): number { return this.defs.builds.findIndex((b) => b.id === id); }
  def(b: Build): BuildDef { return this.defs.builds[b.k]; }
  mid(b: Build): [number, number] { const s = this.def(b).size / 2; return [b.x + s, b.y + s]; }
  /** Gebäude dieses Spielers, auf Wunsch nur einer Art samt ihren Ausbaupfaden */
  own(i: number, id?: string): Build[] { const k = id === undefined ? -1 : this.kind(id), out: Build[] = []; for (const b of this.builds.values()) if (b.who === i && (k < 0 || b.k === k || this.def(b).from === id)) out.push(b); return out; }
  taken = (c: number): boolean => this.at[c] !== 0;
  fits(k: number, x: number, y: number): boolean { return fits(this.land, this.taken, this.defs.builds[k], x, y); }
  earn(i: number, good: number, n: number): void { const h = this.heroes[i]; if (!h) return; h.goods[good] = Math.min(999999, h.goods[good] + n); if (good === 0) h.earned += n; }
  protected tell(...e: (string | number)[]): void { this.ev.push(e); }

  // ---------- Wege ----------
  private reroute(): void {
    const { w, h, tiles } = this.land;
    for (let c = 0; c < w * h; c++) {
      const t = tiles[c], x = c % w, edge = !x || x === w - 1 || c < w || c >= w * (h - 1);
      if (edge || solid(t)) { this.cost[c] = -1; if (!this.at[c] || t !== T.Vein) continue; }
      const b = this.at[c] ? this.builds.get(this.at[c]) : undefined;
      this.cost[c] = b ? Math.round(Math.min(1500, SHUT + b.hp * this.grit)) : t === T.Mud ? 8 : 0;
    }
    // Die Großen zwängen sich nicht durch Lücken von einer Kachel: Dort zählt das Gebäude daneben
    for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) {
      const c = y * w + x, v = this.cost[c];
      this.costBig[c] = v;
      if (v < 0 || v >= SHUT) continue;
      const shut = (n: number) => { const q = this.cost[n]; return q < 0 ? 300 : q >= SHUT ? q : 0; };
      const tight = Math.max(Math.min(shut(c - 1), shut(c + 1)), Math.min(shut(c - w), shut(c + w)));
      if (tight && this.beside(c)) this.costBig[c] = Math.min(1500, tight);
    }
    this.stale = false; this.freshFor = 1; this.stroll = null;
  }
  private beside(c: number): number { const w = this.land.w; return this.at[c - 1] || this.at[c + 1] || this.at[c - w] || this.at[c + w]; }
  dirty(): void { this.stale = true; }
  field(goals: readonly number[], big: boolean, out?: Int32Array): Int32Array { return spread(this.land.w, this.land.h, goals, big ? this.costBig : this.cost, out); }

  // ---------- Takt ----------
  step(): void {
    if (this.over) return;
    this.time += this.dt;
    this.freshFor -= this.dt;
    if (this.stale || this.freshFor <= 0) this.reroute();
    const now = Date.now();
    this.heroes.forEach((h, i) => {
      const seat = this.seats[i], level = seat ? driver(seat, now) : 2;
      if (level) { h.think -= this.dt; if (h.think <= 0) { h.think = [0, 1.3, 0.8, 0.45][level]; this.play(h, i, level); } }
      this.stepHero(h, i);
    });
    this.drums = [...this.builds.values()].filter((b) => b.ready && this.def(b).aura);
    for (const b of [...this.builds.values()]) this.stepBuild(b);
    this.land_shots();
    this.stepMobs();
    this.rules();
  }

  private stepHero(h: Hero, i: number): void {
    const dt = this.dt;
    h.safe = Math.max(0, h.safe - dt); h.run = Math.max(0, h.run - dt); h.runCd = Math.max(0, h.runCd - dt);
    h.act = 0;
    if (h.out) return;
    if (h.hp < HEARTS) h.hp = Math.min(HEARTS, h.hp + dt / 14);
    const stick = Math.hypot(h.ix, h.iy);
    let dx = 0, dy = 0;
    if (stick > 0.15) { const k = Math.min(1, stick) / stick; dx = h.ix * k; dy = h.iy * k; h.way = null; h.job = -1; }
    else {
      // Ohne Stick: erst Bauaufträge, dann das angetippte Ziel
      const o = h.queue[0];
      if (o && !h.way && Math.hypot(o[1] + 0.5 - h.x, o[2] + 0.5 - h.y) > REACH) this.send(h, o[1], o[2]);
      if (h.way) {
        const c = this.cell(h.x, h.y), near = h.job >= 0 || o ? (o ? Math.hypot(o[1] + 0.5 - h.x, o[2] + 0.5 - h.y) < REACH - 0.6 : this.near(h, h.job) < HANDS - 0.35) : false, n = near ? -1 : downhill(h.way, this.land.w, this.land.h, c, this.cost);
        if (n < 0) h.way = null;
        else { const tx = (n % this.land.w) + 0.5 - h.x, ty = Math.floor(n / this.land.w) + 0.5 - h.y, l = Math.hypot(tx, ty) || 1; dx = tx / l; dy = ty / l; }
      }
    }
    if (dx || dy) {
      const on = this.at[this.cell(h.x, h.y)] !== 0, mud = this.land.tiles[this.cell(h.x, h.y)] === T.Mud;
      const v = WALK * this.walk(h) * (h.run > 0 ? 1.7 : 1) * (on ? CLIMB : 1) * (mud ? 0.75 : 1) * dt;
      h.a = Math.atan2(dy, dx);
      this.slide(h, dx * v, dy * v);
      h.act = 1;
    }
    this.construct(h, i);
    if (!h.act) this.labour(h, i);
  }
  /** Verschieben mit Anstoßen an festen Kacheln. Über Gebäude klettern Siedler hinweg */
  private slide(h: { x: number; y: number }, dx: number, dy: number): void {
    const R = 0.28, free = (x: number, y: number) => { for (const [ox, oy] of [[-R, -R], [R, -R], [-R, R], [R, R]]) { const c = this.cell(x + ox, y + oy); if (solid(this.land.tiles[c]) && !this.at[c]) return false; if (x + ox < 1 || y + oy < 1 || x + ox >= this.land.w - 1 || y + oy >= this.land.h - 1) return false; } return true; };
    if (!free(h.x, h.y)) { const c = this.freeCell(h.x, h.y); h.x = (c % this.land.w) + 0.5; h.y = Math.floor(c / this.land.w) + 0.5; return; }
    if (free(h.x + dx, h.y)) h.x += dx; else if (Math.abs(dy) < Math.abs(dx) * 0.6) { const s = Math.abs(dx) * 0.7; if (free(h.x + dx, h.y + s + 0.3)) h.y += s; else if (free(h.x + dx, h.y - s - 0.3)) h.y -= s; }
    if (free(h.x, h.y + dy)) h.y += dy; else if (Math.abs(dx) < Math.abs(dy) * 0.6) { const s = Math.abs(dy) * 0.7; if (free(h.x + s + 0.3, h.y + dy)) h.x += s; else if (free(h.x - s - 0.3, h.y + dy)) h.x -= s; }
  }
  /** Nächste begehbare Kachel */
  freeCell(x: number, y: number): number {
    const c0 = this.cell(x, y), w = this.land.w;
    let best = c0, near = Infinity;
    for (let c = 0; c < this.cost.length; c++) { if (this.cost[c] < 0) continue; const d = Math.hypot((c % w) + 0.5 - x, Math.floor(c / w) + 0.5 - y); if (d < near) { near = d; best = c; } }
    return best;
  }
  /** Siedler zu einer Kachel schicken. Ist sie nicht begehbar oder abgeschnitten: so nah heran wie möglich */
  send(h: Hero, tx: number, ty: number): void {
    const c = this.cell(tx, ty), { w } = this.land, from = this.cost[this.cell(h.x, h.y)] >= 0 ? this.cell(h.x, h.y) : this.freeCell(h.x, h.y), can = this.reach(from);
    let goal = c;
    if (can[c] >= FAR) { let low = Infinity; for (let y = -8; y <= 8; y++) for (let x = -8; x <= 8; x++) { const n = this.cell(tx + x, ty + y); if (can[n] >= FAR) continue; const d = Math.hypot((n % w) - (c % w), Math.floor(n / w) - Math.floor(c / w)) + can[n] * 1e-5; if (d < low) { low = d; goal = n; } } if (low === Infinity) { h.way = null; return; } }
    h.way = spread(w, this.land.h, [goal], this.walkCost());
    h.to = c;
  }
  /** Fußweg von hier zu jeder Kachel, in Zehntel-Kacheln */
  reach(from: number): Int32Array { return spread(this.land.w, this.land.h, [from], this.walkCost()); }
  private walkCost(): Int16Array { return this.stroll ??= Int16Array.from(this.cost, (v) => (v >= SHUT ? 12 : v)); }
  private stroll: Int16Array | null = null;
  private near(h: Hero, c: number): number { const x = (c % this.land.w) + 0.5, y = Math.floor(c / this.land.w) + 0.5; return Math.max(Math.abs(x - h.x), Math.abs(y - h.y)); }

  /** Erster machbarer Bauauftrag in Reichweite */
  private construct(h: Hero, i: number): void {
    h.busy = Math.max(0, h.busy - this.dt);
    if (h.busy > 0) { if (!h.act) h.act = 5; return; }
    for (let n = 0; n < h.queue.length; n++) {
      const [k, x, y] = h.queue[n], d = this.defs.builds[k];
      if (Math.hypot(x + d.size / 2 - h.x, y + d.size / 2 - h.y) > REACH + d.size / 2) continue;
      if (!this.fits(k, x, y) || !this.allowed(h, i, k, x, y)) { h.queue.splice(n--, 1); this.tell("no", i, x, y); continue; }
      const cost = price(d, 0, this.priceFactor(h, k, x, y))!;
      if (!canPay(h.goods, cost)) continue;
      // Nie einen Gegner einmauern
      if ([...this.mobs.values()].some((m) => m.x > x - 0.3 && m.x < x + d.size + 0.3 && m.y > y - 0.3 && m.y < y + d.size + 0.3)) continue;
      h.queue.splice(n, 1);
      cost.forEach((v, g) => { h.goods[g] -= v; });
      this.put(k, x, y, i, cost);
      h.built++; h.busy = 0.22;
      h.a = Math.atan2(y + d.size / 2 - h.y, x + d.size / 2 - h.x);
      return;
    }
  }
  allowed(h: Hero, i: number, k: number, x: number, y: number): boolean {
    const d = this.defs.builds[k];
    if (d.hidden || d.from || (d.need && !this.own(i, d.need).some((b) => b.ready)) || (d.most && this.own(i, d.id).length >= d.most)) return false;
    return this.mayBuild(h, k, x, y);
  }
  put(k: number, x: number, y: number, who: number, spent: Goods = [], ready = false): Build {
    const d = this.defs.builds[k], max = Math.round(d.hp[0] * this.tough(who, k)), id = this.ids++, b: Build = { id, k, x, y, lv: 0, hp: ready ? max : max * 0.35, max, who, left: ready ? 0 : d.secs, ready, cd: 0, spent: [...spent], next: -1, stock: d.vein ? this.defs.store[T.Vein] ?? Infinity : 0 };
    this.builds.set(id, b);
    for (let i = 0; i < d.size * d.size; i++) this.at[(y + Math.floor(i / d.size)) * this.land.w + x + (i % d.size)] = id;
    this.dirty(); this.stroll = null;
    this.tell("put", x, y, k);
    return b;
  }
  remove(b: Build): void {
    const d = this.def(b);
    this.builds.delete(b.id);
    for (let i = 0; i < d.size * d.size; i++) this.at[(b.y + Math.floor(i / d.size)) * this.land.w + b.x + (i % d.size)] = 0;
    this.dirty(); this.stroll = null;
  }
  /** Nächste Stufe. Auf der letzten geht es nur mit einem Ausbaupfad weiter: into ist die Nummer des Gebäudes, das daraus wird */
  upgrade(h: Hero, b: Build, into = -1): boolean {
    const d = this.def(b), to = this.defs.builds[into], path = !!to && to.from === d.id && !d.cost[b.lv + 1]; if (into >= 0 && !path) return false;
    const cost = path ? price(to, 0, this.priceFactor(h, into, b.x, b.y)) : price(d, b.lv + 1, this.priceFactor(h, b.k, b.x, b.y));
    if (!cost || !b.ready || b.left > 0 || !canPay(h.goods, cost)) return false;
    cost.forEach((v, g) => { h.goods[g] -= v; b.spent[g] = (b.spent[g] ?? 0) + v; });
    if (path) b.next = into;
    b.left = this.span(b);
    return true;
  }

  /** So lange dauert, was hier gerade gebaut wird */
  private span(b: Build): number { const d = this.def(b); return !b.ready ? d.secs : b.next >= 0 ? this.defs.builds[b.next].secs * 1.6 : d.secs * (1 + b.lv * 0.35); }

  /** Steht der Siedler still, tut er, was in Reichweite nötig ist: flicken, dann sammeln */
  private labour(h: Hero, i: number): void {
    let hurt: Build | null = null;
    for (const b of this.builds.values()) { if (!b.ready || b.hp >= b.max) continue; const [x, y] = this.mid(b); if (Math.hypot(x - h.x, y - h.y) < 2.5 && (!hurt || b.hp / b.max < hurt.hp / hurt.max)) hurt = b; }
    if (hurt) { const [x, y] = this.mid(hurt); hurt.hp = Math.min(hurt.max, hurt.hp + (14 + hurt.max * 0.022) * this.dt); h.a = Math.atan2(y - h.y, x - h.x); h.act = 4; return; }
    const w = this.land.w, ok = (c: number) => this.gather(this.land.tiles[c]) >= 0 && !this.at[c];
    if (h.job < 0 || !ok(h.job)) {
      // Der nächste Baum, notfalls ein paar Schritte weiter, wenn man gerade einen gefällt hat
      const had = h.job >= 0, far = had ? 4.5 : HANDS;
      let best = -1, low = far;
      for (let y = -5; y <= 5; y++) for (let x = -5; x <= 5; x++) { const c = this.cell(h.x + x, h.y + y); if (!ok(c)) continue; const d = this.near(h, c); if (d < low) { low = d; best = c; } }
      h.job = best;
      if (best >= 0 && low > HANDS) this.send(h, best % w, Math.floor(best / w));
    }
    if (h.job < 0 || this.near(h, h.job) > HANDS) return;
    const t = this.land.tiles[h.job], good = this.gather(t);
    h.a = Math.atan2(Math.floor(h.job / w) + 0.5 - h.y, (h.job % w) + 0.5 - h.x);
    h.act = t === T.Tree ? 2 : 3;
    this.earn(i, good, this.dig(h.job, (good ? 4 : 2) * this.dt));
  }
  /** Welcher Rohstoff aus dieser Kachel kommt, -1 = keiner */
  protected gather(t: number): number { return t === T.Vein ? 0 : t === T.Tree ? 1 : t === T.Rubble ? 2 : -1; }
  /** Nimmt höchstens n aus dem Vorrat einer Kachel. Ist er leer, wird sie frei */
  dig(c: number, n: number): number {
    const t = this.land.tiles[c], left = this.stock.get(c) ?? this.defs.store[t] ?? 0;
    if (t === T.Vein) return n;
    const got = Math.min(left, n);
    this.stock.set(c, left - got);
    if (left - got <= 0.001) { this.land.tiles[c] = T.Open; this.gone[c] = 1; this.stock.delete(c); this.dirty(); this.stroll = null; this.tell("fall", c); }
    return got;
  }

  private stepBuild(b: Build): void {
    const d = this.def(b), dt = this.dt, [x, y] = this.mid(b);
    if (b.left > 0) {
      b.left -= dt;
      if (!b.ready) b.hp = Math.min(b.max, b.hp + (b.max * 0.65 * dt) / d.secs);
      if (b.left <= 0) {
        b.left = 0;
        if (b.ready) { if (b.next >= 0) { b.k = b.next; b.lv = 0; b.next = -1; if (d.vein) b.stock = Math.max(0, b.stock) + (this.defs.store[T.Vein] ?? 0); } else b.lv++; const max = Math.round(this.def(b).hp[b.lv] * this.tough(b.who, b.k)); b.hp += max - b.max; b.max = max; this.tell("up", x, y, b.k, b.lv); this.dirty(); }
        b.ready = true;
        this.done(b);
        return;
      }
      if (!b.ready) return;
    }
    if (d.make) { const more = this.yieldOf(b); d.make[b.lv].forEach((v, g) => { if (v) { const thin = d.vein && !d.deep ? (b.stock > 0 ? 1 : 0.35) : 1; if (d.vein && !d.deep) b.stock -= v * more * dt; this.earn(b.who, g, v * more * thin * dt); } }); }
    b.cd -= dt;
    if (d.take && b.cd <= 0) {
      b.cd = 1;
      let want = d.take.rate[b.lv] * this.yieldOf(b);
      const w = this.land.w, R = d.take.reach;
      for (let n = 0; n < 4 && want > 0.01; n++) {
        let best = -1, low = R;
        for (let oy = -Math.ceil(R); oy <= R; oy++) for (let ox = -Math.ceil(R); ox <= R; ox++) { const cx = Math.floor(x) + ox, cy = Math.floor(y) + oy; if (cx < 0 || cy < 0 || cx >= w || cy >= this.land.h || this.land.tiles[cy * w + cx] !== d.take.tile) continue; const q = Math.hypot(cx + 0.5 - x, cy + 0.5 - y); if (q < low) { low = q; best = cy * w + cx; } }
        if (best < 0) break;
        const got = this.dig(best, want);
        want -= got; this.earn(b.who, d.take.good, got);
      }
    }
    if (d.mend) for (const o of this.builds.values()) { if (!o.ready || o.hp >= o.max) continue; const [ox, oy] = this.mid(o); if (Math.hypot(ox - x, oy - y) <= d.mend.reach) o.hp = Math.min(o.max, o.hp + o.max * d.mend.share[b.lv] * dt); }
    const shot = d.shot?.[b.lv];
    if (!shot || b.cd > 0) return;
    const up = this.boost(b), help = this.cheer(x, y), range = shot.range * up.range * help.range, dmg = up.dmg * help.dmg, near: { m: Mob; rank: number }[] = [];
    for (const m of this.mobs.values()) {
      const md = this.defs.mobs[m.k];
      if (shot.ground && md.fly) continue;
      const q = Math.hypot(m.x - x, m.y - y) - md.size;
      // Verlangsamer und Gift suchen sich immer wieder neue Ziele
      const rank = q + ((shot.slow && m.slowFor > 0.5) || (shot.burn && m.burnFor > 1) ? 50 : 0);
      if (q <= range) near.push({ m, rank });
    }
    if (!near.length) { b.cd = 0.15; return; }
    b.cd = shot.every / (up.rate * help.rate);
    if (shot.pulse) { for (const q of near) this.hit(q.m, shot, b.who, dmg); this.tell("pulse", b.id, r2(range)); return; }
    near.sort((p, q) => p.rank - q.rank);
    for (const { m: aim } of near.slice(0, shot.multi ?? 1)) {
      const left = shot.speed ? Math.hypot(aim.x - x, aim.y - y) / shot.speed : 0;
      this.flying.push({ left, id: aim.id, x: aim.x, y: aim.y, shot, who: b.who, mult: dmg });
      this.tell("shot", b.id, r2(aim.x), r2(aim.y), Math.round(left * 1000), aim.id);
    }
  }
  /** Zuschlag durch Trommeln in der Nähe */
  private cheer(x: number, y: number): { dmg: number; rate: number; range: number } {
    const o = { dmg: 1, rate: 1, range: 1 };
    for (const b of this.drums) { const a = this.def(b).aura!, [bx, by] = this.mid(b); if (Math.hypot(bx - x, by - y) > a.reach) continue; for (const k of ["dmg", "rate", "range"] as const) o[k] = Math.max(o[k], 1 + (a[k]?.[b.lv] ?? 0)); }
    return o;
  }
  private land_shots(): void {
    const still: Flying[] = [];
    for (const f of this.flying) {
      const m = this.mobs.get(f.id);
      if (m) { f.x = m.x; f.y = m.y; }
      f.left -= this.dt;
      if (f.left > 0) { still.push(f); continue; }
      const s = f.shot;
      if (s.splash) { for (const o of [...this.mobs.values()]) { const d = this.defs.mobs[o.k]; if (s.ground && d.fly) continue; const q = Math.hypot(o.x - f.x, o.y - f.y) - d.size; if (q < s.splash) this.hit(o, s, f.who, f.mult * (1 - 0.45 * Math.max(0, q) / s.splash)); } }
      else if (m) {
        this.hit(m, s, f.who, f.mult);
        // Blitz springt weiter
        const seen = new Set([m.id]);
        let from: { x: number; y: number } = m;
        for (let n = 0; n < (s.chain ?? 0); n++) {
          let next: Mob | null = null, low = 3.2;
          for (const o of this.mobs.values()) { const q = Math.hypot(o.x - from.x, o.y - from.y); if (!seen.has(o.id) && q < low) { low = q; next = o; } }
          if (!next) break;
          this.tell("arc", r2(from.x), r2(from.y), r2(next.x), r2(next.y));
          seen.add(next.id); from = { x: next.x, y: next.y };
          this.hit(next, s, f.who, f.mult * 0.75 ** (n + 1));
        }
      }
    }
    this.flying = still;
  }
  private hit(m: Mob, s: Shot, who: number, mult: number): void {
    const d = this.defs.mobs[m.k];
    if (s.slow) { m.slow = Math.min(m.slowFor > 0 ? m.slow : 1, d.boss ? 1 - (1 - s.slow[0]) * 0.4 : s.slow[0]); m.slowFor = s.slow[1]; }
    if (s.burn) { m.burn = Math.max(m.burnFor > 0 ? m.burn : 0, s.burn[0] * mult * (d.soft?.[s.way] ?? 1)); m.burnFor = s.burn[1]; m.burnBy = who; }
    if (s.stun && m.numb <= 0) { m.stun = Math.max(m.stun, s.stun * (d.boss ? 0.35 : 1)); m.numb = s.stun + 2; }
    this.hurt(m, s.dmg * mult * (d.soft?.[s.way] ?? 1), who);
  }
  hurt(m: Mob, n: number, who: number): void {
    if (m.hp <= 0) return;
    m.hp -= n;
    if (m.hp > 0) return;
    this.mobs.delete(m.id);
    if (this.heroes[who]) this.heroes[who].kills++;
    this.tell("die", r2(m.x), r2(m.y), m.k, who);
    this.slain(m, who);
  }

  // ---------- Gegner ----------
  spawn(k: number, x: number, y: number, hp: number, power: number, pace = 1): Mob {
    const d = this.defs.mobs[k], m: Mob = { id: this.ids++, k, x, y, a: this.rnd() * 6, hp: d.hp * hp, max: d.hp * hp, power, speed: d.speed * pace, slow: 1, slowFor: 0, burn: 0, burnFor: 0, burnBy: -1, stun: 0, cd: 0, numb: 0, goal: -1, dash: 0, dashCd: 3 + this.rnd() * 3, seen: 0, act: 0 };
    this.mobs.set(m.id, m);
    return m;
  }
  private stepMobs(): void {
    const dt = this.dt, all = [...this.mobs.values()];
    for (const m of all) {
      m.cd -= dt; m.numb -= dt; m.act = Math.max(0, m.act - dt);
      if (m.slowFor > 0) m.slowFor -= dt;
      if (m.burnFor > 0) { m.burnFor -= dt; this.hurt(m, m.burn * dt, m.burnBy); if (m.hp <= 0) continue; }
      if (m.stun > 0) { m.stun -= dt; continue; }
      this.move(m);
    }
    // Auseinanderdrängen, ohne in Hindernisse zu geraten
    for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) {
      const p = all[i], q = all[j], dx = q.x - p.x, dy = q.y - p.y, P = this.defs.mobs[p.k], Q = this.defs.mobs[q.k], min = (P.size + Q.size) * 0.85;
      if (Math.abs(dx) > min || Math.abs(dy) > min || !!P.fly !== !!Q.fly) continue;
      const d = Math.hypot(dx, dy) || 0.01;
      if (d >= min) continue;
      const push = Math.min(0.06, (min - d) * 0.3), a = (Q.size * Q.size) / (P.size * P.size + Q.size * Q.size);
      this.nudge(p, (-dx / d) * push * a * 2, (-dy / d) * push * a * 2, !!P.fly); this.nudge(q, (dx / d) * push * (1 - a) * 2, (dy / d) * push * (1 - a) * 2, !!Q.fly);
    }
  }
  protected nudge(m: Mob, dx: number, dy: number, fly = false): void { if (fly || this.walkable(m.x + dx, m.y)) m.x += dx; if (fly || this.walkable(m.x, m.y + dy)) m.y += dy; }
  walkable(x: number, y: number): boolean { const v = this.cost[this.cell(x, y)]; return v >= 0 && v < SHUT; }
  protected pace(m: Mob): number { return m.speed * (m.slowFor > 0 ? m.slow : 1) * (!this.defs.mobs[m.k].fly && this.land.tiles[this.cell(m.x, m.y)] === T.Mud ? 0.6 : 1); }
  /** Dreht sich weich und geht geradewegs los. true = angekommen */
  protected stepTo(m: Mob, x: number, y: number, stop = 0.05): boolean {
    const dx = x - m.x, dy = y - m.y, d = Math.hypot(dx, dy), v = Math.min(d, this.pace(m) * this.dt);
    if (d <= stop) return true;
    const want = Math.atan2(dy, dx), turn = Math.atan2(Math.sin(want - m.a), Math.cos(want - m.a));
    m.a += Math.max(-7 * this.dt, Math.min(7 * this.dt, turn));
    this.nudge(m, (dx / d) * v, (dy / d) * v, true);
    return false;
  }
  /** Folgt dem Weg f. Steht ein Gebäude darauf, wird es eingerissen. false = kein Weg */
  protected march(m: Mob, f: Int32Array): boolean {
    const d = this.defs.mobs[m.k], { w, h } = this.land, cost = d.big ? this.costBig : this.cost, c = this.cell(m.x, m.y);
    if (f[c] >= FAR && cost[c] >= 0) return false;
    const n = downhill(f, w, h, c, cost);
    if (n < 0) return false;
    const id = this.at[n] || (d.big && cost[n] >= SHUT ? this.beside(n) : 0);
    if (id) { const b = this.builds.get(id)!; this.ram(m, b); return true; }
    this.stepTo(m, (n % w) + 0.5, Math.floor(n / w) + 0.5);
    return true;
  }
  /** Läuft ans Gebäude heran und stößt zu */
  protected ram(m: Mob, b: Build): void {
    const d = this.defs.mobs[m.k], s = this.def(b).size / 2, [x, y] = this.mid(b), gap = Math.max(Math.abs(x - m.x), Math.abs(y - m.y)) - s;
    if (gap > d.size * 0.7 + 0.15) { this.stepTo(m, x, y); if (gap > d.size * 0.7 + 0.5) return; }
    m.a += Math.atan2(Math.sin(Math.atan2(y - m.y, x - m.x) - m.a), Math.cos(Math.atan2(y - m.y, x - m.x) - m.a)) * 0.3;
    if (m.cd > 0) return;
    m.cd = d.every / (m.slowFor > 0 ? (1 + m.slow) / 2 : 1); m.act = 0.4;
    const thorns = this.def(b).thorns?.[b.lv];
    this.smash(b, d.dmg * m.power);
    if (thorns) this.hurt(m, thorns, b.who);
  }
  smash(b: Build, n: number): void {
    if (b.hp <= 0) return;
    b.hp -= n * (b.ready ? 1 : 1.3);
    const [x, y] = this.mid(b);
    if (b.hp > 0) { this.tell("ram", r2(x), r2(y), b.id); return; }
    this.remove(b);
    this.tell("raze", x, y, b.k, b.who);
    this.razed(b);
  }

  // ---------- Eingaben ----------
  input(i: number, m: Record<string, unknown>): void {
    const h = this.heroes[i];
    if (!h || this.over) return;
    if (m.c === undefined) { h.ix = num(m.x, -1, 1); h.iy = num(m.y, -1, 1); return; }
    const x = num(m.x, 0, this.land.w - 1), y = num(m.y, 0, this.land.h - 1);
    if (m.c === "go" && !h.out) {
      h.queue = []; h.job = -1;
      const c = this.cell(x, y);
      if (this.gather(this.land.tiles[c]) >= 0 && !this.at[c]) h.job = c;
      this.send(h, x, y);
    } else if (m.c === "build") {
      const k = Math.floor(num(m.k, 0, this.defs.builds.length - 1)), d = this.defs.builds[k], bx = Math.floor(x), by = Math.floor(y);
      if (h.queue.length >= QUEUE || !this.fits(k, bx, by) || !this.allowed(h, i, k, bx, by)) { this.tell("no", i, bx, by); return; }
      const hit = (o: Order) => { const s = this.defs.builds[o[0]].size; return bx < o[1] + s && bx + d.size > o[1] && by < o[2] + s && by + d.size > o[2]; };
      if (h.queue.some(hit)) return;
      h.queue.push([k, bx, by]); h.way = null; h.job = -1;
    } else if (m.c === "stop") h.queue = [];
    else if (m.c === "run" && !h.out && h.runCd <= 0) { h.run = RUN_SECONDS; h.runCd = RUN_PAUSE; this.tell("run", i); }
    else if (m.c === "up" || m.c === "sell") {
      const b = this.builds.get(Math.floor(num(m.id, 0, 1e9)));
      if (!b || b.who !== i) return;
      if (m.c === "sell") { if (this.def(b).hidden) return; const part = b.hp / b.max * 0.6; b.spent.forEach((v, g) => { h.goods[g] += Math.floor(v * part); }); this.remove(b); this.tell("sell", ...this.mid(b)); }
      else if (m.all) { for (const o of this.own(i)) if (o.k === b.k && o.lv <= b.lv && !this.upgrade(h, o) && !canPay(h.goods, price(this.def(o), o.lv + 1, this.priceFactor(h, o.k, o.x, o.y)) ?? [0])) break; }
      else this.upgrade(h, b);
    } else if (m.c === "path") {
      const b = this.builds.get(Math.floor(num(m.id, 0, 1e9))), k = Math.floor(num(m.k, 0, this.defs.builds.length - 1)); if (!b || b.who !== i) return;
      if (m.all) { for (const o of this.own(i)) if (o.k === b.k) this.upgrade(h, o, k); } else this.upgrade(h, b, k);
    } else if (m.c === "tech") this.learn(h, i, Math.floor(num(m.n, 0, this.defs.techs.length - 1)));
    else if (m.c === "trade") this.trade(h, i, Math.floor(num(m.a, 0, 9)), Math.floor(num(m.b, 0, 9)));
    else if (m.c === "gift") {
      const to = this.heroes[Math.floor(num(m.to, 0, 99))], g = Math.floor(num(m.g, 0, h.goods.length - 1)), n = Math.min(GIFT, Math.floor(h.goods[g]));
      if (to && to !== h && n > 0) { h.goods[g] -= n; to.goods[g] += n; this.tell("gift", i, this.heroes.indexOf(to), g, n); }
    } else this.command(h, i, m);
  }
  /** Tauschen: aus TRADE[0] wird TRADE[1] */
  trade(h: Hero, i: number, a: number, b: number): boolean {
    if (a === b || h.goods[a] === undefined || h.goods[b] === undefined || h.goods[a] < TRADE[0] || !this.mayLearn(i)) return false;
    h.goods[a] -= TRADE[0]; h.goods[b] += TRADE[1]; this.tell("trade", i);
    return true;
  }
  learn(h: Hero, i: number, n: number): boolean {
    const cost = this.defs.techs[n]?.cost[h.tech[n]];
    if (!cost || !this.mayLearn(i) || !canPay(h.goods, cost)) return false;
    cost.forEach((v, g) => { h.goods[g] -= v; }); h.tech[n]++;
    // Neue Haltbarkeit gilt auch für Vorhandenes
    for (const b of this.own(i)) { const max = Math.round(this.def(b).hp[b.lv] * this.tough(i, b.k)); b.hp *= max / b.max; b.max = max; }
    this.tell("tech", i, n);
    return true;
  }
  /** Forschen und Tauschen */
  protected mayLearn(_i: number): boolean { return true; }

  // ---------- Übertragung ----------
  intro(): object {
    const { w, h, veins, sockets, spots, starts, doors } = this.land;
    return { w, h, tiles: pack(this.land.tiles), zone: pack(this.land.zone), veins, sockets, starts, doors, spots: spots.map(({ x, y, r, kind, gates }) => ({ x, y, r, kind, gates })), ...(this.land.deco ? { deco: pack(this.land.deco), relics: this.land.relics ?? [] } : {}) };
  }
  snapshot(): object {
    const m: Record<string, number[]> = {}, b: Record<string, number[]> = {};
    for (const o of this.mobs.values()) m[o.id] = [o.k, r2(o.x), r2(o.y), Math.round(o.a * 10) / 10, Math.ceil((o.hp / o.max) * 50) * 2, (o.slowFor > 0 ? 1 : 0) + (o.burnFor > 0 ? 2 : 0) + (o.stun > 0 ? 4 : 0) + (o.dash > 0 ? 8 : 0) + (o.act > 0 ? 16 : 0)];
    for (const o of this.builds.values()) { const d = this.def(o), total = this.span(o); b[o.id] = [o.k, o.x, o.y, o.lv, Math.ceil((o.hp / o.max) * 50) * 2, o.who, o.left > 0 ? Math.round((1 - o.left / total) * 20) * 5 : 100, o.ready ? 1 : 0, d.vein && !d.deep && o.stock <= 0 ? 1 : 0]; }
    const s = {
      over: this.over, win: this.win, time: Math.floor(this.time), m, b, gone: { ...this.gone },
      h: this.heroes.map((h) => [r2(h.x), r2(h.y), Math.round(h.a * 10) / 10, h.act, Math.round(h.hp * 10) / 10, h.out, h.safe > 0 ? 1 : 0, h.run > 0 ? 1 : 0, Math.ceil(h.runCd)]),
      r: this.heroes.map((h) => h.goods.map(Math.floor)), q: this.heroes.map((h) => [h.queue.length, ...h.queue.flat()]), tech: this.heroes.map((h) => [...h.tech]),
      k: this.heroes.map((h) => [h.kills, h.falls, h.rescues, Math.floor(h.earned), h.built]), ev: this.ev, ...this.extra(),
    };
    this.ev = [];
    return s;
  }
}
/** Gemeinsamer Teil aller Stände */
export type Snap = { over: boolean; win: boolean; time: number; m: Record<string, number[]>; b: Record<string, number[]>; gone: Record<string, number>; h: number[][]; r: number[][]; q: number[][]; tech: number[][]; k: number[][]; ev: (string | number)[][] };
