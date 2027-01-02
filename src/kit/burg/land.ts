// src/kit/burg/land.ts — GEMEINSAM (Nashornalarm, Alte Mauern). Karte aus Kacheln: Untergrund, Hindernisse, Plätze, und die Wegsuche darauf. Ohne Browser lauffähig.

/** Was auf einer Kachel liegt. Ab WATER kommt man zu Fuß nicht durch */
export const enum T { Open = 0, Mud = 1, Hill = 2, Road = 3, Water = 4, Rock = 5, Tree = 6, Vein = 7, Wall = 8, Rubble = 9, Prop = 10 }
export const solid = (t: number) => t >= T.Water;
/** Lohnender Bauplatz: Mitte, Halbmesser, Kacheln der Zugänge, Kacheln innen. kind bestimmt das Spiel */
export type Spot = { x: number; y: number; r: number; kind: number; gates: number[]; inner: number[] };
export type Land = {
  w: number; h: number;
  tiles: Uint8Array;
  /** Landschaft je Kachel, für Farben und Gegner */
  zone: Uint8Array;
  /** Linke obere Ecken der Goldadern, je 2 x 2 Kacheln */
  veins: [number, number][];
  /** Linke obere Ecken fester Bauplätze für Gebäude mit socket, je 2 x 2 */
  sockets: [number, number][];
  spots: Spot[];
  starts: [number, number][];
  /** Woher die Gegner kommen */
  doors: [number, number][];
  /** Nur fürs Bild, freiwillig. Auf freien Kacheln die Art des Bodenbelags, auf Mauern und Säulen ihre Bauart. Bedeutung legt das Spiel fest */
  deco?: Uint8Array;
  /** Große Einzelstücke: Mitte, Art, Vierteldrehungen. Die Kacheln darunter sind T.Prop */
  relics?: [number, number, number, number][];
};

export function rng(seed: number): () => number {
  let s = seed >>> 0;
  return () => { s = (s + 0x6d2b79f5) >>> 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
/** Weiches Rauschen von 0 bis 1 */
export function noise(x: number, y: number, seed = 0): number {
  const h = (a: number, b: number) => { let n = Math.imul(a, 374761393) + Math.imul(b, 668265263) + Math.imul(seed, 982451653); n = Math.imul(n ^ (n >>> 13), 1274126177); return ((n ^ (n >>> 16)) >>> 0) / 4294967296; };
  const i = Math.floor(x), j = Math.floor(y), s = (v: number) => v * v * (3 - 2 * v), u = s(x - i), v = s(y - j);
  return (h(i, j) * (1 - u) + h(i + 1, j) * u) * (1 - v) + (h(i, j + 1) * (1 - u) + h(i + 1, j + 1) * u) * v;
}
export const DIRS: readonly [number, number][] = [[1, 0], [0, 1], [-1, 0], [0, -1], [1, 1], [-1, 1], [-1, -1], [1, -1]];

/** Für den Browser: Karte als Text, ein Zeichen je Kachel */
export const pack = (a: Uint8Array) => Array.from(a, (v) => String.fromCharCode(48 + v)).join("");
export const unpack = (s: string) => Uint8Array.from(s, (c) => c.charCodeAt(0) - 48);

export const FAR = 1e9;
/** Ab diesem Aufschlag gilt eine Kachel als verstellt: Sie lässt sich nur mit Gewalt öffnen, und an ihren Ecken geht es nicht schräg vorbei */
export const SHUT = 40;
const RING = 2048, ring: number[][] = Array.from({ length: RING }, () => []);
/** Entfernung jeder Kachel zu den Zielen in Zehntel-Kacheln. cost: Aufschlag zum Betreten (höchstens 1800), unter 0 = unpassierbar */
export function spread(w: number, h: number, goals: readonly number[], cost: Int16Array, out: Int32Array = new Int32Array(w * h)): Int32Array {
  out.fill(FAR);
  let waiting = 0;
  for (const g of goals) if (out[g]) { out[g] = 0; ring[0].push(g); waiting++; }
  for (let d = 0; waiting; d++) {
    const list = ring[d % RING];
    for (let k = 0; k < list.length; k++) {
      waiting--;
      const c = list[k];
      if (out[c] !== d) continue;
      const x = c % w, y = (c - x) / w, own = d + Math.max(0, cost[c]);
      for (let i = 0; i < 8; i++) {
        const nx = x + DIRS[i][0], ny = y + DIRS[i][1];
        if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
        const n = ny * w + nx, v = own + (i > 3 ? 14 : 10);
        if (v >= out[n] || cost[n] < 0) continue;
        if (i > 3) { const p = cost[y * w + nx], q = cost[ny * w + x]; if (p < 0 || p >= SHUT || q < 0 || q >= SHUT || cost[c] >= SHUT || cost[n] >= SHUT) continue; }
        out[n] = v; ring[v % RING].push(n); waiting++;
      }
    }
    list.length = 0;
  }
  return out;
}
/** Nächster Schritt zum Ziel, -1 = schon da oder kein Weg */
export function downhill(f: Int32Array, w: number, h: number, cell: number, cost: Int16Array): number {
  const x = cell % w, y = (cell - x) / w;
  let best = -1, low = Infinity;
  for (let i = 0; i < 8; i++) {
    const nx = x + DIRS[i][0], ny = y + DIRS[i][1];
    if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
    const n = ny * w + nx;
    if (cost[n] < 0 || f[n] >= FAR) continue;
    // Wer hier steht, zahlt den Aufschlag der nächsten Kachel
    const v = f[n] + cost[n] + (i > 3 ? 14 : 10);
    if (i > 3) { const p = cost[y * w + nx], q = cost[ny * w + x]; if (p < 0 || p >= SHUT || q < 0 || q >= SHUT || cost[n] >= SHUT) continue; }
    if (v < low && f[n] < f[cell]) { low = v; best = n; }
  }
  return best;
}

// ---------- Für die Kartenbauer ----------
/** Jedes Ziel muss von from aus erreichbar sein, und zwar breit genug für die Großen: sonst wird ein Weg gebahnt. road legt ihn auch im Freien als Straße an */
export function carve(tiles: Uint8Array, N: number, from: number, goals: number[], road = false): void {
  for (const g of goals) {
    // Billigster Weg, Hindernisse kosten viel
    const cost = new Float64Array(N * N).fill(Infinity), prev = new Int32Array(N * N).fill(-1), list = [from];
    cost[from] = 0;
    for (let head = 0; head < list.length; head++) {
      const c = list[head], x = c % N, y = Math.floor(c / N);
      for (let i = 0; i < 4; i++) {
        const nx = x + DIRS[i][0], ny = y + DIRS[i][1];
        if (nx < 2 || ny < 2 || nx >= N - 2 || ny >= N - 2) continue;
        const n = ny * N + nx, t = tiles[n];
        if (t === T.Vein || t === T.Wall || t === T.Prop) continue;
        const v = cost[c] + (t === T.Road ? 0.5 : t < T.Water ? 1 : 9);
        if (v < cost[n] - 1e-9) { cost[n] = v; prev[n] = c; list.push(n); }
      }
    }
    const soft = (q: number) => q % N > 1 && q % N < N - 2 && q > N * 2 && q < N * (N - 2) && (tiles[q] === T.Water || tiles[q] === T.Rock || tiles[q] === T.Tree);
    for (let c = prev[g]; c >= 0 && c !== from; c = prev[c]) {
      const was = tiles[c];
      if (was >= T.Water) for (const q of [c + 1, c + N]) if (soft(q)) tiles[q] = T.Open;
      if (was >= T.Water || (road && was !== T.Hill)) tiles[c] = road ? T.Road : T.Open;
    }
  }
}

/** Welche Kacheln muss man zumauern, damit niemand mehr hineinkommt? So wenige wie möglich */
export function seal(tiles: Uint8Array, N: number, from: number, s: Spot): void {
  const inner = new Set(s.inner), gates = new Set(s.gates.filter((c) => tiles[c] < T.Water));
  /** Weg von außen nach innen, null = dicht */
  const leak = (): number[] | null => {
    const prev = new Map<number, number>([[from, -1]]), list = [from];
    for (const c of list) {
      if (inner.has(c)) { const path: number[] = []; for (let q = c; q >= 0; q = prev.get(q)!) path.push(q); return path; }
      for (const d of [1, N, -1, -N]) { const n = c + d; if (!prev.has(n) && tiles[n] < T.Water && !gates.has(n)) { prev.set(n, c); list.push(n); } }
    }
    return null;
  };
  for (let path = leak(), n = 0; path && n < 40; path = leak(), n++) gates.add(path.find((c) => !inner.has(c)) ?? path[0]);
  for (const c of [...gates]) { gates.delete(c); if (leak()) gates.add(c); }
  s.gates = [...gates];
}
