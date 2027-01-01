// client/models.ts — Tiere, Feuerstellen und Kisten aus dem Baukasten. Blickrichtung ist +x, Boden ist y=0, 1 Einheit = 1 Kachel.
import * as THREE from "three";
import { Model, Part, type Opt } from "./geo";
import { sculpt, surface, type Muscle, type Skin } from "./sculpt";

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
/** Auge: long/high in Kacheln, tilt senkt den inneren Winkel (Raubtiere), slit macht die Pupille schmal */
type Eye = { iris: string; long: number; high: number; tilt?: number; slit?: number; glow?: number; lid: string; white?: string };
/** Mandelförmiges Auge, das in der Haut liegt: Lidrand, Iris, Pupille, Lichtpunkt und ein Oberlid, das darüber ragt */
function eye(m: Model, skin: Skin, from: P3, dir: P3, e: Eye, o: Opt): void {
  const { p, n } = surface(skin, from, dir), dot = (a: number[], b: number[]) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  // Achsen auf der Haut: fw zur Schnauze, up nach oben
  const c = Math.cos(e.tilt ?? 0), q = -Math.sin(e.tilt ?? 0), raw = [c, q, 0], k = dot(raw, n), f0 = raw.map((v, i) => v - n[i] * k), fl = Math.hypot(...f0) || 1, fw = f0.map((v) => v / fl);
  let up = [n[1] * fw[2] - n[2] * fw[1], n[2] * fw[0] - n[0] * fw[2], n[0] * fw[1] - n[1] * fw[0]];
  if (up[1] < 0) up = up.map((v) => -v);
  const at = (a: number, b: number, h: number) => [0, 1, 2].map((i) => p[i] + fw[i] * a + up[i] * b + n[i] * h), N = 14;
  const rim = (t: number, s: number) => [Math.cos(t) * e.long * s, Math.sign(Math.sin(t)) * Math.abs(Math.sin(t)) ** 1.25 * e.high * s];
  const patch = (s: number, lift: number, low: number, color: string, glow = 0, sx = 1, sy = 1, dx = 0, dy = 0, round = false) => {
    const tris: number[][] = [];
    for (let i = 0; i < N; i++) { const pt = (j: number) => { const t = (j / N) * 6.2832, [x, y] = round ? [Math.cos(t) * e.high * s, Math.sin(t) * e.high * s] : rim(t, s); return at(x * sx + dx, y * sy + dy, low); }; tris.push(at(dx, dy, lift), pt(i), pt(i + 1)); }
    m.sheet(tris, color, n, { ...o, hide: 0, glow });
  };
  const H = e.high;
  patch(1.32, H * 0.3, -H * 0.25, "#0c0a09");
  patch(1, H * 0.46, H * 0.16, e.white ?? e.iris, e.glow ?? 0);
  if (e.white) patch(0.86, H * 0.5, H * 0.3, e.iris, e.glow ?? 0, 1, 1, H * 0.1, 0, true);
  patch(0.52, H * 0.56, H * 0.44, "#060505", 0, e.slit ?? 1, 1.25, H * 0.1, 0, true);
  patch(0.17, H * 0.66, H * 0.6, "#ffffff", 0.8, 1, 1, H * 0.42, H * 0.34, true);
  const lid: number[][] = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * 3.1416, b = ((i + 1) / 8) * 3.1416, v = (t: number, s: number, h: number, drop: number) => { const [x, y] = rim(t, s); return at(x, y - drop * Math.sin(t), h); };
    const [A, B, C, D] = [v(a, 1.12, H * 0.62, H * 0.22), v(b, 1.12, H * 0.62, H * 0.22), v(a, 1.75, -H * 0.2, 0), v(b, 1.75, -H * 0.2, 0)];
    lid.push(A, B, C, B, D, C);
  }
  m.sheet(lid, e.lid, [n[0] + up[0], n[1] + up[1], n[2] + up[2]], o);
}

function animal(b: Beast, look: Omit<Eye, "long" | "high" | "lid"> & { long: number; high: number; side?: number }): Model {
  const skin = sculpt(muscles(b), { cell: b.cell, blend: b.cell * 0.72, shag: b.shag, belly: b.belly, back: b.back }), m = new Model().skin(skin, b.hide), { x, y, r, o } = headOf(b);
  // Nasenspiegel: liegt vorn auf der Schnauze auf, mit zwei Nasenlöchern
  const nose = surface(skin, [x + r * 0.6, y - r * 0.3, 0], [1, 0.04, 0]).p, w = b.muzzle, plain = { ...o, hide: 0 };
  m.ball(w * 0.72, "#171312", nose[0] - w * 0.3, nose[1] + w * 0.22, 0, { ...plain, s: [0.72, 0.62, 1] });
  for (const s of [-1, 1]) {
    m.ball(w * 0.17, "#000000", nose[0] + w * 0.16, nose[1] + w * 0.2, s * w * 0.32, { ...plain, s: [0.6, 1, 0.8] });
    eye(m, skin, [x + r * 0.28, y + r * 0.02, 0], [0.5, 0.42, s * (look.side ?? 0.85)], { ...look, long: r * look.long, high: r * look.high, lid: b.back }, o);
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
/** Löffel des Hasen: lang, flach, innen rosig, mit dunkler Spitze */
function spoons(m: Model): Model {
  const { x, y, r, o } = headOf(HARE);
  for (const s of [-1, 1]) {
    const at = (h: number, f = 0): P3 => [x - r * 0.35 - h * 0.42 + f, y + r * 0.8 + h, s * (r * 0.38 + h * 0.16)], turn = { ...o, rot: [s * 0.16, 0, 0.4] as P3 };
    m.ball(0.105, HARE.fur, ...at(0.075), { ...turn, s: [0.2, 1, 0.36] }).ball(0.08, "#c79c8b", ...at(0.075, 0.013), { ...turn, s: [0.16, 1, 0.3] }).ball(0.028, "#2c2621", ...at(0.165), { ...turn, s: [0.4, 1, 0.75] });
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

/** Rauhgrimm: aufrecht wie eine Statue. Hoher S-Hals, tiefe Brust mit Bauchplatten, starke Keulen, Fächer am Kopf, Schwanz im Bogen */
function dragonModel(): Model {
  const skin = "#b4c6d4", dark = "#4f7391", belly = "#e9f0f4", back = "#86a3b9", fin = "#46708f", horn = "#e6e0cf", ice = "#8fe0ff", list: Muscle[] = [];
  type P4 = [number, number, number, number];
  const chain = (pts: P4[], c: string, o: Partial<Muscle> = {}) => { for (let i = 1; i < pts.length; i++) list.push({ a: pts[i - 1].slice(0, 3) as P3, b: pts[i].slice(0, 3) as P3, r: [pts[i - 1][3], pts[i][3]], c, ...o }); };
  const N = { part: Part.Neck, pivot: [0.8, 2.0, 0] as P3 }, T = { part: Part.Whip, pivot: [-1.05, 1.25, 0] as P3 };
  // Rumpf: Brust hoch und tief, Taille schmal, Becken breit
  const spine: P4[] = [[0.72, 1.78, 0, 0.55], [0.2, 1.62, 0, 0.52], [-0.4, 1.42, 0, 0.42], [-0.95, 1.32, 0, 0.42]];
  chain(spine, skin, { wide: 0.88 });
  list.push({ a: [0.85, 1.62, 0], b: [0.45, 1.36, 0], r: [0.46, 0.42], c: skin, wide: 0.85 });
  const neck: P4[] = [[0.82, 2.0, 0, 0.44], [1.12, 2.46, 0, 0.33], [1.16, 2.92, 0, 0.265], [1.2, 3.34, 0, 0.235], [1.42, 3.62, 0, 0.22]];
  const tail: P4[] = [[-1.0, 1.26, 0, 0.38], [-1.6, 0.86, 0.06, 0.3], [-2.2, 0.48, 0.26, 0.225], [-2.8, 0.26, 0.66, 0.17], [-3.2, 0.2, 1.22, 0.125], [-3.25, 0.22, 1.85, 0.085], [-2.9, 0.3, 2.35, 0.04]];
  chain(neck, skin, N); chain(tail, skin, T);
  // Schädel, Nasenrücken, Oberkiefer mit Nüstern, Kinn, Wangen, Brauen
  chain([[1.42, 3.62, 0, 0.23], [1.68, 3.58, 0, 0.2]], skin, N);
  chain([[1.72, 3.56, 0, 0.165], [2.12, 3.42, 0, 0.115]], skin, { ...N, wide: 1.15 });
  chain([[1.6, 3.4, 0, 0.14], [2.02, 3.22, 0, 0.065]], skin, { ...N, wide: 1.2 });
  for (const s of [-1, 1]) {
    chain([[1.58, 3.74, s * 0.15, 0.075], [1.86, 3.62, s * 0.14, 0.05]], back, N);
    chain([[1.45, 3.5, s * 0.16, 0.11], [1.66, 3.42, s * 0.14, 0.08]], skin, N);
    list.push({ a: [2.1, 3.48, s * 0.075], b: [2.16, 3.47, s * 0.075], r: [0.055, 0.045], c: skin, ...N });
    const F = { part: Part.Claw, pivot: [0.6, 1.6, 0] as P3 }, H = { part: Part.Claw, pivot: [-0.8, 1.35, 0] as P3 }, limb = (pts: P4[], o: object, c = skin) => chain(pts.map(([x, y, z, q]) => [x, y, s * z, q] as P4), c, o);
    // Vorderbein: Schulter, Oberarm, gerader Unterarm. Hinterbein: große Keule, Knie vorn, Ferse hinten
    limb([[0.62, 1.72, 0.4, 0.34], [0.5, 1.2, 0.54, 0.235]], F); limb([[0.5, 1.2, 0.54, 0.215], [0.66, 0.66, 0.55, 0.15], [0.7, 0.2, 0.55, 0.135]], F);
    limb([[-0.82, 1.32, 0.36, 0.46], [-0.52, 0.86, 0.56, 0.3]], H); limb([[-0.5, 0.82, 0.57, 0.26], [-0.98, 0.46, 0.57, 0.15], [-0.86, 0.17, 0.57, 0.13]], H);
    for (const [x, o] of [[0.7, F], [-0.84, H]] as [number, object][]) for (const f of [-1, 0, 1]) limb([[x, 0.14, 0.555, 0.13], [x + 0.32 - Math.abs(f) * 0.05, 0.1, 0.555 + f * 0.15, 0.085]], o);
  }
  const body = sculpt(list, { cell: 0.078, blend: 0.045, belly, back }), m = new Model().skin(body, -1);

  /** Punkt auf einer Kette, dazu die Laufrichtung in der x-y-Ebene */
  const walk = (pts: P4[], t: number) => { const u = Math.min(0.9999, t) * (pts.length - 1), i = Math.floor(u), f = u - i, a = pts[i], b = pts[i + 1], p = a.map((v, k) => v + (b[k] - v) * f) as P4; return { p, a: Math.atan2(b[1] - a[1], b[0] - a[0]), yaw: Math.atan2(b[2] - a[2], b[0] - a[0]) }; };
  // Bauchplatten vom Kinn bis zwischen die Hinterbeine, jede überlappt die nächste
  const plates = (pts: P4[], n: number, from: number, to: number, wide: number, o: Opt) => {
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) / n, { p, a } = walk(pts, t), w = o.part ? a - Math.PI / 2 : from + (to - from) * t, hit = surface(body, [p[0], p[1], 0], [Math.cos(w), Math.sin(w), 0]).p, R = p[3] * wide;
      if (o.part && hit[0] > p[0] + p[3] * 1.35) continue; // hier beginnt schon der Kiefer
      m.ball(R, i % 2 ? "#d9e4eb" : belly, hit[0] - Math.cos(w) * R * 0.2, hit[1] - Math.sin(w) * R * 0.2, 0, { ...o, s: [0.3, 0.5, 1], rot: [0, 0, w + 0.22] });
    }
  };
  plates(neck.slice(0, 4), 10, 0, 0, 0.7, N);
  plates([[0.7, 2.0, 0, 0.44], [0.6, 1.78, 0, 0.5], [0.3, 1.62, 0, 0.5], [-0.2, 1.5, 0, 0.44], [-0.6, 1.42, 0, 0.36]], 13, -0.05, -1.65, 0.72, {});
  // Rückenkamm: am Hals lange, nach hinten gebogene Flossen, zum Schwanzende kleiner
  for (let i = 0; i < 9; i++) { const { p, a } = walk(neck, (i + 0.4) / 9), w = a + Math.PI / 2, h = 0.3 + Math.sin((i / 9) * 3) * 0.12; m.thorn(p[0] + Math.cos(w) * p[3] * 0.85, p[1] + Math.sin(w) * p[3] * 0.85, 0, w + 0.5, h, h * 0.34, 0.32, 0.35, fin, N); }
  for (let i = 0; i < 9; i++) { const { p, a } = walk(spine, (i + 0.3) / 9), w = a - Math.PI / 2; m.thorn(p[0] + Math.cos(w) * p[3] * 0.9, p[1] + Math.sin(w) * p[3] * 0.9, 0, w + 0.45, 0.36, 0.13, 0.32, 0.4, fin); }
  for (let i = 0; i < 17; i++) { const { p, yaw } = walk(tail, (i + 0.3) / 17), h = 0.32 - i * 0.012; m.thorn(p[0], p[1] + p[3] * 0.82, p[2], Math.PI / 2 + 0.5 * -Math.cos(yaw), h, h * 0.36, 0.34, 0.3, fin, T, -0.5 * Math.sin(yaw)); }
  // Schwanzspitze: Fächer aus drei Blättern
  for (const f of [-0.6, 0, 0.6]) m.add(new THREE.ConeGeometry(0.1, 0.55, 4), fin, -2.72 + Math.abs(f) * -0.05, 0.36 + f * 0.16, 2.6, { ...T, s: [0.35, 1, 1], rot: [1.35 - f * 0.7, 0.5, 0] });

  for (const s of [-1, 1]) {
    // Hauptgehörn, geschwungen nach hinten oben, darunter Nebenhorn und Wangenfächer
    const curve = (pts: P3[], w: number, c: string) => { for (let i = 1; i < pts.length; i++) { const ra = w * (1 - (i - 1) / (pts.length - 1)) + 0.004, a = [pts[i - 1][0], pts[i - 1][1], s * pts[i - 1][2]]; m.rod(a, [pts[i][0], pts[i][1], s * pts[i][2]], ra, w * (1 - i / (pts.length - 1)) + 0.004, c, N).add(new THREE.SphereGeometry(ra, 7, 5), c, a[0], a[1], a[2], N); } };
    curve([[1.48, 3.78, 0.13], [1.24, 3.94, 0.2], [0.98, 4.0, 0.27], [0.76, 4.14, 0.3], [0.64, 4.36, 0.29]], 0.085, horn);
    curve([[1.42, 3.66, 0.2], [1.2, 3.72, 0.32], [0.98, 3.86, 0.4]], 0.05, horn);
    [[1.4, 3.6, 0.42, 0.1], [1.38, 3.48, 0.38, -0.25], [1.42, 3.36, 0.32, -0.6], [1.5, 3.28, 0.22, -0.95]].forEach(([x, y, h, a]) => {
      const base = surface(body, [x + 0.08, y, 0], [-0.25, 0, s]).p, root = [base[0] + 0.05, base[1], base[2] - s * 0.04], tip = [x - Math.cos(a) * h, y + Math.sin(a) * h + 0.08, root[2] + s * h * 0.55], mid = [(x + tip[0]) / 2 + 0.03, (y + tip[1]) / 2 + 0.11, (root[2] + tip[2]) / 2], low = [(x + tip[0]) / 2 - 0.02, (y + tip[1]) / 2 - 0.09, (root[2] + tip[2]) / 2];
      for (const face of [[0.4, 0.3, s], [-0.4, -0.3, -s]]) m.sheet([root, mid, tip, root, tip, low], fin, face, N);
    });
    for (let i = 0; i < 3; i++) m.thorn(1.9 - i * 0.13, 3.58 + i * 0.045, s * 0.05, 1.9, 0.11 + i * 0.03, 0.035, 0.6, 0.3, horn, N);
    m.ball(0.022, "#16222c", 2.2, 3.485, s * 0.085, { ...N, s: [0.8, 0.7, 1] });
    // Fänge oben und unten
    for (const [x, y, z, h] of [[2.12, 3.33, 0.1, 0.12], [1.98, 3.35, 0.125, 0.08], [1.86, 3.38, 0.14, 0.07], [1.75, 3.4, 0.145, 0.06]]) m.cone(0.022, h, 5, "#fbf8ef", x, y - h * 0.4, s * z, { ...N, rot: [Math.PI, 0, 0.12] });
    m.cone(0.02, 0.1, 5, "#fbf8ef", 2.0, 3.31, s * 0.075, N);
    eye(m, body, [1.66, 3.55, 0], [0.42, 0.2, s], { iris: ice, long: 0.085, high: 0.05, tilt: 0.35, slit: 0.35, glow: 0.9, lid: dark }, { ...N, hide: -1 });
    // Dornen an Ellbogen und Ferse, Krallen
    m.thorn(0.36, 1.22, s * 0.62, 2.7, 0.3, 0.07, 0.6, -0.2, fin, { part: Part.Claw, pivot: [0.6, 1.6, 0] }).thorn(-1.08, 0.5, s * 0.6, 2.7, 0.26, 0.06, 0.6, -0.2, fin, { part: Part.Claw, pivot: [-0.8, 1.35, 0] });
    for (const [x, px, py] of [[0.7, 0.6, 1.6], [-0.84, -0.8, 1.35]]) for (const f of [-1, 0, 1]) m.thorn(x + 0.37 - Math.abs(f) * 0.05, 0.13, s * 0.555 + f * 0.165, 0.05, 0.2, 0.05, 0.8, -0.35, "#2b3a46", { part: Part.Claw, pivot: [px, py, 0] });

    // Flügel: kräftiger Arm, Handgelenk mit Kralle, fünf Finger, dazwischen gebogte Haut
    const W = { part: s > 0 ? Part.WingR : Part.WingL, pivot: [0.35, 2.05, s * 0.32] as P3 }, w = (x: number, y: number, z: number): P3 => [0.35 + x, 2.05 + y, s * (0.32 + z)];
    const elbow = w(-0.5, 0.16, 1.05), wrist = w(0.3, 0.3, 2.2), tips = [w(-0.15, 0.2, 4.35), w(-1.05, 0.12, 4.0), w(-1.8, 0.06, 3.25), w(-2.2, 0, 2.3), w(-2.2, -0.05, 1.25), w(-1.65, -0.2, 0.05)];
    m.rod(w(0.05, -0.05, -0.12), elbow, 0.19, 0.1, skin, { ...W, hide: -1 }).rod(elbow, wrist, 0.115, 0.075, skin, { ...W, hide: -1 }).ball(0.115, skin, ...elbow, { ...W, hide: -1 }).ball(0.095, skin, ...wrist, { ...W, hide: -1 });
    m.thorn(wrist[0] + 0.03, wrist[1] + 0.05, wrist[2], 0.7, 0.32, 0.055, 0.8, -0.4, horn, W);
    tips.slice(0, 5).forEach((t) => { m.rod(wrist, t, 0.055, 0.014, back, W); m.cone(0.022, 0.13, 5, horn, t[0] - 0.03, t[1], t[2] + s * 0.03, { ...W, rot: [s * 1.1, 0, 0.8] }); });
    const web = (hub: P3, a: P3, b: P3, bow = 1) => {
      const U = 5, V = 6, P = (i: number, j: number): P3 => { const u = i / U, v = j / V, dip = 1 - 0.17 * bow * Math.sin(v * Math.PI) * u; return [0, 1, 2].map((q) => hub[q] + (a[q] + (b[q] - a[q]) * v - hub[q]) * u * dip - (q === 1 ? Math.sin(v * Math.PI) * u * 0.13 * bow : 0)) as P3; };
      // Zum Rand hin heller, als schiene Licht hindurch
      for (let i = 0; i < U; i++) { const tris: number[][] = []; for (let j = 0; j < V; j++) { const [A, B, C, D] = [P(i, j), P(i + 1, j), P(i, j + 1), P(i + 1, j + 1)]; tris.push(A, B, C, B, D, C); } const c = "#" + new THREE.Color("#3f6885").lerp(new THREE.Color("#8fb6cd"), bow ? i / (U - 1) : 0.25).getHexString(); for (const y of [1, -1]) m.sheet(tris, c, [0, y, 0], { ...W, hide: 0.35 }); }
    };
    for (let i = 0; i < 5; i++) web(wrist, tips[i], tips[i + 1]);
    web(tips[5], wrist, elbow, 0); web(tips[5], elbow, w(0, 0, 0), 0);
  }
  return m;
}

export const BEAST_MODELS: Record<string, () => Model> = {
  hare: () => spoons(animal(HARE, { iris: "#2f1d12", long: 0.27, high: 0.2, side: 1.3 })),
  deer: () => antlers(ears(animal(DEER, { iris: "#2b1a10", long: 0.3, high: 0.21, side: 1.3 }), DEER, 0.2, 0.06, true, 0.5)),
  wolf: () => claws(ears(animal(WOLF, { iris: "#c98a34", long: 0.23, high: 0.125, tilt: 0.4, glow: 0.25 }), WOLF, 0.2, 0.075, true), WOLF, 0.05),
  boar: () => tusks(ears(animal(BOAR, { iris: "#4a3322", long: 0.17, high: 0.11, tilt: 0.2, side: 1.1 }), BOAR, 0.18, 0.08, true, 0.5)),
  bear: () => claws(ears(animal(BEAR, { iris: "#5c4028", long: 0.16, high: 0.105, tilt: 0.25 }), BEAR, 0.1, 0.1, false), BEAR, 0.1),
  boss: () => frost(claws(ears(animal(BOSS, { iris: "#58c8ff", long: 0.19, high: 0.115, tilt: 0.45, glow: 0.8 }), BOSS, 0.1, 0.1, false), BOSS, 0.13)),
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
/** Kuppelofen aus Stein und Lehm. Das Feuerloch zeigt zur Kamera, also nach +x und +z */
export function ovenModel(): Model {
  const m = new Model(), clay = "#7a5642", dark = "#5c3e2f", q = Math.PI / 4;
  for (let k = 1; k < 9; k++) { const a = q + (k / 9) * 6.283; m.rock(0.19, STONE, Math.cos(a) * 0.52, 0.12, Math.sin(a) * 0.52, { rot: [k, k * 2, 0], s: [1.15, 0.9, 1.15], jitter: 0.3 }); }
  m.cyl(0.54, 0.58, 0.2, 14, "#565a62", 0, 0.1, 0);
  m.ball(0.56, clay, 0, 0.36, 0, { s: [1, 1.1, 1], jitter: 0.14 }).ball(0.3, "#8a6650", -0.06, 0.8, -0.06, { s: [1, 0.55, 1] });
  m.cyl(0.11, 0.17, 0.42, 9, dark, -0.16, 1.02, -0.2, { jitter: 0.15 }).cyl(0.15, 0.13, 0.08, 9, clay, -0.16, 1.25, -0.2).cyl(0.09, 0.09, 0.02, 9, "#160d09", -0.16, 1.295, -0.2);
  const at = (side: number, out: number) => [Math.SQRT1_2 * (out + side), Math.SQRT1_2 * (out - side)];
  // Dunkles Feuerloch mit Glut, darum ein gemauerter Bogen und eine Steinplatte davor
  const [hx, hz] = at(0, 0.46), [gx, gz] = at(0, 0.58), [px, pz] = at(0, 0.66);
  m.ball(0.25, "#1a0d08", hx, 0.4, hz, { s: [1, 1.05, 0.62], rot: [0, q, 0] }).ball(0.16, "#ff7a1e", gx, 0.27, gz, { s: [1.1, 0.55, 0.5], rot: [0, q, 0], glow: 0.9 });
  for (let k = 0; k <= 6; k++) { const a = (k / 6) * Math.PI, [x, z] = at(Math.cos(a) * 0.29, 0.53); m.box(0.13, 0.14, 0.2, k % 2 ? "#7b808a" : "#62676f", x, 0.36 + Math.sin(a) * 0.3, z, { rot: [0, q, a], jitter: 0.2 }); }
  return m.box(0.62, 0.1, 0.24, "#6a6f78", px, 0.13, pz, { rot: [0, q, 0], jitter: 0.15 });
}
/** Gekreuzte, angespitzte Pfähle mit Steinen am Fuß */
export function spikesModel(): Model {
  const m = new Model(), tip = "#d9b98a";
  for (let k = 0; k < 8; k++) {
    const a = (k / 8) * 6.283 + 0.2, c = Math.cos(a), s = Math.sin(a), out = k % 2 ? 0.56 : 0.48, h = k % 2 ? 0.62 : 0.86;
    m.rod([-c * 0.12, 0.02, -s * 0.12], [c * out, h, s * out], 0.06, 0.045, WOOD, { jitter: 0.25 });
    m.rod([c * out, h, s * out], [c * (out + 0.13), h + 0.17, s * (out + 0.13)], 0.045, 0.004, tip);
  }
  m.cyl(0.15, 0.17, 0.12, 8, "#9c7a4e", 0, 0.24, 0);
  for (let k = 0; k < 5; k++) m.rock(0.12, STONE, Math.cos(k * 1.257) * 0.26, 0.06, Math.sin(k * 1.257) * 0.26, { rot: [k, k, 0], jitter: 0.3 });
  return m;
}
/** Ein Feld Lehmwall, schließt mit Nachbarn lückenlos ab */
export function mudModel(): Model {
  const m = new Model();
  m.box(1.06, 0.34, 0.98, "#5a3f31", 0, 0.14, 0, { jitter: 0.12 }).box(1, 0.66, 0.84, "#76543f", 0, 0.6, 0, { jitter: 0.12 });
  for (let r = 0; r < 3; r++) for (const x of [-0.26, 0.26]) for (const z of [-0.43, 0.43]) m.box(0.46, 0.15, 0.06, r % 2 ? "#85614a" : "#694835", x + (r % 2 ? 0.06 : -0.03), 0.4 + r * 0.2, z, { jitter: 0.25 });
  for (const x of [-0.38, 0.38]) for (const z of [-0.3, 0.3]) m.cyl(0.055, 0.065, 1.25, 7, WOOD, x, 0.6, z, { jitter: 0.2 });
  return m.ball(0.3, SNOW, -0.16, 0.92, 0.06, { s: [1.1, 0.25, 0.9] }).ball(0.2, SNOW, 0.28, 0.92, -0.14, { s: [1, 0.25, 1] });
}
/** Lehmgrube: rotbraune Buckel, ein Spaten voll ist schon abgestochen */
export function clayModel(): Model {
  const m = new Model(), c = ["#7d4f39", "#68402e", "#8d5f47"];
  for (const [x, z, r, k] of [[0, 0, 0.42, 0], [0.3, 0.2, 0.28, 1], [-0.3, 0.16, 0.3, 2], [0.06, -0.32, 0.28, 1], [-0.22, -0.24, 0.22, 0]]) m.ball(r, c[k], x, r * 0.2, z, { s: [1, 0.72, 1], jitter: 0.2 });
  m.box(0.2, 0.14, 0.17, c[2], 0.44, 0.07, -0.2, { rot: [0, 0.5, 0], jitter: 0.25 }).box(0.17, 0.13, 0.16, c[0], 0.42, 0.2, -0.17, { rot: [0, 1.1, 0.1], jitter: 0.25 });
  return m.ball(0.2, SNOW, -0.3, 0.24, 0.12, { s: [1, 0.3, 1] }).ball(0.16, SNOW, 0.05, 0.32, -0.12, { s: [1.2, 0.25, 1] });
}
