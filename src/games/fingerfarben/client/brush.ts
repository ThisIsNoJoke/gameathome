// client/brush.ts — Echte Farbe: Wasserfarbe und Fingerfarbe. Furchen folgen dem Finger, schnelle Striche laufen trocken, langsame stehen nass.
import { COLORS, FINGER, H, RAINBOW, SIZES, W, WATER, type Stroke } from "../shared";

export type Rect = [x0: number, y0: number, x1: number, y1: number];
/** Sichtbarer Teil einer Form: Deckung je Bildpunkt in einem Ausschnitt des Blatts */
export type Stencil = { a: Uint8Array; x: number; y: number; w: number; h: number } | null;
export const isPaint = (tex: number): boolean => tex === WATER || tex === FINGER;

export const rng = (s: number) => (): number => { s |= 0; s = s + 0x6d2b79f5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export const hash = (s: string): number => { let a = 2166136261; for (let i = 0; i < s.length; i++) a = Math.imul(a ^ s.charCodeAt(i), 16777619); return a; };
/** Langsames Schwanken zwischen etwa -1 und 1 */
export const wander = (r: () => number) => { const p = [r() * 9, r() * 9, r() * 9]; return (t: number) => (Math.sin(t + p[0]) + Math.sin(t * 2.3 + p[1]) * 0.6 + Math.sin(t * 4.1 + p[2]) * 0.35) / 1.95; };
const step = (a: number, b: number, v: number) => { const t = v <= a ? 0 : v >= b ? 1 : (v - a) / (b - a); return t * t * (3 - 2 * t); };
const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const RGB = COLORS.map(rgb);

// ---------- Papier ----------
export const N = 256;
/** Körnung des Papiers */
const grain = (() => {
  const r = rng(5), a = Float32Array.from({ length: N * N }, r), b = new Float32Array(N * N), at = (x: number, y: number) => a[((y + N) % N) * N + (x + N) % N];
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    let s = 0, l = 0;
    for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) s += at(x + i, y + j);
    for (let j = -6; j <= 6; j += 3) for (let i = -6; i <= 6; i += 3) l += at(x + i, y + j);
    b[y * N + x] = (s / 9 - 0.5) * 1.5 + (l / 25 - 0.5) * 2;
  }
  return b;
})();
/** Langsame Wolken: wo sich das Wasser sammelt */
const cloud = (() => {
  const r = rng(9), a = new Float32Array(N * N);
  for (const [q, w] of [[32, 0.5], [16, 0.3], [8, 0.2]]) {
    const m = N / q, g = Array.from({ length: m * m }, () => r());
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const u = x / q, v = y / q, i = u | 0, j = v | 0, s = (u - i) ** 2 * (3 - 2 * (u - i)), t = (v - j) ** 2 * (3 - 2 * (v - j)), p = (k: number, l: number) => g[(l % m) * m + k % m];
      a[y * N + x] += w * ((p(i, j) * (1 - s) + p(i + 1, j) * s) * (1 - t) + (p(i, j + 1) * (1 - s) + p(i + 1, j + 1) * s) * t);
    }
  }
  return a;
})();
/** Licht von links oben streift über die Höhen: wie viel heller oder dunkler bei dieser Steigung */
const lit = (dx: number, dy: number) => 1 + 0.43 * Math.max(-0.7, Math.min(0.7, 0.588 * dx + 1.235 * dy));
let sheet: HTMLCanvasElement | null = null;
/** Leeres Papier als Kachel */
export function paperTile(hex: string): HTMLCanvasElement {
  if (sheet) return sheet;
  sheet = document.createElement("canvas");
  sheet.width = sheet.height = N;
  const g = sheet.getContext("2d")!, img = g.createImageData(N, N), c = rgb(hex), at = (x: number, y: number) => grain[((y + N) % N) * N + (x + N) % N];
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const o = (y * N + x) * 4, k = (1 + at(x, y) * 0.03) * lit((at(x + 1, y) - at(x - 1, y)) * 0.16, (at(x, y + 1) - at(x, y - 1)) * 0.16);
    for (let j = 0; j < 3; j++) img.data[o + j] = c[j] * k;
    img.data[o + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  return sheet;
}

// ---------- Strich ----------
/** Regenbogen aus den eigenen Farben, weich ineinander */
const BOW = (() => { const own = [0, 1, 2, 3, 4, 5, 6, 7, 8], t = new Uint8Array(256 * 3); for (let i = 0; i < 256; i++) { const q = i / 256 * own.length, a = RGB[own[q | 0]], b = RGB[own[((q | 0) + 1) % own.length]], f = q % 1; for (let j = 0; j < 3; j++) t[i * 3 + j] = a[j] + (b[j] - a[j]) * f; } return t; })();
type Room = { /** wie nah an der Mitte des Strichs */ m: Uint8Array; /** was jede Borste hinterlassen hat */ b: Uint8Array; /** Stelle im Regenbogen */ c: Uint8Array };
const pool: Room[] = [];
const grow = (r: Rect | null, a: number, b: number, c: number, d: number): Rect => r ? [Math.min(r[0], a), Math.min(r[1], b), Math.max(r[2], c), Math.max(r[3], d)] : [a, b, c, d];
const clip = (r: Rect | null): Rect | null => { if (!r) return null; const q: Rect = [Math.max(0, Math.floor(r[0])), Math.max(0, Math.floor(r[1])), Math.min(W, Math.ceil(r[2])), Math.min(H, Math.ceil(r[3]))]; return q[2] > q[0] && q[3] > q[1] ? q : null; };
type Tip = { x: number; y: number; w: number; ux: number; uy: number };

export class Brush {
  private readonly water: boolean;
  private readonly wide: number;
  private readonly n: number;
  private readonly hair: number[];
  private readonly r: () => number;
  private readonly room: Room;
  private readonly rainbow: boolean;
  /** Nie zweimal genau derselbe Ton gemischt: dieser Strich etwas wärmer, jener etwas kühler */
  private readonly mood: number[];
  private tip: Tip | null = null;
  private turned = false;
  /** Richtung des letzten Stücks */
  private hx = 1; private hy = 0;
  private far = 0; private load = 1; private v = 0.5;
  /** Schon verarbeitete Zahlen aus pts */
  private at = 0;
  box: Rect | null = null;
  /** Zeilen darüber sind schon trocken und stehen auf dem Blatt. -1: noch gar nichts. */
  gone = -1;
  private fresh: Rect | null = null;

  constructor(readonly s: Stroke) {
    this.water = s.tex === WATER;
    this.wide = SIZES[s.size];
    this.rainbow = s.color === RAINBOW;
    this.r = rng(hash(s.id));
    const warm = (this.r() - 0.5) * 0.11, deep = (this.r() - 0.5) * 0.08;
    this.mood = [warm + deep, deep, deep - warm];
    const n = this.n = Math.max(6, Math.round(this.wide / (this.water ? 5 : 3))), w = wander(this.r);
    this.hair = Array.from({ length: n + 1 }, (_, i) => 0.5 + w(i / n * 7) * 0.22 + (this.r() - 0.5) * (this.water ? 0.26 : 0.5));
    this.room = pool.pop() ?? { m: new Uint8Array(W * H), b: new Uint8Array(W * H), c: new Uint8Array(W * H) };
  }

  /** Neue Punkte malen. Zurück kommt, was sich geändert hat. */
  feed(): Rect | null {
    const p = this.s.pts;
    for (; this.at < p.length; this.at += 2) {
      const i = this.at, x = p[i], y = p[i + 1];
      if (!i) { this.tip = { x, y, w: this.wide * 0.86, ux: 1, uy: 0 }; this.dab(x, y); continue; }
      const px = p[i - 2], py = p[i - 1], gap = Math.hypot(x - px, y - py);
      // Ein Punkt je Bild, sechzig in der Sekunde: Der Abstand verrät das Tempo
      this.v += (gap / 16.7 - this.v) * 0.3;
      // Runder Bogen durch die Mitten zwischen den Punkten
      const ax = i > 2 ? (p[i - 4] + px) / 2 : px, ay = i > 2 ? (p[i - 3] + py) / 2 : py, bx = (px + x) / 2, by = (py + y) / 2, k = Math.max(1, Math.ceil(Math.hypot(bx - ax, by - ay) / 14));
      for (let q = 1; q <= k; q++) { const t = q / k, u = 1 - t; this.to(u * u * ax + 2 * u * t * px + t * t * bx, u * u * ay + 2 * u * t * py + t * t * by, q === k && i + 2 >= p.length); }
    }
    return this.take();
  }
  /** Finger hoch: Am Ende sammelt sich Farbe */
  end(): void {
    const p = this.s.pts;
    this.feed();
    if (p.length > 2) this.to(p[p.length - 2], p[p.length - 1]);
    const t = this.tip!, { m, b } = this.room, w = t.w * 0.5, r = clip([t.x - w, t.y - w, t.x + w, t.y + w]), top = this.water ? 168 : 112;
    if (r) for (let y = r[1]; y < r[3]; y++) for (let x = r[0]; x < r[2]; x++) { const d = Math.hypot(x - t.x, y - t.y) / w, o = y * W + x; if (d < 1 && m[o]) b[o] = Math.max(b[o], top * (1 - d)); }
    this.fresh = grow(this.fresh, t.x - w, t.y - w, t.x + w, t.y + w);
  }
  take(): Rect | null { const r = clip(this.fresh); this.fresh = null; return r; }
  private mark(a: number, b: number, c: number, d: number): void { this.box = grow(this.box, a, b, c, d); this.fresh = grow(this.fresh, a, b, c, d); }

  private dab(x: number, y: number, w = this.wide * 0.86, hue = 0): void {
    const { m, c } = this.room, r = clip([x - w / 2 - 3, y - w / 2 - 3, x + w / 2 + 3, y + w / 2 + 3]);
    if (r) for (let v = r[1]; v < r[3]; v++) for (let u = r[0]; u < r[2]; u++) { const e = (1.12 - 2 * Math.hypot(u - x, v - y) / w) / 0.72; if (e > 0) { const o = v * W + u; m[o] = Math.max(m[o], Math.min(1, e) * 255); if (!c[o]) c[o] = hue; } }
    this.mark(x - w, y - w, x + w, y + w);
  }
  private to(x: number, y: number, round = true): void {
    const q = this.tip!, l = Math.hypot(x - q.x, y - q.y);
    if (l < 4) return;
    const dx = (x - q.x) / l, dy = (y - q.y) / l, P: Tip = { x, y, w: 0, ux: dx, uy: dy };
    if (this.turned) { const a = q.ux * 0.55 + dx * 0.45, b = q.uy * 0.55 + dy * 0.45, k = Math.hypot(a, b); if (k > 0.2) { P.ux = a / k; P.uy = b / k; } } else { q.ux = dx; q.uy = dy; }
    const slant = Math.abs(P.ux - P.uy) * 0.7071, fast = step(1.1, 4, this.v); // wie ein flacher Pinsel, schräg gehalten
    this.load += ((1 - fast * 0.55) * Math.max(this.water ? 0.76 : 0.55, 1 - this.far / 3200) - this.load) * 0.25;
    this.far += l;
    P.w = q.w + (this.wide * (0.84 + 0.22 * slant) * (1 - fast * 0.22) * (1 + (1 - step(0, 0.35, this.v)) * 0.12) - q.w) * 0.2;
    this.segment(q, P, l, dx, dy, this.turned ? Math.abs(this.hx * dy - this.hy * dx) + (this.hx * dx + this.hy * dy < 0 ? 1 : 0) : 1, round);
    // Schneller Schwung: Ab und zu spritzt ein Tropfen daneben
    if (this.r() < fast * (this.water ? 0.1 : 0.045)) { const side = (this.r() < 0.5 ? -1 : 1) * this.wide * (0.55 + this.r() * 0.45), on = this.r() * this.wide * 0.5; this.dab(x - dy * side + dx * on, y + dx * side + dy * on, this.wide * (0.06 + this.r() ** 2 * 0.15) + 3, this.rainbow ? this.hue() : 0); }
    this.hx = dx; this.hy = dy;
    this.turned = true;
    this.tip = P;
  }
  /** Stelle im Regenbogen */
  private hue(): number { return Math.floor(this.far / 1350 * 256) & 255; }
  /** bend: wie stark es hier abbiegt. round: rundes Ende, weil danach erst einmal nichts kommt. */
  private segment(A: Tip, B: Tip, l: number, dx: number, dy: number, bend: number, round: boolean): void {
    const { m, b, c } = this.room, n = this.n, big = Math.max(A.w, B.w) * 0.57 + 2, r = clip([Math.min(A.x, B.x) - big, Math.min(A.y, B.y) - big, Math.max(A.x, B.x) + big, Math.max(A.y, B.y) + big]);
    const val = this.hair.map((h, i) => { const o = Math.abs(i / n - 0.5); return Math.max(1, Math.min(255, 255 * ((h * 0.8 + this.r() * 0.1 + 0.1) * this.load + (this.water ? 0 : Math.exp(-(((o - 0.44) / 0.05) ** 2)) * 0.3)))); });
    const hue = this.rainbow ? this.hue() : 0;
    this.mark(Math.min(A.x, B.x) - big, Math.min(A.y, B.y) - big, Math.max(A.x, B.x) + big, Math.max(A.y, B.y) + big);
    if (!r) return;
    // Je Zeile nur, was wirklich unter dem Pinsel liegt: ein schräger Streifen, vorn und hinten so rund wie nötig
    const back = Math.min(big, big * bend + 4), ahead = l + (round ? big : 4);
    for (let y = r[1]; y < r[3]; y++) {
     const py = y - A.y;
     let lo = r[0], hi = r[2];
     if (Math.abs(dx) > 1e-4) { const a = A.x + (-back - py * dy) / dx, e = A.x + (ahead - py * dy) / dx; lo = Math.max(lo, Math.ceil(Math.min(a, e))); hi = Math.min(hi, Math.floor(Math.max(a, e)) + 1); } else if (py * dy < -back || py * dy > ahead) continue;
     if (Math.abs(dy) > 1e-4) { const a = A.x + (py * dx - big) / dy, e = A.x + (py * dx + big) / dy; lo = Math.max(lo, Math.ceil(Math.min(a, e))); hi = Math.min(hi, Math.floor(Math.max(a, e)) + 1); } else if (Math.abs(py * dx) > big) continue;
     for (let x = lo; x < hi; x++) {
      const px = x - A.x, along = (px * dx + py * dy) / l, t = along < 0 ? 0 : along > 1 ? 1 : along, ex = px - dx * l * t, ey = py - dy * l * t, w = A.w + (B.w - A.w) * t, d = Math.sqrt(ex * ex + ey * ey);
      const e = (1.12 - 2 * d / w) / 0.72;
      if (e <= 0) continue;
      const o = y * W + x, v = e >= 1 ? 255 : e * 255;
      if (v > m[o]) m[o] = v;
      if (along < -0.02 || along > 1.02 ? b[o] : false) continue;
      const nx = A.ux + (B.ux - A.ux) * t, ny = A.uy + (B.uy - A.uy) * t, f = Math.max(0, Math.min(n - 0.001, ((-ex * ny + ey * nx) / w + 0.5) * n)), i = f | 0;
      b[o] = val[i] + (val[i + 1] - val[i]) * (f - i);
      c[o] = hue;
     }
    }
  }

  /** Diesen Strich auf ein Stück Bild legen. px: RGBA genau für r */
  lay(px: Uint8ClampedArray, r: Rect, mask: Stencil): void {
    const box = clip(this.box);
    if (!box) return;
    const x0 = Math.max(r[0], box[0], mask ? mask.x : 0), y0 = Math.max(r[1], box[1], this.gone, mask ? mask.y : 0), x1 = Math.min(r[2], box[2], mask ? mask.x + mask.w : W), y1 = Math.min(r[3], box[3], mask ? mask.y + mask.h : H);
    if (x1 <= x0 || y1 <= y0) return;
    const { m, b, c } = this.room, water = this.water, wide = r[2] - r[0], own = this.rainbow ? null : RGB[this.s.color].map((v, i) => Math.min(255, v * (1 + this.mood[i])));
    let [R, G, B] = own ?? [0, 0, 0];
    const high = (o: number, x: number, y: number) => { const e = m[o] / 255, br = b[o] ? b[o] / 255 : 0.42; return e ? (br * 0.78 + (1 - step(0.2, 0.4, e)) * 0.2) * 3 * step(0.05, 0.25, e) + grain[(y % N) * N + x % N] * 0.3 : 0; };
    for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) {
      const o = y * W + x;
      if (!m[o]) continue;
      const inside = mask ? mask.a[(y - mask.y) * mask.w + x - mask.x] / 255 : 1;
      if (!inside) continue;
      if (!own) { const h = c[o] * 3; R = BOW[h]; G = BOW[h + 1]; B = BOW[h + 2]; }
      const q = ((y - r[1]) * wide + x - r[0]) * 4, gx = (y % N) * N + x % N, g = grain[gx], cl = (cloud[gx] + cloud[((y * 5 - x * 3 >> 3) & 255) * N + ((x * 5 + y * 3 >> 3) & 255)] - 1) * 0.7, e = m[o] / 255, br = b[o] ? b[o] / 255 : 0.42, k0 = px[q], k1 = px[q + 1], k2 = px[q + 2];
      if (water) {
        const f = e + cl * 0.3 * (1 - e) + g * 0.05, body = step(0.1, 0.24, f), rim = body * (1 - step(0.24, 0.5, f)), dry = step(-0.1, 0.1, br - 0.14 - g * 0.2);
        const d = Math.max(0, Math.min(0.97, inside * body * dry * (0.5 + br * 0.42 + rim * 0.24 + cl * 0.5 + g * 0.12)));
        // Dieselbe Farbe noch einmal dunkelt kaum nach, eine andere scheint durch
        const low = 0.62 + (1 - step(50, 190, Math.abs(k0 - R) + Math.abs(k1 - G) + Math.abs(k2 - B))) * 0.28;
        px[q] = Math.max(k0 * (1 - d * (1 - R / 271)), Math.min(k0, R) * low);
        px[q + 1] = Math.max(k1 * (1 - d * (1 - G / 271)), Math.min(k1, G) * low);
        px[q + 2] = Math.max(k2 * (1 - d * (1 - B / 271)), Math.min(k2, B) * low);
      } else {
        const a = 0.97 * inside * step(0.1, 0.2, e + cl * 0.2 - (1 - br) * 0.1) * step(-0.06, 0.06, br - 0.13 - g * 0.1);
        if (!a) continue;
        const sx = x > 0 && x < W - 1 ? (high(o + 1, x + 1, y) - high(o - 1, x - 1, y)) * 0.5 : 0, sy = y > 0 && y < H - 1 ? (high(o + W, x, y + 1) - high(o - W, x, y - 1)) * 0.5 : 0, v = (0.84 + br * 0.3) * lit(sx * 0.9, sy * 0.9);
        px[q] = k0 * (1 - a) + Math.min(255, R * v + 6) * a;
        px[q + 1] = k1 * (1 - a) + Math.min(255, G * v + 6) * a;
        px[q + 2] = k2 * (1 - a) + Math.min(255, B * v + 6) * a;
      }
    }
  }
  /** Notizen wieder hergeben. Danach ist der Pinsel verbraucht. */
  free(): void {
    const r = clip(this.box);
    if (r) for (const a of [this.room.m, this.room.b, this.room.c]) for (let y = r[1]; y < r[3]; y++) a.fill(0, y * W + r[0], y * W + r[2]);
    if (pool.length < 4) pool.push(this.room);
  }
}

/** Kleines Muster für den Knopf: zwei Bögen in der gewählten Farbe */
export function swatch(tex: number, color: number | number[], paper: string): HTMLCanvasElement {
  const c = document.createElement("canvas"), g = c.getContext("2d")!, full: Rect = [0, 0, 300, 300];
  c.width = c.height = 300;
  g.fillStyle = g.createPattern(paperTile(paper), "repeat")!;
  g.fillRect(0, 0, 300, 300);
  const img = g.getImageData(0, 0, 300, 300), many = Array.isArray(color) ? color : [color, color, color];
  for (let k = 0; k < 3; k++) {
    const pts: number[] = [];
    for (let i = 0; i <= 26; i++) pts.push(Math.round(-20 + i * 13), Math.round(55 + k * 95 + Math.sin(i / 26 * 5 + k) * 13));
    const b = new Brush({ id: `knopf-${k}`, tex, color: many[k], size: 2, region: 0, pts: k % 2 ? pts.reduceRight<number[]>((a, _, i) => (i % 2 ? a : [...a, pts[i], pts[i + 1]]), []) : pts, done: true });
    b.end(); b.lay(img.data, full, null); b.free();
  }
  g.putImageData(img, 0, 0);
  return c;
}
