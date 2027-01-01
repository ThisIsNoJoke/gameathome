// src/games/asphaltfieber/client/stock.ts — Stock Cars: Karosserien aus Längsprofilen berechnet, Folierung auf eine Leinwand gemalt.
// Maße in Metern, +z vorn, +x links, y oben. Achsen und Radstand sind die des Modells in car.bin.
import * as THREE from "three";
import { mergeVertices, toCreasedNormals } from "three/addons/utils/BufferGeometryUtils.js";
import type { CarKit } from "./car";

type P2 = [number, number][];
type Shape = {
  /** Heck und Nase */ zr: number; zf: number;
  /** Oberkante von Haube und Heck, halbe Breite, Dachlinie, halbe Breite der Kabine am Fuß */ top: P2; wide: P2; roof: P2; cab: P2;
  /** Weichheit der Profile, Radius der Schulter, Rundung von Nase und Heck in der Draufsicht, Neigung der Nase, Einzug der Kabine je Meter Höhe */
  soft: number; round: number; bowF: number; bowR: number; lean: number; tuck: number;
  /** Fenster: Scheibe vorn und hinten von z bis z, Seitenfenster vorn und hinten von z bis z */ front: [number, number]; rear: [number, number] | null; side: [number, number][];
  rim: number[]; lamps: "schlitz" | "vier" | "klappe" | "block"; tail: [number, number, number][]; spoiler: number; wing?: boolean; bed?: [number, number];
};
const ZF = 1.485, ZR = -1.314, AX = 0.384, TRACKW = 0.925, ARCH = 0.43, LOW = 0.13;
const SHAPES: Shape[] = [
  { zr: -2.32, zf: 2.42, soft: 0.16, round: 0.1, bowF: 0.27, bowR: 0.1, lean: 0.1, tuck: 0.52,
    top: [[-2.32, 0.93], [-1.5, 0.95], [0.9, 0.9], [1.7, 0.82], [2.2, 0.7], [2.42, 0.58]], wide: [[-2.32, 1.0], [-1.3, 1.07], [0, 1.03], [1.4, 1.07], [2, 1.05], [2.42, 0.93]],
    roof: [[-1.95, 0.93], [-0.85, 1.26], [-0.4, 1.3], [0, 1.29], [0.22, 1.25], [1.12, 0.86]], cab: [[-1.95, 0.8], [-0.6, 0.9], [0.4, 0.9], [1.12, 0.84]],
    front: [0.2, 1], rear: [-1.72, -0.86], side: [[-0.3, 0.72], [-1.15, -0.4]], rim: [0.05, 0.05, 0.055], lamps: "schlitz", tail: [[0.66, 0.72, 0.2]], spoiler: 0.17 },
  { zr: -2.36, zf: 2.4, soft: 0.04, round: 0.045, bowF: 0.06, bowR: 0.03, lean: -0.02, tuck: 0.34,
    top: [[-2.36, 0.92], [-1.3, 0.95], [1, 0.93], [2.3, 0.85], [2.4, 0.82]], wide: [[-2.36, 1.02], [-1.3, 1.05], [0, 1.03], [1.4, 1.05], [2.4, 1.01]],
    roof: [[-1.32, 0.93], [-0.86, 1.32], [-0.5, 1.35], [0.1, 1.34], [0.28, 1.31], [0.98, 0.9]], cab: [[-1.32, 0.86], [0, 0.91], [0.98, 0.88]],
    front: [0.3, 0.92], rear: [-1.25, -0.9], side: [[-0.28, 0.66], [-0.92, -0.38]], rim: [0.78, 0.78, 0.76], lamps: "vier", tail: [[0.72, 0.72, 0.24]], spoiler: 0.13 },
  { zr: -2.36, zf: 2.58, soft: 0.1, round: 0.07, bowF: 0.2, bowR: 0.05, lean: 0.02, tuck: 0.44,
    top: [[-2.36, 0.88], [-1.3, 0.95], [0.9, 0.9], [1.75, 0.8], [2.3, 0.52], [2.58, 0.37]], wide: [[-2.36, 1], [-1.3, 1.07], [0, 1.02], [1.4, 1.06], [2, 0.99], [2.58, 0.74]],
    roof: [[-1.75, 0.93], [-0.75, 1.26], [-0.35, 1.3], [0.1, 1.29], [0.28, 1.25], [1.02, 0.87]], cab: [[-1.75, 0.78], [-0.4, 0.9], [1.02, 0.86]],
    front: [0.28, 0.94], rear: [-1.6, -0.8], side: [[-0.3, 0.68], [-0.95, -0.42]], rim: [0.72, 0.56, 0.2], lamps: "klappe", tail: [[0.5, 0.6, 0.34]], spoiler: 0, wing: true },
  { zr: -2.4, zf: 2.38, soft: 0.07, round: 0.07, bowF: 0.13, bowR: 0.02, lean: 0.03, tuck: 0.34,
    top: [[-2.4, 1.02], [0.6, 1.03], [1, 1], [2.1, 0.93], [2.38, 0.8]], wide: [[-2.4, 1.02], [-1.3, 1.06], [0, 1.03], [1.4, 1.07], [2.38, 0.98]],
    roof: [[-0.64, 1.02], [-0.54, 1.46], [-0.3, 1.51], [0.1, 1.5], [0.32, 1.46], [1.06, 0.96]], cab: [[-0.64, 0.9], [0.2, 0.92], [1.06, 0.89]],
    front: [0.34, 0.98], rear: null, side: [[-0.42, 0.72]], rim: [0.05, 0.05, 0.055], lamps: "block", tail: [[0.93, 0.72, 0.06]], spoiler: 0.15, bed: [-2.25, -0.72] },
];
const ss = (a: number, b: number, v: number) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
const line = (p: P2, v: number): number => { if (v <= p[0][0]) return p[0][1]; for (let i = 1; i < p.length; i++) if (v <= p[i][0]) { const [a, b] = [p[i - 1], p[i]]; return a[1] + ((b[1] - a[1]) * (v - a[0])) / (b[0] - a[0]); } return p[p.length - 1][1]; };
const soft = (p: P2, v: number, r: number): number => { let s = 0; for (let i = -3; i <= 3; i++) s += line(p, v + (i / 3) * r); return s / 7; };

/** Profile einer Karosserie; bend rundet Nase, Heck und Scheiben in der Draufsicht */
function curves(q: Shape) {
  const cab0 = q.roof[0][0], cab1 = q.roof[q.roof.length - 1][0], top = (z: number) => soft(q.top, z, q.soft), wide = (z: number) => soft(q.wide, z, 0.15), roof = (z: number) => Math.max(top(z), Math.min(soft(q.roof, z, q.soft * 0.8), line(q.roof, z) + 0.05)), cab = (z: number) => soft(q.cab, z, 0.1);
  return { cab0, cab1, top, wide, roof, cab,
    bend: (x: number, y: number, z: number) => z - ss(q.zf - 0.7, q.zf, z) * (q.bowF * x * x + q.lean * ((y - 0.3) / 0.5) ** 2) + ss(q.zr + 0.5, q.zr, z) * q.bowR * x * x,
    bendCab: (x: number, z: number) => z - 0.14 * x * x * ss(0, cab1, z) + 0.08 * x * x * ss(cab0 + 0.8, cab0, z),
    /** Halbe Breite der Kabine in Höhe y */ cabAt: (z: number, y: number) => cab(z) - q.tuck * (y - top(z)) };
}

type Skin = { col: number[]; rough: number; metal: number; kind: number; ao?: number };
const PAINTED: Skin = { col: [1, 1, 1], rough: 0.3, metal: 0, kind: 1 }, BLACK: Skin = { col: [0.09, 0.09, 0.1], rough: 0.7, metal: 0, kind: 0 }, DEEP: Skin = { col: [0.04, 0.04, 0.045], rough: 0.95, metal: 0, kind: 0, ao: 0.35 }, LAMP: Skin = { col: [0.45, 0.02, 0.02], rough: 0.25, metal: 0, kind: 4 };
type V = [number, number, number];
class Solid {
  private pos: number[] = []; private col: number[] = []; private mat: number[] = [];
  tri(a: V, b: V, c: V, s: Skin): void { for (const v of [a, b, c]) { this.pos.push(...v); this.col.push(...s.col, s.ao ?? 1); this.mat.push(s.rough, s.metal, (s.kind * 40) / 255, 0); } }
  quad(a: V, b: V, c: V, d: V, s: Skin): void { this.tri(a, b, c, s); this.tri(a, c, d, s); }
  /** Netz für die linke Hälfte (x ≥ 0), rechts gespiegelt */
  both(rows: V[][], s: Skin, flip = false): void {
    const m = (v: V): V => [-v[0], v[1], v[2]];
    for (let i = 0; i + 1 < rows.length; i++) for (let j = 0; j + 1 < rows[i].length; j++) { const a = rows[i][j], b = rows[i + 1][j], c = rows[i + 1][j + 1], d = rows[i][j + 1]; if (!flip) { this.quad(a, d, c, b, s); this.quad(m(a), m(b), m(c), m(d), s); } else { this.quad(a, b, c, d, s); this.quad(m(a), m(d), m(c), m(b), s); } }
  }
  /** Quader; tilt kippt um die Querachse */
  box(c: V, h: V, s: Skin, tilt = 0): void {
    const k = Math.cos(tilt), n = Math.sin(tilt), p = (x: number, y: number, z: number): V => [c[0] + x * h[0], c[1] + y * h[1] * k - z * h[2] * n, c[2] + y * h[1] * n + z * h[2] * k];
    for (const [a, b, d, e] of [[[1, -1, -1], [1, 1, -1], [1, 1, 1], [1, -1, 1]], [[-1, -1, 1], [-1, 1, 1], [-1, 1, -1], [-1, -1, -1]], [[-1, 1, -1], [-1, 1, 1], [1, 1, 1], [1, 1, -1]], [[-1, -1, 1], [-1, -1, -1], [1, -1, -1], [1, -1, 1]], [[-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]], [[1, -1, -1], [-1, -1, -1], [-1, 1, -1], [1, 1, -1]]] as V[][]) this.quad(p(...a), p(...b), p(...d), p(...e), s);
  }
  done(crease: number): THREE.BufferGeometry {
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(this.pos, 3)); g.setAttribute("aCol", new THREE.Float32BufferAttribute(this.col, 4)); g.setAttribute("aMat", new THREE.Float32BufferAttribute(this.mat, 4));
    const n = mergeVertices(toCreasedNormals(g, crease), 1e-4); g.dispose(); n.computeBoundingSphere(); return n;
  }
}

/** lod 0 fein, 1 mittel, 2 grob (auch für den Schatten) */
function body(q: Shape, lod: number): THREE.BufferGeometry {
  const c = curves(q), o = new Solid(), step = [0.06, 0.13, 0.3][lod], arc = [4, 3, 1][lod], flat = [6, 4, 2][lod];
  // ---------- Unterbau mit Radläufen ----------
  const zs = new Set<number>(); for (let z = q.zr; z < q.zf; z += step) zs.add(z); zs.add(q.zf);
  for (const a of [ZF, ZR]) for (let k = 0, n = [14, 8, 4][lod]; k <= n; k++) zs.add(a + ARCH * Math.cos((k / n) * Math.PI)); for (const a of [ZF, ZR]) for (const e of [-1, 1]) zs.add(a + e * (ARCH + 0.001));
  const list = [...zs].filter((z) => z >= q.zr && z <= q.zf).sort((a, b) => a - b), skin: V[][] = [], under: V[][] = [], wall: V[][] = [], floor: V[][] = [];
  const section = (z: number): { edge: V[]; deck: V[] } => {
    const T = c.top(z), W = c.wide(z), r = q.round, near = Math.min(Math.abs(z - ZF), Math.abs(z - ZR)), B = near < ARCH ? AX + Math.sqrt(ARCH * ARCH - near * near) - 0.005 : LOW + 0.13 * ss(-1.76, -2, z);
    const X = (y: number) => W - 0.045 * ss(0.62, 1, (y - LOW) / (T - LOW)) - 0.04 * ss(0.45, 0, (y - LOW) / (T - LOW)) + 0.03 * ss(0.62, 0.42, near) * ss(0.95, 0.6, y), edge: V[] = [], deck: V[] = [], x1 = X(T - r);
    for (let k = 0, n = [6, 4, 2][lod]; k <= n; k++) { const y = Math.min(B, T - r) + (T - r - Math.min(B, T - r)) * (k / n); edge.push([X(y), y, 0]); }
    for (let k = 1; k <= arc; k++) { const a = (k / arc) * Math.PI / 2; edge.push([x1 - r + r * Math.cos(a), T - r + r * Math.sin(a), 0]); }
    for (let k = 1; k <= flat; k++) { const u = 1 - k / flat; deck.push([(x1 - r) * u, T + 0.022 * (1 - u * u), 0]); }
    for (const v of [...edge, ...deck]) v[2] = c.bend(v[0], v[1], z); return { edge, deck };
  };
  for (const z of list) { const { edge, deck } = section(z), b = edge[0], inner = 0.5, zi = c.bend(inner, LOW, z); skin.push([...edge, ...deck]); under.push([[inner, b[1], c.bend(inner, b[1], z)], b]); wall.push([[inner, LOW, zi], [inner, b[1], c.bend(inner, b[1], z)]]); floor.push([[0, LOW, c.bend(0, LOW, z)], [inner, LOW, zi]]); }
  // Ladefläche: Deck aussparen
  if (q.bed && lod < 2) {
    const [b0, b1] = q.bed, e = [6, 4][lod] + arc; const main: V[][] = skin.map((r) => r.slice(0, e + 1)); o.both(main, PAINTED);
    const H = 1.02; for (const [lo, hi] of [[-9, b0], [b1, 9]]) { const r = skin.filter((_, i) => list[i] >= lo - step * 0.99 && list[i] <= hi + step * 0.99).map((r) => r.slice(e)); if (r.length > 1) o.both(r, PAINTED); }
    const x = 0.86, y = 0.84; // Plane über der Ladefläche, leicht versenkt
    o.both([b0, b1].map((z) => [[x, y, z], [0, y, z]] as V[]), BLACK); o.both([b0, b1].map((z) => [[x + 0.12, H - 0.003, z], [x, H - 0.003, z]] as V[]), PAINTED);
    o.quad([x, y, b0], [x, y, b1], [x, H, b1], [x, H, b0], BLACK); o.quad([-x, y, b1], [-x, y, b0], [-x, H, b0], [-x, H, b1], BLACK); o.quad([-x, y, b0], [x, y, b0], [x, H, b0], [-x, H, b0], BLACK); o.quad([x, y, b1], [-x, y, b1], [-x, H, b1], [x, H, b1], BLACK);
  } else o.both(skin, PAINTED);
  o.both(under, DEEP); o.both(wall, DEEP); o.both(floor, DEEP);
  for (const [z, flip] of [[q.zf, false], [q.zr, true]] as const) { // Nase und Heck schließen
    const { edge } = section(z), T = c.top(z), B = edge[0][1];
    o.both(edge.map(([x, y]) => Array.from({ length: flat + 1 }, (_, k): V => { const u = 1 - k / flat, yy = y + 0.022 * (1 - u * u) * Math.max(0, (y - B) / (T - B)); return [x * u, yy, c.bend(x * u, yy, z)]; })), PAINTED, !flip);
  }
  // ---------- Kabine ----------
  const n = [30, 15, 7][lod], r2 = 0.07, cabin: V[][] = [];
  for (let i = 0; i <= n; i++) {
    const z = c.cab0 + ((c.cab1 - c.cab0) * i) / n, H = Math.max(c.roof(z), c.top(z) + 0.004), y0 = c.top(z) - 0.03, r = Math.min(r2, (H - y0) * 0.45), x1 = c.cabAt(z, H - r), row: V[] = [];
    for (let k = 0; k <= 3; k++) { const y = y0 + (H - r - y0) * (k / 3); row.push([c.cabAt(z, y) + 0.015 * Math.sin((k / 3) * Math.PI), y, 0]); }
    for (let k = 1; k <= arc; k++) { const a = (k / arc) * Math.PI / 2; row.push([x1 - r + r * Math.cos(a), H - r + r * Math.sin(a), 0]); }
    for (let k = 1; k <= flat; k++) { const u = 1 - k / flat; row.push([(x1 - r) * u, H + 0.03 * (1 - u * u), 0]); }
    for (const v of row) v[2] = c.bendCab(v[0], z); cabin.push(row);
  }
  o.both(cabin, PAINTED);
  // ---------- Anbauteile ----------
  const T = c.top(q.zr), W = c.wide(q.zr);
  if (!q.wing) { const lip = (y: number, dz: number) => Array.from({ length: 7 }, (_, k): V => { const x = (1 - k / 6) * (c.wide(q.zf) + 0.02); return [x, y, c.bend(x, LOW, q.zf) + dz]; }), up = LOW - 0.02, dn = LOW - 0.045; o.both([lip(up, -0.3), lip(up, 0.055)], BLACK); o.both([lip(dn, 0.055), lip(up, 0.055)], BLACK, true); o.both([lip(dn, 0.055), lip(dn, -0.3)], BLACK); for (const s of [-1, 1]) o.box([s * 0.99, LOW - 0.02, 0.09], [0.03, 0.04, 0.95], BLACK); }
  if (q.spoiler) { o.box([0, T + q.spoiler * 0.48, q.zr + 0.1], [W * 0.86, q.spoiler * 0.56, 0.006], BLACK, -0.35); if (lod < 2) for (const s of [-0.6, -0.2, 0.2, 0.6]) o.box([s, T + q.spoiler * 0.3, q.zr + 0.17], [0.006, q.spoiler * 0.34, 0.05], BLACK); }
  if (q.wing) { o.box([0, 1.6, q.zr + 0.22], [0.9, 0.018, 0.17], PAINTED, 0.1); for (const s of [-1, 1]) { const x = s * 0.9; o.box([x, 1.24, q.zr + 0.24], [0.022, 0.38, 0.14], PAINTED, 0.12); } }
  if (lod < 2) {
    for (const [y, x, w] of q.tail) for (const s of [-1, 1]) o.box([s * x, y, c.bend(x, y, q.zr) - 0.004 - 0.004 * w], [w, w < 0.1 ? 0.13 : 0.055, 0.014], LAMP);
    for (const x of [-0.42, 0.42]) { const a = q.roof[2][0] - 0.1, b = q.roof[3][0] + 0.05; o.box([x, c.roof((a + b) / 2) + 0.022, (a + b) / 2], [0.007, 0.014, (b - a) / 2], BLACK); } // Dachleisten
    for (const s of [-1, 1]) o.box([s * 1.0, LOW + 0.03, -0.35 - s * 0.05], [0.05, 0.035, 0.07], { col: [0.5, 0.47, 0.43], rough: 0.3, metal: 1, kind: 0 }); // Auspuff an der Seite
    for (const s of [-1, 1]) o.box([s * (c.cabAt(0.75, c.top(0.75) + 0.1) + 0.09), c.top(0.75) + 0.1, 0.7], [0.07, 0.045, 0.035], BLACK); // Spiegel
    for (const x of [-0.35, 0.35]) o.box([x, LOW + 0.1, q.zr + 0.2], [0.012, 0.05, 0.2], BLACK);
  }
  return o.done(0.62);
}

/** Breiter Reifen mit gelber Schrift, Stahlfelge mit Löchern. Außen ist +x */
function wheel(q: Shape, lod: number): THREE.BufferGeometry {
  const o = new Solid(), N = lod ? 20 : 40, at = (r: number, x: number, a: number): V => [x, r * Math.cos(a), r * Math.sin(a)], tyre: Skin = { col: [0.13, 0.13, 0.135], rough: 0.85, metal: 0, kind: 0 }, rim: Skin = { col: q.rim.map((v) => v ** (1 / 2.2)), rough: 0.28, metal: 0.7, kind: 0 };
  const ring = (p: [number, number][], s: Skin) => { for (let i = 0; i < N; i++) for (let k = 0; k + 1 < p.length; k++) { const a = (i / N) * 6.28319, b = ((i + 1) / N) * 6.28319; o.quad(at(p[k][0], p[k][1], a), at(p[k][0], p[k][1], b), at(p[k + 1][0], p[k + 1][1], b), at(p[k + 1][0], p[k + 1][1], a), s); } };
  ring([[0.2, -0.13], [0.34, -0.14], [0.376, -0.115], [0.38, 0], [0.376, 0.115], [0.35, 0.138], [0.27, 0.142], [0.245, 0.13]].reverse() as [number, number][], tyre);
  ring([[0.05, 0.085], [0.12, 0.095], [0.19, 0.07], [0.222, 0.075], [0.23, 0.128], [0.248, 0.133]].reverse() as [number, number][], rim); ring([[0, 0.12], [0.045, 0.118], [0.052, 0.085]].reverse() as [number, number][], BLACK);
  const disc = (r: number, x: number, a: number, rad: number, s: Skin) => { const m = at(r, x, a), K = lod ? 6 : 10; for (let i = 0; i < K; i++) { const u = (i / K) * 6.28319, v = ((i + 1) / K) * 6.28319, e = (w: number): V => [x, m[1] + rad * Math.cos(w), m[2] + rad * Math.sin(w)]; o.tri(m, e(u), e(v), s); } };
  for (let i = 0; i < 10; i++) disc(0.16, 0.1, (i / 10) * 6.28319, 0.03, DEEP); for (let i = 0; i < 5; i++) disc(0.078, 0.108, (i / 5) * 6.28319, 0.011, { col: [0.95, 0.75, 0.1], rough: 0.5, metal: 0, kind: 0 });
  // Schrift auf der Flanke: zwei Bögen aus schmalen Balken, auf Abstand liest es sich wie Buchstaben
  const ink: Skin = { col: [0.93, 0.72, 0.08], rough: 0.7, metal: 0, kind: 0 }, word = [1, 0, 1, 1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 0, 1, 1];
  for (const turn of [0, Math.PI]) word.forEach((w, i) => { const a = turn + (i - 8) * 0.085, b = a + (w ? 0.06 : 0.03), r0 = 0.288, r1 = 0.332, x = 0.1435; o.quad(at(r0, x, a), at(r1, x, a), at(r1, x, b), at(r0, x, b), ink); });
  return o.done(0.7);
}

const kits = new Map<number, CarKit>();
/** Stock Car Nummer m (siehe CARS) im selben Aufbau wie das geladene Modell */
export function stockKit(m: number, base: CarKit): CarKit {
  let k = kits.get(m); if (k) return k;
  const q = SHAPES[m], geo: CarKit["geo"] = {}; for (const l of [0, 1, 2]) geo[`body${l}`] = body(q, l); for (const l of [0, 1]) { geo[`wheel${l}`] = wheel(q, l); geo[`glass${l}`] = base.geo[`glass${l}`]; }
  const wheels = Object.fromEntries(Object.entries(base.wheels).map(([n, p]) => [n, [Math.sign(p[0]) * TRACKW, p[1], p[2]] as [number, number, number]]));
  kits.set(m, (k = { geo, wheels, blob: base.blob })); return k;
}

// ---------- Folierung ----------
/** Aufteilung der Leinwand (2048 × 2048): links, rechts, oben je über die ganze Länge, darunter vorn und hinten. Dieselben Zahlen stehen in LIVERY */
const S = 2048, Z0 = -2.6, ZL = 5.2, Y1 = 1.6, YL = 1.5, XW = 1.15;
export const LIVERY = `uniform sampler2D uSkin;
vec4 livery(vec3 p, vec3 n){
  float a = (p.z + 2.6) / 5.2, h = clamp((1.6 - p.y) / 1.5, .004, .996); vec2 top = vec2(a, (920. + 700. * clamp((1.15 - p.x) / 2.3, .004, .996)) / 2048.), sl = vec2(1. - a, h * 460. / 2048.), sr = vec2(a, (460. + h * 460.) / 2048.);
  float w = clamp((p.x + 1.15) / 2.3, .004, .996), e = (1620. + h * 428.) / 2048.; vec2 fr = vec2(w * .5, e), re = vec2(1. - w * .5, e);
  vec2 uv = top, dx = dFdx(top), dy = dFdy(top);
  if (n.y < .62) { bool end = abs(n.z) > abs(n.x); if (end && n.z > 0.) { uv = fr; dx = dFdx(fr); dy = dFdy(fr); } else if (end) { uv = re; dx = dFdx(re); dy = dFdy(re); } else if (n.x > 0.) { uv = sl; dx = dFdx(sl); dy = dFdy(sl); } else { uv = sr; dx = dFdx(sr); dy = dFdy(sr); } }
  return textureGrad(uSkin, uv, dx, dy);
}`;
const TEAMS: [name: string, number: number][] = [["ASPHALTFIEBER", 61], ["NORDÖL", 35], ["Kolbenrad", 82], ["Zündwerk", 74], ["TAKTIL", 93], ["Hagebutt", 28], ["Brummel & Co", 57], ["VELANTO", 16]];
const FONT = "'Barlow Condensed', 'Arial Narrow', system-ui, sans-serif", GLASS = "#06080b";
export function livery(m: number, color: number, p: { a: string; b: string; deco: string; kind: number }, size: number): THREE.CanvasTexture {
  const q = SHAPES[m], c = curves(q), cv = document.createElement("canvas"); cv.width = cv.height = size; const g = cv.getContext("2d")!, [team, num] = TEAMS[color % 8]; g.scale(size / S, size / S);
  g.fillStyle = p.a; g.fillRect(0, 0, S, S); g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round";
  const light = (s: string) => { const n = parseInt(s.slice(1), 16); return ((n >> 16) * 0.3 + ((n >> 8) & 255) * 0.59 + (n & 255) * 0.11) > 110; }, onA = light(p.a) ? "#141416" : "#f6f3ea", rim = light(p.a) ? "#f6f3ea" : "#0d0d0f";
  /** Bereich einer Ansicht: Meter → Bildpunkte */
  type Map2 = (a: number, b: number) => [number, number];
  const L: Map2 = (z, y) => [(1 - (z - Z0) / ZL) * S, ((Y1 - y) / YL) * 460], R: Map2 = (z, y) => [((z - Z0) / ZL) * S, 460 + ((Y1 - y) / YL) * 460], U: Map2 = (z, x) => [((z - Z0) / ZL) * S, 920 + ((XW - x) / (2 * XW)) * 700];
  const F: Map2 = (x, y) => [((x + XW) / (2 * XW)) * 1024, 1620 + ((Y1 - y) / YL) * 428], B: Map2 = (x, y) => [S - ((x + XW) / (2 * XW)) * 1024, 1620 + ((Y1 - y) / YL) * 428];
  const poly = (f: Map2, pts: P2, fill: string) => { g.fillStyle = fill; g.beginPath(); pts.forEach((v) => g.lineTo(...f(...v))); g.closePath(); g.fill(); };
  const stroke = (f: Map2, pts: P2, w = 3, s = "rgba(0,0,0,.55)") => { g.strokeStyle = s; g.lineWidth = w; g.beginPath(); pts.forEach((v) => g.lineTo(...f(...v))); g.stroke(); };
  const within = (y: number, h: number, draw: () => void, x = 0, w = S) => { g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); draw(); g.restore(); };
  /** Schrift an einer Stelle, h und breit in Metern; sx, sy: Bildpunkte je Meter quer und hoch zur Schrift */
  const text = (s: string, at: [number, number], h: number, wide: number, fill: string, edge: string, turn = 0, sx = S / ZL, sy = 460 / YL, thick = 0.09) => { g.save(); g.translate(...at); g.rotate(turn); g.scale(sx / 100, sy / 100); g.font = `italic 900 ${h * 138}px ${FONT}`; const w = Math.min(wide * 100, g.measureText(s).width); g.lineWidth = h * 100 * thick * 2; g.strokeStyle = edge; if (thick) g.strokeText(s, 0, h * 5, w); g.fillStyle = fill; g.fillText(s, 0, h * 5, w); g.restore(); };
  const sides = [L, R] as const, TX = S / ZL, TY = 700 / (2 * XW), EX = 1024 / (2 * XW), EY = 428 / YL;

  // Farbflächen
  sides.forEach((f, i) => within(i * 460, 460, () => {
    if (p.kind === 0) { poly(f, [[2.6, 0], [2.6, 0.5], [1, 0.34], [-0.9, 0.3], [-2.6, 0.62], [-2.6, 0]], p.b); poly(f, [[2.6, 0.5], [2.6, 0.57], [1, 0.4], [-0.9, 0.37], [-2.6, 0.72], [-2.6, 0.62], [-0.9, 0.3], [1, 0.34]], p.deco); }
    else if (p.kind === 1) { poly(f, [[-0.55, 0], [-1.05, 1.7], [-2.6, 1.7], [-2.6, 0]], p.deco); poly(f, [[-0.55, 0], [-0.4, 0], [-0.9, 1.7], [-1.05, 1.7]], p.b); poly(f, [[2.6, 0], [2.6, 0.27], [-2.6, 0.27], [-2.6, 0]], p.b); poly(f, [[-0.3, 0], [-0.24, 0], [-0.74, 1.7], [-0.8, 1.7]], p.deco); }
    else { for (let k = 0; k < 9; k++) for (let r = 0; r < 10; r++) if ((k + r) % 2 === 0 && k < 7 + (r % 3)) poly(f, [[-2.6 + k * 0.17, r * 0.15], [-2.43 + k * 0.17, r * 0.15], [-2.43 + k * 0.17, r * 0.15 + 0.15], [-2.6 + k * 0.17, r * 0.15 + 0.15]], p.deco); poly(f, [[2.6, 0], [2.6, 0.27], [-2.6, 0.27], [-2.6, 0]], p.b); }
  }));
  within(920, 700, () => {
    if (p.kind === 0) for (const s of [-1, 1]) poly(U, [[-2.6, s * 0.56], [2.6, s * 0.4], [2.6, s * 0.52], [-2.6, s * 0.72]], p.deco);
    else if (p.kind === 1) { poly(U, [[-0.95, -1.2], [-0.95, 1.2], [-2.6, 1.2], [-2.6, -1.2]], p.deco); poly(U, [[-0.95, -1.2], [-0.95, 1.2], [-0.8, 1.2], [-0.8, -1.2]], p.b); poly(U, [[2.6, -1.2], [1.75, -1.2], [2.1, 0], [1.75, 1.2], [2.6, 1.2]], p.deco); }
    else { for (let k = 0; k < 9; k++) for (let r = 0; r < 14; r++) if ((k + r) % 2 === 0 && k < 7 + (r % 3)) poly(U, [[-2.6 + k * 0.17, -1.19 + r * 0.17], [-2.43 + k * 0.17, -1.19 + r * 0.17], [-2.43 + k * 0.17, -1.02 + r * 0.17], [-2.6 + k * 0.17, -1.02 + r * 0.17]], p.deco); }
  });
  poly(B, [[-1.2, 0], [1.2, 0], [1.2, 1.7], [-1.2, 1.7]], p.a); // hinten immer die eigene Farbe: So erkennt man im Rennen, wer vor einem fährt
  const onDeck = light(p.kind === 1 ? p.deco : p.a) ? "#141416" : "#f6f3ea", rimDeck = onDeck === "#141416" ? "#f6f3ea" : "#0d0d0f";
  poly(B, [[-1.2, 0], [1.2, 0], [1.2, 0.36], [-1.2, 0.36]], "#101113"); poly(B, [[-1.2, 0.36], [1.2, 0.36], [1.2, 0.4], [-1.2, 0.4]], p.deco);

  // Scheiben
  const windows = (i: number) => { const f = sides[i]; q.side.forEach(([a, b], k) => {
    const lo: P2 = [], hi: P2 = []; for (let z = a; z <= b + 1e-6; z += (b - a) / 16) { const y0 = c.top(z) + 0.045, y1 = Math.max(y0, c.roof(z + (z > 0 ? 0.1 : z < -0.6 ? -0.1 : 0)) - 0.085); lo.push([z, y0]); hi.unshift([z, y1]); }
    poly(f, [...lo, ...hi], GLASS); const net = k === 0 && i === 0; // Netz im Fenster des Fahrers
    if (net) { g.save(); g.beginPath(); [...lo, ...hi].forEach((v) => g.lineTo(...f(...v))); g.clip(); for (let z = a; z < b - 0.25; z += 0.075) stroke(f, [[z, 0.8], [z, 1.6]], 9, "#55585c"); for (let y = 0.9; y < 1.6; y += 0.075) stroke(f, [[a, y], [b - 0.28, y]], 7, "#4a4d51"); g.restore(); }
    stroke(f, [...lo, ...hi, lo[0]], 5, "#0c0d0f"); }); };
  sides.forEach((_, i) => windows(i));
  const pane = (a: number, b: number): P2 => { const l: P2 = [], r: P2 = []; for (let k = 0; k <= 12; k++) { const z = a + ((b - a) * k) / 12, w = c.cabAt(z, c.roof(z)) - 0.1; l.push([c.bendCab(w, z), w]); r.unshift([c.bendCab(w, z), -w]); } const end = (z: number, s: number): P2 => { const w = c.cabAt(z, c.roof(z)) - 0.1; return Array.from({ length: 9 }, (_, k) => { const x = s * w * (1 - k / 4); return [c.bendCab(x, z), x]; }); }; return [...l, ...end(b, 1), ...r, ...end(a, -1)]; };
  poly(U, pane(...q.front), GLASS); { const z = q.front[0] + 0.1, w = c.cabAt(z, c.roof(z)) - 0.12; poly(U, [[z - 0.07, -w], [z - 0.07, w], [z + 0.055, w], [z + 0.055, -w]], p.deco); text("ASPHALTFIEBER CUP", U(z - 0.005, 0), 0.085, 1, light(p.deco) ? "#141416" : "#fff", p.deco, -Math.PI / 2, TY, TX, 0); }
  if (q.rear) { poly(U, pane(...q.rear), GLASS); for (const s of [-0.22, 0.22]) stroke(U, [[q.rear[0], s], [q.rear[1], s]], 9, "#2c2f33"); }
  const zc = (c.cab0 + 0.12), wr = (y: number) => c.cabAt(zc, y) - 0.1; poly(B, q.rear ? [] : [[-wr(1.1), 1.1], [wr(1.1), 1.1], [wr(1.4), 1.4], [-wr(1.4), 1.4]], GLASS);

  // Fugen, Haubenverschlüsse, Lüftung
  const h1 = c.cab1 + 0.06, h2 = Math.min(q.zf - 0.28, 2.1); stroke(U, [[h1, 0.8], [h2, 0.72], [h2 + 0.05, 0], [h2, -0.72], [h1, -0.8]], 4); for (const x of [-0.5, 0, 0.5]) { const [u, v] = U(h2 - 0.05, x); g.fillStyle = "#c9ccd0"; g.beginPath(); g.ellipse(u, v, 9, 7, 0, 0, 7); g.fill(); }
  if (!q.bed) stroke(U, [[q.zr + 0.06, 0.78], [c.cab0 - 0.03, 0.74], [c.cab0 - 0.03, -0.74], [q.zr + 0.06, -0.78]], 4);
  if (!q.bed) for (const s of [-1, 1]) { const x = s * 0.3, z = -0.62; stroke(U, [[z, x - 0.16], [z + 0.2, x - 0.16], [z + 0.2, x + 0.16], [z, x + 0.16], [z, x - 0.16]], 3); } // Dachklappen
  for (const f of sides) { stroke(f, [[1.03, 0.2], [0.98, 0.84]], 3); stroke(f, [[-1.0, 0.86], [-2.05, 0.8], [-2.1, 0.2]], 3); stroke(f, [[1.95, 0.2], [1.98, 0.75]], 3); }

  // Startnummern und Werbung
  sides.forEach((f) => {
    text(String(num), f(0.6, 0.57), 0.5, 0.72, onA, rim, 0); text(team, f(-0.3, 0.58), 0.25, 0.98, onA, rim, 0);
    // kleine Aufkleber hinter dem Vorderrad
    ["#e9b30b", "#0c3f8f", "#f4f2ec", "#c2170c", "#0f6b45", "#f4f2ec"].forEach((col, k) => { const z = 0.93 - (k % 3) * 0.17, y = 0.26 - Math.floor(k / 3) * 0.075; poly(f, [[z, y], [z - 0.14, y], [z - 0.14, y + 0.055], [z, y + 0.055]], col); text(["KR", "NORD", "TAKTIL", "VEL", "ZW", "HB"][k], f(z - 0.07, y + 0.027), 0.045, 0.12, light(col) ? "#111" : "#fff", col, 0, TX, 460 / YL, 0); });
  });
  text(team, U((h1 + h2) / 2 - 0.02, 0), q.wing ? 0.3 : 0.36, 1.3, onA, rim, -Math.PI / 2, TY, TX); text(String(num), U(-0.18, 0), 0.5, 0.75, onA, rim, Math.PI / 2, TY, TX);
  if (!q.bed) { const z = (q.zr + 0.18 + c.cab0) / 2, room = c.cab0 - q.zr - 0.3; text(team, U(z, 0), Math.min(0.26, Math.max(0.13, room * 0.6)), 1.2, onDeck, rimDeck, Math.PI / 2, TY, TX); }
  // Heck: Rahmen um die Leuchten, Stoßfänger, Gitter, Werbung dazwischen
  const [ty, tx, tw] = q.tail[0], th = tw < 0.1 ? 0.13 : 0.055, gap = tx - tw - 0.1;
  for (const sd of [-1, 1]) { const x = sd * tx, e = 0.03; poly(B, [[x - tw - e, ty - th - e], [x + tw + e, ty - th - e], [x + tw + e, ty + th + e], [x - tw - e, ty + th + e]], "#0b0c0e"); }
  const seam = Math.min(0.53, ty - th - 0.07); stroke(B, [[-1.1, seam], [1.1, seam]], 5); stroke(B, [[-0.86, c.top(q.zr) - 0.05], [0.86, c.top(q.zr) - 0.05]], 4);
  for (let y = 0.28; y < 0.36; y += 0.025) stroke(B, [[-0.5, y], [0.5, y]], 3, "#33363b"); for (const sd of [-1, 1]) poly(B, [[sd * 0.78, 0.285], [sd * 0.92, 0.285], [sd * 0.92, 0.33], [sd * 0.78, 0.33]], "#c9301c");
  const ay = q.wing ? 0.74 : q.bed ? 0.74 : ty; text(team, B(q.wing ? 0.12 : 0, ay), q.bed ? 0.24 : 0.19, q.wing ? 1.1 : gap * 2, onA, rim, 0, EX, EY, 0.06); text(String(num), B(q.wing ? -0.72 : -0.76, q.wing ? 0.74 : q.bed ? 0.68 : seam - 0.065), q.wing ? 0.19 : 0.12, 0.3, onA, rim, 0, EX, EY, 0.08);

  // Gesicht: Scheinwerfer sind Aufkleber, wie in der echten Liga
  const mirror = (pts: P2, col: string) => { for (const s of [-1, 1]) poly(F, pts.map(([x, y]) => [x * s, y]), col); };
  const grill = (x: number, y0: number, y1: number, bars: number) => { poly(F, [[-x, y0], [x, y0], [x * 0.94, y1], [-x * 0.94, y1]], "#0b0c0e"); for (let k = 1; k < bars; k++) { const y = y0 + ((y1 - y0) * k) / bars; stroke(F, [[-x, y], [x, y]], 3, "#3a3d42"); } };
  poly(F, [[-1.2, 0], [1.2, 0], [1.2, 0.2], [-1.2, 0.2]], "#101113");
  if (q.lamps === "schlitz") { grill(0.56, 0.2, 0.36, 4); mirror([[0.42, 0.5], [0.95, 0.56], [0.95, 0.47], [0.6, 0.42]], "#0c0d10"); mirror([[0.5, 0.495], [0.9, 0.54], [0.9, 0.49], [0.62, 0.45]], "#e9f0f6"); text(team, F(0, 0.43), 0.1, 0.6, onA, rim, 0, EX, EY, 0.05); }
  if (q.lamps === "vier") { grill(0.5, 0.52, 0.74, 7); for (const x of [0.53, 0.75]) { mirror([[x, 0.53], [x + 0.2, 0.53], [x + 0.2, 0.73], [x, 0.73]], "#b9bcc0"); mirror([[x + 0.02, 0.55], [x + 0.18, 0.55], [x + 0.18, 0.71], [x + 0.02, 0.71]], "#f1ecd8"); } grill(0.62, 0.2, 0.3, 3); text(team, F(0, 0.41), 0.12, 1, onA, rim, 0, EX, EY, 0.05); }
  if (q.lamps === "klappe") { grill(0.4, 0.17, 0.27, 3); for (const s of [-1, 1]) stroke(U, [[1.86, s * 0.42], [2.12, s * 0.42], [2.12, s * 0.72], [1.86, s * 0.74], [1.86, s * 0.42]], 4); }
  if (q.lamps === "block") { grill(0.56, 0.42, 0.7, 4); mirror([[0.62, 0.48], [0.92, 0.5], [0.92, 0.72], [0.62, 0.7]], "#0c0d10"); mirror([[0.65, 0.52], [0.89, 0.54], [0.89, 0.69], [0.65, 0.67]], "#e9f0f6"); grill(0.7, 0.2, 0.3, 3); text("PACKESEL", F(0, 0.56), 0.13, 0.9, "#f6f3ea", "#0b0c0e", 0, EX, EY, 0); }
  const t = new THREE.CanvasTexture(cv); t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t;
}
