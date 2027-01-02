// ios/art/art.ts — Malt App-Symbol und Startbild mit derselben Farbe, mit der die Kinder malen. Aufruf über build.ts daneben.
import { FINGER, H, SIZES, W, WATER, type Stroke } from "../../shared";
import { Brush, paperTile, type Rect } from "../../client/brush";
import { PAPER } from "../../client/textures";

export type Mark = { color: number; wide: number; pts: number[]; tex?: number };
const FULL: Rect = [0, 0, W, H];
export const canvas = (w = W, h = H): [HTMLCanvasElement, CanvasRenderingContext2D] => { const c = document.createElement("canvas"); c.width = w; c.height = h; return [c, c.getContext("2d", { willReadFrequently: true })!]; };
/** Ein Strich durch diese Stützpunkte, in der Dichte, in der ein Finger sie meldet */
function pace(p: number[], step: number): number[] {
  const out: number[] = [], n = p.length / 2, at = (i: number) => { const k = Math.max(0, Math.min(n - 1, i)) * 2; return [p[k], p[k + 1]]; };
  for (let i = 0; i < n - 1; i++) {
    const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)], k = Math.max(1, Math.round(Math.hypot(c[0] - b[0], c[1] - b[1]) / step));
    for (let q = 0; q < k; q++) { const t = q / k; for (let j = 0; j < 2; j++) out.push(0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t ** 3)); }
  }
  return [...out, p[p.length - 2], p[p.length - 1]];
}
function lay(img: ImageData, marks: Mark[], name: string): void {
  marks.forEach((m, i) => {
    const size = SIZES.push(m.wide) - 1, s: Stroke = { id: `${name}-${i}`, tex: m.tex ?? FINGER, color: m.color, size, region: 0, pts: pace(m.pts, m.tex === WATER ? 24 : 9), done: true }, b = new Brush(s);
    b.end(); b.lay(img.data, FULL, null); b.free();
    SIZES.length = 3;
  });
}
/** Farbe ohne Papier darunter: einmal auf Schwarz, einmal auf Weiß gemalt verrät, wie dicht sie deckt */
export function print(marks: Mark[], name: string): HTMLCanvasElement {
  const [c, g] = canvas(), on = (v: number) => { const i = g.createImageData(W, H); i.data.fill(255); for (let k = 0; k < i.data.length; k++) if (k % 4 < 3) i.data[k] = v; lay(i, marks, name); return i.data; }, b = on(0), w = on(255), out = g.createImageData(W, H);
  for (let i = 0; i < b.length; i += 4) { const a = 1 - (w[i] - b[i] + w[i + 1] - b[i + 1] + w[i + 2] - b[i + 2]) / 765; if (a > 0.004) { for (let j = 0; j < 3; j++) out.data[i + j] = b[i + j] / a; out.data[i + 3] = a * 255; } }
  g.putImageData(out, 0, 0);
  return c;
}
/** Blatt Papier, darauf diese Wasserfarbe */
export function sheet(marks: Mark[], name: string): HTMLCanvasElement {
  const [c, g] = canvas();
  g.fillStyle = g.createPattern(paperTile(PAPER), "repeat")!; g.fillRect(0, 0, W, H);
  const i = g.getImageData(0, 0, W, H); lay(i, marks, name); g.putImageData(i, 0, 0);
  return c;
}
/** Breite Pinselzüge von links nach rechts und zurück */
export function wash(color: number, y0: number, y1: number, rows: number, tilt = 0): Mark[] {
  const gap = (y1 - y0) / rows;
  return Array.from({ length: rows }, (_, i) => { const y = y0 + (i + 0.5) * gap, p = [-120, y + tilt, 300, y + Math.sin(i * 2.1) * 18 + tilt * 0.5, 800, y + Math.cos(i * 1.7) * 18, 1300, y + Math.sin(i * 1.3 + 1) * 18 - tilt * 0.5, 1720, y - tilt]; return { color, wide: gap * 1.12, tex: WATER, pts: i % 2 ? [8, 6, 4, 2, 0].flatMap((k) => [p[k], p[k + 1]]) : p }; });
}

// ---------- Das Handtier: ein Handabdruck, auf den Kopf gestellt. Der Daumen wird Hals und Kopf, die Finger werden Beine. ----------
export type Look = { palm: number; thumb: number; legs: [number, number, number, number] };
export const PARTS = ["leg3", "leg1", "leg2", "leg0", "body"] as const;
const LEGS: [number, number[]][] = [[150, [640, 680, 606, 830, 566, 955]], [164, [780, 720, 774, 880, 756, 1030]], [160, [928, 720, 942, 880, 954, 1018]], [140, [1076, 650, 1116, 790, 1164, 915]]];
export function animal(look: Look): Record<string, HTMLCanvasElement> {
  const out: Record<string, HTMLCanvasElement> = {};
  LEGS.forEach(([wide, pts], i) => { out[`leg${i}`] = print([{ color: look.legs[i], wide, pts }], `bein-${i}`); });
  out.body = print([
    { color: look.palm, wide: 210, pts: [700, 460, 860, 410, 1010, 455, 1085, 560] },
    { color: look.palm, wide: 210, pts: [1080, 590, 960, 660, 800, 670, 660, 610] },
    { color: look.palm, wide: 230, pts: [690, 540, 830, 540, 1020, 550] },
    { color: look.thumb, wide: 196, pts: [720, 560, 610, 470, 520, 350, 408, 262] },
  ], "hand");
  return out;
}
export const EYE = { x: 424, y: 244, r: 46 };
export function face(g: CanvasRenderingContext2D, open = 1): void {
  g.lineCap = "round"; g.strokeStyle = "#35323b"; g.fillStyle = "#fffdf7"; g.lineWidth = 11;
  g.beginPath(); g.ellipse(EYE.x, EYE.y, EYE.r, EYE.r * open, 0, 0, 7); g.fill(); g.stroke();
  g.fillStyle = "#35323b"; g.beginPath(); g.ellipse(EYE.x - 10, EYE.y + 4, 23, 23 * open, 0, 0, 7); g.fill();
  g.beginPath(); g.moveTo(345, 304); g.quadraticCurveTo(376, 338, 424, 324); g.stroke();
}
/** Gesicht für sich, damit es aufgehen kann */
export const faceLayer = (): HTMLCanvasElement => { const [c, g] = canvas(); face(g); return c; };
export const LOOK: Look = { palm: 0, thumb: 0, legs: [1, 2, 8, 7] };
export const ground = (): HTMLCanvasElement => sheet(wash(5, -20, 1220, 4, 20), "grund");
/** Alle Teile übereinander, mit etwas Dicke und Schatten wie auf der Bühne */
export function put(g: CanvasRenderingContext2D, parts: Record<string, HTMLCanvasElement>): void {
  const [c, q] = canvas(); for (const p of PARTS) q.drawImage(parts[p], 0, 0);
  g.save(); g.shadowColor = "#1e2a3a88"; g.shadowBlur = 34; g.shadowOffsetX = 20; g.shadowOffsetY = 26; g.drawImage(c, 0, 0); g.restore();
  face(g);
}
export function icon(size: number): HTMLCanvasElement {
  const [c, g] = canvas(), [o, q] = canvas(size, size), s = 1130;
  g.drawImage(ground(), 0, 0); put(g, animal(LOOK));
  q.imageSmoothingQuality = "high"; q.drawImage(c, 745 - s / 2, 612 - s / 2, s, s, 0, 0, size, size);
  return o;
}
/** Kleinster Ausschnitt, in dem etwas zu sehen ist */
export function trim(c: HTMLCanvasElement): { x: number; y: number; c: HTMLCanvasElement } {
  const d = c.getContext("2d")!.getImageData(0, 0, W, H).data;
  let a = W, b = H, e = 0, f = 0;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (d[(y * W + x) * 4 + 3] > 2) { a = Math.min(a, x); b = Math.min(b, y); e = Math.max(e, x + 1); f = Math.max(f, y + 1); }
  const [o, g] = canvas(e - a, f - b);
  g.drawImage(c, -a, -b);
  return { x: a, y: b, c: o };
}
