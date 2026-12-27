// src/games/querschlaeger/bots.ts — Computerpanzer: fahren, ausweichen, über Bande schießen
import type { Level } from "../../kit/rooms";
import { MINE, REPAIR, SHOTS, type Querschlaeger } from "./engine";

export type Mind = { at: number; path: number[]; goal: number; aim: number; fire: boolean; strafe: number };
const THINK = [0, 0.5, 0.28, 0.16];
const WOBBLE = [0, 0.2, 0.09, 0.03];
const RAYS = [0, 24, 56, 88];

/** Trifft ein Schuss in diese Richtung? > 0 Gegner nach t Sekunden, < 0 Freund oder ich selbst, 0 niemand */
export function trace(g: Querschlaeger, i: number, a: number, kind: number): number {
  const t = g.tanks[i], v = SHOTS[kind].speed, dt = 0.035;
  const s = { x: t.x + Math.cos(a) * 0.6, y: t.y + Math.sin(a) * 0.6, vx: Math.cos(a) * v, vy: Math.sin(a) * v, left: SHOTS[kind].bounces };
  if (g.wall(s.x, s.y)) return 0;
  for (let time = dt; time < 3.4; time += dt) {
    if (!g.advance(s, dt)) return 0;
    for (let k = 0; k < g.tanks.length; k++) {
      const o = g.tanks[k];
      if (!o.alive || (k === i && time < 0.25)) continue;
      // Vorhalten: Ziel dort treffen, wo es dann ist
      const lead = k === i ? 0 : Math.min(time, 0.7) * 2.6, foe = g.team(k) !== g.team(i);
      if (Math.hypot(o.x + o.mx * lead - s.x, o.y + o.my * lead - s.y) < (foe ? 0.42 : 0.6)) {
        if (foe) return SHOTS[kind].blast && time * v < 1.2 ? -time : time; // Raketen nicht direkt vor der eigenen Nase zünden
        if (k === i || g.team(k) === g.team(i)) return -time;
      }
    }
  }
  return 0;
}

const open = (g: Querschlaeger, c: number) => g.cells[c] === "." || g.cells[c] === ",";
export function route(g: Querschlaeger, from: number, goal: (c: number) => boolean): number[] {
  const back = new Map<number, number>([[from, -1]]), queue = [from], w = g.w;
  for (let h = 0; h < queue.length; h++) {
    const c = queue[h];
    if (goal(c) && c !== from) { const p: number[] = []; for (let q = c; q !== from; q = back.get(q)!) p.unshift(q); return p; }
    for (const d of [1, w, -1, -w, w + 1, w - 1, -w + 1, -w - 1]) {
      const n = c + d;
      if (back.has(n) || !open(g, n)) continue;
      if (Math.abs(d) !== 1 && Math.abs(d) !== w) { const y = d > 0 ? w : -w; if (!open(g, c + y) || !open(g, c + d - y)) continue; } // nicht über Ecken
      back.set(n, c); queue.push(n);
    }
  }
  return [];
}

export function steer(g: Querschlaeger, i: number, level: Level): void {
  const t = g.tanks[i], m = t.mind, here = Math.floor(t.y) * g.w + Math.floor(t.x);
  const shot = t.shot === MINE ? 0 : t.shot; // zum Zielen zählt bei Minen die Granate
  const foes = g.tanks.map((o, k) => ({ o, k, d: Math.hypot(o.x - t.x, o.y - t.y) })).filter((q) => q.o.alive && g.team(q.k) !== g.team(i) && (!q.o.hidden || q.d < 3)).sort((a, b) => a.d - b.d);
  if (g.time >= m.at) {
    m.at = g.time + THINK[level] * (0.8 + g.random() * 0.4);
    if (g.random() < 0.15) m.strafe = -m.strafe;
    // Zielen: direkt und rundherum über Bande, der schnellste Treffer gewinnt
    let best = 9, aim = NaN;
    const tries = foes.slice(0, 2).map((f) => Math.atan2(f.o.y - t.y, f.o.x - t.x));
    for (const f of foes.slice(0, 2)) { const lead = Math.min(f.d / SHOTS[shot].speed, 0.7) * 2.6; tries.push(Math.atan2(f.o.y + f.o.my * lead - t.y, f.o.x + f.o.mx * lead - t.x)); }
    const spin = g.random() * 0.2;
    for (let k = 0; k < RAYS[level]; k++) tries.push(spin + (k / RAYS[level]) * Math.PI * 2);
    for (const a of tries) { const r = trace(g, i, a, shot); if (r > 0 && r < best) { best = r; aim = a; } }
    m.fire = !Number.isNaN(aim) && t.reload < 0.25;
    if (!Number.isNaN(aim)) m.aim = aim + (g.random() - 0.5) * 2 * WOBBLE[level];
    else if (foes.length) m.aim = Math.atan2(foes[0].o.y - t.y, foes[0].o.x - t.x);
    // Fahrziel: Fundstück in der Nähe, sonst der nächste Gegner
    const items = new Set(g.pads.filter((p) => p.item && (p.item !== REPAIR || t.hp < 3)).map((p) => p.c));
    const loot = items.size ? route(g, here, (c) => items.has(c)) : [];
    const foe = foes[0], near = foe && foe.d < 4.5 && best < 1;
    if (loot.length && loot.length < (t.hp === 1 ? 14 : 7)) m.path = loot;
    else if (foe && !near) { const c = Math.floor(foe.o.y) * g.w + Math.floor(foe.o.x); m.path = route(g, here, (q) => q === c); }
    else if (!foe && !m.path.length) { const to = Math.floor(g.random() * g.cells.length); m.path = route(g, here, (q) => q === to); }
    else if (near) m.path = [];
  }
  while (m.path.length && Math.hypot((m.path[0] % g.w) + 0.5 - t.x, Math.floor(m.path[0] / g.w) + 0.5 - t.y) < 0.3) m.path.shift();
  let mx = 0, my = 0;
  if (m.path.length) { mx = (m.path[0] % g.w) + 0.5 - t.x; my = Math.floor(m.path[0] / g.w) + 0.5 - t.y; }
  else if (foes.length) { const a = Math.atan2(foes[0].o.y - t.y, foes[0].o.x - t.x) + m.strafe * 1.5; mx = Math.cos(a); my = Math.sin(a); }
  // Ausweichen: quer zur Flugbahn, Abpraller inklusive
  if (level > 1) for (const s of g.shells) {
    if (s.kind === MINE || Math.hypot(s.x - t.x, s.y - t.y) > 7 || (g.team(s.owner) === g.team(i) && s.owner !== i)) continue;
    const q = { ...s };
    let hit = false;
    for (let k = 0; k < (level === 3 ? 14 : 8) && !hit; k++) { if (!g.advance(q, 0.05)) break; hit = Math.hypot(q.x - t.x, q.y - t.y) < 0.62; }
    if (!hit) continue;
    const side = Math.sign(q.vx * (t.y - q.y) - q.vy * (t.x - q.x)) || m.strafe, l = Math.hypot(q.vx, q.vy);
    let ex = (-q.vy / l) * side, ey = (q.vx / l) * side;
    if (g.wall(t.x + ex * 0.8, t.y + ey * 0.8) || g.cell(t.x + ex * 0.8, t.y + ey * 0.8) === "~") { ex = -ex; ey = -ey; }
    mx = ex; my = ey;
    break;
  }
  const l = Math.hypot(mx, my) || 1, drive = level === 1 ? 0.75 : 1;
  t.mx = (mx / l) * drive; t.my = (my / l) * drive;
  if (!mx && !my) t.mx = t.my = 0;
  const turn = Math.atan2(Math.sin(m.aim - t.aim), Math.cos(m.aim - t.aim)), max = [0, 0.1, 0.17, 0.26][level], a = t.aim + Math.max(-max, Math.min(max, turn));
  t.ax = Math.cos(a); t.ay = Math.sin(a);
  t.fire = m.fire && Math.abs(turn) < 0.03 + max * 0.2 && trace(g, i, a, shot) >= 0;
  if (t.shot === MINE) t.fire = !!foes.length && foes[0].d < 7 && g.random() < 0.04; // im Vorbeifahren ablegen
  if (t.fire && t.reload <= 0) m.fire = false;
}
