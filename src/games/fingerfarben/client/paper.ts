// client/paper.ts — Das Blatt: malt Striche, hält sie in den Linien und kann sie zurücknehmen
import { ERASER, FREE, H, RAINBOW, SIZES, UNDO_WINDOW, W, type SheetId, type Stroke } from "../shared";
import { Brush, hash, isPaint, type Rect, type Stencil } from "./brush";
import { Filled } from "./filled";
import { app } from "./native";
import { PICTURES } from "./pictures";
import { draw } from "./play/cut";
import { STAGED } from "./play/list";
import { fillFor, paperFill, RAINBOW_STEPS } from "./textures";

type G = CanvasRenderingContext2D;
function canvas(w = W, h = H): G {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  return c.getContext("2d")!;
}
type Mask = { g: G; x: number; y: number };
/** Alle paar Striche ein Zwischenstand: Zurücknehmen malt nur ab dort neu. Der älteste wird zum Grund, sobald er weit hinter dem Fenster zum Zurücknehmen liegt (die Reihenfolge ist auf jedem Gerät etwas anders). */
const EVERY = 12, STANDS = Math.ceil(UNDO_WINDOW * 1.6 / EVERY);

/** Umrisse eines Bilds; vordere Formen verdecken die Linien der hinteren */
export function outline(g: G, sheet: SheetId, fine = false): void {
  const p = PICTURES[sheet];
  // Auf dem Blatt, das gerade offen ist, zieht eine Hand die Linien: dieselben, die auf der Bühne zittern
  if (fine && STAGED.has(sheet)) { draw(g, p); g.globalCompositeOperation = "source-over"; return; }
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
  private base = canvas();
  private readonly scratch = canvas();
  private masks = new Map<number, Mask>();
  private stencils = new Map<number, Stencil>();
  private areas: Path2D[] = [];
  private strokes: Stroke[] = [];
  /** Wie weit ein Strich schon gemalt ist: Punkte und zurückgelegter Weg (für den Regenbogen) */
  private drawn = new Map<string, { n: number; way: number }>();
  /** Bis hierhin ist gemalt. Ein volles Bild entsteht über mehrere Bilder hinweg, statt den Browser anzuhalten. */
  private todo = 0;
  /** Zwischenstände: n Striche sind darin */
  private stands: { n: number; g: G }[] = [];
  /** Nasse Striche, an denen noch gemalt wird */
  private readonly wet = new Map<string, Brush>();
  /** Alles Trockene als Zahlen, damit nasse Farbe darüber durchscheinen kann. stale: inzwischen hat jemand direkt aufs Blatt gemalt. */
  private dry: Uint8ClampedArray | null = null;
  private stale = true;
  /** Was in dry steht, aber noch nicht auf dem Blatt */
  private due: Rect | null = null;
  readonly layers = [this.paint.canvas, this.lines.canvas];
  sheet: SheetId = "leer";
  /** Wie viel schon ausgemalt ist. Nicht beim Nachmalen im Hintergrund. */
  readonly filled: Filled | null = null;

  /** bare: nur die Farbe, ohne Linien (zum Nachmalen im Hintergrund) */
  constructor(private readonly bare = false) { if (!bare) this.filled = new Filled((x, y) => this.region(x, y)); if (bare) this.lines.canvas.width = this.lines.canvas.height = 1; this.lines.scale(FINE, FINE); this.open("leer", []); }

  /** Zählt jede Änderung: Daran merkt die Bühne, ob sie neu bemalt werden muss */
  version = 0;
  /** Fehlt noch etwas vom Bild? */
  get behind(): number { return this.strokes.length - this.todo; }
  get count(): number { return this.strokes.length; }
  /** Nichts nass, alles gemalt */
  get calm(): boolean { return !this.behind && !this.wet.size; }
  /** Fertiges Bild der ersten n Striche, von früher aufgehoben: Sie müssen nicht noch einmal gemalt werden */
  adopt(img: CanvasImageSource, n: number): boolean {
    if (!this.hold || n !== this.strokes.length || !n) return false;
    this.hold = false; this.thin = n;
    for (const b of this.wet.values()) b.free();
    this.wet.clear();
    const g = canvas();
    g.drawImage(img, 0, 0, W, H);
    this.paint.drawImage(g.canvas, 0, 0);
    this.stands = [{ n, g }];
    this.todo = n; this.stale = true; this.due = null; this.version++;
    for (const s of this.strokes.slice(0, n)) this.drawn.set(s.id, { n: s.pts.length, way: 0 });
    return true;
  }
  /** So viele Striche stecken in einem einzigen fertigen Bild, ohne Zwischenstände dazwischen */
  private thin = 0;
  private twin: { p: Paper; ids: string[] } | null = null;
  /** In Ruhe die Zwischenstände nachmalen, damit auch das Zurücknehmen nicht warten lässt. false: nichts zu tun. */
  rework(ms: number): boolean {
    // Auch der erste Strich auf einem Blatt soll nicht warten: Das Blatt als Zahlen und der Hintergrund liegen schon bereit
    if (this.calm && (!this.dry || this.areas.length && !this.stencils.has(-1))) { this.sync(); this.stencil(-1); return true; }
    if (!this.thin) return false;
    if (!this.twin) { const list = this.strokes.slice(0, this.thin), p = new Paper(true); p.open(this.sheet, list.slice(), true); p.hold = false; this.twin = { p, ids: list.map((s) => s.id) }; return true; }
    const { p, ids } = this.twin;
    if (p.behind) { p.work(ms); return true; }
    this.thin = 0; this.twin = null;
    if (ids.some((id, i) => this.strokes[i]?.id !== id)) return false; // inzwischen wurde etwas zurückgenommen
    p.push();
    const old = ids.length - p.strokes.length;
    for (const s of this.strokes.splice(0, old)) this.drawn.delete(s.id);
    this.todo -= old; this.base = p.base;
    this.stands = [...p.stands, ...this.stands.map((q) => ({ n: q.n - old, g: q.g }))].filter((q) => q.n > 0);
    return false;
  }
  /** Nur die Farbe, als eigenes Bild zum Aufheben */
  copy(): HTMLCanvasElement { this.finish(); const g = canvas(); g.drawImage(this.paint.canvas, 0, 0); return g.canvas; }
  /** hold: erst einmal nicht malen, vielleicht kommt das fertige Bild gleich */
  hold = false;
  open(sheet: SheetId, strokes: Stroke[], hold = false): void {
    const same = sheet === this.sheet && this.areas.length > 0;
    this.hold = hold; this.thin = 0; this.twin = null;
    if (sheet !== this.sheet || !this.areas.length) {
      this.sheet = sheet;
      this.areas = PICTURES[sheet].areas.map((d) => new Path2D(d));
      this.masks.clear(); this.stencils.clear();
      if (!this.bare) { this.lines.clearRect(0, 0, W, H); outline(this.lines, sheet, true); }
    }
    this.base.fillStyle = paperFill(this.base);
    this.base.fillRect(0, 0, W, H);
    this.filled?.open(strokes, same);
    this.strokes = strokes; this.past = strokes.slice(); this.veil?.p.drop(); this.veil = null;
    this.stands = [];
    this.redraw(0);
  }

  get(id: string): Stroke | undefined { return this.strokes.findLast((s) => s.id === id); }

  /** Neuer Strich, oder derselbe noch einmal ganz (nach einem Funkloch) */
  add(s: Stroke): void {
    this.filled?.add(s);
    const i = this.strokes.findIndex((q) => q.id === s.id);
    if (i >= 0) { this.strokes[i] = s; this.past = this.past.map((q) => q.id === s.id ? s : q); return this.redraw(i); }
    this.settle(0);
    if (this.todo === this.strokes.length) this.stand();
    this.strokes.push(s); this.past.push(s);
    if (!this.hold) this.work(8);
  }

  remove(id: string): void {
    this.filled?.remove(id);
    const i = this.strokes.findIndex((s) => s.id === id);
    if (i < 0) return;
    this.strokes.splice(i, 1); this.past = this.past.filter((s) => s.id !== id);
    this.redraw(i);
  }

  /** Oberste Form unter dem Finger, -1 = Hintergrund */
  region(x: number, y: number): number {
    return this.areas.findLastIndex((p) => this.base.isPointInPath(p, x, y));
  }

  /** In jedem Bild: fertige Striche trocknen lassen, weitermalen, was noch fehlt */
  tick(): void { this.settle(7); if (this.todo < this.strokes.length && !this.hold) this.work(20); this.filled?.tick(1); }

  /** Ab Strich i neu, vom letzten Zwischenstand davor */
  private redraw(i: number): void {
    while (this.stands.length && this.stands[this.stands.length - 1].n > i) this.stands.pop();
    const from = this.stands[this.stands.length - 1];
    for (const b of this.wet.values()) b.free();
    this.wet.clear(); this.drawn.clear();
    this.paint.drawImage((from?.g ?? this.base).canvas, 0, 0);
    this.stale = true; this.due = null;
    this.todo = from?.n ?? 0;
    this.version++;
    if (!from) { this.thin = 0; this.twin = null; }
    if (!this.hold) this.work(40);
  }

  private work(ms: number): void {
    const until = performance.now() + ms;
    while (this.todo < this.strokes.length) {
      this.stand();
      const s = this.strokes[this.todo++];
      if (isPaint(s.tex) && s.done) this.whole(s); else this.draw(s);
      if (performance.now() > until) break;
    }
    this.push();
  }

  private stand(): void {
    const n = this.todo, last = this.stands[this.stands.length - 1]?.n ?? 0;
    if (n - last < EVERY || this.wet.size || !this.strokes.slice(last, n).every((s) => s.done)) return;
    this.push();
    const old = this.stands.length >= STANDS ? this.stands.shift()! : null, g = old ? this.base : canvas();
    if (old) {
      // Der älteste Stand wird zum Grund, seine Striche sind damit eingebacken
      this.base = old.g;
      for (const s of this.strokes.splice(0, old.n)) this.drawn.delete(s.id);
      for (const q of this.stands) q.n -= old.n;
      this.todo -= old.n;
    }
    g.drawImage(this.paint.canvas, 0, 0);
    this.stands.push({ n: this.todo, g });
  }

  /** Nur das neue Stück des Strichs malen */
  draw(s: Stroke): void {
    const i = this.todo < this.strokes.length ? this.strokes.indexOf(s) : -1;
    if (i >= this.todo) return; // kommt noch dran
    if (isPaint(s.tex)) {
      let b = this.wet.get(s.id);
      if (!b) { if (this.drawn.has(s.id)) return; this.sync(); this.wet.set(s.id, (b = new Brush(s))); this.drawn.set(s.id, { n: 0, way: 0 }); }
      this.version++;
      const r = b.feed();
      if (r) this.mix(r);
      return;
    }
    const at = this.drawn.get(s.id) ?? { n: 0, way: 0 };
    if (at.n >= s.pts.length) return;
    // Gleich wird direkt aufs Blatt gemalt: Was noch trocknet, muss vorher ganz darauf sein
    if (!this.stale) this.settle();
    this.push();
    const way = this.render(this.paint, s, at.n, at.way);
    this.drawn.set(s.id, { n: s.pts.length, way });
    this.stale = true; this.version++;
  }

  // ---------- Echte Farbe ----------
  private sync(): void {
    if (this.dry && !this.stale) return;
    this.dry = this.paint.getImageData(0, 0, W, H).data;
    this.stale = false;
  }
  /** Ein Stück Blatt: Trockenes und darüber alle nassen Striche */
  private mix(r: Rect, wet = true): void {
    const px = this.cut(r);
    if (wet) for (const b of this.wet.values()) b.lay(px.data, r, this.stencil(b.s.region));
    this.paint.putImageData(px, r[0], r[1]);
  }
  private cut([x0, y0, x1, y1]: Rect): ImageData {
    const px = this.paint.createImageData(x1 - x0, y1 - y0), w = (x1 - x0) * 4;
    for (let y = y0; y < y1; y++) { const o = (y * W + x0) * 4; px.data.set(this.dry!.subarray(o, o + w), (y - y0) * w); }
    return px;
  }
  /** Trocken: in die Zahlen übernehmen */
  private lay(b: Brush, r: Rect): void {
    const px = this.cut(r), w = (r[2] - r[0]) * 4;
    b.lay(px.data, r, this.stencil(b.s.region));
    for (let y = r[1]; y < r[3]; y++) this.dry!.set(px.data.subarray((y - r[1]) * w, (y - r[1] + 1) * w), (y * W + r[0]) * 4);
  }
  private dried(b: Brush): void {
    const q = b.box, r: Rect | null = q && [Math.max(0, Math.floor(q[0])), Math.max(0, Math.floor(q[1])), Math.min(W, Math.ceil(q[2])), Math.min(H, Math.ceil(q[3]))];
    if (r && r[2] > r[0] && r[3] > r[1]) {
      this.lay(b, r);
      this.due = this.due ? [Math.min(this.due[0], r[0]), Math.min(this.due[1], r[1]), Math.max(this.due[2], r[2]), Math.max(this.due[3], r[3])] : r;
    }
    b.free();
  }
  /** Fertiger Strich in einem Zug */
  private whole(s: Stroke): void {
    this.sync();
    const b = new Brush(s);
    b.end();
    this.dried(b);
    this.drawn.set(s.id, { n: s.pts.length, way: 0 });
  }
  private push(): void {
    const r = this.due;
    if (!r) return;
    this.due = null;
    this.mix(r);
  }
  /** Getrocknet wird in Streifen, ein großer Strich hielte sonst das nächste Bild auf. ms: So lange darf es dauern. */
  private settle(ms = Infinity): void {
    const until = performance.now() + ms;
    for (const [id, b] of this.wet) if (b.s.done) {
      // Hat inzwischen jemand mit einem Muster dazwischengemalt, zählt, was auf dem Blatt ist
      if (this.stale) {
        if (this.wet.size > 1) continue;
        // Nur das letzte Stück fehlt dort noch
        b.end(); this.sync();
        const r = b.take();
        if (r) { this.lay(b, r); this.mix(r, false); }
        this.version++; b.free(); this.wet.delete(id); continue;
      }
      const q = b.box;
      if (b.gone < 0) { b.end(); b.gone = q ? Math.max(0, Math.floor(q[1])) : H; this.version++; }
      const x0 = Math.max(0, Math.floor(b.box![0])), x1 = Math.min(W, Math.ceil(b.box![2])), low = Math.min(H, Math.ceil(b.box![3]));
      while (b.gone < low && x1 > x0) {
        if (performance.now() >= until) return;
        const r: Rect = [x0, b.gone, x1, Math.min(low, b.gone + 48)];
        this.lay(b, r);
        b.gone = r[3];
        this.mix(r);
      }
      this.version++;
      this.wet.delete(id);
      b.free();
    }
  }
  private stencil(region: number): Stencil {
    if (!this.areas.length || region === FREE) return null;
    let s = this.stencils.get(region);
    if (!s) {
      const m = this.mask(region), { width: w, height: h } = m.g.canvas, px = m.g.getImageData(0, 0, w, h).data, a = new Uint8Array(w * h);
      for (let i = 0; i < a.length; i++) a[i] = px[i * 4 + 3];
      this.stencils.set(region, (s = { a, x: m.x, y: m.y, w, h }));
    }
    return s;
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
    // Der Druck der Hand schwankt: Der Strich wird unterwegs etwas dicker und dünner. Der Radierer bleibt genau.
    const live = s.tex !== ERASER, mood = live ? (hash(s.id) >>> 0) % 628 / 100 : 0;
    const press = () => { if (live) g.lineWidth = r * 2 * (0.94 + 0.045 * Math.sin(way / 130 + mood) + 0.025 * Math.sin(way / 47 + mood * 2)); };
    ink(); press();
    g.beginPath();
    if (from === 0) { g.moveTo(p[0], p[1]); g.lineTo(p[0], p[1]); if (live) { g.stroke(); g.beginPath(); } }
    // Runde Bögen durch die Mitten zwischen den Punkten, dazu bis zur Fingerspitze
    for (let i = Math.max(2, from); i < p.length; i += 2) {
      const ax = p[i - 2], ay = p[i - 1], bx = p[i], by = p[i + 1];
      const mx = i > 2 ? (p[i - 4] + ax) / 2 : ax, my = i > 2 ? (p[i - 3] + ay) / 2 : ay;
      g.moveTo(mx, my);
      g.quadraticCurveTo(ax, ay, (ax + bx) / 2, (ay + by) / 2);
      g.lineTo(bx, by);
      way += Math.hypot(bx - ax, by - ay);
      if (live) { g.stroke(); g.beginPath(); if (rainbow) ink(); press(); }
    }
    if (!live) g.stroke();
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

  /** Alle Striche des Blatts, auch die schon eingebackenen */
  private past: Stroke[] = [];
  private veil: { p: Paper; key: string } | null = null;
  /** Was ein Kind auf diese Fläche gemalt hat, auch dort, wo eine Figur davorsteht: ganzes Blatt, nur diese Striche. Lohnt sich nur bei wenigen; null: zu viel bemalt. undefined: noch nicht fertig. */
  under(region: number, ms: number): Uint8ClampedArray | null | undefined {
    const list = this.past.filter((s) => s.region === region || s.region === FREE);
    let much = 0;
    for (const s of list) { const w = SIZES[s.size]; much += w * w; for (let i = 2; i < s.pts.length; i += 2) much += Math.hypot(s.pts[i] - s.pts[i - 2], s.pts[i + 1] - s.pts[i - 1]) * w; }
    if (!list.length || list.length > 60 || much > W * H) return null;
    const key = `${region}:${list.map((s) => `${s.id}/${s.pts.length}`).join()}`;
    if (this.veil?.key !== key) {
      this.veil?.p.drop();
      const p = new Paper(true);
      p.open("leer", list.map((s) => ({ ...s, region: FREE, done: true })), true);
      p.hold = false;
      this.veil = { p, key };
      if (ms < Infinity) return undefined;
    }
    const { p } = this.veil;
    if (p.behind) { p.work(ms); if (p.behind || ms < Infinity) return undefined; }
    const px = p.colors();
    p.drop(); this.veil = null;
    return px;
  }
  /** Speicher sofort zurückgeben, Safari wartet sonst lange damit */
  private drop(): void { for (const g of [this.paint, this.lines, this.base, this.scratch, ...this.stands.map((q) => q.g)]) g.canvas.width = g.canvas.height = 0; this.stands = []; this.dry = null; }

  /** Nur die Farbe, ohne Linien */
  colors(): Uint8ClampedArray { this.finish(); return this.paint.getImageData(0, 0, W, H).data; }
  private finish(): void { this.hold = false; this.settle(); this.work(Infinity); }

  picture(): HTMLCanvasElement {
    this.finish();
    const g = canvas();
    for (const l of this.layers) g.drawImage(l, 0, 0, W, H);
    return g.canvas;
  }
}
