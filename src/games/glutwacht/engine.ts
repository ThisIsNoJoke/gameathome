// src/games/glutwacht/engine.ts — Spielregeln, 20 Takte pro Sekunde, ohne Browser und Server lauffähig.
// Alle Mitspieler teilen Vorrat, Karte und Glut. Nichts ist geheim, geschickt wird nur, was die Gruppe gerade sieht.
import {
  ARMOR, BASICS, BEACON, BEASTS, BEAST_KEYS, BUILDS, BUILD_KEYS, canPay, DAY, DRAGON, FIRE, GOODS, GOOD_NAMES, LEASH, MIX_MAX, MOODS, NIGHT, NODE, NODES, OVEN, PLAYER, RECIPES, SALVE, SIGHT, SITE_KEYS, SIZES, sorts, SPIKES, STOMP, TICK_RATE, TORCH, TOWER, UPGRADES, UPGRADE_KEYS,
  type BeastKind, type Build, type Cost, type Good, type Mood, type Recipe, type SiteKind, type Size, type Stock, type Upgrade,
} from "./defs";
import { footprint, generateMap, rng, type GameMap } from "./map";

const DT = 1 / TICK_RATE, SQ = Math.SQRT1_2;
export const enum Act { None, Chop, Pick, Mine, Hit, Work, Shoot }
export type Stats = Record<Good | "kills" | "saves" | "ideas", number>;
export type Player = {
  id: number; pid: string; name: string; color: number;
  x: number; y: number; vx: number; vy: number; dir: number;
  hp: number; warm: number; food: number;
  /** 0 = steht, sonst verbleibende Sekunden am Boden */
  down: number; revive: number;
  on: boolean; idle: number;
  ix: number; iy: number; a: boolean; b: boolean;
  act: Act; actT: number; aim: Target; cool: number;
  stats: Stats;
  /** Fürs Handy: getroffen, umgefallen … */
  buzz: number;
};
export type Beast = {
  id: number; kind: BeastKind; x: number; y: number; dir: number; hp: number; max: number;
  hx: number; hy: number; raid: boolean; angry: number;
  windup: number; rest: number; wander: number; wdir: number; charge: number; chargeCool: number; hit: number; wall: number; stomp: number; calls: number;
  /** Drache: Flughöhe 0..1, was er gerade tut und wie lange noch */
  air: number; mode: "air" | "land" | "ground" | "rise" | "breath"; time: number; next: number;
};
/** Angekündigter Einschlag, dem man ausweichen kann */
export type Blast = { x: number; y: number; r: number; t: number; dmg: number; frost: boolean };
export type Structure = { id: number; kind: Build; x: number; y: number; hp: number; fuel: number; cool: number };
export type Site = { id: number; kind: SiteKind; x: number; y: number; done: boolean; known: boolean; seen: boolean; progress: number; guarded: boolean };
type Target = { k: "beast"; id: number } | { k: "node"; id: number } | { k: "ally"; id: number } | { k: "site"; id: number } | { k: "fire" | "smelt"; id: number } | null;
/** Ereignis für den Fernseher: Art, Stelle, Zusatz */
export type Ev = [string, number, number, (string | number)?, number?];
export type News = { text: string; tone: "gut" | "schlecht" | "info" };

const near = (a: { x: number; y: number }, b: { x: number; y: number }) => Math.hypot(a.x - b.x, a.y - b.y);
const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
const r2 = (v: number) => Math.round(v * 100) / 100;

export class Wilds {
  readonly map: GameMap;
  readonly size: number;
  readonly mood: (typeof MOODS)[Mood];
  readonly players: Player[] = [];
  readonly beasts: Beast[] = [];
  readonly structures: Structure[] = [];
  readonly sites: Site[];
  /** Kachel → übrige Menge. Der Schlüssel ist zugleich die Nummer für den Fernseher */
  readonly nodes = new Map<number, { t: number; left: number }>();
  /** 1 Baum/Fels, 2 Ort, 3 Palisade und Ähnliches (nur für Tiere), 4 Turm, Ofen */
  readonly solid: Uint8Array;
  readonly explored: Uint8Array;
  readonly stock: Stock = { wood: 6, food: 4, stone: 0, fur: 0, clay: 0, ore: 0, iron: 0 };
  readonly up: Record<Upgrade, number> = { blade: 0, coat: 0, bow: 0, axe: 0, pick: 0, torch: 0 };
  /** Rezepte, die die Gruppe herausgefunden hat */
  readonly known = new Set<string>(BASICS);
  /** Rohstoffe, die schon einmal im Vorrat lagen. Nur die lassen sich kombinieren */
  readonly had = new Set<Good>();
  private tips = 0;
  embers: number;
  private readonly start: number;
  tick = 0;
  day = 1;
  /** Sekunden seit Tagesbeginn */
  clock = 0;
  storm = 0; stormIn = 0; private stormDone = 0;
  phase: "wild" | "boss" = "wild";
  bossIn = 0;
  /** 1 = Urbär, 2 = Drache */
  finale = 0;
  blasts: Blast[] = [];
  over: "" | "won" | "lost" = "";
  events: Ev[] = [];
  news: News[] = [];
  freshTiles: number[] = [];
  freshNodes: number[] = [];
  seen = 0;
  private readonly field: Uint16Array;
  private readonly queue: Int32Array;
  private readonly rand: () => number;
  private ids = 1;
  private raids: number[] = [];

  constructor(size: Size, mood: Mood, seed: number, people = 2) {
    const s = SIZES[size];
    this.map = generateMap(s.tiles, s.beacons, seed);
    this.size = s.tiles;
    this.mood = MOODS[mood];
    this.embers = this.start = this.mood.embers + (people === 1 ? 2 : 0); // allein hilft niemand auf
    this.rand = rng(seed ^ 0x5bd1e995);
    const n = this.size * this.size;
    this.solid = new Uint8Array(n); this.explored = new Uint8Array(n); this.field = new Uint16Array(n); this.queue = new Int32Array(n);
    for (const q of this.map.nodes) { this.nodes.set(this.at(q.x, q.y), { t: q.t, left: NODES[q.t].amount }); this.solid[this.at(q.x, q.y)] = 1; }
    this.sites = this.map.sites.map((q, id) => ({ id, kind: q.kind, x: q.x, y: q.y, done: false, known: false, seen: false, progress: 0, guarded: false }));
    for (const q of this.map.sites) for (const [x, y] of footprint(q)) this.solid[this.at(x, y)] = 2;
    const camp = this.sites[0];
    camp.done = camp.known = camp.seen = true;
    this.structures.push({ id: this.ids++, kind: "fire", x: camp.x, y: camp.y, hp: BUILDS.fire.hp, fuel: FIRE.max, cool: 0 });
    this.markNext();
    for (let i = 0; i < this.size / 3.5; i++) this.spawnPrey(9);
    this.tell("Folgt dem Zeichen auf der Karte zum ersten Leuchtfeuer", "info");
  }

  private at(x: number, y: number): number { return Math.floor(y) * this.size + Math.floor(x); }
  private tell(text: string, tone: News["tone"]): void { this.news.push({ text, tone }); }
  private ev(kind: string, x: number, y: number, extra?: string | number, more?: number): void {
    const e: Ev = [kind, r2(x), r2(y)];
    if (extra !== undefined) e.push(extra);
    if (more !== undefined) e.push(more);
    this.events.push(e);
  }
  get night(): boolean { return this.phase === "boss" || this.clock >= DAY; }
  get beacons(): Site[] { return this.sites.filter((s) => s.kind === "beacon"); }
  get lit(): number { return this.beacons.filter((s) => s.done).length; }
  active(): Player[] { return this.players.filter((p) => p.on); }
  private standing(): Player[] { return this.players.filter((p) => p.on && !p.down); }
  /** Mitte der Gruppe; wer nur herumsteht oder liegt, zählt nicht */
  center(): { x: number; y: number } {
    const up = this.standing(), busy = up.filter((p) => p.idle < 4), list = busy.length ? busy : up.length ? up : this.active();
    if (!list.length) return this.sites[0];
    const b = this.box(list);
    const u = (b.u0 + b.u1) / 2, v = (b.v0 + b.v1) / 2;
    return { x: (u + v) * SQ, y: (v - u) * SQ };
  }
  private box(list: Player[]) {
    const b = { u0: 1e9, u1: -1e9, v0: 1e9, v1: -1e9 };
    for (const p of list) { const u = (p.x - p.y) * SQ, v = (p.x + p.y) * SQ; b.u0 = Math.min(b.u0, u); b.u1 = Math.max(b.u1, u); b.v0 = Math.min(b.v0, v); b.v1 = Math.max(b.v1, v); }
    return b;
  }

  // ---------- Mitspieler ----------
  join(pid: string, name: string, color: number): Player {
    let p = this.players.find((q) => q.pid === pid);
    const first = !p;
    if (!p) {
      p = { id: this.players.length, pid, name, color, x: 0, y: 0, vx: 0, vy: 0, dir: 1, hp: 100, warm: 100, food: 90, down: 0, revive: 0, on: false, idle: 0, ix: 0, iy: 0, a: false, b: false, act: Act.None, actT: 0, aim: null, cool: 0, stats: { wood: 0, food: 0, stone: 0, fur: 0, clay: 0, ore: 0, iron: 0, kills: 0, saves: 0, ideas: 0 }, buzz: 0 };
      this.players.push(p);
    }
    p.name = name;
    if (!p.on) {
      const c = this.center();
      this.drop(p, c.x + (this.rand() - 0.5) * 3, c.y + 1.4 + this.rand());
      p.on = true;
      p.idle = 0;
      if (!first && !p.down) p.hp = Math.max(p.hp, 30);
    }
    return p;
  }
  leave(pid: string): void {
    const p = this.players.find((q) => q.pid === pid);
    if (p) { p.on = false; p.ix = p.iy = 0; p.a = p.b = false; }
  }
  /** Nächste freie Stelle */
  private drop(p: { x: number; y: number }, x: number, y: number): void {
    for (let r = 0; r < 12; r += 0.5) for (let k = 0; k < 8; k++) {
      const px = x + Math.cos(k * 0.785) * r, py = y + Math.sin(k * 0.785) * r;
      if (this.free(px, py, PLAYER.radius, false)) { p.x = px; p.y = py; return; }
    }
    p.x = x; p.y = y;
  }
  input(pid: string, m: Record<string, unknown>): void {
    const p = this.players.find((q) => q.pid === pid);
    if (!p) return;
    const n = (v: unknown) => (typeof v === "number" && Number.isFinite(v) ? clamp(v, -1, 1) : 0);
    const sx = n(m.x), sy = n(m.y), l = Math.max(1, Math.hypot(sx, sy));
    // Der Daumen zeigt in Bildschirmrichtung, die Kamera steht schräg zur Karte
    p.ix = ((sx + sy) * SQ) / l; p.iy = ((sy - sx) * SQ) / l;
    p.a = m.a === true; p.b = m.b === true;
  }

  // ---------- Boden ----------
  private blocked(x: number, y: number, beast: boolean): number {
    if (x < 1 || y < 1 || x >= this.size - 1 || y >= this.size - 1) return 9;
    const s = this.solid[this.at(x, y)];
    return s === 3 && !beast ? 0 : s;
  }
  private free(x: number, y: number, r: number, beast: boolean): boolean {
    return !this.blocked(x - r, y - r, beast) && !this.blocked(x + r, y - r, beast) && !this.blocked(x - r, y + r, beast) && !this.blocked(x + r, y + r, beast);
  }
  /** Schritt mit Entlanggleiten. false = steckt fest */
  private slide(o: { x: number; y: number }, dx: number, dy: number, r: number, beast: boolean): boolean {
    let moved = false;
    if (!this.free(o.x, o.y, r, beast)) { // eingeklemmt, z. B. neben einem neuen Turm: herauslassen
      if (this.blocked(o.x + dx, o.y + dy, beast) !== 9) { o.x += dx; o.y += dy; }
      return true;
    }
    if (dx && this.free(o.x + dx, o.y, r, beast)) { o.x += dx; moved = true; }
    if (dy && this.free(o.x, o.y + dy, r, beast)) { o.y += dy; moved = true; }
    return moved;
  }

  /** Alle Wärmequellen mit Reichweite */
  private heat(x: number, y: number): boolean {
    for (const s of this.structures) if (s.fuel > 0 && Math.hypot(s.x - x, s.y - y) < (s.kind === "oven" ? OVEN.warm : FIRE.warm)) return true;
    for (const s of this.sites) if (s.done && ((s.kind === "beacon" && Math.hypot(s.x - x, s.y - y) < BEACON.warm) || (s.kind === "hut" && Math.hypot(s.x - x, s.y - y) < 3.2))) return true;
    return false;
  }

  /** Brennender Ofen in Reichweite */
  private oven(p: { x: number; y: number }): boolean { return this.structures.some((s) => s.kind === "oven" && s.fuel > 0 && near(s, p) < OVEN.warm); }

  // ---------- Takt ----------
  step(): void {
    if (this.over || !this.active().length) return;
    this.tick++;
    this.time();
    if (this.tick % 5 === 1) this.flow();
    for (const p of this.players) if (p.on) this.player(p);
    for (const b of [...this.beasts]) if (b.hp > 0) this.beast(b);
    this.blastStep();
    this.structuresStep();
    if (this.tick % 4 === 0) this.look();
    for (const g of GOODS) if (this.stock[g] > 0) this.had.add(g);
    if (this.tick % 20 === 0) { this.wildlife(); this.advise(); }
    this.fate();
  }

  private time(): void {
    if (this.phase === "wild") {
      this.clock += DT;
      if (this.clock - DT < DAY && this.clock >= DAY) {
        this.tell("Die Nacht bricht an. Bleibt am Feuer!", "schlecht");
        this.ev("howl", this.center().x, this.center().y);
        this.raids = [4, 28].concat(this.day > 2 ? [46] : []).map((s) => DAY + s);
      }
      if (this.clock >= DAY + NIGHT) { this.clock = 0; this.day++; this.stormDone = 0; this.tell(`Tag ${this.day}. Ihr habt die Nacht überstanden`, "gut"); this.ev("dawn", 0, 0); }
      while (this.raids.length && this.clock >= this.raids[0]) { this.raids.shift(); this.raid(); }
    } else if (this.bossIn > 0) {
      this.bossIn -= DT;
      if (this.bossIn <= 0) { if (this.finale === 2) this.spawnDragon(); else this.spawnBoss(); }
    }
    if (this.storm > 0) { this.storm -= DT; if (this.storm <= 0) this.tell("Der Schneesturm zieht ab", "gut"); }
    else if (this.stormIn > 0) { this.stormIn -= DT; if (this.stormIn <= 0) { this.storm = 32; this.ev("storm", 0, 0); } }
    else if (this.phase === "wild" && this.day > 1 && !this.stormDone && this.clock > 20 && this.clock < DAY - 45 && this.rand() < DT / 45) {
      this.stormIn = 8; this.stormDone = 1;
      this.tell("Ein Schneesturm zieht auf. Sucht Wärme!", "schlecht");
    }
  }

  private player(p: Player): void {
    if (p.cool > 0) p.cool -= DT;
    if (p.actT > 0 && (p.actT -= DT) <= 0) p.act = Act.None;
    if (p.down > 0) { p.down -= DT; p.revive = Math.max(0, p.revive - DT * 0.5); if (p.down <= 0) this.wake(p); return; }
    p.idle = p.ix || p.iy || p.a || p.b ? 0 : p.idle + DT;

    // Bewegung
    const work = p.act === Act.Work || p.act === Act.Chop || p.act === Act.Mine || p.act === Act.Pick, ice = this.map.terrain[this.at(p.x, p.y)] === 1;
    const speed = PLAYER.speed * (work ? 0.35 : p.act === Act.Hit ? 0.65 : 1) * (this.storm > 0 ? 0.85 : 1), grip = Math.min(1, DT * (ice ? 1.8 : 14));
    p.vx += (p.ix * speed - p.vx) * grip; p.vy += (p.iy * speed - p.vy) * grip;
    let dx = p.vx * DT, dy = p.vy * DT;
    if (Math.hypot(p.ix, p.iy) > 0.15 && p.act === Act.None) p.dir = Math.atan2(p.iy, p.ix);
    const others = this.standing().filter((q) => q !== p && q.idle < 4);
    if (p.idle > 4 && others.length) {
      // Wer das Handy weglegt, stapft der Gruppe hinterher, auch quer durch den Wald
      const c = this.center(), d = near(c, p);
      const v = PLAYER.speed * (d > 7 ? 1.8 : 1) * DT; // wer weit weg ist, holt auf
      if (d > 4.5) { p.x += ((c.x - p.x) / d) * v; p.y += ((c.y - p.y) / d) * v; p.dir = Math.atan2(c.y - p.y, c.x - p.x); p.vx = p.vy = 0.01; }
    } else {
      if (others.length) {
        const b = this.box(others), u = (p.x - p.y) * SQ, v = (p.x + p.y) * SQ;
        let du = (dx - dy) * SQ, dv = (dx + dy) * SQ;
        if ((du > 0 && u + du - b.u0 > LEASH.u * 2) || (du < 0 && b.u1 - u - du > LEASH.u * 2)) du = 0;
        if ((dv > 0 && v + dv - b.v0 > LEASH.v * 2) || (dv < 0 && b.v1 - v - dv > LEASH.v * 2)) dv = 0;
        dx = (du + dv) * SQ; dy = (dv - du) * SQ;
      }
      if (Math.abs(dx) + Math.abs(dy) > 1e-4) this.slide(p, dx, dy, PLAYER.radius, false);
    }

    // Nicht ineinander stehen
    for (const q of this.players) if (q !== p && q.on && !q.down) {
      const g = near(p, q);
      if (g < 0.65) { const w = g > 0.01 ? Math.atan2(p.y - q.y, p.x - q.x) : p.id * 2.4; this.slide(p, Math.cos(w) * 0.03, Math.sin(w) * 0.03, PLAYER.radius, false); }
    }

    // Kälte, Hunger, Heilung
    const warm = this.heat(p.x, p.y), cold = (this.night ? PLAYER.coldNight : PLAYER.cold) * (this.storm > 0 ? PLAYER.storm : 1) * this.mood.cold * [1, 0.68, 0.45][this.up.coat] * (this.night && this.up.torch ? TORCH.cold : 1);
    p.warm = clamp(p.warm + (warm ? FIRE.heat : -cold) * DT, 0, 100);
    p.food = Math.max(0, p.food - PLAYER.hunger * DT);
    if (p.food < PLAYER.eatAt && this.stock.food > 0) { this.stock.food--; p.food = Math.min(100, p.food + (this.oven(p) ? OVEN.meal : PLAYER.meal)); p.hp = Math.min(100, p.hp + 6); this.ev("eat", p.x, p.y); }
    if (p.warm <= 0) p.hp -= PLAYER.freeze * DT;
    if (p.food <= 0) p.hp -= PLAYER.starve * DT;
    if (p.warm > 0 && p.food > 0) p.hp = Math.min(100, p.hp + (warm ? FIRE.heal : p.warm > 40 ? 0.5 : 0) * DT);
    if (p.hp <= 0) return this.fall(p);

    // Handeln
    if (p.b && p.cool <= 0 && this.up.bow) this.shoot(p);
    if (p.a) this.use(p);
  }

  /** Was der große Knopf gerade tut */
  target(p: Player): Target {
    let best: Target = null, d = 1e9;
    for (const b of this.beasts) { const q = near(b, p) - BEASTS[b.kind].radius; if (b.hp > 0 && b.air < 0.35 && q < PLAYER.reach && q < d) { d = q; best = { k: "beast", id: b.id }; } }
    for (const q of this.players) if (q !== p && q.on && q.down > 0 && near(p, q) < 1.7 && d > 1) return { k: "ally", id: q.id };
    if (best) return best;
    for (const s of this.sites) if (!s.done && near(s, p) < (s.kind === "hut" ? 2.4 : 2)) return { k: "site", id: s.id };
    if (this.stock.wood > 0) for (const f of this.structures) {
      if ((f.kind !== "fire" && f.kind !== "oven") || near(f, p) >= 1.8) continue;
      if (f.kind === "oven" && f.fuel > 0 && this.stock.ore > 0) return { k: "smelt", id: f.id };
      if (f.fuel < FIRE.max - FIRE.perWood) return { k: "fire", id: f.id };
    }
    const tx = Math.floor(p.x), ty = Math.floor(p.y);
    for (let y = ty - 2; y <= ty + 2; y++) for (let x = tx - 2; x <= tx + 2; x++) {
      const id = this.at(x, y);
      if (!this.nodes.has(id)) continue;
      const nx = x + 0.5 - p.x, ny = y + 0.5 - p.y, l = Math.hypot(nx, ny), score = l - 0.6 * ((nx * Math.cos(p.dir) + ny * Math.sin(p.dir)) / (l || 1));
      if (l < 1.5 && score < d) { d = score; best = { k: "node", id }; }
    }
    return best;
  }
  /** Aufschrift für den großen Knopf */
  verb(p: Player): string {
    const t = this.target(p);
    if (!t) return "Schlagen";
    if (t.k === "beast") return "Angreifen";
    if (t.k === "ally") return "Aufhelfen";
    if (t.k === "fire") return "Holz nachlegen";
    if (t.k === "smelt") return "Eisen schmelzen";
    if (t.k === "node") return NODES[this.nodes.get(t.id)!.t].verb;
    const s = this.sites[t.id];
    return s.kind !== "beacon" ? "Öffnen" : s.progress > 0 || canPay(this.stock, BEACON.cost(this.lit)) ? "Entzünden" : `Braucht ${GOODS.filter((g) => BEACON.cost(this.lit)[g]).map((g) => `${BEACON.cost(this.lit)[g]} ${GOOD_NAMES[g]}`).join(", ")}`;
  }

  private use(p: Player): void {
    const t = this.target(p);
    // Haltearbeit läuft, solange der Knopf gedrückt ist
    if (t?.k === "ally" && p.act !== Act.Hit) {
      const q = this.players[t.id];
      this.face(p, q); p.act = Act.Work; p.actT = 0.2;
      q.revive += DT * 1.5; // der Abzug pro Takt ist schon eingerechnet
      if (q.revive >= PLAYER.revive) { q.down = q.revive = 0; q.hp = 45; q.warm = Math.max(q.warm, 45); q.idle = 0; q.buzz = 2; p.stats.saves++; this.ev("up", q.x, q.y); this.tell(`${p.name} hilft ${q.name} auf`, "gut"); }
      return;
    }
    if (t?.k === "site" && this.sites[t.id].kind === "beacon" && p.act !== Act.Hit) return this.light(p, this.sites[t.id]);
    if (p.cool > 0) return;
    p.cool = PLAYER.swing; p.actT = PLAYER.swing;
    if (!t) { p.act = Act.Hit; this.ev("swing", p.x, p.y); return; }
    if (t.k === "beast") {
      const b = this.beasts.find((q) => q.id === t.id)!;
      this.face(p, b); p.act = Act.Hit;
      this.hurt(b, PLAYER.damage + PLAYER.perBlade * this.up.blade, p);
    } else if (t.k === "node") {
      const n = this.nodes.get(t.id)!, x = (t.id % this.size) + 0.5, y = Math.floor(t.id / this.size) + 0.5, good = NODES[n.t].good;
      this.face(p, { x, y }); p.act = [Act.Chop, Act.Pick, Act.Mine, Act.Mine][n.t];
      const got = (n.t === NODE.tree && this.up.axe) || (n.t === NODE.mine && this.up.pick) ? 2 : 1;
      this.stock[good] += got; p.stats[good] += got;
      if (n.t === NODE.mine && this.up.pick) { p.stats.ore++; this.gain({ ore: 1 }, x, y); }
      this.ev(["chop", "pick", "mine", "dig"][n.t], x, y);
      if (--n.left <= 0) { this.nodes.delete(t.id); this.solid[t.id] = 0; this.freshNodes.push(t.id); this.ev("gone", x, y, n.t); }
    } else if (t.k === "fire") {
      const f = this.structures.find((q) => q.id === t.id)!;
      this.face(p, f); p.act = Act.Work;
      this.stock.wood--; f.fuel = Math.min(FIRE.max, f.fuel + FIRE.perWood);
      this.ev("feed", f.x, f.y);
    } else if (t.k === "smelt") {
      const f = this.structures.find((q) => q.id === t.id)!;
      this.face(p, f); p.act = Act.Work; p.cool = p.actT = OVEN.smelt;
      this.stock.ore--; this.stock.wood--; p.stats.iron++;
      this.gain({ iron: 1 }, f.x, f.y); this.ev("feed", f.x, f.y);
    } else if (t.k === "site") { p.act = Act.Work; this.open(p, this.sites[t.id]); }
  }
  private face(p: Player, q: { x: number; y: number }): void { p.dir = Math.atan2(q.y - p.y, q.x - p.x); }

  private light(p: Player, s: Site): void {
    if (s.progress <= 0) {
      const cost = BEACON.cost(this.lit);
      if (!canPay(this.stock, cost)) return;
      this.pay(cost);
      this.tell("Das Feuer glimmt. Haltet durch, das Licht lockt sie an!", "schlecht");
      this.ev("howl", s.x, s.y);
      this.pack("wolf", 0.4 + this.active().length * 0.8, s, 13);
    }
    this.face(p, s); p.act = Act.Work; p.actT = 0.2;
    s.progress += DT / BEACON.seconds;
    if (s.progress < 1) return;
    s.progress = 1; s.done = true;
    this.embers = Math.max(this.embers, Math.min(this.embers + 1, this.start + 1));
    this.ev("lit", s.x, s.y);
    this.reveal(s.x, s.y, 15);
    for (const q of this.active()) if (near(q, s) < 12) { q.warm = 100; q.hp = Math.min(100, q.hp + 30); }
    const left = this.beacons.length - this.lit;
    if (left) { this.tell(`Leuchtfeuer entzündet! Noch ${left}. Das Licht zeigt euch das nächste`, "gut"); this.markNext();
      // Vorbote: kurz vor dem Finale zieht der Drache schon einmal über die Gruppe
      if (left === 1) { this.ev("flyby", s.x, s.y); this.tell("Ein riesiger Schatten zieht über euch hinweg …", "schlecht"); }
      return;
    }
    this.phase = "boss"; this.finale = 1; this.bossIn = 14; this.raids = [];
    this.tell("Alle Feuer brennen. Etwas Großes ist aufgewacht …", "schlecht");
  }
  /** Das nächstgelegene dunkle Leuchtfeuer auf der Karte ankreuzen */
  private markNext(): void {
    const c = this.players.length ? this.center() : this.sites[0], next = this.beacons.filter((s) => !s.done).sort((a, b) => near(a, c) - near(b, c))[0];
    if (next && !this.beacons.some((s) => s.known && !s.done)) next.known = true;
  }
  private open(p: Player, s: Site): void {
    s.done = true;
    const r = this.rand(), gain: Cost = s.kind === "hut" ? { wood: 10, food: 8, stone: 5, fur: 3 } : r < 0.3 ? { wood: 10, food: 3 } : r < 0.55 ? { food: 8 } : r < 0.8 ? { stone: 7, wood: 3 } : { fur: 4, food: 3 };
    this.gain(gain, s.x, s.y);
    this.ev("open", s.x, s.y);
    if (s.kind === "hut") this.tell(`${p.name} öffnet eine Hütte. Drinnen ist es warm`, "gut");
    // Skizzen früherer Bewohner verraten eine Idee, zuerst die ohne Eisen
    const open = RECIPES.filter((q) => !this.known.has(q.id)).sort((a, b) => Number(!!a.cost.iron) - Number(!!b.cost.iron)), easy = open.filter((q) => !q.cost.iron), list = easy.length ? easy : open;
    if (list.length && (s.kind === "hut" || this.rand() < 0.3)) { const q = list[Math.floor(this.rand() * list.length)]; this.known.add(q.id); this.ev("idea", s.x, s.y); this.tell(`Ihr findet eine Skizze: ${q.name} aus ${sorts(q.cost).map((g) => GOOD_NAMES[g]).join(" + ")}`, "gut"); }
    else if (r > 0.9) { this.embers++; this.tell(`${p.name} findet eine Glut!`, "gut"); }
  }
  private gain(c: Cost, x: number, y: number): void {
    const parts: string[] = [];
    for (const g of GOODS) if (c[g]) { this.stock[g] += c[g]!; parts.push(`+${c[g]} ${GOOD_NAMES[g]}`); }
    if (parts.length) this.ev("loot", x, y, parts.join("  "));
  }

  private shoot(p: Player): void {
    let best: Beast | null = null, d = PLAYER.range;
    for (const b of this.beasts) { const q = near(b, p) + (BEASTS[b.kind].shy ? 3 : 0); if (b.hp > 0 && q < d && (b.air > 0.35 || this.sees(p, b))) { d = q; best = b; } }
    if (!best) return;
    this.face(p, best);
    p.act = Act.Shoot; p.actT = 0.4; p.cool = PLAYER.shot;
    this.ev("shot", p.x, p.y, r2(best.x), r2(best.y));
    this.hurt(best, PLAYER.arrow + PLAYER.perBow * (this.up.bow - 1), p);
  }
  /** Kein Baum dazwischen */
  private sees(a: { x: number; y: number }, b: { x: number; y: number }): boolean {
    const n = Math.ceil(near(a, b) * 2);
    for (let i = 1; i < n; i++) { const s = this.solid[this.at(a.x + ((b.x - a.x) * i) / n, a.y + ((b.y - a.y) * i) / n)]; if (s === 1 || s === 2) return false; }
    return true;
  }
  private hurt(b: Beast, dmg: number, by: Player | null): void {
    b.hp -= dmg; b.angry = 8; b.hit = 0.2;
    this.ev("hit", b.x, b.y, BEAST_KEYS.indexOf(b.kind));
    // Wer ein Tier trifft, weckt das Rudel
    for (const q of this.beasts) if (q !== b && !BEASTS[q.kind].shy && near(q, b) < 6) q.angry = Math.max(q.angry, 6);
    if (b.hp > 0) return;
    this.beasts.splice(this.beasts.indexOf(b), 1);
    if (by) { by.stats.kills++; by.stats.food += BEASTS[b.kind].loot.food ?? 0; by.stats.fur += BEASTS[b.kind].loot.fur ?? 0; }
    this.ev("kill", b.x, b.y, BEAST_KEYS.indexOf(b.kind));
    this.gain(BEASTS[b.kind].loot, b.x, b.y);
    if (b.kind === "boss") {
      this.finale = 2; this.bossIn = DRAGON.after; this.embers++;
      for (let i = this.beasts.length - 1; i >= 0; i--) if (this.beasts[i].raid) this.beasts.splice(i, 1);
      for (const p of this.active()) if (!p.down) { p.hp = Math.min(100, p.hp + 40); p.warm = 100; }
      this.tell("Der Urbär ist besiegt und gibt eine Glut frei. Doch am Himmel rauscht es …", "gut");
    }
    if (b.kind === "dragon") { this.over = "won"; this.blasts = []; this.tell("Rauhgrimm ist gefallen. Die Wildnis gehört euch!", "gut"); }
  }
  private wound(p: Player, dmg: number): void {
    if (p.down > 0 || !p.on) return;
    p.hp -= dmg * this.mood.damage * (this.up.coat > 1 ? ARMOR : 1); p.buzz = Math.max(p.buzz, 1);
    this.ev("hurt", p.x, p.y, p.id);
    if (p.hp <= 0) this.fall(p);
  }
  private fall(p: Player): void {
    p.hp = 0; p.down = PLAYER.downFor; p.revive = 0; p.act = Act.None; p.actT = 0; p.vx = p.vy = 0; p.buzz = 3;
    this.ev("down", p.x, p.y, p.id);
    this.tell(`${p.name} liegt am Boden. Helft auf!`, "schlecht");
  }
  /** Niemand hat geholfen: eine Glut verbraucht, weiter geht es am nächsten Feuer */
  private wake(p: Player, free = false): void {
    if (!free) {
      if (this.embers <= 0) { p.down = 0.01; return; }
      this.embers--;
      this.tell(`Eine Glut holt ${p.name} zurück. Noch ${this.embers}`, "info");
    }
    const c = this.standing().length ? this.center() : p;
    const warm = [...this.structures.filter((s) => s.kind === "fire" && s.fuel > 0), ...this.sites.filter((s) => s.done && s.kind !== "chest" && s.kind !== "camp")].sort((a, b) => near(a, c) - near(b, c))[0];
    const spot = warm && (near(warm, c) < 9 || !this.standing().length) ? warm : this.standing().length ? c : this.sites[0];
    this.drop(p, spot.x + this.rand() - 0.5, spot.y + 1.3);
    p.down = p.revive = 0; p.hp = 55; p.warm = 70; p.food = Math.max(p.food, 40); p.idle = 0; p.buzz = 2;
    this.ev("up", p.x, p.y);
  }
  private fate(): void {
    const all = this.active();
    if (this.over || !all.length || all.some((p) => !p.down)) return;
    if (this.embers <= 0) { this.over = "lost"; this.tell("Die letzte Glut ist erloschen", "schlecht"); return; }
    if (all.some((p) => p.down > PLAYER.downFor - 2.5)) return; // kurz zeigen, dass alle liegen
    this.embers--;
    this.tell(`Alle lagen am Boden. Eine Glut bringt euch zurück, noch ${this.embers}`, "info");
    for (const p of all) this.wake(p, true);
    for (const f of this.structures) if (f.kind === "fire" || f.kind === "oven") f.fuel = Math.max(f.fuel, 40);
    // Verschnaufpause: die Angreifer ziehen ab, nur Urbär und Drache bleiben
    for (let i = this.beasts.length - 1; i >= 0; i--) if (this.beasts[i].raid && this.beasts[i].kind !== "boss" && this.beasts[i].kind !== "dragon") this.beasts.splice(i, 1);
  }

  // ---------- Bauen ----------
  /** Kachel vor den Füßen, ist die belegt, die nächste daneben */
  private spot(p: Player, ice: boolean): { x: number; y: number } | null {
    for (const turn of [0, 0.8, -0.8, 1.57, -1.57, 2.4, -2.4, 3.14]) {
      const x = Math.floor(p.x + Math.cos(p.dir + turn) * 1.15) + 0.5, y = Math.floor(p.y + Math.sin(p.dir + turn) * 1.15) + 0.5;
      if (x < 2 || y < 2 || x > this.size - 2 || y > this.size - 2 || this.solid[this.at(x, y)] || (!ice && this.map.terrain[this.at(x, y)])) continue;
      if (!this.structures.some((q) => q.x === x && q.y === y)) return { x, y };
    }
    return null;
  }
  /** Grund, warum es nicht geht, oder "" */
  build(pid: string, kind: string): string {
    const p = this.players.find((q) => q.pid === pid), b = BUILDS[kind as Build];
    if (!p || !p.on || p.down || !BUILD_KEYS.includes(kind as Build) || this.over) return "Geht gerade nicht";
    if (!this.known.has(kind)) return "Die Idee fehlt euch noch";
    if (!canPay(this.stock, b.cost)) return "Dafür reicht der Vorrat nicht";
    const s = this.spot(p, !!b.pass);
    if (!s) return "Hier ist kein Platz";
    if (this.structures.length >= 90) return "Mehr könnt ihr nicht bauen";
    this.pay(b.cost);
    this.structures.push({ id: this.ids++, kind: kind as Build, x: s.x, y: s.y, hp: b.hp, fuel: kind === "fire" || kind === "oven" ? FIRE.start : 0, cool: 0 });
    if (kind !== "fire") this.solid[this.at(s.x, s.y)] = b.pass ? 3 : 4;
    p.act = Act.Work; p.actT = 0.5;
    this.ev("build", s.x, s.y, kind);
    return "";
  }
  upgrade(pid: string, kind: string): string {
    const p = this.players.find((q) => q.pid === pid), u = Object.hasOwn(UPGRADES, kind) ? UPGRADES[kind as Upgrade] : null;
    if (!p || !p.on || p.down || !u || this.over) return "Geht gerade nicht";
    const lvl = this.up[kind as Upgrade], next = u[lvl], cost = next?.cost;
    if (!next) return "Schon auf höchster Stufe";
    if (!this.known.has(kind + (lvl + 1))) return "Die Idee fehlt euch noch";
    if (cost.iron ? !this.oven(p) : !this.heat(p.x, p.y)) return cost.iron ? "Nur an einem brennenden Ofen" : "Nur an einem Feuer";
    if (!canPay(this.stock, cost)) return "Dafür reicht der Vorrat nicht";
    this.pay(cost);
    this.up[kind as Upgrade]++;
    this.ev("upgrade", p.x, p.y, next.name);
    this.tell(`${p.name} fertigt: ${next.name}. ${next.text}`, "gut");
    return "";
  }
  /** Rohstoffe probeweise zusammenlegen. Kostet nichts, nur die Sorten zählen */
  mix(pid: string, raw: unknown): { ok: boolean; text: string } {
    const no = (text: string) => ({ ok: false, text }), p = this.players.find((q) => q.pid === pid);
    if (!p || !p.on || p.down || this.over || !Array.isArray(raw)) return no("Geht gerade nicht");
    const pick = GOODS.filter((g) => raw.includes(g));
    if (!pick.length || pick.length > MIX_MAX || raw.length > MIX_MAX || pick.some((g) => !this.had.has(g))) return no("Geht gerade nicht");
    const all = RECIPES.filter((r) => { const s = sorts(r.cost); return s.length === pick.length && s.every((g) => pick.includes(g)); }), fresh = all.filter((r) => !this.known.has(r.id));
    const names = (l: readonly Recipe[]) => l.map((r) => r.name).join(" und ");
    if (fresh.length) {
      for (const r of fresh) this.known.add(r.id);
      p.stats.ideas += fresh.length;
      this.ev("idea", p.x, p.y);
      this.tell(`${p.name} hat eine Idee: ${names(fresh)}!`, "gut");
      return { ok: true, text: `Neue Idee: ${names(fresh)}!` };
    }
    if (all.length) return no(`Das kennt ihr schon: ${names(all)}`);
    const close = RECIPES.some((r) => !this.known.has(r.id) && pick.every((g) => r.cost[g]));
    return no(close ? "Fast! Da fehlt noch eine Zutat" : "Daraus wird nichts");
  }
  craft(pid: string, kind: string): string {
    const p = this.players.find((q) => q.pid === pid);
    if (!p || !p.on || p.down || this.over || kind !== "salve") return "Geht gerade nicht";
    if (!this.known.has("salve")) return "Die Idee fehlt euch noch";
    if (!canPay(this.stock, SALVE.cost)) return "Dafür reicht der Vorrat nicht";
    const hurt = this.standing().filter((q) => near(q, p) < SALVE.radius && q.hp < 100);
    if (!hurt.length) return "Hier ist niemand verletzt";
    this.pay(SALVE.cost);
    for (const q of hurt) { q.hp = Math.min(100, q.hp + SALVE.heal); this.ev("heal", q.x, q.y); }
    return "";
  }
  /** Hinweise am Fernseher, jeder nur einmal */
  private advise(): void {
    const once = (bit: number, when: boolean, text: string) => { if (when && !(this.tips & bit)) { this.tips |= bit; this.tell(text, "info"); } };
    if (this.phase !== "wild") return;
    once(1, this.had.has("stone") && this.known.size === BASICS.length, "Holz und Stein! Tippt am Handy auf „Bauen“ und kombiniert sie");
    once(2, this.clock > DAY - 24 && !this.night, "Bald wird es dunkel. Zieht einen Ring aus Palisaden um euer Feuer");
    once(4, this.had.has("clay") && !this.known.has("oven"), "Lehm! Mit den richtigen Zutaten wird daraus etwas Großes");
    once(8, this.had.has("ore") && !this.structures.some((s) => s.kind === "oven"), "Erz! Um es zu schmelzen, braucht ihr einen Ofen");
    once(16, this.had.has("iron") && !RECIPES.some((r) => r.cost.iron && this.known.has(r.id)), "Eisen! Kombiniert es mit anderen Rohstoffen");
  }
  private pay(c: Cost): void { for (const g of GOODS) this.stock[g] -= c[g] ?? 0; }
  private structuresStep(): void {
    for (const s of this.structures) {
      if (s.fuel > 0) { s.fuel = Math.max(0, s.fuel - DT * (s.kind === "oven" ? OVEN.burn : this.storm > 0 ? 1.6 : 1)); if (!s.fuel) this.ev("out", s.x, s.y); }
      if (s.kind === "tower" && (s.cool -= DT) <= 0) {
        s.cool = 0.25;
        let best: Beast | null = null, d = TOWER.range;
        for (const b of this.beasts) { const q = near(b, s); if (!BEASTS[b.kind].shy && b.hp > 0 && q < d) { d = q; best = b; } }
        if (best) { s.cool = TOWER.every; this.ev("shot", s.x, s.y, r2(best.x), r2(best.y)); this.hurt(best, TOWER.damage, null); }
      }
    }
  }
  private damageStructure(id: number, dmg: number): void {
    const i = this.structures.findIndex((s) => s.id === id), s = this.structures[i];
    if (!s) return;
    s.hp -= dmg;
    this.ev("crack", s.x, s.y);
    if (s.hp > 0) return;
    this.structures.splice(i, 1);
    this.solid[this.at(s.x, s.y)] = 0;
    this.ev("crash", s.x, s.y);
  }

  // ---------- Tiere ----------
  private put(kind: BeastKind, x: number, y: number, raid: boolean): Beast | null {
    if (this.beasts.length >= 60) return null;
    const hp = BEASTS[kind].hp * (kind === "boss" || kind === "dragon" ? (0.5 + this.active().length * 0.5) * this.mood.beasts : 1);
    const b: Beast = { id: this.ids++, kind, x, y, dir: this.rand() * 6, hp, max: hp, hx: x, hy: y, raid, angry: 0, windup: 0, rest: 0, wander: 0, wdir: 0, charge: 0, chargeCool: 2, hit: 0, wall: 0, stomp: STOMP.every, calls: 0, air: 0, mode: "ground", time: 0, next: 0 };
    this.beasts.push(b);
    return b;
  }
  /** Rudel am Rand des Bildes, auf erreichbarem Boden */
  private pack(kind: BeastKind, count: number, c: { x: number; y: number }, dist: number, raid = true, extra = 0): void {
    const n = Math.max(1, Math.round(count * this.mood.beasts));
    for (let tries = 0; tries < 60; tries++) {
      const a = this.rand() * 6.283, d = dist + this.rand() * 3 + tries * 0.05, x = c.x + Math.cos(a) * d, y = c.y + Math.sin(a) * d;
      if (!this.free(x, y, 0.4, true) || (raid && this.field[this.at(x, y)] === 65535 && tries < 45) || this.standing().some((p) => near(p, { x, y }) < Math.min(dist - 2, 9))) continue;
      for (let k = 0; k < n + extra; k++) { const q = { x, y }; for (let t = 0; t < 12; t++) { const px = x + (this.rand() - 0.5) * 3, py = y + (this.rand() - 0.5) * 3; if (this.free(px, py, 0.4, true)) { q.x = px; q.y = py; break; } } this.put(kind, q.x, q.y, raid); }
      return;
    }
  }
  private raid(): void {
    const n = this.active().length, c = this.center(), power = this.day + this.lit * 0.5;
    this.pack("wolf", n * 0.75 + power * 0.6, c, 14);
    if (power >= 2.5) this.pack("boar", 0.4 + n * 0.25 + power * 0.15, c, 14);
    if (power >= 4) this.pack("bear", 0.3 + n * 0.12 + (power - 4) * 0.2, c, 15);
    this.ev("howl", c.x, c.y);
  }
  /** Wächter erscheinen erst, wenn die Gruppe näher kommt, und wachsen mit dem Fortschritt */
  private guard(s: Site): void {
    const n = this.active().length, L = this.lit;
    s.guarded = true;
    if (s.kind === "chest") { if (this.rand() < 0.45) this.pack("wolf", 1 + n * 0.25, s, 3, false); return; }
    if (s.kind === "hut") { this.pack(this.rand() < 0.5 ? "boar" : "wolf", 1 + n * 0.3, s, 4, false); return; }
    this.pack("wolf", 0.6 + n * 0.65, s, 4, false);
    if (L >= 1) this.pack("boar", 0.3 + n * 0.4, s, 4, false);
    if (L >= 2) this.pack("bear", 0.7 + n * 0.15 + (L - 2) * 0.4, s, 4, false);
  }
  private spawnPrey(gap: number): void {
    const c = this.players.length ? this.center() : this.sites[0];
    for (let t = 0; t < 20; t++) {
      const x = 2 + this.rand() * (this.size - 4), y = 2 + this.rand() * (this.size - 4);
      if (Math.hypot(x - c.x, y - c.y) < gap || !this.free(x, y, 0.4, true)) continue;
      this.put(this.rand() < 0.5 ? "hare" : "deer", x, y, false);
      return;
    }
  }
  private wildlife(): void {
    for (const s of this.sites) if (!s.guarded && !s.done && this.standing().some((p) => near(p, s) < 15)) this.guard(s);
    if (this.beasts.filter((b) => BEASTS[b.kind].shy).length < this.size / 5) this.spawnPrey(17);
    // Angreifer, die am Morgen noch leben, verziehen sich
    if (!this.night && this.clock > 6) for (let i = this.beasts.length - 1; i >= 0; i--) { const b = this.beasts[i]; if (b.raid && !b.angry && this.standing().every((p) => near(p, b) > 13)) this.beasts.splice(i, 1); }
    // Einzelne Streuner auch am Tag
    if (this.phase === "wild" && this.rand() < 0.012 * this.mood.beasts && this.beasts.filter((b) => !BEASTS[b.kind].shy).length < 6) this.pack("wolf", 1 + this.active().length * 0.3, this.center(), 15, this.rand() < 0.5);
  }
  private spawnBoss(): void {
    const c = this.center();
    let spot = { x: this.size / 2, y: this.size / 2 };
    for (let t = 0; t < 80; t++) { const a = this.rand() * 6.283, x = c.x + Math.cos(a) * 13, y = c.y + Math.sin(a) * 13; if (x > 3 && y > 3 && x < this.size - 3 && y < this.size - 3) { spot = { x, y }; break; } }
    const b = this.put("boss", spot.x, spot.y, true) ?? this.beasts[0];
    if (b.kind !== "boss") { this.beasts.length = 0; this.put("boss", spot.x, spot.y, true); }
    this.ev("roar", spot.x, spot.y);
    this.tell("Der Urbär kommt! Weicht dem roten Kreis aus", "schlecht");
  }

  // ---------- Drache ----------
  private spawnDragon(): void {
    const c = this.center();
    if (this.beasts.length > 55) this.beasts.length = 40;
    const b = this.put("dragon", clamp(c.x - 16, 1, this.size - 1), clamp(c.y - 4, 1, this.size - 1), true)!;
    b.air = 1; b.mode = "air"; b.time = DRAGON.air; b.next = 3; b.stomp = 99;
    this.ev("roar", c.x, c.y);
    this.tell("Rauhgrimm, der Frostdrache! Weicht den Kreisen aus und schlagt zu, wenn er landet", "schlecht");
  }
  private aim(x: number, y: number, r: number, t: number, dmg: number, frost: boolean): void { this.blasts.push({ x, y, r, t, dmg, frost }); this.ev("warn", r2(x), r2(y), r, t); }
  private blastStep(): void {
    for (const q of this.blasts) {
      q.t -= DT;
      if (q.t > 0) continue;
      this.ev(q.frost ? "frost" : "stomp", q.x, q.y, q.r);
      for (const p of this.standing()) if (near(p, q) < q.r) { this.wound(p, q.dmg); if (q.frost) p.warm = Math.max(0, p.warm - DRAGON.chill); }
      for (const s of [...this.structures]) if (near(s, q) < q.r) { if (s.kind === "fire") s.fuel = Math.max(0, s.fuel - DRAGON.douse); else this.damageStructure(s.id, q.dmg * 2.5); }
    }
    this.blasts = this.blasts.filter((q) => q.t > 0);
  }
  private trample(b: Beast, r: number): void {
    for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) {
      const j = this.at(b.x + x, b.y + y), n = this.nodes.get(j);
      if (n) { this.nodes.delete(j); this.solid[j] = 0; this.freshNodes.push(j); this.ev("gone", (j % this.size) + 0.5, Math.floor(j / this.size) + 0.5, n.t); }
    }
  }
  private dragon(b: Beast, prey: Player | null, dist: number): void {
    const d = BEASTS.dragon, rage = b.hp < b.max / 2 ? 1.25 : 1, turn = (a: number, v: number) => { b.dir += clamp(Math.atan2(Math.sin(a - b.dir), Math.cos(a - b.dir)), -v * DT, v * DT); };
    b.time -= DT; b.next -= DT; b.hit = Math.max(0, b.hit - DT);
    const glide = (x: number, y: number, v: number) => { const g = Math.hypot(x - b.x, y - b.y), m = Math.min(g, v * DT); if (g > 0.05) { b.x = clamp(b.x + ((x - b.x) / g) * m, 1.5, this.size - 1.5); b.y = clamp(b.y + ((y - b.y) / g) * m, 1.5, this.size - 1.5); turn(Math.atan2(y - b.y, x - b.x), 2.6); } };
    if (b.mode === "air") {
      const c = this.standing().length ? this.center() : b, a = Math.atan2(b.y - c.y, b.x - c.x) + 0.6;
      b.air = 1;
      glide(c.x + Math.cos(a) * DRAGON.circle, c.y + Math.sin(a) * DRAGON.circle, DRAGON.fly * rage);
      const up = this.standing();
      if (b.next <= 0 && up.length) {
        b.next = DRAGON.spit.every / rage;
        // Zielt auf mehrere, ein Einschlag geht dorthin, wohin jemand gerade läuft
        const n = Math.min(up.length, 1 + Math.floor(up.length / 2)), from = Math.floor(this.rand() * up.length);
        for (let i = 0; i < n; i++) { const p = up[(from + i) % up.length]; this.aim(p.x + p.vx * 0.5, p.y + p.vy * 0.5, DRAGON.spit.radius, DRAGON.spit.windup + i * 0.25, DRAGON.spit.damage, true); }
        this.ev("spit", b.x, b.y);
      }
      if (b.time <= 0 && prey) {
        // Landeplatz neben der Gruppe, möglichst auf freiem Boden
        let x = prey.x, y = prey.y;
        for (let t = 0; t < 24; t++) { const w = this.rand() * 6.283, g = 2 + this.rand() * 2, tx = prey.x + Math.cos(w) * g, ty = prey.y + Math.sin(w) * g; if (this.free(tx, ty, 0.4, true)) { x = tx; y = ty; break; } }
        b.hx = clamp(x, 3, this.size - 3); b.hy = clamp(y, 3, this.size - 3); b.mode = "land"; b.time = DRAGON.land;
        this.aim(b.hx, b.hy, DRAGON.crash.radius, DRAGON.land, DRAGON.crash.damage, false);
      }
      return;
    }
    if (b.mode === "land") {
      const g = Math.hypot(b.hx - b.x, b.hy - b.y);
      glide(b.hx, b.hy, g / Math.max(DT, b.time)); b.air = Math.max(0, Math.min(1, b.time / DRAGON.land) ** 0.7);
      if (b.time > 0) return;
      b.x = b.hx; b.y = b.hy; b.air = 0; b.mode = "ground"; b.time = DRAGON.ground; b.next = 2.2; b.rest = 1; b.windup = 0;
      this.trample(b, 2);
      if (!b.calls) { b.calls = 1; this.tell("Er ist gelandet. Jetzt angreifen!", "gut"); }
      return;
    }
    if (b.mode === "rise") { b.air = Math.min(1, 1 - b.time / DRAGON.rise); if (b.time <= 0) { b.mode = "air"; b.time = DRAGON.air / rage; b.next = 1.5; } return; }
    if (b.mode === "breath") { if (b.next <= 0) { b.mode = "ground"; b.next = DRAGON.breath.every / rage; b.rest = 0.7; } return; }
    // Am Boden
    if (b.windup > 0) {
      b.windup -= DT;
      if (b.windup > 0) return;
      b.rest = d.rest / rage; this.ev("bite", b.x, b.y, BEAST_KEYS.indexOf(b.kind));
      for (const p of this.standing()) if (near(p, b) < d.reach + d.radius * 0.5 && Math.cos(Math.atan2(p.y - b.y, p.x - b.x) - b.dir) > 0.45) this.wound(p, d.damage);
      return;
    }
    if (b.time <= 0) { b.mode = "rise"; b.time = DRAGON.rise; this.ev("roar", b.x, b.y); for (const p of this.standing()) if (near(p, b) < 3) this.slide(p, ((p.x - b.x) / (near(p, b) || 1)) * 0.6, ((p.y - b.y) / (near(p, b) || 1)) * 0.6, PLAYER.radius, false); return; }
    if (b.rest > 0) { b.rest -= DT; if (prey) turn(Math.atan2(prey.y - b.y, prey.x - b.x), 1.2); return; }
    if (!prey) return;
    const to = Math.atan2(prey.y - b.y, prey.x - b.x), off = Math.cos(to - b.dir);
    turn(to, 2.2);
    if (b.next <= 0 && off > 0.85 && dist < 9) {
      // Frostatem: drei Kreise hintereinander, wer seitlich steht, bleibt verschont
      b.mode = "breath"; b.next = DRAGON.breath.windup + 0.35;
      [[3.2, 1.2], [5.2, 1.6], [7.6, 2]].forEach(([g, r], i) => this.aim(b.x + Math.cos(b.dir) * g, b.y + Math.sin(b.dir) * g, r, DRAGON.breath.windup + i * 0.12, DRAGON.breath.damage / (i + 1) ** 0.3, true));
      this.ev("inhale", b.x, b.y);
      return;
    }
    if (dist < d.reach + 0.4) { if (off > 0.6) b.windup = d.windup / rage; return; }
    this.trample(b, 1);
    if (!this.go(b, b.dir, d.speed * rage, 0.38)) { const w = this.structures.find((q) => q.kind !== "fire" && near(q, b) < 2); if (w) { this.damageStructure(w.id, 80); b.rest = 0.6; } else this.go(b, b.dir + 1.4, d.speed, 0.38); }
  }

  /** Abstand jeder Kachel zur Gruppe, für alle Tiere gemeinsam */
  private flow(): void {
    const f = this.field, q = this.queue, s = this.size;
    f.fill(65535);
    let head = 0, tail = 0;
    for (const p of this.standing()) { const i = this.at(p.x, p.y); if (f[i]) { f[i] = 0; q[tail++] = i; } }
    while (head < tail) {
      const i = q[head++], d = f[i] + 1;
      if (d > 34) break;
      for (const j of [i + 1, i - 1, i + s, i - s]) if (f[j] === 65535 && !this.solid[j]) { const x = j % s; if (x < 1 || x >= s - 1 || j < s || j >= s * (s - 1)) continue; f[j] = d; q[tail++] = j; }
    }
  }

  private beast(b: Beast): void {
    const d = BEASTS[b.kind];
    let prey: Player | null = null, dist = 1e9;
    for (const p of this.players) if (p.on && !p.down) { const q = near(p, b); if (q < dist) { dist = q; prey = p; } }
    if (b.kind === "dragon") return this.dragon(b, prey, dist);
    if (dist > 30 && !b.raid) return; // schläft, solange niemand in der Nähe ist
    b.angry = Math.max(0, b.angry - DT); b.hit = Math.max(0, b.hit - DT); b.chargeCool -= DT;
    const boss = b.kind === "boss", r = Math.min(0.38, d.radius), rage = boss && b.hp < b.max / 2 ? 1.3 : 1;
    if (boss && prey) {
      const part = b.hp / b.max;
      if ((b.calls === 0 && part < 0.7) || (b.calls === 1 && part < 0.35)) { b.calls++; this.ev("roar", b.x, b.y); this.tell("Der Urbär ruft das Rudel", "schlecht"); this.pack("wolf", 1.5 + this.active().length * 0.7, b, 12); }
      if (b.stomp >= 0) b.stomp = Math.max(0, b.stomp - DT * rage);
      if (b.stomp === 0 && b.windup <= 0 && dist < STOMP.radius + 1) { b.stomp = -1 - STOMP.windup; this.ev("warn", b.x, b.y, STOMP.radius, STOMP.windup); }
    }
    if (boss && b.stomp <= -1) {
      b.stomp += DT; // läuft beim Ausholen von -1-windup bis -1
      if (b.stomp > -1) { b.stomp = STOMP.every; b.rest = 0.8; this.ev("stomp", b.x, b.y, STOMP.radius); for (const p of this.standing()) if (near(p, b) < STOMP.radius) this.wound(p, STOMP.damage); }
      return;
    }

    if (b.windup > 0) {
      b.windup -= DT;
      if (b.windup > 0) return;
      b.rest = d.rest / rage;
      this.ev("bite", b.x, b.y, BEAST_KEYS.indexOf(b.kind));
      if (b.wall) {
        const spiked = this.structures.find((s) => s.id === b.wall)?.kind === "spikes";
        this.damageStructure(b.wall, d.damage * (boss ? 4 : 1.6)); b.wall = 0;
        if (spiked) this.hurt(b, SPIKES.bite, null);
        return;
      }
      for (const p of this.standing()) {
        const gap = near(p, b) - d.radius * 0.5, turn = Math.cos(Math.atan2(p.y - b.y, p.x - b.x) - b.dir);
        if (gap < d.reach + 0.15 && turn > 0.3) { this.wound(p, d.damage); if (b.kind === "wolf" || b.kind === "boar") break; }
      }
      return;
    }
    if (b.rest > 0) { b.rest -= DT; if (b.charge <= 0) return; }

    if (d.shy) {
      if (prey && dist < d.notice + (b.angry ? 6 : b.wander > 0 && b.wander > 90 ? 4 : 0)) { b.wander = 91; b.dir = Math.atan2(b.y - prey.y, b.x - prey.x) + Math.sin(this.tick * 0.05 + b.id) * 0.5; if (!this.go(b, b.dir, d.speed, r)) this.go(b, b.dir + (b.id % 2 ? 1.3 : -1.3), d.speed, r); return; }
      return this.stroll(b, 0.9, r);
    }
    if (b.charge > 0) {
      b.charge -= DT;
      const ok = this.go(b, b.dir, d.speed * 2.3, r);
      for (const p of this.standing()) if (near(p, b) < d.radius + 0.6) { this.wound(p, d.damage); b.charge = 0; b.rest = d.rest; }
      if (!ok) {
        b.charge = 0; b.rest = 1.4;
        const at = this.at(b.x + Math.cos(b.dir) * (r + 0.4), b.y + Math.sin(b.dir) * (r + 0.4)), s = this.structures.find((q) => q.kind === "spikes" && this.at(q.x, q.y) === at);
        if (s) { this.damageStructure(s.id, d.damage * (boss ? 4 : 1.6)); this.hurt(b, SPIKES.charge, null); }
      }
      return;
    }
    if (!prey || (!b.raid && !b.angry && dist > d.notice) || (!b.raid && Math.hypot(b.x - b.hx, b.y - b.hy) > 16 && !b.angry)) return this.stroll(b, 1.1, r);
    if (dist - d.radius * 0.5 < d.reach * 0.9) { b.dir = Math.atan2(prey.y - b.y, prey.x - b.x); b.windup = d.windup / rage; return; }
    if ((b.kind === "boar" || boss) && b.chargeCool <= 0 && dist > 2.6 && dist < 7.5 && this.sees(b, prey)) { b.dir = Math.atan2(prey.y - b.y, prey.x - b.x); b.charge = 0.85; b.chargeCool = boss ? 6 : 5; b.rest = 0; this.ev("charge", b.x, b.y); return; }

    // Dem Feld bergab folgen
    let dir = Math.atan2(prey.y - b.y, prey.x - b.x);
    const tx = Math.floor(b.x), ty = Math.floor(b.y), here = this.field[this.at(b.x, b.y)];
    if (dist > 1.8 && here !== 65535 && !boss) {
      let best = here;
      for (let y = -1; y <= 1; y++) for (let x = -1; x <= 1; x++) {
        const v = this.field[this.at(tx + x, ty + y)];
        if (v < best && (!x || !y || (!this.solid[this.at(tx + x, ty)] && !this.solid[this.at(tx, ty + y)]))) { best = v; dir = Math.atan2(ty + y + 0.5 - b.y, tx + x + 0.5 - b.x); }
      }
    }
    b.dir += clamp(Math.atan2(Math.sin(dir - b.dir), Math.cos(dir - b.dir)), -0.35, 0.35);
    // Nicht aufeinander stehen
    let px = 0, py = 0;
    for (const q of this.beasts) if (q !== b) { const g = Math.hypot(q.x - b.x, q.y - b.y), m = d.radius + BEASTS[q.kind].radius; if (g < m && g > 0.01) { px += ((b.x - q.x) / g) * (m - g); py += ((b.y - q.y) / g) * (m - g); } }
    if (px || py) this.slide(b, clamp(px, -0.08, 0.08), clamp(py, -0.08, 0.08), r, true);
    // Wer kaum vorankommt, steht vor einem Hindernis. Ein winziges Rutschen zur Seite zählt nicht als Weg
    const x0 = b.x, y0 = b.y;
    this.go(b, dir, d.speed * rage, r);
    if (boss || Math.hypot(b.x - x0, b.y - y0) < d.speed * rage * DT * 0.3) this.obstacle(b, dir, r);
  }
  private go(b: Beast, dir: number, speed: number, r: number): boolean { return this.slide(b, Math.cos(dir) * speed * DT, Math.sin(dir) * speed * DT, r, true); }
  /** Was im Weg steht, wird angegriffen. Der Urbär walzt auch Bäume nieder */
  private obstacle(b: Beast, dir: number, r: number): void {
    const x = b.x + Math.cos(dir) * (r + 0.4), y = b.y + Math.sin(dir) * (r + 0.4), i = this.at(x, y), s = this.solid[i];
    if (s >= 3) { const w = this.structures.find((q) => this.at(q.x, q.y) === i); if (w) { b.wall = w.id; b.dir = dir; b.windup = BEASTS[b.kind].windup; } }
    else if (b.kind === "boss") {
      for (let yy = -1; yy <= 1; yy++) for (let xx = -1; xx <= 1; xx++) {
        const j = this.at(b.x + xx, b.y + yy), n = this.nodes.get(j);
        if (n) { this.nodes.delete(j); this.solid[j] = 0; this.freshNodes.push(j); this.ev("gone", (j % this.size) + 0.5, Math.floor(j / this.size) + 0.5, n.t); }
      }
      if (s === 2) this.go(b, dir + 1.4, 3, r);
    }
  }
  private stroll(b: Beast, speed: number, r: number): void {
    b.wander -= DT;
    if (b.wander > 90) b.wander = 0;
    if (b.wander <= 0) { b.wander = 1.5 + this.rand() * 3; b.wdir = this.rand() < 0.45 ? -1 : Math.hypot(b.x - b.hx, b.y - b.hy) > 4 ? Math.atan2(b.hy - b.y, b.hx - b.x) : this.rand() * 6.283; }
    if (b.wdir === -1) return;
    b.dir = b.wdir;
    if (!this.go(b, b.wdir, speed, r)) b.wander = 0;
  }

  // ---------- Entdecken ----------
  sight(): number { return this.storm > 0 ? SIGHT.storm : this.night ? SIGHT.night + (this.up.torch ? TORCH.sight : 0) : SIGHT.day; }
  private reveal(cx: number, cy: number, r: number): void {
    const s = this.size;
    for (let y = Math.max(0, Math.floor(cy - r)); y <= Math.min(s - 1, cy + r); y++) for (let x = Math.max(0, Math.floor(cx - r)); x <= Math.min(s - 1, cx + r); x++) {
      const i = y * s + x;
      if (!this.explored[i] && Math.hypot(x + 0.5 - cx, y + 0.5 - cy) < r) { this.explored[i] = 1; this.freshTiles.push(i); this.seen++; }
    }
  }
  private look(): void {
    const r = this.sight();
    for (const p of this.standing()) this.reveal(p.x, p.y, r);
    for (const s of this.sites) if (!s.seen && this.explored[this.at(s.x, s.y)]) {
      s.seen = s.known = true;
      if (s.kind === "beacon") this.tell("Ein Leuchtfeuer! Räumt den Platz und entzündet es", "info");
      else if (s.kind === "hut") this.tell("Ihr habt eine verlassene Hütte entdeckt", "info");
    }
  }
  visible(b: { x: number; y: number }): boolean {
    const r = this.sight() + 0.5;
    return this.active().some((p) => near(p, b) < r) || this.sites.some((s) => s.done && s.kind === "beacon" && near(s, b) < 7);
  }

  // ---------- Für den Fernseher ----------
  intro() {
    return {
      size: this.size, seed: this.map.seed, terrain: this.map.terrain.join(""), explored: this.explored.join(""),
      nodes: [...this.nodes].map(([id, n]) => [id, n.t]), sites: this.sites.map((s) => ({ kind: SITE_KEYS.indexOf(s.kind), x: s.x, y: s.y })),
    };
  }
  snapshot() {
    return {
      k: this.tick, day: this.day, clock: r2(this.clock), night: this.night, boss: this.finale, storm: this.storm > 0, over: this.over,
      stock: GOODS.map((g) => this.stock[g]), embers: this.embers, had: GOODS.map((g) => Number(this.had.has(g))), sight: this.sight(), seen: Math.round((this.seen / (this.size * this.size)) * 100),
      pl: this.players.filter((p) => p.on).map((p) => [p.id, r2(p.x), r2(p.y), r2(p.dir), Math.ceil(p.hp), Math.round(p.warm), Math.round(p.food), p.act, Math.ceil(p.down), r2(p.revive / PLAYER.revive)] as const),
      be: this.beasts.filter((b) => b.kind === "dragon" || this.visible(b)).map((b) => [b.id, BEAST_KEYS.indexOf(b.kind), r2(b.x), r2(b.y), r2(b.dir), r2(b.hp / b.max), b.mode === "breath" ? 3 : b.windup > 0 || b.stomp <= -1 ? 1 : b.charge > 0 ? 2 : 0, r2(b.air)] as const),
      st: this.structures.map((s) => [s.id, BUILD_KEYS.indexOf(s.kind), s.x, s.y, r2(s.hp / BUILDS[s.kind].hp), Math.round(s.fuel)] as const),
      si: this.sites.map((s) => [Number(s.done), Number(s.known), r2(s.progress)] as const),
    };
  }
  /** Seit dem letzten Aufruf Neues */
  flush() {
    const out = { ev: this.events, news: this.news, tiles: this.freshTiles, gone: this.freshNodes };
    this.events = []; this.news = []; this.freshTiles = []; this.freshNodes = [];
    return out;
  }
  /** Für das Handy: eigener Zustand */
  hand(p: Player) {
    return {
      hp: Math.ceil(p.hp), warm: Math.round(p.warm), food: Math.round(p.food), down: Math.ceil(p.down), verb: this.verb(p), fire: this.heat(p.x, p.y),
      stock: GOODS.map((g) => this.stock[g]), embers: this.embers, up: UPGRADE_KEYS.map((u) => this.up[u]), known: [...this.known], had: GOODS.map((g) => Number(this.had.has(g))), oven: this.oven(p), day: this.day, night: this.night, over: this.over,
    };
  }
}
export type Intro = ReturnType<Wilds["intro"]>;
export type Snapshot = ReturnType<Wilds["snapshot"]>;
export type Fresh = ReturnType<Wilds["flush"]>;
export type Hand = ReturnType<Wilds["hand"]>;
