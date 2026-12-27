// src/games/kistenkracher/bots.ts — Computergegner. Nutzen dieselben Eingaben wie Menschen.
import type { Level } from "../../kit/rooms";
import { DIRS } from "./arena";
import { BOMBS, type BombKind, type Kistenkracher } from "./engine";

export type Mind = { at: number; path: number[]; bomb: boolean; special: boolean };
const THINK = [0, 0.32, 0.16, 0.08];
const NEVER = Infinity;

/** Sekunden bis zum Treffer je Feld, inklusive Kettenreaktionen */
function danger(g: Kistenkracher, extra?: { cell: number; kind: BombKind; range: number; fuse: number }): Float64Array {
  const map = new Float64Array(g.arena.grid.length).fill(NEVER);
  const list = g.bombs.map((b) => ({ cell: g.cellOf(b), kind: b.kind, range: b.range, fuse: b.kind === 5 ? 0.9 : b.fuse }));
  if (extra) list.push(extra);
  const cells = list.map((b) => g.blast(b, b.cell));
  for (let pass = 0; pass < 3; pass++) list.forEach((b, i) => list.forEach((q) => { if (q !== b && q.fuse > b.fuse && cells[i].includes(q.cell)) q.fuse = b.fuse; }));
  list.forEach((b, i) => { for (const c of cells[i]) map[c] = Math.min(map[c], b.fuse); });
  for (const c of g.flames.keys()) map[c] = 0;
  return map;
}

/** Breitensuche über Felder, die man heil durchqueren kann */
function reach(g: Kistenkracher, from: number, speed: number, map: Float64Array): { dist: Int16Array; back: Int32Array } {
  const dist = new Int16Array(map.length).fill(-1), back = new Int32Array(map.length).fill(-1), queue = [from];
  dist[from] = 0;
  for (let h = 0; h < queue.length; h++) {
    const c = queue[h];
    for (const [dx, dy] of DIRS) {
      const n = c + dx + dy * g.arena.w;
      if (dist[n] >= 0 || !g.free(n)) continue;
      const t = (dist[c] + 1) / speed, hit = map[n];
      if (hit === 0 || (hit < NEVER && t > hit - 0.4 && t < hit + 0.6)) continue;
      dist[n] = dist[c] + 1; back[n] = c; queue.push(n);
    }
  }
  return { dist, back };
}

function pathTo(back: Int32Array, from: number, to: number): number[] {
  const p: number[] = [];
  for (let c = to; c !== from && c >= 0; c = back[c]) p.unshift(c);
  return p;
}

export function think(g: Kistenkracher, i: number, level: Level): void {
  const p = g.players[i], m = p.mind, here = g.cellOf(p), w = g.arena.w;
  if (g.phase === "play" && g.time >= m.at) {
    m.at = g.time + THINK[level] * (0.8 + g.random() * 0.4);
    const map = danger(g), { dist, back } = reach(g, here, p.speed, map);
    const foes = g.players.flatMap((q, k) => (q.alive && k !== i ? [g.cellOf(q)] : []));
    const safest = (d: Int16Array, dm: Float64Array) => { let best = -1; for (let c = 0; c < d.length; c++) if (d[c] >= 0 && dm[c] === NEVER && (best < 0 || d[c] < d[best])) best = c; return best; };
    if (map[here] < NEVER) {
      const to = safest(dist, map);
      m.path = to >= 0 ? pathTo(back, here, to) : [];
    } else {
      const armed = g.bombs.filter((b) => b.owner === i && b.kind === 0).length < p.bombs;
      const value = (c: number, kind: BombKind): number => {
        let v = 0;
        for (const q of g.blast({ kind, range: p.range }, c)) { if (foes.includes(q)) v += level === 1 ? 3 : 7; if (g.arena.grid[q] === "x" && kind !== 2) v += 2; if (g.arena.grid[q] === "c") v += 0.5; }
        return v;
      };
      const remote = g.bombs.find((b) => b.owner === i && b.kind === 5);
      if (remote) { const hit = g.blast(remote, g.cellOf(remote)); if (hit.some((c) => foes.includes(c)) && !hit.includes(here)) p.wantSpecial = true; }
      let best = here, top = 0.4, bomb = false, special = false;
      for (let c = 0; c < dist.length; c++) {
        if (dist[c] < 0 || dist[c] > 14 || map[c] < NEVER) continue;
        const cost = dist[c] * 0.45, noise = level === 1 ? g.random() * 2 : g.random() * 0.3;
        if (g.items.has(c) && 6 - cost + noise > top) { best = c; top = 6 - cost + noise; bomb = special = false; }
        for (const kind of p.ammo && !remote ? [0, p.special] as BombKind[] : [0] as BombKind[]) {
          if (kind === 0 && !armed) continue;
          const v = value(c, kind);
          if (v > 0 && v - cost + noise > top) { best = c; top = v - cost + noise; bomb = kind === 0; special = kind !== 0; }
        }
      }
      if (best === here && !bomb && !special && foes.length) { // Nichts zu tun: Richtung Gegner schlendern
        const near = foes.map((f) => ({ f, d: Math.abs((f % w) - (here % w)) + Math.abs(Math.floor(f / w) - Math.floor(here / w)) })).sort((a, b) => a.d - b.d)[0].f;
        let gap = NEVER;
        for (let c = 0; c < dist.length; c++) if (dist[c] > 0 && map[c] === NEVER) { const d = Math.abs((c % w) - (near % w)) + Math.abs(Math.floor(c / w) - Math.floor(near / w)) + dist[c] * 0.1; if (d < gap && d > 2) { gap = d; best = c; } }
      }
      m.path = pathTo(back, here, best);
      m.bomb = bomb; m.special = special;
    }
    if (!m.path.length && (m.bomb || m.special) && map[here] === NEVER) {
      // Nur legen, wenn der Rückweg klappt
      const kind = m.special ? p.special : 0, after = danger(g, { cell: here, kind, range: p.range, fuse: kind === 5 ? 3 : kind === 3 ? 1 : BOMBS[kind].fuse });
      const flee = reach(g, here, p.speed, after), to = safest(flee.dist, after);
      const ways = after.reduce((n, t, c) => n + (t === NEVER && flee.dist[c] >= 0 ? 1 : 0), 0);
      if (to >= 0 && ways >= level && !(level === 1 && g.random() < 0.3)) {
        if (m.special) p.wantSpecial = true; else p.wantBomb = true;
        m.path = pathTo(flee.back, here, to);
      }
      m.bomb = m.special = false;
    }
  }
  while (m.path.length && m.path[0] === here && Math.hypot(p.x - (here % w), p.y - Math.floor(here / w)) < 0.2) m.path.shift();
  const next = m.path[0];
  p.dx = p.dy = 0;
  if (next === undefined) { // in der Feldmitte warten
    const ox = (here % w) - p.x, oy = Math.floor(here / w) - p.y;
    if (Math.abs(ox) > 0.1) p.dx = Math.sign(ox); else if (Math.abs(oy) > 0.1) p.dy = Math.sign(oy);
  } else if (next === here) { const ox = (next % w) - p.x, oy = Math.floor(next / w) - p.y; if (Math.abs(ox) > Math.abs(oy)) p.dx = Math.sign(ox); else p.dy = Math.sign(oy); }
  else { p.dx = Math.sign((next % w) - (here % w)); p.dy = p.dx ? 0 : Math.sign(Math.floor(next / w) - Math.floor(here / w)); }
}
