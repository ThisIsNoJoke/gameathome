// client/models.ts — Tiere, Feuerstellen und Kisten aus dem Baukasten. Blickrichtung ist +x, Boden ist y=0, 1 Einheit = 1 Kachel.
import { Model, Part } from "./geo";

const WOOD = "#5e4128", STONE = "#6f747c", SNOW = "#e8eef7";
type Beast = { fur: string; dark: string; belly: string; len: number; high: number; fat: number; leg: number; thick: number; head: number; snout: number; neck: number; tail: number; back?: string };

/** Vierbeiner aus weichen Formen: Rumpf, Schultern, Hinterhand, Hals, Kopf, vier Beine */
function animal(b: Beast): Model {
  const m = new Model(), hip = b.leg, y = hip + b.high * 0.42, L = b.len / 2;
  m.ball(0.5, b.fur, 0, y, 0, { s: [b.len * 1.05, b.high, b.fat], jitter: 0.22 });
  m.ball(0.5, b.fur, L * 0.62, y + b.high * 0.06, 0, { s: [b.len * 0.52, b.high * 1.16, b.fat * 1.1], jitter: 0.25 });
  m.ball(0.5, b.fur, -L * 0.62, y - b.high * 0.02, 0, { s: [b.len * 0.5, b.high * 1.04, b.fat * 1.05], jitter: 0.25 });
  m.ball(0.5, b.belly, 0, y - b.high * 0.17, 0, { s: [b.len * 0.95, b.high * 0.8, b.fat * 0.88] });
  m.ball(0.5, b.back ?? b.dark, -L * 0.05, y + b.high * 0.2, 0, { s: [b.len * 1.1, b.high * 0.78, b.fat * 0.72], jitter: 0.3 });
  for (const [x, part] of [[L * 0.72, 0], [-L * 0.72, 1]] as [number, number][]) for (const side of [-1, 1]) {
    const o = { part: (side > 0) === !!part ? Part.LegA : Part.LegB, pivot: [x, hip, 0] as [number, number, number] }, z = side * b.fat * 0.3;
    m.cyl(b.thick, b.thick * 0.7, hip * 1.1, 8, b.fur, x, hip * 0.62, z, o);
    m.cyl(b.thick * 0.68, b.thick * 0.55, hip * 0.5, 8, b.dark, x + 0.01, hip * 0.25, z, o);
    m.ball(b.thick * 0.85, b.dark, x + b.thick * 0.4, b.thick * 0.35, z, { ...o, s: [1.3, 0.55, 1] });
  }
  const hx = L + b.neck * 0.7 + b.head * 0.2, hy = y + b.high * 0.3 + b.neck * 0.7, o = { part: Part.Head, pivot: [L * 0.6, y + b.high * 0.2, 0] as [number, number, number] };
  m.ball(0.5, b.fur, (L * 0.7 + hx) / 2, (y + b.high * 0.15 + hy) / 2, 0, { ...o, s: [b.neck + b.head * 1.3, b.high * 0.62, b.fat * 0.62], rot: [0, 0, Math.atan2(hy - y, hx - L * 0.6) * 0.8], jitter: 0.2 });
  m.ball(b.head, b.fur, hx, hy, 0, { ...o, s: [1.1, 0.95, 0.95], jitter: 0.15 });
  m.cyl(b.head * 0.38, b.head * 0.6, b.snout, 9, b.belly, hx + b.head * 0.6 + b.snout * 0.3, hy - b.head * 0.22, 0, { ...o, rot: [0, 0, -Math.PI / 2 - 0.12] });
  m.ball(b.head * 0.24, "#15120f", hx + b.head * 0.62 + b.snout * 0.8, hy - b.head * 0.22, 0, o);
  for (const s of [-1, 1]) m.ball(b.head * 0.13, "#ffcf6b", hx + b.head * 0.78, hy + b.head * 0.22, s * b.head * 0.45, { ...o, glow: 1.2 });
  if (b.tail) m.ball(0.5, b.dark, -L - b.tail * 0.38, y - b.tail * 0.12, 0, { part: Part.Tail, pivot: [-L, y, 0], s: [b.tail, b.high * 0.3, b.fat * 0.34], rot: [0, 0, 0.55] });
  return m;
}
/** Kopfmitte, wie in animal() gerechnet */
const head = (b: Beast) => ({ x: b.len / 2 + b.neck * 0.7 + b.head * 0.2, y: b.leg + b.high * 0.72 + b.neck * 0.7, o: { part: Part.Head, pivot: [b.len * 0.3, b.leg + b.high * 0.62, 0] as [number, number, number] } });

const WOLF: Beast = { fur: "#6d7078", dark: "#3b3d45", belly: "#a8a69f", len: 0.98, high: 0.42, fat: 0.38, leg: 0.44, thick: 0.068, head: 0.17, snout: 0.22, neck: 0.2, tail: 0.5 };
const BOAR: Beast = { fur: "#4c3a2e", dark: "#2a201a", belly: "#5d4838", len: 1.12, high: 0.62, fat: 0.52, leg: 0.34, thick: 0.075, head: 0.24, snout: 0.3, neck: 0.04, tail: 0.14 };
const BEAR: Beast = { fur: "#54392a", dark: "#38261c", belly: "#644735", len: 1.55, high: 0.86, fat: 0.8, leg: 0.5, thick: 0.17, head: 0.29, snout: 0.26, neck: 0.12, tail: 0 };
const BOSS: Beast = { ...BEAR, fur: "#c3ccd8", dark: "#8492a6", belly: "#97a3b4", back: "#e6edf6" };
const DEER: Beast = { fur: "#8a6240", dark: "#5a3e29", belly: "#c4a582", len: 1.05, high: 0.46, fat: 0.36, leg: 0.68, thick: 0.05, head: 0.15, snout: 0.2, neck: 0.42, tail: 0.14 };
const HARE: Beast = { fur: "#c9c2b6", dark: "#8d8579", belly: "#efece6", len: 0.4, high: 0.26, fat: 0.24, leg: 0.12, thick: 0.035, head: 0.1, snout: 0.05, neck: 0.06, tail: 0.09 };

function ears(m: Model, b: Beast, h: number, w: number, sharp: boolean): Model {
  const k = head(b);
  for (const s of [-1, 1]) {
    if (sharp) m.cone(w, h, 6, b.dark, k.x - b.head * 0.2, k.y + b.head * 0.75 + h * 0.3, s * b.head * 0.55, { ...k.o, rot: [s * 0.25, 0, 0.1] });
    else m.ball(w, b.dark, k.x - b.head * 0.15, k.y + b.head * 0.8, s * b.head * 0.7, { ...k.o, s: [0.7, h / w, 1] });
  }
  return m;
}
function tusks(m: Model, b: Beast): Model {
  const k = head(b);
  for (const s of [-1, 1]) m.cone(0.03, 0.17, 6, "#efe6cf", k.x + b.head + 0.08, k.y - 0.03, s * 0.11, { ...k.o, rot: [s * 0.4, 0, -0.2] });
  for (let i = 0; i < 9; i++) m.cone(0.05, 0.2, 4, b.dark, 0.5 - i * 0.11, b.leg + b.high * 0.96 - (i - 3) ** 2 * 0.004, 0, { rot: [0, 0, 0.5] });
  return m;
}
function antlers(m: Model): Model {
  const k = head(DEER), c = "#cdb891";
  for (const s of [-1, 1]) {
    m.cyl(0.018, 0.026, 0.5, 5, c, k.x - 0.12, k.y + 0.34, s * 0.16, { ...k.o, rot: [s * 0.5, 0, 0.35] });
    for (const [h, a] of [[0.28, -0.7], [0.42, -0.5], [0.52, 0.9]] as [number, number][]) m.cyl(0.01, 0.016, 0.22, 4, c, k.x - 0.1 - h * 0.12 - Math.sin(a) * 0.09, k.y + h, s * (0.09 + h * 0.3), { ...k.o, rot: [s * 0.3, 0, a] });
  }
  return m;
}
/** Eiszapfen und Narben machen den Urbären kenntlich */
function frost(m: Model): Model {
  for (let i = 0; i < 16; i++) { const t = i / 15, x = 0.75 - t * 1.5; m.cone(0.07, 0.3 + (i % 3) * 0.13, 5, i % 2 ? "#bfe6ff" : "#8fd0ff", x, BOSS.leg + BOSS.high * 0.98 - (t - 0.35) ** 2 * 0.35, (i % 3 - 1) * 0.17, { rot: [(i % 3 - 1) * 0.45, 0, 0.35], glow: 0.5 }); }
  return m;
}
export const BEAST_MODELS: Record<string, () => Model> = {
  hare: () => ears(animal(HARE), HARE, 0.17, 0.035, false),
  deer: () => antlers(ears(animal(DEER), DEER, 0.14, 0.045, true)),
  wolf: () => ears(animal(WOLF), WOLF, 0.17, 0.06, true),
  boar: () => tusks(ears(animal(BOAR), BOAR, 0.15, 0.07, true), BOAR),
  bear: () => ears(animal(BEAR), BEAR, 0.09, 0.09, false),
  boss: () => frost(ears(animal(BOSS), BOSS, 0.09, 0.09, false)),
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
