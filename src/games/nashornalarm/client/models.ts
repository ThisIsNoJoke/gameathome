// src/games/nashornalarm/client/models.ts — Nashörner, Burg aus Holz und Stein, Savanne
import { type Masonry, palisade, Shape, tower, wall as stoneWall } from "../../../kit/burg/client/castle";
import { hut, mine, saw, spikes } from "../../../kit/burg/client/works";
import { Model, type Opt, Part } from "../../../kit/burg/client/geo";
import { boulder, goldVein, leafy, tuft } from "../../../kit/burg/client/parts";
import { type Muscle, sculpt } from "../../../kit/burg/client/sculpt";
import type { Theme } from "../../../kit/burg/client/stage";

type V3 = [number, number, number];
type Beast = { hide: string; back: string; belly: string; horn: string; tip: string; /** Länge der Hörner */ h1: number; h2: number; bulk: number; head: number; leg: number; scale: number; extra?: (m: Model, head: Opt) => void; eye?: string; cell?: number };

/** Anatomie eines Nashorns, rund 1,9 Kacheln lang, danach auf die Größe der Art gebracht */
function rhino(b: Beast): Model {
  const B = b.bulk, H = b.head, piv: V3 = [0.42, 0.66, 0], head = { part: Part.Head, pivot: piv }, l: Muscle[] = [], lift = 0.42 * b.leg;
  const add = (a: V3, q: V3, ra: number, rb: number, o: Partial<Muscle> = {}) => l.push({ a: [a[0], a[1] + lift - 0.42, a[2]], b: [q[0], q[1] + lift - 0.42, q[2]], r: [ra, rb], c: b.hide, ...o });
  add([0.3, 0.7, 0], [-0.1, 0.66, 0], 0.32 * B, 0.33 * B, { wide: 1.02 });
  add([-0.1, 0.66, 0], [-0.52, 0.7, 0], 0.33 * B, 0.29 * B, { wide: 1.02 });
  add([0.38, 0.95, 0], [0.16, 0.97, 0], 0.18 * B, 0.13 * B); // Nackenbuckel
  add([-0.5, 0.86, 0], [-0.62, 0.84, 0], 0.16 * B, 0.13 * B);
  add([0.42, 0.74, 0], [0.76, 0.68, 0], 0.25 * H, 0.185 * H, head);
  add([0.76, 0.66, 0], [1.14, 0.5, 0], 0.18 * H, 0.118 * H, { ...head, wide: 1.06 });
  add([1.12, 0.49, 0], [1.26, 0.4, 0], 0.13 * H, 0.1 * H, { ...head, wide: 1.25 });
  add([0.8, 0.54, 0], [1.14, 0.37, 0], 0.14 * H, 0.085 * H, { ...head, c: b.belly });
  for (const s of [-1, 1]) {
    const f = { part: s > 0 ? Part.LegA : Part.LegB, pivot: [0.3, 0.6 * b.leg, 0] as V3 }, h = { part: s > 0 ? Part.LegB : Part.LegA, pivot: [-0.48, 0.6 * b.leg, 0] as V3 };
    const leg = (x: number, o: object, t: number) => { l.push({ a: [x, 0.62 * b.leg, s * 0.2 * B], b: [x + 0.02, 0.3 * b.leg, s * 0.21 * B], r: [t * 1.45, t], c: b.hide, ...o }, { a: [x + 0.02, 0.3 * b.leg, s * 0.21 * B], b: [x + 0.03, 0.09, s * 0.21 * B], r: [t, t * 0.95], c: b.hide, ...o }); };
    leg(0.3, f, 0.112 * Math.sqrt(B)); leg(-0.48, h, 0.12 * Math.sqrt(B));
  }
  const m = new Model().skin(sculpt(l, { cell: b.cell ?? 0.058, blend: 0.045, belly: b.belly, back: b.back })), y = lift - 0.42, off = head;
  // Hautfalten, Zehen, Ohren, Augen, Schwanz
  for (const s of [-1, 1]) {
    m.cone(0.085, 0.3, 7, b.hide, 0.68, 0.94 + y + (H - 1) * 0.15, s * 0.16 * H, { ...off, rot: [s * 0.42, 0, 0.2], s: [0.55, 1, 1] }).cone(0.055, 0.2, 6, "#b98a7a", 0.712, 0.925 + y + (H - 1) * 0.15, s * 0.165 * H, { ...off, rot: [s * 0.42, 0, 0.2], s: [0.5, 1, 1] });
    m.ball(0.036 * H, b.eye ?? "#16100c", 0.95, 0.655 + y, s * 0.15 * H, { ...off, glow: b.eye ? 1 : 0 }).ball(0.05 * H, b.back, 0.94, 0.69 + y, s * 0.14 * H, { ...off, s: [1.3, 0.55, 0.8] });
    m.ball(0.02, "#2a201b", 1.32, 0.44 + y, s * 0.06 * H, off);
    for (const [x, p] of [[0.33, s > 0 ? Part.LegA : Part.LegB], [-0.45, s > 0 ? Part.LegB : Part.LegA]] as [number, Part][]) for (const t of [-1, 0, 1]) m.ball(0.04, "#cfc4b2", x + 0.095 - Math.abs(t) * 0.02, 0.045, s * 0.21 * B + t * 0.065, { part: p, pivot: [x - 0.03, 0.6 * b.leg, 0], s: [0.9, 0.9, 0.9] });
  }
  m.rod([-0.8, 0.84 + y, 0], [-0.94, 0.5 + y, 0], 0.03, 0.018, b.hide, { part: Part.Tail, pivot: [-0.8, 0.84 + y, 0] }).cone(0.045, 0.15, 5, "#2b211b", -0.95, 0.45 + y, 0, { part: Part.Tail, pivot: [-0.8, 0.84 + y, 0], rot: [0, 0, 3] });
  m.horn([1.2, 0.54 + y, 0], [0.5, 1, 0], [-0.8, 0.35, 0], b.h1 * 1.35, 0.105 * H * Math.min(1.3, 0.6 + b.h1), b.horn, b.tip, off);
  if (b.h2) m.horn([1.02, 0.66 + y, 0], [0.3, 1, 0], [-0.5, 0.2, 0], b.h2 * 1.3, 0.08 * H * Math.min(1.3, 0.7 + b.h2), b.horn, b.tip, off);
  b.extra?.(m, off);
  return scaled(m, b.scale);
}
const scaled = (m: Model, s: number): Model => { const g = m.build(), p = g.getAttribute("position"), a = g.getAttribute("aPart"); for (let i = 0; i < p.count; i++) { p.setXYZ(i, p.getX(i) * s, p.getY(i) * s, p.getZ(i) * s); a.setXYZW(i, a.getX(i) * s, a.getY(i) * s, a.getZ(i) * s, a.getW(i)); } return Object.assign(new Model(), { build: () => g }); };

export const RHINOS: Record<string, () => Model> = {
  calf: () => rhino({ hide: "#b39d8c", back: "#c8b29e", belly: "#dcc8b4", horn: "#8a7a66", tip: "#d8ccb4", h1: 0.14, h2: 0, bulk: 0.9, head: 1.22, leg: 0.95, scale: 0.55, cell: 0.07 }),
  rhino: () => rhino({ hide: "#7f7a78", back: "#9a9592", belly: "#b3a79d", horn: "#6a5c4b", tip: "#e2d6bd", h1: 0.42, h2: 0.2, bulk: 1, head: 1, leg: 1, scale: 0.82 }),
  ram: () => rhino({ hide: "#9a5a3c", back: "#b4714c", belly: "#cf9f7c", horn: "#3b2a22", tip: "#ffd9a0", h1: 0.7, h2: 0.26, bulk: 0.94, head: 1.05, leg: 1.08, scale: 0.9,
    // Kriegsbemalung
    extra: (m, o) => { for (const s of [-1, 1]) { m.box(0.3, 0.035, 0.02, "#ffe9c9", 0.9, 0.58, s * 0.172, { ...o, rot: [0, 0, -0.45] }).box(0.24, 0.035, 0.02, "#d33a26", 0.86, 0.52, s * 0.178, { ...o, rot: [0, 0, -0.45] }); for (const x of [-0.1, -0.3, -0.5]) m.box(0.05, 0.3, 0.02, "#d33a26", x, 0.79, s * 0.275, { rot: [s * 0.45, 0, 0.25] }); } } }),
  tank: () => rhino({ hide: "#5b646e", back: "#6e7985", belly: "#8b8f93", horn: "#2e3338", tip: "#c9d3dc", h1: 0.46, h2: 0.3, bulk: 1.16, head: 1.1, leg: 0.84, scale: 1.18, cell: 0.066,
    extra: (m, o) => {
      // Genietete Platten über Rücken, Flanken und Stirn
      for (const [x, r] of [[0.3, 0.43], [-0.06, 0.465], [-0.42, 0.43]]) { m.add(shell(r, 0.33), "#8fa0ae", x, 0.58, 0, { jitter: 0.1 }); for (const a of [-1.1, -0.55, 0, 0.55, 1.1]) m.ball(0.026, "#d9e4ec", x + 0.11, 0.58 + Math.cos(a) * (r + 0.015), Math.sin(a) * (r + 0.015)); }
      m.brick(0.3, 0.05, 0.3, "#8fa0ae", 0.84, 0.86, 0, { ...o, rot: [0, 0, -0.42] });
      for (const x of [0.3, -0.06, -0.42]) m.cone(0.05, 0.17, 5, "#dfe8ee", x, 1.1, 0);
    } }),
  giant: () => rhino({ hide: "#6f6a5c", back: "#7d8a4e", belly: "#8d8470", horn: "#584a38", tip: "#efe2c4", h1: 0.66, h2: 0.4, bulk: 1.2, head: 1.05, leg: 0.95, scale: 1.58, cell: 0.06,
    // So alt, dass etwas auf ihm wächst
    extra: (m) => { for (const [x, z, r] of [[0.25, 0.12, 0.13], [-0.1, -0.14, 0.16], [-0.4, 0.08, 0.14], [0.05, 0.18, 0.1]]) m.ball(r, "#6d8a35", x, 1.0 - Math.abs(z) * 0.25, z, { top: "#a9c254", s: [1.2, 0.55, 1.1] }); m.rod([-0.12, 1.05, -0.05], [-0.16, 1.36, -0.06], 0.03, 0.02, "#6b4c33").ball(0.16, "#5f7d2e", -0.16, 1.42, -0.06, { top: "#a9c254", s: [1, 0.75, 1] }); for (const s of [-1, 1]) m.rock(0.12, "#8f8a7c", -0.3, 0.72, s * 0.4).rock(0.1, "#8f8a7c", 0.12, 0.85, s * 0.35); } }),
  boss: () => rhino({ hide: "#3a2b2e", back: "#4d3538", belly: "#5c4040", horn: "#1b1416", tip: "#ff7a2a", h1: 0.95, h2: 0.55, bulk: 1.18, head: 1.14, leg: 0.98, scale: 2.15, cell: 0.055, eye: "#ffb43a",
    extra: (m, o) => {
      for (const s of [-1, 1]) { m.horn([0.78, 0.84, s * 0.16], [0.1, 0.8, s * 0.8], [0.7, 0.3, 0], 0.5, 0.07, "#1b1416", "#ff7a2a", o); for (const [x, y, z, r] of [[0.1, 0.78, 0.385, 0.5], [-0.2, 0.6, 0.415, -0.6], [-0.45, 0.8, 0.345, 0.3], [0.32, 0.55, 0.375, -0.3]]) m.box(0.2, 0.028, 0.02, "#ff6a1e", x, y, s * z * 0.93, { glow: 1.1, rot: [s * -0.2, 0, r] }); }
      for (let i = 0; i < 6; i++) m.cone(0.07, 0.24 - Math.abs(i - 2) * 0.025, 5, "#1b1416", 0.4 - i * 0.2, 1.12 - Math.abs(i - 1.5) * 0.02, 0, { rot: [0, 0, 0.35] });
    } }),
};
/** Halbes Rohr als Panzerplatte über dem Rücken */
function shell(r: number, w: number) { const m = new Model(), N = 9; for (let i = 0; i < N; i++) { const a = -1.35 + (i / (N - 1)) * 2.7; m.box(w, 0.045, r * 0.36, "#ffffff", 0, Math.cos(a) * r, Math.sin(a) * r, { rot: [a, 0, 0] }); } return m.build(); }

// ---------- Bauten ----------
const W = "#9a6a3c", W2 = "#7d5230", W3 = "#b98a55", STONE = "#a39a8c", STONE2 = "#8a8276", IRON = "#77838f", GOLD = "#ffc640", ROPE = "#d8c08a", ROCK = "#8d7863";
/** Stufen: Holz, Sandstein, Feldstein, Blaustein, Schiefer mit Gold */
const MASON: Masonry = { stone: [["#c7ad84", "#dcc7a1", "#a48a66"], ["#c7ad84", "#dcc7a1", "#a48a66"], ["#aaa79c", "#c8c5ba", "#85827a"], ["#8b97a6", "#afbac7", "#66717f"], ["#596375", "#788498", "#3f4756"]], wood: "#a06d3f", woodLight: "#c6945c", woodDark: "#754c2c", iron: "#5f6b78", gold: "#f2b93c" };
const wall = (lv: number, shape: Shape): Model => (lv ? stoneWall(MASON, lv, shape) : palisade(MASON, shape));
const TUR: Opt = { part: Part.Turret, pivot: [0, 0, 0] };
const BUILDS: Record<string, (lv: number, kind?: string) => Model> = {
  sling(lv) {
    const m = new Model(), y = tower(m, MASON, lv, 0.8), k = 1 + lv * 0.07, metal = lv > 3 ? GOLD : IRON; m.cyl(0.11, 0.14, 0.1, 8, lv > 1 ? metal : W2, 0, y + 0.05, 0, TUR).rod([0, y, 0], [0, y + 0.34 * k, 0], 0.065, 0.055, W2, TUR, 8);
    for (const s of [-1, 1]) { m.rod([0, y + 0.3 * k, 0], [0.05, y + 0.66 * k, s * 0.26 * k], 0.058, 0.042, W3, TUR, 8).rod([0.05, y + 0.62 * k, s * 0.25 * k], [-0.28, y + 0.45 * k, 0], 0.018, 0.018, "#5b2c2c", TUR); if (lv > 1) m.cyl(0.056, 0.056, 0.07, 8, metal, 0.045, y + 0.6 * k, s * 0.235 * k, TUR); }
    return m.rock(0.1 * k, "#8b8379", -0.28, y + 0.45 * k, 0, TUR);
  },
  mud(lv) {
    const m = new Model(), y = tower(m, MASON, lv, 0.58, 0.4), metal = lv > 1 ? GOLD : IRON; m.cyl(0.33, 0.25, 0.38 + lv * 0.05, 12, W2, 0, y + 0.2, 0, TUR); for (const q of [0.12, 0.32 + lv * 0.04]) m.cyl(0.29 + q * 0.14, 0.28 + q * 0.14, 0.05, 12, metal, 0, y + q, 0, TUR);
    return m.cyl(0.28, 0.28, 0.04, 12, "#4e3019", 0, y + 0.39 + lv * 0.05, 0, TUR).rock(0.07, "#6b4324", 0.08, y + 0.42 + lv * 0.05, 0.08, TUR).rod([0.1, y + 0.26, 0], [0.58, y + 0.5, 0], 0.1, 0.15, metal, TUR, 10).cyl(0.11, 0.11, 0.02, 10, "#2a1a0e", 0.59, y + 0.505, 0, { ...TUR, rot: [0, 0, -1.11] });
  },
  spear(lv) {
    const m = new Model(), y = tower(m, MASON, Math.min(4, lv + 1), 1.02, 0.35), k = 1 + lv * 0.08, metal = lv > 2 ? GOLD : IRON; m.cyl(0.13, 0.18, 0.2, 8, IRON, 0, y + 0.1, 0, TUR).brick(0.98 * k, 0.11, 0.16, W, 0.03, y + 0.26, 0, TUR).brick(0.14, 0.17, 0.3, metal, 0.34 * k, y + 0.28, 0, TUR);
    for (const s of [-1, 1]) { let p = [0.36 * k, y + 0.3, s * 0.08]; for (let i = 1; i <= 3; i++) { const t = i / 3, q = [(0.36 - 0.24 * t * t) * k, y + 0.3 + t * 0.05, s * (0.08 + 0.48 * t) * k]; m.rod(p, q, 0.055 - i * 0.008, 0.048 - i * 0.008, lv > 1 ? metal : W2, TUR, 7); p = q; } m.rod(p, [-0.34, y + 0.34, 0], 0.012, 0.012, ROPE, TUR); }
    m.rod([-0.36, y + 0.36, 0], [0.62 * k, y + 0.36, 0], 0.027, 0.027, W3, TUR).cone(0.07, 0.22, 6, lv > 2 ? GOLD : "#dfe8f0", 0.72 * k, y + 0.36, 0, { ...TUR, rot: [0, 0, -1.57] }); for (const s of [-1, 1]) m.box(0.15, 0.012, 0.08, "#ffffff", -0.28, y + 0.36, s * 0.045, { ...TUR, team: 1, rot: [s * 0.5, 0, 0] });
    return m;
  },
  cata(lv, kind) {
    const m = new Model(), k = 1 + lv * 0.05, st = lv > 0, [a, b, c] = MASON.stone[Math.min(4, lv + 1)]; // Plattform: erst Bohlen, dann Stein mit Brüstung
    if (!st) { for (let i = 0; i < 7; i++) m.brick(1.78, 0.14, 0.235, i % 2 ? W : W3, 0, 0.1, (i - 3) * 0.245, {}, 0.025); } else { m.brick(1.84, 0.16, 1.84, c, 0, 0.08, 0, {}, 0.04).brick(1.72, 0.08, 1.72, a, 0, 0.18, 0, {}, 0.03); for (const s of [-1, 1]) for (const t of [-0.3, 0.3]) m.brick(0.36, 0.2, 0.14, b, t, 0.3, s * 0.82, {}, 0.03).brick(0.14, 0.2, 0.36, b, s * 0.82, 0.3, t, {}, 0.03); }
    for (const [x, z] of [[-0.78, -0.78], [0.78, -0.78], [-0.78, 0.78], [0.78, 0.78]]) { const h = 0.42 + lv * 0.1; m.brick(0.26, h, 0.26, st ? a : W2, x, h / 2, z, {}, 0.03).brick(0.3, 0.07, 0.3, "#ffffff", x, h + 0.03, z, { team: 1 }, 0.025); if (lv > 2) m.cone(0.1, 0.16, 4, GOLD, x, h + 0.14, z, { rot: [0, 0.785, 0] }); }
    for (const s of [-1, 1]) { m.brick(1.3, 0.15, 0.13, W, 0, 0.42, s * 0.34, TUR).rod([0.28, 0.45, s * 0.34], [0.05, 1.06 * k, s * 0.3], 0.07, 0.055, W2, TUR).rod([-0.42, 0.45, s * 0.34], [0.02, 1.04 * k, s * 0.3], 0.055, 0.045, W2, TUR); for (const x of [-0.46, 0.46]) m.cyl(0.24, 0.24, 0.09, 12, W3, x, 0.34, s * 0.46, { ...TUR, rot: [1.571, 0, 0] }).cyl(0.07, 0.07, 0.12, 8, IRON, x, 0.34, s * 0.46, { ...TUR, rot: [1.571, 0, 0] }); }
    m.rod([0.03, 1.02 * k, -0.36], [0.03, 1.02 * k, 0.36], 0.05, 0.05, IRON, TUR).rod([0.32, 0.62, 0], [-0.72, 1.34 * k, 0], 0.06, 0.05, W3, TUR).cyl(0.2, 0.13, 0.13, 9, lv > 2 ? GOLD : IRON, -0.76, 1.4 * k, 0, TUR).rock(kind === "crush" ? 0.3 : 0.17, kind === "fire" ? "#ff7a22" : "#7d756c", -0.77, (kind === "crush" ? 1.6 : 1.52) * k, 0, kind === "fire" ? { ...TUR, glow: 0.8 } : TUR).brick(0.34, 0.34, 0.42, lv > 2 ? "#4b545e" : STONE2, 0.38, 0.6, 0, TUR);
    return m;
  },
  thorn: (lv) => stars(spikes(MASON, Math.min(3, lv)), lv - 3, 0.47, 0.42),
  mine: (lv) => mine(MASON, lv, ROCK),
  saw: (lv) => saw(MASON, lv),
  /** Holz und Putz, dann Steinsockel mit zweitem Schlot, dann Steinhaus mit Dachreiter und goldenem Zahnrad */
  shop(lv) {
    const m = new Model(), [a, b, c] = MASON.stone[lv ? Math.min(4, lv + 1) : 1], post = lv ? a : W2, h = 0.8 + lv * 0.14, top = 0.12 + h, metal = lv > 1 ? GOLD : IRON, gear = top + 0.24;
    m.brick(1.8, 0.14, 1.7, lv ? c : STONE2, 0, 0.07, 0).brick(1.5, h, 1.35, lv > 1 ? b : "#d9c29a", -0.05, 0.1 + h / 2, 0);
    if (lv) m.brick(1.56, 0.36, 1.41, a, -0.05, 0.3, 0, {}, 0.03);
    for (const [x, z] of [[-0.8, -0.68], [0.7, -0.68], [-0.8, 0.68], [0.7, 0.68]]) { const w = lv ? 0.2 : 0.14; m.brick(w, h + 0.1, w, post, x, 0.12 + h / 2, z); if (lv > 1) m.cone(0.1, 0.2, 4, GOLD, x * 1.06, top + 0.14, z * 1.1, { rot: [0, 0.785, 0] }); }
    m.roof(1.8, 1.75, 0.72, "#efe6d6", -0.05, top, 0, { team: 0.9 });
    m.box(0.05, 0.56, 0.4, W2, 0.74, 0.42, 0.28).box(0.05, 0.28, 0.3, "#ffd985", 0.74, 0.62, -0.3, { glow: 0.5 });
    for (const [x, z] of lv ? [[-0.5, -0.35], [-0.5, 0.35]] : [[-0.5, -0.35]]) { const y = top + 0.33 + lv * 0.08; m.brick(0.3, 1.1, 0.3, lv ? a : STONE, x, y, z); if (lv) m.brick(0.38, 0.1, 0.38, metal, x, y + 0.52, z); m.ball(0.1, "#ff8a3a", x, y + 0.59, z, { glow: 0.9, part: Part.Flame, pivot: [x, y + 0.53, z] }); }
    if (lv > 1) { m.brick(0.44, 0.5, 0.44, a, 0.2, top + 0.72, 0).box(0.02, 0.2, 0.18, "#ffd985", 0.43, top + 0.78, 0, { glow: 0.6 }).cone(0.42, 0.42, 4, "#efe6d6", 0.2, top + 1.17, 0, { rot: [0, 0.785, 0], team: 0.9 }).ball(0.07, GOLD, 0.2, top + 1.42, 0); }
    const r = 0.26 + lv * 0.03; m.cyl(r, r, 0.09, 8, metal, 0.82, gear, 0, { rot: [0, 0, 1.571], part: Part.Body }); for (let i = 0; i < 8; i++) { const q = (i / 8) * 6.283; m.box(0.09, 0.1, 0.09, metal, 0.82, gear + Math.cos(q) * (r + 0.02), Math.sin(q) * (r + 0.02), { rot: [q, 0, 0] }); }
    return m.cyl(0.09, 0.09, 0.11, 8, lv > 1 ? IRON : GOLD, 0.82, gear, 0, { rot: [0, 0, 1.571] });
  },
  hut: (lv) => stars(hut(MASON, Math.min(2, lv)), lv - 2, 0.8, 0.14),
  salt(lv) { const m = new Model(); m.cyl(0.42, 0.48, 0.16, 8, lv > 1 ? GOLD : STONE2, 0, 0.08, 0, { jitter: 0.1 }); for (const [x, z, h, r] of [[0, 0, 0.85, 0.24], [0.22, 0.14, 0.52, 0.16], [-0.2, 0.18, 0.44, 0.15], [-0.1, -0.24, 0.58, 0.16], [0.2, -0.16, 0.4, 0.13]]) m.cyl(r * 0.45, r, h * (1 + lv * 0.15), 6, "#f3d9e0", x, 0.14 + (h * (1 + lv * 0.15)) / 2, z, { top: "#ffffff", rot: [z * 0.6, x * 9, -x * 0.6], glow: 0.14 }); return m; },
};
// ---------- Ausbaupfade und neue Türme ----------
type P3 = [number, number, number];
/** Goldene Zinnenspitzen an den Ecken: eine je Stufe, die letzte Stufe leuchtet. So sieht man den Ausbau auf einen Blick */
function stars(m: Model, n: number, r: number, y: number): Model { for (let i = 0; i < Math.min(4, n); i++) { const a = Math.PI / 4 + (i * Math.PI) / 2, x = Math.cos(a) * r * 1.3, z = Math.sin(a) * r * 1.3; m.cyl(0.035, 0.06, 0.24, 6, GOLD, x, y + 0.1, z, { glow: 0.15 }).ball(0.085, n > 3 ? "#8fe6ff" : GOLD, x, y + 0.27, z, { glow: n > 3 ? 1 : 0.3 }); } return m; }
/** Turm eines Ausbaupfads: Blaustein, ab Stufe 3 Schiefer mit Gold, dazu die Knöpfe. Gibt die Höhe der Plattform zurück */
function base(m: Model, lv: number, tall: number, r = 0.37): number { const y = tower(m, MASON, lv < 2 ? 3 : 4, tall + lv * 0.05 - (lv < 2 ? 0 : 0.12), r); stars(m, lv, 0.36, y + 0.2); return y; }
const flames = (m: Model, x: number, y: number, z: number, s: number, o: Opt = {}): Model => { for (const [dx, dz, h] of [[0, 0, 1], [0.5, 0.25, 0.7], [-0.45, 0.3, 0.75], [0.05, -0.5, 0.65]]) m.cone(0.11 * s, 0.42 * s * h, 6, "#ff7a22", x + dx * 0.22 * s, y + 0.2 * s * h, z + dz * 0.22 * s, { ...o, glow: 0.9, top: "#ffd94a", part: Part.Flame, pivot: [x, y, z] }); return m; };
/** Bienenkorb aus Strohringen, hell mit Flugloch nach vorn */
const hive = (m: Model, x: number, y: number, z: number, s: number, col = "#dba63c", top = "#f2cd6a"): Model => { [[0.26, 0], [0.3, 0.12], [0.29, 0.24], [0.23, 0.36], [0.14, 0.47]].forEach(([r, h], i) => m.cyl(r * s * 0.86, r * s, 0.13 * s, 12, i % 2 ? top : col, x, y + (h + 0.07) * s, z)); m.cyl(0.075 * s, 0.075 * s, 0.03, 9, "#2b1a0c", x + 0.285 * s, y + 0.16 * s, z, { rot: [0, 0, -1.571] }); return m; };
const bee = (m: Model, x: number, y: number, z: number): Model => m.ball(0.045, "#ffcf3a", x, y, z, { s: [1.4, 1, 1] }).ball(0.032, "#2b2118", x - 0.05, y, z).box(0.03, 0.01, 0.13, "#ffffff", x, y + 0.045, z);
const round = (m: Model, n: number, r: number, y: number): Model => { for (let i = 0; i < n; i++) { const a = i * 2.4; bee(m, Math.cos(a) * r, y + (i % 3) * 0.13, Math.sin(a) * r); } return m; };
function kettle(m: Model, y: number, s: number, metal: string, pitch = "#1c1512"): void { m.cyl(0.3 * s, 0.2 * s, 0.3 * s, 12, "#39342f", 0, y + 0.3 * s, 0, TUR).cyl(0.33 * s, 0.33 * s, 0.06, 12, metal, 0, y + 0.46 * s, 0, TUR).cyl(0.27 * s, 0.27 * s, 0.03, 12, pitch, 0, y + 0.48 * s, 0, TUR); for (const q of [-1, 1]) m.rod([0, y, q * 0.36 * s], [0, y + 0.5 * s, q * 0.36 * s], 0.045, 0.04, W2, TUR); }
function frame(m: Model, y: number, disc: string, rim: string, s: number, glow = 0): void { for (const q of [-1, 1]) m.rod([0, y, q * 0.4], [0, y + 0.92 * s, q * 0.36], 0.055, 0.045, W2, {}, 7); m.brick(0.12, 0.1, 1, W3, 0, y + 0.94 * s, 0); m.cyl(0.31 * s, 0.31 * s, 0.06, 18, disc, 0, y + 0.5 * s, 0, { rot: [0, 0, 1.571], glow }).cyl(0.34 * s, 0.34 * s, 0.035, 18, rim, 0, y + 0.5 * s, 0, { rot: [0, 0, 1.571] }).cyl(0.12 * s, 0.12 * s, 0.1, 12, rim, 0, y + 0.5 * s, 0, { rot: [0, 0, 1.571], glow }); }
function drumOn(m: Model, y: number, s: number, rim: string, skin = "#f0e0c0"): void { m.cyl(0.36 * s, 0.3 * s, 0.44 * s, 14, "#ffffff", 0, y + 0.24 * s, 0, { team: 0.85 }).cyl(0.37 * s, 0.37 * s, 0.05, 14, rim, 0, y + 0.44 * s, 0).cyl(0.33 * s, 0.33 * s, 0.05, 14, rim, 0, y + 0.05, 0).cyl(0.33 * s, 0.33 * s, 0.02, 14, skin, 0, y + 0.475 * s, 0); for (let i = 0; i < 7; i++) { const a = (i / 7) * 6.283; m.rod([Math.cos(a) * 0.37 * s, y + 0.43 * s, Math.sin(a) * 0.37 * s], [Math.cos(a + 0.45) * 0.32 * s, y + 0.07, Math.sin(a + 0.45) * 0.32 * s], 0.014, 0.014, ROPE); } for (const q of [-1, 1]) m.rod([-0.1, y + 0.5 * s, q * 0.1], [-0.42, y + 0.78 * s, q * 0.26], 0.022, 0.022, W3).ball(0.055, W2, -0.08, y + 0.5 * s, q * 0.09); }
const fork = (m: Model, y: number, z: number, k: number, metal: string): void => { m.rod([0, y, z], [0, y + 0.3 * k, z], 0.055, 0.05, W2, TUR, 7); for (const s of [-1, 1]) m.rod([0, y + 0.28 * k, z], [0.05, y + 0.6 * k, z + s * 0.16 * k], 0.048, 0.036, W3, TUR, 7).rod([0.05, y + 0.57 * k, z + s * 0.155 * k], [-0.26, y + 0.42 * k, z], 0.016, 0.016, "#5b2c2c", TUR).cyl(0.048, 0.048, 0.06, 7, metal, 0.045, y + 0.54 * k, z + s * 0.145 * k, TUR); };

Object.assign(BUILDS, {
  bees(lv: number) { const m = new Model(), y = tower(m, MASON, lv, 0.5, 0.36); hive(m, 0, y, 0, 1.12 + lv * 0.1); return round(m, 2 + lv * 2, 0.45, y + 0.35); },
  pitch(lv: number) { const m = new Model(), y = tower(m, MASON, lv, 0.52, 0.38); flames(m, 0, y, 0, 0.55); kettle(m, y + 0.06, 1 + lv * 0.08, lv > 1 ? GOLD : IRON); return m; },
  gong(lv: number) { const m = new Model(), y = tower(m, MASON, lv, 0.34, 0.4); frame(m, y, "#d9a441", "#9a6a28", 1 + lv * 0.07); return m; },
  drum(lv: number) { const m = new Model(), y = tower(m, MASON, lv, 0.3, 0.4); drumOn(m, y, 1.1 + lv * 0.07, lv > 1 ? GOLD : W2); return m; },
});
const PATHS: Record<string, (lv: number) => Model> = {
  rapid(lv) { const m = new Model(), y = base(m, lv, 0.78), k = 1.05 + lv * 0.05; m.cyl(0.3, 0.3, 0.08, 10, IRON, 0, y + 0.04, 0, TUR); for (const z of lv < 2 ? [-0.19, 0.19] : [-0.27, 0, 0.27]) { fork(m, y + 0.05, z, k, lv > 2 ? GOLD : IRON); m.rock(0.07, "#8b8379", -0.27, y + 0.46 * k, z, TUR); } return m.cyl(0.13, 0.11, 0.18, 8, W2, -0.3, y + 0.1, 0, TUR).rock(0.08, "#a59c90", -0.3, y + 0.21, 0.03, TUR); },
  shard(lv) { const m = new Model(), y = base(m, lv, 0.78), k = 1.45 + lv * 0.08; fork(m, y, 0, k, lv > 2 ? GOLD : IRON); for (let i = 0; i < 6; i++) { const a = i * 1.05; m.cone(0.07, 0.22, 4, i % 2 ? "#dfe8f0" : "#8fa0ae", -0.3 + Math.cos(a) * 0.1, y + 0.43 * k + Math.sin(a) * 0.1, (i % 3 - 1) * 0.07, { ...TUR, rot: [0, 0, a - 1.57] }); } return m.rock(0.13, "#7d8894", -0.3, y + 0.43 * k, 0, TUR); },
  glue(lv) { const m = new Model(), y = base(m, lv, 0.56, 0.4); m.cyl(0.4, 0.28, 0.42, 12, "#6d4a2a", 0, y + 0.22, 0, TUR); for (const q of [0.1, 0.38]) m.cyl(0.33 + q * 0.18, 0.32 + q * 0.18, 0.05, 12, lv > 2 ? GOLD : IRON, 0, y + q, 0, TUR); m.cyl(0.36, 0.36, 0.04, 12, "#d08a2a", 0, y + 0.43, 0, { ...TUR, glow: 0.25 }); for (let i = 0; i < 5; i++) { const a = i * 1.257 + 0.3; m.rod([Math.cos(a) * 0.39, y + 0.42, Math.sin(a) * 0.39], [Math.cos(a) * 0.38, y + 0.42 - 0.14 - (i % 3) * 0.08, Math.sin(a) * 0.38], 0.05, 0.035, "#e09a36", { ...TUR, glow: 0.25 }); } return m.rod([0.15, y + 0.3, 0], [0.62, y + 0.52, 0], 0.1, 0.15, IRON, TUR, 10).cyl(0.12, 0.12, 0.02, 10, "#e09a36", 0.63, y + 0.525, 0, { ...TUR, rot: [0, 0, -1.11], glow: 0.3 }); },
  slide(lv) { const m = new Model(), y = base(m, lv, 0.56, 0.4), k = 1.15 + lv * 0.06; for (const s of [-1, 1]) m.brick(0.5, 0.34, 0.1, W2, 0, y + 0.17, s * 0.36, TUR); m.cyl(0.33 * k, 0.28 * k, 0.72, 12, W, 0.04, y + 0.44, 0, { ...TUR, rot: [0, 0, -1.05] }); for (const q of [-0.2, 0.06, 0.3]) m.cyl((0.315 + q * 0.06) * k + 0.02, (0.31 + q * 0.06) * k + 0.02, 0.06, 12, lv > 2 ? GOLD : IRON, 0.04 + q * 0.87, y + 0.44 + q * 0.5, 0, { ...TUR, rot: [0, 0, -1.05] }); return m.ball(0.29 * k, "#5a3b20", 0.34, y + 0.62, 0, TUR).ball(0.12, "#7d5936", 0.55, y + 0.8, 0.1, TUR); },
  hornet(lv) { const m = new Model(), y = base(m, lv, 0.5, 0.36), s = 1.1 + lv * 0.07; m.rod([-0.3, y, 0], [-0.3, y + 1.0 * s, 0], 0.05, 0.045, W2).rod([-0.34, y + 0.98 * s, 0], [0.14, y + 0.98 * s, 0], 0.045, 0.04, W2); [[0.1, 0], [0.2, 0.12], [0.27, 0.27], [0.27, 0.42], [0.2, 0.56], [0.1, 0.67]].forEach(([r, h], i) => m.cyl(r * s, r * s * 0.9, 0.15 * s, 11, i % 2 ? "#a69a86" : "#8d8271", 0.06, y + (0.16 + h) * s, 0)); m.cyl(0.07, 0.07, 0.03, 8, "#1d1410", 0.33 * s, y + 0.42 * s, 0, { rot: [0, 0, -1.571] }); return round(m, 4 + lv, 0.48, y + 0.3); },
  swarm(lv) { const m = new Model(), y = base(m, lv, 0.5, 0.38), s = 0.78 + lv * 0.04; for (const [x, z] of [[0.18, 0.16], [-0.2, 0.14], [0, -0.22]]) hive(m, x, y, z, s); hive(m, 0, y + 0.42 * s, 0, s * 0.9, "#e6b84a", "#ffe08a"); return round(m, 8 + lv * 2, 0.52, y + 0.25); },
  blaze(lv) { const m = new Model(), y = base(m, lv, 0.5, 0.4), s = 1.1 + lv * 0.06; flames(m, 0, y, 0, 0.6); kettle(m, y + 0.06, s, lv > 2 ? GOLD : IRON, "#ff7a22"); return flames(m, 0, y + 0.5 * s, 0, 1.25 + lv * 0.12); },
  ember(lv) { const m = new Model(), y = base(m, lv, 0.62, 0.38), r = 0.24 + lv * 0.018; m.cyl(0.34, 0.16, 0.24, 8, "#39342f", 0, y + 0.14, 0, TUR); for (let i = 0; i < 6; i++) { const a = (i / 6) * 6.283; m.horn([Math.cos(a) * 0.32, y + 0.22, Math.sin(a) * 0.32], [Math.cos(a) * 0.5, 1, Math.sin(a) * 0.5], [-Math.cos(a) * 1.1, 0, -Math.sin(a) * 1.1], 0.5, 0.05, lv > 2 ? GOLD : IRON, "#ffd24a", TUR); } return m.ball(r, "#ff5a1a", 0, y + 0.46, 0, { ...TUR, glow: 1, top: "#ffd24a" }).ball(r * 0.5, "#fff0b0", 0, y + 0.5, 0, { ...TUR, glow: 1 }); },
  fire: (lv) => { const m = BUILDS.cata(Math.min(3, lv < 2 ? 2 : 3), "fire"); flames(m, 0.62, 0.16, 0.62, 0.8); m.cyl(0.2, 0.15, 0.14, 8, IRON, 0.62, 0.2, 0.62); return stars(m, lv, 0.66, 0.85); },
  crush: (lv) => stars(BUILDS.cata(Math.min(3, lv < 2 ? 2 : 3), "crush").rock(0.24, "#7d756c", 0.62, 0.3, 0.62).rock(0.2, "#8b8379", 0.7, 0.28, 0.2), lv, 0.66, 0.85),
  harpoon(lv) { const m = BUILDS.spear(Math.min(3, lv < 2 ? 2 : 3)), y = tower(new Model(), MASON, 4, 1.02, 0.35) - (lv < 2 ? 0.12 : 0); m.cyl(0.19, 0.19, 0.2, 10, "#5b4630", -0.3, y + 0.34, 0.27, { ...TUR, rot: [1.571, 0, 0] }); for (let i = 0; i < 4; i++) m.cyl(0.2, 0.2, 0.03, 10, ROPE, -0.3, y + 0.34, 0.2 + i * 0.05, { ...TUR, rot: [1.571, 0, 0] }); for (const s of [-1, 1]) m.horn([0.86, y + 0.36, 0], [0.1, 0.1, s], [-1.4, 0, 0], 0.34, 0.05, IRON, lv > 2 ? GOLD : "#e8f0f6", TUR); return stars(m, lv, 0.36, y + 0.2); },
  volley(lv) { const m = BUILDS.spear(Math.min(3, lv < 2 ? 2 : 3)), y = tower(new Model(), MASON, 4, 1.02, 0.35) - (lv < 2 ? 0.12 : 0); for (const s of lv < 2 ? [-1, 1] : [-2, -1, 1, 2]) m.rod([-0.34, y + 0.42, s * 0.11], [0.56, y + 0.42, s * 0.19], 0.025, 0.025, W3, TUR).cone(0.06, 0.2, 6, lv > 2 ? GOLD : "#dfe8f0", 0.65, y + 0.42, s * 0.2, { ...TUR, rot: [0, 0, -1.57] }); m.brick(0.2, 0.08, 0.66, W2, -0.1, y + 0.46, 0, TUR); return stars(m, lv, 0.36, y + 0.2); },
  quake(lv) { const m = new Model(), y = base(m, lv, 0.34, 0.42); frame(m, y, "#c9652e", "#7a3418", 1.22 + lv * 0.05); for (let i = 0; i < 5; i++) { const a = i * 1.257; m.rock(0.13 + (i % 2) * 0.04, "#8b8379", Math.cos(a) * 0.46, 0.08, Math.sin(a) * 0.46); } return m; },
  hush(lv) { const m = new Model(), y = base(m, lv, 0.34, 0.42), s = 1.22 + lv * 0.05; frame(m, y, "#7fd0e8", "#3d7f9c", s, 0.35); return m.ball(0.09, "#c9f2ff", 0, y + 1.06 * s, 0, { glow: 0.8 }); },
  war(lv) { const m = new Model(), y = base(m, lv, 0.3, 0.42), s = 1.25 + lv * 0.05; drumOn(m, y, s, "#b3321f"); for (const q of [-1, 1]) m.horn([0, y + 0.3 * s, q * 0.36 * s], [0, 0.3, q], [0, 1.5, 0], 0.5, 0.075, "#efe2c4", "#fff8e6"); flames(m, -0.36, y + 0.06, 0.34, 0.5); return m; },
  hunt(lv) { const m = new Model(), y = base(m, lv, 0.3, 0.42), s = 1.15 + lv * 0.05; drumOn(m, y, s, "#4f7a34", "#e9d6a8"); for (let i = 0; i < 5; i++) { const z = (i - 2) * 0.15; m.rod([-0.38, y + 0.1, z * 0.6], [-0.5, y + 0.95 - Math.abs(i - 2) * 0.09, z * 1.5], 0.035, 0.012, i % 2 ? "#4f9a5c" : "#e8703a", { s: [1, 1, 1] }); } return m.rod([0.36, y, 0.3], [0.36, y + 1.0, 0.3], 0.025, 0.025, W3).cone(0.06, 0.2, 5, "#dfe8f0", 0.36, y + 1.1, 0.3); },
  deep(lv) { const m = mine(MASON, 3, ROCK), [a, , c] = MASON.stone[4]; m.brick(0.5, 0.5 + lv * 0.08, 0.5, a, 0.1, 0.25, -0.74, {}, 0.04).brick(0.56, 0.08, 0.56, c, 0.1, 0.5 + lv * 0.08, -0.74).cyl(0.13, 0.17, 0.9 + lv * 0.1, 8, MASON.stone[3][0], 0.1, 0.9 + lv * 0.1, -0.74).cyl(0.17, 0.17, 0.07, 8, GOLD, 0.1, 1.36 + lv * 0.15, -0.74); for (const z of [-0.34, 0.34]) m.ball(0.08, "#ffd24a", 0.66, 0.62, z, { glow: 1 }); return stars(m, lv, 0.68, 0.06); },
  rush(lv) { const m = mine(MASON, lv < 2 ? 2 : 3, ROCK); for (let i = 0; i < 10 + lv * 6; i++) { const a = i * 2.4, r = 0.34 * Math.sqrt((i + 1) / (10 + lv * 6)); m.rock(0.09 + (i % 3) * 0.02, i % 4 ? "#ffcf3f" : "#ffe48a", 0.56 + Math.cos(a) * r, 0.1 + (1 - r / 0.36) * (0.24 + lv * 0.06), -0.64 + Math.sin(a) * r, { glow: 0.3 }); } return stars(m, lv, 0.68, 0.06); },
  mill(lv) { const m = saw(MASON, 2); for (let i = 0; i < 4 + lv * 2; i++) m.cyl(0.1, 0.1, 0.72, 8, i % 2 ? W3 : W, -0.5 + (i % 3) * 0.02, 0.24 + Math.floor(i / 3) * 0.17, 0.52 + (i % 3) * 0.2, { rot: [0, 0, 1.571] }); m.rod([0.82, 0, -0.82], [0.82, 1.3, -0.82], 0.06, 0.05, W2).rod([0.82, 1.24, -0.82], [0.2, 1.42, -0.5], 0.05, 0.04, W2).rod([0.24, 1.4, -0.52], [0.24, 0.96, -0.52], 0.014, 0.014, ROPE); return stars(m, lv, 0.68, 0.16); },
  grove(lv) { const m = new Model(), [a, b] = MASON.stone[lv < 2 ? 3 : 4]; m.brick(1.86, 0.16, 1.86, a, 0, 0.08, 0, {}, 0.04).brick(1.66, 0.1, 1.66, "#5b3d22", 0, 0.16, 0, {}, 0.03); for (const s of [-1, 1]) m.brick(1.9, 0.14, 0.12, b, 0, 0.22, s * 0.88).brick(0.12, 0.14, 1.9, b, s * 0.88, 0.22, 0); const n = 3; for (let i = 0; i < n * n; i++) { const x = ((i % n) - 1) * 0.54, z = (Math.floor(i / n) - 1) * 0.54, h = 0.34 + lv * 0.12 + ((i * 7) % 4) * 0.07; if (i === 2) continue; m.rod([x, 0.2, z], [x, 0.2 + h, z], 0.035, 0.03, "#7a5a3e").ball(0.15 + lv * 0.022, i % 2 ? "#6a8a34" : "#7f9f3e", x, 0.26 + h, z, { top: "#b9d060", s: [1, 1.15, 1] }); } m.cyl(0.15, 0.13, 0.22, 9, W2, 0.54, 0.32, -0.54).cyl(0.13, 0.13, 0.02, 9, "#58b7d8", 0.54, 0.43, -0.54); return stars(m, lv, 0.68, 0.3); },
};
const WALL_TOP = 1.12;
/** Bollwerk: dunkel, hoch, mit Gold. Stachelwehr: Klingen nach allen Seiten */
function rampart(id: string, lv: number, shape: Shape): Model {
  const m = stoneWall(MASON, lv < 2 ? 3 : 4, shape), barb = id === "barb", n = barb ? 2 : 1 + Math.floor(lv / 2);
  const c = MASON.stone[lv < 2 ? 3 : 4], top = WALL_TOP + (lv < 2 ? 0 : 0.04);
  if (!barb) { m.brick(0.56, 0.3, 0.56, c[0], 0, top + 0.1, 0, {}, 0.05).brick(0.66, 0.1, 0.66, lv > 2 ? GOLD : c[1], 0, top + 0.28, 0, {}, 0.03); for (const x of [-0.24, 0.24]) for (const z of [-0.24, 0.24]) m.brick(0.16, 0.16, 0.16, c[1], x, top + 0.4, z, {}, 0.03); for (let i = 0; i < n; i++) m.cyl(0.035, 0.06, 0.2, 6, GOLD, (i - (n - 1) / 2) * 0.2, top + 0.42, 0).ball(0.085, lv > 3 ? "#8fe6ff" : GOLD, (i - (n - 1) / 2) * 0.2, top + 0.58, 0, { glow: lv > 3 ? 1 : 0.35 }); return m; }
  const t = lv > 2 ? GOLD : "#eef4f9", k = 8 + lv * 2; for (let i = 0; i < k; i++) { const a = (i / k) * 6.283 + 0.2, y = 0.34 + (i % 3) * 0.3; m.rod([Math.cos(a) * 0.3, y, Math.sin(a) * 0.3], [Math.cos(a) * (0.74 + lv * 0.03), y + 0.16, Math.sin(a) * (0.74 + lv * 0.03)], 0.085, 0.006, t); } for (const x of [-0.26, 0, 0.26]) m.cone(0.085, 0.42 + lv * 0.05, 5, IRON, x, top + 0.2, 0, { top: t }); return m;
}
/** Zusätzliche Geschosse */
export const FLIES: Record<string, () => Model> = {
  "fly-fire": () => new Model().rock(0.13, "#ff7a22", 0, 0, 0, { glow: 0.9 }).cone(0.1, 0.34, 6, "#ffb02e", -0.2, 0, 0, { glow: 0.9, rot: [0, 0, 1.57] }),
  "fly-bees": () => { const m = new Model(); for (const [x, y, z] of [[0, 0, 0], [-0.16, 0.08, 0.1], [-0.14, -0.06, -0.11], [-0.3, 0.02, 0.02]]) bee(m, x, y, z); return m; },
};
export const buildModel = (id: string, lv: number, shape: Shape = Shape.Line): Model => (id === "wall" ? wall(lv, shape) : id === "fort" || id === "barb" ? rampart(id, lv, shape) : PATHS[id] ? scaled(PATHS[id](lv), 0.94 + lv * 0.045) : BUILDS[id](lv));

// ---------- Landschaft ----------
const acacia = (n: number) => leafy(1.5 + n * 0.16, [[0, 1, 0, 0.5], [0.42, 0.94, 0.12, 0.38], [-0.34, 0.92, 0.28, 0.38], [-0.12, 0.97, -0.4, 0.36]], n % 2 ? "#6a7f2c" : "#59752f", n % 2 ? "#b6bd55" : "#9fb54c", "#7a5a3e", 0.5);
const bush = () => leafy(0.95, [[0, 0.72, 0, 0.42], [0.25, 0.52, 0.2, 0.3], [-0.26, 0.55, -0.1, 0.32]], "#4d6f2f", "#93b04c");
const palm = () => { const m = new Model().rod([0, 0, 0], [0.12, 0.7, 0.03], 0.1, 0.08, "#8a6a44").rod([0.12, 0.7, 0.03], [0.34, 1.55, 0.06], 0.08, 0.06, "#8a6a44"); for (let i = 0; i < 8; i++) { const a = (i / 8) * 6.283, c = Math.cos(a), s = Math.sin(a); m.rod([0.34, 1.55, 0.06], [0.34 + c * 0.45, 1.68, 0.06 + s * 0.45], 0.05, 0.09, "#4f8a35", {}, 3).rod([0.34 + c * 0.45, 1.68, 0.06 + s * 0.45], [0.34 + c * 0.85, 1.38, 0.06 + s * 0.85], 0.09, 0.008, "#7cb046", {}, 3); } for (const a of [0, 2, 4]) m.ball(0.08, "#6b4526", 0.34 + Math.cos(a) * 0.1, 1.48, 0.06 + Math.sin(a) * 0.1); return m; };
const termites = () => new Model().cone(0.3, 0.8, 7, "#b06a3c", 0, 0.38, 0, { jitter: 0.2 }).cone(0.18, 0.5, 6, "#a8623a", 0.2, 0.22, 0.1, { jitter: 0.2 });
const bones = () => { const m = new Model(); for (let i = 0; i < 4; i++) for (const s of [-1, 1]) m.horn([i * 0.14 - 0.2, 0.02, s * 0.04], [0, 0.6, s], [0, 0.2, -s * 1.6], 0.34, 0.022, "#e9dfc8", "#fff8e6"); return m.ball(0.09, "#efe6d0", 0.42, 0.08, 0, { s: [1.4, 1, 1] }); };

export const theme = (style: string): Theme => {
  const canyon = style === "schlucht", oasis = style === "oase";
  return {
    sky: canyon ? "#e9b98a" : oasis ? "#bfe0dc" : "#f0d3a0", haze: [16, 60], sun: "#ffe3b4", sunPower: 3.1, air: "#cfe0ff", earth: "#a8764a", airPower: 1.5, water: "#2f8f9d",
    soil: canyon ? [["#c07a45", "#d6995c"], ["#b56c3c", "#cc8a50"], ["#dcae74", "#e6c08a"]] : oasis ? [["#a8a94e", "#c4b964"], ["#8da447", "#aeb559"], ["#d9c084", "#e6d29c"]] : [["#c6a458", "#d8ba6c"], ["#aea14c", "#c2b25c"], ["#d9b577", "#e7ca90"]],
    rock: canyon ? ["#a35a34", "#9a5230", "#a35a34"] : ["#a27c58", "#94755a", "#a27c58"], mud: "#6a4a30", road: "#b08a58", hill: [["#cdb06a", "#dcc47e"]], bed: "#c9b57e",
    trees: oasis ? [[palm, () => acacia(0), bush], [palm, bush], [bush, palm]] : [[() => acacia(0), () => acacia(1), bush], [() => acacia(1), () => acacia(2), bush], [bush, () => acacia(0)]],
    rocks: [0, 1, 2].map((k) => () => (canyon ? boulder("#a4552f", "#dd9a63", k) : boulder("#96704f", "#d3ab7c", k))),
    wall: [() => boulder("#96704f", "#d3ab7c", 0)], prop: termites, rubble: () => boulder("#96704f", "#d3ab7c", 2), vein: () => goldVein("#8d7863"),
    decor: [[() => tuft("#8f8a3a", "#e6d47c"), () => tuft("#a2943f", "#f0dd8c", 7, 0.3), () => tuft("#8f8a3a", "#e6d47c", 4, 0.16), () => tuft("#a2943f", "#f0dd8c", 8, 0.34), () => tuft("#8f8a3a", "#e6d47c", 6, 0.26), () => tuft("#9a8f40", "#ead884", 5, 0.2), termites], [() => tuft("#6d8436", "#c6cf6a"), () => tuft("#7d8c3a", "#d6d677", 7, 0.3), () => tuft("#8f9a40", "#e0de86", 9, 0.36), () => tuft("#6d8436", "#c6cf6a", 5, 0.2), () => tuft("#7d8c3a", "#d6d677", 6, 0.26), () => tuft("#5d7a30", "#b6c85a"), bones], [() => tuft("#a2943f", "#f0dd8c", 4, 0.18)]],
    decorChance: [0.3, 0.34, 0.1],
  };
};
