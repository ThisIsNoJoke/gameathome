// src/games/breitseite/sail.ts — wie ein Heldenschiff fährt. Server und Handy rechnen damit dasselbe, deshalb ohne Zustand des Spiels.
import { HARBOR, HULLS, TOWER } from "./defs";
import type { Isle, SeaMap } from "./maps";

const CELL = 4;
export type Body = { x: number; y: number; r: number };
export type Sailing = Body & { dir: number; speed: number };

/** Inseln, Morast, Türme und Festungen einer Karte */
export class Sea {
  /** Inseln nach Feldern von CELL Einheiten sortiert */
  private readonly grid = new Map<number, Isle[]>();
  constructor(readonly map: SeaMap) {
    for (const q of map.isles) for (let u = Math.floor((q.x - q.r - 2) / CELL); u <= (q.x + q.r + 2) / CELL; u++) for (let v = Math.floor((q.y - q.r - 2) / CELL); v <= (q.y + q.r + 2) / CELL; v++) {
      const key = v * 1000 + u, list = this.grid.get(key);
      if (list) list.push(q); else this.grid.set(key, [q]);
    }
  }
  muddy(u: Body): boolean { return this.map.mud.some((q) => Math.hypot(q.x - u.x, q.y - u.y) < q.r); }
  /** Aus Inseln, stehenden Türmen und Festungen herausschieben, im Meer bleiben */
  clear(u: Body, stands: (tower: number) => boolean): void {
    const out = (x: number, y: number, r: number) => { const dx = u.x - x, dy = u.y - y, d = Math.hypot(dx, dy) || 0.01, need = r + u.r * 0.7; if (d < need) { u.x = x + (dx / d) * need; u.y = y + (dy / d) * need; } };
    for (const q of this.grid.get(Math.floor(u.y / CELL) * 1000 + Math.floor(u.x / CELL)) ?? []) out(q.x, q.y, q.r);
    this.map.towers.forEach((q, k) => { if (stands(k)) out(q.x, q.y, TOWER.r); });
    for (const q of this.map.harbors) out(q.x, q.y, HARBOR.r);
    u.x = Math.max(u.r, Math.min(this.map.w - u.r, u.x)); u.y = Math.max(u.r, Math.min(this.map.h - u.r, u.y));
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
