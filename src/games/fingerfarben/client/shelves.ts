// client/shelves.ts — Die großen Bildknöpfe im Bilderbuch, gemalt wie die Bilder selbst. Zum Aussuchen muss niemand lesen.
import { H, W, WATER } from "../shared";
import { shelves, type Shelf } from "../order";
import { swatch } from "./brush";
import { PICTURES } from "./pictures";
import { draw } from "./play/cut";
import { PAPER } from "./textures";
import { say } from "./words";

type Look = { name: string; shapes: () => [string, number][]; ink?: () => string[]; black?: () => string[]; /** Dicke Pinselstriche statt Flächen */ bold?: () => string[]; /** Ausschnitt: x, y, Breite (4:3) */ view: [number, number, number] };
/** Nur die Figur, ohne Himmel und Boden */
const from = (id: "bagger" | "auto" | "katze" | "blume", parts: Record<number, number>) => () => Object.entries(parts).map(([i, c]): [string, number] => [PICTURES[id].areas[+i], c]);
const arm = (a: number, x = 800, y = 600): string => { // ein Strahl der Schneeflocke
  const p = (r: number, s: number) => { const c = Math.cos(a), n = Math.sin(a); return `${(x + c * r - n * s).toFixed(0)} ${(y + n * r + c * s).toFixed(0)}`; };
  return `M${p(0, 0)}L${p(440, 0)}M${p(230, 0)}L${p(330, 110)}M${p(230, 0)}L${p(330, -110)}`;
};
const LOOKS: Record<Shelf, Look> = {
  baustelle: { name: say("Baustelle", "Building site"), view: [170, 190, 1160], ink: () => [PICTURES.bagger.ink![0]], shapes: from("bagger", { 3: 11, 4: 2, 5: 2, 6: 2, 7: 11, 8: 1, 9: 11, 10: 1, 11: 5, 12: 1, 13: 1, 14: 1, 15: 11, 16: 0, 17: 0, 18: 0 }) },
  fahren: { name: say("Alles, was fährt und fliegt", "Things that go"), view: [170, 210, 1290], ink: () => PICTURES.auto.ink!, shapes: from("auto", { 8: 0, 9: 5, 10: 5, 11: 0, 12: 0, 13: 2, 14: 1, 15: 11, 16: 11, 17: 2, 18: 2, 19: 2 }) },
  tiere: { name: say("Tiere", "Animals"), view: [330, 50, 940], ink: () => PICTURES.katze.ink!.slice(0, 2), black: () => PICTURES.katze.black!, shapes: from("katze", { 2: 1, 4: 1, 5: 1, 6: 8, 7: 8, 8: 1, 9: 9, 10: -1, 11: -1, 12: 8 }) },
  bunt: { name: say("Haus, Blumen und mehr", "House, flowers and more"), view: [230, 20, 1140], ink: () => [PICTURES.blume.ink![2]], black: () => PICTURES.blume.black!.slice(0, 2), shapes: from("blume", { 1: 4, 2: 4, 3: 4, 4: 8, 5: 8, 6: 8, 7: 8, 8: 8, 9: 8, 10: 8, 11: 8, 12: 2 }) },
  winter: { name: say("Winter und Weihnachten", "Winter and Christmas"), view: [120, 90, 1360], bold: () => [0, 1, 2, 3, 4, 5].map((i) => arm(i * Math.PI / 3 - Math.PI / 2)), shapes: () => [] },
  halloween: { name: "Halloween", view: [250, 130, 1100], shapes: () => [["M770 330C760 250 790 200 850 180L890 230C850 250 845 290 850 335Z", 4], ["M800 340C520 250 340 420 360 660C380 880 600 960 800 900C1000 960 1220 880 1240 660C1260 420 1080 250 800 340Z", 1], ["M560 560L640 460L710 570Z", 2], ["M890 570L960 460L1040 560Z", 2], ["M560 690C700 760 900 760 1040 690C1000 850 600 850 560 690Z", 2]] },
};
const done = new Map<Shelf, HTMLButtonElement>();
/** Eine Farbe zu malen kostet Zeit, darum jede nur einmal */
const inks = new Map<number, HTMLCanvasElement>();
const inked = (c: number): HTMLCanvasElement => { let q = inks.get(c); if (!q) inks.set(c, q = swatch(WATER, c, PAPER)); return q; };
function paint(c: HTMLCanvasElement, { shapes, ink, black, bold, view: [x, y, w] }: Look): void {
  const g = c.getContext("2d")!, lines = document.createElement("canvas"), l = lines.getContext("2d")!, k = 320 / w, all = shapes();
  c.width = lines.width = 320; c.height = lines.height = 240;
  for (const q of [g, l]) q.setTransform(k, 0, 0, k, -x * k, -y * k);
  for (const [d, color] of all) { g.save(); g.clip(new Path2D(d)); if (color < 0) { g.fillStyle = "#fffdf7"; g.fillRect(0, 0, W, H); } else g.drawImage(inked(color), x, y, w, w); g.restore(); }
  // Erst der dunkle Rand, dann die Farbe
  for (const [color, wide] of [["#45444d", 92], ["#9cc3dd", 58]] as const) for (const d of bold?.() ?? []) { g.lineCap = g.lineJoin = "round"; g.strokeStyle = color; g.lineWidth = wide; g.stroke(new Path2D(d)); }
  draw(l, { areas: all.map(([d]) => d), pen: 2.2, ink: ink?.(), black: black?.() });
  g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(lines, 0, 0);
}
/** Die Reihe der Knöpfe. Noch einmal auf denselben getippt, sind wieder alle Bilder da. */
export function shelfRow(now: Shelf | null, list = shelves()): HTMLElement {
  const row = document.createElement("div"), todo: [HTMLCanvasElement, Look][] = [];
  row.className = "shelves"; row.setAttribute("role", "group"); row.setAttribute("aria-label", say("Bilder aussuchen", "Filter pictures"));
  for (const id of list) {
    let b = done.get(id);
    if (!b) {
      const c = document.createElement("canvas");
      done.set(id, b = document.createElement("button"));
      b.dataset.shelf = id; b.setAttribute("aria-label", LOOKS[id].name); b.append(c); todo.push([c, LOOKS[id]]);
    }
    b.setAttribute("aria-pressed", String(id === now));
    row.append(b);
  }
  // Ein Knopf je Bild: Das Bilderbuch geht trotzdem sofort auf
  const next = () => { const q = todo.shift(); if (q) { paint(...q); requestAnimationFrame(next); } };
  requestAnimationFrame(next);
  return row;
}
