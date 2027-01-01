// src/games/nashornalarm/client/models.ts — Nashörner, Burg aus Holz und Stein, Savanne
import { Model, type Opt, Part } from "../../../kit/burg/client/geo";
import { boulder, goldVein, leafy, mineHouse, tuft } from "../../../kit/burg/client/parts";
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
const W = "#9a6a3c", W2 = "#7d5230", W3 = "#b98a55", STONE = "#a39a8c", STONE2 = "#8a8276", IRON = "#77838f", GOLD = "#ffc640", ROPE = "#d8c08a";
const log = (m: Model, x: number, z: number, h: number, r = 0.14, c = W) => m.cyl(r * 0.92, r, h, 8, c, x, h / 2, z, { jitter: 0.1 }).cone(r * 0.94, 0.2, 8, W3, x, h + 0.1, z);

function wall(lv: number): Model {
  const m = new Model();
  if (lv === 0) { for (const [x, z, h] of [[-0.3, -0.3, 0.86], [0.02, -0.32, 0.98], [0.33, -0.29, 0.84], [-0.32, 0.02, 0.95], [0.32, 0.03, 0.97], [-0.29, 0.33, 0.88], [0.03, 0.31, 0.93], [0.31, 0.32, 0.82], [0, 0, 1.06]]) log(m, x, z, h, 0.165, (x + z) % 0.2 > 0 ? W : W2); m.box(1, 0.07, 0.08, ROPE, 0, 0.55, 0.47).box(1, 0.07, 0.08, ROPE, 0, 0.55, -0.47).box(0.08, 0.07, 1, ROPE, 0.47, 0.55, 0).box(0.08, 0.07, 1, ROPE, -0.47, 0.55, 0); return m; }
  const c = [STONE, STONE, "#8f97a0", "#6e7782"][lv - 1], d = [STONE2, STONE2, "#7b838c", "#59626d"][lv - 1], h = 0.94 + lv * 0.1;
  // Quaderschichten im Verband
  for (let r = 0; r < 3; r++) { const y = (r + 0.5) * (h / 3), o = r % 2; for (const [x, z, w, e] of o ? [[-0.25, 0, 0.49, 0.98], [0.25, 0, 0.49, 0.98]] : [[0, -0.25, 0.98, 0.49], [0, 0.25, 0.98, 0.49]]) m.brick(w, h / 3 - 0.015, e, (r + x * 4 + z * 4) % 2 ? c : d, x, y, z, { jitter: 0.1 }, 0.045); }
  for (const [x, z] of [[-0.3, -0.3], [0.3, -0.3], [-0.3, 0.3], [0.3, 0.3]]) m.brick(0.34, 0.24, 0.34, c, x, h + 0.11, z, {}, 0.04);
  if (lv === 1) m.box(1, 0.1, 1, W2, 0, h * 0.66, 0, { s: [1.01, 1, 1.01] });
  if (lv >= 3) for (const y of [0.2, h * 0.62]) { m.box(1.03, 0.12, 1.03, lv === 4 ? GOLD : "#4b545e", 0, y, 0, { glow: lv === 4 ? 0.15 : 0 }); for (const s of [-1, 1]) for (const t of [-0.3, 0.3]) m.ball(0.04, "#dfe7ee", t, y, s * 0.52).ball(0.04, "#dfe7ee", s * 0.52, y, t); }
  if (lv === 4) for (const [x, z] of [[-0.3, -0.3], [0.3, -0.3], [-0.3, 0.3], [0.3, 0.3]]) m.cone(0.09, 0.26, 6, "#d8e2ea", x, h + 0.34, z);
  return m;
}
/** Unterbau eines Turms: je Stufe höher und fester */
function base(m: Model, lv: number, h: number): number {
  const top = h + lv * 0.1;
  if (lv < 2) { for (const [x, z] of [[-0.28, -0.28], [0.28, -0.28], [-0.28, 0.28], [0.28, 0.28]]) m.rod([x * 1.25, 0, z * 1.25], [x * 0.95, top, z * 0.95], 0.075, 0.06, W2); for (const s of [-1, 1]) m.rod([-0.34, 0.15, s * 0.34], [0.3, top * 0.85, s * 0.29], 0.035, 0.035, W3).rod([s * 0.34, 0.15, 0.34], [s * 0.29, top * 0.85, -0.3], 0.035, 0.035, W3); if (lv) m.brick(0.86, 0.3, 0.86, STONE, 0, 0.15, 0); }
  else { const c = lv > 2 ? "#87909a" : STONE; m.cyl(0.36, 0.46, top, 8, c, 0, top / 2, 0, { jitter: 0.14 }).cyl(0.47, 0.5, 0.16, 8, STONE2, 0, 0.08, 0); if (lv > 2) m.cyl(0.4, 0.41, 0.1, 8, lv > 3 ? GOLD : "#4b545e", 0, top * 0.66, 0, { glow: lv > 3 ? 0.15 : 0 }); for (const s of [0, 1.57, 3.14, 4.71]) m.box(0.05, 0.22, 0.1, "#2a2320", Math.cos(s) * 0.41, top * 0.45, Math.sin(s) * 0.41, { rot: [0, -s, 0] }); }
  m.brick(0.92, 0.1, 0.92, W, 0, top + 0.04, 0); for (const s of [-1, 1]) m.box(0.92, 0.16, 0.06, "#ffffff", 0, top + 0.15, s * 0.43, { team: 0.85 }).box(0.06, 0.16, 0.92, "#ffffff", s * 0.43, top + 0.15, 0, { team: 0.85 });
  return top + 0.09;
}
const TUR: Opt = { part: Part.Turret, pivot: [0, 0, 0] };
const BUILDS: Record<string, (lv: number) => Model> = {
  wall,
  sling(lv) { const m = new Model(), y = base(m, lv, 0.8), k = 1 + lv * 0.08; m.rod([0, y, 0], [0, y + 0.32 * k, 0], 0.05, 0.045, W2, TUR); for (const s of [-1, 1]) m.rod([0, y + 0.3 * k, 0], [0.05, y + 0.62 * k, s * 0.24 * k], 0.045, 0.032, W3, TUR).rod([0.05, y + 0.6 * k, s * 0.23 * k], [-0.28, y + 0.42 * k, 0], 0.016, 0.016, "#4a2b2b", TUR); m.ball(0.085 * k, "#8b8379", -0.28, y + 0.42 * k, 0, TUR); return m; },
  mud(lv) { const m = new Model(), y = base(m, lv, 0.66); m.cyl(0.33, 0.24, 0.36 + lv * 0.06, 10, W2, 0, y + 0.2, 0, TUR).cyl(0.34, 0.34, 0.05, 10, IRON, 0, y + 0.3, 0, TUR).cyl(0.27, 0.27, 0.05, 10, "#5a3b20", 0, y + 0.38 + lv * 0.05, 0, TUR).rod([0.1, y + 0.3, 0], [0.56, y + 0.52, 0], 0.11, 0.14, lv > 1 ? GOLD : IRON, TUR, 9).cyl(0.1, 0.1, 0.02, 8, "#3a2414", 0.57, y + 0.525, 0, { ...TUR, rot: [0, 0, -1.12] }); return m; },
  spear(lv) { const m = new Model(), y = base(m, lv, 1.05), k = 1 + lv * 0.09; m.brick(0.24, 0.2, 0.24, IRON, 0, y + 0.1, 0, TUR).brick(0.95 * k, 0.1, 0.14, W, 0.05, y + 0.27, 0, TUR); for (const s of [-1, 1]) m.rod([0.34 * k, y + 0.28, 0], [0.12, y + 0.3, s * 0.52 * k], 0.045, 0.025, lv > 1 ? IRON : W3, TUR).rod([0.12, y + 0.3, s * 0.51 * k], [-0.34, y + 0.3, 0], 0.012, 0.012, ROPE, TUR); m.rod([-0.34, y + 0.35, 0], [0.62 * k, y + 0.35, 0], 0.025, 0.025, W3, TUR).cone(0.06, 0.2, 6, lv > 2 ? GOLD : "#dfe8f0", 0.7 * k, y + 0.35, 0, { ...TUR, rot: [0, 0, -1.57] }); return m; },
  cata(lv) {
    const m = new Model(), k = 1 + lv * 0.05; m.brick(1.7, 0.16, 1.7, lv > 1 ? STONE : W2, 0, 0.08, 0); for (const [x, z] of [[-0.72, -0.72], [0.72, -0.72], [-0.72, 0.72], [0.72, 0.72]]) m.brick(0.3, 0.44 + lv * 0.08, 0.3, lv > 1 ? STONE2 : W, x, 0.24, z).cone(0.08, 0.2, 5, "#ffffff", x, 0.58 + lv * 0.08, z, { team: 1 });
    for (const s of [-1, 1]) { m.brick(1.3, 0.15, 0.13, W, 0, 0.42, s * 0.34, TUR).rod([0.28, 0.45, s * 0.34], [0.05, 1.06 * k, s * 0.3], 0.07, 0.055, W2, TUR).rod([-0.42, 0.45, s * 0.34], [0.02, 1.04 * k, s * 0.3], 0.055, 0.045, W2, TUR); for (const x of [-0.46, 0.46]) m.cyl(0.24, 0.24, 0.09, 12, W3, x, 0.34, s * 0.46, { ...TUR, rot: [1.571, 0, 0] }).cyl(0.07, 0.07, 0.12, 8, IRON, x, 0.34, s * 0.46, { ...TUR, rot: [1.571, 0, 0] }); }
    m.rod([0.03, 1.02 * k, -0.36], [0.03, 1.02 * k, 0.36], 0.05, 0.05, IRON, TUR).rod([0.32, 0.62, 0], [-0.72, 1.34 * k, 0], 0.06, 0.05, W3, TUR).cyl(0.2, 0.13, 0.13, 9, lv > 2 ? GOLD : IRON, -0.76, 1.4 * k, 0, TUR).rock(0.17, "#7d756c", -0.77, 1.52 * k, 0, TUR).brick(0.34, 0.34, 0.42, lv > 2 ? "#4b545e" : STONE2, 0.38, 0.6, 0, TUR);
    return m;
  },
  thorn(lv) {
    const m = new Model(), h = 0.6 + lv * 0.1; m.brick(0.98, h * 0.6, 0.98, lv > 1 ? STONE2 : "#6d5a3a", 0, h * 0.3, 0, { jitter: 0.1 });
    for (let i = 0; i < 12; i++) { const a = (i / 12) * 6.283 + 0.13, r = 0.42; m.rod([Math.cos(a) * r * 0.7, h * 0.35, Math.sin(a) * r * 0.7], [Math.cos(a) * 0.68, h * 0.66, Math.sin(a) * 0.68], 0.05, 0.006, lv > 2 ? "#dfe8f0" : lv > 1 ? IRON : W3); }
    for (const [x, z] of [[0, 0], [0.26, 0.2], [-0.24, 0.24], [0.2, -0.26], [-0.26, -0.18]]) m.cone(0.07, 0.5, 5, lv > 1 ? "#cfd9e2" : W3, x, h * 0.6 + 0.22, z);
    for (const [x, z, r] of [[0.3, 0, 0.16], [-0.1, 0.3, 0.17], [-0.3, -0.05, 0.16], [0.08, -0.3, 0.15]]) m.ball(r, "#4f6b2a", x, h * 0.58, z, { top: "#8aa648", s: [1, 0.7, 1] });
    return m;
  },
  mine: (lv) => mineHouse(lv, "#8d7863", "#c9a877"),
  saw(lv) {
    const m = new Model(); m.brick(1.84, 0.1, 1.84, "#a88355", 0, 0.05, 0);
    for (const [x, z] of [[-0.78, -0.78], [0.1, -0.78], [-0.78, 0.5], [0.1, 0.5]]) m.rod([x, 0, z], [x, 0.95, z], 0.065, 0.06, W2);
    m.roof(1.2, 1.7, 0.5, "#ece2d0", -0.34, 0.93, -0.14, { team: 0.8 }).brick(1.0, 0.36, 0.5, W, -0.3, 0.28, -0.14);
    m.cyl(0.36 + lv * 0.05, 0.36 + lv * 0.05, 0.03, 18, "#dfe6ec", -0.25, 0.52, -0.14, { rot: [1.571, 0, 0], part: Part.Roll, pivot: [-0.25, 0.52, -0.14] }); for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.283, R = 0.38 + lv * 0.05; m.box(0.07, 0.07, 0.03, "#b9c4cd", -0.25 + Math.cos(a) * R, 0.52 + Math.sin(a) * R, -0.14, { rot: [0, 0, a + 0.6], part: Part.Roll, pivot: [-0.25, 0.52, -0.14] }); }
    const n = 3 + lv * 2; for (let i = 0; i < n; i++) m.cyl(0.11, 0.11, 0.85, 8, i % 2 ? W3 : W, 0.52 + (i % 3) * 0.2 - (i > 2 ? -0.1 : 0) - (i > 4 ? 0.3 : 0), 0.2 + Math.floor(i / 3) * 0.19, 0.42, { rot: [1.571, 0, 0] });
    return m;
  },
  shop: () => {
    const m = new Model(); m.brick(1.8, 0.14, 1.7, STONE2, 0, 0.07, 0).brick(1.5, 0.8, 1.35, "#d9c29a", -0.05, 0.5, 0); for (const [x, z] of [[-0.8, -0.68], [0.7, -0.68], [-0.8, 0.68], [0.7, 0.68]]) m.brick(0.14, 0.9, 0.14, W2, x, 0.52, z); m.roof(1.8, 1.75, 0.72, "#efe6d6", -0.05, 0.92, 0, { team: 0.9 });
    m.box(0.05, 0.56, 0.4, W2, 0.72, 0.42, 0.28).box(0.05, 0.28, 0.3, "#ffd985", 0.72, 0.58, -0.3, { glow: 0.5 }).brick(0.3, 1.1, 0.3, STONE, -0.5, 1.25, -0.35).ball(0.1, "#ff8a3a", -0.5, 1.82, -0.35, { glow: 0.9, part: Part.Flame, pivot: [-0.5, 1.78, -0.35] });
    m.cyl(0.26, 0.26, 0.09, 8, IRON, 0.8, 1.16, 0, { rot: [0, 0, 1.571], part: Part.Body }); for (let i = 0; i < 8; i++) { const a = (i / 8) * 6.283; m.box(0.09, 0.1, 0.09, IRON, 0.8, 1.16 + Math.cos(a) * 0.28, Math.sin(a) * 0.28, { rot: [a, 0, 0] }); } return m.cyl(0.09, 0.09, 0.11, 8, GOLD, 0.8, 1.16, 0, { rot: [0, 0, 1.571] });
  },
  hut(lv) {
    const m = new Model(); m.cyl(0.78, 0.84, 0.66, 12, "#d6b98a", 0, 0.33, 0, { jitter: 0.06 }).cyl(0.8, 0.8, 0.07, 12, "#ffffff", 0, 0.58, 0, { team: 1 }).cone(1.06, 0.86, 12, "#c99c54", 0, 1.06, 0, { top: "#ead08c", jitter: 0.12 }).cyl(0.07, 0.09, 0.2, 6, W2, 0, 1.52, 0);
    m.box(0.06, 0.5, 0.36, "#3d291a", 0.79, 0.28, 0).rod([0.9, 0, 0.5], [0.9, 0.9, 0.5], 0.03, 0.03, W2).brick(0.05, 0.26, 0.34, W3, 0.92, 0.86, 0.5).box(0.03, 0.06, 0.2, "#d23b2a", 0.955, 0.86, 0.5).box(0.03, 0.2, 0.06, "#d23b2a", 0.955, 0.86, 0.5);
    for (let i = 0; i <= lv; i++) m.brick(0.24, 0.2, 0.24, W, -0.5 + i * 0.28, 0.1, 0.9).ball(0.07, GOLD, -0.5 + i * 0.28, 0.23, 0.9, { glow: lv > 1 ? 0.3 : 0 }); return m;
  },
  salt(lv) { const m = new Model(); m.cyl(0.42, 0.48, 0.16, 8, lv > 1 ? GOLD : STONE2, 0, 0.08, 0, { jitter: 0.1 }); for (const [x, z, h, r] of [[0, 0, 0.85, 0.24], [0.22, 0.14, 0.52, 0.16], [-0.2, 0.18, 0.44, 0.15], [-0.1, -0.24, 0.58, 0.16], [0.2, -0.16, 0.4, 0.13]]) m.cyl(r * 0.45, r, h * (1 + lv * 0.15), 6, "#f3d9e0", x, 0.14 + (h * (1 + lv * 0.15)) / 2, z, { top: "#ffffff", rot: [z * 0.6, x * 9, -x * 0.6], glow: 0.14 }); return m; },
};
export const buildModel = (id: string, lv: number): Model => BUILDS[id](lv);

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
