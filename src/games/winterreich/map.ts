// src/games/winterreich/map.ts — faire, zufällige Karten: jeder Startplatz bekommt dieselben Rohstoffe.
import { DEFAULT_LAND, LANDS, type NodeType } from "./defs";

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

function attempt(players: number, seed: number, land: number): GameMap | null {
  const step = players <= 2 ? 0 : players <= 4 ? 1 : 2;
  const size = (LANDS[land] ?? LANDS[DEFAULT_LAND]).size[step], grown = size / LANDS[0].size[step];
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
    const r = (players <= 2 ? 6 : 4) * grown;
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

  // Größere Karten bekommen Fundorte im freien Land, für jeden Spieler an entsprechender Stelle
  const finds = Math.round((grown - 1) * 8), glades: { x: number; y: number }[][] = [];
  for (let f = 0; f < finds; f++) {
    for (let tries = 0; tries < 12; tries++) {
      const fr = size * (0.17 + rand() * 0.27), fa = (rand() - 0.5) * ((Math.PI * 2) / players), turn = rand() * 6;
      const spots = angles.map((a) => ({ x: c + Math.cos(a + fa) * fr, y: c + Math.sin(a + fa) * fr }));
      if (spots.some((p) => starts.some((s) => Math.hypot(s.x - p.x, s.y - p.y) < 18) || nodes.some((n) => n.t !== "tree" && Math.hypot(n.x - p.x, n.y - p.y) < 8) || terrain[at(Math.floor(p.x), Math.floor(p.y))])) continue;
      for (const p of spots) for (let k = 0; k < (f % 3 === 1 ? 6 : 4); k++) put(f % 3 === 1 ? "bush" : "mine", p.x + Math.cos(turn + k * 2.4) * Math.sqrt(k) * 0.8, p.y + Math.sin(turn + k * 2.4) * Math.sqrt(k) * 0.8);
      glades.push(spots);
      break;
    }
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
    if (glades.some((set) => set.some((p) => Math.hypot(x - p.x, y - p.y) < 4.5))) continue; // Funde liegen auf Lichtungen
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
  // Eingeschlossene Funde entfallen, und zwar für alle Spieler zugleich
  const open = (p: { x: number; y: number }) => { for (let d = -4; d <= 4; d++) for (let e = -4; e <= 4; e++) { const x = Math.floor(p.x) + d, y = Math.floor(p.y) + e; if (inside(x, y) && seen[at(x, y)]) return true; } return false; };
  const shut = glades.filter((set) => !set.every(open)).flat();
  const kept = shut.length ? nodes.filter((n) => n.t === "tree" || !shut.some((p) => Math.hypot(n.x + 0.5 - p.x, n.y + 0.5 - p.y) < 3.5)) : nodes;
  return { size, seed, terrain, nodes: kept, starts };
}

export function generateMap(players: number, seed: number, land: number = DEFAULT_LAND): GameMap {
  for (let i = 0; i < 50; i++) {
    const map = attempt(Math.max(2, players), (seed + i * 7919) >>> 0, land);
    if (map) return map;
  }
  throw new Error("Keine spielbare Karte gefunden");
}
