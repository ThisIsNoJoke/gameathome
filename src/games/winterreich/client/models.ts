// client/models.ts — einfache Zusatzteile aus dem Baukasten. Gebäude, Figuren und Natur kommen aus world/ (siehe assets.ts).
// Blickrichtung ist +x, Boden ist y=0, 1 Einheit = 1 Kachel.
import { Model } from "./geo";

const SKIN = "#c99a78", WOOD = "#5e4128", DARK = "#33241a", SNOW = "#e8eef7", GOLD = "#c9973a";

function present(m: Model, x: number, y: number, z: number, s: number, col: string): void {
  m.box(s, s * 0.8, s, col, x, y + s * 0.4, z).box(s * 1.08, s * 0.18, s * 1.08, col, x, y + s * 0.78, z);
  m.box(s * 0.2, s * 0.9, s * 1.1, "#fff3cf", x, y + s * 0.45, z).box(s * 1.1, s * 0.9, s * 0.2, "#fff3cf", x, y + s * 0.45, z);
  for (const d of [-1, 1]) m.ball(s * 0.17, "#fff3cf", x + d * s * 0.16, y + s * 1.0, z, { s: [1.2, 0.8, 0.6] });
}
export const giftModel = (): Model => { const m = new Model(); present(m, 0, 0, 0, 0.75, "#e0283f"); return m; };

export function scaffoldModel(): Model {
  // Einheitswürfel, wird auf Gebäudegröße skaliert
  const m = new Model();
  for (const x of [-0.5, 0.5]) for (const z of [-0.5, 0.5]) m.box(0.03, 1, 0.03, "#b98d54", x, 0.5, z);
  for (const y of [0.35, 0.75]) for (const s of [-0.5, 0.5]) m.box(1, 0.02, 0.03, "#a8753f", 0, y, s).box(0.03, 0.02, 1, "#a8753f", s, y, 0);
  for (const s of [-0.5, 0.5]) m.box(1.05, 0.018, 0.02, "#a8753f", 0, 0.5, s, { rot: [0, 0, 0.4] });
  return m;
}
export function sleighModel(): Model {
  const m = new Model();
  m.box(1.5, 0.45, 0.85, "#c22338", -1.1, 0.5, 0).box(0.25, 0.75, 0.85, "#c22338", -1.8, 0.8, 0).box(0.2, 0.3, 0.85, "#c22338", -0.35, 0.8, 0, { rot: [0, 0, -0.4] });
  m.box(1.6, 0.06, 0.92, GOLD, -1.1, 0.74, 0);
  for (const z of [-0.36, 0.36]) m.box(2.0, 0.06, 0.07, GOLD, -1.0, 0.1, z).box(0.06, 0.24, 0.05, GOLD, -0.6, 0.2, z).box(0.06, 0.24, 0.05, GOLD, -1.6, 0.2, z);
  present(m, -1.55, 0.72, 0.18, 0.4, "#2f8a55"); present(m, -1.5, 0.72, -0.2, 0.36, "#2f6fe0"); m.ball(0.34, "#8f6238", -1.7, 1.15, 0);
  m.cyl(0.18, 0.28, 0.5, 8, "#d3263b", -0.85, 1.0, 0).ball(0.18, SKIN, -0.83, 1.36, 0).ball(0.17, SNOW, -0.75, 1.25, 0).cone(0.18, 0.38, 8, "#d3263b", -0.88, 1.62, 0, { rot: [0, 0, 0.3] }).cyl(0.2, 0.2, 0.07, 8, SNOW, -0.84, 1.45, 0).ball(0.07, SNOW, -0.98, 1.8, 0);
  for (const [x, z] of [[0.8, 0.28], [0.8, -0.28], [2.0, 0.28], [2.0, -0.28]] as [number, number][]) {
    m.box(0.72, 0.28, 0.24, "#8b6240", x, 0.75, z).box(0.16, 0.36, 0.15, "#8b6240", x + 0.38, 0.98, z, { rot: [0, 0, -0.5] }).box(0.28, 0.15, 0.15, "#8b6240", x + 0.54, 1.12, z);
    m.box(0.1, 0.3, 0.26, "#d3263b", x + 0.12, 0.75, z);
    for (const s of [-1, 1]) m.box(0.03, 0.32, 0.03, "#caa777", x + 0.45, 1.34, z + s * 0.09, { rot: [s * 0.4, 0, 0.3] });
    m.box(0.09, 0.36, 0.09, "#8b6240", x + 0.32, 0.5, z, { rot: [0, 0, 0.9] }).box(0.09, 0.36, 0.09, "#8b6240", x - 0.32, 0.5, z, { rot: [0, 0, -0.8] });
  }
  m.ball(0.07, "#ff3b3b", 2.72, 1.13, 0.28, { glow: 1.4 });
  for (const z of [-0.12, 0.12]) m.box(2.6, 0.02, 0.02, DARK, 0.9, 0.85, z);
  return m;
}

/** Feuerschale auf drei Beinen, die Flamme zeichnet fire.ts */
export function brazierModel(): Model {
  const m = new Model().cyl(0.17, 0.09, 0.13, 9, "#3a322b", 0, 0.37, 0).cyl(0.18, 0.18, 0.03, 9, "#54483b", 0, 0.44, 0).cyl(0.13, 0.13, 0.03, 8, "#ff7a2a", 0, 0.45, 0, { glow: 1.6 });
  for (let k = 0; k < 3; k++) { const a = k * 2.094; m.box(0.03, 0.4, 0.03, "#2c2621", Math.cos(a) * 0.1, 0.18, Math.sin(a) * 0.1, { rot: [Math.sin(a) * 0.25, 0, -Math.cos(a) * -0.25] }); }
  return m;
}
/** Banner in Teamfarbe, steht neben jedem Gebäude */
export function bannerModel(): Model {
  const m = new Model().cyl(0.03, 0.04, 2.1, 6, WOOD, 0, 1.05, 0).box(0.05, 0.05, 0.62, WOOD, 0.03, 1.98, 0).ball(0.06, GOLD, 0, 2.13, 0);
  for (let k = 0; k < 5; k++) m.box(0.03, 0.2, 0.5 - (k === 4 ? 0.14 : 0), "#ffffff", 0.06 + Math.sin(k * 1.1) * 0.02, 1.85 - k * 0.19, 0, { team: 1 });
  for (let k = 0; k < 3; k++) m.box(0.04, 0.09, 0.09, GOLD, 0.075, 1.72 - k * 0.24, 0, { rot: [0.78, 0, 0] });
  return m;
}
/** Kugeln und Stern für den großen Weihnachtsbaum, passend zu einer Tanne der Höhe h */
export function ornamentsModel(h: number): Model {
  const m = new Model(), cols = ["#ff5a3c", "#ffc24a", "#ffe9b0", "#ff8a3c"];
  for (let k = 0; k < 90; k++) {
    const t = (k + 0.5) / 90, y = h * (0.1 + t * 0.82), r = h * 0.165 * (1 - t) ** 0.8 + 0.05, a = k * 2.39996;
    m.ball(0.075 + (k % 3) * 0.02, cols[k % 4], Math.cos(a) * r, y, Math.sin(a) * r, { glow: 1.8 });
  }
  for (let k = 0; k < 5; k++) { const a = (k / 5) * 6.283 + 1.57; m.cone(0.13, 0.5, 4, "#ffd76a", 0, h + Math.sin(a) * 0.22, Math.cos(a) * -0.22, { rot: [a - 1.57, 0, 0], glow: 2.2 }); }
  for (const [x, z, s, c] of [[1.25, 1.1, 0.42, "#8f1f2a"], [0.75, 1.4, 0.32, "#27406f"], [-1.2, 1.15, 0.38, "#2d5a3c"], [1.4, 0.2, 0.3, "#8a6a2a"]] as [number, number, number, string][]) present(m, x, 0, z, s, c);
  return m;
}
/** Kleine Bilder für die Rohstoffanzeige */
export function foodModel(): Model {
  const m = new Model().cyl(0.36, 0.26, 0.32, 12, "#a9773f", 0, 0.16, 0, { jitter: 0.3 }).cyl(0.38, 0.38, 0.05, 12, "#6e4823", 0, 0.32, 0);
  for (let k = 0; k < 13; k++) m.ball(0.11, k % 3 ? "#c01f2b" : "#e2473a", Math.cos(k * 2.4) * 0.075 * Math.sqrt(k), 0.42 - k * 0.006, Math.sin(k * 2.4) * 0.075 * Math.sqrt(k), { glow: 0.12 });
  return m;
}
export function woodModel(): Model {
  const m = new Model();
  for (const [y, z] of [[0.11, -0.22], [0.11, 0], [0.11, 0.22], [0.3, -0.11], [0.3, 0.11], [0.48, 0]]) m.cyl(0.11, 0.11, 0.85, 8, "#6b4526", 0, y, z, { rot: [0, 0, Math.PI / 2], jitter: 0.25 }).cyl(0.085, 0.085, 0.87, 8, "#d6a566", 0, y, z, { rot: [0, 0, Math.PI / 2] });
  return m;
}
export function goldModel(): Model {
  const m = new Model();
  for (const [x, y, z, r] of [[0, 0.16, 0, 0.27], [0.3, 0.12, 0.1, 0.18], [-0.28, 0.12, 0.14, 0.2], [0.05, 0.12, 0.32, 0.17], [0.06, 0.4, 0.02, 0.18], [-0.16, 0.3, 0.2, 0.13]]) m.rock(r, "#f0a92a", x, y, z, { glow: 0.22, jitter: 0.3 });
  return m;
}
