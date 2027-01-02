// src/games/nashornalarm/map.ts — Karte aus Zufall: in der Mitte die Suhle der Nashörner, darum Nischen mit Gold, dazwischen Wald, Fels und Wasser.
import { carve, type Land, noise, rng, seal, type Spot, T } from "../../kit/burg/land";

export type Style = { id: string; name: string; /** Fels, Wald, Wasser: höher = mehr */ rock: number; wood: number; water: number };
export const STYLES: Style[] = [
  { id: "savanne", name: "Savanne", rock: 0.1, wood: 0.24, water: 0.03 },
  { id: "schlucht", name: "Schlucht", rock: 0.26, wood: 0.15, water: 0 },
  { id: "oase", name: "Oase", rock: 0.07, wood: 0.3, water: 0.15 },
];
/** Halbmesser der Suhle */
export const PIT = 4.5;
export const sizeFor = (people: number, size = "gross") => Math.round(((people <= 4 ? 84 : people <= 6 ? 94 : 104) * (size === "riesig" ? 1.35 : 1)) / 2) * 2;

export function buildLand(style: string, people: number, seed: number, size = "gross"): Land {
  const st = STYLES.find((s) => s.id === style) ?? STYLES[0], r = rng(seed), N = sizeFor(people, size), mid = N / 2;
  const tiles = new Uint8Array(N * N), zone = new Uint8Array(N * N), at = (x: number, y: number) => y * N + x, inside = (x: number, y: number) => x > 0 && y > 0 && x < N - 1 && y < N - 1;
  const far = (x: number, y: number) => Math.hypot(x + 0.5 - mid, y + 0.5 - mid);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const c = at(x, y), d = far(x, y), a = noise(x / 7, y / 7, seed), b = noise(x / 5 + 40, y / 5, seed + 1), w = noise(x / 9, y / 9 + 40, seed + 2);
    zone[c] = noise(x / 12, y / 12, seed + 3) > 0.55 ? 1 : 0;
    if (!inside(x, y) || Math.min(x, y, N - 1 - x, N - 1 - y) < 2 + noise(x / 4, y / 4, seed + 5) * 2) { tiles[c] = T.Rock; continue; }
    if (d < PIT + 6) { tiles[c] = d < PIT ? T.Mud : T.Open; continue; }
    if (a > 1 - st.rock - 0.16) tiles[c] = T.Rock;
    else if (w > 1 - st.water - 0.12) tiles[c] = T.Water;
    else if (b > 1 - st.wood - 0.14 && r() < 0.86) tiles[c] = T.Tree;
  }
  // Nischen: erst die Plätze, dann Wände darum
  const want = people + (size === "riesig" ? 8 : 5), spots: Spot[] = [], veins: [number, number][] = [];
  for (let gap = N * 0.26; spots.length < want && gap > 7; gap -= 0.5) for (let n = 0; n < 60 && spots.length < want; n++) {
    const x = Math.floor(7 + r() * (N - 14)), y = Math.floor(7 + r() * (N - 14));
    if (far(x, y) < PIT + 11 || spots.some((s) => Math.hypot(s.x - x, s.y - y) < Math.max(gap, 12))) continue;
    spots.push({ x, y, r: 3.4 + r() * 1.5, kind: spots.length % 3, gates: [], inner: [] });
  }
  for (const s of spots) {
    // Eingang grob zur Mitte, aber nie schnurgerade
    const way = Math.atan2(mid - s.y, mid - s.x) + (r() - 0.5) * 2.2, wide = (0.95 + r() * 0.75) / s.r, second = s.kind === 1 ? way + Math.PI * (0.7 + r() * 0.5) : null;
    for (let y = Math.floor(s.y - s.r - 4); y <= s.y + s.r + 4; y++) for (let x = Math.floor(s.x - s.r - 4); x <= s.x + s.r + 4; x++) {
      if (!inside(x, y)) continue;
      const c = at(x, y), dx = x - s.x, dy = y - s.y, d = Math.hypot(dx, dy), a = Math.atan2(dy, dx), R = s.r + (noise(Math.cos(a) * 2 + 9, Math.sin(a) * 2 + 9, seed + s.x) - 0.5) * 1.3;
      const off = (t: number | null, w: number) => t !== null && Math.abs(Math.atan2(Math.sin(a - t), Math.cos(a - t))) < w * (s.r / Math.max(d, 1));
      const door = off(way, wide) || off(second, wide * 0.72);
      if (d < R) { tiles[c] = T.Open; zone[c] = 2; s.inner.push(c); }
      else if (d < R + 1.7) { if (door) { tiles[c] = T.Open; if (d < R + 1) s.gates.push(c); } else tiles[c] = s.kind === 2 && Math.sin(a * 3 + s.x) > 0.1 ? T.Tree : T.Rock; }
      else if (door && d < R + 4) tiles[c] = T.Open;
      else if (d < R + 3.6 && tiles[c] === T.Open && r() < 0.5) tiles[c] = T.Tree;
    }
    // Ader an die Rückwand, weg vom Eingang
    const back = s.inner.filter((c) => { const x = c % N, y = Math.floor(c / N); return [c + 1, c + N, c + N + 1].every((q) => s.inner.includes(q)) && (x - s.x) * Math.cos(way) + (y - s.y) * Math.sin(way) < 0.5; })
      .sort((p, q) => ((p % N) - s.x) * Math.cos(way) + (Math.floor(p / N) - s.y) * Math.sin(way) - ((q % N) - s.x) * Math.cos(way) - (Math.floor(q / N) - s.y) * Math.sin(way));
    const v = back[Math.min(back.length - 1, 1)] ?? at(s.x, s.y), vx = v % N, vy = Math.floor(v / N);
    veins.push([vx, vy]);
    for (const c of [v, v + 1, v + N, v + N + 1]) tiles[c] = T.Vein;
    s.inner = s.inner.filter((c) => tiles[c] === T.Open);
  }
  // Freie Adern draußen: reich, aber ungeschützt
  for (let n = 0, tries = 0; n < (size === "riesig" ? 9 : 6) && tries < 600; tries++) {
    const x = Math.floor(6 + r() * (N - 12)), y = Math.floor(6 + r() * (N - 12)), list = [at(x, y), at(x + 1, y), at(x, y + 1), at(x + 1, y + 1)];
    if (far(x, y) < PIT + 7 || list.some((c) => tiles[c] !== T.Open || zone[c] === 2) || veins.some(([a, b]) => Math.hypot(a - x, b - y) < 9)) continue;
    veins.push([x, y]); n++;
    for (const c of list) tiles[c] = T.Vein;
  }
  carve(tiles, N, at(Math.floor(mid), Math.floor(mid)), spots.map((s) => s.inner[0] ?? at(s.x, s.y)));
  for (const s of spots) seal(tiles, N, at(Math.floor(mid), Math.floor(mid)), s);
  const starts: [number, number][] = Array.from({ length: Math.max(8, people) }, (_, i) => { const a = (i / Math.max(8, people)) * Math.PI * 2; return [mid + Math.cos(a) * (PIT + 3.4), mid + Math.sin(a) * (PIT + 3.4)]; });
  return { w: N, h: N, tiles, zone, veins, sockets: [], spots, starts, doors: [[mid, mid]] };
}
