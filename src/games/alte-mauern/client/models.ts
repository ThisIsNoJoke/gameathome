// src/games/alte-mauern/client/models.ts — Gegner der vier Lande, Türme aus altem Stein, Ruinen und Landschaften
import { Model, type Opt, Part } from "../../../kit/burg/client/geo";
import { boulder, goldVein, leafy, mineHouse, pine, tuft } from "../../../kit/burg/client/parts";
import { type Muscle, sculpt } from "../../../kit/burg/client/sculpt";
import type { Theme } from "../../../kit/burg/client/stage";

type V3 = [number, number, number];
const scaled = (m: Model, s: number): Model => { const g = m.build(), p = g.getAttribute("position"), a = g.getAttribute("aPart"); for (let i = 0; i < p.count; i++) { p.setXYZ(i, p.getX(i) * s, p.getY(i) * s, p.getZ(i) * s); a.setXYZW(i, a.getX(i) * s, a.getY(i) * s, a.getZ(i) * s, a.getW(i)); } return Object.assign(new Model(), { build: () => g }); };
const both = (f: (s: number) => void) => { f(1); f(-1); };

// ---------- Gegner ----------
function slime(r: number, drops: number): Model {
  const head: Opt = { part: Part.Head, pivot: [0, 0, 0] }, m = new Model().ball(r, "#4f8f3a", 0, r * 0.62, 0, { ...head, top: "#a8dc5c", s: [1.1, 0.8, 1], glow: 0.12 }).ball(r * 0.62, "#3c7431", -r * 0.55, r * 0.34, 0, { ...head, top: "#7fbf48", s: [1.3, 0.7, 1.1] }).cyl(r * 1.05, r * 1.35, 0.06, 14, "#3c7431", -r * 0.1, 0.03, 0);
  both((s) => { m.ball(r * 0.24, "#f4f7dc", r * 0.72, r * 0.95, s * r * 0.4, head).ball(r * 0.13, "#1b2412", r * 0.92, r * 0.97, s * r * 0.41, head); });
  for (let i = 0; i < drops; i++) m.ball(r * (0.16 + (i % 3) * 0.05), "#c8f07a", Math.sin(i * 2.4) * r * 0.6, r * (1.05 + (i % 2) * 0.16), Math.cos(i * 2.4) * r * 0.5, { ...head, glow: 0.35 });
  return drops ? m.rod([-r * 0.2, r * 1.2, r * 0.1], [-r * 0.45, r * 1.85, r * 0.15], 0.02, 0.014, "#5d6d32", head).ball(r * 0.2, "#7c5a34", -r * 0.46, r * 2, r * 0.15, { ...head, s: [0.6, 1.3, 0.6] }) : m;
}
function wolf(): Model {
  const l: Muscle[] = [], c = "#8ea3b8", head = { part: Part.Head, pivot: [0.36, 0.62, 0] as V3 };
  const add = (a: V3, b: V3, ra: number, rb: number, o: Partial<Muscle> = {}) => l.push({ a, b, r: [ra, rb], c, ...o });
  add([0.3, 0.6, 0], [0, 0.6, 0], 0.21, 0.17); add([0, 0.6, 0], [-0.36, 0.6, 0], 0.16, 0.15); add([0.3, 0.68, 0], [0.5, 0.82, 0], 0.17, 0.12, head);
  add([0.5, 0.82, 0], [0.64, 0.82, 0], 0.135, 0.1, head); add([0.64, 0.79, 0], [0.86, 0.74, 0], 0.075, 0.048, head); add([-0.44, 0.64, 0], [-0.74, 0.46, 0], 0.06, 0.1, { part: Part.Tail, pivot: [-0.44, 0.64, 0] }); add([-0.74, 0.46, 0], [-0.92, 0.4, 0], 0.09, 0.02, { part: Part.Tail, pivot: [-0.44, 0.64, 0], c: "#dfe9f2" });
  both((s) => { for (const [x, p] of [[0.27, s > 0 ? Part.LegA : Part.LegB], [-0.34, s > 0 ? Part.LegB : Part.LegA]] as [number, Part][]) { const o = { part: p, pivot: [x, 0.55, 0] as V3 }; add([x, 0.52, s * 0.11], [x + (x < 0 ? -0.07 : 0.02), 0.26, s * 0.12], 0.1, 0.048, o); add([x + (x < 0 ? -0.07 : 0.02), 0.26, s * 0.12], [x + 0.03, 0.05, s * 0.12], 0.045, 0.042, o); } });
  const m = new Model().skin(sculpt(l, { cell: 0.048, blend: 0.03, belly: "#e3edf5", back: "#5e7388", shag: 0.018 }));
  both((s) => { m.cone(0.06, 0.19, 5, "#5e7388", 0.49, 0.99, s * 0.085, { ...head, rot: [s * 0.2, 0, 0.15], s: [0.6, 1, 1] }).ball(0.026, "#9ff0ff", 0.66, 0.87, s * 0.07, { ...head, glow: 1 }).cone(0.014, 0.06, 4, "#ffffff", 0.82, 0.69, s * 0.035, { ...head, rot: [3.14, 0, 0] }); });
  m.ball(0.034, "#20262c", 0.9, 0.755, 0, head); for (let i = 0; i < 5; i++) m.cone(0.05, 0.2 - i * 0.02, 4, "#c9f0ff", 0.32 - i * 0.14, 0.86 - i * 0.03, 0, { rot: [0, 0, 0.5], glow: 0.3 });
  return scaled(m, 0.92);
}
/** Zweibeiner: Troll und König teilen sich die Statur */
function brute(o: { skin: string; back: string; belly: string; shag: number; scale: number; cell: number; extra: (m: Model, head: Opt, arm: (s: number) => Opt) => void; eye: string }): Model {
  const l: Muscle[] = [], head = { part: Part.Head, pivot: [0.12, 1.42, 0] as V3 }, arm = (s: number) => ({ part: s > 0 ? Part.Arm : Part.ArmOff, pivot: [0.02, 1.34, s * 0.42] as V3 });
  const add = (a: V3, b: V3, ra: number, rb: number, q: Partial<Muscle> = {}) => l.push({ a, b, r: [ra, rb], c: o.skin, ...q });
  add([-0.04, 0.72, 0], [0.02, 1.0, 0], 0.32, 0.36, { wide: 1.15 }); add([0.02, 1.02, 0], [0.04, 1.3, 0], 0.37, 0.34, { wide: 1.3 }); add([-0.1, 1.38, 0], [-0.12, 1.3, 0], 0.26, 0.28, { wide: 1.3 });
  add([0.14, 1.46, 0], [0.26, 1.56, 0], 0.19, 0.2, head); add([0.3, 1.47, 0], [0.42, 1.43, 0], 0.15, 0.12, { ...head, wide: 1.2 });
  both((s) => {
    const A = arm(s), L = { part: s > 0 ? Part.LegA : Part.LegB, pivot: [0, 0.72, 0] as V3 };
    add([0.02, 1.34, s * 0.42], [0.1, 0.94, s * 0.56], 0.19, 0.13, A); add([0.1, 0.94, s * 0.56], [0.24, 0.6, s * 0.55], 0.135, 0.15, A); add([0.25, 0.56, s * 0.55], [0.3, 0.48, s * 0.54], 0.15, 0.12, A);
    add([0, 0.66, s * 0.2], [0.03, 0.36, s * 0.24], 0.2, 0.14, L); add([0.03, 0.36, s * 0.24], [0.02, 0.1, s * 0.24], 0.13, 0.13, L); add([0.02, 0.09, s * 0.24], [0.17, 0.07, s * 0.25], 0.12, 0.08, L);
  });
  const m = new Model().skin(sculpt(l, { cell: o.cell, blend: 0.05, belly: o.belly, back: o.back, shag: o.shag }));
  both((s) => { m.ball(0.036, o.eye, 0.43, 1.6, s * 0.09, { ...head, glow: 1 }); });
  o.extra(m, head, arm);
  return scaled(m, o.scale);
}
const troll = () => brute({ skin: "#6f93ad", back: "#8fb4c9", belly: "#c6dbe6", shag: 0.022, scale: 0.98, cell: 0.066, eye: "#ffe08a", extra(m, h, arm) {
  both((s) => { m.horn([0.34, 1.4, s * 0.15], [0.35, 1, s * 0.2], [-0.2, 0.3, 0], 0.24, 0.045, "#d9cfae", "#fff8e0", h).horn([0.18, 1.72, s * 0.13], [-0.1, 0.8, s * 0.9], [0.5, 0.5, 0], 0.34, 0.06, "#4d6475", "#cfeeff", h); for (const [x, y, z, r] of [[-0.16, 1.62, 0.3, 0.14], [-0.26, 1.5, 0.12, 0.17], [-0.02, 1.58, 0.44, 0.1]]) m.cone(r, r * 3.2, 5, "#b9ecff", x, y, s * z, { rot: [s * 0.5, 0, 0.5], glow: 0.35 }); });
  m.box(0.05, 0.05, 0.3, "#3b5060", 0.45, 1.67, 0, h).rod([0.28, 0.55, 0.54], [0.95, 0.95, 0.5], 0.06, 0.13, "#6b4c33", arm(1)).cone(0.08, 0.2, 5, "#cfeeff", 0.95, 1.1, 0.5, { ...arm(1), glow: 0.3 }).cone(0.07, 0.18, 5, "#cfeeff", 0.82, 0.78, 0.5, { ...arm(1), rot: [3.1, 0, 0], glow: 0.3 });
} });
const king = () => brute({ skin: "#77756f", back: "#8d8a80", belly: "#9a968a", shag: 0.03, scale: 1.78, cell: 0.058, eye: "#7ff0c8", extra(m, h, arm) {
  // Aus Trümmern gebaut: Mauerstücke als Schultern, Krone aus Zinnen, grünes Licht in den Fugen
  m.cyl(0.24, 0.22, 0.12, 10, "#c9a23c", 0.22, 1.77, 0, { ...h, glow: 0.12 }); for (let i = 0; i < 7; i++) { const a = (i / 7) * 6.283; m.cone(0.055, 0.26, 4, "#e6c25a", 0.22 + Math.cos(a) * 0.2, 1.93, Math.sin(a) * 0.2, { ...h, glow: 0.15 }); }
  both((s) => { m.brick(0.5, 0.26, 0.46, "#8f8b80", -0.02, 1.52, s * 0.5, { rot: [s * 0.25, 0, 0], jitter: 0.1 }); for (const x of [-0.16, 0.12]) m.brick(0.17, 0.17, 0.2, "#a5a092", x, 1.72, s * 0.56, { rot: [s * 0.25, 0, 0] }); m.box(0.03, 0.34, 0.035, "#4fe0ac", 0.4, 1.12, s * 0.14, { rot: [0, 0, s * 0.1], glow: 1.1 }).brick(0.26, 0.3, 0.3, "#6b6962", 0.22, 0.66, s * 0.56, { ...arm(s), rot: [0.1, 0.2, -0.3] }).ball(0.13, "#4d6b3a", -0.32, 1.28, s * 0.26, { top: "#86a85a", s: [0.7, 1, 1.2] }); });
  m.box(0.03, 0.035, 0.34, "#4fe0ac", 0.415, 1.04, 0, { glow: 1.1 }).rod([0.28, 0.5, 0.54], [1.0, 1.1, 0.5], 0.05, 0.05, "#5a4632", arm(1)).brick(0.3, 0.3, 0.62, "#8f8b80", 1.02, 1.14, 0.5, { ...arm(1), rot: [0, 0, 0.7], jitter: 0.12 }).box(0.32, 0.06, 0.64, "#c9a23c", 1.02, 1.14, 0.5, { ...arm(1), rot: [0, 0, 0.7] });
  for (let i = 0; i < 6; i++) m.brick(0.16, 0.34 + (i % 2) * 0.12, 0.13, "#5f4a5e", -0.38, 0.72 - (i % 2) * 0.05, -0.38 + i * 0.152, { rot: [0, 0, -0.14] });
} });
function legs(m: Model, n: number, color: string, span: number, y: number, len: number): void {
  for (let i = 0; i < n; i++) both((s) => { const x = (i / (n - 1) - 0.5) * len, p = (i + (s > 0 ? 1 : 0)) % 2 ? Part.LegA : Part.LegB, o: Opt = { part: p, pivot: [x, y, 0] }, k = (i / (n - 1) - 0.5) * 0.35; m.rod([x, y, s * span * 0.3], [x + k * 0.5, y + 0.12, s * span * 0.66], 0.045, 0.035, color, o).rod([x + k * 0.5, y + 0.12, s * span * 0.66], [x + k, 0.01, s * span], 0.035, 0.012, color, o); });
}
function beetle(): Model {
  const m = new Model(), h: Opt = { part: Part.Head, pivot: [0.3, 0.3, 0] }; legs(m, 3, "#3d2a1c", 0.55, 0.24, 0.5);
  m.ball(0.4, "#8a4a1e", -0.1, 0.34, 0, { top: "#e09a3c", s: [1.15, 0.78, 0.95] }).box(0.86, 0.02, 0.03, "#3d2313", -0.12, 0.655, 0).ball(0.26, "#5c3216", 0.34, 0.3, 0, { ...h, top: "#a8622a", s: [0.8, 0.85, 1.1] }).ball(0.16, "#3d2313", 0.54, 0.25, 0, { ...h, s: [1, 0.8, 1.15] });
  both((s) => { m.horn([0.62, 0.22, s * 0.1], [1, 0.2, s * 0.9], [0.6, 0, -s * 2.4], 0.32, 0.04, "#2c1a0e", "#c98a4a", h).ball(0.04, "#ffdf6a", 0.62, 0.34, s * 0.11, { ...h, glow: 0.8 }); for (const [x, z] of [[0.08, 0.2], [-0.2, 0.24], [-0.38, 0.14]]) m.ball(0.065, "#4d2a12", x, 0.58 - Math.abs(x + 0.1) * 0.25, s * z, { s: [1, 0.45, 1] }); });
  return m.horn([0.5, 0.36, 0], [0.8, 0.9, 0], [0.3, 0.2, 0], 0.34, 0.055, "#3d2313", "#e0aa62", h);
}
function scorpion(): Model {
  const m = new Model(), c = "#b5783a", d = "#7d4c22", tip = "#e9b668"; legs(m, 4, d, 0.72, 0.3, 0.7);
  for (let i = 0; i < 4; i++) m.ball(0.3 - i * 0.03, c, 0.24 - i * 0.22, 0.34, 0, { top: tip, s: [0.75, 0.62, 1.15 - i * 0.08] });
  const t: Opt = { part: Part.Head, pivot: [-0.5, 0.36, 0] }; let p: V3 = [-0.55, 0.38, 0]; for (let i = 0; i < 6; i++) { const a = 2.5 - i * 0.48, n: V3 = [p[0] + Math.cos(a) * 0.22, p[1] + Math.sin(a) * 0.22, 0]; m.rod(p, n, 0.1 - i * 0.008, 0.085 - i * 0.008, i % 2 ? c : d, t).ball(0.1 - i * 0.008, tip, ...n, t); p = n; }
  m.cone(0.07, 0.26, 6, "#3b2210", p[0] + 0.12, p[1] - 0.07, 0, { ...t, rot: [0, 0, -2.1] }).ball(0.045, "#8be04a", p[0] + 0.22, p[1] - 0.14, 0, { ...t, glow: 0.9 });
  both((s) => { const A: Opt = { part: s > 0 ? Part.Arm : Part.ArmOff, pivot: [0.35, 0.3, s * 0.25] }; m.rod([0.35, 0.32, s * 0.25], [0.62, 0.34, s * 0.52], 0.07, 0.06, d, A).ball(0.16, c, 0.78, 0.34, s * 0.5, { ...A, top: tip, s: [1.3, 0.7, 0.85] }).horn([0.9, 0.35, s * 0.56], [1, 0, s * 0.1], [0, 0, -s * 0.9], 0.3, 0.06, d, tip, A).horn([0.9, 0.35, s * 0.44], [1, 0, -s * 0.5], [0, 0, s * 0.9], 0.24, 0.05, d, tip, A).ball(0.035, "#ff5a3c", 0.45, 0.5, s * 0.08, { glow: 0.9 }); });
  return m;
}
function thorn(): Model {
  const m = new Model(), h: Opt = { part: Part.Head, pivot: [0.05, 0.72, 0] }, B = "#4b3a2c", G = "#5f7a2c";
  both((s) => { const L: Opt = { part: s > 0 ? Part.LegA : Part.LegB, pivot: [0, 0.42, s * 0.1] }, A: Opt = { part: s > 0 ? Part.Arm : Part.ArmOff, pivot: [0, 0.72, s * 0.18] }; m.rod([0, 0.44, s * 0.09], [0.05, 0.2, s * 0.15], 0.07, 0.05, B, L).rod([0.05, 0.2, s * 0.15], [0.02, 0, s * 0.14], 0.05, 0.065, B, L).rod([0, 0.72, s * 0.17], [0.1, 0.5, s * 0.34], 0.055, 0.045, B, A).rod([0.1, 0.5, s * 0.34], [0.32, 0.42, s * 0.32], 0.045, 0.03, B, A); for (const k of [-1, 0, 1]) m.cone(0.022, 0.16, 4, "#d9c79a", 0.38, 0.41 + k * 0.03, s * 0.32 + k * 0.045, { ...A, rot: [0, 0, -1.57] }); m.ball(0.04, "#ff7a3c", 0.17, 0.9, s * 0.07, { ...h, glow: 1 }); });
  m.cyl(0.17, 0.12, 0.42, 7, B, 0, 0.6, 0, { jitter: 0.2, top: "#6e5840" }).rock(0.18, B, 0.02, 0.88, 0, { ...h, top: "#7a6448", jitter: 0.2 });
  for (let i = 0; i < 9; i++) { const a = i * 2.4, r = 0.13; m.cone(0.03, 0.24, 4, "#d9c79a", Math.cos(a) * r - 0.05, 0.5 + (i % 4) * 0.12, Math.sin(a) * r * 1.3, { rot: [Math.sin(a) * 1.2, 0, -Math.cos(a) * 1.2] }); }
  for (const [x, y, z, r] of [[-0.04, 1.05, 0, 0.15], [-0.12, 0.98, 0.12, 0.11], [-0.12, 0.98, -0.12, 0.11]] as [number, number, number, number][]) m.rock(r, G, x, y, z, { ...h, top: "#a3c04e", jitter: 0.2 });
  return m.ball(0.05, "#d8345a", 0.06, 1.15, 0.08, h);
}
function raven(): Model {
  const m = new Model(), c = "#2f3038", t = "#565a6b"; m.ball(0.17, c, 0, 0, 0, { top: t, s: [1.6, 0.85, 0.9] }).ball(0.12, c, 0.3, 0.09, 0, { top: t }).cone(0.055, 0.2, 5, "#e0a23c", 0.48, 0.07, 0, { rot: [0, 0, -1.65] }).box(0.34, 0.03, 0.22, c, -0.36, 0.02, 0);
  both((s) => { const o: Opt = { part: s > 0 ? Part.WingR : Part.WingL, pivot: [0, 0.05, s * 0.1] }; m.box(0.32, 0.03, 0.36, c, 0, 0.06, s * 0.28, o).box(0.25, 0.028, 0.26, t, -0.03, 0.06, s * 0.56, o); for (let i = 0; i < 3; i++) m.box(0.07, 0.022, 0.26, c, 0.05 - i * 0.09, 0.06, s * (0.76 - i * 0.03), { ...o, rot: [0, s * (0.1 + i * 0.16), 0] }); m.ball(0.028, "#ff6a3c", 0.38, 0.13, s * 0.07, { glow: 1 }); });
  return m;
}
function ghost(): Model {
  const g = (c: string, top: string, glow: number): Opt => ({ top, glow, part: Part.Head, pivot: [0, 0, 0] }), m = new Model(); void g;
  m.cone(0.34, 0.8, 9, "#3d7f8c", -0.06, 0.02, 0, { top: "#c9fff2", glow: 0.35, rot: [0, 0, -0.16] }).ball(0.24, "#8fe3da", 0.04, 0.4, 0, { top: "#eafff9", glow: 0.35 }).ball(0.16, "#12303a", 0.15, 0.38, 0, { s: [0.9, 1.05, 0.95] });
  for (let i = 0; i < 5; i++) m.cone(0.09, 0.4, 5, "#2f6b78", -0.12 - (i % 2) * 0.1, -0.4, -0.24 + i * 0.12, { top: "#7fd6cf", glow: 0.25, rot: [3.14, 0, 0.35] });
  both((s) => { m.ball(0.036, "#f4ffb0", 0.28, 0.42, s * 0.065, { glow: 1.2 }); const A: Opt = { part: s > 0 ? Part.Arm : Part.ArmOff, pivot: [0, 0.16, s * 0.2] }; m.rod([0, 0.16, s * 0.2], [0.34, 0.1, s * 0.3], 0.09, 0.05, "#7fd6cf", { ...A, glow: 0.3 }).ball(0.065, "#dffff6", 0.38, 0.1, s * 0.3, { ...A, glow: 0.4 }); });
  return m;
}
export const MOBS: Record<string, () => Model> = { slime: () => slime(0.42, 5), blob: () => slime(0.25, 0), wolf, troll, beetle, scorpion, thorn, raven, ghost, king };

// ---------- Bauten ----------
const ST = "#a7a395", ST2 = "#87847a", DK = "#5d5c5e", SL = "#6e7686", W = "#7d5a3a", W2 = "#5a3f29", W3 = "#a37c50", IR = "#59626e", GOLD = "#e9bd4a", T: Opt = { part: Part.Turret, pivot: [0, 0, 0] };
const tone = (lv: number) => (lv < 2 ? [ST, ST2] : lv < 4 ? ["#98a0aa", "#757e8a"] : ["#6b7180", "#525866"]);
function wall(lv: number): Model {
  const m = new Model(), [a, b] = lv === 1 ? [ST, ST2] : tone(lv), h = 0.72 + lv * 0.13;
  if (lv === 0) { for (const [x, y, z, w, d, r] of [[-0.24, 0.14, -0.22, 0.5, 0.48, 0.1], [0.26, 0.15, -0.22, 0.48, 0.5, -0.06], [-0.25, 0.13, 0.26, 0.46, 0.46, -0.12], [0.24, 0.14, 0.26, 0.5, 0.46, 0.08], [0, 0.4, -0.2, 0.62, 0.42, 0.2], [0.02, 0.4, 0.24, 0.6, 0.42, -0.14], [-0.12, 0.63, 0.02, 0.46, 0.5, 0.3], [0.28, 0.61, 0, 0.3, 0.36, 0.1]]) m.brick(w, 0.25, d, (x + z) * 10 % 2 > 0 ? a : b, x, y, z, { rot: [0, r, 0], jitter: 0.12 }); return m.ball(0.12, "#5f7a3a", -0.3, 0.76, 0.08, { top: "#9ab860", s: [1.2, 0.5, 1] }); }
  for (let r = 0; r < 4; r++) { const y = (r + 0.5) * (h / 4); for (const [x, z, w, d] of r % 2 ? [[-0.25, 0, 0.485, 0.97], [0.25, 0, 0.485, 0.97]] : [[0, -0.25, 0.97, 0.485], [0, 0.25, 0.97, 0.485]]) m.brick(w, h / 4 - 0.014, d, (r + x * 4) % 2 ? a : b, x, y, z, { jitter: 0.12 }, 0.035); }
  m.brick(1.02, 0.09, 1.02, b, 0, h + 0.02, 0, {}, 0.03); for (const [x, z] of [[-0.34, -0.34], [0.34, -0.34], [-0.34, 0.34], [0.34, 0.34]]) m.brick(0.28, 0.24, 0.28, a, x, h + 0.18, z, {}, 0.035);
  if (lv >= 2) both((s) => { m.brick(0.16, h * 0.8, 0.1, b, 0, h * 0.4, s * 0.52).brick(0.1, h * 0.8, 0.16, b, s * 0.52, h * 0.4, 0); });
  if (lv >= 3) for (const y of [h * 0.3, h * 0.78]) m.box(1.015, 0.08, 1.015, lv > 3 ? GOLD : IR, 0, y, 0, { glow: lv > 3 ? 0.14 : 0 });
  if (lv > 3) for (const [x, z] of [[-0.34, -0.34], [0.34, -0.34], [-0.34, 0.34], [0.34, 0.34]]) m.ball(0.06, "#7ff0d8", x, h + 0.37, z, { glow: 1, s: [1, 1.5, 1] });
  return m;
}
/** Achteckiger Steinsockel mit Spitzbogen und Wimpelband in Spielerfarbe */
function plinth(m: Model, lv: number, h: number, r = 0.4): number {
  const top = h + lv * 0.11, [a, b] = tone(lv); m.cyl(r + 0.08, r + 0.13, 0.16, 8, b, 0, 0.08, 0, { rot: [0, 0.39, 0] }).cyl(r - 0.03, r + 0.05, top, 8, a, 0, top / 2, 0, { jitter: 0.16, rot: [0, 0.39, 0] }).cyl(r + 0.02, r + 0.02, 0.1, 8, "#ffffff", 0, top * 0.72, 0, { team: 1, rot: [0, 0.39, 0] });
  for (let i = 0; i < 4; i++) { const t = i * 1.571; m.box(0.04, 0.2, 0.1, "#26242a", Math.cos(t) * r, top * 0.42, Math.sin(t) * r, { rot: [0, -t, 0] }).cone(0.06, 0.1, 4, "#26242a", Math.cos(t) * r * 0.98, top * 0.42 + 0.14, Math.sin(t) * r * 0.98); if (lv > 1) { const q = t + 0.785; m.rod([Math.cos(q) * (r + 0.16), 0, Math.sin(q) * (r + 0.16)], [Math.cos(q) * r * 0.9, top * 0.6, Math.sin(q) * r * 0.9], 0.07, 0.045, b); } }
  if (lv > 2) m.cyl(r + 0.03, r + 0.03, 0.05, 8, lv > 3 ? GOLD : IR, 0, top * 0.62, 0, { rot: [0, 0.39, 0], glow: lv > 3 ? 0.15 : 0 });
  m.cyl(r + 0.11, r + 0.02, 0.12, 8, b, 0, top + 0.03, 0, { rot: [0, 0.39, 0] });
  return top + 0.09;
}
const crown = (m: Model, y: number, c: string, r = 0.43) => { for (let i = 0; i < 8; i++) { const a = i * 0.785; m.brick(0.15, 0.17, 0.15, c, Math.cos(a) * r, y + 0.07, Math.sin(a) * r, { rot: [0, -a, 0] }, 0.02); } };
const BUILDS: Record<string, (lv: number) => Model> = {
  wall,
  fire(lv) {
    const m = new Model(); m.cyl(0.98, 1.05, 0.14, 12, ST2, 0, 0.07, 0, { jitter: 0.1 }).cyl(0.76, 0.84, 0.14, 12, ST, 0, 0.2, 0, { jitter: 0.1 }).cyl(0.44, 0.34, 0.34, 10, DK, 0, 0.42, 0).cyl(0.48, 0.48, 0.08, 10, lv ? GOLD : IR, 0, 0.58, 0, { glow: lv ? 0.15 : 0 });
    const n = 4 + lv * 2; for (let i = 0; i < n; i++) { const a = (i / n) * 6.283 + 0.39, x = Math.cos(a) * 0.84, z = Math.sin(a) * 0.84; m.brick(0.18, 0.5 + lv * 0.18, 0.18, ST, x, 0.36 + lv * 0.09, z, { rot: [0, -a, 0] }).cone(0.12, 0.2, 4, "#ffffff", x, 0.72 + lv * 0.18, z, { team: 1, rot: [0, 0.785 - a, 0] }); }
    for (const [x, z, h, c] of [[0, 0, 0.75, "#ff7a1e"], [0.13, 0.08, 0.5, "#ffae2e"], [-0.14, 0.05, 0.55, "#ff9326"], [0.02, -0.13, 0.5, "#ffae2e"], [0, 0.02, 0.42, "#ffe27a"]] as [number, number, number, string][]) m.cone(0.15 + lv * 0.03, h * (1 + lv * 0.25), 6, c, x, 0.56 + (h * (1 + lv * 0.25)) / 2, z, { glow: 1.3, part: Part.Flame, pivot: [0, 0.56, 0] });
    return m;
  },
  bow(lv) { const m = new Model(), y = plinth(m, lv, 0.86), k = 1 + lv * 0.06; crown(m, y, tone(lv)[0]); m.rod([0, y, 0], [0, y + 0.26, 0], 0.06, 0.05, IR, T).brick(0.6 * k, 0.08, 0.11, W3, 0.06, y + 0.31, 0, T); both((s) => { m.rod([0.3 * k, y + 0.32, 0], [0.2, y + 0.34, s * 0.26 * k], 0.035, 0.028, lv > 2 ? GOLD : W, T).rod([0.2, y + 0.34, s * 0.25 * k], [0.02, y + 0.33, s * 0.38 * k], 0.028, 0.016, lv > 2 ? GOLD : W, T).rod([0.02, y + 0.33, s * 0.37 * k], [-0.2, y + 0.34, 0], 0.009, 0.009, "#eee6d0", T); }); return m.rod([-0.2, y + 0.38, 0], [0.42 * k, y + 0.38, 0], 0.015, 0.015, W3, T).cone(0.035, 0.11, 5, "#e6edf3", 0.46 * k, y + 0.38, 0, { ...T, rot: [0, 0, -1.57] }); },
  mortar(lv) { const m = new Model(), y = plinth(m, lv, 0.5, 0.43), k = 1 + lv * 0.08, x = 0.3 * k, h = 0.44 * k; crown(m, y, tone(lv)[0], 0.46); both((s) => { m.brick(0.3, 0.26, 0.08, W2, 0, y + 0.14, s * 0.22, T); }); m.ball(0.2 * k, DK, -0.04, y + 0.18, 0, T).rod([-0.04, y + 0.16, 0], [x, y + h, 0], 0.18 * k, 0.21 * k, "#4a4f5a", T, 12).rod([x - 0.05, y + h - 0.06, 0], [x + 0.02, y + h + 0.03, 0], 0.235 * k, 0.235 * k, lv > 2 ? GOLD : IR, T, 12).rod([x + 0.01, y + h + 0.02, 0], [x + 0.03, y + h + 0.045, 0], 0.15 * k, 0.15 * k, "#15151a", T, 10); for (let i = 0; i < 3; i++) m.ball(0.09, "#2c2f36", -0.33, y + 0.06 + (i > 1 ? 0.13 : 0), (i - 0.5) * 0.18 - (i > 1 ? 0.18 : 0)); return m; },
  frost(lv) { const m = new Model(), y = plinth(m, lv, 0.52), o: Opt = { part: Part.Float, pivot: [0, 0, 0], glow: 0.55 }, k = 1 + lv * 0.18; for (let i = 0; i < 4; i++) { const a = i * 1.571 + 0.785; m.horn([Math.cos(a) * 0.4, y, Math.sin(a) * 0.4], [Math.cos(a) * 0.3, 1, Math.sin(a) * 0.3], [-Math.cos(a) * 1.2, 0, -Math.sin(a) * 1.2], 0.42 * k, 0.07, tone(lv)[1], "#c8f0ff"); } m.cone(0.17 * k, 0.42 * k, 6, "#6fd0ff", 0, y + 0.5 * k, 0, { ...o, top: "#f2fdff" }).cone(0.17 * k, 0.26 * k, 6, "#4fb4ee", 0, y + 0.16 * k, 0, { ...o, rot: [3.1416, 0, 0] }); for (let i = 0; i <= lv + 1; i++) { const a = (i / (lv + 2)) * 6.283; m.add(new Model().cone(0.045, 0.16, 5, "#a8e6ff", 0, 0, 0).build(), "#a8e6ff", Math.cos(a) * 0.34, y + 0.34, Math.sin(a) * 0.34, o); } return m; },
  rune(lv) { const m = new Model(), c = "#9a7bff", [a, b] = tone(lv), h = 1.15 + lv * 0.16; m.cyl(0.46, 0.52, 0.16, 8, b, 0, 0.08, 0, { rot: [0, 0.39, 0], jitter: 0.1 }).cyl(0.42, 0.42, 0.06, 8, "#ffffff", 0, 0.19, 0, { team: 1, rot: [0, 0.39, 0] }).cyl(0.17, 0.3, h, 5, a, 0, 0.18 + h / 2, 0, { jitter: 0.2, rot: [0, 0.3, 0.02] }); for (let i = 0; i < 5; i++) { const t = i * 1.2566 + 0.93, y = 0.42 + (i % 3) * 0.28; for (const [q, r] of [[0.08, 0.6], [-0.08, -0.6]]) m.box(0.03, 0.2, 0.045, c, Math.cos(t) * (0.3 - y * 0.085), y + q, Math.sin(t) * (0.3 - y * 0.085), { rot: [r, -t, 0], glow: 1.3 }); } const o: Opt = { part: Part.Float, pivot: [0, 0, 0] }; m.rock(0.13 + lv * 0.025, "#c9b8ff", 0, h + 0.42, 0, { ...o, glow: 1 }); for (let i = 0; i < 2 + lv; i++) { const t = (i / (2 + lv)) * 6.283; m.rock(0.075, b, Math.cos(t) * 0.32, h + 0.3, Math.sin(t) * 0.32, { ...o, jitter: 0.2 }); } return lv > 2 ? m.cyl(0.22, 0.22, 0.05, 8, GOLD, 0, h + 0.13, 0, { glow: 0.2 }) : m; },
  kettle(lv) { const m = new Model(), y = plinth(m, lv, 0.34, 0.42), k = 1 + lv * 0.1, g = "#8be04a"; for (let i = 0; i < 3; i++) { const a = i * 2.094 + 0.5; m.rod([Math.cos(a) * 0.42, y, Math.sin(a) * 0.42], [0, y + 1.02 * k, 0], 0.035, 0.03, W2); } m.ball(0.06, IR, 0, y + 1.02 * k, 0).rod([0, y + 1 * k, 0], [0, y + 0.5 * k, 0], 0.012, 0.012, IR).ball(0.3 * k, "#3a3d45", 0, y + 0.34 * k, 0, { s: [1, 0.82, 1] }).cyl(0.29 * k, 0.29 * k, 0.07, 12, lv > 1 ? GOLD : IR, 0, y + 0.5 * k, 0).cyl(0.24 * k, 0.24 * k, 0.04, 12, g, 0, y + 0.535 * k, 0, { glow: 0.9 }); for (let i = 0; i < 4 + lv; i++) m.ball(0.05 + (i % 2) * 0.025, "#c9ff8a", Math.cos(i * 2.4) * 0.14 * k, y + (0.58 + (i % 3) * 0.1) * k, Math.sin(i * 2.4) * 0.14 * k, { glow: 0.9, part: Part.Flame, pivot: [0, y + 0.5 * k, 0] }); return m; },
  bolt(lv) { const m = new Model(), y = plinth(m, lv, 1.06), k = 1 + lv * 0.09; crown(m, y, tone(lv)[0]); m.cyl(0.14, 0.18, 0.22, 8, IR, 0, y + 0.11, 0, T).brick(1.0 * k, 0.12, 0.2, W2, 0.05, y + 0.28, 0, T).brick(0.16, 0.2, 0.34, IR, 0.36 * k, y + 0.3, 0, T); both((s) => { m.rod([0.36 * k, y + 0.34, s * 0.1], [0.14, y + 0.38, s * 0.62 * k], 0.06, 0.03, lv > 2 ? GOLD : IR, T).rod([0.14, y + 0.38, s * 0.61 * k], [-0.36, y + 0.38, 0], 0.013, 0.013, "#eee6d0", T); }); return m.rod([-0.36, y + 0.4, 0], [0.64 * k, y + 0.4, 0], 0.03, 0.03, W3, T).cone(0.07, 0.24, 6, lv > 1 ? "#9ff0e0" : "#e6edf3", 0.74 * k, y + 0.4, 0, { ...T, rot: [0, 0, -1.57], glow: lv > 1 ? 0.5 : 0 }).cyl(0.13, 0.13, 0.05, 10, W3, -0.36, y + 0.28, 0.14, { ...T, rot: [1.57, 0, 0] }); },
  shop() {
    const m = new Model(); m.brick(1.84, 0.14, 1.76, ST2, 0, 0.07, 0).brick(1.5, 0.78, 1.3, "#b3aa96", -0.05, 0.5, 0, { jitter: 0.1 }).roof(1.72, 1.66, 0.86, "#f0ece6", -0.05, 0.88, 0, { team: 0.85 }); for (const [x, z] of [[-0.82, -0.68], [0.72, -0.68], [-0.82, 0.68], [0.72, 0.68]]) m.brick(0.2, 0.98, 0.2, ST, x, 0.5, z).cone(0.14, 0.26, 4, SL, x, 1.1, z, { rot: [0, 0.785, 0] });
    both((s) => { m.box(0.05, 0.3, 0.2, "#ffd27a", 0.72, 0.56, s * 0.42, { glow: 0.6 }).cone(0.14, 0.16, 4, "#ffd27a", 0.715, 0.78, s * 0.42, { glow: 0.6, s: [0.2, 1, 1], rot: [0, 0.785, 0] }); }); m.box(0.06, 0.56, 0.34, W2, 0.72, 0.42, 0).cyl(0.2, 0.2, 0.05, 14, GOLD, 0.82, 1.2, 0, { rot: [0, 0, 1.571], glow: 0.15 }).brick(0.28, 1.2, 0.28, ST2, -0.52, 1.25, -0.34).ball(0.1, "#8a7bff", -0.52, 1.88, -0.34, { glow: 1, part: Part.Flame, pivot: [-0.52, 1.84, -0.34] });
    return m.brick(0.3, 0.2, 0.18, IR, 0.5, 0.4, 0.98).brick(0.2, 0.3, 0.14, W2, 0.5, 0.15, 0.98);
  },
  mine: (lv) => mineHouse(lv, "#7f7d78", "#efe9dc"),
  saw(lv) {
    const m = new Model(), P: V3 = [-0.25, 0.55, -0.1]; m.brick(1.86, 0.12, 1.86, ST2, 0, 0.06, 0, { jitter: 0.08 }); for (const [x, z] of [[-0.78, -0.76], [0.14, -0.76], [-0.78, 0.56], [0.14, 0.56]]) m.brick(0.18, 0.95, 0.18, ST, x, 0.55, z); m.roof(1.24, 1.66, 0.62, "#efe9dc", -0.32, 1.0, -0.1, { team: 0.8 }).brick(1, 0.34, 0.46, W, -0.3, 0.32, -0.1).cyl(0.36 + lv * 0.05, 0.36 + lv * 0.05, 0.03, 18, "#dfe6ec", ...P, { rot: [1.571, 0, 0], part: Part.Roll, pivot: P });
    for (let i = 0; i < 12; i++) { const a = (i / 12) * 6.283, R = 0.38 + lv * 0.05; m.box(0.08, 0.08, 0.03, "#aab6c0", P[0] + Math.cos(a) * R, P[1] + Math.sin(a) * R, P[2], { rot: [0, 0, a + 0.6], part: Part.Roll, pivot: P }); } for (let i = 0; i < 3 + lv * 2; i++) m.cyl(0.11, 0.11, 0.85, 8, i % 2 ? W3 : W, 0.54 + (i % 3) * 0.18 + (i > 2 ? 0.08 : 0), 0.22 + Math.floor(i / 3) * 0.19, 0.42, { rot: [1.571, 0, 0] }); return m;
  },
  quarry(lv) {
    const m = new Model(); m.brick(1.86, 0.12, 1.86, ST2, 0, 0.06, 0, { jitter: 0.08 }); const P: V3 = [-0.3, 1.42, -0.3], o: Opt = { part: Part.Spin, pivot: P }; m.rod([-0.3, 0.1, -0.3], [-0.3, 1.5, -0.3], 0.1, 0.07, W2).rod([-0.75, 1.3, -0.3], [0.62, 1.52, -0.3], 0.05, 0.045, W, o).rod([0.58, 1.5, -0.3], [0.58, 0.92, -0.3], 0.012, 0.012, "#eee6d0", o).brick(0.3, 0.26, 0.3, ST, 0.58, 0.8, -0.3, o).brick(0.26, 0.24, 0.26, IR, -0.68, 1.22, -0.3, o);
    const n = 3 + lv * 2; for (let i = 0; i < n; i++) m.brick(0.36, 0.24, 0.3, i % 2 ? ST : "#bbb6a6", 0.3 + (i % 2) * 0.4, 0.24 + Math.floor(i / 4) * 0.25, 0.35 + (Math.floor(i / 2) % 2) * 0.36, { rot: [0, i * 0.13, 0], jitter: 0.1 }); m.roof(0.8, 0.9, 0.36, "#efe9dc", -0.42, 0.62, 0.5, { team: 0.8 }); for (const [x, z] of [[-0.74, 0.14], [-0.1, 0.14], [-0.74, 0.84], [-0.1, 0.84]]) m.rod([x, 0.1, z], [x, 0.64, z], 0.04, 0.04, W2); return m.brick(0.4, 0.3, 0.34, ST, -0.42, 0.27, 0.5);
  },
  hut(lv) {
    const m = new Model(); m.cyl(0.74, 0.84, 0.7, 10, "#b8ae98", 0, 0.35, 0, { jitter: 0.12 }).cyl(0.78, 0.78, 0.08, 10, "#ffffff", 0, 0.62, 0, { team: 1 }).cone(1, 1.05, 10, SL, 0, 1.2, 0, { top: "#a4aec0", jitter: 0.14 }).box(0.07, 0.5, 0.36, W2, 0.78, 0.3, 0).ball(0.07, GOLD, 0, 1.76, 0, { glow: 0.2 });
    for (let i = 0; i <= lv; i++) m.brick(0.28, 0.2, 0.22, i % 2 ? ST : "#c2bcaa", -0.5 + i * 0.3, 0.1, 0.9, { rot: [0, i * 0.4, 0] }); return m.rod([0.88, 0, 0.42], [0.88, 0.95, 0.42], 0.03, 0.03, W2).rod([0.9, 0.72, 0.42], [0.9, 1.02, 0.6], 0.025, 0.025, W3).brick(0.1, 0.1, 0.24, IR, 0.9, 1.03, 0.6, { rot: [-0.55, 0, 0] });
  },
};
export const buildModel = (id: string, lv: number): Model => BUILDS[id](lv);
/** Kiste in einer Ruine, in der noch niemand wohnt, und der leere Platz fürs Herdfeuer */
export const MORE: Record<string, () => Model> = {
  chest: () => { const m = new Model().brick(0.62, 0.3, 0.44, W, 0, 0.16, 0).cyl(0.22, 0.22, 0.62, 10, W3, 0, 0.3, 0, { rot: [0, 0, 1.571] }); for (const x of [-0.24, 0, 0.24]) m.box(0.06, 0.34, 0.46, GOLD, x, 0.17, 0, { glow: 0.15 }).cyl(0.23, 0.23, 0.06, 10, GOLD, x, 0.3, 0, { rot: [0, 0, 1.571], glow: 0.15 }); return m.brick(0.12, 0.14, 0.05, "#fff0b0", 0, 0.28, 0.24, { glow: 0.5 }); },
  hearth: () => { const m = new Model().cyl(0.98, 1.05, 0.1, 12, ST2, 0, 0.05, 0, { jitter: 0.14 }); for (let i = 0; i < 9; i++) { const a = (i / 9) * 6.283; m.brick(0.3, 0.2, 0.24, ST, Math.cos(a) * 0.72, 0.17, Math.sin(a) * 0.72, { rot: [0, -a, 0.1 * (i % 3)], jitter: 0.1 }); } return m.cyl(0.55, 0.55, 0.05, 10, "#3a3532", 0, 0.12, 0).rod([-0.3, 0.2, -0.1], [0.3, 0.2, 0.15], 0.06, 0.05, "#2e241d").rod([-0.2, 0.22, 0.25], [0.15, 0.22, -0.3], 0.055, 0.05, "#392c22"); },
  gate: () => { const m = new Model(); both((s) => { m.brick(0.6, 2.4, 0.6, DK, 0, 1.2, s * 1.35, { jitter: 0.14 }).brick(0.74, 0.3, 0.74, "#494a50", 0, 0.15, s * 1.35).horn([0, 2.3, s * 1.35], [0, 1, -s * 0.5], [0, -0.2, -s * 1.6], 1.5, 0.3, DK, "#2f2f38"); }); return m.cyl(1.1, 1.1, 0.08, 16, "#c43bff", 0, 1.15, 0, { rot: [0, 0, 1.571], glow: 0.9, top: "#4a1a7a" }); },
};

// ---------- Landschaft ----------
const willow = (k: number) => { const m = leafy(1.45 + k * 0.15, [[0, 0.95, 0, 0.5], [0.34, 0.82, 0.14, 0.36], [-0.32, 0.84, -0.1, 0.38]], "#3f5f3a", "#7f9a55", "#4d4234", 0.7); for (let i = 0; i < 11; i++) { const a = (i / 11) * 6.283, r = 0.5 + (i % 3) * 0.08; m.rod([Math.cos(a) * r, 1.3, Math.sin(a) * r], [Math.cos(a) * (r + 0.1), 0.55 + (i % 3) * 0.14, Math.sin(a) * (r + 0.1)], 0.055, 0.015, i % 2 ? "#5c7a46" : "#6f8c4e"); } return m; };
const dead = (c: string, h = 1.3) => { const m = new Model().rod([0, 0, 0], [0.08, h * 0.6, 0], 0.11, 0.07, c); for (const [x, y, z] of [[0.45, 1, 0.1], [-0.35, 1.05, 0.2], [0.05, 1.15, -0.38], [-0.15, 0.85, -0.3]]) m.rod([0.07, h * 0.52, 0], [x, h * y, z], 0.045, 0.012, c).rod([x * 0.6, h * y * 0.78, z * 0.6], [x * 0.9, h * (y + 0.16), z * 0.3], 0.02, 0.006, c); return m; };
const cactus = (k: number) => { const m = new Model(), c = "#4d7a42", t = "#8db05a"; m.cyl(0.15, 0.17, 1.2 + k * 0.2, 9, c, 0, 0.6 + k * 0.1, 0, { top: t }).ball(0.15, t, 0, 1.2 + k * 0.2, 0); for (const [s, y] of k ? [[1, 0.6], [-1, 0.8]] : [[1, 0.7]]) m.rod([0, y, 0], [s * 0.34, y + 0.06, 0], 0.09, 0.09, c, {}, 8).rod([s * 0.34, y, 0], [s * 0.34, y + 0.42, 0], 0.095, 0.085, c, { top: t }, 8).ball(0.085, t, s * 0.34, y + 0.42, 0); return m.ball(0.06, "#ff7a8c", 0.05, 1.34 + k * 0.2, 0.03); };
const bramble = (k: number) => { const m = new Model(), c = "#43302c"; for (let i = 0; i < 5; i++) { const a = i * 1.257 + k, r = 0.3 + (i % 2) * 0.12; m.horn([Math.cos(a) * r, 0, Math.sin(a) * r], [Math.cos(a) * 0.5, 1, Math.sin(a) * 0.5], [-Math.cos(a + 0.6) * 2, 0.1, -Math.sin(a + 0.6) * 2], 1.5 + (i % 3) * 0.2, 0.09, c, "#7a4f4a"); for (let j = 1; j < 4; j++) m.cone(0.03, 0.16, 4, "#c9a98a", Math.cos(a) * (r + 0.1), j * 0.3, Math.sin(a) * (r + 0.1), { rot: [Math.sin(a) * 1.3, 0, -Math.cos(a) * 1.3] }); } for (const [x, y, z, r] of [[0.1, 1.05, 0.1, 0.34], [-0.25, 0.8, -0.15, 0.28], [0.2, 0.7, -0.25, 0.26]] as [number, number, number, number][]) m.rock(r, "#3c4a2c", x, y, z, { top: "#6f8040", jitter: 0.2, s: [1, 0.75, 1] }); return m.ball(0.06, "#c42a4a", 0.25, 1.1, 0.3).ball(0.055, "#c42a4a", -0.3, 0.95, 0.1); };
const mush = () => { const m = new Model(); for (const [x, z, h] of [[0, 0, 0.26], [0.14, 0.08, 0.17], [-0.1, 0.1, 0.14]]) m.cyl(0.025, 0.035, h, 5, "#e6dcc4", x, h / 2, z).ball(0.09, "#7f4fa8", x, h, z, { top: "#c38ae6", s: [1, 0.6, 1], glow: 0.25 }); return m; };
const reed = () => { const m = tuft("#4f6238", "#93a558", 6, 0.4); return m.rod([0.03, 0, 0], [0.06, 0.52, 0.02], 0.01, 0.008, "#6d7a3c").cyl(0.028, 0.028, 0.14, 6, "#6b4426", 0.06, 0.54, 0.02); };
const skull = () => new Model().ball(0.11, "#e9dfc8", 0, 0.08, 0, { s: [1.2, 0.9, 1] }).ball(0.03, "#2a2320", 0.1, 0.1, 0.05).ball(0.03, "#2a2320", 0.1, 0.1, -0.05).rod([-0.25, 0.03, 0.2], [0.05, 0.04, 0.28], 0.02, 0.02, "#e9dfc8");
const ruin = (kind: number): Model => {
  const m = new Model(), h = [1.25, 1.05, 0.8, 1.35][kind], n = 4; for (let r = 0; r < n; r++) { if (kind === 2 && r === n - 1) break; const y = (r + 0.5) * (h / n); for (const [x, z, w, d] of r % 2 ? [[-0.25, 0, 0.5, 1], [0.25, 0, 0.5, 1]] : [[0, -0.25, 1, 0.5], [0, 0.25, 1, 0.5]]) { if (r === n - 1 && kind === 1 && x + z > 0) continue; m.brick(w, h / n - 0.01, d, (r + x * 4 + z * 4) % 2 ? "#8f8b82" : "#7a776f", x, y, z, { jitter: 0.16 }, 0.03); } }
  if (kind === 0) for (const [x, z] of [[-0.3, -0.3], [0.3, 0.3], [-0.3, 0.3]]) m.brick(0.32, 0.26, 0.32, "#98948a", x, h + 0.12, z, { jitter: 0.1 }, 0.04);
  if (kind === 2) m.brick(0.4, 0.2, 0.3, "#98948a", -0.2, h * 0.84, 0.2, { rot: [0, 0.5, 0.15] });
  if (kind === 3) both((s) => { m.box(0.3, 0.5, 0.06, "#23222a", 0, h * 0.5, s * 0.5).box(0.06, 0.5, 0.3, "#23222a", s * 0.5, h * 0.5, 0); });
  // Moos und Efeu, damit es alt aussieht
  return m.ball(0.2, "#4d6b3a", 0.24, h * (kind === 2 ? 0.74 : 0.99), -0.22, { top: "#86a85a", s: [1.3, 0.32, 1.1] }).ball(0.16, "#4d6b3a", -0.48, h * 0.5, 0.2, { top: "#7c9c50", s: [0.25, 1.5, 1] }).ball(0.13, "#4d6b3a", 0.2, h * 0.36, 0.49, { top: "#7c9c50", s: [1.2, 1.5, 0.25] });
};
const pillar = () => { const m = new Model().brick(0.66, 0.16, 0.66, "#8f8b82", 0, 0.08, 0).cyl(0.23, 0.26, 1.5, 10, "#b5b0a2", 0, 0.9, 0, { jitter: 0.1 }); for (const y of [0.55, 1.05]) m.cyl(0.255, 0.255, 0.03, 10, "#8f8b82", 0, y, 0); return m.brick(0.6, 0.16, 0.6, "#a19c8e", 0.02, 1.7, 0, { rot: [0.05, 0.1, 0.06] }).ball(0.16, "#4d6b3a", 0.1, 1.8, 0.05, { top: "#86a85a", s: [1.3, 0.4, 1.2] }); };
const debris = () => { const m = new Model(); for (const [x, y, z, w, a] of [[-0.18, 0.13, -0.15, 0.4, 0.4], [0.2, 0.12, 0.08, 0.36, -0.3], [-0.08, 0.11, 0.26, 0.32, 0.9], [0.04, 0.32, -0.02, 0.32, 1.3], [0.3, 0.09, -0.28, 0.24, 0.2]]) m.brick(w, w * 0.62, w * 0.72, y > 0.3 ? "#b3ae9f" : "#99958a", x, y, z, { rot: [a * 0.2, a, a * 0.25], jitter: 0.16 }); return m.cyl(0.13, 0.13, 0.36, 8, "#b5b0a2", -0.28, 0.13, 0.1, { rot: [1.571, 0, 0.7] }); };

export const theme = (style: string): Theme => {
  const high = style === "hochland", flood = style === "flut";
  return {
    sky: flood ? "#a9bdc6" : high ? "#c9cfe0" : "#bccbc9", haze: [16, 58], sun: high ? "#fff0d8" : "#ffe9c8", sunPower: 2.7, air: "#cfdcff", earth: "#6f6a58", airPower: 1.55, water: flood ? "#3f7f86" : "#3a7780",
    soil: [["#5f6f3a", "#7f8a4a"], ["#eef3f8", "#ffffff"], ["#d9b06c", "#e8c888"], ["#54602f", "#6f7238"], ["#8f9866", "#a8ab78"]],
    rock: ["#5f6156", "#8b97a6", "#b07f50", "#5a5348", "#77756c"], mud: "#413c26", road: "#a39a84", hill: [["#748048", "#8d9656"], ["#c6d3e0", "#e3ecf4"], ["#c4945a", "#d6ac70"], ["#656a3a", "#7f8046"], ["#9ea676", "#b2b584"]], bed: "#6b6a4a",
    trees: [[() => willow(0), () => willow(1), () => dead("#5b5142")], [() => pine(1.7, "#2f5d55", "#4f8272", "#f4fafd"), () => pine(2.1, "#2b544f", "#48786b", "#f4fafd"), () => pine(1.3, "#34655a", "#568a78", "#eef6fb")], [() => cactus(0), () => cactus(1), () => dead("#a98a62", 1)], [() => bramble(0), () => bramble(1.4), () => leafy(1.5, [[0, 1, 0, 0.5], [0.3, 0.8, 0.2, 0.36], [-0.3, 0.84, -0.1, 0.38]], "#2f4426", "#61762f", "#3d2d26", 0.85)], [() => leafy(1.4, [[0, 1, 0, 0.48], [0.28, 0.82, 0.1, 0.34]], "#55793a", "#a3bd5c")]],
    rocks: [0, 1, 2].map((k) => () => boulder("#63656b", "#a2a4a6", k)), wall: [1, 0, 3, 2].map((k) => () => ruin(k)), prop: pillar, rubble: debris, vein: () => goldVein("#7f7d78"),
    decor: [[reed, () => tuft("#4f6238", "#93a558"), mush, () => tuft("#5f7040", "#a5b262", 7, 0.3)], [() => tuft("#8fa5b0", "#eef6fb", 4, 0.16), () => boulder("#9fb0c0", "#f4fafd", 1)].map((f, i) => (i ? () => scaled(f(), 0.3) : f)), [() => tuft("#a08a4a", "#e0cc88", 4, 0.2), skull, () => scaled(boulder("#b58452", "#e8c088", 2), 0.3)], [() => tuft("#4a5a2a", "#8a9a44", 6, 0.28), mush, () => tuft("#5a3a34", "#9a5a4a", 5, 0.3)], [() => tuft("#6f8a44", "#b9c878"), () => scaled(debris(), 0.6)]],
    decorChance: [0.36, 0.1, 0.13, 0.36, 0.16],
  };
};
