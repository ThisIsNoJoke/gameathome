// src/games/winterreich/battle.ts — Kampfkamera für den Fernseher: wählt einen Kämpfer aus, durch dessen Augen alle zusehen.
// Der Ort bleibt geheim: Was hinausgeht, ist um den Kampf herum verschoben und zufällig gedreht. Landschaft wird gar nicht
// geschickt, die erfindet der Fernseher selbst.
import { BUILDINGS, TICK_RATE, UNITS } from "./defs";
import { Anim, type Building, type Ent, type Game, type Unit } from "./sim";

export type FightMsg = {
  t: "fp";
  /** Neue Nummer = neues Schlachtfeld */ field: number; seed: number; /** Spieltempo, für passende Bewegungen */ mv: number;
  /** Kämpfer, durch dessen Augen wir sehen, sein Spieler und der Gegner */ hero: number; o: number; foe: number; ut: string;
  /** Figuren und Gebäude wie in SnapMsg.e, aber in den Koordinaten des Schlachtfelds */ e: number[][];
  v: (string | number)[][];
};

/** Kantenlänge des erfundenen Schlachtfelds, der Kampf liegt in der Mitte */
export const FIELD = 64;
/** So weit sieht der Kämpfer */
const RANGE = 13;
/** Entfernt er sich weiter von der Mitte, beginnt ein neues Schlachtfeld */
const DRIFT = 9;
const START = 5, STAY = 8 * TICK_RATE, LINGER = 3 * TICK_RATE, FALL = Math.round(1.8 * TICK_RATE);

type Cut = { id: number; o: number; foe: number; ut: string; x: number; y: number; since: number; fought: number; died: number };
type Foe = { u: Unit; e: Ent };

export class BattleCam {
  private cut: Cut | null = null;
  private field = { n: 0, seed: 0, x: 0, y: 0, turn: 0 };
  private brawl = 0;

  get on(): boolean { return !!this.cut; }
  reset(): void { this.cut = null; this.brawl = 0; }

  /** Einmal pro Takt: weiter zusehen, umschneiden oder aufhören */
  step(g: Game): void {
    if (g.winner >= 0) return this.reset();
    const fights: Foe[] = [];
    for (const u of g.units) {
      if (u.inside || u.anim !== Anim.Attack || u.t === "healer") continue;
      const e = g.ents.get(u.breach) ?? g.ents.get(u.target);
      if (e && e.o >= 0 && !g.ally(u.o, e.o)) fights.push({ u, e });
    }
    this.brawl = fights.length ? this.brawl + 1 : 0;
    const c = this.cut;
    if (!c) { if (this.brawl >= START) this.pick(g, fights); return; }
    const hero = g.ents.get(c.id) as Unit | undefined;
    if (hero && !hero.inside) {
      c.x = hero.x; c.y = hero.y;
      const f = fights.find((q) => q.u === hero);
      if (f) { c.fought = g.tick; c.foe = f.e.o; }
      if (Math.hypot(hero.x - this.field.x, hero.y - this.field.y) > DRIFT) this.move(hero);
      const idle = g.tick - c.fought;
      if ((g.tick - c.since > STAY || idle > TICK_RATE) && fights.length) this.pick(g, fights);
      else if (idle > LINGER) this.cut = null;
    } else {
      // Gefallen: kurz liegen bleiben, dann mit anderen Augen weiter
      c.died ||= g.tick;
      if (g.tick - c.died > FALL) { this.cut = null; if (fights.length) this.pick(g, fights, c); }
    }
  }

  private pick(g: Game, fights: Foe[], before = this.cut): void {
    let best: Foe | null = null, top = -Infinity;
    for (const f of fights) {
      if (f.u.id === before?.id) continue;
      const crowd = fights.filter((q) => Math.hypot(q.u.x - f.u.x, q.u.y - f.u.y) < 8).length, d = UNITS[f.u.t];
      // Am liebsten mitten im Getümmel, gegen Figuren statt Mauern, und abwechselnd aus beiden Lagern
      const score = Math.min(crowd, 12) + (f.e.k === 0 ? 6 : 0) + (d.projectile ? 1 : 0) - (d.siege ? 4 : 0) - (d.military ? 0 : 3) + (before && f.u.o !== before.o ? 5 : 0);
      if (score > top) { top = score; best = f; }
    }
    if (!best) { if (this.cut) this.cut.since = g.tick; return; } // niemand sonst kämpft: dranbleiben
    const { u, e } = best;
    if (!before || Math.hypot(u.x - this.field.x, u.y - this.field.y) > DRIFT) this.move(u);
    this.cut = { id: u.id, o: u.o, foe: e.o, ut: u.t, x: u.x, y: u.y, since: g.tick, fought: g.tick, died: 0 };
  }

  private move(u: Unit): void {
    this.field = { n: this.field.n + 1, seed: (Math.random() * 1e6) | 0, x: Math.floor(u.x), y: Math.floor(u.y), turn: (Math.random() * 4) | 0 };
  }

  /** raw: Figuren und Gebäude im Format von SnapMsg.e. spied: Darf man das zeigen, ohne etwas zu verraten? */
  frame(g: Game, raw: Map<number, (number | string)[]>, events: (string | number)[][], spied: (e: Unit | Building) => boolean): FightMsg | null {
    const c = this.cut;
    if (!c) return null;
    const { n, seed, x: ox, y: oy, turn } = this.field;
    const put = (x: number, y: number): [number, number] => {
      let a = x - ox, b = y - oy;
      for (let i = 0; i < turn; i++) [a, b] = [-b, a];
      return [a + FIELD / 2, b + FIELD / 2];
    };
    const near = (x: number, y: number, r = RANGE) => Math.hypot(x - c.x, y - c.y) < r;
    const e: number[][] = [];
    for (const u of g.units) {
      if (u.inside || !near(u.x, u.y) || (u.id !== c.id && !spied(u))) continue;
      const a = [...raw.get(u.id)!] as number[], [x, y] = put(u.x, u.y);
      a[4] = Math.round(x * 32); a[5] = Math.round(y * 32); a[8] = (a[8] + turn * 16) % 64;
      e.push(a);
    }
    for (const b of g.buildings) {
      if (!near(b.x, b.y) || !spied(b)) continue;
      const a = [...raw.get(b.id)!] as number[], [x, y] = put(b.x, b.y), half = BUILDINGS[b.t].size / 2;
      a[4] = x - half; a[5] = y - half;
      e.push(a);
    }
    const v: (string | number)[][] = [];
    for (const d of events) {
      const k = d[0];
      if (k === "shot") {
        const [, x0, y0, x1, y1, ...rest] = d as number[];
        if (near(x0, y0) || near(x1, y1)) v.push([k, ...put(x0, y0), ...put(x1, y1), ...rest]);
      } else if (k === "die" || k === "fall" || k === "heal" || k === "fire") {
        const [, what, x, y, ...rest] = d as number[];
        if (near(x, y)) v.push([k, what, ...put(x, y), ...rest]);
      }
    }
    return { t: "fp", field: n, seed, mv: g.mv, hero: c.id, o: c.o, foe: c.foe, ut: c.ut, e, v };
  }
}
