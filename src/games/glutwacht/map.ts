// src/games/glutwacht/map.ts — zufällige Wildnis nach dem Kartenbau von Winterreich: verschneite Wälder, zugefrorene Seen,
// Lichtungen mit Funden. Statt Startplätzen für Gegner gibt es ein Lager in der Mitte und Leuchtfeuer ringsum.
import { NODE, type SiteKind } from "./defs";

export type MapNode = { t: number; x: number; y: number };
export type MapSite = { kind: SiteKind; x: number; y: number };
export type GameMap = {
  size: number;
  seed: number;
  /** 0 = Schnee, 1 = Eis (glatt, aber begehbar) */
  terrain: Uint8Array;
  nodes: MapNode[];
  /** sites[0] ist das Lager. x und y sind die Mitte */
  sites: MapSite[];
};

export function rng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Weiches Rauschen 0..1, auf Server und Fernseher identisch */
export function noise(x: number, y: number, seed: number): number {
  const h = (ix: number, iy: number) => {
    let n = Math.imul(ix, 374761393) + Math.imul(iy, 668265263) + Math.imul(seed | 0, 1274126177);
    n = Math.imul(n ^ (n >>> 13), 1274126177);
    return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
  };
  const x0 = Math.floor(x), y0 = Math.floor(y), fx = x - x0, fy = y - y0;
  const sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
  const a = h(x0, y0) + (h(x0 + 1, y0) - h(x0, y0)) * sx, b = h(x0, y0 + 1) + (h(x0 + 1, y0 + 1) - h(x0, y0 + 1)) * sx;
  return a + (b - a) * sy;
}

/** Kacheln, die ein Ort belegt. Lager und Kisten versperren nur ihre eigene Kachel */
export function footprint(s: MapSite): [number, number][] {
  const x = Math.floor(s.x), y = Math.floor(s.y);
  return s.kind === "hut" ? [[x - 1, y - 1], [x, y - 1], [x - 1, y], [x, y]] : s.kind === "camp" ? [] : [[x, y]];
}

function attempt(size: number, beacons: number, seed: number): GameMap | null {
  const rand = rng(seed), terrain = new Uint8Array(size * size), taken = new Uint8Array(size * size), nodes: MapNode[] = [], c = size / 2;
  const at = (x: number, y: number) => y * size + x;
  const inside = (x: number, y: number) => x >= 1 && y >= 1 && x < size - 1 && y < size - 1;
  const put = (t: number, fx: number, fy: number) => {
    const x = Math.floor(fx), y = Math.floor(fy);
    if (!inside(x, y) || taken[at(x, y)] || terrain[at(x, y)]) return;
    taken[at(x, y)] = 1;
    nodes.push({ t, x, y });
  };

  const sites: MapSite[] = [{ kind: "camp", x: c, y: c }], spin = rand() * Math.PI * 2;
  for (let i = 0; i < beacons; i++) {
    const a = spin + ((i + (rand() - 0.5) * 0.35) / beacons) * Math.PI * 2, r = size * (0.33 + rand() * 0.08);
    sites.push({ kind: "beacon", x: Math.floor(c + Math.cos(a) * r) + 0.5, y: Math.floor(c + Math.sin(a) * r) + 0.5 });
  }
  const place = (kind: SiteKind, n: number, gap: number) => {
    for (let k = 0, tries = 0; k < n && tries < 400; tries++) {
      const x = Math.floor(5 + rand() * (size - 10)), y = Math.floor(5 + rand() * (size - 10));
      if (sites.some((s) => Math.hypot(s.x - x, s.y - y) < gap)) continue;
      sites.push(kind === "hut" ? { kind, x, y } : { kind, x: x + 0.5, y: y + 0.5 });
      k++;
    }
  };
  place("hut", Math.round(size / 26), 13);
  place("chest", Math.round(size / 9), 8);

  // Zugefrorene Seen
  const lakes: { x: number; y: number }[] = [];
  for (let i = 0; i < beacons + 1; i++) {
    const a = spin + ((i + 0.5) / beacons) * Math.PI * 2 + rand() * 0.3, d = size * (0.17 + rand() * 0.22), lx = c + Math.cos(a) * d, ly = c + Math.sin(a) * d, r = 4 + rand() * 3;
    lakes.push({ x: lx, y: ly });
    for (let y = 1; y < size - 1; y++) for (let x = 1; x < size - 1; x++) {
      if (Math.hypot(x - lx, y - ly) + (noise(x / 3, y / 3, seed + 5) - 0.5) * 3.5 < r && !sites.some((s) => Math.hypot(s.x - x - 0.5, s.y - y - 0.5) < 4)) terrain[at(x, y)] = 1;
    }
  }

  for (const s of sites) for (const [x, y] of footprint(s)) taken[at(x, y)] = 1;
  const cluster = (t: number, x: number, y: number, n: number) => { const turn = rand() * 6; for (let k = 0; k < n; k++) put(t, x + Math.cos(turn + k * 2.4) * Math.sqrt(k) * 0.8, y + Math.sin(turn + k * 2.4) * Math.sqrt(k) * 0.8); };
  const near = (r: number, a: number): [number, number] => [c + Math.cos(a) * r, c + Math.sin(a) * r];
  cluster(NODE.bush, ...near(6, spin + 1), 4);
  cluster(NODE.mine, ...near(7, spin + 3), 2);
  cluster(NODE.tree, ...near(8, spin + 5), 14);
  cluster(NODE.clay, ...near(8, spin + 4), 2);
  // Fundorte im freien Land
  const glades: { x: number; y: number }[] = [];
  for (let f = 0; f < size / 5; f++) {
    const x = 4 + rand() * (size - 8), y = 4 + rand() * (size - 8);
    if (Math.hypot(x - c, y - c) < 10 || [...glades, ...sites].some((g) => Math.hypot(g.x - x, g.y - y) < 6)) continue;
    glades.push({ x, y });
    cluster(f % 2 ? NODE.bush : NODE.mine, x, y, 3 + (f % 3));
  }
  // Lehm liegt an den Ufern der Seen
  for (const l of lakes) {
    const turn = rand() * 6.283;
    for (let k = 0, left = 2; k < 12 && left; k++) {
      const a = turn + k * 2.4;
      for (let r = 2; r < 12; r += 0.5) {
        const x = Math.floor(l.x + Math.cos(a) * r), y = Math.floor(l.y + Math.sin(a) * r);
        if (!inside(x, y)) break;
        if (terrain[at(x, y)]) continue;
        const before = nodes.length;
        if (!sites.some((s) => Math.hypot(s.x - x - 0.5, s.y - y - 0.5) < 4)) cluster(NODE.clay, x + 0.5, y + 0.5, 3);
        if (nodes.length > before) left--;
        break;
      }
    }
  }

  // Wälder
  for (let y = 1; y < size - 1; y++) for (let x = 1; x < size - 1; x++) {
    if (Math.hypot(x - c, y - c) < 7.5 || glades.some((p) => Math.hypot(x - p.x, y - p.y) < 3.5)) continue;
    if (sites.some((s) => Math.hypot(x + 0.5 - s.x, y + 0.5 - s.y) < (s.kind === "beacon" ? 5 : 2.6))) continue;
    const n = noise(x / 6.5, y / 6.5, seed) * 0.7 + noise(x / 2.5, y / 2.5, seed + 9) * 0.3;
    const edge = Math.min(x, y, size - 1 - x, size - 1 - y) < 3 ? 0.14 : 0;
    if (n + edge > 0.62 ? rand() < 0.82 : rand() < 0.02) put(NODE.tree, x, y);
  }

  // Jedes Leuchtfeuer muss ohne Axt erreichbar sein, sonst neuer Versuch
  const seen = new Uint8Array(size * size), queue = [at(Math.floor(c), Math.floor(c))];
  seen[queue[0]] = 1;
  while (queue.length) {
    const p = queue.pop()!, px = p % size, py = (p / size) | 0;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nx = px + dx, ny = py + dy, q = at(nx, ny);
      if (!inside(nx, ny) || seen[q] || taken[q]) continue;
      seen[q] = 1;
      queue.push(q);
    }
  }
  const open = (s: MapSite) => { for (let d = -2; d <= 2; d++) for (let e = -2; e <= 2; e++) if (seen[at(Math.floor(s.x) + d, Math.floor(s.y) + e)]) return true; return false; };
  return sites.every((s) => s.kind !== "beacon" || open(s)) ? { size, seed, terrain, nodes, sites: sites.filter((s) => s.kind === "camp" || open(s)) } : null;
}

export function generateMap(size: number, beacons: number, seed: number): GameMap {
  for (let i = 0; i < 50; i++) {
    const map = attempt(size, beacons, (seed + i * 7919) >>> 0);
    if (map) return map;
  }
  throw new Error("Keine spielbare Karte gefunden");
}
