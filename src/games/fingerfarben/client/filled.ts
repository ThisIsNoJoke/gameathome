// client/filled.ts — Wie viel vom Bild ist schon ausgemalt? Danach füllt sich der Zauberknopf.
import { ERASER, FREE, H, SIZES, W, type Stroke } from "../shared";

const STEP = 16, COLS = W / STEP, ROWS = H / STEP;
/** So viel von den Figuren und vom Hintergrund zählt. Die Figuren wiegen schwerer: Wer den Bagger ausmalt, braucht dafür nicht auch noch den ganzen Himmel. */
const FIGURE = 0.65, GROUND = 0.4;
/** Ab hier erwacht der Zauberknopf: wenn ungefähr die Hälfte ausgemalt ist */
const ENOUGH = 0.5;

/** Rechnet mit einem groben Raster aus den Strichen, nie mit den Bildpunkten: Das kostet beim Malen so gut wie nichts. */
export class Filled {
  private readonly cells = new Uint8Array(COLS * ROWS);
  private readonly where = new Int8Array(COLS * ROWS);
  private seen = 0;
  /** Felder je Seite, erst Figuren, dann Hintergrund: alle und die bemalten */
  private all = [0, 0]; private full = [0, 0];
  private list: { s: Stroke; at: number }[] = [];
  /** Bis hierhin sind alle Striche fertig gezählt */
  private from = 0;

  /** region: oberste Form an einer Stelle, -1 = Hintergrund */
  constructor(private readonly region: (x: number, y: number) => number) {}

  /** same: dasselbe Motiv wie eben, die Formen sind schon bekannt */
  open(strokes: readonly Stroke[], same: boolean): void {
    if (!same) { this.seen = 0; this.all = [0, 0]; }
    this.list = strokes.map((s) => ({ s, at: 0 }));
    this.again();
  }
  private again(): void { this.cells.fill(0); this.full = [0, 0]; this.from = 0; for (const q of this.list) q.at = 0; }
  add(s: Stroke): void {
    const q = this.list.findLast((o) => o.s.id === s.id);
    if (q) { q.s = s; this.again(); } else this.list.push({ s, at: 0 });
  }
  remove(id: string): void {
    const i = this.list.findLastIndex((q) => q.s.id === id);
    if (i >= 0) { this.list.splice(i, 1); this.again(); }
  }
  /** Ist alles gezählt, was bis jetzt gemalt wurde? */
  get ready(): boolean { return this.seen === COLS * ROWS && this.list.every((q, i) => i < this.from || q.at >= q.s.pts.length); }
  /** 0 = leer, 1 = genug für den Zauber */
  get level(): number {
    const part = (i: number) => this.all[i] ? this.full[i] / this.all[i] : 0;
    return Math.min(1, (this.all[0] ? part(0) * FIGURE + part(1) * GROUND : part(1)) / ENOUGH);
  }

  /** In jedem Bild ein kleines Stück */
  tick(ms: number): void {
    const until = performance.now() + ms;
    for (; this.seen < this.where.length; this.seen++) {
      if (!(this.seen % 50) && performance.now() > until) return;
      const r = this.region((this.seen % COLS + 0.5) * STEP, (Math.floor(this.seen / COLS) + 0.5) * STEP);
      this.where[this.seen] = r; this.all[r < 0 ? 1 : 0]++;
    }
    for (let i = this.from; i < this.list.length; i++) {
      const q = this.list[i], p = q.s.pts;
      for (let n = 0; q.at < p.length; q.at += 2) { if (!(++n % 20) && performance.now() > until) return; this.line(q.s, q.at); }
      if (q.s.done && i === this.from) this.from++;
    }
  }
  /** Das Stück vom vorigen Punkt bis zu diesem */
  private line(s: Stroke, at: number): void {
    const p = s.pts, x1 = p[at], y1 = p[at + 1], x0 = at ? p[at - 2] : x1, y0 = at ? p[at - 1] : y1, r = SIZES[s.size] / 2 + 5, on = s.tex === ERASER ? 0 : 1;
    const dx = x1 - x0, dy = y1 - y0, l = dx * dx + dy * dy || 1;
    const col = (v: number) => Math.max(0, Math.min(COLS - 1, Math.floor(v / STEP))), row = (v: number) => Math.max(0, Math.min(ROWS - 1, Math.floor(v / STEP)));
    for (let j = row(Math.min(y0, y1) - r); j <= row(Math.max(y0, y1) + r); j++) for (let i = col(Math.min(x0, x1) - r); i <= col(Math.max(x0, x1) + r); i++) {
      const k = j * COLS + i;
      if (this.cells[k] === on || (s.region !== FREE && this.where[k] !== s.region)) continue;
      const x = (i + 0.5) * STEP, y = (j + 0.5) * STEP, t = Math.max(0, Math.min(1, ((x - x0) * dx + (y - y0) * dy) / l));
      if (Math.hypot(x - x0 - dx * t, y - y0 - dy * t) > r) continue;
      this.cells[k] = on; this.full[this.where[k] < 0 ? 1 : 0] += on ? 1 : -1;
    }
  }
  /** Eine Stelle, an der noch Farbe fehlt, am liebsten mitten in einer Figur */
  gap(): [number, number] {
    let best = -1, k = (ROWS >> 1) * COLS + (COLS >> 1);
    for (let n = 0; n < this.cells.length; n += 7) {
      if (this.cells[n]) continue;
      const x = n % COLS, y = Math.floor(n / COLS);
      // Wie viel Leeres liegt ringsum in derselben Form?
      let room = this.where[n] < 0 ? 0 : 6;
      for (const [a, b] of [[4, 0], [-4, 0], [0, 4], [0, -4], [3, 3], [-3, -3], [3, -3], [-3, 3]]) { const u = x + a, v = y + b, m = v * COLS + u; if (u >= 0 && v >= 0 && u < COLS && v < ROWS && !this.cells[m] && this.where[m] === this.where[n]) room++; }
      if (room > best) { best = room; k = n; }
    }
    return [(k % COLS + 0.5) * STEP, (Math.floor(k / COLS) + 0.5) * STEP];
  }
}
