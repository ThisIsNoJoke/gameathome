// src/kit/burg/client/works.ts — GEMEINSAM (Nashornalarm, Alte Mauern). Betriebe auf 2 × 2 Feldern: Jede Ausbaustufe ist ein anderes Gebäude.
// Vorderseite ist +x, im Spiel zeigt sie zur Kamera.
import type { Masonry } from "./castle";
import { Model, type Opt, Part } from "./geo";
import { goldVein } from "./parts";

type P3 = [number, number, number];
const DARK = "#1d1612", STEEL = "#dfe6ec";
const both = (f: (s: number) => void) => { f(1); f(-1); };
/** Steine der Stufe: 0 und 1 sind Holz, dann wie bei Mauern und Türmen */
const tone = (k: Masonry, lv: number, last: number) => k.stone[lv >= last ? 4 : lv + 1];
/** Zeltplane über einer Firststange, First entlang x */
function tent(m: Model, len: number, wid: number, h: number, x: number, z: number, k: Masonry): void {
  const a = Math.atan2(h, wid / 2), l = Math.hypot(h, wid / 2) + 0.06; both((s) => { m.box(len, 0.035, l, "#ffffff", x, h / 2 + 0.02, z + (s * wid) / 4, { team: 0.82, rot: [s * a, 0, 0] }); for (const e of [-1, 1]) m.rod([x + (e * len) / 2, 0, z + s * (wid / 2 + 0.03)], [x + (e * len) / 2, h + 0.12, z - s * 0.05], 0.03, 0.025, k.woodDark); });
  m.rod([x - len / 2 - 0.08, h + 0.03, z], [x + len / 2 + 0.08, h + 0.03, z], 0.03, 0.03, k.woodLight);
}
function wheel(m: Model, r: number, [x, y, z]: P3, k: Masonry, part = Part.Roll, rim = k.woodDark): void {
  const o: Opt = { part, pivot: [x, y, z] }; for (let i = 0; i < 10; i++) { const a = (i / 10) * 6.283; m.box(0.09, (6.4 * r) / 10, 0.09, rim, x + Math.cos(a) * r, y + Math.sin(a) * r, z, { ...o, rot: [0, 0, a] }); }
  for (let i = 0; i < 3; i++) m.box(r * 2, 0.05, 0.05, k.woodLight, x, y, z, { ...o, rot: [0, 0, (i / 3) * Math.PI] }); m.cyl(0.07, 0.07, 0.15, 8, k.iron, x, y, z, { ...o, rot: [1.571, 0, 0] });
}
const cart = (m: Model, x: number, z: number, full: number, k: Masonry) => { m.brick(0.36, 0.2, 0.28, k.iron, x, 0.21, z, {}, 0.03); for (const a of [-0.11, 0.11]) both((s) => m.cyl(0.065, 0.065, 0.04, 8, "#39424c", x + a, 0.07, z + s * 0.15, { rot: [1.571, 0, 0] })); for (let i = 0; i < full; i++) m.rock(0.08, "#ffcf3f", x - 0.1 + (i % 3) * 0.1, 0.33 + Math.floor(i / 3) * 0.07, z - 0.06 + (i % 2) * 0.12, { glow: 0.28 }); };

/** Goldmine: Haspel, Förderturm aus Holz, Stollen aus Stein, Bergwerk mit zwei Rädern */
export function mine(k: Masonry, lv: number, rock: string): Model {
  const m = goldVein(rock), [a, b, c] = tone(k, lv - 1, 2);
  if (lv === 0) { both((s) => m.rod([0.1, 0, s * 0.5], [0, 1.02, s * 0.34], 0.06, 0.05, k.woodDark).rod([-0.3, 0.2, s * 0.44], [0, 1, s * 0.34], 0.045, 0.04, k.woodLight)); m.cyl(0.1, 0.1, 0.8, 8, k.wood, 0, 0.98, 0, { rot: [1.571, 0, 0], part: Part.Roll, pivot: [0, 0.98, 0] }).rod([0, 0.94, 0], [0, 0.5, 0], 0.015, 0.015, k.woodLight).cyl(0.13, 0.1, 0.18, 9, k.woodLight, 0, 0.45, 0); cart(m, 0.74, 0.1, 2, k); return m; }
  // Stolleneingang, ab Stufe 2 aus Stein mit Dach in Spielerfarbe
  const stone = lv > 1, h = 0.72 + lv * 0.06; m.box(0.1, h - 0.12, 0.5, DARK, 0.5, (h - 0.12) / 2, 0);
  if (stone) { both((s) => m.brick(0.5, h, 0.22, a, 0.36, h / 2, s * 0.37, {}, 0.03).brick(0.56, 0.14, 0.28, c, 0.36, 0.07, s * 0.37, {}, 0.03)); m.brick(0.56, 0.16, 1.02, b, 0.36, h + 0.03, 0, {}, 0.03).roof(0.72, 1.2, 0.36, "#ffffff", 0.32, h + 0.1, 0, { team: 0.85 }); }
  else { both((s) => m.rod([0.55, 0, s * 0.36], [0.5, h, s * 0.3], 0.07, 0.06, k.woodDark)); m.brick(0.14, 0.12, 0.84, k.wood, 0.5, h + 0.02, 0).roof(0.5, 0.96, 0.24, k.woodLight, 0.36, h + 0.08, 0); }
  // Förderturm
  const top = 1.16 + lv * 0.18, r = 0.2 + lv * 0.03, metal = lv > 2 ? k.gold : k.woodDark; for (const x of [-0.72, -0.22]) both((s) => m.rod([x, 0.1, s * 0.34], [-0.47, top, s * 0.15], 0.055, 0.045, stone ? k.wood : k.woodDark)); m.box(0.5, 0.05, 0.05, k.woodLight, -0.47, top * 0.55, 0.26).box(0.5, 0.05, 0.05, k.woodLight, -0.47, top * 0.55, -0.26);
  for (const z of lv > 2 ? [-0.1, 0.1] : [0]) wheel(m, r, [-0.47, top + 0.05, z], k, Part.Roll, metal); if (lv > 2) { m.brick(0.8, 0.2, 0.86, a, -0.47, 0.2, 0, {}, 0.03).brick(0.86, 0.06, 0.92, k.gold, -0.47, 0.32, 0, { glow: 0.1 }, 0.02); }
  both((s) => m.box(0.5, 0.03, 0.03, k.iron, 0.78, 0.02, s * 0.1)); cart(m, 0.78, 0, 2 + lv * 2, k); if (lv > 1) cart(m, 0.66, 0.66, lv * 2, k); return m;
}
/** Sägewerk: Sägebock mit Plane, Schuppen, Halle aus Stein */
export function saw(k: Masonry, lv: number): Model {
  const m = new Model(), [a, b, c] = tone(k, lv, 9), P: P3 = [lv ? 0.52 : 0.1, 0.5 + lv * 0.06, lv ? -0.3 : -0.2], R = 0.3 + lv * 0.07, o: Opt = { part: Part.Roll, pivot: P }, floor = lv > 1 ? 0.14 : 0.07;
  if (lv > 1) m.brick(1.86, floor, 1.86, c, 0, floor / 2, 0, {}, 0.04); else if (lv) for (let i = 0; i < 6; i++) m.brick(1.8, floor, 0.285, i % 2 ? k.wood : k.woodLight, 0, floor / 2, (i - 2.5) * 0.3, {}, 0.02);
  // Blatt und Bock
  m.cyl(R, R, 0.03, 20, STEEL, ...P, { ...o, rot: [1.571, 0, 0] }).cyl(0.07, 0.07, 0.1, 8, lv > 1 ? k.gold : k.iron, ...P, { ...o, rot: [1.571, 0, 0] }); for (let i = 0; i < 12; i++) { const t = (i / 12) * 6.283; m.box(0.08, 0.08, 0.03, "#aab6c0", P[0] + Math.cos(t) * R, P[1] + Math.sin(t) * R, P[2], { ...o, rot: [0, 0, t + 0.6] }); }
  m.brick(0.8, 0.12, 0.17, k.wood, P[0], P[1] - 0.06, P[2] + 0.15).brick(0.8, 0.12, 0.17, k.wood, P[0], P[1] - 0.06, P[2] - 0.15); for (const x of [-0.3, 0.3]) both((s) => m.rod([P[0] + x, 0, P[2] + s * 0.24], [P[0] + x, P[1] - 0.08, P[2] + s * 0.14], 0.04, 0.04, k.woodDark)); m.cyl(0.1, 0.1, 0.7, 9, k.woodLight, P[0] - 0.16, P[1] + 0.08, P[2] + 0.15, { rot: [0, 0, 1.571] });
  if (lv === 0) tent(m, 0.8, 0.8, 0.62, -0.45, -0.3, k);
  if (lv === 1) { for (const x of [-0.8, 0.1]) for (const z of [-0.78, 0.2]) m.rod([x, 0, z], [x, 0.95, z], 0.06, 0.055, k.woodDark); m.roof(1.16, 1.26, 0.42, k.woodLight, -0.34, 0.92, -0.29).box(1.0, 0.16, 0.03, "#ffffff", -0.34, 0.86, 0.33, { team: 1 }); }
  if (lv === 2) { m.brick(1.0, 0.86, 1.1, a, -0.36, 0.55, -0.28, {}, 0.03).brick(1.06, 0.1, 1.16, b, -0.36, 0.98, -0.28, {}, 0.03).roof(1.24, 1.36, 0.56, "#ffffff", -0.36, 1.02, -0.28, { team: 0.85 }).box(0.03, 0.56, 0.6, DARK, 0.145, 0.43, -0.3).brick(0.06, 0.08, 0.76, k.wood, 0.17, 0.75, -0.3); m.box(0.24, 0.24, 0.02, "#ffd985", -0.5, 0.6, 0.275, { glow: 0.4 }).brick(0.22, 1.5, 0.22, b, -0.7, 0.85, -0.62, {}, 0.03); wheel(m, 0.34, [-0.36, 0.52, 0.4], k, Part.Roll, k.gold); }
  // Holzstapel wächst mit
  const rows = [[3, 0], [2, 1], [1, 2]].slice(0, lv + 1); for (const [n, y] of rows) for (let i = 0; i < n; i++) m.cyl(0.105, 0.105, 0.8, 8, (i + y) % 2 ? k.woodLight : k.wood, 0.3, floor + 0.1 + y * 0.18, 0.66 + (i - (n - 1) / 2) * 0.21, { rot: [0, 0, 1.571] }); return m;
}
/** Steinmetz: Dreibein, Kran mit Dach, Bauhof mit großem Kran */
export function quarry(k: Masonry, lv: number): Model {
  const m = new Model(), [a, b, c] = tone(k, lv, 9), H = 1.15 + lv * 0.3, P: P3 = [-0.35, H, -0.35], o: Opt = { part: Part.Spin, pivot: P }, st = ["#cfcabb", "#b9b4a5"];
  if (lv) m.brick(1.86, 0.1 + lv * 0.02, 1.86, lv > 1 ? c : k.wood, 0, 0.05 + lv * 0.01, 0, {}, 0.03);
  if (lv < 2) for (let i = 0; i < 3; i++) { const t = i * 2.094 + 0.4; m.rod([P[0] + Math.cos(t) * 0.36, 0, P[2] + Math.sin(t) * 0.36], [P[0], H, P[2]], 0.05, 0.045, k.woodDark); } else { m.brick(0.6, 0.62, 0.6, a, P[0], 0.42, P[2], {}, 0.03).brick(0.68, 0.1, 0.68, b, P[0], 0.76, P[2], {}, 0.03).rod([P[0], 0.7, P[2]], [P[0], H, P[2]], 0.1, 0.08, k.woodDark); wheel(m, 0.28, [P[0], 0.5, P[2] + 0.36], k, Part.Roll, k.gold); }
  const L = 0.7 + lv * 0.12; m.rod([P[0] - 0.4, H - 0.02, P[2]], [P[0] + L, H + 0.12, P[2]], 0.055, 0.045, k.wood, o).rod([P[0] + L - 0.04, H + 0.1, P[2]], [P[0] + L - 0.04, 0.9, P[2]], 0.014, 0.014, "#eee6d0", o).brick(0.26, 0.22, 0.26, st[0], P[0] + L - 0.04, 0.8, P[2], o, 0.03).brick(0.22, 0.2, 0.22, k.iron, P[0] - 0.36, H - 0.06, P[2], o, 0.03);
  const n = 3 + lv * 3, y0 = lv ? 0.12 : 0; for (let i = 0; i < n; i++) m.brick(0.34, 0.22, 0.28, st[i % 2], 0.18 + (i % 3) * 0.3 * (lv ? 1.05 : 1), y0 + 0.11 + Math.floor(i / 3) * 0.225, 0.66 - (lv ? 0 : (i % 2) * 0.22), { rot: [0, lv > 1 ? 0 : (i % 3) * 0.16 - 0.1, 0] }, 0.03);
  if (lv === 0) m.brick(0.4, 0.3, 0.34, st[0], 0.45, 0.15, -0.25, { rot: [0, 0.3, 0] }, 0.04).rod([0.5, 0.3, -0.2], [0.72, 0.56, -0.1], 0.02, 0.02, k.woodLight).box(0.35, 0.02, 0.35, "#ffffff", -0.55, 0.02, 0.5, { team: 1, rot: [0, 0.3, 0] });
  else tent0(m, k, lv, y0); return m;
}
/** Dach des Steinmetzes: Plane auf Stangen, später Ziegel */
function tent0(m: Model, k: Masonry, lv: number, y0: number): void { for (const x of [-0.82, -0.2]) for (const z of [0.3, 0.86]) m.rod([x, y0, z], [x, 0.72, z], 0.04, 0.04, k.woodDark); if (lv > 1) m.roof(0.84, 0.84, 0.34, "#ffffff", -0.51, 0.7, 0.58, { team: 0.85 }); else m.box(0.8, 0.035, 0.74, "#ffffff", -0.51, 0.75, 0.58, { team: 0.85, rot: [0.16, 0, 0] }); m.brick(0.36, 0.3, 0.32, "#cfcabb", -0.5, y0 + 0.15, 0.58, {}, 0.03); }
/** Reparaturhütte: Zelt, Strohhütte, Steinhaus mit Esse */
export function hut(k: Masonry, lv: number): Model {
  const m = new Model(), [a, b, c] = tone(k, lv, 9);
  if (lv === 0) { tent(m, 1.3, 1.3, 0.98, -0.15, 0, k); m.box(0.02, 0.6, 0.4, DARK, 0.3, 0.32, 0).brick(0.34, 0.26, 0.5, k.wood, 0.68, 0.13, 0.55).cyl(0.13, 0.13, 0.3, 9, k.woodLight, 0.7, 0.15, -0.55); }
  if (lv === 1) { m.cyl(0.7, 0.76, 0.66, 12, k.woodLight, -0.1, 0.33, 0).cyl(0.74, 0.74, 0.08, 12, "#ffffff", -0.1, 0.58, 0, { team: 1 }); for (let i = 0; i < 8; i++) { const t = (i / 8) * 6.283 + 0.39; m.rod([-0.1 + Math.cos(t) * 0.77, 0, Math.sin(t) * 0.77], [-0.1 + Math.cos(t) * 0.72, 0.68, Math.sin(t) * 0.72], 0.05, 0.045, k.woodDark); } m.cone(1.0, 0.52, 12, "#c59a50", -0.1, 0.92, 0, { top: "#dcbc74" }).cone(0.68, 0.5, 12, "#d3ab60", -0.1, 1.2, 0, { top: "#efd592" }).box(0.05, 0.48, 0.34, DARK, 0.66, 0.26, 0).brick(0.06, 0.06, 0.46, k.woodDark, 0.68, 0.52, 0); }
  if (lv === 2) { m.brick(1.72, 0.12, 1.6, c, -0.05, 0.06, 0, {}, 0.03).brick(1.3, 0.8, 1.2, a, -0.15, 0.5, 0, {}, 0.03).brick(1.36, 0.09, 1.26, b, -0.15, 0.9, 0, {}, 0.03).roof(1.5, 1.5, 0.7, "#ffffff", -0.15, 0.94, 0, { team: 0.85 }).box(0.04, 0.52, 0.34, k.woodDark, 0.505, 0.4, 0.1).brick(0.08, 0.08, 0.46, b, 0.52, 0.7, 0.1); both((s) => m.box(0.04, 0.24, 0.2, "#ffd985", 0.505, 0.55, s * 0.4, { glow: 0.45 })); m.brick(0.3, 1.5, 0.3, b, -0.5, 0.95, -0.5, {}, 0.03).ball(0.1, "#ff8a3a", -0.5, 1.74, -0.5, { glow: 0.9, part: Part.Flame, pivot: [-0.5, 1.7, -0.5] }).brick(0.34, 0.12, 0.18, k.iron, 0.74, 0.36, -0.5).brick(0.2, 0.24, 0.2, k.woodDark, 0.74, 0.18, -0.5); }
  // Schild mit Hammer
  m.rod([0.84, 0, 0.72], [0.84, 0.86, 0.72], 0.035, 0.03, k.woodDark).brick(0.05, 0.3, 0.36, k.woodLight, 0.86, 0.82, 0.72, {}, 0.02).box(0.03, 0.2, 0.05, k.woodDark, 0.895, 0.79, 0.72).box(0.03, 0.08, 0.2, lv > 1 ? k.gold : k.iron, 0.9, 0.9, 0.72); return m;
}
/** Hindernis mit Spitzen: gekreuzte Pfähle, Pfahlreihe, Eisen auf Stein, lange Klingen mit Gold */
export function spikes(k: Masonry, lv: number): Model {
  const m = new Model(), [a, b, c] = k.stone[lv > 2 ? 4 : lv + 1];
  if (lv < 2) { const n = 3 + lv * 2; m.rod([-0.48, 0.34, 0], [0.48, 0.34, 0], 0.07, 0.07, k.woodDark, {}, 7); for (let i = 0; i < n; i++) { const x = ((i + 0.5) / n - 0.5) * 0.92; both((s) => m.rod([x, 0, s * 0.42], [x + 0.02, 0.62, -s * 0.3], 0.05, 0.045, i % 2 ? k.wood : k.woodLight).rod([x + 0.02, 0.61, -s * 0.29], [x + 0.03, 0.82, -s * 0.52], 0.045, 0.004, "#efd2a0")); } if (lv) m.brick(0.98, 0.16, 0.5, "#8b6a42", 0, 0.06, 0, {}, 0.05); return m; }
  m.brick(0.98, 0.14, 0.98, c, 0, 0.07, 0, {}, 0.03).brick(0.86, 0.3, 0.86, a, 0, 0.26, 0, {}, 0.04).brick(0.92, 0.07, 0.92, b, 0, 0.42, 0, {}, 0.02); if (lv > 2) m.brick(0.9, 0.05, 0.9, k.gold, 0, 0.35, 0, { glow: 0.1 }, 0.02); const t = lv > 2 ? "#f3f7fb" : "#cfd9e2", h = lv > 2 ? 0.6 : 0.44;
  for (const [x, z] of [[0, 0], [0.28, 0.28], [-0.28, 0.28], [0.28, -0.28], [-0.28, -0.28]]) m.cyl(0.085, 0.1, 0.06, 6, k.iron, x, 0.47, z).cone(0.07, h, 5, k.iron, x, 0.49 + h / 2, z, { top: t }); for (let i = 0; i < 8; i++) { const q = (i / 8) * 6.283 + 0.2; m.rod([Math.cos(q) * 0.38, 0.26, Math.sin(q) * 0.38], [Math.cos(q) * (0.66 + lv * 0.02), 0.44, Math.sin(q) * (0.66 + lv * 0.02)], 0.05, 0.004, t); } return m;
}
