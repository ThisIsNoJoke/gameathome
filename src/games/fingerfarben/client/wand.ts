// client/wand.ts — Die zwei großen Knöpfe, gezeichnet wie die Bilder selbst: der Zauberstab mit dem großen Stern und der Stapel Blätter für ein neues Bild
import { H, W, WATER, type SheetId } from "../shared";
import { paperTile, swatch } from "./brush";
import { draw } from "./play/cut";
import { outline } from "./paper";
import { PAPER } from "./textures";

const SIZE = 360;
/** Stern mit runden Ecken */
function star(x: number, y: number, r: number, inner: number): string {
  const p = Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * inner : r; return [x + Math.cos(a) * q, y + Math.sin(a) * q]; }), n = (v: number) => v.toFixed(1), to = (a: number[], b: number[], t: number) => `${n(a[0] + (b[0] - a[0]) * t)} ${n(a[1] + (b[1] - a[1]) * t)}`;
  // An den Spitzen kurz vorher abbiegen
  return p.map((c, i) => { const a = p[(i + 9) % 10], b = p[(i + 1) % 10], t = i % 2 ? 0.12 : 0.2; return `${i ? "L" : "M"}${to(c, a, t)}C${to(c, a, t * 0.4)} ${to(c, b, t * 0.4)} ${to(c, b, t)}`; }).join("") + "Z";
}
/** color -1: unbemaltes Papier */
function layer(shapes: [string, number][], w = SIZE, h = SIZE): HTMLCanvasElement {
  const c = document.createElement("canvas"), g = c.getContext("2d")!, lines = document.createElement("canvas"), l = lines.getContext("2d")!;
  c.width = lines.width = w; c.height = lines.height = h;
  for (const [d, color] of shapes) { g.save(); g.clip(new Path2D(d)); g.drawImage(color < 0 ? paperTile(PAPER) : swatch(WATER, color, PAPER), 0, 0, w, w); g.restore(); }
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

/** Zwei Blätter, das vordere mit Sonne und Hügel, daneben ein Plus: Hier gibt es neue Bilder */
export function dressSheets(b: HTMLElement): void {
  const art = document.createElement("span"), wall = swatch(WATER, 5, PAPER);
  const back = layer([["M118 62L302 40C308 40 312 44 313 50L332 226C332 232 329 236 323 237L139 257C133 257 129 254 128 248L109 73C109 67 112 63 118 62Z", -1]]);
  const front = layer([["M50 94L262 84C269 84 273 88 273 94L281 288C281 295 277 299 271 299L59 309C52 309 48 305 48 298L40 105C40 98 44 94 50 94Z", -1], ["M58 232C88 186 128 180 160 218C188 190 226 184 262 214L265 284L62 293Z", 3], ["M112 118C130 117 143 129 144 146C145 164 132 177 114 178C96 179 83 166 82 149C81 132 94 119 112 118Z", 1]]);
  const plus = layer([["M262 204L294 202C298 202 300 204 300 208L302 238L332 237C336 237 338 239 338 243L340 273C340 277 338 279 334 279L304 281L305 311C305 315 303 317 299 317L268 319C264 319 262 317 262 313L260 283L230 284C226 284 224 282 224 278L222 248C222 244 224 242 228 242L258 240L257 210C257 206 259 204 262 204Z", 2]]);
  art.className = "stack"; wall.className = "sky"; back.className = "back-sheet"; plus.className = "plus";
  art.append(wall, back, front, plus);
  b.prepend(art);
}

/** Ein zugeklapptes Bilderbuch, aus dem oben ein paar Bilder herausschauen. Dahinter liegen die verschlossenen. */
let cover: HTMLCanvasElement | null = null;
const PEEK: SheetId[] = ["feuerwehr", "eis", "krake", "polizei", "schneemann", "fisch", "rennwagen", "eule"];
const peeks = new Map<SheetId, HTMLCanvasElement>();
export function book(closed: SheetId[], label: string): HTMLElement {
  const b = document.createElement("button"), name = document.createElement("b");
  b.dataset.book = ""; b.className = "book";
  for (const id of [...PEEK.filter((s) => closed.includes(s)), ...closed.filter((s) => !PEEK.includes(s))].slice(0, 4)) {
    let c = peeks.get(id);
    if (!c) { c = document.createElement("canvas"); const g = c.getContext("2d")!; c.width = W / 5; c.height = H / 5; g.scale(0.2, 0.2); outline(g, id); c.className = "peek"; peeks.set(id, c); }
    b.append(c);
  }
  cover ??= layer([
    ["M26 12C240 4 480 6 694 12C706 12 712 18 712 30L708 246C708 258 702 264 690 264C470 270 250 270 30 264C18 264 12 258 12 246L8 30C8 18 14 12 26 12Z", 5],
    ["M9 60L72 9L26 12C14 12 8 18 8 30ZM711 60L648 9L694 12C706 12 712 18 712 30Z", 2],
    ["M578 96C578 58 634 58 634 96L634 122L618 122L618 98C618 82 594 82 594 98L594 122L578 122Z", 2],
    ["M566 118C592 114 620 114 646 118C652 119 655 122 655 128L653 184C653 190 650 193 644 194C618 197 594 197 568 194C562 193 559 190 559 184L557 128C557 122 560 119 566 118Z", 2],
    ["M606 138C620 138 624 154 613 160L617 178L595 178L599 160C588 154 592 138 606 138Z", 11],
  ], 720, 276);
  cover.className = "cover";
  name.textContent = label;
  b.append(cover, name);
  return b;
}
