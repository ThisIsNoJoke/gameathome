// src/games/winterreich/sim.ts — komplette Spiellogik. Läuft auf dem Server (Mehrspieler) und im Browser (Solo).
import {
  buildCost, classMod, modsOf, trainsOf, unitAge, unitCost, type Mods, buyGold, sellGold, techCost, pathsFor, wallLine, wallRing, BURN, BURN_TIME, CASTLE_ATK, FORT_HP, RAVER, RAVE_SECONDS, AURAS, heroesOf, heroMight, WORDS, PEACE, HERO_AURA, HERO_REACH, HERO_REST, POWERS, POWER_EVERY, heroCost, isHero, SPARTAN, SPARTAN_MIGHT, SHOT, TECH_KEYS, TOWER_ATK, TRADE_LOT, WALL_CAP,
  AGE_BONUS, AGE_NAMES, BUILDINGS, DEFAULT_LAND, DEFAULT_PACE, PACES, CARRY, DT, GATHER_RATE, GIFT_EVERY, GIFT_FIRST, GIFT_LIFE, NODES, POP_CAP,
  TECHS, TICK_RATE, UNITS, WONDER_SECONDS,
  type BotLevel, type BuildingType, type Cost, type NodeType, type PathId, type ResKind, type TechType, type UnitType,
} from "./defs";
import { generateMap, rng, type GameMap } from "./map";
import { GATE, PathFinder, WALL, type Rect } from "./path";

export type Order = "idle" | "move" | "amove" | "attack" | "gather" | "build" | "shelter" | "trade";
export const enum Anim { Idle, Walk, Chop, Pick, Mine, Build, Attack, Dance, Trip, Front, Back, Cheer, Chat }

export type Unit = {
  k: 0; id: number; t: UnitType; o: number; x: number; y: number; hp: number; mhp: number;
  order: Order; target: number; gx: number; gy: number; path: { x: number; y: number }[] | null;
  px: number; py: number; cd: number; dir: number; anim: Anim;
  carry: number; ck: ResKind; job: ResKind | null; back: boolean; inside: number;
  hx: number; hy: number; lx: number; ly: number; stuck: number; tries: number; saved: number; savedJob: ResKind | null;
  /** Fremde Mauer, die gerade im Weg steht */ breach: number;
  /** Stellung halten */ hold: boolean;
  /** Heimatmarkt eines Händlers */ home: number;
  /** Bauzustand der Karte, für den der Weg berechnet wurde */ seen: number;
  /** Brennt noch so viele Sekunden, gelegt von Spieler burnBy */ burn: number; burnBy: number;
  /** Welcher der drei Helden, sonst -1 */ tier: number;
  /** Auren in der Nähe, siehe AURAS */ aura: number;
  /** Bis wann Ansturm, Schildwall, Furcht und Betäubung wirken */ rage: number; ward: number; weak: number; stun: number; /** Kopflos */ daze: number;
};
export type QueueItem = { u?: UnitType; /** Welcher Held */ hero?: number; tech?: TechType; path?: PathId; left: number; total: number };
export type Building = {
  k: 1; id: number; t: BuildingType; o: number; x: number; y: number; tx: number; ty: number; size: number;
  hp: number; mhp: number; prog: number; queue: QueueItem[]; rally: { x: number; y: number; n: number } | null;
  rallyRes: ResKind | null; auto: UnitType | null; cd: number; builders: number; workers: number; since: number; held: number; burn: number; burnBy: number;
};
export type Node = { k: 2; id: number; t: NodeType; o: -1; x: number; y: number; tx: number; ty: number; amt: number; workers: number; hp: number };
export type Gift = { k: 3; id: number; o: -1; x: number; y: number; until: number; hp: number };
export type Ent = Unit | Building | Node | Gift;

export type Player = {
  i: number; name: string; team: number; color: number; bot: BotLevel | 0;
  food: number; wood: number; gold: number; age: number; path: PathId[]; faction: number; /** Fraktion und Wege zusammengerechnet */ mod: Mods;
  /** Alle Bewohner sind Krieger */ sparta: boolean;
  /** Beginn des Festes in Spielsekunden, 0 = nüchtern */ rave: number;
  /** Ab wann ein neuer Held kommen kann bzw. die Fähigkeit bereit ist */ heroAt: number; powerAt: number;
  /** Friederikes Adventskerzen und Restzeit bis „Frieden auf Erden“, 0 = läuft nicht */ candles: number; finale: number;
  pop: number; cap: number; alive: boolean; bell: boolean; hurtAt: number;
  stats: { gathered: number; kills: number; lost: number; gifts: number };
} & Record<(typeof TECH_KEYS)[number], number>;
export type PlayerSetup = { name: string; team: number; color: number; bot: BotLevel | 0; faction?: number };

/** to: Spielerindex oder -1 (alle); x/y gesetzt = nur wer die Stelle sieht */
export type GameEvent = { to: number; see?: boolean; d: (string | number)[] };

export type Command =
  | { c: "move"; ids: number[]; x: number; y: number; force?: boolean }
  | { c: "target"; ids: number[]; id: number }
  | { c: "retreat"; ids: number[] }
  | { c: "place"; ids: number[]; b: BuildingType; x: number; y: number }
  | { c: "train"; id: number; u: UnitType }
  | { c: "hero"; id: number; n: number }
  | { c: "power" }
  | { c: "tech"; id: number; k: TechType; path?: PathId }
  | { c: "wall"; ids: number[]; x0: number; y0: number; x1: number; y1: number }
  | { c: "ring"; ids: number[] }
  | { c: "eject"; id: number }
  | { c: "hold"; ids: number[]; on: boolean }
  | { c: "trade"; r: "food" | "wood"; buy: boolean }
  | { c: "cancel"; id: number; i: number }
  | { c: "rally"; id: number; x: number; y: number; n: number }
  | { c: "rallyRes"; id: number; r: ResKind | null }
  | { c: "auto"; id: number; u: UnitType | null }
  | { c: "job"; ids: number[]; r: ResKind }
  | { c: "bell" }
  | { c: "del"; id: number }
  | { c: "resign" };

const CELL = 4;
/** Armlänge: so nah muss man an Gebäude und Rohstoffe heran */
const REACH = 0.95;

export class Game {
  tick = 0;
  map: GameMap;
  players: Player[];
  ents = new Map<number, Ent>();
  units: Unit[] = [];
  buildings: Building[] = [];
  nodes: Node[] = [];
  gifts: Gift[] = [];
  /** Belegung durch Gebäude/Rohstoffe (Id) bzw. Begehbarkeit */
  occ: Int32Array;
  block: Uint8Array;
  vis: Uint8Array[];
  explored: Uint8Array[];
  events: GameEvent[] = [];
  gone: number[] = [];
  winner = -1;
  winReason = "";
  finder: PathFinder;
  private nextId = 1;
  private rand: () => number;
  private cells: Unit[][];
  private cw: number;
  private pathBudget = 0;
  /** Zählt hoch, wenn etwas den Weg versperrt */
  private built = 0;
  private shots: { at: number; from: number; o: number; ut: UnitType | "building"; target: number; x: number; y: number; dmg: number; splash: number; burn: number }[] = [];
  /** Brennender Boden */
  private flames: { x: number; y: number; r: number; o: number; until: number }[] = [];
  private nextGift = GIFT_FIRST;
  /** Marktpreise, gelten für alle */
  rates = { food: 100, wood: 100 };

  readonly eco: number;
  readonly mv: number;
  /** Bis dahin herrscht Frieden */
  readonly peace: number;

  constructor(setups: PlayerSetup[], seed: number, pace: number = DEFAULT_PACE, land: number = DEFAULT_LAND) {
    const tempo = PACES[pace] ?? PACES[DEFAULT_PACE];
    this.eco = tempo.eco; this.mv = tempo.move; this.peace = tempo.peace;
    this.map = generateMap(setups.length, seed, land);
    this.rand = rng(seed ^ 0x5bd1e995);
    const n = this.map.size * this.map.size;
    this.occ = new Int32Array(n);
    this.block = new Uint8Array(n);
    this.vis = setups.map(() => new Uint8Array(n));
    this.explored = setups.map(() => new Uint8Array(n));
    this.finder = new PathFinder(this.map.size, this.block);
    this.cw = Math.ceil(this.map.size / CELL);
    this.cells = Array.from({ length: this.cw * this.cw }, () => []);
    const s = this.map.size;
    for (let i = 0; i < n; i++) {
      const x = i % s, y = (i / s) | 0;
      if (this.map.terrain[i] || x === 0 || y === 0 || x === s - 1 || y === s - 1) this.block[i] = 1;
    }
    for (const m of this.map.nodes) {
      const node: Node = { k: 2, id: this.nextId++, t: m.t, o: -1, x: m.x + 0.5, y: m.y + 0.5, tx: m.x, ty: m.y, amt: NODES[m.t].amount, workers: 0, hp: 1 };
      this.ents.set(node.id, node);
      this.nodes.push(node);
      this.occ[m.y * s + m.x] = node.id;
      this.block[m.y * s + m.x] = 1;
    }
    this.players = setups.map((p, i) => ({
      ...p, i, food: 200, wood: 200, gold: 100, age: 1, path: [], faction: p.faction ?? 0, mod: modsOf(p.faction ?? 0, []), pop: 0, cap: 0,
      ...(Object.fromEntries(TECH_KEYS.map((k) => [k, 0])) as Record<(typeof TECH_KEYS)[number], number>),
      heroAt: 0, powerAt: 0, candles: 0, finale: 0, rave: 0, sparta: false, alive: true, bell: false, hurtAt: -999, stats: { gathered: 0, kills: 0, lost: 0, gifts: 0 },
    }));
    this.players.forEach((_, i) => {
      const st = this.map.starts[i];
      const tc = this.addBuilding("tc", i, st.x - 2, st.y - 2, 1);
      const c = s / 2;
      const a = Math.atan2(c - st.y, c - st.x);
      for (let v = 0; v < 5; v++) {
        const aa = a + (v - 2) * 0.35;
        this.addUnit("villager", i, st.x + Math.cos(aa) * 3.6, st.y + Math.sin(aa) * 3.6);
      }
      this.addUnit("scout", i, st.x + Math.cos(a) * 5, st.y + Math.sin(a) * 5);
      void tc;
    });
    this.rebucket();
    this.countPop();
    this.vision();
  }

  // ---------- Hilfen ----------
  get time(): number { return this.tick / TICK_RATE; }
  ally(a: number, b: number): boolean { return a >= 0 && b >= 0 && this.players[a].team === this.players[b].team; }
  /** Friedenszeit zu Beginn oder Friederikes Weltfrieden */
  truce = 0;
  get calm(): boolean { return this.time < this.peace || this.time < this.truce; }
  enemy(a: number, b: number): boolean { return !this.calm && a >= 0 && b >= 0 && this.players[a].team !== this.players[b].team; }
  unit(id: number): Unit | undefined { const e = this.ents.get(id); return e?.k === 0 ? e : undefined; }
  building(id: number): Building | undefined { const e = this.ents.get(id); return e?.k === 1 ? e : undefined; }
  node(id: number): Node | undefined { const e = this.ents.get(id); return e?.k === 2 ? e : undefined; }
  canPay(p: Player, c: Cost): boolean { return p.food >= (c.food ?? 0) && p.wood >= (c.wood ?? 0) && p.gold >= (c.gold ?? 0); }
  private pay(p: Player, c: Cost, f = 1): void { p.food -= (c.food ?? 0) * f; p.wood -= (c.wood ?? 0) * f; p.gold -= (c.gold ?? 0) * f; }
  private say(to: number, ...d: (string | number)[]): void { this.events.push({ to, d }); }
  private free(x: number, y: number, pass = 0): boolean {
    const s = this.map.size;
    if (x < 0 || y < 0 || x >= s || y >= s) return false;
    const v = this.block[y * s + x];
    return v === 0 || v === pass;
  }
  /** Rasterwert der Tore, durch die dieser Spieler gehen darf */
  private pass(o: number): number { return GATE + this.players[o].team; }

  /** Stärke durch das Zeitalter */
  might(o: number): number { return 1 + AGE_BONUS * (this.players[o].age - 1); }

  private unitHp(t: UnitType, o: number): number {
    const p = this.players[o], d = UNITS[t];
    return d.hp * (p.sparta && t === "spear" ? SPARTAN_MIGHT : 1) * this.might(o) * classMod(p.mod, "hp", t) * (d.mounted && t !== "scout" ? 1 + 0.12 * p.horses : 1);
  }
  private buildingHp(t: BuildingType, o: number): number {
    const p = this.players[o];
    return BUILDINGS[t].hp * this.might(o) * p.mod.buildHp * (t === "wall" || t === "gate" ? FORT_HP.wall[p.walls] * p.mod.fortHp : t === "tower" ? FORT_HP.tower[p.towers] * p.mod.fortHp : t === "castle" ? FORT_HP.castle[p.castles] * p.mod.fortHp : 1);
  }
  /** Nach Forschung und Aufstieg: Höchstwerte neu berechnen, der Zustand in Prozent bleibt */
  private refit(o: number): void {
    for (const e of [...this.units, ...this.buildings]) if (e.o === o) {
      const m = e.k === 0 ? this.unitHp(e.t, o) * (e.tier < 0 ? 1 : heroMight(this.heroDef(e))) : this.buildingHp(e.t, o);
      e.hp *= m / e.mhp; e.mhp = m;
    }
  }
  reach(t: UnitType, o: number): number { return UNITS[t].range + (UNITS[t].projectile === "arrow" ? 0.5 * this.players[o].arrows : 0); }
  carryCap(o: number): number { return CARRY + 4 * this.players[o].cart; }

  /** Abstand zum Rand eines Ziels */
  private gap(u: { x: number; y: number }, e: Ent): number {
    if (e.k === 1 || e.k === 2) {
      const size = e.k === 1 ? e.size : 1;
      const dx = Math.max(e.tx - u.x, 0, u.x - e.tx - size);
      const dy = Math.max(e.ty - u.y, 0, u.y - e.ty - size);
      return Math.hypot(dx, dy);
    }
    return Math.max(0, Math.hypot(e.x - u.x, e.y - u.y) - 0.35);
  }

  nearestFree(x: number, y: number, pass = 0): { x: number; y: number } {
    const cx = Math.floor(x), cy = Math.floor(y);
    if (this.free(cx, cy, pass)) return { x, y };
    for (let r = 1; r < 14; r++) {
      let best: { x: number; y: number } | null = null, bd = 1e9;
      for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
        if (Math.max(Math.abs(dx), Math.abs(dy)) !== r || !this.free(cx + dx, cy + dy, pass)) continue;
        const d = Math.hypot(cx + dx + 0.5 - x, cy + dy + 0.5 - y);
        if (d < bd) { bd = d; best = { x: cx + dx + 0.5, y: cy + dy + 0.5 }; }
      }
      if (best) return best;
    }
    return { x, y };
  }

  addUnit(t: UnitType, o: number, x: number, y: number): Unit {
    if (this.players[o].sparta && !UNITS[t].siege && !isHero(t)) t = "spear";
    const p = this.nearestFree(x, y, this.pass(o)), hp = this.unitHp(t, o);
    const u: Unit = {
      k: 0, id: this.nextId++, t, o, x: p.x, y: p.y, hp, mhp: hp, order: "idle", target: 0, gx: p.x, gy: p.y,
      path: null, px: -1, py: -1, cd: 0, dir: this.rand() * 6.28, anim: Anim.Idle, carry: 0, ck: "food", job: null, back: false,
      inside: 0, hx: p.x, hy: p.y, lx: p.x, ly: p.y, stuck: 0, tries: 0, saved: 0, savedJob: null, breach: 0, hold: false, home: 0, seen: 0, burn: 0, burnBy: -1, tier: -1, aura: 0, rage: 0, ward: 0, weak: 0, stun: 0, daze: 0,
    };
    this.ents.set(u.id, u);
    this.units.push(u);
    return u;
  }

  addBuilding(t: BuildingType, o: number, tx: number, ty: number, prog: number): Building {
    const d = BUILDINGS[t], hp = this.buildingHp(t, o);
    const b: Building = {
      k: 1, id: this.nextId++, t, o, tx, ty, size: d.size, x: tx + d.size / 2, y: ty + d.size / 2, hp: hp * (prog >= 1 ? 1 : 0.1), mhp: hp, prog,
      queue: [], rally: null, rallyRes: null, auto: null, cd: 0, builders: 0, workers: 0, since: this.time, held: 0, burn: 0, burnBy: -1,
    };
    this.ents.set(b.id, b);
    this.buildings.push(b);
    const s = this.map.size;
    for (let y = ty; y < ty + d.size; y++) for (let x = tx; x < tx + d.size; x++) this.occ[y * s + x] = b.id;
    // Mauern und Tore versperren den Weg erst, wenn sie stehen
    if (!d.walkable && (prog >= 1 || (t !== "wall" && t !== "gate"))) this.shut(b);
    return b;
  }

  /** Macht die Grundfläche unpassierbar und schiebt alle heraus, die dort stehen */
  private shut(b: Building, solid = false): void {
    const s = this.map.size, team = this.players[b.o].team, v = solid ? 1 : b.t === "wall" ? WALL + team : b.t === "gate" ? GATE + team : 1;
    this.built++;
    for (let y = b.ty; y < b.ty + b.size; y++) for (let x = b.tx; x < b.tx + b.size; x++) this.block[y * s + x] = v;
    for (const u of this.units) {
      if (u.inside || u.x < b.tx || u.y < b.ty || u.x >= b.tx + b.size || u.y >= b.ty + b.size || this.free(Math.floor(u.x), Math.floor(u.y), this.pass(u.o))) continue;
      const p = this.nearestFree(u.x, u.y, this.pass(u.o));
      u.x = p.x; u.y = p.y; u.path = null; u.px = -1;
    }
  }

  canPlace(i: number, t: BuildingType, tx: number, ty: number): boolean {
    const n = BUILDINGS[t].size, s = this.map.size;
    for (let y = ty; y < ty + n; y++) for (let x = tx; x < tx + n; x++) {
      if (x < 1 || y < 1 || x >= s - 1 || y >= s - 1) return false;
      const k = y * s + x;
      const on = this.occ[k];
      if (this.map.terrain[k] || !this.explored[i][k]) return false;
      // Ein Tor darf eigene Mauern ersetzen
      if (on) { const w = t === "gate" ? this.building(on) : undefined; if (!w || w.t !== "wall" || w.o !== i) return false; }
    }
    return true;
  }

  // ---------- Befehle ----------
  command(i: number, cmd: Command): void {
    const p = this.players[i];
    if (!p || !p.alive || this.winner >= 0) return;
    if (p.rave && cmd.c !== "resign") return; // Hier hört keiner mehr zu
    const mine = (ids: unknown): Unit[] => {
      if (!Array.isArray(ids)) return [];
      const out: Unit[] = [];
      for (const id of ids.slice(0, 120)) { const u = this.unit(Number(id)); if (u && u.o === i && !u.inside && !out.includes(u)) out.push(u); }
      return out;
    };
    const own = (id: unknown): Building | undefined => { const b = this.building(Number(id)); return b && b.o === i ? b : undefined; };
    const num = (v: unknown) => (typeof v === "number" && Number.isFinite(v) ? Math.max(1, Math.min(this.map.size - 1.01, v)) : this.map.size / 2);

    switch (cmd.c) {
      case "move": this.groupMove(mine(cmd.ids), num(cmd.x), num(cmd.y), !cmd.force); break;
      case "retreat": {
        const us = mine(cmd.ids);
        if (!us.length) break;
        const tc = this.nearestOwn(i, us[0].x, us[0].y, (b) => b.t === "tc");
        if (tc) {
          const a = Math.atan2(this.map.size / 2 - tc.y, this.map.size / 2 - tc.x);
          this.groupMove(us, tc.x + Math.cos(a) * 4.5, tc.y + Math.sin(a) * 4.5, false);
        }
        break;
      }
      case "target": this.orderTarget(i, mine(cmd.ids), Number(cmd.id)); break;
      case "job": {
        if (!["food", "wood", "gold"].includes(cmd.r)) break;
        this.countWorkers();
        for (const u of mine(cmd.ids)) if (u.t === "villager") this.assignJob(u, cmd.r);
        break;
      }
      case "place": {
        const d = Object.hasOwn(BUILDINGS, cmd.b) ? BUILDINGS[cmd.b] : null;
        const vs = mine(cmd.ids).filter((u) => u.t === "villager");
        const tx = Math.floor(Number(cmd.x)), ty = Math.floor(Number(cmd.y));
        if (!d || !vs.length || p.age < d.age || !Number.isFinite(tx + ty)) break;
        if (!this.canPlace(i, cmd.b, tx, ty)) { this.say(i, "warn", "Hier ist kein Platz"); break; }
        if (d.size === 1 && cmd.b === "wall") { this.layWall(i, vs, [[tx, ty]]); break; }
        const cost = buildCost(cmd.b, p.mod, p.walls);
        if (!this.canPay(p, cost)) { this.say(i, "warn", "Nicht genug Rohstoffe"); break; }
        this.pay(p, cost);
        const b = this.putUp(cmd.b, i, tx, ty);
        for (const u of vs) this.startBuild(u, b);
        break;
      }
      case "wall": {
        const vs = mine(cmd.ids).filter((u) => u.t === "villager"), q = [cmd.x0, cmd.y0, cmd.x1, cmd.y1].map((v) => Math.floor(num(v)));
        this.layWall(i, vs, wallLine(q[0], q[1], q[2], q[3]));
        break;
      }
      case "ring": {
        const vs = mine(cmd.ids).filter((u) => u.t === "villager");
        const tc = vs.length ? this.nearestOwn(i, vs[0].x, vs[0].y, (b) => b.t === "tc" && b.prog >= 1) : null;
        if (!tc) break;
        const { gates, walls } = wallRing(tc.x, tc.y);
        this.layWall(i, vs, walls, gates);
        break;
      }
      case "eject": {
        const b = own(cmd.id);
        if (b) for (const u of this.units) if (u.inside === b.id) this.release(u);
        break;
      }
      case "hold": for (const u of mine(cmd.ids)) { u.hold = !!cmd.on; if (u.hold && u.order === "idle") { u.hx = u.x; u.hy = u.y; } } break;
      case "trade": {
        if ((cmd.r !== "food" && cmd.r !== "wood") || !this.buildings.some((b) => b.o === i && b.t === "market" && b.prog >= 1)) break;
        const rate = this.rates[cmd.r];
        if (cmd.buy) {
          const g = buyGold(rate, p.mod);
          if (p.gold < g) { this.say(i, "warn", "Nicht genug Gold"); break; }
          p.gold -= g; p[cmd.r] += TRADE_LOT;
        } else {
          if (p[cmd.r] < TRADE_LOT) { this.say(i, "warn", "Nicht genug Rohstoffe"); break; }
          p[cmd.r] -= TRADE_LOT; p.gold += sellGold(rate, p.mod);
        }
        this.rates[cmd.r] = Math.max(25, Math.min(400, rate * (cmd.buy ? 1.05 : 0.95)));
        break;
      }
      case "train": {
        const b = own(cmd.id), d = Object.hasOwn(UNITS, cmd.u) ? UNITS[cmd.u] : null;
        if (!b || !d || b.prog < 1 || !trainsOf(b.t, p.faction).includes(cmd.u) || p.age < unitAge(cmd.u, p.faction) || b.queue.length >= 10) break;
        const cost = unitCost(cmd.u, p.mod);
        if (!this.canPay(p, cost)) { this.say(i, "warn", "Nicht genug Rohstoffe"); break; }
        this.pay(p, cost);
        b.queue.push({ u: cmd.u, left: d.time, total: d.time });
        break;
      }
      case "hero": {
        const b = own(cmd.id), h = heroesOf(p.faction)[cmd.n];
        if (!b || !h || b.t !== "tc" || b.prog < 1 || p.age < h.age || b.queue.length >= 10) break;
        if (this.time < p.heroAt) { this.say(i, "warn", `Neuer Held in ${Math.ceil(p.heroAt - this.time)} Sekunden`); break; }
        if (this.heroOf(i)?.tier === cmd.n || this.buildings.some((q) => q.o === i && q.queue.some((e) => e.hero !== undefined))) break;
        const cost = heroCost(h);
        if (!this.canPay(p, cost)) { this.say(i, "warn", "Nicht genug Rohstoffe"); break; }
        this.pay(p, cost);
        b.queue.push({ u: h.t, hero: cmd.n, left: UNITS[h.t].time, total: UNITS[h.t].time });
        break;
      }
      case "power": this.usePower(p); break;
      case "tech": {
        const b = own(cmd.id), t = Object.hasOwn(TECHS, cmd.k) ? TECHS[cmd.k] : null;
        if (!b || !t || b.prog < 1 || !t.at.includes(b.t)) break;
        const lvl = t.levels[this.techLevel(p, cmd.k)];
        if (!lvl || p.age < lvl.age || this.researching(i, cmd.k)) break;
        const cost = techCost(cmd.k, this.techLevel(p, cmd.k), p.mod);
        if (!this.canPay(p, cost)) { this.say(i, "warn", "Nicht genug Rohstoffe"); break; }
        this.pay(p, cost);
        const ways = cmd.k === "age" ? pathsFor(p.age + 1, p.faction) : [];
        b.queue.push({ tech: cmd.k, left: lvl.time, total: lvl.time, path: ways.includes(cmd.path as PathId) ? cmd.path : ways[0] });
        break;
      }
      case "cancel": {
        const b = own(cmd.id);
        const q = b?.queue[Number(cmd.i)];
        if (!b || !q) break;
        b.queue.splice(Number(cmd.i), 1);
        this.pay(p, q.hero !== undefined ? heroCost(heroesOf(p.faction)[q.hero]) : q.u ? unitCost(q.u, p.mod) : techCost(q.tech!, this.techLevel(p, q.tech!), p.mod), -1);
        break;
      }
      case "rally": {
        const b = own(cmd.id);
        if (!b || !BUILDINGS[b.t].trains) break;
        b.rally = { x: num(cmd.x), y: num(cmd.y), n: Number(cmd.n) || 0 };
        b.rallyRes = null;
        break;
      }
      case "rallyRes": {
        const b = own(cmd.id);
        if (b && b.t === "tc") { b.rallyRes = ["food", "wood", "gold"].includes(cmd.r as string) ? cmd.r : null; b.rally = null; }
        break;
      }
      case "auto": {
        const b = own(cmd.id);
        if (b) b.auto = cmd.u && trainsOf(b.t, p.faction).includes(cmd.u) ? cmd.u : null;
        break;
      }
      case "bell": this.ringBell(p); break;
      case "del": {
        const b = own(cmd.id);
        if (!b) break;
        if (b.prog < 1) this.pay(p, buildCost(b.t, p.mod, p.walls), -1);
        else if (b.t === "tc" && this.buildings.filter((q) => q.o === i && q.t === "tc").length < 2) break;
        this.kill(b, -1);
        break;
      }
      case "resign": this.defeat(p); break;
    }
  }

  /** Baustelle anlegen. Ein Tor in der eigenen Mauer ersetzt die Stücke darunter, die Lücke bleibt so lange zu */
  private putUp(t: BuildingType, i: number, tx: number, ty: number): Building {
    const n = BUILDINGS[t].size, s = this.map.size;
    let closed = false;
    if (t === "gate") for (let y = ty; y < ty + n; y++) for (let x = tx; x < tx + n; x++) {
      const w = this.building(this.occ[y * s + x]);
      if (w) { closed ||= w.prog >= 1; this.kill(w, -1, true); }
    }
    const b = this.addBuilding(t, i, tx, ty, 0);
    if (closed) this.shut(b, true);
    return b;
  }

  private layWall(i: number, vs: Unit[], tiles: [number, number][], gates: [number, number][] = []): void {
    const p = this.players[i], made: Building[] = [];
    if (!vs.length) return;
    let count = this.buildings.filter((b) => b.o === i && b.t === "wall").length, poor = false, full = false;
    const put = (t: "wall" | "gate", x: number, y: number) => {
      if (!this.canPlace(i, t, x, y) || (t === "gate" && this.building(this.occ[y * this.map.size + x])?.t === "gate")) return;
      const cost = buildCost(t, p.mod, p.walls);
      if (t === "wall" && count >= WALL_CAP) { full = true; return; }
      if (!this.canPay(p, cost)) { poor = true; return; }
      this.pay(p, cost);
      if (t === "wall") count++;
      made.push(this.putUp(t, i, x, y));
    };
    for (const [x, y] of gates) if (!poor) put("gate", x, y);
    for (const [x, y] of tiles) if (!poor && !full) put("wall", x, y);
    if (full) this.say(i, "warn", "Mehr Mauern gehen nicht");
    else if (poor) this.say(i, "warn", made.length ? `Rohstoffe reichen nur für ${made.length} Teile` : "Nicht genug Rohstoffe");
    else if (!made.length) this.say(i, "warn", "Hier fehlt nichts mehr");
    for (const u of vs) {
      const b = this.nextSite(u, made);
      if (b) this.startBuild(u, b);
    }
  }

  /** Nächste Baustelle, an der noch niemand arbeitet; sonst die nächste überhaupt */
  private nextSite(u: Unit, from: Building[]): Building | null {
    const taken = new Set(this.units.filter((v) => v !== u && v.o === u.o && v.order === "build").map((v) => v.target));
    let best: Building | null = null, bs = 1e9;
    for (const b of from) {
      const d = Math.hypot(b.x - u.x, b.y - u.y) + (taken.has(b.id) ? 40 : 0);
      if (d < bs) { bs = d; best = b; }
    }
    return best;
  }

  techLevel(p: Player, k: TechType): number { return k === "age" ? p.age - 1 : p[k]; }
  researching(i: number, k: TechType): boolean { return this.buildings.some((b) => b.o === i && b.queue.some((q) => q.tech === k)); }

  private setOrder(u: Unit, order: Order, target = 0): void {
    u.order = order; u.target = target; u.path = null; u.px = -1; u.stuck = 0; u.tries = 0; u.back = false; u.breach = 0;
    if (order !== "gather") u.job = null;
  }

  private groupMove(us: Unit[], x: number, y: number, attack: boolean): void {
    const spots: { x: number; y: number }[] = [];
    const pass = this.pass(us[0]?.o ?? 0), base = this.nearestFree(x, y, pass);
    const wide = us.some((u) => u.t !== "villager") ? 0.86 : 0.62;
    for (let k = 0; spots.length < us.length && k < us.length * 6 + 6; k++) {
      const r = Math.sqrt(k) * wide, a = k * 2.39996;
      const sx = base.x + Math.cos(a) * r, sy = base.y + Math.sin(a) * r;
      // Nicht hinter eine Mauer stellen
      if (this.free(Math.floor(sx), Math.floor(sy), pass) && this.finder.clear(base.x, base.y, sx, sy, pass)) spots.push({ x: sx, y: sy });
    }
    // Nahkämpfer stehen vorn: der Gruppe am nächsten am Ziel zuerst
    us.sort((a, b) => Math.hypot(a.x - x, a.y - y) - Math.hypot(b.x - x, b.y - y));
    us.forEach((u, n) => {
      const s = spots[n] ?? base;
      this.setOrder(u, attack && UNITS[u.t].military && u.t !== "scout" ? "amove" : "move");
      u.gx = u.hx = s.x; u.gy = u.hy = s.y;
    });
  }

  private orderTarget(i: number, us: Unit[], id: number): void {
    const e = this.ents.get(id);
    if (!e) return;
    if (e.k === 3) { this.groupMove(us, e.x, e.y, false); return; }
    if (e.k === 2) {
      const kind = NODES[e.t].kind;
      this.countWorkers();
      for (const u of us) {
        if (u.t !== "villager") continue;
        const n = this.slots(e) > e.workers ? e : this.findNode(kind, e.x, e.y, 9, i) ?? e;
        n.workers++;
        this.setOrder(u, "gather", n.id);
        u.job = kind;
      }
      const rest = us.filter((u) => u.t !== "villager");
      if (rest.length) this.groupMove(rest, e.x, e.y, true);
      return;
    }
    if (this.calm && e.o >= 0 && !this.ally(i, e.o)) this.say(i, "warn", "Noch herrscht Frieden");
    if (this.enemy(i, e.o)) {
      for (const u of us) this.setOrder(u, "attack", id);
      return;
    }
    if (e.k === 1 && this.ally(i, e.o) && (e.t === "market" || e.t === "tc") && e.prog >= 1) for (const u of us) if (u.t === "trader") this.startTrade(u, e);
    if (e.k === 1 && e.o === i) {
      const rest: Unit[] = [], room = e.prog >= 1 && !!BUILDINGS[e.t].hold;
      for (const u of us) {
        if (u.t === "trader" && u.order === "trade") continue;
        if (room && u.t !== "villager" && this.fits(u)) { this.setOrder(u, "shelter", e.id); u.saved = 0; u.savedJob = null; continue; }
        if (u.t !== "villager") { rest.push(u); continue; }
        if (e.prog < 1 || e.hp < e.mhp) this.startBuild(u, e);
        else if (e.t === "farm") { this.setOrder(u, "gather", e.workers ? (this.findFarm(u)?.id ?? e.id) : e.id); u.job = "food"; e.workers++; }
        else if (BUILDINGS[e.t].drop && u.carry > 0) { const job = u.job ?? u.ck; const t = u.target; this.setOrder(u, "gather", t); u.job = job; u.back = true; }
        else rest.push(u);
      }
      if (rest.length) this.groupMove(rest, e.x, e.y, true);
      return;
    }
    this.groupMove(us.filter((u) => u.order !== "trade"), e.x, e.y, true);
  }

  /** Belagerungsgeräte, Elefanten und Karren passen in keinen Turm */
  private fits(u: Unit): boolean { return !UNITS[u.t].siege && u.t !== "elephant" && u.t !== "trader"; }

  /** Händler pendeln zwischen ihrem Markt und dem Ziel, ohne Angabe zum weitesten eigenen oder verbündeten Markt oder Rathaus */
  private startTrade(u: Unit, to?: Building): void {
    const ports = this.buildings.filter((b) => b.prog >= 1 && (b.t === "market" || b.t === "tc") && this.ally(u.o, b.o));
    let home = this.building(u.home);
    if (!home || home.prog < 1) home = this.nearestOwn(u.o, u.x, u.y, (b) => b.t === "market" && b.prog >= 1) ?? undefined;
    if (to && to === home) return;
    if (!to && home) { const h = home; to = ports.filter((b) => b !== h).sort((a, b) => Math.hypot(b.x - h.x, b.y - h.y) - Math.hypot(a.x - h.x, a.y - h.y))[0]; }
    this.setOrder(u, home && to ? "trade" : "idle", to?.id ?? 0);
    u.home = home?.id ?? 0; u.carry = 0; u.hx = u.x; u.hy = u.y;
  }

  private stepTrade(u: Unit): void {
    const to = this.building(u.target), home = this.building(u.home);
    if (!to || !home) { this.startTrade(u); return; }
    const goal = u.back ? home : to;
    if (!this.arrive(u, goal)) return;
    u.path = null; u.px = -1;
    if (!u.back) { u.back = true; u.carry = CARRY; u.ck = "gold"; return; }
    const d = Math.hypot(to.x - home.x, to.y - home.y);
    const gold = d * (0.5 + d / 80) * 1.3 * this.eco * this.players[u.o].mod.trade, p = this.players[u.o];
    p.gold += gold; p.stats.gathered += gold;
    u.back = false; u.carry = 0;
    this.say(u.o, "earn", Math.round(gold), home.x, home.y);
  }

  private startBuild(u: Unit, b: Building): void {
    const job = u.job ?? u.savedJob, t = u.order === "gather" ? u.target : u.saved;
    this.setOrder(u, "build", b.id);
    u.savedJob = job; u.saved = t;
  }

  private ringBell(p: Player): void {
    p.bell = !p.bell;
    if (p.bell) {
      for (const u of this.units) if (u.o === p.i && u.t === "villager" && !u.inside) {
        u.saved = u.order === "gather" ? u.target : 0; u.savedJob = u.job ?? (u.order === "build" ? u.savedJob : null);
        const tc = this.nearestOwn(p.i, u.x, u.y, (b) => b.t === "tc" && b.prog >= 1);
        if (tc) { const { saved, savedJob } = u; this.setOrder(u, "shelter", tc.id); u.saved = saved; u.savedJob = savedJob; }
      }
    } else {
      for (const u of this.units) if (u.o === p.i && u.t === "villager" && (u.inside || u.order === "shelter")) this.release(u);
    }
    this.say(p.i, "bell", p.bell ? 1 : 0);
  }

  private release(u: Unit): void {
    if (u.inside) {
      // Wieder heraus, wo man hineinging: so landet niemand vor der eigenen Mauer
      u.inside = 0;
      const a = this.rand() * 6.28, q = this.nearestFree(u.x + Math.cos(a) * 0.3, u.y + Math.sin(a) * 0.3, this.pass(u.o));
      u.x = q.x; u.y = q.y;
    }
    const saved = u.saved, job = u.savedJob;
    this.setOrder(u, "idle");
    u.hx = u.x; u.hy = u.y;
    if (job) { u.order = "gather"; u.job = job; u.target = saved; u.back = u.carry > 0; }
  }

  // ---------- Suche ----------
  slots(e: Node | Building): number { return e.k === 1 ? 1 : e.t === "tree" ? 2 : e.t === "bush" ? 4 : 5; }

  countWorkers(): void {
    for (const n of this.nodes) n.workers = 0;
    for (const b of this.buildings) { b.workers = 0; b.held = 0; }
    for (const u of this.units) {
      if (u.inside) { const b = this.building(u.inside); if (b) b.held++; continue; }
      if (u.order !== "gather" || !u.target) continue;
      const e = this.ents.get(u.target);
      if (e && (e.k === 1 || e.k === 2)) e.workers++;
    }
  }

  findNode(kind: ResKind, x: number, y: number, max: number, i: number): Node | null {
    let best: Node | null = null, bd = max;
    const s = this.map.size, ex = this.explored[i];
    for (const n of this.nodes) {
      if (NODES[n.t].kind !== kind || n.workers >= this.slots(n)) continue;
      const d = Math.hypot(n.x - x, n.y - y);
      if (d >= bd || !ex[n.ty * s + n.tx]) continue;
      // nur erreichbare Kacheln
      if (!this.free(n.tx + 1, n.ty) && !this.free(n.tx - 1, n.ty) && !this.free(n.tx, n.ty + 1) && !this.free(n.tx, n.ty - 1)) continue;
      bd = d; best = n;
    }
    return best;
  }

  private findFarm(u: Unit): Building | null {
    let best: Building | null = null, bd = 30;
    for (const b of this.buildings) {
      if (b.o !== u.o || b.t !== "farm" || b.prog < 1 || b.workers > 0) continue;
      const d = Math.hypot(b.x - u.x, b.y - u.y);
      if (d < bd) { bd = d; best = b; }
    }
    return best;
  }

  nearestOwn(i: number, x: number, y: number, ok: (b: Building) => boolean): Building | null {
    let best: Building | null = null, bd = 1e9;
    for (const b of this.buildings) {
      if (b.o !== i || !ok(b)) continue;
      const d = Math.hypot(b.x - x, b.y - y) - b.size / 2;
      if (d < bd) { bd = d; best = b; }
    }
    return best;
  }

  /** Schickt einen Dorfbewohner zum besten Ort für einen Rohstoff */
  assignJob(u: Unit, r: ResKind): boolean {
    const drop = this.nearestOwn(u.o, u.x, u.y, (b) => !!BUILDINGS[b.t].drop && b.prog >= 1);
    let target: Node | Building | null = null, best = 1e9;
    for (const b of this.buildings) {
      if (b.o !== u.o || !BUILDINGS[b.t].drop || b.prog < 1) continue;
      const n = this.findNode(r, b.x, b.y, 16, u.o);
      if (!n) continue;
      const d = Math.hypot(n.x - b.x, n.y - b.y) * 2 + Math.hypot(n.x - u.x, n.y - u.y) * 0.5;
      if (d < best) { best = d; target = n; }
    }
    if (r === "food") {
      const farm = this.findFarm(u);
      if (farm && (!target || best > 26)) target = farm;
    }
    target ??= this.findNode(r, drop?.x ?? u.x, drop?.y ?? u.y, 60, u.o);
    if (!target) return false;
    const { carry, ck } = u;
    this.setOrder(u, "gather", target.id);
    u.job = r;
    u.back = carry >= CARRY * 0.5 && ck !== r;
    target.workers++;
    return true;
  }

  private rebucket(): void {
    for (const c of this.cells) c.length = 0;
    for (const u of this.units) if (!u.inside) this.cells[((u.y / CELL) | 0) * this.cw + ((u.x / CELL) | 0)].push(u);
  }

  near(x: number, y: number, r: number, fn: (u: Unit) => void): void {
    const x0 = Math.max(0, ((x - r) / CELL) | 0), x1 = Math.min(this.cw - 1, ((x + r) / CELL) | 0);
    const y0 = Math.max(0, ((y - r) / CELL) | 0), y1 = Math.min(this.cw - 1, ((y + r) / CELL) | 0);
    for (let cy = y0; cy <= y1; cy++) for (let cx = x0; cx <= x1; cx++) for (const u of this.cells[cy * this.cw + cx]) fn(u);
  }

  private acquire(u: Unit, r: number): Ent | null {
    let best: Ent | null = null, bs = 1e9;
    const siege = !!UNITS[u.t].siege, ram = u.t === "ram";
    const vis = this.vis[u.o], s = this.map.size;
    this.near(u.x, u.y, r, (e) => {
      if (ram || !this.enemy(u.o, e.o) || e.hp <= 0) return;
      const d = Math.hypot(e.x - u.x, e.y - u.y);
      if (d > r || !vis[(e.y | 0) * s + (e.x | 0)]) return;
      const sc = d + (UNITS[e.t].military ? 0 : 1.5) + (siege ? 5 : 0) - (UNITS[u.t].bonus[e.t] ?? 1) * 0.6;
      if (sc < bs) { bs = sc; best = e; }
    });
    for (const b of this.buildings) {
      const wall = b.t === "wall" || b.t === "gate";
      // Mauern greift von selbst nur Belagerungsgerät an. Alle anderen schlagen sie ein, wenn sie im Weg stehen
      if (!this.enemy(u.o, b.o) || (wall && !siege)) continue;
      const d = this.gap(u, b);
      if (d > r) continue;
      const sc = d + (siege ? 0 : 7) + (wall ? 6 : b.t === "farm" ? 5 : b.t === "castle" || b.t === "tower" || b.t === "tc" || b.t === "wonder" ? -1 : 0);
      if (sc < bs) { bs = sc; best = b; }
    }
    return best;
  }

  // ---------- Bewegung ----------
  /** Läuft auf eine Zielzone zu. true = Weg zu Ende */
  private walk(u: Unit, goal: Rect, gx: number, gy: number, exact: boolean): boolean {
    u.anim = Anim.Walk;
    if (!u.path || Math.abs(u.px - gx) > 0.9 || Math.abs(u.py - gy) > 0.9) {
      if (this.pathBudget <= 0 || this.finder.work > 9000) { if (!u.path) return false; }
      else {
        this.pathBudget--;
        u.px = gx; u.py = gy; u.seen = this.built;
        const pass = this.pass(u.o);
        if (exact && this.finder.clear(u.x, u.y, gx, gy, pass)) u.path = [{ x: gx, y: gy }];
        else {
          u.path = this.finder.find(Math.floor(u.x), Math.floor(u.y), goal, pass);
          // Kein Weg? Dann steht vielleicht eine fremde Mauer dazwischen
          if (this.finder.failed && UNITS[u.t].military && u.t !== "scout" && (u.order === "amove" || u.order === "attack") && !this.calm) {
            const q = this.finder.breach(Math.floor(u.x), Math.floor(u.y), goal, pass), w = q >= 0 ? this.building(this.occ[q]) : undefined;
            if (w && this.enemy(u.o, w.o)) { u.breach = w.id; u.path = null; return false; }
          }
          if (exact && u.path.length) {
            const l = u.path[u.path.length - 1];
            if (Math.floor(l.x) === Math.floor(gx) && Math.floor(l.y) === Math.floor(gy)) { l.x = gx; l.y = gy; }
          }
        }
      }
    }
    if (!u.path) return false;
    const own = this.players[u.o], pass = this.pass(u.o), stood = this.free(Math.floor(u.x), Math.floor(u.y), pass);
    let step = UNITS[u.t].speed * this.mv * DT * (u.t === "villager" ? 1 + own.tools * 0.04 + own.cart * 0.06 : UNITS[u.t].mounted ? 1 + own.horses * 0.06 : 1) * (UNITS[u.t].military ? own.mod.march : 1) * (u.aura & AURAS.speed.bit ? 1.18 : 1) * (u.rage > this.time ? 1.35 : 1) * (u.weak > this.time ? 0.65 : 1);
    while (step > 0 && u.path.length) {
      const w = u.path[0], dx = w.x - u.x, dy = w.y - u.y, d = Math.hypot(dx, dy);
      if (d > 0.02) u.dir = Math.atan2(dy, dx);
      const f = d <= step ? 1 : step / d, nx = u.x + dx * f, ny = u.y + dy * f;
      // Inzwischen zugebaut: neuen Weg suchen
      if (stood && u.seen !== this.built && !this.free(Math.floor(nx), Math.floor(ny), pass)) { u.path = null; return false; }
      u.x = nx; u.y = ny;
      if (f === 1) { step -= d; u.path.shift(); } else step = 0;
    }
    // Festgefahren?
    if (++u.stuck >= 12) {
      const moved = Math.hypot(u.x - u.lx, u.y - u.ly);
      u.lx = u.x; u.ly = u.y; u.stuck = 0;
      if (moved < 0.25 && u.path.length) { u.path = null; if (++u.tries > 3) { u.tries = 0; return true; } }
      else u.tries = 0;
    }
    if (u.path && u.path.length === 0) { u.path = null; return true; }
    return false;
  }

  private walkTo(u: Unit, e: Ent): boolean {
    if (e.k === 1 || e.k === 2) {
      const n = e.k === 1 ? e.size : 1;
      const pad = e.k === 1 && BUILDINGS[e.t].walkable ? 0 : 1;
      return this.walk(u, { x0: e.tx - pad, y0: e.ty - pad, x1: e.tx + n - 1 + pad, y1: e.ty + n - 1 + pad }, e.x, e.y, false);
    }
    const tx = Math.floor(e.x), ty = Math.floor(e.y);
    return this.walk(u, { x0: tx, y0: ty, x1: tx, y1: ty }, e.x, e.y, true);
  }

  /** Hingehen und melden, ob man herankommt. Wer auf einer Nachbarkachel steht und nicht näher kann, ist auch da */
  private arrive(u: Unit, e: Ent): boolean {
    return this.gap(u, e) <= REACH || (this.walkTo(u, e) && this.gap(u, e) <= 1.45);
  }

  private separate(): void {
    for (const u of this.units) {
      if (u.inside || (u.anim !== Anim.Walk && u.anim !== Anim.Idle && u.t === "villager")) continue;
      let px = 0, py = 0;
      const r = UNITS[u.t].siege || u.t === "elephant" || u.t === "trader" ? 0.98 : UNITS[u.t].mounted ? 0.8 : u.t === "villager" ? 0.58 : 0.82;
      this.near(u.x, u.y, 1, (o) => {
        if (o === u || (u.order === "gather" && o.order === "gather")) return;
        let dx = u.x - o.x, dy = u.y - o.y, d = Math.hypot(dx, dy);
        if (d >= r) return;
        if (d < 0.01) { dx = ((u.id * 7) % 5) - 2.1; dy = ((u.id * 3) % 5) - 2.1; d = Math.hypot(dx, dy); }
        const f = (r - d) * 0.28;
        px += (dx / d) * f; py += (dy / d) * f;
      });
      if (!px && !py) continue;
      const l = Math.hypot(px, py), m = Math.min(l, 0.16) / l;
      const nx = u.x + px * m, ny = u.y + py * m;
      const pass = this.pass(u.o), ax = Math.floor(u.x), ay = Math.floor(u.y), bx = Math.floor(nx), by = Math.floor(ny);
      // Auch nicht schräg zwischen zwei Mauerstücken hindurch
      if (this.free(bx, by, pass) && (ax === bx || ay === by || (this.free(ax, by, pass) && this.free(bx, ay, pass)))) { u.x = nx; u.y = ny; }
    }
  }

  // ---------- Kampf ----------
  private hurt(e: Ent, dmg: number, by: number): void {
    if (e.k === 2 || e.k === 3 || e.hp <= 0) return;
    if (by >= 0 && by !== e.o && this.time < this.truce) return; // auch was noch in der Luft ist
    const p = this.players[e.o];
    e.hp -= dmg;
    if (this.time - p.hurtAt > 14 && by >= 0) this.say(e.o, "alarm", Math.round(e.x), Math.round(e.y), e.k === 0 && UNITS[e.t].military ? 1 : 0);
    if (by >= 0) p.hurtAt = this.time;
    if (e.hp <= 0) this.kill(e, by);
  }

  // ---------- Helden ----------
  heroOf(o: number): Unit | undefined { return this.units.find((u) => u.o === o && u.tier >= 0 && u.hp > 0); }

  private heroDef(u: Unit) { return heroesOf(this.players[u.o].faction)[u.tier]; }

  /** Es gibt immer nur einen Helden. Ein neuer löst den alten ab */
  private enthrone(b: Building, n: number): void {
    const p = this.players[b.o], old = this.heroOf(b.o), h = heroesOf(p.faction)[n];
    if (old) this.kill(old, -1, true);
    this.spawn(b, h.t, n);
    p.powerAt = this.time + (h.power === "peace" ? PEACE.first : 8);
    this.say(-1, "hero", b.o, n, b.x, b.y);
  }

  /** Alle halbe Sekunde: Wer steht bei welchem Helden? */
  private inspire(): void {
    for (const u of this.units) u.aura = 0;
    for (const h of this.units) {
      if (h.tier < 0 || h.inside || h.hp <= 0 || this.players[h.o].rave) continue;
      const key = this.heroDef(h).aura, bit = AURAS[key].bit;
      this.near(h.x, h.y, HERO_AURA, (u) => { if (!this.enemy(h.o, u.o) && (UNITS[u.t].military || key === "wealth") && Math.hypot(u.x - h.x, u.y - h.y) <= HERO_AURA) u.aura |= bit; });
    }
    for (const u of this.units) if (u.aura & AURAS.regen.bit && u.hp > 0 && u.hp < u.mhp) u.hp = Math.min(u.mhp, u.hp + 0.75 + u.mhp * 0.004);
  }

  /** Lohnt sich die Fähigkeit gerade? Für Computergegner */
  powerWorth(o: number): boolean {
    const p = this.players[o], h = this.heroOf(o);
    if (!h || h.inside || this.time < p.powerAt) return false;
    let foes = 0, hurt = 0;
    this.near(h.x, h.y, HERO_REACH, (u) => { if (this.enemy(o, u.o)) { if (UNITS[u.t].military) foes++; } else if (u.hp < u.mhp * 0.6) hurt++; });
    const key = this.heroDef(h).power;
    if (key === "peace") return !this.calm && !p.finale && (p.candles < PEACE.candles - 1 || p.age >= PEACE.age);
    return key === "riches" || key === "gadget" || (key === "heal" ? hurt >= 3 : foes >= 4);
  }

  /** Friederike: Frieden auf der ganzen Karte. Vier Mal, und die Partie ist gewonnen */
  private worldPeace(p: Player, h: Unit): void {
    if (this.calm) { this.say(p.i, "warn", "Es herrscht schon Frieden"); return; }
    if (p.finale) return;
    if (p.candles >= PEACE.candles - 1 && p.age < PEACE.age) { this.say(p.i, "warn", `Die vierte Kerze brennt erst ab der ${AGE_NAMES[PEACE.age]}`); return; }
    p.candles++;
    p.powerAt = this.time + PEACE.every;
    for (const b of this.buildings) b.burn = 0;
    this.flames.length = 0;
    for (const u of this.units) { u.burn = 0; if (!this.enemy(p.i, u.o)) u.hp = u.mhp; }
    if (p.candles >= PEACE.candles) {
      p.finale = PEACE.finale;
      this.say(-1, "finale", p.i, h.x, h.y);
      return;
    }
    this.truce = this.time + POWERS.peace.sec; this.shots.length = 0;
    this.say(-1, "truce", p.i, h.x, h.y, p.candles);
    // Alle Heere der Welt ziehen heim
    for (const q of this.players) {
      if (!q.alive || q.rave) continue;
      const away = this.units.filter((u) => u.o === q.i && !u.inside && UNITS[u.t].military && u !== h);
      for (const u of away) { u.target = 0; u.breach = 0; if (u.order === "attack" || u.order === "amove") { this.setOrder(u, "idle"); u.hx = u.x; u.hy = u.y; } }
      const far = away.filter((u) => { const t = this.nearestOwn(q.i, u.x, u.y, (b) => b.t === "tc"); return t && Math.hypot(t.x - u.x, t.y - u.y) > 12; });
      for (const t of this.buildings) if (t.o === q.i && t.t === "tc") {
        const l = far.filter((u) => this.nearestOwn(q.i, u.x, u.y, (b) => b.t === "tc") === t), a = Math.atan2(this.map.size / 2 - t.y, this.map.size / 2 - t.x);
        if (l.length) this.groupMove(l, t.x + Math.cos(a) * 5, t.y + Math.sin(a) * 5, false);
      }
    }
  }

  /** Läuft „Frieden auf Erden“ ab, während Friederike lebt und draußen steht, ist die Partie gewonnen */
  private advent(): void {
    for (const p of this.players) {
      if (!p.finale || !p.alive) continue;
      const h = this.heroOf(p.i);
      if (!h || this.heroDef(h).power !== "peace") { p.finale = 0; p.candles = Math.min(p.candles, PEACE.candles - 1); continue; }
      if (h.inside) continue; // Verstecken gilt nicht
      p.finale = Math.max(0, p.finale - DT);
      if (!p.finale) this.win(p.team, `${p.name} bringt mit Friederike Frieden auf Erden`);
    }
  }

  private usePower(p: Player): void {
    const h = this.heroOf(p.i);
    if (!h || h.inside || h.stun > this.time) return;
    if (this.time < p.powerAt) { this.say(p.i, "warn", `Bereit in ${Math.ceil(p.powerAt - this.time)} Sekunden`); return; }
    const key = this.heroDef(h).power, end = this.time + POWERS[key].sec, big = heroMight(this.heroDef(h)) * this.might(p.i);
    const friends: Unit[] = [], foes: Unit[] = [];
    this.near(h.x, h.y, HERO_REACH, (u) => { if (u.hp <= 0 || u.inside || Math.hypot(u.x - h.x, u.y - h.y) > HERO_REACH) return; if (this.enemy(p.i, u.o)) foes.push(u); else friends.push(u); });
    const hostile = ["arrows", "quake", "fear", "chaos", "word", "flurry"].includes(key);
    if (key === "peace") { this.worldPeace(p, h); return; }
    if (hostile && !foes.length) { this.say(p.i, "warn", "Kein Feind in der Nähe"); return; }
    if (hostile && this.calm) { this.say(p.i, "warn", "Es herrscht noch Frieden"); return; }
    if (key === "gadget" && (this.units.filter((u) => u.o === p.i && UNITS[u.t].siege).length >= 3 || p.pop + 2 > p.cap)) { this.say(p.i, "warn", "Kein Platz für noch eine Maschine"); return; }
    p.powerAt = this.time + POWER_EVERY;
    this.events.push({ to: -1, see: true, d: ["power", p.i, h.x, h.y, key, h.tier, key === "word" ? WORDS[Math.floor(this.rand() * WORDS.length)] : ""] });
    if (key === "rally") for (const u of friends) u.rage = end;
    else if (key === "shield") for (const u of friends) u.ward = end;
    else if (key === "heal") for (const u of friends) { u.hp = Math.min(u.mhp, u.hp + u.mhp * 0.5); u.burn = 0; }
    else if (key === "plan") for (const u of friends) { u.rage = end; u.ward = end; }
    else if (key === "chaos") for (const u of foes) { if (!UNITS[u.t].siege) { u.daze = end; u.path = null; u.px = -1; } }
    else if (key === "word") for (const u of foes) { if (!UNITS[u.t].siege) u.stun = end; }
    else if (key === "riches") { const n = 45 + 15 * p.age; p.food += n; p.wood += n; p.gold += n; this.say(p.i, "news", `Julia lässt es regnen: je ${n} Nahrung, Holz und Gold`); }
    else if (key === "gadget") { const m = this.addUnit(p.age >= 4 ? "catapult" : "ram", p.i, h.x + 1.4, h.y); p.pop += UNITS[m.t].pop; this.say(p.i, "news", "Läuft! Christoph hat eine Maschine zusammengeschraubt"); }
    else if (key === "flurry") { for (const u of foes.slice(0, 10)) this.hurt(u, 30 * big, p.i); h.rage = end; }
    else if (key === "fear") for (const u of foes) u.weak = end;
    else if (key === "quake") for (const u of foes) { if (Math.hypot(u.x - h.x, u.y - h.y) > 5) continue; if (!UNITS[u.t].siege) u.stun = end; this.hurt(u, 24 * big, p.i); }
    else for (let k = 0; k < 26; k++) {
      const e = foes[k % foes.length], t = 0.5 + k * 0.05, x = e.x + (this.rand() - 0.5) * 1.6, y = e.y + (this.rand() - 0.5) * 1.6;
      this.shots.push({ at: this.time + t, from: h.id, o: p.i, ut: "heroBow", target: e.id, x: e.x, y: e.y, dmg: 15 * heroMight(this.heroDef(h)), splash: 0, burn: p.fire ? BURN_TIME.arrow : 0 });
      this.events.push({ to: -1, see: true, d: ["shot", h.x + (this.rand() - 0.5) * 4, h.y + (this.rand() - 0.5) * 4, x, y, p.fire ? SHOT.fire : 0, t] });
    }
  }

  /** Schaden, den diese Figur gerade austeilt, bezogen auf ihren Grundwert */
  private zeal(u: Unit, e: Ent): number {
    return (u.tier < 0 ? 1 : heroMight(this.heroDef(u))) * (u.aura & AURAS.dmg.bit ? 1.15 : 1) * (u.rage > this.time ? 1.4 : 1) * (u.weak > this.time ? 0.5 : 1) * (e.k === 1 && u.aura & AURAS.siege.bit ? 1.3 : 1);
  }

  private strike(ut: UnitType | "building", o: number, atk: number, e: Ent): number {
    const p = this.players[o];
    let d = atk;
    if (ut !== "building") {
      const ud = UNITS[ut];
      d *= this.might(o) * (1 + 0.14 * p.weapons) * (ud.projectile === "arrow" ? 1 + 0.08 * p.arrows : 1) * (ud.siege ? 1 + 0.3 * p.siege : 1);
      d *= classMod(p.mod, "dmg", ut) * (p.sparta && ut === "spear" ? SPARTAN_MIGHT : 1);
      d *= e.k === 1 ? ud.bonus.building ?? 1 : e.k === 0 ? ud.bonus[e.t] ?? (ut === "ram" ? 0.2 : 1) : 1;
    }
    if (e.k === 0) {
      const def = UNITS[e.t];
      d -= ut === "building" || UNITS[ut].projectile === "arrow" ? def.pierce : def.armor;
      if (def.military) d *= 1 - 0.1 * this.players[e.o].armor;
      d *= (e.aura & AURAS.ward.bit ? 0.85 : 1) * (e.ward > this.time ? 0.5 : 1);
    }
    return Math.max(1, d);
  }

  private shoot(ut: UnitType | "building", from: { id: number; x: number; y: number; o: number }, e: Ent, atk: number, splash: number): void {
    const p = this.players[from.o], stone = ut !== "building" && UNITS[ut].projectile === "boulder", hot = stone ? p.blaze > 0 : p.fire > 0 && ut !== "skirm";
    const d = Math.hypot(e.x - from.x, e.y - from.y), t = stone ? 0.5 + d * 0.11 : 0.12 + d * 0.055;
    this.shots.push({ at: this.time + t, from: from.id, o: from.o, ut, target: e.id, x: e.x, y: e.y, dmg: atk, splash, burn: hot ? (stone ? BURN_TIME.boulder : BURN_TIME.arrow) : 0 });
    this.events.push({ to: -1, see: true, d: ["shot", from.x, from.y, e.x, e.y, (stone ? SHOT.stone : 0) + (hot ? SHOT.fire : 0), t] });
  }

  /** Pfeilhagel: weitere Feinde dicht beim Ziel bekommen auch einen Pfeil ab */
  private hail(u: Unit, e: Ent, atk: number): void {
    let left = this.players[u.o].volley;
    if (left && e.k === 0) this.near(e.x, e.y, 3, (v) => {
      if (!left || v === e || v.hp <= 0 || !this.enemy(u.o, v.o) || Math.hypot(v.x - e.x, v.y - e.y) > 3) return;
      left--; this.shoot(u.t, u, v, atk * 0.6, 0);
    });
  }

  private ignite(e: Ent, by: number, sec: number): void {
    if (e.k !== 0 && e.k !== 1) return;
    if (e.k === 1 && (e.t === "wonder" || e.prog < 0.1)) return;
    e.burn = Math.max(e.burn, sec); e.burnBy = by;
  }

  /** Alle halbe Sekunde: was brennt, nimmt Schaden */
  private smoulder(): void {
    const H = 0.5;
    this.flames = this.flames.filter((f) => f.until > this.time);
    for (const f of this.flames) this.near(f.x, f.y, f.r, (u) => { if (this.enemy(f.o, u.o) && u.hp > 0 && Math.hypot(u.x - f.x, u.y - f.y) <= f.r) this.hurt(u, BURN.ground * H, f.o); });
    for (const u of [...this.units]) if (u.burn > 0 && u.hp > 0) { u.burn -= H; if (!u.inside) this.hurt(u, BURN.unit * H, u.burnBy); }
    for (const b of [...this.buildings]) if (b.burn > 0 && b.hp > 0) {
      if (this.players[b.o].rave) { b.burn -= H; continue; } // fällt nach eigenem Plan, siehe crumble
      b.burn -= H;
      const p = this.players[b.o], stone = b.t === "castle" || (b.t === "tower" ? p.towers > 0 : (b.t === "wall" || b.t === "gate") && p.walls > 0);
      this.hurt(b, (stone ? BURN.stone : BURN.building) * this.might(b.burnBy) * H, b.burnBy);
    }
  }

  private fight(u: Unit, e: Ent): void {
    const d = UNITS[u.t];
    const g = this.gap(u, e);
    const reach = d.projectile ? this.reach(u.t, u.o) : 0.85 + d.range;
    if (g <= reach) {
      u.path = null; u.px = -1;
      u.dir = Math.atan2(e.y - u.y, e.x - u.x);
      u.anim = Anim.Attack;
      if (u.cd <= 0) {
        const atk = d.atk * this.zeal(u, e);
        u.cd = d.cd * (u.aura & AURAS.rate.bit ? 0.87 : 1);
        if (d.projectile) { this.shoot(u.t, u, e, atk, d.splash ?? 0); if (d.projectile === "arrow") this.hail(u, e, atk); }
        else {
          if (d.splash && e.k === 0) this.near(e.x, e.y, d.splash, (v) => { if (v !== e && v.hp > 0 && this.enemy(u.o, v.o) && Math.hypot(v.x - e.x, v.y - e.y) <= d.splash!) this.hurt(v, this.strike(u.t, u.o, atk * 0.5, v), u.o); });
          this.hurt(e, this.strike(u.t, u.o, atk, e), u.o);
        }
      }
    } else if (this.walkTo(u, e) && this.gap(u, e) > reach + 0.6) {
      // Unerreichbar: Ziel aufgeben
      if (u.breach === e.id) { u.breach = 0; return; }
      if (u.order === "attack") { this.setOrder(u, "idle"); u.hx = u.x; u.hy = u.y; } else u.target = 0;
    }
  }

  private kill(e: Unit | Building, by: number, quiet = false): void {
    if (!this.ents.has(e.id)) return;
    e.hp = 0;
    this.ents.delete(e.id);
    const p = this.players[e.o];
    if (by >= 0 && by !== e.o) { this.players[by].stats.kills++; p.stats.lost++; }
    if (e.k === 0) {
      this.units.splice(this.units.indexOf(e), 1);
      this.events.push({ to: -1, see: true, d: ["die", e.t, e.x, e.y, e.o] });
      if (e.tier >= 0 && !quiet && p.alive) { p.heroAt = this.time + HERO_REST; if (this.heroDef(e).power === "peace" && p.candles) { p.candles--; p.finale = 0; this.say(-1, "news", "Eine Adventskerze erlischt"); } this.say(-1, "news", `${this.heroDef(e).name} ist gefallen!`); }
      return;
    }
    this.buildings.splice(this.buildings.indexOf(e), 1);
    const s = this.map.size;
    for (let y = e.ty; y < e.ty + e.size; y++) for (let x = e.tx; x < e.tx + e.size; x++) {
      if (this.occ[y * s + x] === e.id) { this.occ[y * s + x] = 0; this.block[y * s + x] = 0; }
    }
    for (const q of e.queue) this.pay(p, q.hero !== undefined ? heroCost(heroesOf(p.faction)[q.hero]) : q.u ? unitCost(q.u, p.mod) : techCost(q.tech!, this.techLevel(p, q.tech!), p.mod), -1);
    for (const u of this.units) if (u.inside === e.id) this.release(u);
    if (!quiet) this.events.push({ to: -1, see: true, d: ["fall", e.t, e.x, e.y, e.size] });
    if (e.t === "wonder" && e.prog >= 1) this.say(-1, "news", `Der Weihnachtsbaum von ${p.name} ist gefallen!`);
    if (e.t === "tc" && p.alive && !this.buildings.some((b) => b.o === e.o && b.t === "tc" && b.prog >= 1)) this.defeat(p, by);
  }

  private defeat(p: Player, by = -1): void {
    if (!p.alive) return;
    p.alive = false;
    this.say(-1, "news", p.rave ? `${p.name} hat sein Dorf in Grund und Boden gefeiert` : by >= 0 ? `${this.players[by].name} hat ${p.name} besiegt!` : `${p.name} hat aufgegeben`);
    this.say(p.i, "lost", 0);
    for (const e of [...this.units, ...this.buildings]) if (e.o === p.i) this.kill(e, -1);
    const teams = new Set(this.players.filter((q) => q.alive).map((q) => q.team));
    if (teams.size <= 1) this.win([...teams][0] ?? p.team, p.rave ? `${p.name} hat sein Dorf in Grund und Boden gefeiert` : "Alle gegnerischen Rathäuser sind gefallen");
  }

  private win(team: number, why: string): void {
    if (this.winner >= 0) return;
    this.winner = team; this.winReason = why;
    this.say(-1, "win", team, why);
  }

  // ---------- Pro Takt ----------
  // ---------- Sparta ----------
  private posts = new Map<number, { x: number; y: number; dir: number; anim: Anim; mate: number; since: number }>();

  /** Werkzeug fallen lassen, Schild aufnehmen. Belagerungsgerät bleibt, wie es ist */
  private startSparta(p: Player, at: Building): void {
    p.sparta = true; p.bell = false;
    for (const b of this.buildings) if (b.o === p.i) { b.rallyRes = null; if (b.auto && !UNITS[b.auto].siege) b.auto = null; }
    for (const u of this.units) if (u.o === p.i && !UNITS[u.t].siege && !isHero(u.t)) {
      if (u.inside && u.t === "villager") this.release(u);
      u.t = "spear"; u.carry = 0; u.job = null; u.savedJob = null; u.hold = false;
      u.hp = u.mhp = this.unitHp("spear", p.i);
      if (!u.inside) { this.setOrder(u, "idle"); u.hx = u.x; u.hy = u.y; }
    }
    this.muster(p);
    this.say(-1, "news", `${p.name} hat aus allen Bewohnern Krieger gemacht`);
    this.say(-1, "sparta", p.i, at.x, at.y);
  }

  /** Alle zwölf Sekunden suchen sich Müßige neue Gesellschaft: eine Phalanx oder ein Schwätzchen über Bauchmuskeln */
  private muster(p: Player): void {
    const idle = this.units.filter((u) => u.o === p.i && u.t === "spear" && u.order === "idle" && !u.inside && !u.target && !u.hold);
    for (const id of [...this.posts.keys()]) { const u = this.unit(id); if (!u || (u.o === p.i && !idle.includes(u))) this.posts.delete(id); }
    const left = new Set(idle);
    for (const u of idle) {
      if (!left.has(u)) continue;
      const near = [...left].filter((v) => Math.hypot(v.x - u.x, v.y - u.y) < 9).sort((a, b) => Math.hypot(a.x - u.x, a.y - u.y) - Math.hypot(b.x - u.x, b.y - u.y));
      const line = near.length >= 5 && this.rand() < 0.6, n = line ? Math.min(6 + Math.floor(this.rand() * 7), near.length) : Math.min(this.rand() < 0.65 ? 2 : 3, near.length), g = near.slice(0, n);
      const mx = g.reduce((s, v) => s + v.x, 0) / n, my = g.reduce((s, v) => s + v.y, 0) / n;
      for (const v of g) left.delete(v);
      if (line) {
        // Schulter an Schulter, Blick zur Kartenmitte: von dort kommt der Feind
        const wide = Math.ceil(n / 2), dir = Math.atan2(this.map.size / 2 - my, this.map.size / 2 - mx) + (this.rand() - 0.5) * 0.7, c = Math.cos(dir), s = Math.sin(dir), o = this.nearestFree(mx + c * 0.5, my + s * 0.5, this.pass(p.i));
        g.forEach((v, k) => {
          const row = Math.floor(k / wide), inRow = Math.min(wide, n - row * wide), side = ((k % wide) - (inRow - 1) / 2) * 0.86, back = -row * 0.95, q = this.nearestFree(o.x + c * back - s * side, o.y + s * back + c * side, this.pass(p.i));
          this.posts.set(v.id, { x: q.x, y: q.y, dir, anim: row ? Anim.Back : Anim.Front, mate: 0, since: this.time });
        });
      } else if (n > 1) g.forEach((v, k) => {
        const a = (k / n) * 6.283 + v.id, q = this.nearestFree(mx + Math.cos(a) * 0.62, my + Math.sin(a) * 0.62, this.pass(p.i));
        this.posts.set(v.id, { x: q.x, y: q.y, dir: a + Math.PI, anim: Anim.Chat, mate: k + 1, since: this.time });
      });
      else this.posts.set(u.id, { x: u.x, y: u.y, dir: u.dir, anim: Anim.Chat, mate: 1, since: this.time });
    }
  }

  /** Liefert false, wenn gerade nichts zu tun ist */
  private laconic(u: Unit): void {
    const q = this.posts.get(u.id);
    if (!q) return;
    u.hx = q.x; u.hy = q.y;
    if (Math.hypot(u.x - q.x, u.y - q.y) > 0.28 && this.time - q.since < 6) { if (!this.walk(u, { x0: q.x | 0, y0: q.y | 0, x1: q.x | 0, y1: q.y | 0 }, q.x, q.y, true)) return; }
    u.path = null; u.dir = q.dir;
    const t = (this.time - q.since) % 6;
    // Die Phalanx brüllt gemeinsam, im Gespräch spannt reihum einer die Muskeln an
    u.anim = q.mate ? (Math.floor((this.time - q.since) / 2.4) % 3 === q.mate - 1 ? Anim.Cheer : Anim.Chat) : t > 4.1 ? Anim.Cheer : q.anim;
  }

  // ---------- Das Fest ----------
  private guests = new Map<number, { act: "dance" | "trip" | "wreck" | "roam"; until: number; target: number }>();
  /** Wann welches Gebäude fällt */
  private doom = new Map<number, number>();

  /** Alle lassen alles stehen. Ab jetzt nimmt das Dorf keine Befehle mehr an */
  private startRave(p: Player): void {
    p.rave = this.time; p.bell = false;
    const mine = this.buildings.filter((b) => b.o === p.i);
    for (const b of mine) { b.queue.length = 0; b.auto = null; b.rally = null; b.rallyRes = null; }
    for (const u of this.units) if (u.o === p.i) { if (u.inside) this.release(u); u.carry = 0; u.back = false; this.setOrder(u, "idle"); }
    // Zuerst Kleinkram, das letzte Rathaus ganz zum Schluss
    const tcs = mine.filter((b) => b.t === "tc"), rest = mine.filter((b) => b.t !== "tc").sort((a, b) => ((a.id * 7919) % 101) - ((b.id * 7919) % 101));
    rest.forEach((b, k) => this.doom.set(b.id, p.rave + RAVE_SECONDS * (0.2 + 0.68 * ((k + 1) / rest.length))));
    tcs.forEach((b, k) => this.doom.set(b.id, p.rave + RAVE_SECONDS * (1 - 0.04 * k)));
    const home = tcs[0] ?? mine[0];
    this.say(-1, "news", `Aus dem Dorf von ${p.name} dröhnt plötzlich Musik`);
    this.say(-1, "rave", p.i, home?.x ?? this.map.size / 2, home?.y ?? this.map.size / 2);
  }

  private feast(u: Unit): void {
    const p = this.players[u.o];
    u.anim = Anim.Idle;
    let g = this.guests.get(u.id);
    if (!g || this.time > g.until) {
      const done = (this.time - p.rave) / RAVE_SECONDS, r = this.rand(), hall = this.nearestOwn(u.o, u.x, u.y, (b) => b.t === "tc");
      const act = !g ? "dance" : r < 0.2 + done * 0.35 ? "wreck" : r < 0.72 ? "dance" : r < 0.86 ? "trip" : "roam";
      g = { act, until: this.time + 9 + this.rand() * 9, target: 0 };
      this.guests.set(u.id, g);
      u.path = null; u.px = -1; u.cd = 0;
      if (act === "wreck") {
        // Am liebsten das, was als Nächstes fällt
        const l = this.buildings.filter((b) => b.o === u.o).sort((a, b) => (this.doom.get(a.id) ?? 1e9) - (this.doom.get(b.id) ?? 1e9));
        g.target = l[Math.floor(this.rand() * Math.min(5, l.length))]?.id ?? 0;
        g.until += 6;
      } else if (act !== "trip" && hall) {
        const a = this.rand() * 6.28, d = act === "dance" ? hall.size / 2 + 0.8 + this.rand() * 3.4 : 7 + this.rand() * 7;
        const q = this.nearestFree(Math.max(2, Math.min(this.map.size - 2, hall.x + Math.cos(a) * d)), Math.max(2, Math.min(this.map.size - 2, hall.y + Math.sin(a) * d)), this.pass(u.o));
        u.gx = q.x; u.gy = q.y;
      } else { u.gx = u.x; u.gy = u.y; }
    }
    if (g.act === "trip") { u.anim = Anim.Trip; u.dir += 0.05; return; }
    if (g.act === "wreck") {
      const b = this.building(g.target);
      if (!b) { g.until = 0; return; }
      if (this.arrive(u, b)) { u.path = null; u.px = -1; u.anim = Anim.Attack; u.dir = Math.atan2(b.y - u.y, b.x - u.x); }
      return;
    }
    if (g.target || Math.hypot(u.x - u.gx, u.y - u.gy) < 0.6 || this.walk(u, this.spot(u), u.gx, u.gy, true)) {
      g.target = 1; u.path = null;
      if (g.act === "roam") g.until = 0;
      else { u.anim = Anim.Dance; u.dir += Math.sin(this.time * 1.1 + u.id) * 0.09; }
    }
  }

  private crumble(b: Building): void {
    const p = this.players[b.o], end = this.doom.get(b.id) ?? p.rave + RAVE_SECONDS * 0.5, from = p.rave + 6;
    if (this.tick % 5) return;
    const left = Math.max(0, (end - this.time) / Math.max(1, end - from));
    if (left < 0.42 && b.t !== "farm" && b.t !== "wall") { b.burn = 2; b.burnBy = b.o; }
    const over = b.hp - b.mhp * Math.min(1, left);
    if (over > 0) this.hurt(b, over + (left ? 0 : 1), -1);
  }

  private stepUnit(u: Unit): void {
    if (u.cd > 0) u.cd -= DT * this.mv;
    if (this.players[u.o].rave) { this.feast(u); return; }
    if (u.stun > this.time) { u.anim = Anim.Idle; return; }
    if (u.daze > this.time) {
      // Kopflos: alle paar Schritte in eine andere Richtung
      if (this.tick % 12 === u.id % 12 || !u.path) { const q = this.nearestFree(Math.max(2, Math.min(this.map.size - 2, u.x + (this.rand() - 0.5) * 7)), Math.max(2, Math.min(this.map.size - 2, u.y + (this.rand() - 0.5) * 7)), this.pass(u.o)); u.hx = q.x; u.hy = q.y; u.path = null; u.px = -1; }
      this.walk(u, { x0: u.hx | 0, y0: u.hy | 0, x1: u.hx | 0, y1: u.hy | 0 }, u.hx, u.hy, true);
      return;
    }
    if (u.inside) { if (u.hp < u.mhp) u.hp = Math.min(u.mhp, u.hp + u.mhp * 0.015 * DT); return; }
    const d = UNITS[u.t];
    u.anim = Anim.Idle;
    if (u.breach) {
      const w = this.building(u.breach);
      if (!w || !this.enemy(u.o, w.o) || (u.order !== "amove" && u.order !== "attack")) { u.breach = 0; u.path = null; u.px = -1; }
      else {
        // Wer beim Durchbrechen angegriffen wird, wehrt sich erst
        if (u.order === "amove" && (this.tick + u.id) % 4 === 0) { const f = this.acquire(u, d.projectile ? this.reach(u.t, u.o) : 2.2); u.target = f?.k === 0 ? f.id : 0; }
        const f = u.order === "amove" && u.target ? this.unit(u.target) : undefined;
        this.fight(u, f && this.gap(u, f) <= (d.projectile ? this.reach(u.t, u.o) : 0.85 + d.range) ? f : w);
        return;
      }
    }
    switch (u.order) {
      case "move":
        if (this.walk(u, this.spot(u), u.gx, u.gy, true)) { this.setOrder(u, "idle"); u.hx = u.x; u.hy = u.y; }
        break;
      case "amove": {
        if ((this.tick + u.id) % 4 === 0 || (u.target && !this.ents.has(u.target))) u.target = this.acquire(u, d.sight - 1)?.id ?? 0;
        const e = u.target ? this.ents.get(u.target) : undefined;
        if (e) this.fight(u, e);
        else if (this.walk(u, this.spot(u), u.gx, u.gy, true)) { this.setOrder(u, "idle"); u.hx = u.x; u.hy = u.y; }
        break;
      }
      case "attack": {
        const e = this.ents.get(u.target);
        const seen = e && (e.k === 1 || this.vis[u.o][(e.y | 0) * this.map.size + (e.x | 0)]);
        if (e && seen) this.fight(u, e);
        else { this.setOrder(u, d.military ? "amove" : "idle"); u.gx = u.hx = u.x; u.gy = u.hy = u.y; }
        break;
      }
      case "idle": {
        if (u.t === "healer") { this.stepHeal(u); break; }
        if (!d.military || u.t === "scout") break;
        if ((this.tick + u.id) % 5 === 0) u.target = this.acquire(u, d.sight - 1)?.id ?? 0;
        const e = u.target ? this.ents.get(u.target) : undefined;
        if (!e && this.players[u.o].sparta && u.t === "spear" && !u.hold) { this.laconic(u); break; }
        const away = Math.hypot(u.x - u.hx, u.y - u.hy);
        if (e && u.hold && this.gap(u, e) > (d.projectile ? this.reach(u.t, u.o) : 0.85 + d.range)) { u.target = 0; break; }
        if (e && away < 11) this.fight(u, e);
        else if (away > 1.6) { const { hx, hy } = u; this.setOrder(u, away > 6 ? "move" : "amove"); u.gx = hx; u.gy = hy; }
        break;
      }
      case "gather": this.stepGather(u); break;
      case "build": this.stepBuild(u); break;
      case "trade": this.stepTrade(u); break;
      case "shelter": {
        const b = this.building(u.target);
        if (!b) { this.release(u); break; }
        if (this.arrive(u, b)) { if (b.held < (BUILDINGS[b.t].hold ?? 0)) { b.held++; u.inside = b.id; u.path = null; } else if (u.t !== "villager") { this.say(u.o, "warn", "Hier ist kein Platz mehr"); this.release(u); } }
        break;
      }
    }
  }

  private stepHeal(u: Unit): void {
    if (!u.target || (this.tick + u.id) % 6 === 0) {
      let best = 0, bs = 1e9;
      this.near(u.x, u.y, 9, (v) => {
        if (v === u || !this.ally(u.o, v.o) || v.hp >= v.mhp * 0.97 || UNITS[v.t].siege) return;
        const d = Math.hypot(v.x - u.x, v.y - u.y), sc = d + (v.hp / v.mhp) * 6 + (UNITS[v.t].military ? 0 : 4);
        if (d < 9 && sc < bs) { bs = sc; best = v.id; }
      });
      u.target = best;
    }
    const e = u.target ? this.unit(u.target) : undefined, away = Math.hypot(u.x - u.hx, u.y - u.hy);
    if (!e || e.inside || e.hp >= e.mhp || away > 12) {
      u.target = 0;
      if (away > 1.6) { const { hx, hy } = u; this.setOrder(u, "move"); u.gx = hx; u.gy = hy; }
      return;
    }
    if (this.gap(u, e) > UNITS.healer.range) { this.walkTo(u, e); return; }
    u.path = null; u.px = -1; u.anim = Anim.Attack; u.dir = Math.atan2(e.y - u.y, e.x - u.x);
    if (u.cd > 0) return;
    u.cd = UNITS.healer.cd;
    e.hp = Math.min(e.mhp, e.hp + UNITS.healer.atk * this.might(u.o) * (1 + this.players[u.o].medicine) * this.players[u.o].mod.heal);
    this.events.push({ to: -1, see: true, d: ["heal", 0, e.x, e.y] });
  }

  private spot(u: Unit): Rect {
    const x = Math.floor(u.gx), y = Math.floor(u.gy);
    return { x0: x, y0: y, x1: x, y1: y };
  }

  private stepGather(u: Unit): void {
    const p = this.players[u.o];
    if (u.back) {
      const b = this.nearestOwn(u.o, u.x, u.y, (q) => !!BUILDINGS[q.t].drop && q.prog >= 1);
      if (!b) { this.setOrder(u, "idle"); return; }
      if (this.arrive(u, b)) {
        p[u.ck] += u.carry; p.stats.gathered += u.carry;
        u.carry = 0; u.back = false; u.path = null; u.px = -1;
      } else return;
    }
    let e = this.ents.get(u.target);
    const bad = !e || (e.k === 1 && (e.t !== "farm" || e.o !== u.o)) || e.k === 0 || e.k === 3
      || (e.workers > this.slots(e as Node) && this.gap(u, e) > 1.2);
    if (bad) {
      const job = u.job;
      if (!job) { this.setOrder(u, "idle"); return; }
      const n = this.findNode(job, u.x, u.y, 13, u.o) ?? (job === "food" ? this.findFarm(u) : null);
      if (n) { u.target = n.id; n.workers++; u.path = null; u.px = -1; e = n; }
      else if (u.carry > 0) { u.back = true; u.target = 0; return; }
      else if (!this.assignJob(u, job)) {
        this.setOrder(u, "idle"); u.hx = u.x; u.hy = u.y; return;
      } else return;
    }
    const t = e as Node | Building;
    const kind: ResKind = t.k === 2 ? NODES[t.t].kind : "food";
    const g = t.k === 1 ? Math.max(Math.abs(u.x - t.x), Math.abs(u.y - t.y)) - 0.9 : this.gap(u, t) - REACH;
    if (g > 0) {
      if (!this.walkTo(u, t)) return;
      if (t.k === 1 || this.gap(u, t) > 1.45) { if (this.gap(u, t) > 1.1) u.target = 0; return; }
    }
    u.path = null; u.px = -1;
    if (u.ck !== kind) { u.ck = kind; u.carry = 0; }
    u.dir = t.k === 1 ? u.dir + 0.012 : Math.atan2(t.y - u.y, t.x - u.x);
    u.anim = t.k === 1 || t.t === "bush" ? Anim.Pick : t.t === "tree" ? Anim.Chop : Anim.Mine;
    const rate = (t.k === 1 ? GATHER_RATE.farm : GATHER_RATE[kind]) * (1 + 0.15 * p.tools) * (t.k === 1 ? (1 + 0.2 * p.plough) * p.mod.farm : p.mod[kind]) * (u.aura & AURAS.wealth.bit ? 1.25 : 1) * this.eco * DT;
    u.carry += rate;
    if (t.k === 2) {
      t.amt -= rate;
      if (t.amt <= 0) this.removeNode(t);
    }
    if (u.carry >= this.carryCap(u.o)) { u.carry = this.carryCap(u.o); u.back = true; }
  }

  private removeNode(n: Node): void {
    this.ents.delete(n.id);
    this.nodes.splice(this.nodes.indexOf(n), 1);
    const k = n.ty * this.map.size + n.tx;
    this.occ[k] = 0; this.block[k] = 0;
    this.gone.push(n.id);
  }

  private stepBuild(u: Unit): void {
    const b = this.building(u.target);
    if (!b || (b.prog >= 1 && b.hp >= b.mhp)) { this.afterBuild(u, b); return; }
    if (this.gap(u, b) > REACH) {
      if (!this.walkTo(u, b)) return;
      if (this.gap(u, b) > 1.45) { this.afterBuild(u, undefined); return; }
    }
    u.path = null; u.px = -1;
    u.dir = Math.atan2(b.y - u.y, b.x - u.x);
    u.anim = Anim.Build;
    b.builders++;
    if (b.burn > 0) b.burn = Math.max(0, b.burn - DT * 2); // Wer repariert, löscht auch
    const f = (b.builders === 1 ? 1 : 0.6) * this.players[b.o].mod.build * this.eco * DT / BUILDINGS[b.t].time;
    if (b.prog < 1) {
      b.prog += f;
      b.hp = Math.min(b.mhp, b.hp + b.mhp * 0.9 * f);
      if (b.prog >= 1) this.complete(b);
    } else b.hp = Math.min(b.mhp, b.hp + b.mhp * f * 0.7);
  }

  private complete(b: Building): void {
    b.prog = 1; b.since = this.time;
    if (b.t === "wall" || b.t === "gate") this.shut(b);
    if (b.t !== "wall") this.say(b.o, "built", b.t, b.x, b.y);
    if (b.t === "wonder") this.say(-1, "wonder", b.o, b.x, b.y);
  }

  private afterBuild(u: Unit, b: Building | undefined): void {
    const { saved, savedJob } = u;
    const x = b?.x ?? u.x, y = b?.y ?? u.y;
    this.setOrder(u, "idle");
    u.hx = u.x; u.hy = u.y; u.saved = 0; u.savedJob = null;
    if (b?.t === "farm" && b.workers === 0) { b.workers++; u.order = "gather"; u.target = b.id; u.job = "food"; return; }
    const next = this.nextSite(u, this.buildings.filter((q) => q.o === u.o && q.prog < 1 && Math.hypot(q.x - x, q.y - y) < (q.t === "wall" || q.t === "gate" ? 34 : 12)));
    if (next) { u.order = "build"; u.target = next.id; u.saved = saved; u.savedJob = savedJob; return; }
    if (b && (b.t === "depot" || b.t === "tc")) {
      let best: Node | null = null, bd = 8;
      for (const k of ["gold", "wood", "food"] as ResKind[]) {
        const n = this.findNode(k, b.x, b.y, bd, u.o);
        if (n) { best = n; bd = Math.hypot(n.x - b.x, n.y - b.y); }
      }
      if (best) { best.workers++; u.order = "gather"; u.target = best.id; u.job = NODES[best.t].kind; return; }
    }
    if (savedJob) { u.order = "gather"; u.target = saved; u.job = savedJob; }
  }

  private stepBuilding(b: Building): void {
    const d = BUILDINGS[b.t], p = this.players[b.o];
    b.builders = 0;
    if (p.rave) { this.crumble(b); return; }
    if (b.prog < 1) return;
    if (d.atk && d.range) {
      b.cd -= DT;
      if (b.cd <= 0) {
        const wide = d.range + p.arrows * 0.5 + (b.t === "tower" ? p.towers * 0.6 : b.t === "castle" ? p.castles * 0.7 : 0), bd = wide + b.size / 2, aims: [number, Unit][] = [];
        this.near(b.x, b.y, bd, (u) => {
          if (!this.enemy(b.o, u.o)) return;
          const q = Math.hypot(u.x - b.x, u.y - b.y);
          if (q < bd) aims.push([q, u]);
        });
        if (aims.length) {
          aims.sort((x, y) => x[0] - y[0]);
          b.cd = 1.7;
          const n = 1 + (b.t === "tower" ? b.held : b.t === "castle" ? 2 + p.castles + Math.floor(b.held / 2) : Math.min(6, Math.floor(b.held / 2))) + (b.t === "tc" ? 0 : p.volley * 2), spread = p.volley ? Math.min(aims.length, 1 + p.volley * 2) : 1;
          const atk = d.atk + p.age + p.arrows * 1.5 + (b.t === "tower" ? TOWER_ATK[p.towers] : b.t === "castle" ? CASTLE_ATK[p.castles] : 0);
          for (let k = 0; k < n; k++) this.shoot("building", { id: b.id, x: b.x, y: b.y, o: b.o }, aims[k % spread][1], atk, 0);
        } else b.cd = 0.3;
      }
    }
    if (!b.queue.length && b.auto && this.canPay(p, unitCost(b.auto, p.mod)) && p.age >= unitAge(b.auto, p.faction) && p.pop < p.cap) {
      const ud = UNITS[b.auto];
      this.pay(p, unitCost(b.auto, p.mod));
      b.queue.push({ u: b.auto, left: ud.time, total: ud.time });
    }
    // Ohne Dorfbewohner und ohne Nahrung ginge es nie weiter: das Rathaus stellt dann jemanden
    if (b.t === "tc" && this.tick % (p.sparta ? 400 : 200) === 0 && p.food < UNITS.villager.cost.food! && !b.queue.length && !this.units.some((u) => u.o === b.o && u.t === "villager")) {
      this.spawn(b, "villager");
      this.say(b.o, "news", p.sparta ? "Noch ein Krieger will nach Sparta" : "Ein Flüchtling schließt sich deinem Dorf an");
    }
    const q = b.queue[0];
    if (!q) return;
    if (q.left > 0) q.left -= DT * this.eco * (q.u && UNITS[q.u].military ? p.mod.train : 1);
    if (q.left > 0) return;
    if (q.u) {
      if (p.pop + UNITS[q.u].pop > p.cap) { if (this.tick % 100 === 0) this.say(b.o, "warn", p.cap >= POP_CAP ? "Höchstgrenze erreicht" : "Kein Platz mehr: Baue Häuser!"); return; }
      if (q.hero !== undefined) this.enthrone(b, q.hero); else this.spawn(b, q.u);
    } else if (q.tech) {
      if (q.tech === "age") {
        p.age++;
        if (q.path) { p.path.push(q.path); p.mod = modsOf(p.faction, p.path); this.say(b.o, "path", q.path); }
        this.refit(b.o);
        this.say(-1, "age", b.o, p.age, `${p.name} erreicht die ${AGE_NAMES[p.age]}`);
        if (!p.rave && !p.bot && RAVER.test(p.name)) { b.queue.shift(); this.startRave(p); return; }
        if (!p.sparta && !p.bot && SPARTAN(p.name, p.faction)) this.startSparta(p, b);
      } else {
        p[q.tech]++;
        this.refit(b.o);
        const nm = TECHS[q.tech].names?.[p[q.tech] - 1];
        this.say(b.o, "tech", nm ? `Fertig: ${nm}` : `${TECHS[q.tech].name} verbessert`, q.tech);
      }
    }
    b.queue.shift();
  }

  private spawn(b: Building, t: UnitType, tier = -1): void {
    const tx = b.rally?.x ?? this.map.size / 2, ty = b.rally?.y ?? this.map.size / 2;
    const a = Math.atan2(ty - b.y, tx - b.x);
    const u = this.addUnit(t, b.o, b.x + Math.cos(a) * (b.size * 0.72 + 0.4), b.y + Math.sin(a) * (b.size * 0.72 + 0.4));
    this.players[b.o].pop += UNITS[u.t].pop;
    if (tier >= 0) { u.tier = tier; u.hp = u.mhp = u.mhp * heroMight(this.heroDef(u)); }
    if (u.t !== t) return; // in Sparta werden alle Krieger
    if (t === "trader") { u.home = b.id; this.startTrade(u); return; }
    if (t === "villager" && b.rallyRes) { this.assignJob(u, b.rallyRes); return; }
    if (b.rally) {
      const e = b.rally.n ? this.ents.get(b.rally.n) : undefined;
      if (e) this.orderTarget(b.o, [u], e.id);
      else if (b.rally.n && t === "villager" && this.findNode("wood", b.rally.x, b.rally.y, 6, b.o)) this.orderTarget(b.o, [u], this.findNode("wood", b.rally.x, b.rally.y, 6, b.o)!.id);
      else this.groupMove([u], b.rally.x + (this.rand() - 0.5) * 1.5, b.rally.y + (this.rand() - 0.5) * 1.5, true);
    }
  }

  private countPop(): void {
    for (const p of this.players) { p.pop = 0; p.cap = 0; }
    for (const u of this.units) this.players[u.o].pop += UNITS[u.t].pop;
    for (const b of this.buildings) if (b.prog >= 1) this.players[b.o].cap += BUILDINGS[b.t].pop ?? 0;
    for (const p of this.players) p.cap = Math.min(POP_CAP, p.cap);
  }

  private vision(): void {
    const s = this.map.size;
    const byTeam = new Map<number, number>();
    this.players.forEach((p, i) => {
      const lead = byTeam.get(p.team);
      if (lead !== undefined) { this.vis[i] = this.vis[lead]; this.explored[i] = this.explored[lead]; }
      else { byTeam.set(p.team, i); this.vis[i].fill(0); }
    });
    const stamp = (o: number, x: number, y: number, r: number) => {
      const v = this.vis[o], ex = this.explored[o];
      const y0 = Math.max(0, Math.ceil(y - r - 0.5)), y1 = Math.min(s - 1, Math.floor(y + r - 0.5));
      for (let ty = y0; ty <= y1; ty++) {
        const dy = ty + 0.5 - y, w = Math.sqrt(Math.max(0, r * r - dy * dy));
        const x0 = Math.max(0, Math.ceil(x - w - 0.5)), x1 = Math.min(s - 1, Math.floor(x + w - 0.5));
        if (x1 >= x0) { v.fill(1, ty * s + x0, ty * s + x1 + 1); ex.fill(1, ty * s + x0, ty * s + x1 + 1); }
      }
    };
    for (const u of this.units) stamp(u.o, u.x, u.y, UNITS[u.t].sight);
    for (const b of this.buildings) {
      stamp(b.o, b.x, b.y, (b.prog < 1 ? 3 : BUILDINGS[b.t].sight) + b.size / 2);
      if (b.t === "wonder" && b.prog >= 1) this.players.forEach((_, i) => stamp(i, b.x, b.y, 3));
    }
  }

  private dropGifts(): void {
    const c = this.map.size / 2, a = this.rand() * 6.28;
    const n = this.players.length <= 2 ? 3 : 4;
    for (let k = 0; k < n; k++) {
      const r = 3 + this.rand() * this.map.size * 0.13;
      const aa = a + (k / n) * 6.28;
      const p = this.nearestFree(c + Math.cos(aa) * r, c + Math.sin(aa) * r);
      const g: Gift = { k: 3, id: this.nextId++, o: -1, x: p.x, y: p.y, until: this.time + GIFT_LIFE, hp: 1 };
      this.ents.set(g.id, g);
      this.gifts.push(g);
    }
    this.say(-1, "sleigh", c, c, a);
  }

  private openGift(g: Gift, u: Unit): void {
    const p = this.players[u.o];
    p.stats.gifts++;
    const amt = 90 + p.age * 30;
    const roll = Math.floor(this.rand() * 6);
    let txt: string;
    if (roll === 0) { p.food += amt; txt = `${amt} Nahrung`; }
    else if (roll === 1) { p.wood += amt; txt = `${amt} Holz`; }
    else if (roll === 2) { p.gold += amt; txt = `${amt} Gold`; }
    else if (roll === 3) { p.food += 80; p.wood += 80; p.gold += 80; txt = "je 80 von allem"; }
    else if (roll === 4 && p.pop < POP_CAP - 2) {
      const t: UnitType = p.age >= 3 ? "knight" : "spear";
      for (let k = 0; k < 2; k++) this.addUnit(t, u.o, g.x + k * 0.6, g.y);
      txt = p.age >= 3 ? "zwei Reitertrupps" : "zwei Speertrupps";
    } else {
      for (const q of this.units) if (q.o === u.o) q.hp = q.mhp;
      p.gold += 60; txt = "Plätzchen: alle geheilt, dazu 60 Gold";
    }
    this.say(u.o, "gift", txt, g.x, g.y);
    for (const q of this.players) if (q.i !== u.o) this.say(q.i, "chat", u.o, `hat ein Geschenk geschnappt`);
  }

  step(): void {
    this.tick++;
    // Höchstens so viele Wege und besuchte Felder je Takt, der Rest kommt im nächsten dran
    this.pathBudget = 30; this.finder.work = 0;
    if (this.winner >= 0) return;
    if (this.peace && this.tick === this.peace * TICK_RATE) this.say(-1, "peace");
    this.countWorkers();
    this.rebucket();
    if (this.tick % 120 === 0) for (const p of this.players) if (p.sparta && p.alive) this.muster(p);
    // Reihum anfangen, damit bei knapper Rechenzeit nicht immer dieselben warten
    const all = [...this.units], from = (this.tick * 7) % (all.length || 1);
    for (let k = 0; k < all.length; k++) { const u = all[(k + from) % all.length]; if (u.hp > 0) this.stepUnit(u); }
    this.separate();
    for (const b of [...this.buildings]) if (b.hp > 0) this.stepBuilding(b);

    const now = this.time;
    if (this.shots.length) {
      const due = this.shots.filter((s) => s.at <= now);
      this.shots = this.shots.filter((s) => s.at > now);
      for (const s of due) {
        const e = this.ents.get(s.target);
        if (s.splash) {
          const hit = new Set<Ent>();
          this.near(s.x, s.y, s.splash, (u) => { if (this.enemy(s.o, u.o) && Math.hypot(u.x - s.x, u.y - s.y) <= s.splash) hit.add(u); });
          if (e?.k === 1) hit.add(e);
          for (const h of hit) { this.hurt(h, this.strike(s.ut, s.o, s.dmg * (h.k === 0 ? 0.7 : 1), h), s.o); if (s.burn) this.ignite(h, s.o, s.burn); }
          if (s.burn) {
            this.flames.push({ x: s.x, y: s.y, r: s.splash, o: s.o, until: now + BURN_TIME.ground });
            this.events.push({ to: -1, see: true, d: ["fire", 0, s.x, s.y, s.splash, BURN_TIME.ground] });
          }
        } else if (e && (e.k === 0 || e.k === 1) && !(e.k === 0 && e.inside)) { this.hurt(e, this.strike(s.ut, s.o, s.dmg, e), s.o); if (s.burn) this.ignite(e, s.o, s.burn); }
      }
    }
    this.advent();
    if (this.tick % 5 === 0) { this.smoulder(); this.inspire(); }

    if (now >= this.nextGift) { this.nextGift = now + GIFT_EVERY; this.dropGifts(); }
    for (const g of [...this.gifts]) {
      let taker: Unit | null = null;
      this.near(g.x, g.y, 1, (u) => { if (!taker && Math.hypot(u.x - g.x, u.y - g.y) < 0.95) taker = u; });
      if (taker) this.openGift(g, taker);
      if (taker || now > g.until) { this.gifts.splice(this.gifts.indexOf(g), 1); this.ents.delete(g.id); }
    }

    for (const b of this.buildings) if (b.t === "wonder" && b.prog >= 1 && now - b.since >= WONDER_SECONDS) {
      this.win(this.players[b.o].team, `${this.players[b.o].name} hat den Weihnachtsbaum verteidigt`);
    }
    if (this.tick % 50 === 0) for (const k of ["food", "wood"] as const) this.rates[k] += (100 - this.rates[k]) * 0.012;
    this.countPop();
    if (this.tick % 3 === 0) this.vision();
  }
}
