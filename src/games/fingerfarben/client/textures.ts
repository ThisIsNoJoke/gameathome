// client/textures.ts — Farbmuster, im Browser erzeugt. Fester Zufall: auf jedem Tablet dieselben Körner.
import { COLORS, ERASER, RAINBOW } from "../shared";
import { paperTile } from "./brush";

export const PAPER = "#fffdf7";
const T = 192;
export const RAINBOW_STEPS = 30;

type Rgb = [number, number, number];
const rgb = (hex: string): Rgb => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as Rgb;
const mix = (a: Rgb, b: number, t: number) => `rgb(${a.map((v) => Math.round(v + (b - v) * t)).join()})`;
function hue(step: number): Rgb {
  const f = (k: number) => { const q = (k + step * 12 / RAINBOW_STEPS) % 12; return Math.round(255 * (0.56 - 0.28 * Math.max(-1, Math.min(q - 3, 9 - q, 1)))); };
  return [f(0), f(8), f(4)];
}

/** Am Rand der Kachel überstehende Teile auf der Gegenseite noch einmal zeichnen */
function wrap(g: CanvasRenderingContext2D, x: number, y: number, draw: () => void): void {
  for (const dx of [-T, 0, T]) for (const dy of [-T, 0, T]) { g.save(); g.translate(x + dx, y + dy); draw(); g.restore(); }
}

function tile(tex: number, base: Rgb): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = c.height = T;
  const g = c.getContext("2d")!, hi = mix(base, 255, 0.5), lo = mix(base, 0, 0.24), main = mix(base, 0, 0);
  let seed = 20 + tex;
  const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  g.fillStyle = main;
  if (tex !== 1) g.fillRect(0, 0, T, T);
  g.lineCap = "round";
  const grid = (n: number, draw: (i: number) => void) => { const q = T / n; for (let i = 0; i < n * n; i++) { const row = Math.floor(i / n); wrap(g, (i % n + (row % 2 ? 0.75 : 0.25)) * q, (row + 0.5) * q, () => draw(i)); } };
  switch (tex) {
    case 1: // Wachs: Papier blitzt durch
      for (let y = 0; y < T; y += 3) for (let x = 0; x < T; x += 3) if (rnd() < 0.78) { g.fillStyle = rnd() < 0.25 ? lo : main; g.fillRect(x, y, 3, 3); }
      break;
    case 2:
      for (let i = 0; i < 620; i++) { g.fillStyle = ["#fff", hi, lo][Math.floor(rnd() * 3)]; const x = rnd() * T, y = rnd() * T, s = 2 + rnd() * 4, a = rnd() * 3; wrap(g, x, y, () => { g.rotate(a); g.fillRect(-s / 2, -s / 2, s, s); }); }
      break;
    case 3: g.fillStyle = hi; grid(4, () => { g.beginPath(); g.arc(0, 0, 13, 0, 7); g.fill(); }); break;
    case 4:
      g.strokeStyle = hi; g.lineWidth = 17; g.lineCap = "butt";
      for (let k = -T; k <= T * 2; k += T / 4) { g.beginPath(); g.moveTo(k - 20, -20); g.lineTo(k + T + 20, T + 20); g.stroke(); }
      break;
    case 5: g.fillStyle = hi; grid(4, () => { g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 8 : 18; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.fill(); }); break;
    case 6: g.fillStyle = hi; grid(4, () => { g.beginPath(); g.moveTo(0, 15); g.bezierCurveTo(-27, -3, -14, -20, 0, -7); g.bezierCurveTo(14, -20, 27, -3, 0, 15); g.fill(); }); break;
    case 7: { const q = T / 6; for (let i = 0; i < 36; i++) if ((i + Math.floor(i / 6)) % 2) { g.fillStyle = hi; g.fillRect(i % 6 * q, Math.floor(i / 6) * q, q, q); } break; }
    case 8:
      g.strokeStyle = hi; g.lineWidth = 11;
      for (let y = 0; y <= T; y += T / 4) { g.beginPath(); for (let x = -12; x <= T + 12; x += 4) g.lineTo(x, y + Math.sin(x / T * Math.PI * 4) * 11); g.stroke(); }
      break;
    case 9:
      g.lineWidth = 3;
      for (let i = 0; i < 520; i++) { g.strokeStyle = [hi, lo, main][i % 3]; const x = rnd() * T, y = rnd() * T, a = rnd() * 12 - 6; wrap(g, x, y, () => { g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(a / 3, 12, a, 22); g.stroke(); }); }
      break;
    case 10: {
      const h = T / 6, w = T / 3;
      g.fillStyle = hi;
      for (let r = 0; r < 6; r++) { g.fillRect(0, r * h, T, 5); for (let k = 0; k < 3; k++) g.fillRect(k * w + (r % 2 ? w / 2 : 0), r * h, 5, h); }
      break;
    }
    case 11: {
      const w = T / 4;
      g.lineWidth = 5; g.strokeStyle = hi;
      for (let r = 9; r >= -1; r--) for (let k = -1; k <= 4; k++) { g.beginPath(); g.arc((k + (r & 1 ? 1 : 0.5)) * w, r * w / 2, w / 2, 0, Math.PI); g.fillStyle = r & 1 ? main : lo; g.fill(); g.stroke(); }
      break;
    }
  }
  return c;
}

const cache = new Map<string, HTMLCanvasElement>();
/** step: Stelle im Regenbogen, sonst egal */
export function tileFor(tex: number, color: number, step = 0): HTMLCanvasElement {
  const key = `${tex}/${color}/${color === RAINBOW ? step : 0}`;
  let t = cache.get(key);
  if (!t) cache.set(key, (t = tile(tex, color === RAINBOW ? hue(step) : rgb(COLORS[color]))));
  return t;
}
const patterns = new Map<string, CanvasPattern>();
/** Unbemaltes Papier, auch für den Radierer */
export function paperFill(g: CanvasRenderingContext2D): CanvasPattern {
  let p = patterns.get("papier");
  if (!p) patterns.set("papier", (p = g.createPattern(paperTile(PAPER), "repeat")!));
  return p;
}
export function fillFor(g: CanvasRenderingContext2D, tex: number, color: number, step = 0): string | CanvasPattern {
  if (tex === ERASER) return paperFill(g);
  const key = `${tex}/${color}/${color === RAINBOW ? step : 0}`;
  let p = patterns.get(key);
  if (!p) patterns.set(key, (p = g.createPattern(tileFor(tex, color, step), "repeat")!));
  return p;
}
