// src/games/turbo-kartel/track.ts
// Strecken als geschlossene Splines. Server (Physik) und TV (Rendering) nutzen
// exakt dieselben Stützpunkte aus dieser Datei.
//
// Koordinaten: y zeigt nach oben, Blickrichtung h => Vorwärts (sin h, cos h),
// Querversatz d ist in Fahrtrichtung rechts positiv.

export type Range = [from: number, to: number]; // Meter entlang der Strecke

export type TrackPad = { kind: "boost" | "jump"; s: number; d: number; w: number };

export type Track = {
  id: string;
  name: string;
  theme: "daemmerung" | "neon" | "polar" | "wald" | "schlucht" | "riff" | "krater" | "hof";
  length: number;
  step: number; // tatsächlicher Abstand der Samples
  halfWidth: number; // Fahrbahn
  edge: number; // bis hierhin (Randstreifen) kann man fahren
  x: number[];
  y: number[];
  z: number[];
  h: number[]; // Tangentenrichtung
  k: number[]; // Krümmung (positiv = Linkskurve)
  bank: number[]; // Querneigung: Höhe = y + d * bank
  gaps: Range[]; // keine Fahrbahn
  open: Range[]; // keine Leitplanken
  pads: TrackPad[];
  sparks: { s: number; d: number }[];
};

type TrackDef = Pick<Track, "id" | "name" | "theme"> & {
  halfWidth: number;
  points: [x: number, y: number, z: number][];
  /** Angaben als Anteil der Streckenlänge (0..1) */
  jumps: { at: number; gap: number }[];
  open: Range[];
  boosts: { at: number; d: number }[];
  sparks: { at: number; d: number; n: number; dd?: number }[];
};

export const SHOULDER = 3;
const SAMPLE_STEP = 3;

export function wrapAngle(a: number): number {
  return Math.atan2(Math.sin(a), Math.cos(a));
}

function catmull(a: number, b: number, c: number, d: number, t: number): number {
  return 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
}

function smoothClosed(values: number[], passes: number, radius: number): number[] {
  const n = values.length;
  let cur = values;
  for (let p = 0; p < passes; p++) {
    cur = cur.map((_, i) => {
      let sum = 0;
      for (let j = -radius; j <= radius; j++) sum += cur[(i + j + n) % n];
      return sum / (radius * 2 + 1);
    });
  }
  return cur;
}

export function buildTrack(def: TrackDef): Track {
  const pts = def.points;
  const dense: [number, number, number][] = [];
  for (let i = 0; i < pts.length; i++) {
    const [a, b, c, d] = [-1, 0, 1, 2].map((o) => pts[(i + o + pts.length) % pts.length]);
    for (let j = 0; j < 60; j++) {
      const t = j / 60;
      dense.push([0, 1, 2].map((k) => catmull(a[k], b[k], c[k], d[k], t)) as [number, number, number]);
    }
  }
  // gleichmäßig nach (horizontaler) Bogenlänge abtasten
  const cum = [0];
  for (let i = 0; i < dense.length; i++) {
    const p = dense[i];
    const q = dense[(i + 1) % dense.length];
    cum.push(cum[i] + Math.hypot(q[0] - p[0], q[2] - p[2]));
  }
  const rawLength = cum[dense.length];
  const n = Math.round(rawLength / SAMPLE_STEP);
  let x: number[] = [];
  let y: number[] = [];
  let z: number[] = [];
  for (let i = 0, j = 0; i < n; i++) {
    const target = (i / n) * rawLength;
    while (cum[j + 1] < target) j++;
    const t = (target - cum[j]) / (cum[j + 1] - cum[j]);
    const p = dense[j];
    const q = dense[(j + 1) % dense.length];
    x.push(p[0] + (q[0] - p[0]) * t);
    y.push(p[1] + (q[1] - p[1]) * t);
    z.push(p[2] + (q[2] - p[2]) * t);
  }
  x = smoothClosed(x, 3, 3);
  y = smoothClosed(y, 3, 5);
  z = smoothClosed(z, 3, 3);

  let length = 0;
  for (let i = 0; i < n; i++) length += Math.hypot(x[(i + 1) % n] - x[i], z[(i + 1) % n] - z[i]);
  const step = length / n;
  const h = x.map((_, i) => {
    const a = (i - 1 + n) % n;
    const b = (i + 1) % n;
    return Math.atan2(x[b] - x[a], z[b] - z[a]);
  });
  const k = smoothClosed(h.map((_, i) => wrapAngle(h[(i + 1) % n] - h[(i - 1 + n) % n]) / (2 * step)), 1, 2);
  const bank = smoothClosed(k.map((v) => Math.max(-0.3, Math.min(0.3, v * 9))), 2, 4);

  const round = (v: number[], digits: number) => v.map((q) => Number(q.toFixed(digits)));
  const gaps = def.jumps.map(({ at, gap }): Range => [at * length, at * length + gap]);
  return {
    id: def.id,
    name: def.name,
    theme: def.theme,
    length,
    step,
    halfWidth: def.halfWidth,
    edge: def.halfWidth + SHOULDER,
    x: round(x, 3),
    y: round(y, 3),
    z: round(z, 3),
    h: round(h, 5),
    k: round(k, 5),
    bank: round(bank, 4),
    gaps,
    open: def.open.map(([a, b]): Range => [a * length, b * length]),
    pads: [
      ...def.jumps.map(({ at }): TrackPad => ({ kind: "jump", s: at * length - 5, d: 0, w: def.halfWidth + SHOULDER })),
      ...def.boosts.map(({ at, d }): TrackPad => ({ kind: "boost", s: at * length, d, w: 2.6 })),
    ],
    sparks: def.sparks.flatMap(({ at, d, n: count, dd = 0 }) =>
      Array.from({ length: count }, (_, i) => ({ s: (at * length + i * 6) % length, d: d + dd * i }))
    ),
  };
}

export function inRange(ranges: Range[], s: number): Range | undefined {
  return ranges.find(([a, b]) => s >= a && s <= b);
}

export type TrackPoint = { x: number; y: number; z: number; h: number; k: number; bank: number; slope: number };

/** Weltposition zu Strecken-Koordinaten (s, d) */
export function pointAt(t: Track, s: number, d = 0): TrackPoint {
  const n = t.x.length;
  const f = ((((s % t.length) + t.length) % t.length) / t.step) % n;
  const i = Math.floor(f);
  const j = (i + 1) % n;
  const u = f - i;
  const mix = (v: number[]) => v[i] + (v[j] - v[i]) * u;
  const h = t.h[i] + wrapAngle(t.h[j] - t.h[i]) * u;
  return {
    x: mix(t.x) - Math.cos(h) * d,
    y: mix(t.y) + mix(t.bank) * d,
    z: mix(t.z) + Math.sin(h) * d,
    h,
    k: mix(t.k),
    bank: mix(t.bank),
    slope: (t.y[j] - t.y[i]) / t.step,
  };
}

/** Lokale Projektion rund um das letzte Segment (Brücken/Kreuzungen bleiben eindeutig). */
export function project(t: Track, x: number, z: number, hint: number): { i: number; s: number; d: number } {
  const n = t.x.length;
  let best = { i: hint, s: 0, d: 0 };
  let bestDist = Infinity;
  for (let o = -4; o <= 4; o++) {
    const i = (hint + o + n) % n;
    const j = (i + 1) % n;
    const ex = t.x[j] - t.x[i];
    const ez = t.z[j] - t.z[i];
    const lenSq = ex * ex + ez * ez;
    const u = Math.max(0, Math.min(1, ((x - t.x[i]) * ex + (z - t.z[i]) * ez) / lenSq));
    const rx = x - (t.x[i] + ex * u);
    const rz = z - (t.z[i] + ez * u);
    const dist = rx * rx + rz * rz;
    if (dist < bestDist) {
      bestDist = dist;
      const side = (rx * -ez + rz * ex) / Math.sqrt(lenSq);
      best = { i, s: ((i + u) * t.step) % t.length, d: Math.sign(side) * Math.sqrt(dist) };
    }
  }
  return best;
}

export const TRACKS: Track[] = (
  [
    {
      id: "daemmerinseln",
      name: "Dämmerinseln",
      theme: "daemmerung",
      halfWidth: 9,
      points: [
        [0, 0, 0], [0, 0, 80], [2, 3, 160], [45, 8, 228], [118, 12, 232], [165, 13, 180],
        [165, 11, 105], [212, 8, 52], [285, 6, 45], [330, 5, -15], [308, 6, -92], [232, 11, -125],
        [158, 15, -112], [92, 11, -158], [28, 4, -172], [-4, 0, -120], [0, 0, -60],
      ],
      jumps: [{ at: 0.345, gap: 17 }, { at: 0.695, gap: 17 }],
      open: [[0.325, 0.38], [0.675, 0.73]],
      boosts: [{ at: 0.09, d: 4 }, { at: 0.47, d: -4 }, { at: 0.63, d: 3 }, { at: 0.93, d: 0 }],
      sparks: [
        { at: 0.05, d: -5, n: 5 }, { at: 0.13, d: 0, n: 5, dd: 1 }, { at: 0.24, d: 4, n: 5 },
        { at: 0.39, d: -4, n: 5, dd: 2 }, { at: 0.52, d: 5, n: 5 }, { at: 0.58, d: -5, n: 5 },
        { at: 0.79, d: 0, n: 5 }, { at: 0.87, d: -4, n: 5, dd: 2 },
      ],
    },
    {
      id: "neonhafen",
      name: "Neonhafen",
      theme: "neon",
      halfWidth: 9,
      points: [
        [0, 0, 0], [0, 0, 85], [32, 0, 160], [105, 3, 180], [165, 9, 138], [165, 14, 62],
        [105, 16, 18], [30, 16, 18], [-45, 16, 18], [-120, 13, 22], [-185, 9, -20], [-190, 5, -95],
        [-135, 2, -150], [-60, 0, -162], [-6, 0, -120], [0, 0, -60],
      ],
      jumps: [{ at: 0.52, gap: 18 }],
      open: [[0.49, 0.56]],
      boosts: [{ at: 0.05, d: -4 }, { at: 0.2, d: 4 }, { at: 0.43, d: 0 }, { at: 0.8, d: 4 }],
      sparks: [
        { at: 0.03, d: 5, n: 5 }, { at: 0.13, d: -4, n: 5, dd: 2 }, { at: 0.26, d: 0, n: 5 },
        { at: 0.36, d: 5, n: 5 }, { at: 0.47, d: -5, n: 5, dd: 1 }, { at: 0.65, d: 4, n: 5 },
        { at: 0.76, d: -5, n: 5 }, { at: 0.92, d: 0, n: 5 },
      ],
    },
    {
      id: "polarpass",
      name: "Polarlicht-Pass",
      theme: "polar",
      halfWidth: 8.5,
      points: [
        [0, 0, 0], [0, 4, 85], [-38, 12, 155], [-115, 22, 168], [-172, 29, 118], [-240, 31, 92],
        [-305, 27, 128], [-372, 19, 98], [-378, 11, 18], [-315, 8, -42], [-232, 12, -38],
        [-172, 11, -92], [-165, 5, -170], [-92, 1, -212], [-18, 0, -175], [0, 0, -90],
      ],
      jumps: [{ at: 0.245, gap: 17 }, { at: 0.49, gap: 16 }],
      open: [[0.22, 0.28], [0.465, 0.53]],
      boosts: [{ at: 0.06, d: 3 }, { at: 0.18, d: -3 }, { at: 0.42, d: 3 }, { at: 0.56, d: -4 }, { at: 0.9, d: 0 }],
      sparks: [
        { at: 0.03, d: -5, n: 5 }, { at: 0.12, d: 0, n: 5, dd: 1 }, { at: 0.2, d: -4, n: 5 },
        { at: 0.36, d: 4, n: 5, dd: -2 }, { at: 0.44, d: -5, n: 5 }, { at: 0.6, d: 4, n: 5 },
        { at: 0.73, d: 0, n: 5 }, { at: 0.84, d: -4, n: 5, dd: 2 },
      ],
    },
    {
      id: "herbstwald",
      name: "Herbstwald",
      theme: "wald",
      halfWidth: 8,
      points: [
        [0, 0, 0], [0, 1, 90], [-22, 5, 170], [-82, 12, 215], [-152, 18, 195], [-192, 22, 132],
        [-252, 26, 92], [-325, 25, 108], [-385, 19, 62], [-378, 13, -20], [-310, 9, -62], [-232, 9, -38],
        [-168, 7, -68], [-150, 4, -138], [-92, 1, -190], [-26, 0, -165], [0, 0, -90],
      ],
      // Sprung über eine Kuppe, ohne Lücke
      jumps: [{ at: 0.445, gap: 0 }],
      open: [],
      boosts: [{ at: 0.07, d: -3 }, { at: 0.27, d: 3 }, { at: 0.6, d: 0 }, { at: 0.91, d: 3 }],
      sparks: [
        { at: 0.03, d: 4, n: 5 }, { at: 0.12, d: -4, n: 5, dd: 2 }, { at: 0.21, d: 4, n: 5 },
        { at: 0.33, d: 0, n: 5 }, { at: 0.4, d: -4, n: 5 }, { at: 0.52, d: 4, n: 5, dd: -2 },
        { at: 0.67, d: -4, n: 5 }, { at: 0.76, d: 0, n: 5, dd: 1 }, { at: 0.86, d: -4, n: 5 },
      ],
    },
    {
      id: "glutschlucht",
      name: "Glutschlucht",
      theme: "schlucht",
      halfWidth: 8.5,
      points: [
        [0, 0, 0], [0, 0, 100], [28, 2, 180], [100, 6, 216], [176, 11, 188], [214, 15, 116],
        [282, 19, 84], [352, 20, 118], [424, 17, 96], [440, 12, 18], [386, 8, -42], [304, 8, -40],
        [236, 9, -84], [222, 7, -160], [150, 3, -206], [66, 0, -186], [10, 0, -112],
      ],
      // Sprung über eine Bodenwelle
      jumps: [{ at: 0.415, gap: 0 }],
      open: [],
      boosts: [{ at: 0.06, d: 3 }, { at: 0.29, d: -3 }, { at: 0.56, d: 3 }, { at: 0.72, d: -3 }, { at: 0.94, d: 0 }],
      sparks: [
        { at: 0.03, d: -4, n: 5 }, { at: 0.11, d: 4, n: 5, dd: -2 }, { at: 0.2, d: -4, n: 5 },
        { at: 0.33, d: 0, n: 5 }, { at: 0.47, d: 5, n: 5 }, { at: 0.6, d: -4, n: 5, dd: 2 },
        { at: 0.68, d: 4, n: 5 }, { at: 0.8, d: 0, n: 5 }, { at: 0.88, d: 4, n: 5, dd: -2 },
      ],
    },
    {
      id: "perlengrund",
      name: "Perlengrund",
      theme: "riff",
      halfWidth: 9,
      points: [
        [0, 0, 0], [0, 2, 90], [-34, 7, 164], [-108, 11, 190], [-176, 9, 152], [-190, 5, 76],
        [-248, 2, 28], [-324, 4, 44], [-392, 10, 8], [-398, 16, -72], [-340, 19, -126], [-262, 17, -112],
        [-196, 13, -150], [-122, 7, -196], [-46, 2, -172], [-4, 0, -96],
      ],
      jumps: [{ at: 0.335, gap: 17 }, { at: 0.76, gap: 17 }],
      open: [[0.31, 0.37], [0.735, 0.8]],
      boosts: [{ at: 0.05, d: 0 }, { at: 0.21, d: 4 }, { at: 0.45, d: -4 }, { at: 0.61, d: 3 }, { at: 0.92, d: -3 }],
      sparks: [
        { at: 0.08, d: 4, n: 5 }, { at: 0.15, d: -5, n: 5 }, { at: 0.26, d: 0, n: 5, dd: 1 },
        { at: 0.41, d: 4, n: 5 }, { at: 0.5, d: -4, n: 5, dd: 2 }, { at: 0.57, d: 5, n: 5 },
        { at: 0.68, d: -5, n: 5 }, { at: 0.85, d: 0, n: 5 }, { at: 0.95, d: 5, n: 5 },
      ],
    },
    {
      id: "aschekrater",
      name: "Aschekrater",
      theme: "krater",
      halfWidth: 9,
      points: [
        [0, 0, 0], [0, 0, 95], [38, 3, 172], [120, 9, 196], [192, 16, 156], [206, 22, 74],
        [150, 26, 18], [70, 28, 24], [-14, 28, 32], [-98, 27, 40], [-170, 22, 6], [-204, 15, -66],
        [-172, 9, -140], [-98, 4, -178], [-30, 0, -148], [-2, 0, -76],
      ],
      jumps: [{ at: 0.215, gap: 16 }, { at: 0.765, gap: 17 }],
      open: [[0.19, 0.25], [0.74, 0.8]],
      boosts: [{ at: 0.05, d: -4 }, { at: 0.16, d: 3 }, { at: 0.47, d: 0 }, { at: 0.62, d: -4 }, { at: 0.93, d: 4 }],
      sparks: [
        { at: 0.03, d: 5, n: 5 }, { at: 0.12, d: -4, n: 5, dd: 2 }, { at: 0.29, d: 4, n: 5 },
        { at: 0.36, d: -5, n: 5 }, { at: 0.44, d: 4, n: 5, dd: -2 }, { at: 0.54, d: -4, n: 5 },
        { at: 0.67, d: 4, n: 5 }, { at: 0.84, d: 0, n: 5 }, { at: 0.9, d: -5, n: 5 },
      ],
    },
    {
      id: "muhwiesen",
      name: "Muhwiesen",
      theme: "hof",
      halfWidth: 8.5,
      points: [
        [0, 0, 0], [0, 1, 90], [30, 3, 165], [100, 6, 190], [165, 9, 150], [232, 12, 132], [296, 12, 172],
        [370, 9, 184], [424, 6, 126], [404, 4, 48], [338, 3, 8], [306, 3, -62], [336, 4, -136],
        [300, 4, -206], [220, 2, -222], [150, 1, -184], [80, 0, -206], [14, 0, -170], [0, 0, -90],
      ],
      // Sprung über eine Hügelkuppe
      jumps: [{ at: 0.27, gap: 0 }],
      open: [],
      boosts: [{ at: 0.05, d: 3 }, { at: 0.19, d: -3 }, { at: 0.46, d: 3 }, { at: 0.66, d: -3 }, { at: 0.93, d: 0 }],
      sparks: [
        { at: 0.03, d: -4, n: 5 }, { at: 0.1, d: 4, n: 5, dd: -2 }, { at: 0.23, d: 0, n: 5 },
        { at: 0.35, d: 4, n: 5 }, { at: 0.42, d: -4, n: 5, dd: 2 }, { at: 0.54, d: 4, n: 5 },
        { at: 0.62, d: 0, n: 5 }, { at: 0.76, d: -4, n: 5, dd: 2 }, { at: 0.87, d: 4, n: 5 },
      ],
    },
  ] satisfies TrackDef[]
).map(buildTrack);
