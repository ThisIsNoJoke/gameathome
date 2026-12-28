// src/games/breitseite/engine.ts — Spielregeln, ohne Browser und Netzwerk lauffähig
import { driver, type Match, type Seat, type Settings } from "../../kit/rooms";
import { captain, type Mind } from "./bots";
import { ABILITIES, BAY, BEACON, BEAST, BOON, CARGO, CARGO_TIME, DOCK, GEAR, gearPrice, gearValue, HARBOR, HULLS, hullPrice, INCOME, KRAKEN, LANE_MAX, LEVEL_POWER, MAX_LEVEL, NEST, PIRATE, QUEST_FIRST, QUEST_PAUSE, QUEST_STAYS, QUESTS, START_GOLD, TICK_RATE, TOWER, TROOPS, WAVE_EVERY, waveSize } from "./defs";
import { laneAt, laneGap, laneProgress, MAPS, type SeaMap } from "./maps";

const DT = 1 / TICK_RATE;
const RECALL = 3;
const CELL = 4;
const NEAR = 10; // Mitverdienen in diesem Umkreis
/** Kennungen: Heldenschiffe 0 bis 15, Festungen ab 20, Türme ab 30, Truppen ab 100 */
export const HARBOR_ID = 20, TOWER_ID = 30, TROOP_ID = 100;
/** Geschossarten nach den Waffen aus GEAR */
export const BALL = 20, SHELL = 21, FORT = 22;
/** Team der Piraten und Kraken */
export const WILD = 4;

export type Unit = { id: number; team: number; x: number; y: number; r: number; hp: number; max: number; reload: number; slow: number };
export type Boat = Unit & { kind: number; lane: number; dir: number; side: number; aim: number; think: number; s: number; bay: number };
export type Fort = Unit & { lane: number };
/** Auftrag in einer Bucht: kind -1 = gerade nichts los */
export type Quest = { kind: number; round: number; at: number; until: number; team: number; progress: number; carrier: number; target: number };
export type Hero = Unit & {
  i: number; dir: number; speed: number; alive: boolean; back: number; hull: number; gold: number; kills: number; deaths: number; dealt: number;
  slots: { g: number; level: number; wait: number }[]; cool: number; active: number; recall: number; quiet: number; push: Map<number, number>;
  mx: number; my: number; use: boolean; home: boolean; mind: Mind;
};
type Shot = { left: number; target: Unit; x: number; y: number; damage: number; team: number; hero: number; g: number; siege: number };
export type HeroView = { x: number; y: number; d: number; hp: number; mx: number; on: number; bk: number; hl: number; au: number; k: number; n: number; cd: number; ac: number; rc: number; sw: number; dk: number; cg: number; sl: number[] };
export type Snap = {
  tm: number; over: boolean; win: number; p: HeroView[];
  /** Truppen: Kennung, Art, Team, dann x, y und Richtung als ganze Zahlen (geteilt durch PACK), Zustand in Prozent. Nur in jedem zweiten Stand, das spart Funkverkehr */
  c?: number[][];
  /** Zustand in Prozent: alle Festungen, dann alle Türme */
  f: number[];
  /** Festung angreifbar? */
  o: number[];
  l: number[][];
  /** Aufträge: Bucht, Art, führendes Team, Fortschritt in Prozent, Träger der Fracht */
  q: number[][];
  /** Restzeit der Kraken-Stärke je Team */
  bn: number[]; ev: (string | number)[][];
};
export const PACK = 20;
export type Intro = { map: string };

const round = (v: number, n = 100) => Math.round(v * n) / n;
const dist = (a: { x: number; y: number }, b: { x: number; y: number }) => Math.hypot(a.x - b.x, a.y - b.y);

/** Zufallskarte: nur solche für zwei Teams, die Aufstellung steht ja schon */
const pickMap = (random: () => number): SeaMap => { const list = MAPS.filter((m) => m.harbors.length === 2); return list[Math.floor(random() * list.length)]; };

export class Breitseite implements Match {
  over = false;
  winner = -1;
  time = -3;
  readonly map: SeaMap;
  readonly heroes: Hero[];
  readonly harbors: Fort[];
  readonly towers: Fort[];
  boats: Boat[] = [];
  /** Schießbare Ziele je Team, zu Beginn jedes Takts gesammelt: Suchen läuft hundertfach pro Takt */
  private marks: Unit[][] = [];
  /** Inseln nach Feldern von CELL Einheiten sortiert */
  private readonly shoreGrid = new Map<number, { x: number; y: number; r: number }[]>();
  private frame = 0;
  loot: { id: number; x: number; y: number; kind: number }[] = [];
  readonly quests: Quest[];
  /** So lange kämpft ein Team nach dem Sieg über den Kraken stärker */
  boon: number[];
  /** Festung gefallen: Das Team ist raus */
  readonly out: boolean[];
  private readonly crew: number;
  private shots: Shot[] = [];
  private queue: { at: number; team: number; lane: number; kind: number }[] = [];
  private wave = 0;
  private nextWave = 0;
  private nextLoot = 25;
  private nextId = TROOP_ID;
  private storm = false;
  private readonly limit: number;
  private events: (string | number)[][] = [];

  constructor(readonly seats: readonly Seat[], settings: Settings, readonly random: () => number = Math.random) {
    this.map = MAPS.find((m) => m.id === settings.map) ?? pickMap(random);
    this.boon = this.map.harbors.map(() => 0); this.out = this.map.harbors.map(() => false);
    for (const q of this.map.isles) for (let u = Math.floor((q.x - q.r - 2) / CELL); u <= (q.x + q.r + 2) / CELL; u++) for (let v = Math.floor((q.y - q.r - 2) / CELL); v <= (q.y + q.r + 2) / CELL; v++) {
      const key = v * 1000 + u, list = this.shoreGrid.get(key);
      if (list) list.push(q); else this.shoreGrid.set(key, [q]);
    }
    this.crew = Math.max(...this.map.harbors.map((_, t) => seats.filter((s) => s.team === t).length));
    // Gleichwertige Buchten bekommen dieselbe Reihenfolge, damit kein Team Glück braucht
    this.quests = this.map.rows.map((row) => { return { kind: -1, round: row, at: QUEST_FIRST + row * 9, until: 0, team: -1, progress: 0, carrier: -1, target: -1 }; });
    this.limit = Number(settings.time) * 60;
    const fort = (id: number, team: number, lane: number, x: number, y: number, d: typeof TOWER): Fort => ({ id, team, lane, x, y, r: d.r, hp: d.hp, max: d.hp, reload: 0, slow: 0 });
    this.harbors = this.map.harbors.map((h, t) => fort(HARBOR_ID + t, t, -1, h.x, h.y, HARBOR));
    this.towers = this.map.towers.map((t, k) => fort(TOWER_ID + k, t.team, t.lane, t.x, t.y, TOWER));
    this.heroes = seats.map((_, i) => ({
      id: i, i, team: 0, x: 0, y: 0, r: 1, dir: 0, speed: 0, hp: 0, max: 0, alive: false, back: 0, hull: 0, gold: START_GOLD, kills: 0, deaths: 0, dealt: 0, reload: 0, slow: 0,
      slots: [{ g: 0, level: 1, wait: 0 }], cool: 0, active: 0, recall: 0, quiet: 0, push: new Map(), mx: 0, my: 0, use: false, home: false,
      mind: { think: 0, lane: -1, wish: null, back: false, bay: -1, x: 0, y: 0 },
    }));
    this.heroes.forEach((h) => this.launch(h));
  }

  // ---------- Werte eines Schiffs ----------
  private bonus(h: Hero, key: "hp" | "speed" | "repair" | "range" | "rate"): number { let n = 0; for (const s of h.slots) n += (GEAR[s.g][key] ?? 0) * LEVEL_POWER[s.level]; return n; }
  gunRange(h: Hero, g: number): number { return GEAR[g].gun!.range * (1 + this.bonus(h, "range")); }
  docked(h: Hero): boolean { return !h.alive || dist(h, this.harbors[h.team]) < DOCK; }
  /** Straßen eines Teams, an deren anderem Ende noch jemand ist */
  lanesOf(team: number): number[] { return this.map.lanes.flatMap((l, k) => (l.ends.includes(team) && !this.out[this.rival(team, k)] ? [k] : [])); }
  rival(team: number, lane: number): number { const [a, b] = this.map.lanes[lane].ends; return a === team ? b : a; }
  /** Fährt dieses Team die Rinne vom Ende her? */
  back(team: number, lane: number): boolean { return this.map.lanes[lane].ends[1] === team; }
  open(team: number): boolean { return this.storm || this.map.lanes.some((l, k) => l.ends.includes(team) && this.laneOpen(team, k)); }
  /** Alle Türme dieses Teams in dieser Fahrrinne gefallen? */
  laneOpen(team: number, lane: number): boolean { return !this.towers.some((t) => t.team === team && t.lane === lane && t.hp > 0); }
  /** Weg entlang der Fahrrinne, von der eigenen Festung aus gemessen */
  progress(team: number, lane: number, u: { x: number; y: number }): number { const l = this.map.lanes[lane], s = laneProgress(l, u.x, u.y); return this.back(team, lane) ? l.length - s : s; }
  lanePoint(team: number, lane: number, s: number): { x: number; y: number } { const l = this.map.lanes[lane]; return laneAt(l, this.back(team, lane) ? l.length - s : s); }
  /** Richtung von der Festung zur Kartenmitte */
  private facing(team: number): number { const b = this.map.harbors[team]; return Math.atan2(this.map.h / 2 - b.y, this.map.w / 2 - b.x); }

  private refit(h: Hero): void {
    const max = HULLS[h.hull].hp + this.bonus(h, "hp"), share = h.max ? h.hp / h.max : 1;
    h.max = Math.round(max); h.hp = h.alive ? h.max * share : 0; h.r = HULLS[h.hull].len * 0.36;
  }
  private launch(h: Hero): void {
    h.team = this.seats[h.i].team;
    const b = this.harbors[h.team], mates = this.heroes.filter((q) => this.seats[q.i].team === h.team), n = mates.indexOf(h), rows = Math.min(5, mates.length), side = ((n % rows) - (rows - 1) / 2) * 2.2, far = 7 + Math.floor(n / rows) * 3.4, a = this.facing(h.team);
    Object.assign(h, { x: b.x + Math.cos(a) * far - Math.sin(a) * side, y: b.y + Math.sin(a) * far + Math.cos(a) * side, dir: a, speed: 0, alive: true, back: 0, recall: 0, active: 0, slow: 0, quiet: 9, use: false, home: false });
    h.max = 0; this.refit(h); h.hp = h.max;
    h.push.clear();
    this.events.push(["spawn", h.i]);
  }

  input(i: number, m: Record<string, unknown>): void {
    const h = this.heroes[i];
    if (!h || this.over) return;
    if ("x" in m || "y" in m) {
      const n = (v: unknown) => { const q = Number(v); return Number.isFinite(q) ? Math.max(-1, Math.min(1, q)) : 0; };
      h.mx = n(m.x); h.my = n(m.y);
      if (m.a === 1) h.use = true;
      if (m.b === 1) h.home = true;
    }
    if (Number.isInteger(m.gear)) this.buyGear(h, m.gear as number);
    if (Number.isInteger(m.hull)) this.buyHull(h, m.hull as number);
    if (Number.isInteger(m.sell)) this.sell(h, m.sell as number);
  }

  // ---------- Werft ----------
  private refuse(h: Hero, why: string): false { this.events.push(["no", h.i, why]); return false; }
  /** Neu einbauen oder Vorhandenes eine Stufe verbessern */
  buyGear(h: Hero, g: number): boolean {
    if (!GEAR[g]) return false;
    if (!this.docked(h)) return this.refuse(h, "Das geht nur im Hafen");
    const own = h.slots.find((s) => s.g === g), level = (own?.level ?? 0) + 1;
    if (level > MAX_LEVEL) return this.refuse(h, "Schon auf höchster Stufe");
    if (!own && h.slots.length >= HULLS[h.hull].slots) return this.refuse(h, "Kein Platz mehr an Bord");
    const price = gearPrice(g, level);
    if (h.gold < price) return this.refuse(h, "Zu wenig Gold");
    h.gold -= price;
    if (own) own.level = level; else h.slots.push({ g, level, wait: 0.5 });
    this.refit(h);
    this.events.push(["buy", h.i, g]);
    return true;
  }
  buyHull(h: Hero, n: number): boolean {
    if (!HULLS[n] || n === h.hull) return false;
    if (!this.docked(h)) return this.refuse(h, "Das geht nur im Hafen");
    if (h.slots.length > HULLS[n].slots) return this.refuse(h, "Zu viele Teile an Bord, erst etwas verkaufen");
    const price = hullPrice(h.hull, n);
    if (h.gold < price) return this.refuse(h, "Zu wenig Gold");
    h.gold -= price; h.hull = n; h.active = 0;
    this.refit(h);
    this.events.push(["hull", h.i, n]);
    return true;
  }
  sell(h: Hero, slot: number): boolean {
    const s = h.slots[slot];
    if (!s) return false;
    if (!this.docked(h)) return this.refuse(h, "Das geht nur im Hafen");
    if (GEAR[s.g].gun && h.slots.filter((q) => GEAR[q.g].gun).length < 2) return this.refuse(h, "Eine Waffe muss an Bord bleiben");
    h.gold += gearValue(s.g, s.level);
    h.slots.splice(slot, 1);
    this.refit(h);
    this.events.push(["sell", h.i]);
    return true;
  }

  // ---------- Ziele, Schüsse, Schaden ----------
  /** Alles Lebende eines Teams, auf das man schießen darf */
  *targets(team: number): Generator<Unit> {
    for (const h of this.heroes) if (h.alive && h.team === team) yield h;
    for (const b of this.boats) if (b.team === team && b.hp > 0) yield b;
    for (const t of this.towers) if (t.team === team && t.hp > 0) yield t;
    if (!this.out[team] && this.open(team)) yield this.harbors[team];
  }
  /** Alles Schießbare der gegnerischen Teams */
  *foes(team: number): Generator<Unit> { for (let t = 0; t < this.out.length; t++) if (t !== team) yield* this.targets(t); }
  /** Alles, was Schüsse eines Teams treffen können: Gegner und Neutrale. Neutrale treffen nur Heldenschiffe. */
  *victims(team: number): Generator<Unit> {
    if (team === WILD) { for (const h of this.heroes) if (h.alive) yield h; return; }
    yield* this.foes(team);
    for (const b of this.boats) if (b.team === WILD && b.hp > 0) yield b;
  }
  /** Nächstes Ziel; Abstand zählt ab der Bordwand */
  private nearest(u: Unit, range: number, weight?: (t: Unit) => number, wild = false): Unit | null {
    let best: Unit | null = null, score = Infinity;
    const scan = (list: Unit[]) => {
      for (const t of list) {
        const dx = Math.abs(u.x - t.x), dy = Math.abs(u.y - t.y), most = range + t.r;
        if (dx > most || dy > most || t.hp <= 0) continue;
        const d = Math.sqrt(dx * dx + dy * dy) - t.r;
        if (d > range) continue;
        const q = d * (weight ? weight(t) : 1);
        if (q < score) { score = q; best = t; }
      }
    };
    if (u.team === WILD) scan(this.heroes); else { this.out.forEach((_, t) => { if (t !== u.team) scan(this.marks[t]); }); if (wild) scan(this.marks[WILD]); }
    return best;
  }
  private fire(from: Unit, target: Unit, g: number, damage: number, speed: number, hero = -1, slot = 0, siege = 1): void {
    const left = Math.max(0.05, dist(from, target) / speed);
    this.shots.push({ left, target, x: target.x, y: target.y, damage: damage * (this.boon[from.team] > 0 ? 1.3 : 1), team: from.team, hero, g, siege });
    this.events.push(["s", from.id, target.id, g, round(left), slot]);
  }
  private alive(u: Unit): boolean { return u.hp > 0; }
  private hurt(u: Unit, damage: number, team: number, hero: number): void {
    if (!this.alive(u) || this.over || u.team === team) return;
    if (u.id < HARBOR_ID) {
      const h = u as Hero;
      if (h.active > 0 && HULLS[h.hull].ability === "eisen") damage /= 3;
      h.recall = 0; h.quiet = 0;
      if (hero >= 0) h.push.set(hero, this.time);
    } else if (u.id < TOWER_ID && !this.open(u.team)) return;
    if (this.storm && u.id >= HARBOR_ID && u.id < TROOP_ID) damage *= 2.5 + 4 * (this.time / this.limit - 0.6) / 0.4; // im Sturm bröckeln die Mauern immer schneller, damit es ein Ende gibt
    if (hero >= 0) this.heroes[hero].dealt += Math.min(u.hp, damage);
    u.hp -= damage;
    if (u.hp > 0) return;
    u.hp = 0;
    if (u.id < HARBOR_ID) this.sink(u as Hero, team, hero);
    else if (u.id < TOWER_ID) this.fall(u.team, team);
    else if (u.id < TROOP_ID) {
      this.events.push(["fort", u.id, team]);
      for (const h of this.heroes) if (h.team === team) this.pay(h, 130);
    } else {
      const gold = TROOPS[(u as Boat).kind].gold, bay = (u as Boat).bay;
      if (bay >= 0 && team !== WILD) this.quests[bay].team = team;
      this.events.push(["gone", u.id, round(u.x), round(u.y), (u as Boat).kind]);
      for (const h of this.heroes) if (h.team === team) { if (h.i === hero) this.pay(h, gold); else if (h.alive && dist(h, u) < NEAR) this.pay(h, Math.round(gold * 0.4)); }
    }
  }
  private pay(h: Hero, gold: number): void { h.gold += gold; if (this.seats[h.i].pid) this.events.push(["gold", h.i, gold]); }
  private sink(h: Hero, team: number, hero: number): void {
    h.alive = false; h.deaths++; h.speed = 0; h.recall = 0; h.active = 0;
    h.back = Math.min(20, 5 + this.time / 60);
    // Der letzte Schuss kam von Truppen oder Turm: Wer zuletzt getroffen hat, bekommt den Abschuss
    const recent = [...h.push].filter(([, at]) => this.time - at < 8).sort((a, b) => b[1] - a[1]).map(([i]) => i).filter((i) => this.heroes[i].team !== h.team);
    const killer = hero >= 0 ? hero : recent[0] ?? -1;
    if (killer >= 0) { this.heroes[killer].kills++; this.pay(this.heroes[killer], Math.round(180 + this.time / 5)); }
    for (const i of recent) if (i !== killer) this.pay(this.heroes[i], 90);
    h.push.clear();
    this.events.push(["sunk", h.i, killer]);
  }
  /** Eine Festung sinkt: Ihr Team scheidet mit allen Schiffen aus. Bleibt nur eines übrig, hat es gewonnen. */
  private fall(team: number, by: number): void {
    this.out[team] = true;
    this.events.push(["fall", team, by]);
    const left = this.out.flatMap((o, t) => (o ? [] : [t]));
    if (left.length < 2) return this.finish(left[0] ?? by);
    for (const t of this.towers) if (t.team === team) t.hp = 0;
    for (const b of this.boats) if (b.team === team) b.hp = 0;
    this.queue = this.queue.filter((q) => q.team !== team && !this.out[this.rival(q.team, q.lane)]);
    for (const h of this.heroes) { if (h.team === team) Object.assign(h, { alive: false, hp: 0, back: 0, speed: 0, recall: 0, active: 0 }); else if (h.team === by) this.pay(h, 350); }
  }
  private finish(winner: number): void { if (this.over) return; this.over = true; this.winner = winner; this.events.push(["win", winner]); }

  private land(s: Shot): void {
    const gun = s.g < GEAR.length ? GEAR[s.g].gun : undefined, splash = gun?.splash ?? (s.g === SHELL ? 1.2 : 0), power = (u: Unit) => s.damage * (u.id >= HARBOR_ID && u.id < TROOP_ID ? s.siege : 1);
    const t = s.target;
    if (splash) {
      for (const u of [...this.victims(s.team)]) { const d = dist(u, s) - u.r; if (d < splash) this.hurt(u, power(u) * (u === t ? 1 : 0.7), s.team, s.hero); }
      return;
    }
    if (!this.alive(t)) return;
    const mobile = t.id < HARBOR_ID || (t.id >= TROOP_ID && (t as Boat).kind !== KRAKEN);
    if (gun?.slow && mobile) t.slow = gun.slow;
    if (gun?.pull && mobile && s.hero >= 0) { const h = this.heroes[s.hero], d = dist(h, t); if (h.alive && d > 3) { t.x += ((h.x - t.x) / d) * gun.pull; t.y += ((h.y - t.y) / d) * gun.pull; } }
    this.hurt(t, power(t), s.team, s.hero);
    if (gun?.chain) {
      const hit = new Set<Unit>([t]);
      let from: Unit = t;
      for (let k = 0; k < gun.chain; k++) {
        const next = [...this.victims(s.team)].filter((u) => !hit.has(u) && dist(u, from) - u.r < 4).sort((a, b) => dist(a, from) - dist(b, from))[0];
        if (!next) break;
        this.events.push(["arc", from.id, next.id, round(from.x), round(from.y), round(next.x), round(next.y)]);
        hit.add(next); this.hurt(next, power(next) * 0.7, s.team, s.hero); from = next;
      }
    }
  }

  // ---------- Bewegung ----------
  /** Aus Inseln, Türmen und Festungen herausschieben, im Meer bleiben */
  private clear(u: Unit): void {
    const out = (x: number, y: number, r: number) => { const dx = u.x - x, dy = u.y - y, d = Math.hypot(dx, dy) || 0.01, need = r + u.r * 0.7; if (d < need) { u.x = x + (dx / d) * need; u.y = y + (dy / d) * need; } };
    for (const q of this.shoreGrid.get(Math.floor(u.y / CELL) * 1000 + Math.floor(u.x / CELL)) ?? []) out(q.x, q.y, q.r);
    for (const q of this.towers) if (q.hp > 0) out(q.x, q.y, q.r);
    for (const q of this.harbors) out(q.x, q.y, q.r);
    u.x = Math.max(u.r, Math.min(this.map.w - u.r, u.x)); u.y = Math.max(u.r, Math.min(this.map.h - u.r, u.y));
  }

  private sail(h: Hero): void {
    const hull = HULLS[h.hull], want = Math.min(1, Math.hypot(h.mx, h.my));
    let top = hull.speed * (1 + this.bonus(h, "speed"));
    if (h.active > 0 && hull.ability === "segel") top *= 1.75;
    if (h.slow > 0) { h.slow -= DT; top *= 0.6; }
    if (this.map.mud.some((q) => dist(q, h) < q.r)) top *= 0.6;
    if (want > 0.15) {
      const turn = Math.atan2(Math.sin(Math.atan2(h.my, h.mx) - h.dir), Math.cos(Math.atan2(h.my, h.mx) - h.dir)), most = hull.turn * DT;
      h.dir += Math.max(-most, Math.min(most, turn));
      // In engen Kurven langsamer, damit das Schiff nicht seitlich driftet
      top *= want * (0.35 + 0.65 * Math.max(0, Math.cos(turn)));
    } else top = 0;
    h.speed += Math.max(-9 * DT, Math.min(7 * DT, top - h.speed));
    h.x += Math.cos(h.dir) * h.speed * DT; h.y += Math.sin(h.dir) * h.speed * DT;
    for (const q of this.heroes) if (q !== h && q.alive) { const d = dist(h, q), need = (h.r + q.r) * 0.9; if (d < need) { const a = d > 0.01 ? Math.atan2(h.y - q.y, h.x - q.x) : h.i; h.x += Math.cos(a) * (need - d) * 0.5; h.y += Math.sin(a) * (need - d) * 0.5; } }
    this.clear(h);
  }

  private hero(h: Hero): void {
    if (this.out[h.team]) return;
    if (!h.alive) { h.back -= DT; if (h.back <= 0) this.launch(h); return; }
    h.quiet += DT;
    this.sail(h);
    // Zurück zum Hafen: stillhalten, Treffer brechen ab
    if (h.home && !h.recall && !this.docked(h)) { h.recall = RECALL; this.events.push(["recall", h.i]); }
    h.home = false;
    if (h.recall > 0) {
      if (Math.hypot(h.mx, h.my) > 0.4 && h.recall < RECALL - 0.5) h.recall = 0;
      else if ((h.recall -= DT) <= 0) {
        const share = h.hp / h.max;
        this.launch(h); h.hp = h.max * share;
      }
    }
    const dock = this.docked(h);
    h.hp = Math.min(h.max, h.hp + (this.bonus(h, "repair") + (dock ? h.max * 0.14 : h.quiet > 6 ? h.max * 0.012 : 0)) * DT);
    // Fähigkeit
    const ab = ABILITIES[HULLS[h.hull].ability];
    h.cool -= DT; h.active -= DT;
    if (h.use && h.cool <= 0) {
      h.cool = ab.cooldown; h.active = ab.lasts; h.recall = 0;
      this.events.push(["use", h.i]);
      if (HULLS[h.hull].ability === "welle") for (const u of [...this.victims(h.team)]) {
        const d = dist(h, u);
        if (d - u.r > 6) continue;
        if (u.id < HARBOR_ID || (u.id >= TROOP_ID && (u as Boat).kind !== KRAKEN)) { u.x += ((u.x - h.x) / (d || 1)) * 3; u.y += ((u.y - h.y) / (d || 1)) * 3; u.slow = 1.5; this.clear(u); }
        this.hurt(u, 160, h.team, h.i);
      }
    }
    h.use = false;
    // Dauerfeuer: Jede Waffe sucht sich selbst das nächste Ziel in ihrer Reichweite
    const rate = (1 + this.bonus(h, "rate")) * (h.active > 0 && HULLS[h.hull].ability === "salve" ? 3 : 1);
    h.slots.forEach((s, k) => {
      const gun = GEAR[s.g].gun;
      if (!gun || (s.wait -= DT * rate) > 0) return;
      const t = this.nearest(h, this.gunRange(h, s.g), (u) => (u.id < HARBOR_ID ? 0.75 : u.id < TROOP_ID ? (gun.siege ? 0.5 : 1.4) : 1), true);
      if (!t) { s.wait = 0; return; }
      s.wait = gun.reload;
      this.fire(h, t, s.g, gun.damage * LEVEL_POWER[s.level], gun.speed, h.i, k, gun.siege);
    });
    for (const l of this.loot) if (dist(h, l) < h.r + 0.9) {
      l.id = -1;
      if (l.kind) h.hp = Math.min(h.max, h.hp + h.max * 0.5); else this.pay(h, 120);
      this.events.push(["loot", h.i, l.kind]);
    }
    this.loot = this.loot.filter((l) => l.id >= 0);
  }

  private strength(): number { return 1 + Math.max(0, this.time) / 60 * 0.15; }
  private boat(b: Boat): void {
    if (b.team === WILD) return this.wild(b);
    const type = TROOPS[b.kind];
    b.reload -= DT; b.think -= DT;
    if (b.slow > 0) b.slow -= DT;
    let t = b.think > 0 ? this.unit(b.aim) : null;
    if (!t || !this.alive(t) || dist(b, t) - t.r > type.range) {
      t = this.nearest(b, type.range, (u) => (u.id < HARBOR_ID ? 1.3 : u.id < TROOP_ID && b.kind === 2 ? 0.5 : 1));
      b.aim = t?.id ?? -1; b.think = 0.5;
    }
    b.s = this.progress(b.team, b.lane, b);
    let dx = 0, dy = 0;
    if (t) {
      if (b.reload <= 0) { b.reload = type.reload; this.fire(b, t, b.kind === 1 ? SHELL : BALL, type.damage * this.strength(), b.kind === 1 ? 9 : 13, -1, 0, type.siege); }
    } else {
      const ahead = this.lanePoint(b.team, b.lane, b.s + 4), a = Math.atan2(ahead.y - b.y, ahead.x - b.x);
      dx = Math.cos(a); dy = Math.sin(a);
      // Seitlicher Platz in der Rinne, damit die Boote nicht im Gänsemarsch fahren
      const mid = this.lanePoint(b.team, b.lane, b.s), off = (b.x - mid.x) * -dy + (b.y - mid.y) * dx, fix = Math.max(-0.5, Math.min(0.5, (b.side - off) * 0.4));
      dx += -Math.sin(a) * fix; dy += Math.cos(a) * fix;
    }
    let px = 0, py = 0;
    for (const o of this.boats) if (o !== b) { const ox = b.x - o.x, oy = b.y - o.y, need = b.r + o.r + 0.25; if (ox > need || ox < -need || oy > need || oy < -need) continue; const d = Math.sqrt(ox * ox + oy * oy); if (d < need) { const k = (need - d) / need; px += d > 0.01 ? (ox / d) * k : 0.1; py += d > 0.01 ? (oy / d) * k : b.id % 2 ? k : -k; } }
    for (const o of this.heroes) if (o.alive) { const ox = b.x - o.x, oy = b.y - o.y, d = Math.hypot(ox, oy) || 0.01, need = b.r + o.r; if (d < need) { px += (ox / d) * 1.2; py += (oy / d) * 1.2; } }
    const v = type.speed * (b.slow > 0 ? 0.55 : 1), mx = dx * v + px * 2.5, my = dy * v + py * 2.5;
    b.x += mx * DT; b.y += my * DT;
    const face = t ? Math.atan2(t.y - b.y, t.x - b.x) : Math.atan2(my, mx);
    b.dir += Math.atan2(Math.sin(face - b.dir), Math.cos(face - b.dir)) * Math.min(1, DT * 4);
    this.clear(b);
  }
  /** Piraten bewachen ihre Bucht, der Krake bleibt, wo er ist */
  private wild(b: Boat): void {
    const type = TROOPS[b.kind], home = this.map.bays[b.bay];
    b.reload -= DT;
    if (b.slow > 0) b.slow -= DT;
    const t = this.nearest(b, type.range + 1.5, undefined, true);
    if (!t) b.hp = Math.min(b.max, b.hp + b.max * 0.04 * DT); // wer abhaut, fängt später von vorn an
    if (t && b.reload <= 0 && dist(b, t) - t.r < type.range) { b.reload = type.reload; this.fire(b, t, b.kind === KRAKEN ? SHELL : BALL, type.damage * this.strength(), b.kind === KRAKEN ? 9 : 13); }
    if (b.kind === KRAKEN) return;
    // Kreisen um die Mitte der Bucht
    const a = Math.atan2(b.y - home.y, b.x - home.x) + 0.7, r = 1.6, gx = home.x + Math.cos(a) * r - b.x, gy = home.y + Math.sin(a) * r - b.y, d = Math.hypot(gx, gy) || 1, v = type.speed * 0.5 * (b.slow > 0 ? 0.5 : 1);
    b.x += (gx / d) * v * DT; b.y += (gy / d) * v * DT;
    const face = t ? Math.atan2(t.y - b.y, t.x - b.x) : Math.atan2(gy, gx);
    b.dir += Math.atan2(Math.sin(face - b.dir), Math.cos(face - b.dir)) * Math.min(1, DT * 4);
    this.clear(b);
  }
  private launchBoat(team: number, lane: number, kind: number, x: number, y: number, side: number, bay = -1): void {
    const hp = TROOPS[kind].hp * this.strength();
    this.boats.push({ id: this.nextId++, team, lane, kind, x, y, r: TROOPS[kind].r, hp, max: hp, reload: this.random(), slow: 0, dir: team === WILD ? 0 : this.facing(team), side, aim: -1, think: 0, s: 0, bay });
  }

  // ---------- Nebenaufträge ----------
  /** Schiffe, die gerade in dieser Bucht liegen */
  private visitors(k: number, reach = BAY): Hero[] { return this.heroes.filter((h) => h.alive && dist(h, this.map.bays[k]) < reach); }
  private openBay(k: number, q: Quest): void {
    const order = this.time < 200 ? [0, NEST, CARGO, BEACON] : [0, NEST, BEACON, CARGO, BEAST], b = this.map.bays[k];
    q.kind = order[q.round++ % order.length];
    Object.assign(q, { team: -1, progress: 0, carrier: -1, target: -1, until: this.time + QUEST_STAYS });
    if (q.kind === CARGO) {
      // Zielbucht: die am weitesten entfernte
      const far = this.map.bays.map((p, i) => ({ i, d: dist(p, b) })).filter((p) => p.i !== k).sort((x, y) => y.d - x.d);
      q.target = far[0].i;
    }
    if (q.kind === NEST) for (let n = 0; n < 3; n++) this.launchBoat(WILD, -1, PIRATE, b.x + Math.cos(n * 2.1) * 1.5, b.y + Math.sin(n * 2.1) * 1.5, 0, k);
    if (q.kind === BEAST) this.launchBoat(WILD, -1, KRAKEN, b.x, b.y, 0, k);
    this.events.push(["quest", k, q.kind]);
  }
  private closeBay(k: number, q: Quest): void { this.boats = this.boats.filter((b) => b.bay !== k); q.kind = -1; q.carrier = -1; q.at = this.time + QUEST_PAUSE; }
  /** Geschafft: Helfer in der Bucht verdienen am meisten, der Rest des Teams bekommt etwas ab */
  private reward(k: number, q: Quest, team: number, place = k): void {
    const type = QUESTS[q.kind], grow = 1 + this.time / 600, near = new Set(this.visitors(place, 12));
    for (const h of this.heroes) if (h.team === team) this.pay(h, Math.round((near.has(h) ? type.gold : type.share) * grow));
    if (q.kind === BEACON) this.lanesOf(team).forEach((lane) => this.queue.push({ at: this.time, team, lane, kind: 2 }, { at: this.time + 1, team, lane, kind: 2 }));
    if (q.kind === BEAST) this.boon[team] = BOON;
    this.events.push(["done", place, q.kind, team]);
    this.closeBay(k, q);
  }
  private bay(k: number, q: Quest): void {
    if (q.kind < 0) { if (this.time >= q.at) this.openBay(k, q); return; }
    const here = this.visitors(k);
    if (q.kind === NEST || q.kind === BEAST) { if (!this.boats.some((b) => b.bay === k && b.hp > 0)) return this.reward(k, q, q.team); }
    else if (q.kind === CARGO) {
      if (q.carrier >= 0) {
        const h = this.heroes[q.carrier];
        if (!h.alive || this.time > q.until) { this.events.push(["lost", h.i]); return this.closeBay(k, q); }
        if (dist(h, this.map.bays[q.target]) < BAY) return this.reward(k, q, h.team, q.target);
        return;
      }
      const h = here.find((v) => !driver(this.seats[v.i]) && !this.quests.some((o) => o.carrier === v.i));
      if (h) { q.carrier = h.i; q.until = this.time + CARGO_TIME; this.events.push(["cargo", h.i, q.target]); return; }
    } else {
      // Halten: Sind mehrere Teams da, geht nichts voran. Ein neues Team muss erst abbauen, was das andere geschafft hat.
      const teams = new Set(here.map((h) => h.team)), step = DT / QUESTS[q.kind].hold;
      if (teams.size === 1) {
        const team = here[0].team;
        if (q.team !== team) { q.progress -= step * 2; if (q.progress <= 0) { q.team = team; q.progress = 0; } }
        else q.progress += step * Math.min(1.6, 1 + (here.length - 1) * 0.3);
        if (q.progress >= 1) return this.reward(k, q, team);
      } else if (!teams.size) q.progress = Math.max(0, q.progress - step * 0.5);
    }
    if (this.time > q.until && !this.visitors(k, 11).length) this.closeBay(k, q);
  }
  unit(id: number): Unit | null { return id < 0 ? null : id < HARBOR_ID ? this.heroes[id] ?? null : id < TOWER_ID ? this.harbors[id - HARBOR_ID] : id < TROOP_ID ? this.towers[id - TOWER_ID] ?? null : this.boats.find((b) => b.id === id) ?? null; }

  private fort(f: Fort, d: typeof TOWER): void {
    f.reload -= DT;
    if (f.hp <= 0 || f.reload > 0) return;
    const t = this.nearest(f, d.range, (u) => (u.id < HARBOR_ID ? 4 : 1)); // Truppen ziehen das Feuer auf sich
    if (!t) return;
    f.reload = d.reload;
    this.fire(f, t, FORT, d.damage * (this.storm ? 0.6 : 0.7 + 0.3 * this.strength()), 14);
  }

  /** Fahrrinne, in deren Nähe ein Schiff gerade ist */
  laneOf(u: { x: number; y: number }): number { let best = 0, d = Infinity; this.map.lanes.forEach((l, k) => { const g = laneGap(l, u.x, u.y); if (g < d) { d = g; best = k; } }); return best; }
  /** Verteilt eine Welle: drei Boote für jede Straße, der Rest zuerst dorthin, wo am wenigsten eigene Heldenschiffe helfen */
  share(team: number): number[] {
    const mine = this.lanesOf(team), sizes = this.map.lanes.map((_, k) => (mine.includes(k) ? 3 : 0)), help = sizes.map(() => 0);
    for (const h of this.heroes) if (h.team === team && h.alive && !this.docked(h)) help[this.laneOf(h)]++;
    const order = [...mine].sort((a, b) => help[a] - help[b] || a - b);
    for (let left = waveSize(mine.length, this.crew) - 3 * mine.length, k = 0; left > 0; left--, k++) {
      const lane = order[k % order.length];
      if (sizes[lane] < LANE_MAX) sizes[lane]++;
    }
    return sizes;
  }
  private spawnWaves(): void {
    if (this.time >= this.nextWave) {
      this.nextWave += WAVE_EVERY; this.wave++;
      for (const team of this.out.keys()) if (!this.out[team]) this.share(team).forEach((size, lane) => {
        if (!size) return;
        const list = Array.from({ length: size }, (_, k) => Number(k % 4 === 3));
        if (this.wave > 12) list.push(1);
        if (this.wave % 3 === 0 || this.storm) list.unshift(2);
        if (this.storm) list.unshift(2);
        if (this.laneOpen(this.rival(team, lane), lane)) list.unshift(2); // freie Bahn: Verstärkung
        list.forEach((kind, k) => this.queue.push({ at: this.time + (k * 6.4) / Math.max(8, list.length), team, lane, kind }));
      });
    }
    for (const q of this.queue) if (this.time >= q.at) { const p = this.lanePoint(q.team, q.lane, 0); this.launchBoat(q.team, q.lane, q.kind, p.x, p.y + (this.random() - 0.5) * 2, (this.random() - 0.5) * Math.min(4.6, 3 + this.crew * 0.2)); }
    this.queue = this.queue.filter((q) => this.time < q.at);
  }

  step(): void {
    if (this.over) return;
    this.time += DT;
    if (this.time < 0) return;
    this.spawnWaves();
    this.boon = this.boon.map((v) => Math.max(0, v - DT));
    this.quests.forEach((q, k) => this.bay(k, q));
    if (this.time >= this.nextLoot) {
      this.nextLoot = this.time + 18;
      const free = this.map.loot.filter((p) => !this.loot.some((l) => l.x === p.x && l.y === p.y));
      if (free.length) this.loot.push({ id: this.nextId++, ...free[Math.floor(this.random() * free.length)], kind: this.random() < 0.65 ? 0 : 1 });
    }
    this.marks = this.out.map((_, t) => [...this.targets(t)]);
    this.marks[WILD] = this.boats.filter((b) => b.team === WILD);
    for (const h of this.heroes) {
      const level = driver(this.seats[h.i]);
      h.gold += INCOME * DT * (level ? [1, 0.6, 1, 1.35][level] : 1);
      if (level) captain(this, h, level);
      this.hero(h);
    }
    for (const b of this.boats) if (b.hp > 0) this.boat(b);
    for (const t of this.towers) this.fort(t, TOWER);
    for (const t of this.harbors) this.fort(t, HARBOR);
    const due: Shot[] = [];
    for (const s of this.shots) { if (this.alive(s.target)) { s.x = s.target.x; s.y = s.target.y; } if ((s.left -= DT) <= 0) due.push(s); }
    this.shots = this.shots.filter((s) => s.left > 0);
    for (const s of due) this.land(s);
    this.boats = this.boats.filter((b) => b.hp > 0);
    if (!this.storm && this.time > this.limit * 0.6) { this.storm = true; this.events.push(["storm"]); }
    if (this.time >= this.limit) {
      const rank = this.out.flatMap((o, t) => (o ? [] : [{
        t, walls: this.harbors[t].hp / HARBOR.hp + this.towers.reduce((n, q) => n + (q.team === t ? q.hp / TOWER.hp : 0), 0),
        sunk: this.heroes.reduce((n, h) => n + (h.team === t ? h.kills : 0), 0),
      }])), top = Math.max(...rank.map((r) => r.walls)), best = rank.filter((r) => top - r.walls < 0.01).sort((p, q) => q.sunk - p.sunk); // Mauern gleich: versenkte Schiffe zählen
      this.finish(best[1]?.sunk === best[0].sunk ? -1 : best[0].t);
    }
  }

  intro(): Intro { return { map: this.map.id }; }
  snapshot(): Snap {
    const ev = this.events;
    this.events = [];
    const pct = (u: Unit) => (u.hp > 0 ? Math.max(1, Math.round((u.hp / u.max) * 100)) : 0);
    return {
      tm: round(this.time < 0 ? this.time : this.limit - this.time, 10), over: this.over, win: this.winner,
      p: this.heroes.map((h) => ({
        x: round(h.x), y: round(h.y), d: round(h.dir), hp: Math.ceil(h.hp), mx: h.max, on: Number(h.alive), bk: Math.max(0, Math.ceil(h.back)), hl: h.hull, au: Math.floor(h.gold), k: h.kills, n: h.deaths,
        cd: Math.max(0, Math.ceil(h.cool)), ac: Number(h.active > 0), rc: round(Math.max(0, h.recall), 10), sw: Number(h.slow > 0), dk: Number(this.docked(h)), cg: this.quests.find((q) => q.carrier === h.i)?.target ?? -1, sl: h.slots.map((s) => s.g * 10 + s.level),
      })),
      c: this.frame++ % 2 ? undefined : this.boats.map((b) => [b.id, b.kind, b.team, Math.round(b.x * PACK), Math.round(b.y * PACK), Math.round(Math.atan2(Math.sin(b.dir), Math.cos(b.dir)) * PACK), pct(b)]),
      f: [...this.harbors, ...this.towers].map(pct), o: this.out.map((_, t) => Number(this.open(t))),
      l: this.loot.map((l) => [l.id, l.x, l.y, l.kind]),
      q: this.quests.flatMap((q, k) => (q.kind < 0 ? [] : [[k, q.kind, q.team, Math.round(Math.max(0, q.progress) * 100), q.carrier]])), bn: this.boon.map(Math.ceil), ev,
    };
  }
}
