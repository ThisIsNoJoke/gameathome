// client/play/cut.ts — Schere und Tuschestift: schneidet Formen mit etwas Dicke aus dem Blatt und zieht ihre Linien von Hand nach
import { BufferGeometry, Float32BufferAttribute } from "three";
import { H, W } from "../../shared";
import { hash, rng, wander } from "../brush";

export type Box = { x: number; y: number; w: number; h: number };
export type P2 = [number, number];
export const INK = "#35323b";
/** Bildpunkte je Blatteinheit bei Haut und Linien */
export const K = 1;

const pen = typeof document === "undefined" ? null : document.createElementNS("http://www.w3.org/2000/svg", "path");
const cache = new Map<string, P2[][]>();
/** Jedes Stück eines Pfads als Punkte */
export function lines(d: string): P2[][] {
  let got = cache.get(d);
  if (!got) cache.set(d, (got = d.split(/(?=M)/).filter((s) => s.trim()).map((s) => {
    pen!.setAttribute("d", s);
    const l = pen!.getTotalLength(), c = Math.max(2, Math.ceil(l / 6));
    return Array.from({ length: c + 1 }, (_, i) => { const p = pen!.getPointAtLength(l * i / c); return [p.x, p.y] as P2; });
  })));
  return got;
}
/** Form aus eigenen Punkten, ohne Umweg über den Browser */
export function shape(pts: P2[]): string { const d = "M" + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join("L") + "Z"; cache.set(d, [[...pts, pts[0]]]); return d; }
/** Aus einer Linie wird ein schmaler Streifen zum Ausschneiden: Fühler, Schnurrhaare, Stiele */
export function ribbon(d: string, wide = 7): string[] {
  return lines(d).map((l) => {
    const n = l.length, dir = (i: number): P2 => { const a = l[Math.max(0, i - 1)], b = l[Math.min(n - 1, i + 1)], k = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / k, (b[1] - a[1]) / k]; };
    const side = (i: number, s: number): P2 => { const [u, v] = dir(i); return [l[i][0] - v * s * wide, l[i][1] + u * s * wide]; };
    const cap = (i: number, s: number): P2[] => { const [u, v] = dir(i); return [-60, -30, 0, 30, 60].map((g) => { const a = g * Math.PI / 180, c = Math.cos(a) * wide * s, q = Math.sin(a) * wide * s; return [l[i][0] + u * c - v * q, l[i][1] + v * c + u * q]; }); };
    return shape([...l.map((_, i) => side(i, -1)), ...cap(n - 1, 1), ...l.map((_, i) => side(n - 1 - i, 1)), ...cap(0, -1)]);
  });
}
/** Linke (-1) oder rechte (1) Hälfte einer Form */
export function half(d: string, x: number, s: number): string {
  const l = lines(d)[0], out: P2[] = [], in_ = (p: P2) => (p[0] - x) * s >= 0;
  for (let i = 1; i < l.length; i++) { const a = l[i - 1], b = l[i]; if (in_(a)) out.push(a); if (in_(a) !== in_(b)) out.push([x, a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0])]); }
  return shape(out);
}
export function bounds(paths: string[], pad = 0): Box {
  let a = 1e9, b = 1e9, c = -1e9, e = -1e9;
  for (const d of paths) for (const l of lines(d)) for (const [x, y] of l) { a = Math.min(a, x); b = Math.min(b, y); c = Math.max(c, x); e = Math.max(e, y); }
  return { x: a - pad, y: b - pad, w: c - a + 2 * pad, h: e - b + 2 * pad };
}
/** Reicht eine Form über das ganze Blatt (Boden, Hügel), zählt nur ihre obere Kante. Sonst null. */
const tops = new Map<string, P2[] | null>();
export function top(d: string): P2[] | null {
  let got = tops.get(d);
  if (got === undefined) {
    const b = bounds([d]);
    got = null;
    if (b.x <= 0.5 && b.x + b.w >= W - 0.5) { const l = lines(d)[0], end = l.findIndex(([x]) => x >= W - 4); got = [...l.slice(0, end), [W, l[end][1]]]; }
    tops.set(d, got);
  }
  return got;
}

// ---------- Linien ----------
/** Eine Linie von Hand. f: welche der drei Fassungen, ihr Wechsel lässt sie zittern. */
function hand(g: CanvasRenderingContext2D, d: string, f: number): void {
  const r = rng(hash(d) + f * 77), edge = top(d);
  for (const l of edge ? [edge] : lines(d)) {
    const wx = wander(r), wy = wander(r), ww = wander(r), q = (i: number): P2 => [l[i][0] + wx(i / 9) * 2.6, l[i][1] + wy(i / 9) * 2.6];
    for (let i = 1; i < l.length; i++) { g.lineWidth = 12.5 + ww(i / 7) * 3.6; g.beginPath(); g.moveTo(...q(i - 1)); g.lineTo(...q(i)); g.stroke(); }
  }
}
export type Lines = { /** von hinten nach vorn, jede verdeckt die Linien dahinter */ areas: string[]; ink?: string[]; black?: string[] };
export function draw(g: CanvasRenderingContext2D, p: Lines, f = 0, color = INK): void {
  g.lineCap = g.lineJoin = "round";
  g.strokeStyle = g.fillStyle = color;
  for (const d of p.areas) { g.globalCompositeOperation = "destination-out"; g.fill(new Path2D(d)); g.globalCompositeOperation = "source-over"; hand(g, d, f); }
  for (const d of p.ink ?? []) hand(g, d, f);
  for (const d of p.black ?? []) { const r = rng(hash(d) + f * 77), x = (r() - 0.5) * 3, y = (r() - 0.5) * 3; g.save(); g.translate(x, y); g.fill(new Path2D(d)); g.restore(); }
}
export const canvas = (w: number, h: number, read = false): CanvasRenderingContext2D => { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c.getContext("2d", read ? { willReadFrequently: true } : undefined)!; };
/** Alle drei Fassungen in einem Bild, je eine in Rot, Grün und Blau */
export function inkSheet(p: Lines, box: Box): HTMLCanvasElement {
  const out = canvas(box.w * K, box.h * K);
  out.fillStyle = "#000"; out.fillRect(0, 0, out.canvas.width, out.canvas.height);
  for (const [f, c] of ["#f00", "#0f0", "#00f"].entries()) {
    const g = canvas(box.w * K, box.h * K);
    g.setTransform(K, 0, 0, K, -box.x * K, -box.y * K);
    draw(g, p, f, c);
    out.globalCompositeOperation = "lighter";
    out.drawImage(g.canvas, 0, 0);
    g.canvas.width = 0;
  }
  return out.canvas;
}

// ---------- Ausschneiden ----------
type Cut = { face: BufferGeometry; edge: BufferGeometry };
/** grow: so weit außerhalb der Linie schneidet die Schere */
function mesh(paths: string[], grow: number, step: number) {
  const b = bounds(paths, grow + step * 2), nx = Math.ceil(b.w / step) + 1, ny = Math.ceil(b.h / step) + 1, seg: number[] = [], D = new Float32Array(nx * ny);
  const g = canvas(1, 1), P = paths.map((d) => new Path2D(d));
  for (const d of paths) for (const l of lines(d)) for (let i = 1; i < l.length; i++) seg.push(l[i - 1][0], l[i - 1][1], l[i][0], l[i][1]);
  // Abstand zum Rand, innen negativ. Nur nahe am Rand genau, weiter weg genügt das Vorzeichen.
  const near = (grow + step * 2.5) ** 2;
  D.fill(near);
  for (let s = 0; s < seg.length; s += 4) {
    const ax = seg[s], ay = seg[s + 1], dx = seg[s + 2] - ax, dy = seg[s + 3] - ay, len = dx * dx + dy * dy || 1, pad = Math.sqrt(near);
    const i0 = Math.max(0, Math.floor((Math.min(ax, ax + dx) - pad - b.x) / step)), i1 = Math.min(nx - 1, Math.ceil((Math.max(ax, ax + dx) + pad - b.x) / step)), j0 = Math.max(0, Math.floor((Math.min(ay, ay + dy) - pad - b.y) / step)), j1 = Math.min(ny - 1, Math.ceil((Math.max(ay, ay + dy) + pad - b.y) / step));
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      const x = b.x + i * step - ax, y = b.y + j * step - ay, t = Math.max(0, Math.min(1, (x * dx + y * dy) / len)), u = x - t * dx, v = y - t * dy, q = u * u + v * v, k = j * nx + i;
      if (q < D[k]) D[k] = q;
    }
  }
  for (let j = 0, k = 0; j < ny; j++) for (let i = 0; i < nx; i++, k++) { const m = Math.sqrt(D[k]), inside = P.some((p) => g.isPointInPath(p, b.x + i * step, b.y + j * step)); D[k] = (inside ? -m : m) - grow || 1e-4; }
  const pos: P2[] = [], tri: number[] = [], ids = new Map<number, number>();
  const X = (k: number) => b.x + k % nx * step, Y = (k: number) => b.y + Math.floor(k / nx) * step, big = nx * ny;
  const vert = (k: number) => { let i = ids.get(k); if (i === undefined) { ids.set(k, (i = pos.length)); pos.push([X(k), Y(k)]); } return i; };
  const rim = (p: number, q: number) => { const key = (Math.min(p, q) + 1) * big + Math.max(p, q); let i = ids.get(key); if (i === undefined) { const t = D[p] / (D[p] - D[q]); ids.set(key, (i = pos.length)); pos.push([X(p) + (X(q) - X(p)) * t, Y(p) + (Y(q) - Y(p)) * t]); } return i; };
  const clip = (T: number[]) => { const out: number[] = []; for (let i = 0; i < 3; i++) { const p = T[i], q = T[(i + 1) % 3]; if (D[p] < 0) out.push(vert(p)); if (D[p] < 0 !== D[q] < 0) out.push(rim(p, q)); } for (let i = 2; i < out.length; i++) tri.push(out[0], out[i - 1], out[i]); };
  for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) { const a = j * nx + i; clip([a, a + nx, a + 1]); clip([a + 1, a + nx, a + nx + 1]); }
  return { pos, tri };
}
const put = (pos: number[], uv: number[], idx: number[]): BufferGeometry => { const g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g; };
/** Bemalte Vorder- und Rückseite, dazu der Rand: er bekommt die Farbe, die daneben gemalt ist */
export function card(paths: string[], o: { box: Box; pivot: P2; thick: number; grow?: number; step?: number }): Cut {
  const { box, pivot, thick, grow = 6, step = 7 } = o, m = mesh(paths, grow, step), L = m.pos.length, P: number[] = [], U: number[] = [], I: number[] = [];
  const uv = (p: P2): P2 => [(p[0] - box.x) / box.w, (p[1] - box.y) / box.h];
  for (const s of [1, -1]) for (const p of m.pos) { P.push(p[0] - pivot[0], pivot[1] - p[1], s * thick / 2); U.push(...uv(p)); }
  const edges = new Map<number, P2>(), key = (p: number, q: number) => p * L + q;
  for (let i = 0; i < m.tri.length; i += 3) {
    const a = m.tri[i], b = m.tri[i + 1], c = m.tri[i + 2];
    I.push(a, b, c, a + L, c + L, b + L);
    for (const [p, q] of [[a, b], [b, c], [c, a]]) if (!edges.delete(key(q, p))) edges.set(key(p, q), [p, q]);
  }
  const next = new Map([...edges.values()]), p2: number[] = [], u2: number[] = [], i2: number[] = [];
  while (next.size) {
    let a = next.keys().next().value!, first = true;
    for (;;) {
      const p = m.pos[a], base = p2.length / 3;
      for (const s of [1, -1]) { p2.push(p[0] - pivot[0], pivot[1] - p[1], s * thick / 2); u2.push(...uv(p)); }
      if (!first) i2.push(base - 2, base - 1, base, base, base - 1, base + 1);
      first = false;
      const b = next.get(a);
      if (b === undefined) break;
      next.delete(a);
      a = b;
    }
  }
  return { face: put(P, U, I), edge: put(p2, u2, i2) };
}
export const SHEET: Box = { x: 0, y: 0, w: W, h: H };
