// client/paper.ts — Das Blatt: malt Striche, hält sie in den Linien und kann sie zurücknehmen
import { ERASER, FREE, H, RAINBOW, SIZES, UNDO_WINDOW, W, type SheetId, type Stroke } from "../shared";
import { app } from "./native";
import { PICTURES } from "./pictures";
import { fillFor, PAPER, RAINBOW_STEPS } from "./textures";

type G = CanvasRenderingContext2D;
function canvas(w = W, h = H): G {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  return c.getContext("2d")!;
}
type Mask = { g: G; x: number; y: number };
/** Erst deutlich hinter dem Fenster zum Zurücknehmen einbacken: Die Reihenfolge ist auf jedem Gerät etwas anders */
const KEEP = UNDO_WINDOW * 2;

/** Umrisse eines Bilds; vordere Formen verdecken die Linien der hinteren */
export function outline(g: G, sheet: SheetId): void {
  const p = PICTURES[sheet];
  g.lineJoin = g.lineCap = "round"; g.lineWidth = 10; g.strokeStyle = g.fillStyle = "#26222b";
  for (const d of p.areas) {
    const path = new Path2D(d);
    g.globalCompositeOperation = "destination-out"; g.fill(path);
    g.globalCompositeOperation = "source-over"; g.stroke(path);
  }
  for (const d of p.ink ?? []) g.stroke(new Path2D(d));
  for (const d of p.black ?? []) g.fill(new Path2D(d));
}

/** Linien in der App doppelt so fein: Ein iPad zeigt mehr Bildpunkte, als das gedachte Blatt hat */
const FINE = app ? 2 : 1;
export class Paper {
  private readonly paint = canvas();
  private readonly lines = canvas(W * FINE, H * FINE);
  private readonly base = canvas();
  private readonly scratch = canvas();
  private masks = new Map<number, Mask>();
  private areas: Path2D[] = [];
  private strokes: Stroke[] = [];
  /** Wie weit ein Strich schon gemalt ist: Punkte und zurückgelegter Weg (für den Regenbogen) */
  private drawn = new Map<string, { n: number; way: number }>();
  readonly layers = [this.paint.canvas, this.lines.canvas];
  sheet: SheetId = "leer";

  constructor() { this.lines.scale(FINE, FINE); this.open("leer", []); }

  open(sheet: SheetId, strokes: Stroke[]): void {
    this.sheet = sheet;
    this.areas = PICTURES[sheet].areas.map((d) => new Path2D(d));
    this.masks.clear();
    this.lines.clearRect(0, 0, W, H);
    outline(this.lines, sheet);
    this.base.fillStyle = PAPER;
    this.base.fillRect(0, 0, W, H);
    this.strokes = strokes;
    this.redraw();
  }

  get(id: string): Stroke | undefined { return this.strokes.findLast((s) => s.id === id); }

  /** Neuer Strich, oder derselbe noch einmal ganz (nach einem Funkloch) */
  add(s: Stroke): void {
    const i = this.strokes.findIndex((q) => q.id === s.id);
    if (i >= 0) this.strokes[i] = s; else this.strokes.push(s);
    this.drawn.delete(s.id);
    this.draw(s);
    this.bake();
  }

  remove(id: string): void {
    const i = this.strokes.findIndex((s) => s.id === id);
    if (i < 0) return;
    this.strokes.splice(i, 1);
    this.redraw();
  }

  /** Oberste Form unter dem Finger, -1 = Hintergrund */
  region(x: number, y: number): number {
    return this.areas.findLastIndex((p) => this.base.isPointInPath(p, x, y));
  }

  private redraw(): void {
    this.paint.drawImage(this.base.canvas, 0, 0);
    this.drawn.clear();
    for (const s of this.strokes) this.draw(s);
    this.bake();
  }

  private bake(): void {
    while (this.strokes.length > KEEP && this.strokes[0].done) {
      const s = this.strokes.shift()!;
      this.render(this.base, s, 0, 0);
      this.drawn.delete(s.id);
    }
  }

  /** Nur das neue Stück des Strichs malen */
  draw(s: Stroke): void {
    const at = this.drawn.get(s.id) ?? { n: 0, way: 0 };
    if (at.n >= s.pts.length) return;
    const way = this.render(this.paint, s, at.n, at.way);
    this.drawn.set(s.id, { n: s.pts.length, way });
  }

  private render(to: G, s: Stroke, from: number, way: number): number {
    const p = s.pts, r = SIZES[s.size] / 2, start = Math.max(0, from - 4);
    let x0 = W, y0 = H, x1 = 0, y1 = 0;
    for (let i = start; i < p.length; i += 2) { x0 = Math.min(x0, p[i]); x1 = Math.max(x1, p[i]); y0 = Math.min(y0, p[i + 1]); y1 = Math.max(y1, p[i + 1]); }
    x0 = Math.max(0, Math.floor(x0 - r - 2)); y0 = Math.max(0, Math.floor(y0 - r - 2));
    const w = Math.min(W, Math.ceil(x1 + r + 2)) - x0, h = Math.min(H, Math.ceil(y1 + r + 2)) - y0;
    const g = this.areas.length && s.region !== FREE ? this.scratch : to, visible = w > 0 && h > 0;
    g.save();
    if (g !== to) { g.beginPath(); g.rect(x0, y0, Math.max(0, w), Math.max(0, h)); g.clip(); g.clearRect(x0, y0, w, h); }
    g.lineJoin = g.lineCap = "round"; g.lineWidth = r * 2;
    const rainbow = s.color === RAINBOW && s.tex !== ERASER;
    const ink = () => { g.strokeStyle = fillFor(g, s.tex, s.color, Math.floor(way / 45) % RAINBOW_STEPS); };
    ink();
    g.beginPath();
    if (from === 0) { g.moveTo(p[0], p[1]); g.lineTo(p[0], p[1]); if (rainbow) { g.stroke(); g.beginPath(); } }
    // Runde Bögen durch die Mitten zwischen den Punkten, dazu bis zur Fingerspitze
    for (let i = Math.max(2, from); i < p.length; i += 2) {
      const ax = p[i - 2], ay = p[i - 1], bx = p[i], by = p[i + 1];
      const mx = i > 2 ? (p[i - 4] + ax) / 2 : ax, my = i > 2 ? (p[i - 3] + ay) / 2 : ay;
      g.moveTo(mx, my);
      g.quadraticCurveTo(ax, ay, (ax + bx) / 2, (ay + by) / 2);
      g.lineTo(bx, by);
      way += Math.hypot(bx - ax, by - ay);
      if (rainbow) { g.stroke(); g.beginPath(); ink(); }
    }
    if (!rainbow) g.stroke();
    if (g !== to && visible) {
      const m = this.mask(s.region);
      g.globalCompositeOperation = "destination-in";
      g.drawImage(m.g.canvas, m.x, m.y);
      to.drawImage(g.canvas, x0, y0, w, h, x0, y0, w, h);
    }
    g.restore();
    return way;
  }

  /** Sichtbarer Teil einer Fläche: ihre Form ohne alles, was davor liegt */
  private mask(region: number): Mask {
    let m = this.masks.get(region);
    if (m) return m;
    const g = canvas(), own = this.areas[region];
    if (own) g.fill(own); else g.fillRect(0, 0, W, H);
    g.globalCompositeOperation = "destination-out";
    for (const p of this.areas.slice(own ? region + 1 : 0)) g.fill(p);
    this.masks.set(region, (m = { g, x: 0, y: 0 }));
    if (own) {
      // Auf das Nötige zuschneiden, sonst kosten viele Flächen zu viel Speicher
      const px = g.getImageData(0, 0, W, H).data;
      let x0 = W, y0 = H, x1 = -1, y1 = -1;
      for (let i = 3, k = 0; i < px.length; i += 4, k++) if (px[i]) { const x = k % W, y = (k - x) / W; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; y1 = y; }
      const w = Math.max(1, x1 - x0 + 1), h = Math.max(1, y1 - y0 + 1), cut = canvas(w, h);
      cut.drawImage(g.canvas, -x0, -y0);
      g.canvas.width = g.canvas.height = 0;
      this.masks.set(region, (m = { g: cut, x: x0, y: y0 }));
    }
    return m;
  }

  picture(): HTMLCanvasElement {
    const g = canvas();
    for (const l of this.layers) g.drawImage(l, 0, 0, W, H);
    return g.canvas;
  }
}
