// client/motion.ts — Macht aus Sensorwerten oder Fingerbewegungen einzelne Gesten: Richtung und Stärke.
export type Hit = { k: "v" | "h"; p: number; t: number };

const START = 5.5, REST_MS = 210, SETTLE = 0.65;

/** Beschleunigung samt Schwerkraft in m/s². Wie herum das Handy gehalten wird, ist egal: Unten ist, wohin die Schwerkraft zeigt. */
export class Shake {
  private g: [number, number, number] | null = null;
  private last = 0;
  private peak: Hit | null = null;
  private top = 0;
  private quiet = -Infinity;
  push(x: number, y: number, z: number, t: number): Hit | null {
    if (!this.g) { this.g = [x, y, z]; this.last = t; return null; }
    const g = this.g, k = 1 - Math.exp(-Math.min(200, t - this.last) / 700);
    this.last = t;
    g[0] += (x - g[0]) * k; g[1] += (y - g[1]) * k; g[2] += (z - g[2]) * k;
    const lx = x - g[0], ly = y - g[1], lz = z - g[2], all = Math.hypot(lx, ly, lz), down = (lx * g[0] + ly * g[1] + lz * g[2]) / (Math.hypot(...g) || 1);
    if (this.peak) {
      if (all > this.top) this.set(all, down, t);
      // Spitze vorbei oder lange genug gewartet
      if (all < this.top * SETTLE || t - this.peak.t > 130) { const h = this.peak; this.peak = null; this.quiet = h.t + REST_MS; return h; }
    } else if (all > START && t > this.quiet) this.set(all, down, t);
    return null;
  }
  private set(all: number, down: number, t: number): void {
    this.top = all;
    this.peak = { k: Math.abs(down) > all * 0.68 ? "v" : "h", p: Math.min(1, (all - START) / 16), t };
  }
}

/** Wischen mit dem Daumen. Hin und Her ohne Absetzen zählt bei jeder Umkehr. */
export class Swipe {
  private x = 0; private y = 0; private t = 0; private dx = 0; private dy = 0;
  constructor(private readonly min = 30) {}
  down(x: number, y: number, t: number): void { this.x = x; this.y = y; this.t = t; this.dx = this.dy = 0; }
  move(x: number, y: number, t: number): Hit | null {
    const mx = x - this.x, my = y - this.y;
    // Weiter in dieselbe Richtung: nur mitführen
    if ((this.dx || this.dy) && mx * this.dx + my * this.dy > 0) { this.x = x; this.y = y; this.t = t; return null; }
    const d = Math.hypot(mx, my);
    if (d < this.min) return null;
    const p = Math.min(1, d / Math.max(16, t - this.t) / 1.2);
    this.dx = mx / d; this.dy = my / d; this.x = x; this.y = y; this.t = t;
    return { k: Math.abs(my) > Math.abs(mx) ? "v" : "h", p: Math.max(0.35, p), t };
  }
}
