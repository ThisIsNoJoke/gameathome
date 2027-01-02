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

// ---------- Die Hand, aus der ein Dinosaurier wird ----------
// Gemalt ist die offene Hand, Finger nach oben. Der Dinosaurier ist dieselbe Hand auf dem Kopf: Finger werden Beine, der Daumen schwenkt herum und wird Hals und Kopf.
export type Look = { palm: number; thumb: number; fingers: [number, number, number, number]; spikes: [number, number] };
export const LOOK: Look = { palm: 4, thumb: 4, fingers: [0, 2, 8, 1], spikes: [0, 1] };
/** pivot: Gelenk. turn (Grad), long, wide: wie das Teil als Dinosaurier steht. late: wächst erst beim Verwandeln. on: hängt an diesem Teil. */
export type Joint = { name: string; pivot: [number, number]; turn: number; long: number; wide: number; late?: boolean; on?: string };
export const HEAD: [number, number] = [1204, 606];
/** So weit ist der Kopf am Ende gedreht: ganze Hand und Daumen zusammen */
const THUMB = 98, FLIP = 180;
/** Die ganze Hand dreht sich um ihre Mitte, wird etwas kleiner und rückt zurecht (Anteil ihrer Größe) */
export const ROOT = { turn: FLIP, size: 0.84, right: 0.06, down: 0.1 };
export const RIG: Joint[] = [
  { name: "tail", pivot: [590, 800], turn: 0, long: 1, wide: 1, late: true },
  ...[0, 1, 2, 3, 4].map((i) => ({ name: `spike${i}`, pivot: SPIKES()[i].slice(0, 2) as [number, number], turn: 0, long: 1, wide: 1, late: true })),
  { name: "finger3", pivot: [590, 690], turn: 13, long: 0.86, wide: 1 },
  { name: "finger1", pivot: [806, 640], turn: 0, long: 0.66, wide: 1 },
  { name: "finger2", pivot: [692, 650], turn: 1, long: 0.72, wide: 1 },
  { name: "finger0", pivot: [918, 680], turn: -2, long: 0.76, wide: 1 },
  { name: "palm", pivot: [760, 790], turn: 0, long: 0.88, wide: 1.12 },
  { name: "thumb", pivot: [905, 850], turn: THUMB, long: 1, wide: 1 },
  { name: "face", pivot: HEAD, turn: 0, long: 1, wide: 1, late: true, on: "thumb" },
];
/** Zacken auf dem Rücken: Fuß, Richtung, Länge */
function SPIKES(): [number, number, number, number][] { return [[925, 930, 62, 130], [850, 975, 76, 158], [760, 990, 90, 172], [668, 975, 104, 158], [592, 930, 118, 130]]; }
const FINGERS: [number, number[]][] = [[142, [915, 700, 956, 480, 996, 292]], [150, [806, 680, 818, 400, 828, 186]], [146, [692, 690, 672, 430, 650, 236]], [124, [596, 720, 540, 560, 480, 398]]];
export function hand(look: Look): Record<string, HTMLCanvasElement> {
  const out: Record<string, HTMLCanvasElement> = {};
  FINGERS.forEach(([wide, pts], i) => { out[`finger${i}`] = print([{ color: look.fingers[i], wide, pts }], `finger-${i}`); });
  out.palm = print([
    { color: look.palm, wide: 190, pts: [612, 720, 760, 670, 900, 715] },
    { color: look.palm, wide: 200, pts: [920, 860, 860, 930, 740, 945, 618, 875] },
    { color: look.palm, wide: 250, pts: [612, 800, 760, 815, 915, 805] },
  ], "flaeche");
  out.thumb = print([{ color: look.thumb, wide: 164, pts: [850, 870, 980, 830, 1100, 740, 1204, 606] }], "daumen");
  out.tail = print([{ color: look.palm, wide: 118, pts: [690, 790, 560, 770, 455, 710] }, { color: look.palm, wide: 70, pts: [470, 726, 400, 670, 350, 600] }], "schwanz");
  SPIKES().forEach(([x, y, deg, long], i) => {
    const a = deg * Math.PI / 180, u = Math.cos(a), v = Math.sin(a), at = (t: number, w: number): [number, number] => [x + u * long * t - v * w, y + v * long * t + u * w];
    const ink = print([{ color: look.spikes[i % 2], wide: 120, pts: [...at(-0.6, 0), ...at(1, 0)] }], `zacke-${i}`), [c, g] = canvas();
    // Runde Spitze: erst schmal ausschneiden, die Ecken macht der dicke Stift
    g.lineJoin = "round"; g.lineWidth = 18; g.beginPath(); g.moveTo(...at(-0.4, -56)); g.lineTo(...at(0.95, 0)); g.lineTo(...at(-0.4, 56)); g.closePath(); g.fill(); g.stroke();
    g.globalCompositeOperation = "source-in"; g.drawImage(ink, 0, 0);
    out[`spike${i}`] = c;
  });
  const [c, g] = canvas();
  g.translate(...HEAD); g.rotate(-(FLIP + THUMB) * Math.PI / 180);
  g.fillStyle = g.strokeStyle = "#35323b"; g.lineCap = "round"; g.lineWidth = 11;
  g.fillStyle = "#fffdf7"; g.beginPath(); g.arc(2, -22, 34, 0, 7); g.fill(); g.stroke();
  g.fillStyle = "#35323b"; g.beginPath(); g.arc(-6, -19, 17, 0, 7); g.fill();
  g.beginPath(); g.moveTo(-62, 30); g.quadraticCurveTo(-34, 58, 8, 44); g.stroke();
  out.face = c;
  return out;
}
export type Box = { x: number; y: number; w: number; h: number };
/** Die Hand in Ruhe und wo sie liegt */
export function rest(parts: Record<string, HTMLCanvasElement>): Box & { c: HTMLCanvasElement } {
  const [c, g] = canvas();
  for (const j of RIG) if (!j.late) g.drawImage(parts[j.name], 0, 0);
  const t = trim(c);
  return { ...t, w: t.c.width, h: t.c.height };
}
/** t = 0: Hand, t = 1: Dinosaurier */
export function pose(parts: Record<string, HTMLCanvasElement>, t: number, box: Box): HTMLCanvasElement {
  const [c, g] = canvas(), rad = Math.PI / 180;
  const bend = (j: Joint) => { const k = j.late ? t : 1; g.translate(...j.pivot); g.rotate(j.turn * t * rad); g.scale((1 + (j.wide - 1) * t) * k, (1 + (j.long - 1) * t) * k); g.translate(-j.pivot[0], -j.pivot[1]); };
  const x = box.x + box.w / 2, y = box.y + box.h / 2, k = 1 + (ROOT.size - 1) * t;
  g.translate(x + ROOT.right * box.w * t, y + ROOT.down * box.h * t); g.rotate(ROOT.turn * t * rad); g.scale(k, k); g.translate(-x, -y);
  for (const j of RIG) { if (j.late && !t) continue; g.save(); const on = RIG.find((q) => q.name === j.on); if (on) bend(on); bend(j); g.drawImage(parts[j.name], 0, 0); g.restore(); }
  return c;
}
export const ground = (): HTMLCanvasElement => sheet(wash(6, -20, 1220, 4, 20), "grund");
export function drop(g: CanvasRenderingContext2D, c: HTMLCanvasElement): void { g.save(); g.shadowColor = "#1e2a3a88"; g.shadowBlur = 34; g.shadowOffsetX = 20; g.shadowOffsetY = 26; g.drawImage(c, 0, 0); g.restore(); }
export function icon(size: number): HTMLCanvasElement {
  const [c, g] = canvas(), [o, q] = canvas(size, size), parts = hand(LOOK), box = rest(parts), s = box.h * 1.26;
  drop(g, pose(parts, 0, box));
  q.imageSmoothingQuality = "high";
  // Der Ausschnitt um die Hand reicht über das Blatt hinaus, darum der Grund für sich
  q.drawImage(ground(), (W - H) / 2, 0, H, H, 0, 0, size, size);
  q.drawImage(c, box.x + box.w / 2 - s / 2, box.y + box.h / 2 - s / 2, s, s, 0, 0, size, size);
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
