// client/wand.ts — Der Zauberknopf: ein gemalter Stab mit einem großen Stern, gezeichnet wie die Bilder selbst
import { WATER } from "../shared";
import { swatch } from "./brush";
import { draw } from "./play/cut";
import { PAPER } from "./textures";

const SIZE = 360;
/** Stern mit runden Ecken */
function star(x: number, y: number, r: number, inner: number): string {
  const p = Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * inner : r; return [x + Math.cos(a) * q, y + Math.sin(a) * q]; }), n = (v: number) => v.toFixed(1), to = (a: number[], b: number[], t: number) => `${n(a[0] + (b[0] - a[0]) * t)} ${n(a[1] + (b[1] - a[1]) * t)}`;
  // An den Spitzen kurz vorher abbiegen
  return p.map((c, i) => { const a = p[(i + 9) % 10], b = p[(i + 1) % 10], t = i % 2 ? 0.12 : 0.2; return `${i ? "L" : "M"}${to(c, a, t)}C${to(c, a, t * 0.4)} ${to(c, b, t * 0.4)} ${to(c, b, t)}`; }).join("") + "Z";
}
function layer(shapes: [string, number][]): HTMLCanvasElement {
  const c = document.createElement("canvas"), g = c.getContext("2d")!, lines = document.createElement("canvas"), l = lines.getContext("2d")!;
  c.width = c.height = lines.width = lines.height = SIZE;
  for (const [d, color] of shapes) { g.save(); g.clip(new Path2D(d)); g.drawImage(swatch(WATER, color, PAPER), 0, 0, SIZE, SIZE); g.restore(); }
  draw(l, { areas: shapes.map(([d]) => d) });
  g.drawImage(lines, 0, 0);
  return c;
}
const SPARK = `<svg class="spark" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1C13 8.500 15.500 11 23 12C15.500 13 13 15.500 12 23C11 15.500 8.500 13 1 12C8.500 11 11 8.500 12 1Z"/></svg>`;
export function dressWand(b: HTMLElement): void {
  const art = document.createElement("span"), sky = swatch(WATER, 7, PAPER), rod = layer([["M60 300L176 184L208 216L92 332C72 346 46 320 60 300Z", 0], ["M104 256L136 288L116 308L84 276Z", 10]]), tip = layer([[star(214, 146, 128, 0.52), 2]]);
  art.className = "wand";
  sky.className = "sky"; tip.className = "tip";
  const stick = document.createElement("span");
  stick.className = "stick"; stick.append(rod, tip);
  art.append(sky, stick);
  art.insertAdjacentHTML("beforeend", SPARK.repeat(4));
  b.prepend(art);
}
