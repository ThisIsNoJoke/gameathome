// src/kit/burg/client/castle.ts — GEMEINSAM (Nashornalarm, Alte Mauern). Mauern, die sich mit ihren Nachbarn verbinden, und Türme.
// Ruhige, glatte Flächen mit wenigen hervortretenden Steinen. Die Einzelheiten sitzen an den Türmen: Sockel, Tür, Fenster, Kragsteine, Zinnen.
import * as THREE from "three";
import { Model, type Opt } from "./geo";

/** Farben eines Spiels. stone: je Ausbaustufe Fläche, hell, dunkel */
export type Masonry = { stone: [string, string, string][]; wood: string; woodLight: string; woodDark: string; iron: string; gold: string };

/** Form eines Mauerstücks: wie viele Nachbarn und wie sie liegen */
export const enum Shape { Post = 0, End = 1, Line = 2, Corner = 3, Tee = 4, Cross = 5 }
const ARMS: [number, number][][] = [[], [[1, 0]], [[1, 0], [-1, 0]], [[1, 0], [0, 1]], [[1, 0], [-1, 0], [0, 1]], [[1, 0], [-1, 0], [0, 1], [0, -1]]];
/** Nachbarn (rechts, unten, links, oben) → Form und Vierteldrehungen */
export function joint(r: boolean, d: boolean, l: boolean, u: boolean): [Shape, number] {
  const on = [r, d, l, u], n = on.filter(Boolean).length;
  if (n === 0) return [Shape.Post, 0];
  if (n === 1) return [Shape.End, on.indexOf(true)];
  if (n === 4) return [Shape.Cross, 0];
  if (n === 3) return [Shape.Tee, (on.indexOf(false) + 1) % 4];
  if (r && l) return [Shape.Line, 0];
  if (d && u) return [Shape.Line, 1];
  return [Shape.Corner, r && d ? 0 : d && l ? 1 : l && u ? 2 : 3];
}

/** Vieleck mit klaren Kanten, passend zu Bäumen und Felsen */
export function facet(m: Model, top: number, bottom: number, h: number, n: number, color: string, x: number, y: number, z: number, o: Opt = {}): Model {
  const g = new THREE.CylinderGeometry(top, bottom, h, n).toNonIndexed(); g.computeVertexNormals(); return m.add(g, color, x, y, z, o);
}
const rnd = (i: number) => { const v = Math.sin(i * 127.1 + 3.7) * 43758.5; return v - Math.floor(v); };
/** Mitte der Seite i eines n-Ecks: Richtung und Drehung, damit etwas flach davor sitzt */
const side = (i: number, n: number) => Math.PI / 2 - ((i + 0.5) / n) * Math.PI * 2;
const on = (m: Model, a: number, r: number, y: number, deep: number, h: number, wide: number, c: string, o: Opt = {}, bevel = 0.02) => bevel > 0.02 ? m.brick(deep, h, wide, c, Math.cos(a) * r, y, Math.sin(a) * r, { ...o, rot: [0, -a, 0] }, bevel) : m.box(deep, h, wide, c, Math.cos(a) * r, y, Math.sin(a) * r, { ...o, rot: [0, -a, 0] });

// ---------- Mauern ----------
const THICK = 0.76;
export const wallHeight = (lv: number) => 0.8 + lv * 0.1;

/** Pfahlmauer: angespitzte Stämme, zwei Querbalken */
export function palisade(k: Masonry, shape: Shape): Model {
  const m = new Model(), arms = ARMS[shape], log = (x: number, z: number, r: number, h: number, i: number) => { const c = rnd(i) > 0.5 ? k.wood : k.woodDark; facet(m, r, r * 1.05, h, 7, c, x, h / 2, z, { rot: [0, i, 0] }); m.cone(r, r * 1.5, 7, k.woodLight, x, h + r * 0.75, z, { rot: [0, i, 0] }); };
  arms.forEach(([dx, dz], i) => {
    for (const t of [0.13, 0.38]) log(dx * t, dz * t, 0.135, 0.86 + rnd(i * 7 + t * 40) * 0.1, i * 3 + t * 20);
    for (const s of [-1, 1]) for (const y of [0.28, 0.66]) m.box(dx ? 0.5 : 0.06, 0.09, dx ? 0.06 : 0.5, k.woodLight, dx * 0.25 + (dx ? 0 : s * 0.16), y, dz * 0.25 + (dx ? s * 0.16 : 0));
  });
  if (shape !== Shape.Line && shape !== Shape.Tee) { log(0, 0, 0.2, 1.02, 2); m.cyl(0.215, 0.215, 0.09, 8, k.woodLight, 0, 0.68, 0); }
  return m;
}
/** Steinmauer mit Wehrgang. Stufe 1 hat einen Holzboden, ab 3 Pfeiler, ab 4 eine goldene Kante */
export function wall(k: Masonry, lv: number, shape: Shape): Model {
  const m = new Model(), [a, b, c] = k.stone[lv], h = wallHeight(lv), arms = ARMS[shape], T = THICK, post = shape !== Shape.Line && shape !== Shape.Tee;
  const piece = (dx: number, dz: number, from: number, to: number, seed: number) => {
    const l = to - from, q = (from + to) / 2, ax = dx !== 0, B = (len: number, hh: number, t: number, col: string, along: number, y: number, off: number, o?: Opt, bevel?: number) => { const X = ax ? dx * along : off, Z = ax ? off : dz * along; return bevel ? m.brick(ax ? len : t, hh, ax ? t : len, col, X, y, Z, o, bevel) : m.box(ax ? len : t, hh, ax ? t : len, col, X, y, Z, o); };
    B(l, h, T - 0.1, a, q, h / 2, 0); B(l, 0.16, T, c, q, 0.08, 0); B(l, 0.07, T, b, q, h + 0.005, 0);
    B(l, 0.02, T - 0.36, lv < 2 ? k.woodLight : c, q, h + 0.05, 0);
    if (lv > 3) B(l, 0.045, T - 0.07, k.gold, q, h - 0.07, 0, { glow: 0.12 });
    for (const s of [-1, 1]) {
      const n = Math.round(l / 0.5); for (let i = 0; i < n; i++) { const at = from + (i + 0.5) * (l / n); B(0.27, 0.22, 0.17, b, at, h + 0.14, s * (T / 2 - 0.085), {}, 0.03); const r = rnd(seed + i * 5 + s); B(0.17, 0.11, 0.03, r > 0.5 ? b : c, at - 0.1 + r * 0.2, 0.26 + r * (h - 0.5), s * (T / 2 - 0.045), {}, 0.012); }
      if (lv > 2) B(0.18, h * 0.86, 0.08, c, q, h * 0.43, s * (T / 2 - 0.03), {}, 0.03);
    }
  };
  if (shape === Shape.Line || shape === Shape.Tee) piece(1, 0, -0.5, 0.5, 3);
  if (shape === Shape.Tee) piece(0, 1, T / 2 - 0.1, 0.5, 9);
  if (post) {
    arms.forEach(([dx, dz], i) => piece(dx, dz, 0.3, 0.5, 20 + i));
    const R = 0.5, H = h + 0.14; facet(m, R * 0.94, R, H, 8, a, 0, H / 2, 0, { rot: [0, 0.3927, 0] }); facet(m, R + 0.02, R + 0.05, 0.16, 8, c, 0, 0.08, 0, { rot: [0, 0.3927, 0] }); facet(m, R + 0.03, R * 0.96, 0.1, 8, b, 0, H + 0.02, 0, { rot: [0, 0.3927, 0] });
    facet(m, R * 0.72, R * 0.72, 0.03, 8, lv < 2 ? k.woodLight : c, 0, H + 0.075, 0, { rot: [0, 0.3927, 0] }); if (lv > 1) facet(m, 0.16, 0.16, 0.03, 8, "#ffffff", 0, H + 0.095, 0, { team: 1, rot: [0, 0.3927, 0] });
    for (let i = 0; i < 8; i++) on(m, (i / 8) * 6.283, R - 0.06, H + 0.17, 0.15, 0.22, 0.2, b, {}, 0.03);
    if (lv > 3) facet(m, R * 0.97, R * 0.97, 0.045, 8, k.gold, 0, H - 0.08, 0, { rot: [0, 0.3927, 0], glow: 0.12 });
  }
  return m;
}
/** Niedrige Trockenmauer ohne Zinnen, für die erste Stufe in Alte Mauern */
export function fieldWall(k: Masonry, shape: Shape): Model {
  const m = new Model(), [a, b, c] = k.stone[0], T = 0.62, arms = ARMS[shape];
  arms.forEach(([dx, dz], i) => { const ax = dx !== 0; for (const [at, y, l, t, hh, j] of [[0.25, 0.17, 0.5, T, 0.34, 0], [0.25, 0.46, 0.5, T * 0.86, 0.26, 1]]) m.box(ax ? l : t, hh, ax ? t : l, j ? a : c, dx * at, y, dz * at); for (const [at, w] of [[0.13, 0.25], [0.38, 0.23]]) { const r = rnd(i * 9 + at * 30); m.brick(ax ? w : T * 0.9, 0.13 + r * 0.1, ax ? T * 0.9 : w, r > 0.5 ? a : b, dx * at, 0.63 + r * 0.05, dz * at, { rot: [0, (r - 0.5) * 0.16, 0] }, 0.04); } for (const s of [-1, 1]) m.brick(ax ? 0.2 : 0.04, 0.13, ax ? 0.04 : 0.2, b, ax ? dx * 0.27 : s * T * 0.44, 0.44, ax ? s * T * 0.44 : dz * 0.27, {}, 0.015); });
  if (shape !== Shape.Line && shape !== Shape.Tee) { facet(m, 0.38, 0.43, 0.78, 8, a, 0, 0.39, 0, { rot: [0, 0.3927, 0] }); facet(m, 0.42, 0.42, 0.12, 8, b, 0, 0.82, 0, { rot: [0, 0.3927, 0] }); facet(m, 0.45, 0.47, 0.14, 8, c, 0, 0.07, 0, { rot: [0, 0.3927, 0] }); }
  return m;
}
/** Verfallene Mauer: gleicher Aufbau wie eine heile, aber mit Lücken, Scharten und Moos */
export function ruin(k: { stone: [string, string, string]; moss: string; mossTop: string }, shape: Shape, kind: number): Model {
  const m = new Model(), [a, b, c] = k.stone, h = 1, T = 0.84, arms = ARMS[shape], post = shape !== Shape.Line && shape !== Shape.Tee;
  arms.forEach(([dx, dz], i) => {
    const ax = dx !== 0, B = (l: number, hh: number, t: number, col: string, at: number, y: number, off = 0, bevel = 0, turn = 0) => { const X = ax ? dx * at : off, Z = ax ? off : dz * at; return bevel ? m.brick(ax ? l : t, hh, ax ? t : l, col, X, y, Z, { rot: [0, turn, 0] }, bevel) : m.box(ax ? l : t, hh, ax ? t : l, col, X, y, Z); };
    const q = rnd(kind * 13 + i * 5), low = kind === 1 && i === 0 ? 0.3 : 0; B(0.5, 0.16, T, c, 0.25, 0.08); B(0.5, h - low, T - 0.1, a, 0.25, (h - low) / 2);
    // Oberkante: einzelne Steine liegen noch, andere fehlen
    B(0.24, 0.16, T - 0.04, b, 0.12, h - low + 0.06, 0, 0.035, (q - 0.5) * 0.08); if (q > 0.35) B(0.23, 0.12, T * 0.7, a, 0.38, h - low + 0.04, (q - 0.5) * 0.16, 0.035, q * 0.14);
    for (const s of [-1, 1]) { const r = rnd(kind * 7 + i * 11 + s * 3); if (r > 0.45) B(0.24, 0.24, 0.18, b, 0.12 + r * 0.16, h - low + 0.24, s * (T / 2 - 0.1), 0.035); B(0.19, 0.13, 0.04, r > 0.5 ? b : c, 0.14 + r * 0.2, 0.3 + r * 0.4, s * (T / 2 - 0.04), 0.014); }
    if (kind === 2) for (const s of [-1, 1]) B(0.16, 0.4, 0.03, "#24232a", 0.0, 0.52, s * (T / 2 - 0.04));
  });
  // Ecken und einzelne Stücke: abgebrochener Turmstumpf, die Steine steigen zu einer Seite an
  const H = post ? h * [0.98, 0.72, 0.86][kind] : h; if (post) {
    const o: Opt = { rot: [0, 0.3927, 0] }; facet(m, 0.48, 0.52, H, 8, a, 0, H / 2, 0, o); facet(m, 0.55, 0.58, 0.16, 8, c, 0, 0.08, 0, o); facet(m, 0.43, 0.49, 0.05, 8, b, 0, H + 0.02, 0, o);
    for (let i = 0; i < 8; i++) { const t = ((i + kind * 3) / 8) * 6.283, g = Math.max(0, Math.cos((i / 8) * 6.283)) * 0.36 + rnd(kind * 9 + i) * 0.12 - 0.06; if (g > 0.03) on(m, t, 0.36, H + g / 2, 0.24, g + 0.06, 0.34, i % 2 ? a : b, {}, 0.035); }
    for (let i = 0; i < 4; i++) { const q = rnd(kind * 5 + i * 3); on(m, side(i * 2 + 1, 8) - 0.3927, 0.465, 0.3 + q * (H - 0.5), 0.05, 0.13, 0.2, q > 0.5 ? b : c, {}, 0.015); } m.rock(0.13, b, -0.08, H + 0.08, 0.1, { s: [1.2, 0.7, 1] });
  }
  m.ball(0.2, k.moss, 0.2, post ? H + 0.05 : h * (kind === 1 ? 0.72 : 1.02), -0.18, { top: k.mossTop, s: [1.3, 0.35, 1.1] }); if (!post && kind !== 1) m.ball(0.15, k.moss, -0.14, 0.34, T / 2 - 0.05, { top: k.mossTop, s: [1.3, 1.5, 0.3] });
  return m;
}

// ---------- Türme ----------
/**
 * Unterbau eines Turms auf einem Feld. Gibt die Höhe zurück, auf der die Waffe steht.
 * Stufe 0 ist ein Holzgerüst, 1 bekommt einen Steinfuß, ab 2 ist alles aus Stein, 3 hat Strebepfeiler, 4 dunklen Stein und Gold.
 */
export function tower(m: Model, k: Masonry, lv: number, tall: number, r = 0.37): number {
  const [a, b, c] = k.stone[lv], h = tall + lv * 0.12, N = 8, flat: Opt = { rot: [0, Math.PI / N, 0] }, ring = (rt: number, rb: number, hh: number, col: string, y: number, o: Opt = {}) => facet(m, rt, rb, hh, N, col, 0, y, 0, { ...flat, ...o }), face = (i: number) => side(i, N) - Math.PI / N;
  const stone = lv >= 2, foot = stone ? h : lv === 1 ? h * 0.52 : 0;
  if (foot) {
    const top = stone ? r * 0.9 : r * 0.97; ring(top, r, foot, a, foot / 2); ring(r + 0.05, r + 0.09, 0.13, c, 0.065);
    // Ein paar Steine treten hervor, der Rest bleibt glatt
    const n = stone ? 9 : 4; for (let i = 0; i < n; i++) { const q = rnd(i * 3 + lv + tall * 7), f = (i * 3 + 1) % N, y = 0.24 + ((i + 0.5) / n) * (foot - 0.4), R = (r + (top - r) * (y / foot)) * Math.cos(Math.PI / N); on(m, face(f) + (q - 0.5) * 0.2, R, y, 0.05, 0.1, 0.17, i % 2 ? b : c, {}, 0.015); }
    // Tür mit Sturz zur Kamera hin, Fenster mit Bank auf den anderen Seiten
    const R = r * Math.cos(Math.PI / N), d = face(7); on(m, d, R + 0.01, 0.2, 0.05, 0.32, 0.2, k.woodDark, {}, 0.012); on(m, d, R + 0.015, 0.385, 0.08, 0.06, 0.28, b, {}, 0.015); on(m, d, R + 0.09, 0.03, 0.14, 0.06, 0.26, b, {}, 0.015);
    if (stone) for (const f of h > 0.95 ? [0, 2, 4, 6, 7] : [0, 2, 4, 6]) { const y = h * (f === 7 ? 0.64 : f % 4 ? 0.58 : 0.46), q = (r + (top - r) * (y / h)) * Math.cos(Math.PI / N); on(m, face(f), q, y, 0.03, 0.2, 0.08, "#25222a", {}, 0.01); on(m, face(f), q + 0.012, y - 0.125, 0.05, 0.035, 0.15, b, {}, 0.01); on(m, face(f), q + 0.012, y + 0.12, 0.045, 0.035, 0.13, b, {}, 0.01); }
    if (stone && lv > 2) for (const f of [1, 3, 5, 7]) { const t = face(f) + Math.PI / N; m.rod([Math.cos(t) * (r + 0.13), 0, Math.sin(t) * (r + 0.13)], [Math.cos(t) * r * 0.9, h * 0.7, Math.sin(t) * r * 0.9], 0.085, 0.055, c, {}, 4); }
    if (stone && lv > 1) ring(top + 0.035, top + 0.035, 0.05, lv > 3 ? k.gold : b, h * 0.76, { glow: lv > 3 ? 0.12 : 0 });
  }
  if (!stone) {
    const y0 = foot, s = 0.27; if (foot) ring(r + 0.02, r + 0.02, 0.05, b, foot);
    // Vier Pfosten, Streben und ein Kasten aus Brettern unter der Plattform
    for (const x of [-1, 1]) for (const z of [-1, 1]) m.rod([x * (foot ? s : s + 0.09), y0, z * (foot ? s : s + 0.09)], [x * s, h, z * s], 0.06, 0.055, k.woodDark, {}, 6);
    if (!foot) for (const t of [-1, 1]) { m.rod([-s - 0.05, 0.1, t * (s + 0.06)], [s, h * 0.58, t * (s + 0.02)], 0.032, 0.032, k.woodLight, {}, 5).rod([t * (s + 0.06), 0.1, s + 0.05], [t * (s + 0.02), h * 0.58, -s], 0.032, 0.032, k.woodLight, {}, 5); for (let i = 0; i < 4; i++) m.box(0.2, 0.03, 0.04, k.woodLight, 0, 0.14 + i * (h / 5), 0.33 - i * 0.012); }
    const u = foot || h * 0.55, g = h - u; for (let i = 0; i < 3; i++) m.box(0.5, g / 3 - 0.012, 0.5, i % 2 ? k.wood : k.woodLight, 0, u + (i + 0.5) * (g / 3), 0); m.box(0.14, 0.13, 0.52, "#2b2018", 0, u + g * 0.55, 0).box(0.52, 0.13, 0.14, "#2b2018", 0, u + g * 0.55, 0);
  }
  // Auskragung: Kragsteine oder Balken, darauf die Plattform
  const P = Math.max(0.45, r + 0.08), y = h + 0.1; for (let i = 0; i < N; i++) on(m, face(i), P - 0.1, h - 0.02, 0.16, 0.11, 0.1, stone ? c : k.woodDark, {}, 0.025);
  ring(P + 0.03, P - 0.02, 0.1, stone ? b : k.wood, h + 0.07); ring(P - 0.02, P - 0.02, 0.02, "#ffffff", h + 0.125, { team: 1 }); ring(P - 0.1, P - 0.1, 0.02, stone && lv > 2 ? c : k.woodLight, h + 0.14);
  if (stone) for (let i = 0; i < N; i++) on(m, face(i), P - 0.045, y + 0.13, 0.12, 0.21, 0.21, b, {}, 0.03);
  if (lv > 3) for (let i = 0; i < N; i++) on(m, face(i), P - 0.045, y + 0.255, 0.14, 0.045, 0.23, k.gold, { glow: 0.12 }, 0.012);
  if (!stone) for (let i = 0; i < N; i++) { on(m, face(i), P - 0.02, y + 0.11, 0.05, 0.17, 0.33, i % 2 ? k.woodLight : k.wood, {}, 0.012); }
  // Banner in Spielerfarbe an zwei Seiten
  for (const f of [1, 3, 5, 7]) { const t = face(f), q = P + 0.035; if (f === 7 && stone && h > 0.95) continue; on(m, t, q, h - 0.1, 0.022, 0.32, 0.2, "#ffffff", { team: 1 }, 0.008); on(m, t, q, h + 0.07, 0.04, 0.035, 0.25, lv > 2 ? k.gold : k.woodDark, {}, 0.008); }
  return h + 0.15;
}
