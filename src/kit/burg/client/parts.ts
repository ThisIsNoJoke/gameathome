// src/kit/burg/client/parts.ts — GEMEINSAM (Nashornalarm, Alte Mauern). Figuren und Kleinteile, die beide Spiele brauchen.
import { Model, type Opt, Part } from "./geo";

const SKIN = "#e8b48a", WOOD = "#8a5a33", DARK = "#4b3020", IRON = "#8d99a6";
type V3 = [number, number, number];

/** Siedler: knubbelig, damit man ihn auch klein erkennt. Die Spielerfarbe sitzt auf Kittel und Kopfbedeckung */
export function settler(hat: "stroh" | "kapuze"): Model {
  const m = new Model(), leg = (s: number): Opt => ({ part: s > 0 ? Part.LegA : Part.LegB, pivot: [0, 0.36, s * 0.1] }), arm = (s: number): Opt => ({ part: s > 0 ? Part.Arm : Part.ArmOff, pivot: [0, 0.68, s * 0.24] });
  for (const s of [-1, 1]) {
    m.cyl(0.085, 0.075, 0.3, 8, "#5d4a3a", 0, 0.22, s * 0.1, leg(s)).brick(0.24, 0.12, 0.14, "#3a2a20", 0.035, 0.06, s * 0.1, leg(s), 0.03);
    m.rod([0, 0.68, s * 0.23], [0.06, 0.45, s * 0.29], 0.075, 0.06, "#ffffff", { ...arm(s), team: 1 }).ball(0.07, SKIN, 0.07, 0.41, s * 0.29, arm(s));
  }
  m.cyl(0.17, 0.23, 0.38, 10, "#f2f2f2", 0, 0.54, 0, { team: 1 }).cyl(0.235, 0.235, 0.06, 10, DARK, 0, 0.42, 0).box(0.05, 0.08, 0.09, "#e0b040", 0.225, 0.42, 0);
  m.ball(0.165, SKIN, 0.015, 0.87, 0, { s: [1, 1.05, 1] }).ball(0.035, SKIN, 0.18, 0.86, 0);
  for (const s of [-1, 1]) m.ball(0.024, "#1c1512", 0.155, 0.905, s * 0.062);
  if (hat === "stroh") m.cyl(0.3, 0.31, 0.03, 14, "#d9b25f", 0, 0.985, 0).cyl(0.13, 0.17, 0.14, 12, "#e3c071", 0, 1.06, 0).cyl(0.176, 0.178, 0.05, 12, "#ffffff", 0, 1.02, 0, { team: 1 }).ball(0.1, "#7a4a28", -0.1, 0.85, 0, { s: [0.9, 1.1, 1.5] });
  else m.cone(0.2, 0.36, 10, "#f4f4f4", -0.055, 1.05, 0, { team: 1, rot: [0, 0, 0.35] }).ball(0.185, "#f4f4f4", -0.035, 0.88, 0, { team: 1, s: [0.95, 1.05, 1.08] }).cyl(0.1, 0.24, 0.5, 9, "#e6e6e6", -0.13, 0.55, 0, { team: 1, s: [0.6, 1, 1.1], rot: [0, 0, -0.16] });
  // Hammer in der rechten Hand
  return m.rod([0.05, 0.4, 0.29], [0.3, 0.56, 0.3], 0.018, 0.018, WOOD, arm(1)).brick(0.1, 0.18, 0.1, IRON, 0.32, 0.58, 0.3, { ...arm(1), rot: [0, 0, 0.55] }, 0.02);
}
/** Geschosse und Splitter unter festen Namen */
export function bits(): Record<string, () => Model> {
  return {
    chip: () => new Model().box(1, 1, 1, "#ffffff", 0, 0, 0, { team: 1 }),
    "fly-stone": () => new Model().rock(0.1, "#8b8379", 0, 0, 0),
    "fly-boulder": () => new Model().rock(0.2, "#7d756c", 0, 0, 0, { jitter: 0.3 }),
    "fly-arrow": () => new Model().rod([-0.28, 0, 0], [0.2, 0, 0], 0.016, 0.016, "#c9a06a").cone(0.035, 0.12, 5, "#e6edf3", 0.25, 0, 0, { rot: [0, 0, -1.57] }).box(0.12, 0.07, 0.012, "#ffffff", -0.25, 0, 0),
    "fly-spear": () => new Model().rod([-0.6, 0, 0], [0.5, 0, 0], 0.028, 0.028, "#a5713f").cone(0.07, 0.3, 6, "#dfe8f0", 0.62, 0, 0, { rot: [0, 0, -1.57] }),
    "fly-mud": () => new Model().ball(0.15, "#6b4a2b", 0, 0, 0).ball(0.08, "#7d5936", -0.14, 0.03, 0),
    "fly-frost": () => new Model().add(new Model().rock(0.13, "#9fe4ff", 0, 0, 0, { glow: 0.8 }).build(), "#9fe4ff", 0, 0, 0, { glow: 0.8 }),
    "fly-poison": () => new Model().ball(0.13, "#8be04a", 0, 0, 0, { glow: 0.6 }).ball(0.07, "#b6f27a", -0.12, 0.04, 0.03, { glow: 0.6 }),
  };
}
/** Goldader: zwei Felsbuckel mit goldenen Adern */
export function goldVein(stone: string): Model {
  const m = new Model(), g = "#ffc933";
  m.rock(0.55, stone, -0.35, 0.18, -0.25, { s: [1.1, 0.8, 1], jitter: 0.25 }).rock(0.48, stone, 0.4, 0.14, 0.2, { s: [1, 0.85, 1.1], jitter: 0.25 }).rock(0.34, stone, 0.35, 0.1, -0.5, { jitter: 0.25 }).rock(0.3, stone, -0.45, 0.08, 0.5, { jitter: 0.25 });
  for (const [x, y, z, r] of [[-0.3, 0.6, -0.1, 0.16], [-0.6, 0.42, -0.35, 0.13], [0.35, 0.52, 0.3, 0.17], [0.65, 0.3, 0, 0.12], [0.3, 0.38, -0.45, 0.13], [-0.4, 0.32, 0.5, 0.13], [0, 0.3, 0.1, 0.11]] as [number, number, number, number][]) m.add(new Model().rock(r, g, 0, 0, 0).build(), g, x, y, z, { glow: 0.28, rot: [x * 5, z * 7, 0], s: [1, 1.35, 1] });
  return m;
}
/** Stützen, Tor und Förderrad einer Goldmine, 2 x 2 Kacheln, je Stufe reicher */
export function mineHouse(lv: number, stone: string, roof: string): Model {
  const m = goldVein(stone), W = "#7c5230";
  for (const s of [-1, 1]) m.rod([0.45, 0, s * 0.42], [0.35, 0.95, s * 0.32], 0.07, 0.06, W).rod([-0.5, 0.3, s * 0.42], [-0.3, 1.2 + lv * 0.08, s * 0.1], 0.06, 0.05, W);
  m.brick(0.16, 0.14, 0.95, W, 0.36, 0.98, 0).box(0.06, 0.7, 0.56, "#1a1310", 0.36, 0.45, 0).roof(0.6, 1.1, 0.34, roof, 0.2, 1.04, 0, { team: 0.55 });
  m.cyl(0.3, 0.3, 0.07, 12, "#5b3b22", -0.3, 1.25 + lv * 0.08, 0, { rot: [1.571, 0, 0], part: Part.Roll, pivot: [-0.3, 1.25 + lv * 0.08, 0] });
  for (let i = 0; i < 4; i++) { const a = (i / 4) * Math.PI; m.box(0.56, 0.05, 0.09, "#c99a5c", -0.3, 1.25 + lv * 0.08, 0, { rot: [0, 0, a], part: Part.Roll, pivot: [-0.3, 1.25 + lv * 0.08, 0] }); }
  // Lore, mit jeder Stufe voller
  m.brick(0.34, 0.2, 0.28, IRON, 0.74, 0.2, 0.15, {}, 0.03); for (const [x, z] of [[0.64, 0.02], [0.84, 0.02], [0.64, 0.3], [0.84, 0.3]]) m.cyl(0.06, 0.06, 0.04, 8, "#39424c", x, 0.07, z, { rot: [1.571, 0, 0] });
  for (let i = 0; i <= lv * 2; i++) m.ball(0.075, "#ffcf3f", 0.66 + (i % 3) * 0.08, 0.32 + Math.floor(i / 3) * 0.07, 0.07 + (i % 2) * 0.13, { glow: 0.3 });
  return m;
}
export const TREE_BARK = "#6b4c33";
/** Laubbaum aus runden Ballen, crown gibt Form und Farbe vor */
export function leafy(h: number, crown: [x: number, y: number, z: number, r: number][], dark: string, light: string, bark = TREE_BARK, flat = 0.78): Model {
  const m = new Model().rod([0, 0, 0], [0.04, h * 0.65, 0.02], 0.1, 0.06, bark);
  for (const [x, y, z, r] of crown) { if (Math.hypot(x, z) > 0.2) m.rod([0.03, h * 0.45, 0], [x * 0.8, y * h - r * 0.3, z * 0.8], 0.045, 0.025, bark); m.add(new Model().rock(r, dark, 0, 0, 0).build(), dark, x, y * h, z, { top: light, s: [1, flat, 1], jitter: 0.12, rot: [0, x * 9, 0] }).ball(r * 0.82, dark, x, y * h + r * 0.16, z, { top: light, s: [1, flat, 1] }); }
  return m;
}
export function pine(h: number, dark: string, light: string, snow = ""): Model {
  const m = new Model().cyl(0.05, 0.09, h * 0.4, 6, TREE_BARK, 0, h * 0.18, 0);
  for (let i = 0; i < 4; i++) { const r = 0.52 - i * 0.11, y = h * (0.28 + i * 0.19); m.cone(r, h * 0.34, 8, dark, 0, y, 0, { top: light, rot: [0, i * 0.7, 0] }); if (snow) m.cone(r * 0.74, h * 0.24, 8, snow, 0, y + h * 0.065, 0, { rot: [0, i * 0.7, 0] }); }
  return m;
}
export function tuft(color: string, top: string, n = 5, h = 0.22): Model { const m = new Model(); for (let i = 0; i < n; i++) { const a = (i / n) * 6.3, r = 0.06 + (i % 2) * 0.04; m.cone(0.024, h * (0.7 + (i % 3) * 0.25), 3, color, Math.cos(a) * r, h * 0.4, Math.sin(a) * r, { top, rot: [Math.sin(a) * 0.35, 0, -Math.cos(a) * 0.35] }); } return m; }
export function boulder(a: string, b: string, kind: number): Model {
  const m = new Model(), r: [number, number, number, number, V3][] = [[[0, 0.3, 0, 0.62, [1, 0.95, 1]], [0.25, 0.12, 0.3, 0.34, [1, 1, 1]]], [[-0.05, 0.35, 0, 0.58, [0.95, 1.2, 1.05]], [0.3, 0.2, -0.2, 0.4, [1, 1.1, 1]]], [[0.1, 0.25, 0.05, 0.64, [1.05, 0.85, 0.95]], [-0.3, 0.3, -0.15, 0.4, [1, 1.3, 1]], [0.1, 0.15, 0.4, 0.28, [1, 1, 1]]]][kind % 3] as [number, number, number, number, V3][];
  for (const [x, y, z, R, s] of r) m.add(new Model().rock(R, a, 0, 0, 0).build(), a, x, y, z, { top: b, s, jitter: 0.2, rot: [x * 3, kind + z * 4, 0] });
  return m;
}
