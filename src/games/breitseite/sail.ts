// src/games/breitseite/sail.ts — wie ein Heldenschiff fährt. Server und Handy rechnen damit dasselbe, deshalb ohne Zustand des Spiels.
import { EDDY, HARBOR, HULLS, TOWER } from "./defs";
import type { Isle, SeaMap } from "./maps";

const CELL = 4;
/** Auge eines Strudels und die Fahrt, mit der es ein Schiff hinausschleudert: trägt etwa 30 Einheiten weit, auf dem Mahlstrom fast bis zur Festung */
export const EYE = 1.9, FLING = 24;
/** Dasselbe für kleine Strudel: ein Schubs von gut zehn Einheiten */
export const EDDY_EYE = 1.1, EDDY_FLING = 15;
/** Tempo der Gezeitenströmung, knapp unter dem der langsamsten Schiffe: Dagegen kommt man nur mühsam an */
const STREAM = 3.8;
export type Body = { x: number; y: number; r: number };
export type Sailing = Body & { dir: number; speed: number };

/** Inseln, Morast, Türme und Festungen einer Karte */
export class Sea {
  /** Inseln nach Feldern von CELL Einheiten sortiert */
  private readonly grid = new Map<number, Isle[]>();
  /** Eisschollen, die gerade stehen. Wer rechnet (Server oder Handy), hält das aktuell */
  solid: boolean[];
  /** Strömung: 1 = Flut, -1 = Ebbe, 0 = Stillwasser */
  tide = 0;
  /** Kleine Strudel, die es gerade gibt. r wächst und schrumpft */
  eddies: Isle[] = [];
  constructor(readonly map: SeaMap) {
    this.solid = map.ice.map((q) => q.row === undefined);
    for (const q of map.isles) for (let u = Math.floor((q.x - q.r - 2) / CELL); u <= (q.x + q.r + 2) / CELL; u++) for (let v = Math.floor((q.y - q.r - 2) / CELL); v <= (q.y + q.r + 2) / CELL; v++) {
      const key = v * 1000 + u, list = this.grid.get(key);
      if (list) list.push(q); else this.grid.set(key, [q]);
    }
  }
  muddy(u: Body): boolean { return this.map.mud.some((q) => Math.hypot(q.x - u.x, q.y - u.y) < q.r); }
  foggy(u: Body): boolean { return this.map.fog.some((q) => Math.hypot(q.x - u.x, q.y - u.y) < q.r); }
  /** Strudel und Strömung tragen ein Heldenschiff mit */
  drift(h: Sailing, dt: number): void {
    const whirl = (q: Isle, eye: number, fling: number, spin: number) => {
      const dx = h.x - q.x, dy = h.y - q.y, d = Math.hypot(dx, dy);
      if (d >= q.r) return;
      if (d < eye) { h.speed = Math.max(h.speed, fling); return; }
      const k = 1 - d / q.r, round = spin * Math.sqrt(k), pull = Math.min(1.5, 4 * k); // zusammen etwa so schnell wie das langsamste Schiff, sonst käme es nie heraus
      h.x += ((-dy * round - dx * pull) / d) * dt; h.y += ((dx * round - dy * pull) / d) * dt;
    };
    for (const q of this.map.swirls) whirl(q, EYE, FLING, 4.6);
    for (const q of this.eddies) whirl(q, q.r > EDDY.r * 0.75 ? EDDY_EYE : 0, EDDY_FLING, 3.4);
    if (this.tide) for (const q of this.map.streams) {
      const rim = Math.min(q.w / 2 - Math.abs(h.x - q.x), q.h / 2 - Math.abs(h.y - q.y));
      if (rim > 0) h.x += STREAM * q.dir * this.tide * Math.min(1, rim) * dt;
    }
  }
  /** Aus Inseln, stehenden Türmen und Festungen herausschieben, im Meer bleiben */
  clear(u: Body, stands: (tower: number) => boolean): void {
    let moved = false;
    const out = (x: number, y: number, r: number) => { const dx = u.x - x, dy = u.y - y, d = Math.hypot(dx, dy) || 0.01, need = r + u.r * 0.7; if (d < need - 1e-6) { moved = true; u.x = x + (dx / d) * need; u.y = y + (dy / d) * need; } };
    // In einer Kerbe schiebt ein Kreis in den nächsten, am Rand das Kartenende zurück auf die Insel: wiederholen, bis nichts mehr drückt
    for (let n = 0; n < 12; n++) {
      moved = false;
      // Erst das Eis, dann das Land: In der engen Fuge dazwischen gibt das Eis nach, nie die Insel
      this.map.ice.forEach((q, k) => { if (this.solid[k]) out(q.x, q.y, q.r); });
      for (const q of this.grid.get(Math.floor(u.y / CELL) * 1000 + Math.floor(u.x / CELL)) ?? []) out(q.x, q.y, q.r);
      this.map.towers.forEach((q, k) => { if (stands(k)) out(q.x, q.y, TOWER.r); });
      for (const q of this.map.harbors) out(q.x, q.y, HARBOR.r);
      const x = Math.max(u.r, Math.min(this.map.w - u.r, u.x)), y = Math.max(u.r, Math.min(this.map.h - u.r, u.y));
      if (x !== u.x || y !== u.y) { u.x = x; u.y = y; } else if (!moved) break;
    }
  }
}

export const hullRadius = (hull: number): number => HULLS[hull].r ?? HULLS[hull].len * 0.36;
/** bonus: Zuschlag durch Großsegel */
export function topSpeed(hull: number, bonus: number, active: boolean, slow: boolean, mud: boolean): number {
  return HULLS[hull].speed * (1 + bonus) * (active && (HULLS[hull].ability === "segel" || HULLS[hull].ability === "ramme") ? 1.75 : 1) * (slow ? 0.6 : 1) * (mud ? 0.6 : 1);
}
/** Lenken und fahren, noch ohne Zusammenstöße. mx, my: Daumen */
export function steer(h: Sailing, hull: number, top: number, mx: number, my: number, dt: number): void {
  const want = Math.min(1, Math.hypot(mx, my));
  if (want > 0.15) {
    const to = Math.atan2(my, mx) - h.dir, turn = Math.atan2(Math.sin(to), Math.cos(to)), most = HULLS[hull].turn * dt;
    h.dir += Math.max(-most, Math.min(most, turn));
    // In engen Kurven langsamer, damit das Schiff nicht seitlich driftet
    top *= want * (0.35 + 0.65 * Math.max(0, Math.cos(turn)));
  } else top = 0;
  h.speed += Math.max(-9 * dt, Math.min(7 * dt, top - h.speed));
  h.x += Math.cos(h.dir) * h.speed * dt; h.y += Math.sin(h.dir) * h.speed * dt;
}
/** Zwei Heldenschiffe drücken sich auseinander, bewegt wird nur h */
export function nudge(h: Body, q: Body, fallback: number): void {
  const d = Math.hypot(h.x - q.x, h.y - q.y), need = (h.r + q.r) * 0.9;
  if (d >= need) return;
  const a = d > 0.01 ? Math.atan2(h.y - q.y, h.x - q.x) : fallback;
  h.x += Math.cos(a) * (need - d) * 0.5; h.y += Math.sin(a) * (need - d) * 0.5;
}
