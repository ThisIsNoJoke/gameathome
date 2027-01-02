// src/games/alte-mauern/client/city.ts — die untergegangene Stadt: Mauerreste mit Fenstern, Säulen, Kolosse, Pflaster und Fundstücke in den Räumen.
// Heller Kalkstein, verblasstes Türkis und Bronze gehören der alten Stadt, das Grau der Burgen den Spielern.
import type { Dresser } from "../../../kit/burg/client/stage";
import { Model, type Opt } from "../../../kit/burg/client/geo";
import { noise, rng, T } from "../../../kit/burg/land";
import { Build, Floor, Relic } from "../map";

const A = "#bdac86", B = "#cfbf9b", C = "#94855f", D = "#71644c", HOLE = "#3d352b", GLAZE = "#3d8780", BRONZE = "#6f9a82", CLAY = "#b8704a", WOOD = "#7a5a3c", WOOD2 = "#9b7750", PAPER = "#efe3c2";
const rnd = (i: number) => { const v = Math.sin(i * 127.1 + 11.3) * 43758.5; return v - Math.floor(v); };
const both = (f: (s: number) => void) => { f(1); f(-1); };
/** Wie hoch ein Stück noch steht */
const enum Form { Low = 0, Mid = 1, Window = 2, Tall = 3 }
const HEIGHT = [0.42, 1, 1.72, 1.9], THICK: Record<number, number> = { [Build.House]: 0.46, [Build.City]: 0.86, [Build.Tower]: 0.64, [Build.Hall]: 0.52, [Build.Arcade]: 0.6 };
/** Was die Natur je Viertel daraus macht: Moos, Schnee, Sand, Ranken, Gras */
function cover(m: Model, zone: number, x: number, y: number, z: number, w: number, d: number, seed: number): void {
  const q = rnd(seed * 3.7);
  if (zone === 1) m.brick(w * 0.96, 0.1, d * 1.06, "#f3f8fc", x, y + 0.03, z, {}, 0.045);
  else if (zone === 2) { if (q > 0.5) m.ball(0.3, "#dfbd7e", x + (q - 0.75) * 0.6, 0.02, z + d * 0.62, { s: [1.5, 0.55, 1] }); }
  else if (q > (zone === 4 ? 0.6 : 0.3)) {
    const c = zone === 3 ? "#4d5f2c" : "#5f7f3c", t = zone === 3 ? "#7d8a40" : "#98b75c"; m.ball(0.2, c, x + (q - 0.6) * 0.5, y, z, { top: t, s: [1.25, 0.4, (d / 0.4) * 0.9] });
    // Ranken hängen an der Vorderseite herunter
    if (q > 0.7) for (let i = 0; i < 4; i++) { const u = x - w * 0.36 + (i + rnd(seed * 3 + i) * 0.8) * w * 0.2, l = y * (0.15 + rnd(seed * 5 + i) * 0.6); m.box(0.045, l, 0.03, c, u, y - l / 2, z + d / 2 + 0.03); for (let j = 0.1; j < l; j += 0.15) m.box(0.12, 0.09, 0.03, (i + Math.round(j * 9)) % 2 ? c : t, u + (rnd(j * 50 + i) - 0.5) * 0.08, y - j, z + d / 2 + 0.05, { rot: [0.2, 0, 0.785] }); }
  }
}
/** Wandstück zwischen zwei Kachelmitten, entlang x. len ist 1, oder 1,41 in der Schräge */
function wall(form: Form, style: number, zone: number, seed: number, len: number): Model {
  const m = new Model(), t = THICK[style], h = HEIGHT[form] * (style === Build.Tower ? 1.35 : 1), R = (i: number) => rnd(seed * 17 + form * 5 + i), body = form === Form.Window ? h * 0.42 : h;
  m.box(len, 0.16, t + 0.12, C, 0, 0.08, 0);
  // Arkade: offener Bogen auf Pfeilern statt geschlossener Wand
  const open = form === Form.Window || (style === Build.Arcade && form === Form.Tall);
  if (!open) m.box(len, h, t, A, 0, h / 2, 0);
  else {
    const low = style === Build.Arcade ? 0.3 : body, W = len * 0.3, top = h * 0.72; m.box(len, low, t, A, 0, low / 2, 0).box(0.03, top, t * 0.5, HOLE, 0, top / 2, 0, { s: [W * 2 / 0.03, 1, 0.1] });
    both((s) => m.box(len / 2 - W, h - low, t, A, s * (len / 4 + W / 2), low + (h - low) / 2, 0)); m.brick(W * 2 + 0.16, 0.08, t + 0.14, B, 0, low + 0.02, 0, {}, 0.02);
    for (let i = 0; i < 5; i++) { const a = (i / 4) * Math.PI; m.box(0.13, 0.17, t + 0.07, i % 2 ? C : B, Math.cos(a) * (W + 0.03), top - 0.16 + Math.sin(a) * 0.19, 0, { rot: [0, 0, a - 1.571] }); }
    m.box(len, h - top - 0.02, t, A, 0, (h + top) / 2 + 0.06, 0);
  }
  // Verblasstes Band der alten Stadt
  if (form === Form.Tall && style !== Build.City) { m.box(len, 0.15, t + 0.03, GLAZE, 0, h * 0.78, 0); both((s) => m.box(len, 0.045, t + 0.09, B, 0, h * 0.78 + s * 0.1, 0)); both((s) => { for (let i = 0; i < 3; i++) if (R(i + s * 4) > 0.4) m.box(0.09, 0.09, 0.02, PAPER, (i - 1) * len * 0.3, h * 0.78, s * (t / 2 + 0.02), { rot: [0, 0, 0.785] }); }); }
  if (style === Build.City) { m.box(len, 0.1, t + 0.06, B, 0, h * 0.55, 0); if (form > Form.Low) both((s) => m.box(0.2, h * 0.9, 0.1, C, 0, h * 0.45, s * (t / 2 + 0.03))); }
  if (style === Build.Tower && form === Form.Tall) both((s) => m.box(0.1, 0.5, 0.03, HOLE, 0, h * 0.5, s * (t / 2 + 0.005)));
  // Herausstehende Steine, abgeplatzter Putz und darunter Ziegel
  both((s) => { for (let i = 0; i < 2 + form; i++) { const q = R(i * 3 + s * 7), x = (R(i + s) - 0.5) * len * 0.8, y = 0.24 + q * Math.max(0.05, body - 0.45); m.box(0.2, 0.1, 0.04, q > 0.5 ? B : C, x, y, s * (t / 2 + 0.005)); } if (style === Build.House && form !== Form.Low && R(20 + s) > 0.45) for (let i = 0; i < 4; i++) m.box(0.15, 0.065, 0.02, i % 2 ? CLAY : "#a3603f", (i % 2) * 0.1 - 0.2 * s, 0.34 + i * 0.075, s * (t / 2 + 0.004)); });
  // Abbruchkante: Steine in verschiedener Höhe, dazwischen Lücken
  const n = Math.round(len * 4); for (let i = 0; i < n; i++) { const q = R(i * 5 + 2), g = q * (form === Form.Low ? 0.3 : 0.44) - 0.1; if (g > 0.03) m[q > 0.55 ? "brick" : "box"](len / n + 0.005, g + 0.08, t * (0.72 + R(i) * 0.26), q > 0.6 ? B : A, (i + 0.5) * (len / n) - len / 2, h + g / 2 - 0.02, (R(i + 9) - 0.5) * 0.08, {}, 0.03); }
  cover(m, zone, 0, h + 0.02, 0, len, t, seed + form * 7 + style); return m;
}
/** Ecke, Ende oder Rest eines Pfeilers */
function pier(form: Form, style: number, zone: number, seed: number, alone: boolean): Model {
  const m = new Model(), t = THICK[style] + (style === Build.City ? 0.2 : 0.1), h = HEIGHT[form] * (style === Build.Tower ? 1.35 : 1) + 0.07; m.box(t + 0.14, 0.2, t + 0.14, C, 0, 0.1, 0).brick(t, h, t, A, 0, h / 2, 0, {}, 0.03);
  for (let i = 0; i * 0.34 + 0.34 < h; i++) m.box(t + 0.05, 0.15, t + 0.05, i % 2 ? B : A, 0, 0.36 + i * 0.34, 0);
  if (form === Form.Tall) m.brick(t + 0.14, 0.1, t + 0.14, B, 0, h + 0.02, 0, {}, 0.03); m.brick(t * 0.55, 0.22, t * 0.7, B, -t * 0.16, h + 0.12, t * 0.08, { rot: [0, seed, 0.06] }, 0.04); if (seed % 2) m.brick(t * 0.4, 0.16, t * 0.4, A, t * 0.24, h + 0.06, -t * 0.2, { rot: [0.1, 0.5, 0] }, 0.04);
  if (alone) m.brick(0.34, 0.24, 0.28, B, t * 0.72, 0.12, t * 0.5, { rot: [0.1, 0.7, 0] }, 0.04).brick(0.24, 0.18, 0.22, A, -t * 0.6, 0.09, t * 0.72, { rot: [0, 0.3, 0.1] }, 0.04);
  cover(m, zone, 0, h + 0.05, 0, t, t, seed + form * 3); return m;
}
const drum = (m: Model, r: number, h: number, x: number, y: number, z: number, c = B, o: Opt = {}) => m.cyl(r, r, h, 10, c, x, y, z, { jitter: 0.16, ...o });
/** Säule: ganz, abgebrochen oder umgestürzt */
function column(state: number, zone: number): Model {
  const m = new Model().brick(0.72, 0.14, 0.72, C, 0, 0.07, 0, {}, 0.03).cyl(0.29, 0.33, 0.1, 12, B, 0, 0.19, 0), n = [5, 3, 1][state];
  for (let i = 0; i < n; i++) { drum(m, 0.235 - i * 0.006, 0.4, 0, 0.44 + i * 0.41, 0, i % 2 ? A : B); m.cyl(0.215, 0.215, 0.02, 10, C, 0, 0.645 + i * 0.41, 0); } const top = 0.24 + n * 0.41;
  if (state === 0) { m.cyl(0.33, 0.23, 0.14, 10, GLAZE, 0, top + 0.07, 0).brick(0.66, 0.13, 0.66, B, 0, top + 0.2, 0, {}, 0.03); both((s) => m.cyl(0.1, 0.1, 0.68, 8, B, s * 0.27, top + 0.1, 0, { rot: [1.571, 0, 0] })); m.brick(0.44, 0.16, 0.5, A, 0.05, top + 0.34, 0, { rot: [0, 0.2, 0.05] }, 0.04); cover(m, zone, 0, top + 0.43, 0, 0.5, 0.5, 5); }
  else { m.cyl(0.05, 0.225, 0.2, 7, A, 0.06, top + 0.08, 0.03); const o: Opt = { rot: [1.571, 0, 0.5] }; drum(m, 0.22, 0.4, 0.5, 0.2, 0.34, A, o); if (state === 2) { drum(m, 0.22, 0.42, 0.28, 0.2, 0.72, B, { rot: [1.571, 0, 0.35] }); drum(m, 0.2, 0.34, -0.5, 0.18, 0.3, B, { rot: [1.571, 0, -0.7] }); } cover(m, zone === 1 ? 4 : zone, 0, top, 0, 0.4, 0.4, 9 + state); }
  return m;
}
/** Steinernes Bücherregal im Archiv: Fächer mit Tafeln und Rollen, oben weggebrochen */
function rack(seed: number): Model {
  const m = new Model(), R = (i: number) => rnd(seed * 23 + i), rows = [4, 3, 2][seed % 3], h = rows * 0.4 + 0.1, hue = [CLAY, GLAZE, PAPER, "#8c6a3f", "#c9a860"]; m.box(1, 0.12, 0.56, C, 0, 0.06, 0).box(1, h, 0.08, D, 0, h / 2, 0);
  both((s) => m.brick(0.09, h + R(s + 2) * 0.3, 0.52, A, s * 0.46, h / 2 + 0.05, 0, {}, 0.02));
  for (let i = 0; i < rows; i++) { const y = 0.12 + i * 0.4, broken = i === rows - 1 || R(i) > 0.75; m.box(broken ? 0.5 : 0.9, 0.055, 0.5, B, broken ? -0.2 : 0, y + 0.37, 0, { rot: [0, 0, broken ? -0.16 : 0] }); both((s) => { for (let k = 0; k < 6; k++) { const q = R(i * 11 + k * 3 + s * 2); if (q < 0.3) continue; const c = hue[Math.floor(q * 50) % 5], x = -0.36 + k * 0.145; if (q > 0.8) m.cyl(0.05, 0.05, 0.19, 7, PAPER, x, y + 0.06, s * 0.14, { rot: [1.571, 0, 0] }); else m.box(0.085, 0.2 + q * 0.1, 0.17, c, x, y + 0.13 + q * 0.05, s * 0.14, { rot: [0, 0, q > 0.66 ? 0.28 : 0] }); } }); }
  return m;
}

// ---------- Fundstücke: liegen in den Räumen, versperren nichts und verschwinden unter Gebäuden ----------
const tablet = (m: Model, x: number, y: number, z: number, o: Opt, c = CLAY) => m.brick(0.2, 0.045, 0.28, c, x, y, z, o, 0.015).box(0.13, 0.05, 0.03, "#7f4a30", x, y + 0.003, z, o);
const jar = (m: Model, x: number, y: number, z: number, s: number, c: string, o: Opt = {}) => { const g = (v: number): number => y + v * s, p: Opt = { ...o, pivot: [0, 0, 0] }; m.cyl(0.14 * s, 0.07 * s, 0.2 * s, 9, c, x, g(0.1), z, p).cyl(0.07 * s, 0.14 * s, 0.13 * s, 9, c, x, g(0.265), z, p).cyl(0.085 * s, 0.065 * s, 0.07 * s, 9, c, x, g(0.36), z, p).cyl(0.142 * s, 0.142 * s, 0.035 * s, 9, c === CLAY ? PAPER : GLAZE, x, g(0.19), z, p); };
const shards = (m: Model, x: number, z: number, c: string) => { for (let i = 0; i < 5; i++) { const a = i * 1.3; m.box(0.11, 0.025, 0.08, i % 2 ? c : "#9a5b3c", x + Math.cos(a) * 0.17, 0.03 + (i % 2) * 0.02, z + Math.sin(a) * 0.15, { rot: [0.3, a, 0.35] }); } };
const FINDS: Record<string, () => Model> = {
  /** Holzregal, schief an der Wand, Bretter gebrochen */
  shelf: () => { const m = new Model(); both((s) => m.brick(0.06, 1.15 + s * 0.14, 0.26, WOOD, -0.06, 0.6, s * 0.36 - 0.02, { rot: [s * 0.05 + 0.06, 0, 0.05] }, 0.012)); for (const [y, a, l, z] of [[0.24, 0.02, 0.72, 0], [0.62, -0.28, 0.52, 0.13], [0.96, 0.2, 0.44, -0.16]]) m.brick(0.28, 0.045, l, WOOD2, -0.05, y, z, { rot: [a, 0, 0] }, 0.012); m.brick(0.05, 0.05, 0.6, WOOD2, 0.3, 0.04, 0.2, { rot: [0, 0.7, 0.04] }, 0.01).box(0.13, 0.2, 0.06, CLAY, -0.05, 0.37, -0.2).box(0.13, 0.22, 0.06, GLAZE, -0.05, 0.38, -0.1, { rot: [0.2, 0, 0] }); jar(m, -0.05, 0.27, 0.18, 0.62, CLAY); m.cyl(0.045, 0.045, 0.24, 7, PAPER, 0.28, 0.05, -0.2, { rot: [1.571, 0, 0.5] }); return tablet(m, 0.42, 0.04, -0.02, { rot: [0, 0.5, 0.05] }); },
  /** Ganz umgefallenes Regal mit verstreuten Rollen */
  fallen: () => { const m = new Model(); both((s) => m.brick(1.05, 0.24, 0.06, WOOD, 0, 0.14, s * 0.32, { rot: [0, 0.06, 0.03] }, 0.012)); for (const [x, a] of [[-0.44, 0], [-0.1, 0.2], [0.26, -0.1]]) m.brick(0.045, 0.24, 0.6, WOOD2, x, 0.15, 0, { rot: [0, a, a * 0.6] }, 0.012); for (let i = 0; i < 4; i++) m.cyl(0.045, 0.045, 0.24, 7, i % 2 ? PAPER : "#d8c596", 0.56 + (i % 2) * 0.12, 0.05, -0.3 + i * 0.19, { rot: [1.571, 0, i * 0.9] }); tablet(m, -0.27, 0.1, 0.05, { rot: [0.1, 0.5, 0.1] }); return tablet(m, 0.1, 0.12, -0.08, { rot: [0.2, 1.1, 0] }, GLAZE); },
  jars: () => { const m = new Model(); jar(m, -0.16, 0, -0.1, 1.5, CLAY); jar(m, 0.2, 0, -0.18, 1.1, "#caa26a"); m.cyl(0.17, 0.13, 0.3, 9, CLAY, 0.1, 0.16, 0.25, { rot: [1.35, 0, 0.6] }).cyl(0.12, 0.12, 0.02, 9, HOLE, 0.18, 0.18, 0.4, { rot: [1.35, 0, 0.6] }); shards(m, 0.34, 0.4, CLAY); return m; },
  table: () => { const m = new Model().brick(0.72, 0.06, 0.5, WOOD2, 0.02, 0.28, 0, { rot: [0, 0.1, -0.34] }, 0.015); for (const [x, z, h] of [[-0.26, 0.18, 0.4], [-0.26, -0.18, 0.4]]) m.box(0.06, h, 0.06, WOOD, x, h / 2, z); m.box(0.34, 0.06, 0.06, WOOD, 0.44, 0.04, 0.26, { rot: [0, 0.6, 0] }); jar(m, 0.46, 0, -0.2, 0.8, "#caa26a"); return m.cyl(0.13, 0.08, 0.05, 9, BRONZE, 0.1, 0.03, 0.42, { rot: [0.2, 0, 0.1] }); },
  bench: () => { const m = new Model().brick(0.84, 0.1, 0.3, B, 0.04, 0.32, 0, { rot: [0, 0, -0.07] }, 0.025).brick(0.13, 0.3, 0.26, A, -0.28, 0.15, 0, {}, 0.02).brick(0.13, 0.24, 0.26, A, 0.3, 0.12, 0, { rot: [0, 0.2, 0] }, 0.02); return m.brick(0.2, 0.12, 0.2, B, 0.56, 0.06, 0.16, { rot: [0, 0.5, 0.1] }, 0.03); },
  tablets: () => { const m = new Model(); for (const [x, y, z, a] of [[0, 0.03, 0, 0.1], [0.02, 0.085, 0.01, 0.5], [-0.01, 0.14, 0, -0.2], [0.3, 0.03, 0.2, 0.8], [-0.28, 0.03, 0.22, 2]]) tablet(m, x, y, z, { rot: [0, a, 0] }, y > 0.1 ? GLAZE : CLAY); for (let i = 0; i < 3; i++) m.cyl(0.045, 0.045, 0.26, 7, PAPER, -0.1 + i * 0.13, 0.05, -0.3, { rot: [1.571, 0, 0.3 * i] }); return m; },
  /** Abgebrochener Kopf eines Standbilds */
  bust: () => new Model().brick(0.34, 0.1, 0.34, C, -0.16, 0.05, -0.1, {}, 0.02).brick(0.3, 0.34, 0.28, B, 0.06, 0.18, 0.05, { rot: [0.5, 0.6, 0.35] }, 0.07).brick(0.08, 0.13, 0.07, A, 0.16, 0.25, 0.17, { rot: [0.5, 0.6, 0.35] }, 0.02).brick(0.34, 0.1, 0.32, GLAZE, 0, 0.32, -0.03, { rot: [0.5, 0.6, 0.35] }, 0.03).brick(0.15, 0.1, 0.13, B, 0.4, 0.05, -0.1, { rot: [0, 0.4, 0] }, 0.03),
  lamp: () => { const m = new Model(); for (let i = 0; i < 3; i++) { const a = i * 2.094; m.rod([Math.cos(a) * 0.24, 0, Math.sin(a) * 0.24], [0, 0.62, 0], 0.03, 0.025, BRONZE); } return m.cyl(0.26, 0.12, 0.14, 10, BRONZE, 0, 0.68, 0).cyl(0.21, 0.21, 0.03, 10, "#4a4038", 0, 0.745, 0).ball(0.05, "#8d8578", 0.06, 0.76, 0.02); },
  tomb: () => { const m = new Model().brick(1.0, 0.34, 0.52, A, 0, 0.17, 0, {}, 0.03).box(0.86, 0.02, 0.38, HOLE, 0, 0.345, 0).brick(0.94, 0.1, 0.54, B, 0.12, 0.38, 0.14, { rot: [0.14, 0.2, 0] }, 0.03); both((s) => m.box(0.86, 0.07, 0.02, GLAZE, 0, 0.2, s * 0.262)); return m; },
  anvil: () => new Model().brick(0.34, 0.3, 0.3, WOOD, 0, 0.15, 0, {}, 0.03).brick(0.5, 0.13, 0.2, "#5d646c", 0.02, 0.37, 0, {}, 0.03).cone(0.08, 0.2, 6, "#5d646c", 0.34, 0.38, 0, { rot: [0, 0, -1.571] }).brick(0.16, 0.1, 0.1, "#4a5058", 0.4, 0.05, 0.3, { rot: [0, 0.6, 0] }, 0.02).rod([0.1, 0.03, 0.42], [0.42, 0.05, 0.28], 0.02, 0.02, WOOD2).brick(0.14, 0.05, 0.08, "#c98a4a", -0.3, 0.03, 0.28, {}, 0.01).brick(0.14, 0.05, 0.08, "#c98a4a", -0.34, 0.08, 0.3, { rot: [0, 0.5, 0] }, 0.01),
  arms: () => { const m = new Model().cyl(0.27, 0.27, 0.05, 12, BRONZE, 0.1, 0.1, 0.1, { rot: [0.35, 0, 0.1] }).cyl(0.08, 0.08, 0.04, 8, "#c9a860", 0.1, 0.145, 0.115, { rot: [0.35, 0, 0.1] }); m.rod([-0.5, 0.03, -0.1], [0.3, 0.05, -0.4], 0.02, 0.02, WOOD2).cone(0.045, 0.16, 5, "#8d98a0", 0.38, 0.05, -0.43, { rot: [0, 0.36, -1.571] }); return m.rod([-0.34, 0.03, 0.3], [-0.16, 0.03, 0.06], 0.02, 0.02, WOOD2); },
  crate: () => { const m = new Model().brick(0.4, 0.34, 0.36, WOOD2, -0.12, 0.17, -0.06, { rot: [0, 0.2, 0] }, 0.015).box(0.42, 0.045, 0.38, WOOD, -0.12, 0.24, -0.06, { rot: [0, 0.2, 0] }).cyl(0.15, 0.15, 0.36, 9, WOOD, 0.3, 0.15, 0.18, { rot: [1.571, 0, 0.4] }); for (const d of [-0.11, 0.11]) m.cyl(0.158, 0.158, 0.03, 9, "#5d646c", 0.3 - d * 0.4, 0.15, 0.18 + d, { rot: [1.571, 0, 0.4] }); return m.brick(0.4, 0.03, 0.09, WOOD2, -0.1, 0.02, 0.36, { rot: [0, -0.4, 0] }, 0.01); },
  oven: () => new Model().ball(0.36, CLAY, 0, 0.1, 0, { s: [1, 0.95, 1], jitter: 0.1 }).cyl(0.42, 0.46, 0.14, 10, C, 0, 0.07, 0).box(0.05, 0.2, 0.22, HOLE, 0.34, 0.22, 0).cyl(0.07, 0.09, 0.2, 7, "#9a5b3c", -0.1, 0.48, 0).brick(0.16, 0.1, 0.13, CLAY, 0.44, 0.05, 0.3, { rot: [0, 0.5, 0] }, 0.02),
  bed: () => { const m = new Model().brick(0.95, 0.07, 0.5, WOOD, 0, 0.17, 0, { rot: [0.05, 0, -0.1] }, 0.015).brick(0.07, 0.5, 0.52, WOOD2, -0.46, 0.25, 0, { rot: [0, 0, 0.08] }, 0.015).brick(0.7, 0.05, 0.46, "#7f9a94", 0.06, 0.215, 0.03, { rot: [0.05, 0.06, -0.1] }, 0.02); return m.brick(0.18, 0.08, 0.34, PAPER, -0.32, 0.27, 0, { rot: [0, 0, -0.1] }, 0.03); },
  drums: () => { const m = new Model(); drum(m, 0.22, 0.34, -0.1, 0.2, 0, B, { rot: [1.571, 0, 0.3] }); drum(m, 0.21, 0.3, 0.34, 0.19, 0.22, A, { rot: [1.571, 0, 1.1] }); return m.brick(0.44, 0.14, 0.44, B, -0.3, 0.1, 0.42, { rot: [0.2, 0.5, 0.1] }, 0.03); },
  bones: () => { const m = new Model().ball(0.1, "#e9dfc8", -0.2, 0.09, 0, { s: [1.15, 0.95, 1] }).ball(0.028, HOLE, -0.11, 0.1, 0.04).ball(0.028, HOLE, -0.11, 0.1, -0.04); for (let i = 0; i < 4; i++) m.rod([0.02 + i * 0.09, 0.02, -0.13], [0.04 + i * 0.09, 0.1, 0.02], 0.016, 0.014, "#e3d7bb").rod([0.04 + i * 0.09, 0.1, 0.02], [0.03 + i * 0.09, 0.02, 0.14], 0.014, 0.012, "#e3d7bb"); return m; },
};
/** Was in welcher Ruine liegt, Reihenfolge wie RUINS, zuletzt die Wohnhäuser. Erst was an der Wand steht, dann was frei liegt */
const ROOMS: [string[], string[]][] = [
  [["crate"], ["arms", "crate", "bones"]], [["bust", "lamp"], ["lamp", "drums", "bust", "jars"]], [["shelf", "crate"], ["anvil", "crate", "arms"]], [["crate"], ["crate", "drums"]],
  [["bench", "tomb", "shelf"], ["bench", "tablets", "tomb"]], [["jars", "crate"], ["jars", "crate", "arms"]], [["bench"], ["arms", "bones", "drums", "bench"]], [["shelf", "fallen", "tablets"], ["fallen", "tablets", "tablets", "table"]],
  [["shelf", "jars", "bed", "oven", "shelf"], ["table", "jars", "fallen", "crate", "bones", "tablets"]],
];

// ---------- Kolosse ----------
function head(): Model {
  const m = new Model(); // halb versunken, blickt schräg nach oben
  const P = (x: number, y: number): [number, number] => [x * Math.cos(0.5) - y * Math.sin(0.5), x * Math.sin(0.5) + y * Math.cos(0.5) + 0.1], b = (w: number, h: number, d: number, c: string, x: number, y: number, z: number, e: number, t = 0) => { const [X, Y] = P(x, y); m.brick(w, h, d, c, X, Y, z, { rot: [0, 0, 0.5 + t] }, e); };
  b(1.3, 1.7, 1.5, B, 0, 0.55, 0, 0.3); b(0.9, 0.5, 1.1, A, 0.3, -0.18, 0, 0.18); b(0.22, 0.2, 1.24, A, 0.66, 0.98, 0, 0.08); b(0.34, 0.56, 0.28, B, 0.76, 0.62, 0, 0.1, 0.12); b(0.16, 0.1, 0.6, C, 0.71, 0.19, 0, 0.04); b(0.16, 0.1, 0.5, A, 0.7, 0.08, 0, 0.04);
  both((s) => { b(0.1, 0.17, 0.34, HOLE, 0.64, 0.79, s * 0.38, 0.05); b(0.12, 0.08, 0.28, B, 0.68, 0.76, s * 0.38, 0.03); b(0.5, 1.5, 0.16, GLAZE, -0.1, 0.45, s * 0.83, 0.06); for (const y of [0.1, 0.45, 0.8]) b(0.53, 0.1, 0.19, B, -0.1, y, s * 0.83, 0.03); });
  b(1.0, 0.16, 1.66, GLAZE, -0.06, 1.3, 0, 0.06); b(0.9, 0.22, 1.5, B, -0.14, 1.46, 0, 0.1); m.base = {};
  return m.brick(0.4, 0.28, 0.34, B, 0.75, 0.13, 0.75, { rot: [0.1, 0.6, 0.1] }, 0.06).brick(0.3, 0.2, 0.26, A, -0.6, 0.1, 0.85, { rot: [0, 0.3, 0.1] }, 0.05).brick(0.32, 0.2, 0.34, GLAZE, 0.5, 0.1, -0.88, { rot: [0.1, 0.9, 0] }, 0.05);
}
function hand(): Model {
  const m = new Model(); m.brick(0.56, 0.9, 0.95, A, -0.1, 0.42, 0, { rot: [0, 0, 0.1] }, 0.14).brick(0.64, 0.14, 1.0, GLAZE, -0.04, 0.2, 0, { rot: [0, 0, 0.1] }, 0.05);
  for (let i = 0; i < 4; i++) { const z = -0.36 + i * 0.24, l = [0.5, 0.62, 0.58, 0.3][i]; m.brick(0.24, l, 0.2, B, -0.12, 0.84 + l / 2, z, { rot: [0, 0, -0.1] }, 0.06); if (i < 3) m.brick(0.22, 0.36, 0.19, B, 0.03, 0.9 + l + 0.06, z, { rot: [0, 0, -0.85] }, 0.06); }
  return m.brick(0.24, 0.55, 0.24, B, 0.2, 0.72, 0.52, { rot: [-0.5, 0, -0.5] }, 0.07).brick(0.24, 0.3, 0.2, B, 0.72, 0.1, -0.3, { rot: [1.4, 0.4, 0] }, 0.06).brick(0.3, 0.2, 0.3, A, 0.6, 0.1, 0.6, { rot: [0.1, 0.5, 0] }, 0.05);
}
function statue(k: number): Model {
  const m = new Model().brick(0.94, 0.2, 0.94, C, 0, 0.1, 0, {}, 0.04).brick(0.78, 0.5, 0.78, A, 0, 0.44, 0, {}, 0.04).brick(0.88, 0.1, 0.88, B, 0, 0.72, 0, {}, 0.03); both((s) => m.box(0.5, 0.12, 0.02, GLAZE, 0, 0.45, s * 0.395).box(0.02, 0.12, 0.5, GLAZE, s * 0.395, 0.45, 0));
  // Gewand, Oberkörper, ein Arm mit Stab, der andere ist ab
  m.cyl(0.2, 0.32, 0.8, 8, B, 0, 1.16, 0, { jitter: 0.12 }).cyl(0.225, 0.225, 0.06, 8, BRONZE, 0, 1.5, 0).brick(0.3, 0.42, 0.52, B, 0, 1.75, 0, {}, 0.09).rod([0, 1.88, 0.27], [0.24, 1.6, 0.34], 0.085, 0.07, A).rod([0.26, 0.78, 0.36], [0.26, k ? 2.3 : 1.9, 0.36], 0.03, 0.03, BRONZE).rod([0, 1.9, -0.25], [0.02, 1.76, -0.34], 0.085, 0.08, A);
  return k ? m.brick(0.28, 0.32, 0.26, B, 0.03, 2.14, 0, {}, 0.07).brick(0.32, 0.12, 0.32, GLAZE, 0, 2.3, 0, {}, 0.04) : m.cyl(0.05, 0.1, 0.08, 6, C, 0, 1.99, 0).brick(0.26, 0.3, 0.26, B, 0.62, 0.14, 0.3, { rot: [1.2, 0.5, 0.2] }, 0.07);
}
const obelisk = (): Model => { const m = new Model().brick(0.86, 0.22, 0.86, C, 0, 0.11, 0, {}, 0.04).brick(0.64, 0.2, 0.64, A, 0, 0.32, 0, {}, 0.03).cyl(0.22, 0.36, 2.3, 4, B, 0, 1.56, 0, { rot: [0, 0.785, 0.03] }); for (let i = 0; i < 5; i++) { const y = 0.75 + i * 0.36, r = 0.262 - i * 0.0155; for (const a of [0, 1, 2, 3]) m.box(0.03, 0.09, 0.16 - (i % 2) * 0.07, GLAZE, Math.cos(a * 1.571) * r - 0.03 * (y - 1.5), y, Math.sin(a * 1.571) * r, { rot: [0, -a * 1.571, 0.03] }); } return m.cone(0.22, 0.34, 4, BRONZE, -0.045, 2.87, 0, { rot: [0, 0.785, 0.03] }); };
/** Pfeiler des Aquädukts. Der Bogen zum nächsten steht nur bei full, sonst ragen Stümpfe in die Luft. Verläuft entlang z */
function aqueduct(full: boolean, zone: number): Model {
  const m = new Model(), H = 2.5; m.brick(0.86, 0.3, 0.8, C, 0, 0.15, 0, {}, 0.04).brick(0.66, H - 0.5, 0.6, A, 0, H / 2, 0, {}, 0.04).brick(0.8, 0.12, 0.74, B, 0, 1.62, 0, {}, 0.03);
  const N = 9, deck = (z: number, l: number) => m.box(0.62, 0.3, l, A, 0, H + 0.45, z).box(0.74, 0.08, l, B, 0, H + 0.3, z).box(0.34, 0.04, l, D, 0, H + 0.615, z);
  for (let i = 0; i < N; i++) { const a = ((i + 0.5) / N) * Math.PI, z = 1.5 - Math.cos(a) * 1.27; if (!full && i > 2) { if (i < N - 2) continue; } m.brick(0.6, 0.3, 0.5, i % 2 ? B : A, 0, 1.68 + Math.sin(a) * 1.04, z, { rot: [a - 1.571 + Math.PI, 0, 0] }, 0.03); }
  if (full) { deck(1.5, 3); both((s) => m.box(0.56, 0.5, 0.5, A, 0, H + 0.1, s > 0 ? 0.4 : 2.6)); } else { deck(0.3, 0.9); deck(2.75, 0.55); m.box(0.56, 0.5, 0.5, A, 0, H + 0.1, 0.35); m.brick(0.5, 0.4, 0.6, B, 0.7, 0.2, 1.3, { rot: [0.3, 0.4, 0.1] }, 0.05); }
  cover(m, zone, 0, H + 0.62, 0.3, 0.6, 0.6, full ? 4 : 2); return m;
}
/** Stadttor: zwei Türme beiderseits der Straße, der Bogen ist in der Mitte herausgebrochen. Öffnung entlang x */
function gate(zone: number): Model {
  const m = new Model(), H = 2.7; for (const [s, h] of [[-1, H], [1, H - 0.5]]) {
    m.brick(1.1, 0.34, 1.1, C, s * 2.5, 0.17, 0, {}, 0.05).brick(0.94, h, 0.94, A, s * 2.5, h / 2, 0, {}, 0.05).brick(1.06, 0.12, 1.06, B, s * 2.5, 1.5, 0, {}, 0.03).box(0.97, 0.24, 0.97, GLAZE, s * 2.5, 1.74, 0).brick(1.06, 0.1, 1.06, B, s * 2.5, 1.94, 0, {}, 0.03); both((q) => m.box(0.3, 0.7, 0.03, D, s * 2.5, 0.85, q * 0.48).box(0.2, 0.2, 0.03, BRONZE, s * 2.5, 0.95, q * 0.5, { rot: [0, 0, 0.785] }));
    for (let i = 0; i < (s < 0 ? 3 : 2); i++) { const a = (i + 0.4) * 0.36; m.brick(0.42, 0.5, 0.7, i % 2 ? A : B, s * (2.15 - i * 0.34), 1.95 + Math.sin(a) * 0.75, 0, { rot: [0, 0, s * (1.2 - a)] }, 0.05); }
    for (const [x, z] of [[-0.3, 0.3], [0.3, -0.3], [0.3, 0.3]]) m.brick(0.3, 0.28, 0.3, B, s * 2.5 + x, h + 0.1, z, {}, 0.05); cover(m, zone, s * 2.5, h + 0.04, 0, 0.7, 0.7, s + 3); }
  return m;
}
const furnace = (): Model => new Model().brick(0.98, 0.9, 0.98, CLAY, 0, 0.45, 0, {}, 0.06).brick(1.06, 0.12, 1.06, C, 0, 0.06, 0, {}, 0.03).brick(1.04, 0.1, 1.04, A, 0, 0.92, 0, {}, 0.03).box(0.05, 0.4, 0.5, HOLE, 0.48, 0.36, 0).brick(0.08, 0.1, 0.62, A, 0.5, 0.6, 0, {}, 0.02).cyl(0.26, 0.38, 1, 6, "#a3603f", -0.1, 1.45, 0, { jitter: 0.1 }).cyl(0.3, 0.3, 0.1, 6, A, -0.1, 1.72, 0).brick(0.26, 0.16, 0.2, CLAY, 0.6, 0.08, 0.4, { rot: [0, 0.5, 0] }, 0.03);
const fountain = (): Model => { const m = new Model().cyl(0.96, 1.02, 0.16, 8, C, 0, 0.08, 0).cyl(0.9, 0.9, 0.3, 8, A, 0, 0.3, 0).cyl(0.95, 0.95, 0.08, 8, B, 0, 0.48, 0).cyl(0.76, 0.76, 0.02, 8, "#4f7f7a", 0, 0.525, 0).cyl(0.14, 0.2, 0.7, 8, B, 0, 0.8, 0).cyl(0.42, 0.14, 0.18, 8, GLAZE, 0.03, 1.2, 0, { rot: [0, 0, 0.12] }); return m.brick(0.4, 0.24, 0.3, B, 0.8, 0.12, 0.75, { rot: [0.1, 0.7, 0] }, 0.05).brick(0.3, 0.16, 0.24, B, 0.5, 0.6, 0.66, { rot: [0.3, 0.8, 0.2] }, 0.04); };

/** Stellt alles auf. Was im Süden eines Raums steht, bleibt niedrig, damit man hineinsehen kann */
export function dressCity(d: Dresser): void {
  const { w, h, tiles, zone } = d.ground, deco = d.ground.deco!, r = rng(91), at = (x: number, y: number) => (x < 0 || y < 0 || x >= w || y >= h ? -1 : y * w + x), is = (x: number, y: number) => { const c = at(x, y); return c >= 0 && tiles[c] === T.Wall; };
  const made = new Map<string, number>(), kind = (key: string, make: () => Model, flat = false) => { let k = made.get(key); if (k === undefined) made.set(key, (k = d.kind(make, flat))); return k; };
  const room = (x: number, y: number) => { const c = at(x, y); return c >= 0 && tiles[c] !== T.Wall && (deco[c] === Floor.Room || deco[c] === Floor.Mosaic); };
  const form = (x: number, y: number): Form => {
    const c = at(x, y), style = deco[c], n = noise(x / 2.4, y / 2.4, 21) + (style === Build.House ? 0 : 0.16), front = room(x, y - 1) || (style === Build.Tower && tiles[at(x, y - 1)] === T.Hill) || (style === Build.Arcade && room(x, y - 2));
    if (style === Build.City) return n < 0.34 ? Form.Low : n < 0.6 || y > h - 8 ? Form.Mid : Form.Tall; if (front && !room(x, y + 1)) return n < 0.5 ? Form.Low : Form.Mid;
    return n < 0.24 ? Form.Low : n < 0.44 ? Form.Mid : n < 0.68 ? Form.Window : Form.Tall;
  };
  const big = (d.ground.relics ?? []).map(([x, y, k, turn]) => ({ x, y, k, turn })), under = new Set<number>();
  for (const q of big) for (const [i, j] of q.k === Relic.Head || q.k === Relic.Hand || q.k === Relic.Fountain ? [[-1, -1], [0, -1], [-1, 0], [0, 0]] : q.k === Relic.Gate ? (q.turn ? [[0, -3], [0, 2]] : [[-3, 0], [2, 0]]) : [[0, 0]]) under.add(at(Math.floor(q.x) + i, Math.floor(q.y) + j));
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const c = at(x, y), t = tiles[c], z = zone[c] % 5, X = x + 0.5, Y = y + 0.5, style = deco[c];
    if (t === T.Wall) {
      const links: [number, number][] = [[1, 0], [0, 1], [1, 1], [-1, 1]], f = form(x, y);
      if (style === Build.Shelf) { const along = is(x + 1, y) || is(x - 1, y), k = Math.floor(r() * 3); d.put(kind(`rack${k}`, () => rack(k)), X, 0, Y, along ? 0 : 1.571); continue; }
      for (const [i, j] of links) {
        if (!is(x + i, y + j) || deco[at(x + i, y + j)] === Build.Shelf) continue; const slant = i !== 0 && j !== 0; if (slant && (is(x + i, y) || is(x, y + j))) continue;
        const g = Math.min(f, form(x + i, y + j)) as Form, flip = r() < 0.5 ? Math.PI : 0, own = THICK[style] === undefined ? Build.House : style; d.put(kind(`w${g}${own}${z}${slant}`, () => wall(g, own, z, g + 1, slant ? 1.414 : 1)), X + i / 2, 0, Y + j / 2, Math.atan2(-j, i) + flip);
      }
      const n = [is(x + 1, y), is(x, y + 1), is(x - 1, y), is(x, y - 1)], count = n.filter(Boolean).length, straight = count === 2 && n[0] === n[2], k = f % 2, alone = count === 0 && !is(x + 1, y + 1) && !is(x - 1, y + 1) && !is(x + 1, y - 1) && !is(x - 1, y - 1);
      if (!straight || (style === Build.City && (x + y) % 5 === 0)) d.put(kind(`p${f}${style}${z}${alone}`, () => pier(f, style, z, k + 1, alone)), X, 0, Y, Math.floor(r() * 4) * 1.571);
    } else if (t === T.Prop && !under.has(c)) { const q = r(), s = q < (room(x, y - 1) ? 0.34 : 0.52) ? 0 : q < 0.84 ? 1 : 2; d.put(kind(`c${s}${z}`, () => column(s, z)), X, d.height(X, Y), Y, Math.floor(r() * 4) * 1.571); }
    else if (t === T.Open && (style === Floor.Room || style === Floor.Mosaic)) {
      const spot = d.ground.spots.findIndex((s) => Math.hypot(s.x - X, s.y - Y) < s.r + 0.5), q = d.ground.spots[spot], hearth = q && Math.hypot(q.x - X, q.y - Y) < 2.2; if (hearth) continue;
      const list = ROOMS[q ? q.kind : 8], back = [is(x - 1, y), is(x, y - 1), is(x + 1, y), is(x, y + 1)].indexOf(true), wallside = back >= 0; if (r() > (wallside ? 0.26 : 0.09)) continue;
      const l = list[wallside ? 0 : 1], name = l[Math.floor(r() * l.length)]; d.find(kind(name, FINDS[name], name !== "shelf" && name !== "oven" && name !== "tomb"), c, X - (back === 0 ? 0.16 : back === 2 ? -0.16 : 0), d.height(X, Y), Y - (back === 1 ? 0.16 : back === 3 ? -0.16 : 0), wallside ? -back * 1.571 : r() * 6.3);
    }
  }
  const arch = big.filter((q) => q.k === Relic.Aqueduct);
  for (const q of big) {
    const z = zone[at(Math.floor(q.x), Math.floor(q.y))] % 5, turn = q.turn * 1.571;
    if (q.k === Relic.Aqueduct) { const next = arch.some((p) => (q.turn ? p.x === q.x + 3 && p.y === q.y : p.y === q.y + 3 && p.x === q.x)), full = next && rnd(q.x * 3 + q.y) > 0.42; d.put(kind(`aq${full}${z}`, () => aqueduct(full, z)), q.x, 0, q.y, q.turn ? 1.571 : 0); }
    else if (q.k === Relic.Gate) d.put(kind(`gate${z}`, () => gate(z)), q.x, 0, q.y, q.turn ? 1.571 : 0);
    else { const i = Math.floor(q.x + q.y) % 2, [name, make]: [string, () => Model] = q.k === Relic.Head ? ["head", head] : q.k === Relic.Hand ? ["hand", hand] : q.k === Relic.Obelisk ? ["ob", obelisk] : q.k === Relic.Furnace ? ["furnace", furnace] : q.k === Relic.Fountain ? ["fountain", fountain] : [`st${i}`, () => statue(i)]; d.put(kind(name, make), q.x, 0, q.y, q.k === Relic.Obelisk ? 0 : q.k === Relic.Head || q.k === Relic.Hand ? -1.15 - q.turn * 0.28 : -1.571 + (turn > 3 ? 0.4 : 0)); }
  }
}

/** Belag als Kachelbild, 4 x 4 Kacheln groß. Durchsichtige Stellen sind herausgebrochen, dort wächst der Boden durch */
export function paving(type: number): HTMLCanvasElement {
  const S = 512, c = document.createElement("canvas"); c.width = c.height = S; const g = c.getContext("2d")!, r = rng(type * 7 + 3), Q = S / 4;
  const slab = (x: number, y: number, w: number, h: number, col: string, out: number) => { if (r() < out) return; g.save(); g.translate(x + w / 2, y + h / 2); g.rotate((r() - 0.5) * 0.03); const a = w - 5, b = h - 5; g.fillStyle = "rgba(60,50,36,.55)"; g.fillRect(-a / 2 - 1, -b / 2 - 1, a + 4, b + 4); g.fillStyle = col; g.beginPath(); g.roundRect(-a / 2, -b / 2, a, b, 5); g.fill(); const l = r(); g.fillStyle = l > 0.5 ? `rgba(255,246,220,${(l - 0.5) * 0.5})` : `rgba(70,55,35,${(0.5 - l) * 0.45})`; g.fill(); g.fillStyle = "rgba(255,255,255,.22)"; g.fillRect(-a / 2 + 2, -b / 2 + 1, a - 4, 3); if (r() < 0.16) { g.strokeStyle = "rgba(60,48,32,.6)"; g.lineWidth = 2; g.beginPath(); g.moveTo(-a / 2, (r() - 0.5) * b); g.lineTo((r() - 0.5) * a * 0.4, (r() - 0.5) * b * 0.5); g.lineTo(a / 2, (r() - 0.5) * b); g.stroke(); } g.restore(); };
  if (type === Floor.Street) for (let y = 0; y < 8; y++) { let x = 0; const row = [[1, 0.75, 1.25, 1], [0.75, 1.25, 0.75, 1.25], [1.25, 1, 0.75, 1]][y % 3]; for (const k of row) { slab(x * Q, (y * Q) / 2, k * Q, Q / 2, ["#b9ab8b", "#c6b896", "#ada082"][Math.floor(r() * 3)], 0.05); x += k; } }
  else if (type === Floor.Room) for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) slab((x * Q) / 2, (y * Q) / 2, Q / 2, Q / 2, (x + y) % 2 ? "#c9b891" : "#b98f68", 0.13);
  else { const n = 32, q = S / n; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const u = Math.abs((x % 16) - 7.5), v = Math.abs((y % 16) - 7.5), k = u + v; if (r() < 0.07) continue; g.fillStyle = u > 7 || v > 7 ? "#4f8f88" : k < 3 ? "#c07a4c" : k < 6 ? "#ded0aa" : k < 7.5 ? "#4f8f88" : "#cdbd94"; g.globalAlpha = 0.8 + r() * 0.2; g.fillRect(x * q + 1, y * q + 1, q - 2, q - 2); } g.globalAlpha = 1; }
  return c;
}
