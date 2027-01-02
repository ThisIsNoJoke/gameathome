// src/games/asphaltfieber/track.ts — Strecken und ihre Mathematik. Server, Handy und Fernseher rechnen mit denselben Werten.
//
// y zeigt nach oben. Richtung h heißt vorwärts = (sin h, cos h). Querversatz d ist in Fahrtrichtung rechts positiv,
// rechts = (-cos h, sin h). Krümmung k > 0 ist eine Linkskurve.

export type Theme = "morgen" | "nachmittag" | "kueste";
export type Corner = { from: number; to: number; apex: number; dir: 1 | -1; radius: number };
export type Track = {
  id: string; name: string; theme: Theme; text: string;
  n: number; step: number; length: number;
  /** Halbe Fahrbahnbreite; daneben liegen CURB Meter Randstein */
  half: number;
  x: number[]; y: number[]; z: number[]; h: number[]; k: number[]; bank: number[];
  /** Abstand der Leitplanke von der Mitte, links und rechts */
  left: number[]; right: number[];
  /** Ideallinie (Querversatz) und das Tempo darauf */
  line: number[]; speed: number[];
  corners: Corner[];
};
type Def = Pick<Track, "id" | "name" | "theme" | "text" | "half"> & { points: [x: number, z: number, y: number][] };

export const CURB = 1.1;
export const GRIP = 14.5, DOWN = 0.0013, BRAKE = 13.5;
const STEP = 4;
export const wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));
export const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

function smooth(v: number[], passes: number, r: number): number[] {
  const n = v.length;
  for (let p = 0; p < passes; p++) {
    let sum = 0;
    for (let j = -r; j <= r; j++) sum += v[(j + n) % n];
    const o = new Array<number>(n);
    for (let i = 0; i < n; i++) { o[i] = sum / (2 * r + 1); sum += v[(i + r + 1) % n] - v[(i - r + n) % n]; }
    v = o;
  }
  return v;
}

function build(def: Def): Track {
  const P = def.points, m = P.length, dense: number[][] = [];
  for (let i = 0; i < m; i++) for (let j = 0; j < 80; j++) {
    const t = j / 80, q = [-1, 0, 1, 2].map((o) => P[(i + o + m) % m]);
    dense.push([0, 1, 2].map((c) => { const [a, b, d, e] = q.map((p) => p[c]); return 0.5 * (2 * b + (d - a) * t + (2 * a - 5 * b + 4 * d - e) * t * t + (3 * b - a - 3 * d + e) * t * t * t); }));
  }
  const cum = [0];
  dense.forEach((p, i) => { const q = dense[(i + 1) % dense.length]; cum.push(cum[i] + Math.hypot(q[0] - p[0], q[1] - p[1])); });
  const raw = cum[dense.length], n = Math.round(raw / STEP);
  let x: number[] = [], z: number[] = [], y: number[] = [];
  for (let i = 0, j = 0; i < n; i++) {
    const at = (i / n) * raw;
    while (cum[j + 1] < at) j++;
    const t = (at - cum[j]) / (cum[j + 1] - cum[j]), p = dense[j], q = dense[(j + 1) % dense.length];
    x.push(lerp(p[0], q[0], t)); z.push(lerp(p[1], q[1], t)); y.push(lerp(p[2], q[2], t));
  }
  x = smooth(x, 3, 3); z = smooth(z, 3, 3); y = smooth(y, 3, 8);
  let length = 0;
  for (let i = 0; i < n; i++) length += Math.hypot(x[(i + 1) % n] - x[i], z[(i + 1) % n] - z[i]);
  const step = length / n;
  const h = x.map((_, i) => Math.atan2(x[(i + 1) % n] - x[(i - 1 + n) % n], z[(i + 1) % n] - z[(i - 1 + n) % n]));
  const k = smooth(h.map((_, i) => wrap(h[(i + 1) % n] - h[(i - 1 + n) % n]) / (2 * step)), 1, 2);
  // Kurven leicht überhöht: außen höher. Linkskurve (k > 0) → rechts (d > 0) höher
  const bank = smooth(k.map((v) => clamp(v * 4, -0.07, 0.07)), 2, 4);

  // Auslauf: in schnellen Außenbereichen mehr, nie über den Kurvenmittelpunkt oder in die Nachbarstrecke
  const side = (s: 1 | -1) => {
    const w = k.map((v, i) => {
      const inner = -s * v; // > 0: diese Seite ist innen
      let r = def.half + (inner > 0.002 ? 7 : v * s > 0.004 ? 17 : 8);
      if (inner > 1e-4) r = Math.min(r, 0.72 / inner);
      const nx = -Math.cos(h[i]) * s, nz = Math.sin(h[i]) * s;
      for (let j = 0; j < n; j += 2) {
        const gap = Math.min(Math.abs(i - j), n - Math.abs(i - j)) * step;
        if (gap < 90) continue;
        const dx = x[j] - x[i], dz = z[j] - z[i], dist = Math.hypot(dx, dz);
        if (dist < 90 && dx * nx + dz * nz > dist * 0.3) r = Math.min(r, dist / 2 - 2);
      }
      return Math.max(r, def.half + CURB + 0.8);
    });
    const low = w.map((_, i) => { let q = 99; for (let j = -5; j <= 5; j++) q = Math.min(q, w[(i + j + n) % n]); return q; });
    return smooth(low, 2, 4);
  };
  const right = side(1), left = side(-1);

  // Ideallinie: Punkte quer zur Strecke verschieben, bis die Linie möglichst gerade ist
  let line = new Array<number>(n).fill(0);
  const room = def.half - 1.25;
  for (const g of [16, 8, 4, 2, 1]) for (let it = 0; it < 260; it++) for (let i = 0; i < n; i++) {
    const a = (i - g + n) % n, b = (i + g) % n, c = Math.cos(h[i]), s = Math.sin(h[i]);
    const ax = x[a] - Math.cos(h[a]) * line[a], az = z[a] + Math.sin(h[a]) * line[a], bx = x[b] - Math.cos(h[b]) * line[b], bz = z[b] + Math.sin(h[b]) * line[b];
    line[i] = clamp(line[i] + 0.6 * (((ax + bx) / 2 - x[i]) * -c + ((az + bz) / 2 - z[i]) * s - line[i]), -room, room);
  }
  line = smooth(line, 2, 2);
  const lx = x.map((v, i) => v - Math.cos(h[i]) * line[i]), lz = z.map((v, i) => v + Math.sin(h[i]) * line[i]);
  const lh = lx.map((_, i) => Math.atan2(lx[(i + 1) % n] - lx[(i - 1 + n) % n], lz[(i + 1) % n] - lz[(i - 1 + n) % n]));
  const lk = smooth(lh.map((_, i) => Math.abs(wrap(lh[(i + 1) % n] - lh[(i - 1 + n) % n])) / Math.hypot(lx[(i + 1) % n] - lx[(i - 1 + n) % n], lz[(i + 1) % n] - lz[(i - 1 + n) % n])), 1, 2);
  const speed = lk.map((c) => Math.min(86, Math.sqrt((GRIP * 0.97) / Math.max(1e-4, c - DOWN * 0.97))));
  for (let i = 2 * n; i--; ) { const a = i % n, b = (i + 1) % n; speed[a] = Math.min(speed[a], Math.sqrt(speed[b] ** 2 + 2 * step * (BRAKE * 0.86 + 0.0011 * speed[b] ** 2))); }

  const corners: Corner[] = [];
  for (let i = 0; i < n; i++) if (Math.abs(k[i]) > 0.0075 && Math.abs(k[(i - 1 + n) % n]) <= 0.0075) {
    let j = i, best = i;
    while (Math.abs(k[j % n]) > 0.0075 && j < i + n) { if (Math.abs(k[j % n]) > Math.abs(k[best % n])) best = j; j++; }
    if ((j - i) * step > 14) corners.push({ from: i * step, to: (j % n) * step, apex: (best % n) * step, dir: k[best % n] > 0 ? 1 : -1, radius: 1 / Math.abs(k[best % n]) });
  }
  const { points: _, ...rest } = def;
  return { ...rest, n, step, length, x, y, z, h, k, bank, left, right, line, speed, corners };
}

const DEFS: Def[] = [
  { id: "nebeltal", name: "Nebeltal", theme: "morgen", text: "Schnelle Bögen durch den Wald im Morgenlicht", half: 6, points: [
    [0, -260, 0], [0, -120, 0], [0, 40, 1], [-6, 190, 3], [-60, 290, 6], [-170, 310, 10], [-250, 240, 14], [-262, 130, 16], [-330, 50, 17], [-440, 60, 15], [-520, 0, 12], [-515, -110, 9],
    [-430, -160, 8], [-330, -130, 9], [-245, -165, 9], [-225, -260, 6], [-265, -350, 4], [-240, -440, 2], [-140, -470, 1], [-40, -430, 0], [0, -345, 0]] },
  { id: "steinheide", name: "Steinheide", theme: "nachmittag", text: "Lange Gerade, harte Bremszonen, Kiefern", half: 6.5, points: [
    [0, -340, 0], [0, -170, 0], [0, 0, 0], [0, 170, 1], [-8, 330, 2], [-60, 400, 2], [-120, 355, 3], [-128, 270, 4], [-180, 205, 6], [-270, 215, 8], [-330, 290, 8], [-420, 300, 7], [-470, 220, 5],
    [-430, 120, 3], [-330, 70, 2], [-215, 60, 1], [-150, 0, 0], [-170, -90, 1], [-270, -120, 3], [-370, -150, 5], [-400, -250, 5], [-340, -330, 4], [-240, -320, 3], [-165, -375, 2], [-90, -450, 1], [-18, -430, 0]] },
  { id: "kap-brise", name: "Kap Brise", theme: "kueste", text: "Fließende Straße entlang der Küste", half: 6, points: [
    [0, -300, 0], [0, -150, 0], [0, 0, 1], [16, 140, 3], [80, 230, 6], [90, 340, 9], [20, 420, 12], [-90, 420, 14], [-150, 340, 14], [-140, 235, 12], [-200, 150, 10], [-310, 150, 9], [-390, 80, 8],
    [-380, -30, 7], [-290, -80, 6], [-190, -50, 5], [-105, -100, 4], [-110, -200, 4], [-200, -250, 4], [-300, -290, 3], [-310, -400, 2], [-220, -470, 1], [-100, -480, 0], [-20, -420, 0]] },
];
export const TRACKS: readonly Pick<Track, "id" | "name" | "theme" | "text">[] = DEFS;
const cache = new Map<string, Track>();
export function getTrack(id: string): Track {
  const def = DEFS.find((d) => d.id === id) ?? DEFS[0];
  let t = cache.get(def.id);
  if (!t) cache.set(def.id, (t = build(def)));
  return t;
}

/** Boxengebäude rechts der Startgeraden: Mitte längs, Abstand der Mitte von der Leitplanke, halbe Länge und Tiefe des Dachs.
 *  Es ist gerade, darf also nicht in die Zielkurve reichen. */
export const PIT = { s: 20, off: 14, long: 53, deep: 6.4 };

export const at = (v: number[], t: Track, s: number): number => { const f = (((s / t.step) % t.n) + t.n) % t.n, i = Math.floor(f) % t.n; return lerp(v[i], v[(i + 1) % t.n], f - Math.floor(f)); };
export const headingAt = (t: Track, s: number): number => { const f = (((s / t.step) % t.n) + t.n) % t.n, i = Math.floor(f) % t.n; return t.h[i] + wrap(t.h[(i + 1) % t.n] - t.h[i]) * (f - Math.floor(f)); };
export function place(t: Track, s: number, d: number): { x: number; z: number; y: number; h: number } {
  const h = headingAt(t, s);
  return { x: at(t.x, t, s) - Math.cos(h) * d, z: at(t.z, t, s) + Math.sin(h) * d, y: at(t.y, t, s) + d * at(t.bank, t, s), h };
}
/** Lage eines Punkts zur Strecke; sucht ab dem zuletzt bekannten Stützpunkt, hint < 0 durchsucht alles */
export function project(t: Track, x: number, z: number, hint: number, out: { i: number; s: number; d: number }): void {
  const n = t.n, far = (i: number) => (t.x[i] - x) ** 2 + (t.z[i] - z) ** 2;
  let i = hint;
  if (i < 0) { i = 0; for (let j = 1; j < n; j++) if (far(j) < far(i)) i = j; }
  else for (let g = 0; g < 12; g++) { const a = (i + 1) % n, b = (i - 1 + n) % n, f = far(i); if (far(a) < f) i = a; else if (far(b) < f) i = b; else break; }
  const c = Math.cos(t.h[i]), s = Math.sin(t.h[i]), dx = x - t.x[i], dz = z - t.z[i], d0 = -dx * c + dz * s;
  // In Kurven schrumpft oder wächst der Weg mit dem Querversatz
  const along = (dx * s + dz * c) / clamp(1 + t.k[i] * d0, 0.3, 2);
  out.i = i; out.s = i * t.step + clamp(along, -t.step, t.step); out.d = d0 + 0.5 * t.k[i] * along * along;
}
