// src/games/breitseite/engine.ts — Spielregeln, ohne Browser und Netzwerk lauffähig
import { driver, type Match, type Seat, type Settings } from "../../kit/rooms";
import { captain, type Mind } from "./bots";
import { ABILITIES, BAY, BEACON, BEAST, BOMBER, BOON, BRANDER, CARGO, CARGO_TIME, DIVED, DOCK, DRIFT, EDDY, ERUPTION, FOG_LOUD, FOG_SIGHT, GEAR, gearPrice, gearStats, gearValue, HARBOR, HULL_REPAIR, hullOpen, HULLS, hullPrice, type Gun, GHOST, ICE_HP, INCOME, isBig, KRAKEN, LANE_MAX, LAVA, LEVIATHAN, MAX_LEVEL, MENDER, NEST, PIRATE, QUEST_FIRST, QUEST_PAUSE, QUEST_STAYS, QUESTS, REFREEZE, START_GOLD, SPIT, SWIRL_GOLD, TICK_RATE, TIDE_REST, TIDE_RUN, TOWER, TOWER_LEVELS, towerStats, TREASURE, TROOP_GROWTH, TROOPS, WAVE_EVERY, waveSize } from "./defs";
import { FINE, TURN, type BoatRow } from "./pack";
import { hullRadius, nudge, Sea, steer, topSpeed } from "./sail";
import { laneAt, laneGap, laneProgress, MAPS, siege, siegeStart, type SeaMap } from "./maps";
import { ground, SEAS, Tide, waveCount, type Force } from "./siege";

const DT = 1 / TICK_RATE;
const RECALL = 3;
const PATIENCE = 18;
/** Schaden je Sekunde beim Rammstoß */
const RAM = 420;
const NEAR = 10; // Mitverdienen in diesem Umkreis
/** Kennungen: Heldenschiffe 0 bis 15, Festungen ab 20, Türme ab 30, Eisschollen ab 70, Truppen ab 200 */
export const HARBOR_ID = 20, TOWER_ID = 30, ICE_ID = 70, TROOP_ID = 200;
/** Geschossarten nach den Waffen aus GEAR */
export const BALL = 20, SHELL = 21, FORT = 22;
/** Team der Piraten und Kraken */
export const WILD = 4;
/** Gemeinsam gegen die See: Die Angreifer sind Team 1 */
export const RAIDERS = 1;

export type Unit = { id: number; team: number; x: number; y: number; r: number; hp: number; max: number; reload: number; slow: number };
export type Boat = Unit & { kind: number; lane: number; dir: number; side: number; aim: number; think: number; s: number; bay: number; /** Goldschiff auf der Flucht */ flees: boolean; /** Endgegner: Sekunden bis zum nächsten Kunststück */ trick: number; /** So lange bleibt ein Angreifer noch im Gefecht stehen */ patience: number };
export type Fort = Unit & { lane: number; /** Ausbaustufe, nur Türme */ level: number };
/** Auftrag in einer Bucht: kind -1 = gerade nichts los */
export type Quest = { kind: number; round: number; at: number; until: number; team: number; progress: number; carrier: number; target: number };
export type Hero = Unit & {
  i: number; dir: number; speed: number; alive: boolean; back: number; hull: number; gold: number; kills: number; deaths: number; dealt: number;
  slots: { g: number; level: number; wait: number }[]; cool: number; active: number; /** Feuerbefehl eines Leuchtschiffs */ fury: number; /** Hat eben geschossen und verrät sich damit im Nebel */ loud: number; /** Im Nebel versteckt */ hidden: boolean; recall: number; quiet: number; push: Map<number, number>;
  mx: number; my: number; /** Nummer der letzten Eingabe */ seq: number; use: boolean; home: boolean; mind: Mind;
};
type Shot = { left: number; target: Unit; x: number; y: number; damage: number; team: number; hero: number; g: number; siege: number; gun?: Gun };
/** v: Fahrt, q: letzte verarbeitete Eingabe. Beides braucht das Handy, um das eigene Schiff vorauszuberechnen */
export type HeroView = { x: number; y: number; d: number; v: number; q: number; hp: number; mx: number; on: number; bk: number; hl: number; au: number; k: number; n: number; cd: number; ac: number; rc: number; sw: number; dk: number; cg: number; /** Im Nebel versteckt */ fg: number; sl: number[] };
export type Snap = {
  tm: number; over: boolean; win: number; p: HeroView[];
  /** Truppen in ganzen Zahlen (pack.ts). Nur in jedem zweiten Takt neu, sonst dieselbe Liste: Das spart Funkverkehr */
  c: BoatRow[];
  /** Zustand in Prozent: alle Festungen, dann alle Türme */
  f: number[];
  /** Ausbaustufe je Turm */
  tl: number[];
  /** Kleine Strudel: Kennung, x, y, Umkreis */
  wh: number[][];
  /** Festung angreifbar? */
  o: number[];
  l: number[][];
  /** Aufträge: Bucht, Art, führendes Team, Fortschritt in Prozent, Träger der Fracht */
  q: number[][];
  /** Restzeit der Kraken-Stärke je Team */
  bn: number[];
  /** Eisschollen: Zustand in Prozent */
  i?: number[];
  /** Strömung: 1 = Flut, -1 = Ebbe, 0 = Stillwasser */
  td?: number;
  /** Gegen die See: letzte Welle, Wellen insgesamt, Thema der nächsten (-1 = keine mehr), dann ihre Straßen. tm zählt bis zur nächsten Welle */
  w?: number[]; ev: (string | number)[][];
};
export type Intro = { map: string; /** Gemeinsam gegen die See */ siege?: boolean };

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
  private readonly sea: Sea;
  private frame = 0;
  private rows: BoatRow[] = [];
  /** Gemeinsam gegen die See: plant die Wellen. null = Teams gegeneinander */
  readonly tide: Tide | null;
  /** back: friert zu dieser Zeit (wieder) zu. row und till nur beim Treibeis: Nummer des Riegels, zu dieser Zeit ist er wieder weg */
  readonly ice: (Unit & { back: number; row?: number; till: number })[];
  private nextDrift = DRIFT.first;
  /** Glut, die gerade auf diese Stellen zufliegt */
  bombs: { x: number; y: number; at: number }[] = [];
  /** Lava, die auf dem Wasser brennt */
  lava: { x: number; y: number; till: number }[] = [];
  private nextFire = ERUPTION.first;
  private nextSpit = SPIT.first;
  private nextPrize = SWIRL_GOLD.first;
  /** kind: 0 = Gold, 1 = Reparatur, 2 = Strudelgold */
  loot: { id: number; x: number; y: number; kind: number; /** Versinkt zu dieser Zeit mit seinem Strudel */ till?: number }[] = [];
  private whirls: { id: number; x: number; y: number; from: number; till: number }[] = [];
  private nextEddy = EDDY.first;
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
  /** Gegen die See: Die letzte Welle ist versenkt */
  private calm = false;
  /** In der laufenden Welle fährt ein Endgegner mit */
  private grim = false;
  private readonly limit: number;
  private events: (string | number)[][] = [];

  constructor(readonly seats: readonly Seat[], settings: Settings, readonly random: () => number = Math.random) {
    const map = MAPS.find((m) => m.id === settings.map) ?? pickMap(random), together = settings.mode === "see", sides = together ? 2 : map.harbors.length;
    this.map = together ? siege(map) : map;
    this.boon = Array.from({ length: sides }, () => 0); this.out = this.boon.map(() => false);
    this.sea = new Sea(this.map);
    this.ice = this.map.ice.map((q, k) => ({ id: ICE_ID + k, team: WILD, x: q.x, y: q.y, r: q.r, hp: q.row === undefined ? ICE_HP : 0, max: ICE_HP, reload: 0, slow: 0, back: q.row === undefined ? 0 : Infinity, row: q.row, till: Infinity }));
    this.crew = Math.max(...this.map.harbors.map((_, t) => seats.filter((s) => s.team === t).length));
    // Gleichwertige Buchten bekommen dieselbe Reihenfolge, damit kein Team Glück braucht
    this.quests = this.map.rows.map((row) => { return { kind: -1, round: row, at: QUEST_FIRST + row * 9, until: 0, team: -1, progress: 0, carrier: -1, target: -1 }; });
    this.limit = Number(settings.time) * 60;
    this.tide = together ? new Tide(waveCount(Number(settings.time)), this.crew, this.map.lanes.length, settings.sea in SEAS ? settings.sea as Force : "mittel", random, ground(this.map.lanes.length, this.map.towers.length, this.crew)) : null;
    const fort = (id: number, team: number, lane: number, x: number, y: number, d: typeof TOWER): Fort => ({ id, team, lane, x, y, r: d.r, hp: d.hp, max: d.hp, reload: 0, slow: 0, level: 1 });
    this.harbors = this.map.harbors.map((h, t) => fort(HARBOR_ID + t, t, -1, h.x, h.y, HARBOR));
    this.towers = this.map.towers.map((t, k) => fort(TOWER_ID + k, t.team, t.lane, t.x, t.y, TOWER));
    this.heroes = seats.map((_, i) => ({
      id: i, i, team: 0, x: 0, y: 0, r: 1, dir: 0, speed: 0, hp: 0, max: 0, alive: false, back: 0, hull: 0, gold: START_GOLD, kills: 0, deaths: 0, dealt: 0, reload: 0, slow: 0,
      slots: [{ g: 0, level: 1, wait: 0 }], cool: 0, active: 0, fury: 0, loud: 0, hidden: false, recall: 0, quiet: 0, push: new Map(), mx: 0, my: 0, seq: 0, use: false, home: false,
      mind: { think: 0, lane: -1, wish: null, back: false, bay: -1, x: 0, y: 0 },
    }));
    this.heroes.forEach((h) => this.launch(h));
  }

  // ---------- Werte eines Schiffs ----------
  private bonus(h: Hero, key: "hp" | "speed" | "repair" | "range" | "rate"): number { let n = 0; for (const s of h.slots) n += gearStats(s.g, s.level)[key]; return n; }
  gunRange(h: Hero, s: { g: number; level: number }): number { return gearStats(s.g, s.level).gun!.range * (1 + this.bonus(h, "range")); }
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
    h.max = Math.round(max); h.hp = h.alive ? h.max * share : 0; h.r = hullRadius(h.hull);
  }
  private launch(h: Hero): void {
    h.team = this.seats[h.i].team;
    const b = this.harbors[h.team], mates = this.heroes.filter((q) => this.seats[q.i].team === h.team), n = mates.indexOf(h), rows = Math.min(5, mates.length), side = ((n % rows) - (rows - 1) / 2) * 2.2, far = 7 + Math.floor(n / rows) * 3.4, a = this.facing(h.team);
    Object.assign(h, { x: b.x + Math.cos(a) * far - Math.sin(a) * side, y: b.y + Math.sin(a) * far + Math.cos(a) * side, dir: a, speed: 0, alive: true, back: 0, recall: 0, active: 0, fury: 0, slow: 0, quiet: 9, use: false, home: false });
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
      if (Number.isInteger(m.q) && Math.abs(m.q as number) < 2 ** 30) h.seq = m.q as number;
      if (m.a === 1) h.use = true;
      if (m.b === 1) h.home = true;
    }
    if (Number.isInteger(m.gear)) this.buyGear(h, m.gear as number, m.way === 1 ? 1 : 0);
    if (Number.isInteger(m.hull)) this.buyHull(h, m.hull as number);
    if (Number.isInteger(m.tower)) this.buyTower(h, m.tower as number);
    if (Number.isInteger(m.sell)) this.sell(h, m.sell as number);
  }

  // ---------- Werft ----------
  private refuse(h: Hero, why: string): false { this.events.push(["no", h.i, why]); return false; }
  /** Neu einbauen oder Vorhandenes eine Stufe verbessern. way: welche Meisterstufe nach Stufe 3 */
  buyGear(h: Hero, g: number, way = 0): boolean {
    if (!GEAR[g]) return false;
    if (!this.docked(h)) return this.refuse(h, "Das geht nur im Hafen");
    const own = h.slots.find((s) => s.g === g), last = own?.level ?? 0, level = last === MAX_LEVEL ? MAX_LEVEL + 1 + way : last + 1;
    if (last > MAX_LEVEL) return this.refuse(h, "Schon auf höchster Stufe");
    if (!own && h.slots.length >= HULLS[h.hull].slots) return this.refuse(h, "Kein Platz mehr an Bord");
    const price = gearPrice(g, level);
    if (h.gold < price) return this.refuse(h, "Zu wenig Gold");
    h.gold -= price;
    if (own) own.level = level; else h.slots.push({ g, level, wait: 0.5 });
    this.refit(h);
    this.events.push(["buy", h.i, g, level]);
    return true;
  }
  buyHull(h: Hero, n: number): boolean {
    if (!HULLS[n] || n === h.hull) return false;
    if (!this.docked(h)) return this.refuse(h, "Das geht nur im Hafen");
    if (!hullOpen(h.hull, n)) return this.refuse(h, "Dafür brauchst du erst das Schiff davor");
    if (h.slots.length > HULLS[n].slots) return this.refuse(h, "Zu viele Teile an Bord, erst etwas verkaufen");
    const price = hullPrice(h.hull, n);
    if (h.gold < price) return this.refuse(h, "Zu wenig Gold");
    h.gold -= price; h.hull = n; h.active = 0;
    this.refit(h);
    this.events.push(["hull", h.i, n]);
    return true;
  }
  /** Turm des eigenen Teams eine Stufe ausbauen. Bezahlt einer, nützt es allen */
  buyTower(h: Hero, k: number): boolean {
    const t = this.towers[k];
    if (!t || t.team !== h.team) return false;
    if (!this.docked(h)) return this.refuse(h, "Das geht nur im Hafen");
    if (t.hp <= 0) return this.refuse(h, "Der Turm ist gefallen");
    const next = TOWER_LEVELS[t.level];
    if (!next) return this.refuse(h, "Schon auf höchster Stufe");
    if (h.gold < next.price) return this.refuse(h, "Zu wenig Gold");
    h.gold -= next.price; t.level++;
    const max = towerStats(t.level).hp;
    t.hp += max - t.max; t.max = max;
    this.events.push(["tower", h.i, t.id, t.level]);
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
    for (const b of this.boats) if (b.team === team && b.hp > 0 && b.kind !== DIVED) yield b;
    for (const t of this.towers) if (t.team === team && t.hp > 0) yield t;
    if (!this.out[team] && this.harbors[team] && this.open(team)) yield this.harbors[team];
  }
  /** Alles Schießbare der gegnerischen Teams */
  *foes(team: number): Generator<Unit> { for (let t = 0; t < this.out.length; t++) if (t !== team) yield* this.targets(t); }
  /** Alles, was Schüsse eines Teams treffen können: Gegner und Neutrale. Neutrale treffen nur Heldenschiffe. */
  *victims(team: number): Generator<Unit> {
    if (team === WILD) { for (const h of this.heroes) if (h.alive) yield h; return; }
    yield* this.foes(team);
    for (const b of this.boats) if (b.team === WILD && b.hp > 0) yield b;
    for (const q of this.ice) if (q.hp > 0) yield q;
  }
  /** Nächstes Ziel; Abstand zählt ab der Bordwand */
  private nearest(u: Unit, range: number, weight?: (t: Unit) => number, wild = false): Unit | null {
    let best: Unit | null = null, score = Infinity;
    const scan = (list: Unit[]) => {
      for (const t of list) {
        const dx = Math.abs(u.x - t.x), dy = Math.abs(u.y - t.y), most = range + t.r;
        if (dx > most || dy > most || t.hp <= 0) continue;
        const d = Math.sqrt(dx * dx + dy * dy) - t.r;
        if (d > range || (d > FOG_SIGHT && t.id < HARBOR_ID && (t as Hero).hidden)) continue;
        const q = d * (weight ? weight(t) : 1);
        if (q < score) { score = q; best = t; }
      }
    };
    if (u.team === WILD) scan(this.heroes); else { this.out.forEach((_, t) => { if (t !== u.team) scan(this.marks[t]); }); if (wild) scan(this.marks[WILD]); }
    // Eis nur, wenn sonst nichts zu tun ist, und nur aus der Nähe
    if (!best && wild && this.ice.length) { range = Math.min(range, 5); scan(this.ice); }
    return best;
  }
  private fire(from: Unit, target: Unit, g: number, damage: number, speed: number, hero = -1, slot = 0, siege = 1, gun?: Gun): void {
    const left = Math.max(0.05, dist(from, target) / speed);
    this.shots.push({ left, target, x: target.x, y: target.y, damage: damage * (this.boon[from.team] > 0 ? 1.3 : 1), team: from.team, hero, g, siege, gun });
    this.events.push(["s", from.id, target.id, g, round(left), slot]);
  }
  private alive(u: Unit): boolean { return u.hp > 0; }
  private hurt(u: Unit, damage: number, team: number, hero: number): void {
    if (!this.alive(u) || this.over || u.team === team) return;
    if (u.id >= ICE_ID && u.id < TROOP_ID) {
      if ((u.hp -= damage) > 0) return;
      const q = u as Breitseite["ice"][number];
      u.hp = 0; this.sea.solid[u.id - ICE_ID] = false; q.back = q.row === undefined ? this.time + REFREEZE : Infinity;
      this.events.push(["crack", u.id - ICE_ID]);
      return;
    }
    if (u.id >= TROOP_ID && (u as Boat).kind === DIVED) return;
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
      if (this.tide && hero >= 0) this.heroes[hero].kills++; // gegen die See zählt jedes Boot
      if ((u as Boat).kind === TREASURE) for (const h of this.heroes) if (h.team === team) this.pay(h, Math.round(110 * this.strength()));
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
    const gun = s.gun, splash = gun?.splash ?? (s.g === SHELL ? 1.2 : 0), power = (u: Unit) => s.damage * (u.id >= HARBOR_ID && u.id < TROOP_ID ? s.siege : 1);
    const t = s.target;
    if (splash) {
      for (const u of [...this.victims(s.team)]) { const d = dist(u, s) - u.r; if (d >= splash) continue; if (gun?.slow && (u.id < HARBOR_ID || (u.id >= TROOP_ID && !isBig((u as Boat).kind)))) u.slow = gun.slow; this.hurt(u, power(u) * (u === t ? 1 : 0.7), s.team, s.hero); }
      return;
    }
    if (!this.alive(t)) return;
    const mobile = t.id < HARBOR_ID || (t.id >= TROOP_ID && !isBig((t as Boat).kind));
    if (gun?.slow && mobile) t.slow = gun.slow;
    if (gun?.pull && mobile && s.hero >= 0) { const h = this.heroes[s.hero], d = dist(h, t); if (h.alive && d > 3) { t.x += ((h.x - t.x) / d) * gun.pull; t.y += ((h.y - t.y) / d) * gun.pull; this.clear(t); } }
    this.hurt(t, power(t), s.team, s.hero);
    if (gun?.chain) {
      const hit = new Set<Unit>([t]);
      let from: Unit = t;
      for (let k = 0; k < gun.chain; k++) {
        const next = [...this.victims(s.team)].filter((u) => !hit.has(u) && !(u.id >= ICE_ID && u.id < TROOP_ID) && dist(u, from) - u.r < 4).sort((a, b) => dist(a, from) - dist(b, from))[0];
        if (!next) break;
        this.events.push(["arc", from.id, next.id, round(from.x), round(from.y), round(next.x), round(next.y)]);
        hit.add(next); this.hurt(next, power(next) * 0.7, s.team, s.hero); from = next;
      }
    }
  }

  // ---------- Bewegung ----------
  private clear(u: Unit): void { this.sea.clear(u, (k) => this.towers[k].hp > 0); }

  private sail(h: Hero): void {
    const top = topSpeed(h.hull, this.bonus(h, "speed"), h.active > 0, h.slow > 0, this.sea.muddy(h));
    if (h.slow > 0) h.slow -= DT;
    steer(h, h.hull, top, h.mx, h.my, DT);
    this.sea.drift(h, DT);
    for (const q of this.heroes) if (q !== h && q.alive) nudge(h, q, h.i);
    this.clear(h);
  }

  private hero(h: Hero): void {
    if (this.out[h.team]) return;
    if (!h.alive) { h.back -= DT; if (h.back <= 0) this.launch(h); return; }
    h.quiet += DT;
    this.sail(h);
    h.loud -= DT; h.hidden = this.map.fog.length > 0 && h.loud <= 0 && this.sea.foggy(h);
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
    h.hp = Math.min(h.max, h.hp + (this.bonus(h, "repair") + (HULL_REPAIR[h.hull] ?? 0) + (dock ? h.max * 0.14 : h.quiet > 6 ? h.max * 0.012 : 0)) * DT);
    // Fähigkeit
    const ab = ABILITIES[HULLS[h.hull].ability];
    h.cool -= DT; h.active -= DT; h.fury -= DT;
    if (h.use && h.cool <= 0) {
      h.cool = ab.cooldown; h.active = ab.lasts; h.recall = 0;
      this.events.push(["use", h.i]);
      const near = (u: Unit) => dist(h, u) < 9;
      if (HULLS[h.hull].ability === "heilung") { for (const u of [...this.heroes.filter((q) => q.alive), ...this.boats]) if (u.team === h.team && u.hp > 0 && near(u)) u.hp = Math.min(u.max, u.hp + u.max * 0.25); }
      if (HULLS[h.hull].ability === "befehl") { for (const q of this.heroes) if (q.alive && q.team === h.team && near(q)) q.fury = ab.lasts; }
      if (HULLS[h.hull].ability === "welle") for (const u of [...this.victims(h.team)]) {
        const d = dist(h, u);
        if (d - u.r > 6) continue;
        if (u.id < HARBOR_ID || (u.id >= TROOP_ID && !isBig((u as Boat).kind))) { u.x += ((u.x - h.x) / (d || 1)) * 3; u.y += ((u.y - h.y) / (d || 1)) * 3; u.slow = 1.5; this.clear(u); }
        this.hurt(u, 160, h.team, h.i);
      }
    }
    h.use = false;
    // Rammstoß: wer den Bug berührt, nimmt laufend Schaden
    if (h.active > 0 && HULLS[h.hull].ability === "ramme") for (const u of [...this.victims(h.team)]) if (dist(h, u) < h.r + u.r + 0.8) this.hurt(u, RAM * DT, h.team, h.i);
    // Dauerfeuer: Jede Waffe sucht sich selbst das nächste Ziel in ihrer Reichweite
    const rate = (1 + this.bonus(h, "rate")) * (h.active > 0 && HULLS[h.hull].ability === "salve" ? 3 : 1) * (h.fury > 0 ? 2 : 1);
    h.slots.forEach((s, k) => {
      const gun = gearStats(s.g, s.level).gun;
      if (!gun || (s.wait -= DT * rate) > 0) return;
      const t = this.nearest(h, this.gunRange(h, s), (u) => (u.id < HARBOR_ID ? 0.75 : u.id < TROOP_ID ? (gun.siege ? 0.5 : 1.4) : 1), true);
      if (!t) { s.wait = 0; return; }
      s.wait = gun.reload; h.loud = FOG_LOUD;
      this.fire(h, t, s.g, gun.damage, gun.speed, h.i, k, gun.siege, gun);
    });
    for (const l of this.loot) if (dist(h, l) < h.r + (l.kind === 2 ? 1.6 : 0.9)) {
      l.id = -1;
      if (l.kind === 2) { this.pay(h, Math.round(SWIRL_GOLD.gold * (1 + this.time / 400))); this.nextPrize = this.time + SWIRL_GOLD.every; }
      else if (l.kind) h.hp = Math.min(h.max, h.hp + h.max * 0.5); else this.pay(h, 120);
      this.events.push(["loot", h.i, l.kind]);
    }
    this.loot = this.loot.filter((l) => l.id >= 0);
  }

  /** Eis, das diesem Boot in der Fahrrinne den Weg versperrt: Wer gerade keinen Gegner hat, schießt sich frei */
  private blocked(b: Boat): Unit | null {
    if (!this.ice.length || b.kind === DIVED) return null;
    const p = this.lanePoint(b.team, b.lane, this.progress(b.team, b.lane, b) + (b.flees ? -3 : 3)), near = this.ice.filter((q) => q.hp > 0 && dist(b, q) - q.r < b.r + 1.2 && (p.x - b.x) * (q.x - b.x) + (p.y - b.y) * (q.y - b.y) > 0);
    return near.sort((q, o) => dist(q, p) - dist(o, p))[0] ?? null;
  }
  private strength(): number { return this.tide ? this.tide.strength() : 1 + Math.max(0, this.time) / 60 * TROOP_GROWTH; }
  private boat(b: Boat): void {
    if (b.team === WILD) return this.wild(b);
    if (b.kind >= GHOST) this.boss(b);
    if (b.kind === MENDER) this.mend(b);
    const type = TROOPS[b.kind];
    b.reload -= DT; b.think -= DT;
    if (b.slow > 0) b.slow -= DT;
    let t = b.think > 0 ? this.unit(b.aim) : null;
    if (!t || !this.alive(t) || dist(b, t) - t.r > type.range) {
      t = this.nearest(b, type.range, (u) => (u.id < HARBOR_ID ? 1.3 : u.id < TROOP_ID && (b.kind === 2 || b.kind === BOMBER) ? 0.5 : 1));
      t ??= this.blocked(b);
      b.aim = t?.id ?? -1; b.think = 0.5;
    }
    b.s = this.progress(b.team, b.lane, b);
    let dx = 0, dy = 0;
    const lob = b.kind === 1 || b.kind === BOMBER || b.kind === LEVIATHAN;
    if (b.kind === BRANDER && t) {
      // Brander halten auf ihr Ziel zu und gehen daran hoch
      const d = dist(b, t);
      if (d - t.r < 1) return this.explode(b);
      dx = (t.x - b.x) / d; dy = (t.y - b.y) / d;
    } else if (t && type.damage && b.reload <= 0) { b.reload = type.reload; this.fire(b, t, lob ? SHELL : BALL, type.damage * this.strength(), lob ? 9 : 13, -1, 0, type.siege); }
    // Wer schießt, bleibt stehen. Das Goldschiff fährt weiter, Flickboote warten bei kämpfenden Booten, eigene Verstärkung bleibt vor den Türmen
    let waits = b.kind === BRANDER ? !!t : b.kind === TREASURE ? false : b.kind === MENDER ? this.boats.some((o) => o !== b && o.team === b.team && o.kind !== MENDER && o.aim >= 0 && dist(o, b) < 4) : !!t || (!!this.tide && b.team !== RAIDERS && b.s > this.guard(b.lane) + 6);
    // Angreifer halten nur vor Türmen und Festung dauerhaft. Sonst rücken sie nach einer Weile vor, Bombenschiffe sofort: Sonst beschießen sich beide Seiten endlos aus der Ferne
    if (waits && this.tide && b.team === RAIDERS && !(t && t.id >= HARBOR_ID && t.id < ICE_ID)) { if (b.kind === BOMBER || (b.patience -= DT) < 0) waits = false; if (b.patience < -4) b.patience = PATIENCE; }
    if (b.kind === TREASURE) {
      const far = this.map.lanes[b.lane].length - b.s, start = siegeStart(this.map.lanes[b.lane]);
      if (far < start * 0.42) b.flees = true;
      if (b.flees && far > start - 1.5) { b.hp = 0; this.events.push(["away", b.id]); return; }
    }
    if (!waits) {
      const ahead = this.lanePoint(b.team, b.lane, b.s + (b.flees ? -4 : 4)), a = Math.atan2(ahead.y - b.y, ahead.x - b.x);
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
  // ---------- Gemeinsam gegen die See ----------
  /** So weit vor der Festung steht der vorderste eigene Turm dieser Straße */
  guard(lane: number): number { return Math.max(6, ...this.towers.filter((t) => t.team === 0 && t.lane === lane && t.hp > 0).map((t) => this.progress(0, lane, t))); }
  private explode(b: Boat): void {
    const type = TROOPS[b.kind];
    b.hp = 0;
    this.events.push(["boom", round(b.x), round(b.y)]);
    for (const u of [...this.foes(b.team), ...this.ice]) if (dist(u, b) - u.r < 2.2) this.hurt(u, type.damage * this.strength() * (u.id < HARBOR_ID ? 0.8 : u.id < TROOP_ID ? type.siege : 1), b.team, -1);
  }
  private mend(b: Boat): void {
    if (b.reload > 0) return;
    b.reload = TROOPS[MENDER].reload;
    const hurt = this.boats.filter((o) => o.team === b.team && o !== b && o.hp > 0 && o.hp < o.max && dist(o, b) < TROOPS[MENDER].range);
    for (const o of hurt) o.hp = Math.min(o.max, o.hp + o.max * (isBig(o.kind) ? 0.012 : 0.08));
    if (hurt.length) this.events.push(["mend", b.id]);
  }
  /** Geisterschiff ruft Kutter, Leviathan taucht ab und wieder auf */
  private boss(b: Boat): void {
    if ((b.trick -= DT) > 0) return;
    if (b.kind === GHOST) {
      b.trick = 11;
      for (let k = 0; k < 2 + Math.floor(this.crew / 4); k++) this.launchBoat(b.team, b.lane, 0, b.x + Math.cos(k * 2.4) * 2.6, b.y + Math.sin(k * 2.4) * 2.6, (k % 3 - 1) * 1.2);
      this.events.push(["call", b.id]);
    } else if (b.kind === LEVIATHAN) { b.kind = DIVED; b.trick = 4; b.aim = -1; this.whirl(b.x, b.y, 9); this.events.push(["dive", b.id]); } // zurück bleibt ein Sog
    else {
      b.kind = LEVIATHAN; b.trick = 11; b.reload = 1;
      this.events.push(["rise", b.id, round(b.x), round(b.y)]);
      for (const u of [...this.foes(b.team)]) {
        const d = dist(u, b);
        if (d - u.r > 4.5) continue;
        if (u.id < HARBOR_ID) { u.x += ((u.x - b.x) / (d || 1)) * 2.4; u.y += ((u.y - b.y) / (d || 1)) * 2.4; this.clear(u); }
        this.hurt(u, 110 * this.strength(), b.team, -1);
      }
    }
  }
  /** Schickt die Wellen los. Ist alles versenkt, kommt die nächste früher; nach der letzten ist die See bezwungen */
  private assault(tide: Tide): void {
    const foes = this.boats.some((b) => b.team === RAIDERS && b.hp > 0) || this.queue.some((q) => q.team === RAIDERS);
    if (tide.n && !foes && !this.calm) {
      this.calm = true;
      if (!tide.next) return this.finish(0);
      this.nextWave = Math.min(this.nextWave, this.time + 9);
      this.events.push(["clear", tide.n]);
      for (const h of this.heroes) this.pay(h, 40 + 10 * tide.n);
      for (const f of [...this.towers, ...this.harbors]) if (f.hp > 0) f.hp = Math.min(f.max, f.hp + f.max * 0.1);
      // Nach einem Endgegner stehen gefallene Türme wieder, halb repariert
      if (this.grim) { this.grim = false; for (const [k, f] of this.towers.entries()) if (f.hp <= 0) { f.hp = f.max / 2; this.events.push(["built", TOWER_ID + k]); } }
    }
    if (tide.next && this.time >= this.nextWave) {
      const plan = tide.advance(), count = new Map<number, number>();
      this.calm = false; this.grim ||= plan.boats.some((b) => b.kind >= GHOST); this.nextWave = this.time + (this.limit * 0.9) / tide.total;
      this.events.push(["wave", tide.n, plan.theme]);
      for (const { lane, kind } of plan.boats) { const k = count.get(lane) ?? 0; count.set(lane, k + 1); this.queue.push({ at: this.time + k * 0.75, team: RAIDERS, lane, kind }); }
    }
    // Notbremse, falls sich nie etwas entscheidet: Wer so lange hält, hat gewonnen
    if (this.time > this.limit * 1.6 + 120) this.finish(0);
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
    const hp = TROOPS[kind].hp * this.strength() * (kind >= GHOST ? this.tide!.bossScale() : 1), ahead = team === WILD ? { x, y } : this.lanePoint(team, lane, 4 + (team === RAIDERS && this.tide ? this.map.lanes[lane].length - siegeStart(this.map.lanes[lane]) : 0));
    this.boats.push({ id: this.nextId++, team, lane, kind, x, y, r: TROOPS[kind].r, hp, max: hp, reload: this.random(), slow: 0, dir: team === WILD ? 0 : this.tide ? Math.atan2(ahead.y - y, ahead.x - x) : this.facing(team), side, aim: -1, think: 0, s: 0, bay, flees: false, trick: 9, patience: PATIENCE });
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
  unit(id: number): Unit | null { return id < 0 ? null : id < HARBOR_ID ? this.heroes[id] ?? null : id < TOWER_ID ? this.harbors[id - HARBOR_ID] : id >= ICE_ID && id < TROOP_ID ? this.ice[id - ICE_ID] ?? null : id < TROOP_ID ? this.towers[id - TOWER_ID] ?? null : this.boats.find((b) => b.id === id) ?? null; }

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
    if (this.tide) this.assault(this.tide);
    else if (this.time >= this.nextWave) {
      this.nextWave += WAVE_EVERY; this.wave++;
      for (const team of this.out.keys()) if (!this.out[team]) this.share(team).forEach((size, lane) => {
        if (!size) return;
        // Die Zahl der Boote bleibt die ganze Partie gleich. Stärker werden sie durch strength() und weil Galeonen und Mörserboote Kutter ersetzen
        const list = Array.from({ length: size }, (_, k) => Number(k % 4 === 3)), big = Number(this.wave % 3 === 0 || this.storm) + Number(this.storm) + Number(this.laneOpen(this.rival(team, lane), lane)); // freie Bahn: Verstärkung
        if (this.wave > 12) list[size - 1] = 1;
        for (let k = 0; k < Math.min(big, size - 1); k++) list[k] = 2;
        list.forEach((kind, k) => this.queue.push({ at: this.time + (k * 6.4) / Math.max(8, list.length), team, lane, kind }));
      });
    }
    for (const q of this.queue) if (this.time >= q.at) { const l = this.map.lanes[q.lane], p = this.lanePoint(q.team, q.lane, this.tide && q.team === RAIDERS ? l.length - siegeStart(l) : 0); this.launchBoat(q.team, q.lane, q.kind, p.x, p.y + (this.random() - 0.5) * 2, (this.random() - 0.5) * Math.min(4.6, 3 + this.crew * 0.2)); }
    this.queue = this.queue.filter((q) => this.time < q.at);
  }

  // ---------- Eigene Regeln der Karte ----------
  private whirl(x: number, y: number, lasts: number): void { this.whirls.push({ id: this.nextId++, x: round(x), y: round(y), from: this.time, till: this.time + lasts }); this.events.push(["eddy", round(x), round(y)]); }
  private nature(): void {
    if (this.map.streams.length) {
      const t = this.time % ((TIDE_RUN + TIDE_REST) * 2), half = t % (TIDE_RUN + TIDE_REST), now = half > TIDE_RUN ? 0 : t < TIDE_RUN + TIDE_REST ? 1 : -1;
      if (now !== this.sea.tide) { this.sea.tide = now; if (now) this.events.push(["tide", now]); }
    }
    // Im Auge jedes Strudels liegt Gold, gleich weit weg für alle. Das nächste kommt erst, wenn dieses geholt ist
    if (this.map.swirls.length && this.time >= this.nextPrize && !this.loot.some((l) => l.kind === 2)) {
      for (const q of this.map.swirls) this.loot.push({ id: this.nextId++, x: q.x, y: q.y, kind: 2 });
      this.events.push(["prize"]);
    }
    // Kleine Strudel, gespiegelt für beide Seiten und nie direkt unter einem Schiff
    if (this.map.eddies.length && this.time >= this.nextEddy) {
      this.nextEddy += EDDY.every;
      const free = this.map.eddies.filter((p) => !this.heroes.some((h) => h.alive && (dist(h, p) < EDDY.r + 1 || dist(h, { x: this.map.w - p.x, y: p.y }) < EDDY.r + 1))), p = free[Math.floor(this.random() * free.length)];
      if (p) for (const x of [p.x, this.map.w - p.x]) { this.whirl(x, p.y, EDDY.lasts); this.loot.push({ id: this.nextId++, x, y: p.y, kind: 0, till: this.time + EDDY.lasts }); }
    }
    this.whirls = this.whirls.filter((q) => this.time < q.till);
    this.sea.eddies = this.whirls.map((q) => ({ x: q.x, y: q.y, r: round(EDDY.r * Math.min(1, (this.time - q.from) / EDDY.grow, (q.till - this.time) / 1.5), 10) }));
    this.loot = this.loot.filter((l) => !l.till || this.time < l.till);
    // Treibeis: ein Riegel quer über eine zufällige Fahrrinne, nie zweimal hintereinander derselbe
    if (this.time >= this.nextDrift && this.ice.some((q) => q.row !== undefined)) {
      this.nextDrift += DRIFT.every;
      const rows = [...new Set(this.ice.flatMap((q) => (q.row === undefined || q.hp > 0 || q.back < Infinity ? [] : [q.row])))], row = rows[Math.floor(this.random() * rows.length)];
      this.ice.forEach((q, k) => { if (q.row !== row) return; q.back = this.time + DRIFT.warn; q.till = q.back + DRIFT.lasts; this.events.push(["drift", k, DRIFT.warn]); });
    }
    // Wieder zufrieren, aber nie über einem Schiff
    this.ice.forEach((q, k) => {
      if (q.row !== undefined) {
        if (q.hp > 0 && this.time >= q.till) return this.hurt(q, q.hp, -1, -1); // taut und zerbricht von selbst
        if (this.time > q.back + DRIFT.tries) q.back = Infinity;
      }
      if (q.hp > 0 || this.time < q.back || [...this.heroes.filter((h) => h.alive), ...this.boats].some((u) => dist(u, q) < q.r + u.r + 0.5)) return;
      q.hp = q.max = (q.row === undefined ? ICE_HP : DRIFT.hp) * (1 + this.time / 240); this.sea.solid[k] = true;
    });
    if (this.map.craters.length && this.time >= this.nextFire) {
      this.nextFire += ERUPTION.every;
      const lanes = this.map.lanes.map((_, k) => k).filter((k) => this.map.lanes[k].ends.every((t) => !this.out[t])), lane = lanes[Math.floor(this.random() * lanes.length)], l = this.map.lanes[lane];
      this.events.push(["fire", lane]);
      // Immer paarweise gespiegelt, damit es beide Seiten gleich trifft
      for (let k = 0; k < ERUPTION.pairs; k++) {
        const p = laneAt(l, l.length * (0.5 - 0.3 * ((k + this.random()) / ERUPTION.pairs))), x = p.x + (this.random() - 0.5) * 3, y = p.y + (this.random() - 0.5) * 4, wait = ERUPTION.warn + k * 0.3;
        this.ember(x, y, wait);
      }
    }
    // Dazwischen spuckt er einzelne Brocken aufs Wasser ringsum
    if (this.map.craters.length && this.time >= this.nextSpit) {
      this.nextSpit += SPIT.every;
      const q = this.map.craters[0];
      for (let n = 0; n < 12; n++) {
        const a = this.random() * Math.PI * 2, d = SPIT.near + this.random() * (SPIT.far - SPIT.near), x = q.x + Math.cos(a) * d, y = q.y + Math.sin(a) * d;
        if (x < 3 || y < 2 || x > this.map.w - 3 || y > this.map.h - 2 || this.map.isles.some((o) => dist(o, { x, y }) < o.r + 1)) continue;
        this.ember(x, y, ERUPTION.warn); break;
      }
    }
    for (const q of this.bombs) if (this.time >= q.at) for (const u of [...this.heroes, ...this.boats]) if (u.hp > 0 && u.team !== WILD && dist(u, q) - u.r < ERUPTION.r) this.hurt(u, ERUPTION.damage * (1 + this.time / 400), WILD, -1);
    for (const q of this.bombs) if (this.time >= q.at) this.lava.push({ x: q.x, y: q.y, till: this.time + LAVA.lasts });
    this.bombs = this.bombs.filter((q) => this.time < q.at);
    this.lava = this.lava.filter((q) => this.time < q.till);
    // Wer in zwei Lachen zugleich liegt, brennt trotzdem nur einmal
    if (this.lava.length) for (const u of [...this.heroes, ...this.boats]) if (u.hp > 0 && u.team !== WILD && this.lava.some((q) => dist(u, q) - u.r * 0.5 < LAVA.r)) this.hurt(u, LAVA.burn * (1 + this.time / 400) * DT, WILD, -1);
  }
  /** Ein Brocken Lava fliegt auf diese Stelle und auf ihr Spiegelbild zu */
  private ember(x: number, y: number, wait: number): void {
    const half = this.map.w / 2;
    x = half - Math.max(ERUPTION.r, Math.abs(half - x)); // in der Kartenmitte sollen sich die beiden nicht überdecken
    for (const u of [x, this.map.w - x]) { this.bombs.push({ x: u, y, at: this.time + wait }); this.events.push(["glut", round(u), round(y), round(wait)]); }
  }

  step(): void {
    if (this.over) return;
    this.time += DT;
    if (this.time < 0) return;
    this.nature();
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
    for (const t of this.towers) this.fort(t, towerStats(t.level));
    for (const t of this.harbors) this.fort(t, HARBOR);
    if (this.over) return;
    const due: Shot[] = [];
    for (const s of this.shots) { if (this.alive(s.target)) { s.x = s.target.x; s.y = s.target.y; } if ((s.left -= DT) <= 0) due.push(s); }
    this.shots = this.shots.filter((s) => s.left > 0);
    for (const s of due) this.land(s);
    this.boats = this.boats.filter((b) => b.hp > 0);
    if (this.tide) return; // Hier entscheiden die Wellen, nicht die Uhr
    if (!this.storm && this.time > this.limit * 0.6) { this.storm = true; this.events.push(["storm"]); }
    if (this.time >= this.limit) {
      const rank = this.out.flatMap((o, t) => (o ? [] : [{
        t, walls: this.harbors[t].hp / HARBOR.hp + this.towers.reduce((n, q) => n + (q.team === t ? q.hp / q.max : 0), 0),
        sunk: this.heroes.reduce((n, h) => n + (h.team === t ? h.kills : 0), 0),
      }])), top = Math.max(...rank.map((r) => r.walls)), best = rank.filter((r) => top - r.walls < 0.01).sort((p, q) => q.sunk - p.sunk); // Mauern gleich: versenkte Schiffe zählen
      this.finish(best[1]?.sunk === best[0].sunk ? -1 : best[0].t);
    }
  }

  intro(): Intro { return { map: this.map.id, siege: this.tide ? true : undefined }; }
  snapshot(): Snap {
    const ev = this.events;
    this.events = [];
    const angle = (d: number) => Math.round(Math.atan2(Math.sin(d), Math.cos(d)) * TURN);
    const pct = (u: Unit) => (u.hp > 0 ? Math.max(1, Math.round((u.hp / u.max) * 100)) : 0);
    if (this.frame++ % 2 === 0) this.rows = this.boats.map((b): BoatRow => [b.id, b.kind, b.team, Math.round(b.x * FINE), Math.round(b.y * FINE), angle(b.dir), pct(b)]);
    return {
      tm: round(this.time < 0 ? this.time : this.tide ? (this.tide.next ? Math.max(0, this.nextWave - this.time) : 0) : this.limit - this.time, 10), over: this.over, win: this.winner,
      p: this.heroes.map((h) => ({
        x: round(h.x), y: round(h.y), d: round(h.dir), v: round(h.speed), q: h.seq, hp: Math.ceil(h.hp), mx: h.max, on: Number(h.alive), bk: Math.max(0, Math.ceil(h.back)), hl: h.hull, au: Math.floor(h.gold), k: h.kills, n: h.deaths,
        cd: Math.max(0, Math.ceil(h.cool)), ac: Number(h.active > 0 || h.fury > 0), rc: round(Math.max(0, h.recall), 10), sw: Number(h.slow > 0), dk: Number(this.docked(h)), cg: this.quests.find((q) => q.carrier === h.i)?.target ?? -1, fg: Number(h.hidden), sl: h.slots.map((s) => s.g * 10 + s.level),
      })),
      c: this.rows,
      f: [...this.harbors, ...this.towers].map(pct), o: this.harbors.map((_, t) => Number(this.open(t))),
      tl: this.towers.map((t) => t.level), wh: this.whirls.map((q, k) => [q.id, q.x, q.y, this.sea.eddies[k]?.r ?? 0]),
      l: this.loot.map((l) => [l.id, l.x, l.y, l.kind]),
      q: this.quests.flatMap((q, k) => (q.kind < 0 ? [] : [[k, q.kind, q.team, Math.round(Math.max(0, q.progress) * 100), q.carrier]])), bn: this.boon.map(Math.ceil),
      i: this.ice.length ? this.ice.map(pct) : undefined, td: this.map.streams.length ? this.sea.tide : undefined,
      w: this.tide ? [this.tide.n, this.tide.total, this.tide.next?.theme ?? -1, ...this.tide.next?.lanes ?? []] : undefined, ev,
    };
  }
}
