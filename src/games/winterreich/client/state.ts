// client/state.ts — was dieses Gerät gerade über die Partie weiß
import { BUILDINGS, PATH_KEYS, TECH_KEYS, UNITS, type BuildingType, type PathId, type UnitType } from "../defs";
import { BUILDING_KEYS, UNIT_KEYS, type SnapMsg, type StartMsg } from "../host";

export type VUnit = {
  id: number; t: UnitType; o: number; x: number; y: number; sx: number; sy: number; tx: number; ty: number; at: number;
  dir: number; tdir: number; hp: number; anim: number; carry: number; phase: number; walk: number; beat: number; hurt: number; burn: boolean;
  /** Welcher Held aus heroesOf, sonst -1 */ tier: number;
  /** 1 Ansturm, 2 Schildwall, 4 Furcht, 8 betäubt, 16 Waffenstillstand, 32 kopflos */ fx: number;
};
export type VBuilding = { id: number; t: BuildingType; o: number; tx: number; ty: number; size: number; x: number; y: number; hp: number; prog: number; age: number; busy: boolean; hurt: number; burn: boolean;
  /** Ausbaustufe bei Mauern, Toren und Türmen */ lvl: number };
export type VGift = { id: number; x: number; y: number };
export type OwnInfo = { queue: [string, number][]; rally: [number, number] | 0; rallyRes: string | 0; auto: string | 0; held: number };

type Techs = Record<(typeof TECH_KEYS)[number], number>;
const noTech = (): Techs => Object.fromEntries(TECH_KEYS.map((k) => [k, 0])) as Techs;

export class State {
  you = -1;
  size = 0;
  mv = 1;
  peace = 0;
  terrain = "";
  players: StartMsg["players"] = [];
  starts: StartMsg["starts"] = [];
  units = new Map<number, VUnit>();
  buildings = new Map<number, VBuilding>();
  gifts = new Map<number, VGift>();
  own = new Map<number, OwnInfo>();
  nodeAt = new Map<number, { id: number; t: number }>();
  vis = new Uint8Array(1);
  explored = new Uint8Array(1);
  me = { food: 0, wood: 0, gold: 0, pop: 0, cap: 0, age: 1, bell: 0, rates: { food: 100, wood: 100 }, path: [] as PathId[], /** Sekunden, bis ein neuer Held kommen kann bzw. die Fähigkeit bereit ist */ heroIn: 0, powerIn: 0, ...noTech() };
  stats: number[][] = [];
  tick = 0;
  pause = false;
  /** So lange gleitet eine Figur zur nächsten gemeldeten Stelle, in ms */ lag = 115;
  wonder: { o: number; x: number; y: number; tick: number } | null = null;

  start(m: StartMsg): void {
    this.you = m.you; this.mv = m.mv; this.peace = m.peace; this.size = m.size; this.terrain = m.terrain; this.players = m.players; this.starts = m.starts;
    this.units.clear(); this.buildings.clear(); this.gifts.clear(); this.own.clear(); this.nodeAt.clear();
    for (const [id, t, x, y] of m.nodes) this.nodeAt.set(y * m.size + x, { id, t });
    this.vis = new Uint8Array(m.size * m.size);
    this.explored = new Uint8Array(m.size * m.size);
    for (let i = 0; i < m.explored.length; i++) if (m.explored[i] === "1") this.explored[i] = 1;
    this.wonder = null; this.lag = 115; this.tick = 0; this.pause = false;
  }

  get all(): boolean { return this.you < 0; }
  ally(o: number): boolean { return o >= 0 && this.you >= 0 && this.players[o].team === this.players[this.you].team; }
  enemy(o: number): boolean { return o >= 0 && !this.ally(o); }

  apply(m: SnapMsg, now: number): void {
    this.tick = m.k; this.pause = m.pause; this.stats = m.pl;
    if (m.me) { const [food, wood, gold, pop, cap, age, bell, rf, rw, ways, ...tech] = m.me; this.me = { food, wood, gold, pop, cap, age, bell, rates: { food: rf, wood: rw }, path: PATH_KEYS.filter((_, i) => ways & (1 << i)), heroIn: tech[TECH_KEYS.length], powerIn: tech[TECH_KEYS.length + 1], ...noTech() }; TECH_KEYS.forEach((k, i) => { this.me[k] = tech[i]; }); }
    for (const id of m.r) { this.units.delete(id); this.buildings.delete(id); this.gifts.delete(id); this.own.delete(id); }
    for (const a of m.e as number[][]) {
      if (a[1] === 0) {
        const [id, , t, o, x32, y32, hp, anim, dir, carry, burn, tier, fx] = a;
        const x = x32 / 32, y = y32 / 32, d = (dir / 64) * 6.2832;
        const u = this.units.get(id);
        if (!u) this.units.set(id, { id, t: UNIT_KEYS[t], o, x, y, sx: x, sy: y, tx: x, ty: y, at: now, dir: d, tdir: d, hp, anim, carry, phase: id, walk: 0, beat: 0, hurt: 0, burn: burn === 1, tier: tier - 1, fx });
        else {
          if (hp < u.hp) u.hurt = now;
          if (Math.hypot(x - u.x, y - u.y) > 4) { u.x = x; u.y = y; }
          u.sx = u.x; u.sy = u.y; u.tx = x; u.ty = y; u.at = now; u.tdir = d; u.hp = hp; u.anim = anim; u.carry = carry; u.o = o; u.t = UNIT_KEYS[t]; u.burn = burn === 1; u.tier = tier - 1; u.fx = fx;
        }
      } else if (a[1] === 1) {
        const [id, , t, o, tx, ty, hp, prog, age, busy, lvl] = a, type = BUILDING_KEYS[t], size = BUILDINGS[type].size, old = this.buildings.get(id);
        this.buildings.set(id, { id, t: type, o, tx, ty, size, x: tx + size / 2, y: ty + size / 2, hp, prog: prog / 100, age, busy: (busy & 1) === 1, burn: (busy & 2) === 2, lvl, hurt: old && hp < old.hp ? now : old?.hurt ?? 0 });
      } else if (a[1] === 3) this.gifts.set(a[0], { id: a[0], x: a[4] / 32, y: a[5] / 32 });
    }
    for (const b of m.b) this.own.set(b[0] as number, { queue: b[1] as [string, number][], rally: b[2] as [number, number] | 0, rallyRes: b[3] as string | 0, auto: b[4] as string | 0, held: b[5] as number });
  }

  /** Kachel → Gebäude, für Mauern, die ihre Nachbarn kennen müssen */
  forts(): Map<number, VBuilding> {
    const m = new Map<number, VBuilding>();
    for (const b of this.buildings.values()) if (b.t === "wall" || b.t === "gate") for (let y = 0; y < b.size; y++) for (let x = 0; x < b.size; x++) m.set((b.ty + y) * this.size + b.tx + x, b);
    return m;
  }

  /** Sicht aus den eigenen und verbündeten Figuren berechnen (der Server filtert mit derselben Regel) */
  look(): void {
    const s = this.size, v = this.vis;
    v.fill(0);
    const stamp = (x: number, y: number, r: number) => {
      const y0 = Math.max(0, Math.ceil(y - r - 0.5)), y1 = Math.min(s - 1, Math.floor(y + r - 0.5));
      for (let j = y0; j <= y1; j++) {
        const w = Math.sqrt(Math.max(0, r * r - (j + 0.5 - y) ** 2)), x0 = Math.max(0, Math.ceil(x - w - 0.5)), x1 = Math.min(s - 1, Math.floor(x + w - 0.5));
        if (x1 >= x0) { v.fill(1, j * s + x0, j * s + x1 + 1); this.explored.fill(1, j * s + x0, j * s + x1 + 1); }
      }
    };
    for (const u of this.units.values()) if (this.ally(u.o)) stamp(u.tx, u.ty, UNITS[u.t].sight);
    for (const b of this.buildings.values()) if (this.ally(b.o)) stamp(b.x, b.y, (b.prog < 1 ? 3 : BUILDINGS[b.t].sight) + b.size / 2);
    if (this.wonder) stamp(this.wonder.x, this.wonder.y, 3);
  }

  buildingAt(x: number, y: number): VBuilding | null {
    for (const b of this.buildings.values()) if (x >= b.tx && y >= b.ty && x < b.tx + b.size && y < b.ty + b.size) return b;
    return null;
  }
  tileFree(x: number, y: number): boolean {
    const s = this.size;
    return x >= 1 && y >= 1 && x < s - 1 && y < s - 1 && this.explored[y * s + x] === 1 && this.terrain[y * s + x] === "0" && !this.nodeAt.has(y * s + x) && !this.buildingAt(x + 0.5, y + 0.5);
  }
}
