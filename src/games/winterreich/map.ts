// src/games/winterreich/map.ts — faire, zufällige Karten: jeder Startplatz bekommt dieselben Rohstoffe.
import type { NodeType } from "./defs";

export type MapNode = { t: NodeType; x: number; y: number };
export type GameMap = {
  size: number;
  seed: number;
  /** 0 = Schnee, 1 = Eissee (unpassierbar) */
  terrain: Uint8Array;
  nodes: MapNode[];
  starts: { x: number; y: number }[];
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

/** Weiches Rauschen 0..1, auf Server und Client identisch */
export function noise(x: number, y: number, seed: number): number {
  const h = (ix: number, iy: number) => {
    let n = Math.imul(ix, 374761393) + Math.imul(iy, 668265263) + Math.imul(seed | 0, 1274126177);
    n = Math.imul(n ^ (n >>> 13), 1274126177);
    return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
  };
  const x0 = Math.floor(x), y0 = Math.floor(y);
  const fx = x - x0, fy = y - y0;
  const sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
  const a = h(x0, y0) + (h(x0 + 1, y0) - h(x0, y0)) * sx;
  const b = h(x0, y0 + 1) + (h(x0 + 1, y0 + 1) - h(x0, y0 + 1)) * sx;
  return a + (b - a) * sy;
}

function attempt(players: number, seed: number): GameMap | null {
  const size = players <= 2 ? 64 : players <= 4 ? 80 : 96;
  const rand = rng(seed);
  const terrain = new Uint8Array(size * size);
  const taken = new Uint8Array(size * size);
  const nodes: MapNode[] = [];
  const c = size / 2;
  const at = (x: number, y: number) => y * size + x;
  const inside = (x: number, y: number) => x >= 1 && y >= 1 && x < size - 1 && y < size - 1;
  const put = (t: NodeType, fx: number, fy: number) => {
    const x = Math.floor(fx), y = Math.floor(fy);
    if (!inside(x, y) || taken[at(x, y)] || terrain[at(x, y)]) return false;
    taken[at(x, y)] = 1;
    nodes.push({ t, x, y });
    return true;
  };

  const ringR = size * 0.36;
  const spin = rand() * Math.PI * 2;
  const starts: { x: number; y: number }[] = [];
  const angles: number[] = [];
  for (let i = 0; i < players; i++) {
    const a = spin + (i / players) * Math.PI * 2;
    angles.push(a);
    starts.push({ x: Math.round(c + Math.cos(a) * ringR), y: Math.round(c + Math.sin(a) * ringR) });
  }

  // Zugefrorene Seen zwischen den Startplätzen
  const lakeDist = size * (0.2 + rand() * 0.06);
  for (let i = 0; i < players; i++) {
    const a = spin + ((i + 0.5) / players) * Math.PI * 2;
    const lx = c + Math.cos(a) * lakeDist, ly = c + Math.sin(a) * lakeDist;
    const r = players <= 2 ? 6 : 4;
    for (let y = 1; y < size - 1; y++) for (let x = 1; x < size - 1; x++) {
      const d = Math.hypot(x - lx, y - ly) + (noise(x / 3, y / 3, seed + 5) - 0.5) * 3.5;
      if (d < r) terrain[at(x, y)] = 1;
    }
  }

  // Startrohstoffe: für alle gleich, nur mitgedreht. Offsets relativ zur Kartenmitte.
  const flip = rand() < 0.5 ? 1 : -1;
  const j = Array.from({ length: 80 }, () => rand());
  for (let i = 0; i < players; i++) {
    const s = starts[i];
    const local = (r: number, da: number): [number, number] => {
      const a = angles[i] + Math.PI + da * flip;
      return [s.x + Math.cos(a) * r, s.y + Math.sin(a) * r];
    };
    const cluster = (t: NodeType, r: number, da: number, n: number, spread: number, jo: number) => {
      const [cx, cy] = local(r, da);
      let placed = 0;
      for (let k = 0; placed < n && k < n * 6; k++) {
        const rr = Math.sqrt(k) * spread, aa = k * 2.4 + j[jo] * 6;
        if (put(t, cx + Math.cos(aa) * rr, cy + Math.sin(aa) * rr)) placed++;
      }
    };
    cluster("bush", 7, 1.0, 6, 0.75, 0);
    cluster("mine", 8, -0.9, 3, 0.75, 1);
    cluster("mine", 15, 0.25, 4, 0.75, 2);
    cluster("bush", 14, -0.6, 5, 0.75, 3);
    cluster("tree", 9.5, 2.2, 26, 0.6, 4);
    cluster("tree", 10.5, -2.3, 26, 0.6, 5);
    cluster("tree", 14, 1.4, 22, 0.62, 6);
  }

  // Umkämpfte Mitte mit viel Gold
  const mid = players <= 2 ? 6 : 10;
  for (let k = 0; k < mid; k++) {
    const a = (k / mid) * Math.PI * 2 + spin;
    put("mine", c + Math.cos(a) * 4.5, c + Math.sin(a) * 4.5);
  }

  // Wälder
  for (let y = 1; y < size - 1; y++) for (let x = 1; x < size - 1; x++) {
    if (Math.hypot(x - c, y - c) < 8) continue;
    if (starts.some((s) => Math.hypot(x - s.x, y - s.y) < 12.5)) continue;
    const n = noise(x / 6.5, y / 6.5, seed) * 0.7 + noise(x / 2.5, y / 2.5, seed + 9) * 0.3;
    const edge = Math.min(x, y, size - 1 - x, size - 1 - y) < 3 ? 0.14 : 0;
    if (n + edge > 0.63 && rand() < 0.86) put("tree", x, y);
    else if (rand() < 0.006) put("tree", x, y);
  }

  // Jeder Startplatz muss die Mitte erreichen
  const seen = new Uint8Array(size * size);
  const queue = [at(Math.floor(c), Math.floor(c))];
  seen[queue[0]] = 1;
  while (queue.length) {
    const p = queue.pop()!;
    const px = p % size, py = (p / size) | 0;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nx = px + dx, ny = py + dy;
      if (!inside(nx, ny)) continue;
      const q = at(nx, ny);
      if (seen[q] || taken[q] || terrain[q]) continue;
      seen[q] = 1;
      queue.push(q);
    }
  }
  if (starts.some((s) => !seen[at(s.x, s.y)])) return null;
  return { size, seed, terrain, nodes, starts };
}

export function generateMap(players: number, seed: number): GameMap {
  for (let i = 0; i < 50; i++) {
    const map = attempt(Math.max(2, players), (seed + i * 7919) >>> 0);
    if (map) return map;
  }
  throw new Error("Keine spielbare Karte gefunden");
}
