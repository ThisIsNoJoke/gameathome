// client/models.ts — Tiere, Feuerstellen und Kisten aus dem Baukasten. Blickrichtung ist +x, Boden ist y=0, 1 Einheit = 1 Kachel.
import * as THREE from "three";
import { Model, Part } from "./geo";
import { sculpt, type Muscle } from "./sculpt";

const WOOD = "#5e4128", STONE = "#6f747c", SNOW = "#e8eef7";
type P3 = [number, number, number];
/** Maße eines Vierbeiners in Kacheln. Rücken- und Hüfthöhe, Brust, Bauch, Hüfte als Radien */
type Beast = {
  fur: string; dark: string; belly: string; back: string; legs: string; face: string;
  len: number; top: number; hip: number; chest: number; waist: number; rump: number; wide: number;
  neck: [number, number, number]; /** Kopf: x, y, Radius */ head: P3; snout: number; muzzle: number; leg: number; foot: number; stance: number;
  tail: [number, number, number][]; hump?: number; cell: number; shag: number; hide: number; bold?: number;
};

/** Anatomie: Brustkorb, Bauch, Becken, Hals, Schädel, Schnauze, Kiefer, Läufe mit Ellbogen und Sprunggelenk */
function muscles(b: Beast): Muscle[] {
  const L = b.len / 2, m: Muscle[] = [], cy = b.top - b.chest, hy = b.hip - b.rump, [hx, hd, hr] = b.head;
  const add = (a: P3, q: P3, ra: number, rb: number, c: string, o: Partial<Muscle> = {}) => m.push({ a, b: q, r: [ra, rb], c, ...o });
  add([L * 0.82, cy, 0], [L * 0.1, cy - 0.01, 0], b.chest, b.chest * 0.95, b.fur, { wide: b.wide });
  add([L * 0.1, cy, 0], [-L * 0.5, hy + b.rump - b.waist, 0], b.chest * 0.92, b.waist, b.fur, { wide: b.wide });
  add([-L * 0.45, hy, 0], [-L * 0.9, hy - 0.01, 0], b.rump, b.rump * 0.88, b.fur, { wide: b.wide });
  if (b.hump) add([L * 0.75, b.top - b.hump * 0.4, 0], [L * 0.3, b.top - b.hump * 0.7, 0], b.hump, b.hump * 0.8, b.back, { wide: 0.9 });
  const pivot: P3 = [L * 0.8, cy + b.chest * 0.3, 0], H = { part: Part.Head, pivot };
  add([L * 0.8, cy + b.chest * 0.25, 0], [hx - hr * 0.5, hd - hr * 0.1, 0], b.neck[0], b.neck[1], b.fur, { ...H, wide: b.neck[2] });
  add([hx - hr * 0.2, hd, 0], [hx + hr * 0.45, hd - hr * 0.08, 0], hr, hr * 0.82, b.fur, H);
  add([hx + hr * 0.6, hd - hr * 0.2, 0], [hx + hr + b.snout, hd - hr * 0.42, 0], hr * 0.62, b.muzzle, b.face, H);
  add([hx + hr * 0.3, hd - hr * 0.6, 0], [hx + hr * 0.8 + b.snout * 0.8, hd - hr * 0.42 - b.muzzle * 0.8, 0], hr * 0.45, b.muzzle * 0.62, b.belly, H);
  for (const s of [-1, 1]) {
    add([hx + hr * 0.15, hd - hr * 0.35, s * hr * 0.55], [hx + hr * 0.5, hd - hr * 0.35, s * hr * 0.4], hr * 0.5, hr * 0.35, b.fur, H);
    const z = s * b.stance, t = b.leg, front = { part: s > 0 ? Part.LegA : Part.LegB, pivot: [L * 0.72, cy, b.top * 0.3] as P3 }, hind = { part: s > 0 ? Part.LegB : Part.LegA, pivot: [-L * 0.72, hy, b.hip * 0.3] as P3 }, B = b.bold ?? 1;
    // Schulterblatt und Oberschenkel liegen außen auf dem Rumpf
    add([L * 0.68, cy + b.chest * 0.25, z * 0.95], [L * 0.6, b.top * 0.5, z], t * 2.5 * B, t * 1.5, b.fur, front);
    add([L * 0.6, b.top * 0.5, z], [L * 0.7, b.top * 0.25, z], t * 1.4, t, b.legs, front);
    add([L * 0.7, b.top * 0.25, z], [L * 0.71, t * 0.9, z], t * 0.95, t * 0.9, b.legs, front);
    add([L * 0.71, t * 0.75, z], [L * 0.71 + b.foot, t * 0.6, z], t * 1.05, t * 0.8, b.legs, { ...front, wide: 1.15 });
    add([-L * 0.72, hy + b.rump * 0.1, z * 0.9], [-L * 0.55, b.hip * 0.5, z], t * 3.1 * B, t * 1.7, b.fur, hind);
    add([-L * 0.55, b.hip * 0.5, z], [-L * 0.92, b.hip * 0.29, z], t * 1.55, t * 0.95, b.legs, hind);
    add([-L * 0.92, b.hip * 0.29, z], [-L * 0.84, t * 0.9, z], t * 0.95, t * 0.85, b.legs, hind);
    add([-L * 0.84, t * 0.75, z], [-L * 0.84 + b.foot, t * 0.6, z], t * 1.05, t * 0.8, b.legs, { ...hind, wide: 1.15 });
  }
  const T = { part: Part.Tail, pivot: [-L * 0.9, hy + b.rump * 0.5, 0] as P3 };
  for (let i = 1; i < b.tail.length; i++) { const [x0, y0, r0] = b.tail[i - 1], [x1, y1, r1] = b.tail[i]; add([-L - x0, y0, 0], [-L - x1, y1, 0], r0, r1, i > 1 ? b.dark : b.back, T); }
  return m;
}
const headOf = (b: Beast) => ({ x: b.head[0], y: b.head[1], r: b.head[2], o: { part: Part.Head, hide: b.hide * 0.5, pivot: [b.len * 0.4, b.top - b.chest * 0.7, 0] as P3 } });
function animal(b: Beast, eye = "#d9a441"): Model {
  const m = new Model().skin(sculpt(muscles(b), { cell: b.cell, blend: b.cell * 0.72, shag: b.shag, belly: b.belly, back: b.back }), b.hide), { x, y, r, o } = headOf(b);
  const tip = x + r + b.snout + b.muzzle * 0.75, plain = { ...o, hide: 0 };
  m.ball(b.muzzle * 0.8, "#0f0d0c", tip, y - r * 0.3, 0, { ...plain, s: [0.8, 0.75, 1.1] });
  for (const s of [-1, 1]) {
    m.ball(r * 0.15, "#0d0b0a", x + r * 0.8, y + r * 0.3, s * r * 0.58, plain);
    m.ball(r * 0.085, eye, x + r * 0.89, y + r * 0.34, s * r * 0.64, { ...plain, glow: 0.7 });
  }
  return m;
}
function ears(m: Model, b: Beast, h: number, w: number, sharp: boolean, lean = 0.1): Model {
  const { x, y, r, o } = headOf(b);
  for (const s of [-1, 1]) {
    if (sharp) {
      m.cone(w, h, 8, b.fur, x - r * 0.3, y + r * 0.75 + h * 0.32, s * r * 0.55, { ...o, s: [0.55, 1, 1], rot: [s * 0.22, 0, lean] });
      m.cone(w * 0.62, h * 0.75, 6, b.belly, x - r * 0.3 + w * 0.3, y + r * 0.75 + h * 0.26, s * r * 0.57, { ...o, s: [0.5, 1, 1], rot: [s * 0.22, 0, lean] });
    } else { m.ball(w, b.fur, x - r * 0.25, y + r * 0.85, s * r * 0.72, { ...o, s: [0.55, h / w, 1] }); m.ball(w * 0.6, b.dark, x - r * 0.25 + w * 0.32, y + r * 0.85, s * r * 0.74, { ...o, s: [0.5, h / w, 1] }); }
  }
  return m;
}
function claws(m: Model, b: Beast, size: number, color = "#1d1916"): Model {
  const L = b.len / 2, t = b.leg;
  for (const s of [-1, 1]) for (const [x, k, piv] of [[L * 0.71, s > 0 ? Part.LegA : Part.LegB, [L * 0.72, b.top - b.chest, b.top * 0.3]], [-L * 0.84, s > 0 ? Part.LegB : Part.LegA, [-L * 0.72, b.hip - b.rump, b.hip * 0.3]]] as [number, Part, P3][])
    for (const f of [-1, 0, 1]) m.cone(size * 0.3, size, 5, color, x + b.foot + t * 0.75, size * 0.32, s * b.stance + f * t * 0.62, { part: k, pivot: piv, rot: [0, 0, -1.9] });
  return m;
}

const WOLF: Beast = { fur: "#7f7e7d", dark: "#2f2f34", belly: "#cfcac0", back: "#34353b", legs: "#b0a899", face: "#a39d93", len: 1.0, top: 0.84, hip: 0.81, chest: 0.2, waist: 0.135, rump: 0.155, wide: 0.8, neck: [0.17, 0.12, 0.85], head: [0.8, 0.98, 0.125], snout: 0.15, muzzle: 0.045, leg: 0.042, foot: 0.07, stance: 0.115, tail: [[-0.06, 0.74, 0.05], [0.14, 0.6, 0.085], [0.3, 0.4, 0.075], [0.36, 0.27, 0.025]], cell: 0.0377, shag: 0.016, hide: 1 };
const BOAR: Beast = { fur: "#54493f", dark: "#1f1a17", belly: "#6b5d50", back: "#332b26", legs: "#2a2420", face: "#71635a", len: 1.02, top: 0.86, hip: 0.74, chest: 0.29, waist: 0.24, rump: 0.21, wide: 0.72, neck: [0.24, 0.17, 0.8], head: [0.8, 0.6, 0.165], snout: 0.22, muzzle: 0.07, leg: 0.044, foot: 0.045, stance: 0.13, tail: [[-0.05, 0.6, 0.025], [0.06, 0.48, 0.016], [0.08, 0.36, 0.024]], hump: 0.13, cell: 0.0416, shag: 0.02, hide: 1.2 };
const BEAR: Beast = { fur: "#4f4036", dark: "#241c18", belly: "#3a2f28", back: "#7b6857", legs: "#2f2620", face: "#94806c", len: 1.5, top: 1.24, hip: 1.12, chest: 0.4, waist: 0.38, rump: 0.36, wide: 0.86, neck: [0.32, 0.23, 0.9], head: [1.16, 1.12, 0.23], snout: 0.17, muzzle: 0.085, leg: 0.105, foot: 0.15, stance: 0.24, tail: [[-0.08, 0.86, 0.07], [0.02, 0.8, 0.05]], hump: 0.22, cell: 0.065, shag: 0.026, hide: 1.1, bold: 0.95 };
const BOSS: Beast = { ...BEAR, fur: "#b9c1cb", dark: "#5d6877", belly: "#8a95a5", back: "#e9eef4", legs: "#8b97a8", face: "#d3d9e0", shag: 0.036, hump: 0.27, chest: 0.43 };
const DEER: Beast = { fur: "#806a57", dark: "#43362c", belly: "#d8cbb8", back: "#5d4b3d", legs: "#6e5c4d", face: "#66564a", len: 1.0, top: 1.12, hip: 1.1, chest: 0.205, waist: 0.17, rump: 0.175, wide: 0.78, neck: [0.15, 0.085, 0.8], head: [0.82, 1.5, 0.095], snout: 0.15, muzzle: 0.042, leg: 0.033, foot: 0.035, stance: 0.105, tail: [[-0.05, 1.0, 0.04], [0.05, 0.9, 0.035]], cell: 0.0351, shag: 0.006, hide: 0.7 };
const HARE: Beast = { fur: "#b9ad9b", dark: "#6d6153", belly: "#f1ece2", back: "#94876f", legs: "#cfc5b4", face: "#c4b8a5", len: 0.36, top: 0.29, hip: 0.33, chest: 0.085, waist: 0.095, rump: 0.12, wide: 0.88, neck: [0.07, 0.055, 0.9], head: [0.27, 0.37, 0.068], snout: 0.02, muzzle: 0.03, leg: 0.019, foot: 0.05, stance: 0.055, tail: [[-0.02, 0.2, 0.035], [0.02, 0.24, 0.045]], cell: 0.01755, shag: 0.004, hide: 0.8 };

function tusks(m: Model): Model {
  const { x, y, r, o } = headOf(BOAR), p = { ...o, hide: 0 };
  for (const s of [-1, 1]) m.cone(0.024, 0.15, 6, "#efe6cf", x + r + 0.13, y - 0.05, s * 0.095, { ...p, rot: [s * 0.45, 0, -0.15] });
  // Borstenkamm vom Nacken bis über den Rücken
  for (let i = 0; i < 17; i++) { const t = i / 16; m.cone(0.028, 0.15 - t * 0.06, 4, BOAR.dark, 0.5 - t * 0.85, 0.93 - t * 0.17, (i % 2 - 0.5) * 0.04, { rot: [(i % 2 - 0.5) * 0.5, 0, 0.75] }); }
  return m;
}
function antlers(m: Model): Model {
  const { x, y, r, o } = headOf(DEER), p = { ...o, hide: 0 }, c = "#a98f68", tip = "#e0d0ae";
  for (const s of [-1, 1]) {
    const at = (a: number, h: number, w: number): P3 => [x - r * 0.3 + a, y + r * 0.8 + h, s * (r * 0.4 + w)], beam: P3[] = [at(0, 0, 0), at(-0.1, 0.17, 0.12), at(-0.1, 0.38, 0.22), at(0.02, 0.58, 0.24)];
    for (let i = 1; i < 4; i++) m.rod(beam[i - 1], beam[i], 0.026 - i * 0.004, 0.022 - i * 0.004, c, p);
    for (const [from, to] of [[at(0, 0.03, 0.02), at(0.15, 0.12, 0.05)], [at(-0.1, 0.18, 0.12), at(0.08, 0.3, 0.16)], [at(-0.1, 0.38, 0.22), at(-0.17, 0.56, 0.27)]]) m.rod(from, to, 0.015, 0.004, tip, p);
  }
  return m;
}
/** Eiszapfen im Pelz machen den Urbären kenntlich */
function frost(m: Model): Model {
  for (let i = 0; i < 22; i++) { const t = i / 21, x = 0.72 - t * 1.4, side = (i % 3) - 1; m.cone(0.05, 0.26 + ((i * 7) % 5) * 0.06, 5, i % 2 ? "#bfe6ff" : "#8fd0ff", x, 1.3 - t * 0.16 - Math.abs(side) * 0.07, side * 0.2, { rot: [side * 0.6, 0, 0.55], glow: 0.35 }); }
  return m;
}

/** Rauhgrimm: schlanker Leib, langer Hals, Schwanz mit Dornen, Flügel mit Fingern und Haut */
function dragonModel(): Model {
  const skin = "#5b7b98", dark = "#26384a", belly = "#dbe7ee", back = "#2f4659", horn = "#d8d2c0", ice = "#9fdcff", list: Muscle[] = [];
  const chain = (pts: [number, number, number][], c: string, o: Partial<Muscle> = {}) => { for (let i = 1; i < pts.length; i++) list.push({ a: [pts[i - 1][0], pts[i - 1][1], 0], b: [pts[i][0], pts[i][1], 0], r: [pts[i - 1][2], pts[i][2]], c, ...o }); };
  chain([[0.95, 1.5, 0.46], [0.3, 1.45, 0.54], [-0.5, 1.38, 0.42], [-1.1, 1.36, 0.34]], skin, { wide: 0.86 });
  const N = { part: Part.Head, pivot: [1, 1.6, 0] as P3 }, T = { part: Part.Tail, pivot: [-1.1, 1.4, 0] as P3 };
  const neck: [number, number, number][] = [[1.05, 1.62, 0.36], [1.5, 1.98, 0.25], [1.8, 2.42, 0.2], [2.12, 2.72, 0.18], [2.45, 2.78, 0.18]], tail: [number, number, number][] = [[-1.1, 1.36, 0.32], [-1.8, 1.2, 0.22], [-2.5, 0.92, 0.15], [-3.2, 0.72, 0.1], [-3.9, 0.78, 0.05]];
  chain(neck, skin, N); chain(tail, skin, T);
  chain([[2.45, 2.8, 0.21], [2.72, 2.74, 0.17]], skin, N); chain([[2.7, 2.74, 0.15], [3.15, 2.6, 0.085]], skin, { ...N, wide: 1.25 });
  chain([[2.55, 2.6, 0.13], [3.02, 2.42, 0.06]], dark, { ...N, wide: 1.2 });
  for (const s of [-1, 1]) {
    list.push({ a: [2.55, 2.9, s * 0.13], b: [2.8, 2.84, s * 0.12], r: [0.075, 0.05], c: dark, ...N });
    for (const [x, r, k] of [[0.85, 1, 1], [-0.85, 1.2, 0]]) {
      const o = { part: Part.Claw, pivot: [x, 1.3, 0] as P3 }, z = s * 0.46;
      for (const [a, b, ra, rb] of [[[x, 1.35, z * 0.85], [x - (k ? 0.16 : -0.2), 0.78, z * 1.15], 0.27 * r, 0.16], [[x - (k ? 0.16 : -0.2), 0.78, z * 1.15], [x + (k ? 0.06 : -0.24), 0.34, z * 1.12], 0.15, 0.1], [[x + (k ? 0.06 : -0.24), 0.34, z * 1.12], [x, 0.09, z * 1.12], 0.1, 0.09], [[x, 0.09, z * 1.12], [x + 0.24, 0.07, z * 1.12], 0.11, 0.075]] as [P3, P3, number, number][]) list.push({ a, b, r: [ra, rb], c: skin, ...o });
    }
  }
  const m = new Model().skin(sculpt(list, { cell: 0.0975, blend: 0.05, belly, back }), -1);
  // Dornenkamm: Hals, Rücken, Schwanz
  const crest = (pts: [number, number, number][], n: number, h: number, o: object) => { for (let i = 0; i < n; i++) { const t = (i / n) * (pts.length - 1), j = Math.floor(t), f = t - j, [x0, y0, r0] = pts[j], [x1, y1, r1] = pts[j + 1], a = Math.atan2(y1 - y0, x1 - x0) + (x1 > x0 ? Math.PI / 2 : -Math.PI / 2), r = r0 + (r1 - r0) * f + h * 0.36; m.cone(h * 0.24, h, 5, i % 2 ? dark : "#3f5a75", x0 + (x1 - x0) * f + Math.cos(a) * r, y0 + (y1 - y0) * f + Math.sin(a) * r, 0, { ...o, s: [1, 1, 0.45], rot: [0, 0, a - Math.PI / 2 + 0.45] }); } };
  crest(neck, 9, 0.26, N); crest([[0.95, 1.5, 0.44], [0.3, 1.45, 0.52], [-0.5, 1.38, 0.4], [-1.1, 1.36, 0.32]], 9, 0.36, {}); crest(tail, 14, 0.22, T);
  for (const a of [-0.5, 0.5, 0]) m.cone(0.09, 0.42, 4, ice, -4.02, 0.8, a * 0.3, { ...T, s: [1, 1, 0.4], rot: [a * 1.2, 0, 1.45], glow: 0.3 });
  for (const s of [-1, 1]) {
    m.rod([2.42, 2.94, s * 0.13], [2.02, 3.16, s * 0.24], 0.07, 0.045, horn, N).rod([2.02, 3.16, s * 0.24], [1.72, 3.5, s * 0.27], 0.045, 0.006, horn, N);
    m.rod([2.42, 2.74, s * 0.2], [2.12, 2.72, s * 0.4], 0.04, 0.005, horn, N);
    m.ball(0.05, ice, 2.8, 2.86, s * 0.17, { ...N, glow: 2.2 });
    for (let i = 0; i < 5; i++) m.cone(0.02, 0.09, 4, "#f2eee2", 2.78 + i * 0.085, 2.53 - i * 0.026, s * (0.13 - i * 0.012), { ...N, rot: [Math.PI, 0, 0] });
    for (const x of [0.85, -0.85]) for (const f of [-1, 0, 1]) m.cone(0.035, 0.17, 5, "#14191f", x + 0.35, 0.06, s * 0.515 + f * 0.075, { part: Part.Claw, pivot: [x, 1.3, 0], rot: [0, 0, -1.85] });
    // Flügel: Arm, Handgelenk, vier Finger, dazwischen Haut mit Bögen
    const W = { part: s > 0 ? Part.WingR : Part.WingL, pivot: [0.6, 1.82, s * 0.3] as P3 }, w = (x: number, y: number, z: number): P3 => [0.6 + x, 1.82 + y, s * (0.3 + z)];
    const elbow = w(-0.35, 0.22, 1.15), wrist = w(0.35, 0.34, 2.15), tips = [w(0.05, 0.2, 4.3), w(-0.95, 0.1, 3.75), w(-1.6, 0.05, 2.75), w(-1.85, 0, 1.6), w(-1.75, -0.2, 0.05)];
    m.rod(w(0, 0, -0.1), elbow, 0.13, 0.085, skin, { ...W, hide: -1 }).rod(elbow, wrist, 0.085, 0.06, skin, { ...W, hide: -1 }).ball(0.09, skin, ...elbow, W).ball(0.075, skin, ...wrist, W);
    m.cone(0.045, 0.24, 5, horn, wrist[0] + 0.1, wrist[1] + 0.05, wrist[2], { ...W, rot: [0, 0, -1.1] });
    tips.slice(0, 4).forEach((t) => m.rod(wrist, t, 0.045, 0.012, skin, W));
    const web = (hub: P3, a: P3, b: P3, bow = 1) => {
      const U = 5, V = 7, g = new THREE.BufferGeometry(), pos: number[] = [], P = (i: number, j: number): P3 => { const u = i / U, v = j / V, dip = 1 - 0.2 * bow * Math.sin(v * Math.PI) * u; return [0, 1, 2].map((q) => hub[q] + (a[q] + (b[q] - a[q]) * v - hub[q]) * u * dip - (q === 1 ? Math.sin(v * Math.PI) * u * 0.12 * bow : 0)) as P3; };
      for (let i = 0; i < U; i++) for (let j = 0; j < V; j++) { const A = P(i, j), B = P(i + 1, j), C = P(i, j + 1), D = P(i + 1, j + 1); pos.push(...A, ...B, ...C, ...B, ...D, ...C, ...A, ...C, ...B, ...B, ...C, ...D); }
      g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals();
      m.add(g, "#6f9dbd", 0, 0, 0, { ...W, hide: 0.35 });
    };
    for (let i = 0; i < 4; i++) web(wrist, tips[i], tips[i + 1]);
    web(tips[4], wrist, elbow, 0); web(tips[4], elbow, w(0, 0, 0), 0);
  }
  return m;
}

export const BEAST_MODELS: Record<string, () => Model> = {
  hare: () => ears(animal(HARE, "#3a2a1c"), HARE, 0.21, 0.035, true, 0.4),
  deer: () => antlers(ears(animal(DEER, "#2a1c12"), DEER, 0.2, 0.06, true, 0.5)),
  wolf: () => claws(ears(animal(WOLF, "#ffc24a"), WOLF, 0.2, 0.075, true), WOLF, 0.05),
  boar: () => tusks(ears(animal(BOAR, "#7a4a22"), BOAR, 0.18, 0.08, true, 0.5)),
  bear: () => claws(ears(animal(BEAR, "#a8692e"), BEAR, 0.1, 0.1, false), BEAR, 0.1),
  boss: () => frost(claws(ears(animal(BOSS, "#7fd4ff"), BOSS, 0.1, 0.1, false), BOSS, 0.13)),
  dragon: dragonModel,
};

export function fireModel(): Model {
  const m = new Model();
  for (let k = 0; k < 9; k++) { const a = (k / 9) * 6.283; m.rock(0.13 + (k % 3) * 0.02, STONE, Math.cos(a) * 0.52, 0.07, Math.sin(a) * 0.52, { rot: [k, k * 2, 0], jitter: 0.3 }); }
  for (let k = 0; k < 5; k++) { const a = (k / 5) * 6.283; m.cyl(0.055, 0.075, 0.72, 7, WOOD, Math.cos(a) * 0.17, 0.27, Math.sin(a) * 0.17, { rot: [Math.sin(a) * 0.75, 0, -Math.cos(a) * -0.75], jitter: 0.25 }); }
  return m.ball(0.3, "#2a1a12", 0, 0.03, 0, { s: [1.3, 0.25, 1.3] });
}
/** Steinerner Turm mit Feuerschale */
export function beaconModel(): Model {
  const m = new Model();
  for (let r = 0; r < 5; r++) for (let k = 0; k < 7; k++) { const a = ((k + (r % 2) * 0.5) / 7) * 6.283, d = 0.48 - r * 0.045; m.box(0.44 - r * 0.03, 0.27, 0.26, r % 2 ? "#666b74" : "#777c85", Math.cos(a) * d, 0.14 + r * 0.27, Math.sin(a) * d, { rot: [0, -a + Math.PI / 2, 0], jitter: 0.35 }); }
  m.cyl(0.36, 0.5, 1.4, 12, "#50555d", 0, 0.7, 0);
  m.cyl(0.62, 0.36, 0.34, 10, "#3c332c", 0, 1.52, 0).cyl(0.66, 0.66, 0.07, 10, "#8a6a3a", 0, 1.7, 0).ball(0.5, "#1c1512", 0, 1.66, 0, { s: [1, 0.25, 1] });
  for (let k = 0; k < 6; k++) m.cyl(0.05, 0.06, 0.8, 6, WOOD, Math.cos(k * 1.05) * 0.2, 1.8, Math.sin(k * 1.05) * 0.2, { rot: [Math.sin(k * 1.05) * 1.1, 0, Math.cos(k * 1.05) * 1.1], jitter: 0.2 });
  for (let k = 0; k < 4; k++) m.ball(0.16, SNOW, Math.cos(k * 1.57 + 0.4) * 0.62, 0.05, Math.sin(k * 1.57 + 0.4) * 0.62, { s: [1.6, 0.6, 1.6] });
  return m;
}
export function chestModel(open: boolean): Model {
  const m = new Model().box(0.74, 0.36, 0.48, "#6b4526", 0, 0.2, 0, { jitter: 0.2 });
  for (const x of [-0.27, 0.27]) m.box(0.08, 0.38, 0.5, "#8b8f97", x, 0.2, 0);
  const lid = open ? { rot: [-1.15, 0, 0] as [number, number, number] } : {};
  m.box(0.76, 0.13, 0.5, "#7d5330", 0, open ? 0.56 : 0.44, open ? -0.3 : 0, { ...lid, jitter: 0.2 });
  if (open) return m.box(0.64, 0.02, 0.38, "#1b120b", 0, 0.385, 0);
  return m.box(0.1, 0.14, 0.05, "#d9a94a", 0, 0.36, 0.26, { glow: 0.5 }).box(0.7, 0.05, 0.42, SNOW, 0, 0.525, -0.02);
}
