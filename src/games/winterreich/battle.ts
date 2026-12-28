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
/** So weit sieht der Kämpfer, und so viele Figuren bekommt er höchstens zu sehen */
const RANGE = 15, CROWD = 40;
/** Entfernt er sich weiter von der Mitte, beginnt ein neues Schlachtfeld */
const DRIFT = 11;
/** So nah müssen sich zwei Lager sein, damit ihr Anlauf gezeigt wird */
const CHARGE = 11;
/** Ist ein Gegner schon so nah, ist es kein Anlauf mehr */
const CLOSE = 3.5;
/** Nur jeden zweiten Takt suchen und senden: schont Host-Handy und WLAN, der Fernseher gleicht die Bewegung aus */
export const EYE_EVERY = 2;
const sec = (s: number) => Math.round(s * TICK_RATE);
/** Längster Anlauf; Nahkampf danach; Pause zwischen zwei Ansichten; ohne Anlauf wird frühestens nach QUIET ein Gefecht gezeigt */
const RUN = sec(8), CLASH = sec(2), GAP = sec(2), QUIET = sec(25), IDLE = sec(1.2), FALL = sec(1.6);

/** met: Takt des ersten Schlags, 0 = läuft noch an. busy: zuletzt gelaufen oder gekämpft */
type Cut = { id: number; o: number; foe: number; ut: string; x: number; y: number; since: number; met: number; busy: number; died: number };
type Pair = { u: Unit; e: Ent; score: number };

export class BattleCam {
  private cut: Cut | null = null;
  private field = { n: 0, seed: 0, x: 0, y: 0, turn: 0 };
  private ended = -QUIET;

  get on(): boolean { return !!this.cut; }
  reset(): void { this.cut = null; this.ended = -QUIET; }

  /** Weiter zusehen, umschneiden oder aufhören. Gezeigt wird vor allem, wie zwei Lager aufeinander zulaufen */
  step(g: Game): void {
    if (g.winner >= 0) return this.reset();
    const c = this.cut;
    if (!c) {
      const wait = g.tick - this.ended;
      if (wait < GAP) return;
      const p = this.charge(g, 0) ?? (wait >= QUIET ? this.brawl(g) : null);
      if (p) this.show(g, p);
      return;
    }
    const hero = g.ents.get(c.id) as Unit | undefined;
    let over: boolean;
    if (hero && !hero.inside) {
      c.x = hero.x; c.y = hero.y;
      const e = hero.anim === Anim.Attack ? this.aim(g, hero) : undefined;
      if (e) { c.met ||= g.tick; c.foe = e.o; }
      if (e || hero.anim === Anim.Walk) c.busy = g.tick;
      if (Math.hypot(hero.x - this.field.x, hero.y - this.field.y) > DRIFT) this.move(hero);
      over = g.tick - c.busy > IDLE || g.tick - c.since > RUN || (c.met > 0 && g.tick - c.met > CLASH);
    } else {
      c.died ||= g.tick; // gefallen: kurz liegen bleiben
      over = g.tick - c.died > FALL;
    }
    if (!over) return;
    this.cut = null; this.ended = g.tick;
    const next = this.charge(g, c.id, c.o);
    if (next) this.show(g, next, true);
  }

  /** Feind, den die Figur gerade schlägt */
  private aim(g: Game, u: Unit): Ent | undefined {
    const e = g.ents.get(u.breach) ?? g.ents.get(u.target);
    return e && e.o >= 0 && !g.ally(u.o, e.o) && u.t !== "healer" ? e : undefined;
  }

  /** Bester Kämpfer im Anlauf. Beide Seiten müssen sich schon sehen, sonst wäre ein Überraschungsangriff verraten */
  private charge(g: Game, not: number, last = -1): Pair | null {
    const S = g.map.size, sees = (o: number, e: { x: number; y: number }) => g.vis[o][(e.y | 0) * S + (e.x | 0)] === 1;
    let best: Pair | null = null;
    for (const u of g.units) {
      if (u.inside || u.anim !== Anim.Walk || u.id === not || !UNITS[u.t].military || u.t === "scout") continue;
      const cx = Math.cos(u.dir), cy = Math.sin(u.dir);
      let foes = 0, facing = 0, near = 0, blocked = 0, first: Unit | null = null, fd = 1e9;
      g.near(u.x, u.y, CHARGE, (e) => {
        const dx = e.x - u.x, dy = e.y - u.y, d = Math.hypot(dx, dy);
        if (e === u || d > CHARGE || e.inside) return;
        if (g.ally(u.o, e.o)) {
          if (d < 4.5 && cx * dx + cy * dy > d * 0.85) blocked++; // Kamerad im Blickfeld: die erste Reihe sieht mehr
          else if (e.anim === Anim.Walk && d < 5) near++;
          return;
        }
        if (d < CLOSE) { fd = 0; return; } // schon im Getümmel
        // Er läuft auf den Gegner zu
        if (!UNITS[e.t].military || cx * dx + cy * dy < d * 0.7 || !sees(u.o, e) || !sees(e.o, u)) return;
        foes++;
        if (e.anim === Anim.Walk && Math.cos(e.dir) * dx + Math.sin(e.dir) * dy < -d * 0.7) facing++;
        if (d < fd) { fd = d; first = e; }
      });
      if (!first || !fd) continue;
      const d = UNITS[u.t], score = Math.min(facing, 8) * 3 + Math.min(foes, 8) + Math.min(near, 6) - blocked * 6 + fd - (d.projectile ? 3 : 0) - (d.siege ? 8 : 0) + (last >= 0 && u.o !== last ? 4 : 0);
      if (score > (best?.score ?? -Infinity)) best = { u, e: first, score };
    }
    return best;
  }

  /** Gab es lange keinen Anlauf, wenigstens kurz ein laufendes Gefecht zeigen, etwa am Stadttor */
  private brawl(g: Game): Pair | null {
    let best: Pair | null = null;
    for (const u of g.units) {
      if (u.inside || u.anim !== Anim.Attack || !UNITS[u.t].military) continue;
      const e = this.aim(g, u);
      if (!e) continue;
      const score = (e.k === 0 ? 6 : 0) - (UNITS[u.t].siege ? 4 : 0);
      if (score > (best?.score ?? -Infinity)) best = { u, e, score };
    }
    return best;
  }

  private show(g: Game, { u, e }: Pair, keep = false): void {
    if (!keep || Math.hypot(u.x - this.field.x, u.y - this.field.y) > DRIFT) this.move(u);
    this.cut = { id: u.id, o: u.o, foe: e.o, ut: u.t, x: u.x, y: u.y, since: g.tick, met: u.anim === Anim.Attack ? g.tick : 0, busy: g.tick, died: 0 };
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
    let seen = g.units.filter((u) => !u.inside && near(u.x, u.y) && (u.id === c.id || spied(u)));
    if (seen.length > CROWD) { const far = (u: Unit) => Math.hypot(u.x - c.x, u.y - c.y); seen = seen.sort((a, b) => far(a) - far(b)).slice(0, CROWD); }
    for (const u of seen) {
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
