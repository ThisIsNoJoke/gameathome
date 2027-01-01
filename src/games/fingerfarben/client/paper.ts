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
type Rect = { x0: number; y0: number; x1: number; y1: number };
/** Wie weit ein Strich schon gemalt ist: Zahlen in pts und zurückgelegter Weg (für den Regenbogen) */
type At = { n: number; way: number };
/** Ein Ausschnitt, der im Hintergrund neu entsteht und erst fertig aufs Blatt kommt */
type Job = { rect: Rect; drawn: Map<string, At> };
const ALL: Rect = { x0: 0, y0: 0, x1: W, y1: H };
/** So viele Zahlen eines Strichs auf einmal, dann darf wieder ein Finger dran */
const CHUNK = 64;
/** Kantenlängen der Zwischenspeicher. Der Browser kopiert sie bei jedem Stück ganz, darum so klein wie möglich. */
const TILES = [256, 512, W];
/** Erst deutlich hinter dem Fenster zum Zurücknehmen einbacken: Die Reihenfolge ist auf jedem Gerät etwas anders */
const KEEP = UNDO_WINDOW * 2;

/** Was ein Stück Strich höchstens bedeckt, auf ganze Punkte und innerhalb von clip */
function reach(s: Stroke, from: number, end: number, clip: Rect): Rect {
  const p = s.pts, r = SIZES[s.size] / 2 + 2;
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (let i = from; i < end; i += 2) { x0 = Math.min(x0, p[i]); x1 = Math.max(x1, p[i]); y0 = Math.min(y0, p[i + 1]); y1 = Math.max(y1, p[i + 1]); }
  return { x0: Math.max(clip.x0, Math.floor(x0 - r)), y0: Math.max(clip.y0, Math.floor(y0 - r)), x1: Math.min(clip.x1, Math.ceil(x1 + r)), y1: Math.min(clip.y1, Math.ceil(y1 + r)) };
}

/** Kleines Blatt zum Ausmessen von Flächen, liegt im Hauptspeicher und ist darum schnell gelesen */
const ROUGH = 8;
const probe = (() => { const c = document.createElement("canvas"); c.width = W / ROUGH; c.height = H / ROUGH; const g = c.getContext("2d", { willReadFrequently: true })!; g.scale(1 / ROUGH, 1 / ROUGH); return g; })();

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
  /** Hier entsteht, was im Hintergrund neu gemalt wird */
  private readonly back = canvas();
  private readonly tiles = new Map<number, G>();
  private masks = new Map<number, Mask>();
  private areas: Path2D[] = [];
  private strokes: Stroke[] = [];
  private drawn = new Map<string, At>();
  /** Striche anderer Tablets, die noch aufs Blatt müssen */
  private readonly due = new Set<Stroke>();
  private job: Job | null = null;
  /** Ausschnitt für den nächsten Durchgang */
  private stale: Rect | null = null;
  /** Wie weit der älteste Strich schon eingebacken ist */
  private baked: At = { n: 0, way: 0 };
  readonly layers = [this.paint.canvas, this.lines.canvas];
  sheet: SheetId = "leer";

  constructor() { this.lines.scale(FINE, FINE); this.open("leer", []); }

  open(sheet: SheetId, strokes: Stroke[]): void {
    const same = sheet === this.sheet;
    this.sheet = sheet;
    this.areas = PICTURES[sheet].areas.map((d) => new Path2D(d));
    this.masks.clear();
    this.lines.clearRect(0, 0, W, H);
    outline(this.lines, sheet);
    this.base.fillStyle = PAPER;
    this.base.fillRect(0, 0, W, H);
    this.strokes = strokes;
    this.due.clear();
    this.job = null;
    this.baked = { n: 0, way: 0 };
    this.drawn = new Map(strokes.map((s) => [s.id, { n: s.pts.length, way: 0 }]));
    this.stale = strokes.length ? ALL : null;
    // Dasselbe Blatt noch einmal (nach einem Funkloch): Das alte Bild bleibt stehen, bis das neue fertig ist
    if (!same || !strokes.length) this.paint.drawImage(this.base.canvas, 0, 0);
  }

  get(id: string): Stroke | undefined { return this.strokes.findLast((s) => s.id === id); }

  /** Neuer Strich, oder derselbe noch einmal ganz (nach einem Funkloch) */
  add(s: Stroke): void {
    const i = this.strokes.findIndex((q) => q.id === s.id);
    if (i >= 0) { this.due.delete(this.strokes[i]); this.strokes[i] = s; } else this.strokes.push(s);
    this.drawn.delete(s.id);
    this.job?.drawn.delete(s.id);
    this.due.add(s);
  }

  /** Strich ist länger geworden. Gemalt wird er in work(), nicht schon beim Empfang. */
  grow(s: Stroke): void { this.due.add(s); }

  remove(id: string): void {
    const i = this.strokes.findIndex((s) => s.id === id);
    if (i < 0) return;
    const [s] = this.strokes.splice(i, 1);
    if (!i) this.baked = { n: 0, way: 0 };
    this.due.delete(s);
    this.drawn.delete(id);
    const r = reach(s, 0, s.pts.length, ALL), q = this.stale;
    if (r.x1 <= r.x0 || r.y1 <= r.y0) return;
    this.stale = q ? { x0: Math.min(q.x0, r.x0), y0: Math.min(q.y0, r.y0), x1: Math.max(q.x1, r.x1), y1: Math.max(q.y1, r.y1) } : r;
  }

  /** Oberste Form unter dem Finger, -1 = Hintergrund */
  region(x: number, y: number): number {
    return this.areas.findLastIndex((p) => this.base.isPointInPath(p, x, y));
  }

  /** Alles, was nicht unter dem eigenen Finger passiert, in kleinen Stücken: höchstens so lange und so viele. Die Zahl zählt, weil die Grafikkarte erst später rechnet. */
  work(ms: number, pieces: number): void {
    const end = performance.now() + ms;
    for (let left = pieces; left > 0 && performance.now() < end;) {
      const seen = this.step();
      if (seen === null) return;
      left -= seen ? 1 : 0.1;
    }
  }

  /** Ein Stück. false: lag außerhalb und hat fast nichts gekostet, null: nichts mehr zu tun */
  private step(): boolean | null {
    for (const s of this.due) {
      const at = this.drawn.get(s.id) ?? { n: 0, way: 0 };
      if (at.n >= s.pts.length) { this.due.delete(s); continue; }
      this.drawn.set(s.id, at);
      return this.render(this.paint, s, at);
    }
    const { job } = this;
    if (job) {
      for (const s of this.strokes) {
        let at = job.drawn.get(s.id);
        if (!at) job.drawn.set(s.id, (at = { n: 0, way: 0 }));
        if (at.n < s.pts.length) return this.render(this.back, s, at, job.rect);
      }
      // Auch das inzwischen Gemalte ist drin: in einem Zug austauschen
      const { x0, y0, x1, y1 } = job.rect;
      this.paint.drawImage(this.back.canvas, x0, y0, x1 - x0, y1 - y0, x0, y0, x1 - x0, y1 - y0);
      for (const s of this.strokes) this.drawn.set(s.id, job.drawn.get(s.id)!);
      this.job = null;
      return true;
    }
    const old = this.strokes[0];
    if (this.strokes.length > KEEP && old.done) {
      const seen = this.render(this.base, old, this.baked);
      if (this.baked.n >= old.pts.length) { this.strokes.shift(); this.drawn.delete(old.id); this.baked = { n: 0, way: 0 }; }
      return seen;
    }
    if (!this.stale) return null;
    const rect = this.stale, { x0, y0, x1, y1 } = rect;
    this.stale = null;
    this.job = { rect, drawn: new Map() };
    this.back.drawImage(this.base.canvas, x0, y0, x1 - x0, y1 - y0, x0, y0, x1 - x0, y1 - y0);
    return true;
  }

  /** Strich unter dem eigenen Finger: das neue Stück sofort */
  draw(s: Stroke): void {
    const at = this.drawn.get(s.id) ?? { n: 0, way: 0 };
    this.drawn.set(s.id, at);
    while (at.n < s.pts.length) this.render(this.paint, s, at);
  }

  /** Nächstes Stück eines Strichs malen und at weiterrücken. false: nichts davon liegt im Ausschnitt */
  private render(to: G, s: Stroke, at: At, clip = ALL): boolean {
    const p = s.pts, from = at.n, end = Math.min(p.length, from + CHUNK), r = SIZES[s.size] / 2;
    const { x0, y0, x1, y1 } = reach(s, Math.max(0, from - 4), end, clip), w = x1 - x0, h = y1 - y0, visible = w > 0 && h > 0;
    at.n = end;
    if (!visible) {
      for (let i = Math.max(2, from); i < end; i += 2) at.way += Math.hypot(p[i] - p[i - 2], p[i + 1] - p[i - 1]);
      return false;
    }
    const masked = this.areas.length > 0 && s.region !== FREE, g = masked ? this.tile(Math.max(w, h)) : to;
    g.save();
    g.beginPath();
    if (masked) { g.clearRect(0, 0, w, h); g.rect(0, 0, w, h); g.clip(); g.translate(-x0, -y0); }
    else if (clip !== ALL) { g.rect(x0, y0, w, h); g.clip(); }
    g.lineJoin = g.lineCap = "round"; g.lineWidth = r * 2;
    const rainbow = s.color === RAINBOW && s.tex !== ERASER;
    const ink = () => { g.strokeStyle = fillFor(g, s.tex, s.color, Math.floor(at.way / 45) % RAINBOW_STEPS); };
    ink();
    g.beginPath();
    if (from === 0) { g.moveTo(p[0], p[1]); g.lineTo(p[0], p[1]); if (rainbow) { g.stroke(); g.beginPath(); } }
    // Runde Bögen durch die Mitten zwischen den Punkten, dazu bis zur Fingerspitze
    for (let i = Math.max(2, from); i < end; i += 2) {
      const ax = p[i - 2], ay = p[i - 1], bx = p[i], by = p[i + 1];
      const mx = i > 2 ? (p[i - 4] + ax) / 2 : ax, my = i > 2 ? (p[i - 3] + ay) / 2 : ay;
      g.moveTo(mx, my);
      g.quadraticCurveTo(ax, ay, (ax + bx) / 2, (ay + by) / 2);
      g.lineTo(bx, by);
      at.way += Math.hypot(bx - ax, by - ay);
      if (rainbow) { g.stroke(); g.beginPath(); ink(); }
    }
    if (!rainbow) g.stroke();
    if (masked) {
      const m = this.mask(s.region);
      g.globalCompositeOperation = "destination-in";
      g.drawImage(m.g.canvas, m.x, m.y);
      to.drawImage(g.canvas, 0, 0, w, h, x0, y0, w, h);
    }
    g.restore();
    return true;
  }

  private tile(need: number): G {
    const size = TILES.find((t) => t >= need)!;
    let g = this.tiles.get(size);
    if (!g) this.tiles.set(size, (g = canvas(size, Math.min(size, H))));
    return g;
  }

  /** Sichtbarer Teil einer Fläche: ihre Form ohne alles, was davor liegt */
  private mask(region: number): Mask {
    let m = this.masks.get(region);
    if (m) return m;
    const own = this.areas[region];
    const form = (g: G) => {
      if (own) g.fill(own); else g.fillRect(0, 0, W, H);
      g.globalCompositeOperation = "destination-out";
      for (const p of this.areas.slice(own ? region + 1 : 0)) g.fill(p);
    };
    let { x0, y0, x1, y1 } = ALL;
    if (own) {
      // Auf das Nötige zuschneiden, sonst kosten viele Flächen zu viel Speicher. Gemessen wird verkleinert: Das ganze Blatt auszulesen hält den Finger an.
      probe.save();
      probe.clearRect(0, 0, W, H);
      form(probe);
      probe.restore();
      const px = probe.getImageData(0, 0, W / ROUGH, H / ROUGH).data;
      x0 = W; y0 = H; x1 = y1 = 0;
      for (let i = 3, k = 0; i < px.length; i += 4, k++) if (px[i]) { const x = k % (W / ROUGH), y = (k - x) / (W / ROUGH); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = y; }
      // Eine Zelle Rand
      x0 = Math.max(0, (x0 - 1) * ROUGH); y0 = Math.max(0, (y0 - 1) * ROUGH); x1 = Math.min(W, (x1 + 2) * ROUGH); y1 = Math.min(H, (y1 + 2) * ROUGH);
    }
    const g = canvas(Math.max(1, x1 - x0), Math.max(1, y1 - y0));
    g.translate(-x0, -y0);
    form(g);
    this.masks.set(region, (m = { g, x: x0, y: y0 }));
    return m;
  }

  /** Fertiges Bild, auch verkleinert. Was noch aussteht, wird vorher zu Ende gemalt. */
  picture(w = W, h = H): HTMLCanvasElement {
    this.work(Infinity, Infinity);
    const g = canvas(w, h);
    g.imageSmoothingQuality = "high";
    for (const l of this.layers) g.drawImage(l, 0, 0, w, h);
    return g.canvas;
  }
}
