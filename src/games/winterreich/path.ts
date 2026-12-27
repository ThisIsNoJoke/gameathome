// src/games/winterreich/path.ts — A* auf dem Kachelraster mit wiederverwendeten Puffern
// Werte im Raster: 0 frei, 1 fest, GATE + Team = Tor (nur dieses Team kommt durch), WALL + Team = Mauer
export const GATE = 2, WALL = 10;
export type Rect = { x0: number; y0: number; x1: number; y1: number };

export class PathFinder {
  private g: Float32Array;
  private stamp: Uint32Array;
  private closed: Uint32Array;
  private from: Int32Array;
  private run = 0;
  /** Hat die letzte Suche das Ziel nicht erreicht? */
  failed = false;
  /** Besuchte Felder seit dem letzten Zurücksetzen, als Maß für die Rechenzeit */
  work = 0;
  private pass = 0;
  private force = false;
  private heap: number[] = [];
  private cost: number[] = [];

  constructor(private size: number, private block: Uint8Array) {
    const n = size * size;
    this.g = new Float32Array(n);
    this.stamp = new Uint32Array(n);
    this.closed = new Uint32Array(n);
    this.from = new Int32Array(n);
  }

  private push(node: number, f: number): void {
    const { heap, cost } = this;
    let i = heap.length;
    heap.push(node); cost.push(f);
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (cost[p] <= f) break;
      heap[i] = heap[p]; cost[i] = cost[p];
      i = p;
    }
    heap[i] = node; cost[i] = f;
  }

  private pop(): number {
    const { heap, cost } = this;
    const top = heap[0];
    const node = heap.pop()!, f = cost.pop()!;
    const n = heap.length;
    if (n > 0) {
      let i = 0;
      for (;;) {
        let c = i * 2 + 1;
        if (c >= n) break;
        if (c + 1 < n && cost[c + 1] < cost[c]) c++;
        if (cost[c] >= f) break;
        heap[i] = heap[c]; cost[i] = cost[c];
        i = c;
      }
      heap[i] = node; cost[i] = f;
    }
    return top;
  }

  private solid(q: number): boolean {
    const v = this.block[q];
    return v !== 0 && v !== this.pass && !(this.force && v >= GATE && v !== this.pass + WALL - GATE);
  }

  /** Erste fremde Mauer auf dem kürzesten Weg, als Kachelnummer. -1, wenn auch ein Durchbruch nicht hilft */
  breach(sx: number, sy: number, goal: Rect, pass: number): number {
    this.force = true;
    const way = this.find(sx, sy, goal, pass, true);
    this.force = false;
    if (this.failed) return -1;
    for (const p of way) { const q = Math.floor(p.y) * this.size + Math.floor(p.x), v = this.block[q]; if (v >= GATE && v !== pass) return q; }
    return -1;
  }

  /** Ist die Zielzone ringsum zugestellt? Spart auf großen Karten die Suche über das ganze Land. */
  private enclosed(sx: number, sy: number, goal: Rect): boolean {
    const { size, stamp } = this, run = ++this.run, todo: number[] = [];
    const visit = (x: number, y: number) => {
      const q = y * size + x;
      if (x < 0 || y < 0 || x >= size || y >= size || this.solid(q) || stamp[q] === run) return;
      stamp[q] = run; todo.push(q);
    };
    for (let y = goal.y0; y <= goal.y1; y++) for (let x = goal.x0; x <= goal.x1; x++) visit(x, y);
    for (let i = 0; i < todo.length; i++) {
      if (todo.length > 250) return false;
      const x = todo[i] % size, y = (todo[i] / size) | 0;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        if (Math.abs(x + dx - sx) <= 1 && Math.abs(y + dy - sy) <= 1) return false;
        visit(x + dx, y + dy);
      }
    }
    return true;
  }

  /** Weg in die Zielzone (inklusive Kacheln). Ist sie unerreichbar, geht es so nah wie möglich heran. */
  find(sx: number, sy: number, goal: Rect, pass = 0, raw = false): { x: number; y: number }[] {
    const { size, block, g, stamp, closed, from } = this;
    this.pass = pass;
    let patience = this.enclosed(sx, sy, goal) ? 1200 : Infinity;
    const run = ++this.run;
    this.heap.length = 0; this.cost.length = 0;
    const h = (x: number, y: number) => {
      const dx = x < goal.x0 ? goal.x0 - x : x > goal.x1 ? x - goal.x1 : 0;
      const dy = y < goal.y0 ? goal.y0 - y : y > goal.y1 ? y - goal.y1 : 0;
      return dx > dy ? dx + dy * 0.414 : dy + dx * 0.414;
    };
    const s = sy * size + sx;
    g[s] = 0; stamp[s] = run; from[s] = -1;
    this.push(s, h(sx, sy));
    let best = s, bestH = h(sx, sy), end = -1;
    while (this.heap.length) {
      const p = this.pop();
      if (closed[p] === run) continue;
      closed[p] = run;
      this.work++;
      const px = p % size, py = (p / size) | 0;
      const hp = h(px, py);
      if (hp < bestH) { bestH = hp; best = p; } else if (--patience < 0) break;
      if (hp === 0 && !this.solid(p)) { end = p; break; }
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        if (!dx && !dy) continue;
        const nx = px + dx, ny = py + dy;
        if (nx < 0 || ny < 0 || nx >= size || ny >= size) continue;
        const q = ny * size + nx;
        if (closed[q] === run || this.solid(q)) continue;
        if (dx && dy && (this.solid(py * size + nx) || this.solid(ny * size + px))) continue;
        // Durchbruch kostet Zeit: lieber ein Stück außen herum
        const ng = g[p] + (dx && dy ? 1.414 : 1) + (this.force && block[q] >= GATE && block[q] !== pass ? 14 : 0);
        if (stamp[q] === run && g[q] <= ng) continue;
        g[q] = ng; stamp[q] = run; from[q] = p;
        this.push(q, ng + h(nx, ny));
      }
    }
    this.failed = end < 0;
    if (end < 0) end = best;
    const pts: { x: number; y: number }[] = [];
    for (let p = end; p !== -1 && p !== s; p = from[p]) pts.push({ x: (p % size) + 0.5, y: ((p / size) | 0) + 0.5 });
    pts.reverse();
    if (raw) return pts;
    return this.smooth(sx + 0.5, sy + 0.5, pts);
  }

  /** Freie Sichtlinie mit etwas Körperbreite */
  clear(x0: number, y0: number, x1: number, y1: number, pass = this.pass): boolean {
    this.pass = pass;
    const dx = x1 - x0, dy = y1 - y0, d = Math.hypot(dx, dy);
    if (d < 0.01) return true;
    const steps = Math.ceil(d / 0.3);
    const ox = (-dy / d) * 0.28, oy = (dx / d) * 0.28;
    for (let i = 0; i <= steps; i++) {
      const x = x0 + (dx * i) / steps, y = y0 + (dy * i) / steps;
      if (this.solid(((y + oy) | 0) * this.size + ((x + ox) | 0))) return false;
      if (this.solid(((y - oy) | 0) * this.size + ((x - ox) | 0))) return false;
    }
    return true;
  }

  private smooth(x: number, y: number, pts: { x: number; y: number }[]): { x: number; y: number }[] {
    const out: { x: number; y: number }[] = [];
    let i = 0;
    while (i < pts.length) {
      let k = i;
      while (k + 1 < pts.length && k - i < 24 && this.clear(x, y, pts[k + 1].x, pts[k + 1].y)) k++;
      out.push(pts[k]);
      x = pts[k].x; y = pts[k].y;
      i = k + 1;
    }
    return out;
  }
}
