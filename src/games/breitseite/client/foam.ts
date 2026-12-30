// client/foam.ts — Kielwasser: Jeder Rumpf zieht seine eigene Spur. Wie kräftig, stellt jeder im Menü für sich ein
import { layer } from "../../../kit/client";
import type { G } from "./paint";

/** 0 = aus, 0,5 = dezent, 1 = normal, 2 = kräftig */
export const waves = { power: 1 };

type Drop = { x: number; y: number; vx: number; vy: number; r: number; grow: number; left: number; life: number; ring: boolean; alpha: number };
type Spot = { x: number; y: number; d: number };
const rnd = (a: number, b: number) => a + Math.random() * (b - a), side = () => (Math.random() < 0.5 ? -1 : 1);
/** Nummern aus HULLS */
const JUNK = 4, CATAMARAN = 5, LONGSHIP = 6, TURTLE = 7, RAFT = 8, STEAMER = 9, RAY = 11, LIGHTSHIP = 12;

/** Tropfen und Ring als fertige Bilder, das ist billiger als hunderte Kreise je Bild */
let prints: HTMLCanvasElement[] | null = null;
const print = (ring: boolean) => (prints ??= [false, true].map((r) => layer(48, 48, (g) => { g.fillStyle = g.strokeStyle = "#e9fbf7"; g.lineWidth = r ? 4 : 0; g.beginPath(); g.arc(24, 24, r ? 21 : 23, 0, 7); if (r) g.stroke(); else g.fill(); })))[Number(ring)];

export class Foam {
  private list: Drop[] = []; private strokes = new Map<number, number>();
  clear(): void { this.list = []; this.strokes.clear(); }
  /** Punkt im Maß des Schiffs: x nach vorn, y nach rechts; push = Schub zur Seite */
  private drop(w: Spot, x: number, y: number, r: number, grow: number, life: number, o: { ring?: boolean; push?: number; alpha?: number } = {}): void {
    if (this.list.length > 600) return;
    const c = Math.cos(w.d), s = Math.sin(w.d), p = o.push ?? 0;
    this.list.push({ x: w.x + x * c - y * s, y: w.y + x * s + y * c, vx: -s * p + rnd(-0.12, 0.12), vy: c * p + rnd(-0.12, 0.12), r, grow, left: life, life, ring: !!o.ring, alpha: o.alpha ?? 0.36 });
  }
  /** So viele Tropfen in diesem Schritt, Bruchteile entscheidet der Zufall */
  private some(n: number): number { const v = n * waves.power; return Math.floor(v) + (Math.random() < v % 1 ? 1 : 0); }
  /** Kleine Boote */
  boat(w: Spot): void { if (Math.random() < 0.4 * waves.power) this.drop(w, -0.7, 0, rnd(0.06, 0.1), 0.12, 0.7, { alpha: 0.4 }); }
  /** Spur eines fahrenden Schiffs, etwa 14-mal je Sekunde; fast = Fähigkeit läuft */
  ship(id: number, hull: number, len: number, w: Spot, phase: number, fast: boolean): void {
    if (!waves.power) return;
    const k = fast ? 1.6 : 1, back = -len / 2;
    if (hull === CATAMARAN) for (let n = this.some(2.6 * k); n--;) this.drop(w, back, side() * 0.73 + rnd(-0.07, 0.07), rnd(0.06, 0.11), 0.07, rnd(0.9, 1.5) * k);
    else if (hull === LONGSHIP) {
      // Ein Ring je Ruderblatt und Schlag
      const beat = Math.floor(phase / (Math.PI * 2));
      if (this.strokes.get(id) !== beat) { this.strokes.set(id, beat); for (let n = 0; n < 7; n++) for (const q of [-1, 1]) if (Math.random() < waves.power) this.drop(w, (-1.25 + n * 0.33) * 0.92, q * 1.05, 0.05, 0.24, 1.1, { ring: true, alpha: 0.6 }); }
      for (let n = this.some(0.9 * k); n--;) this.drop(w, back, rnd(-0.2, 0.2), rnd(0.06, 0.11), 0.1, 1.1);
    } else if (hull === STEAMER) for (let n = this.some(4.5 * k); n--;) this.drop(w, -0.8, side() * 0.9 + rnd(-0.2, 0.2), rnd(0.08, 0.18), 0.16, rnd(0.6, 1.5), { alpha: 0.32 });
    else if (hull === TURTLE || hull === RAFT) { for (let n = this.some(1.7 * k); n--;) { const q = side(); this.drop(w, rnd(-0.6, 0.6), q * 1.15, rnd(0.1, 0.18), 0.2, rnd(1, 1.8), { push: q * 0.4, alpha: 0.26 }); } }
    else if (hull === RAY) { for (let n = this.some(1.6 * k); n--;) this.drop(w, -1.2, rnd(-0.25, 0.25), rnd(0.05, 0.13), 0.06, rnd(0.8, 1.7), { ring: Math.random() < 0.6, alpha: 0.6 }); for (let n = this.some(0.7 * k); n--;) this.drop(w, -0.4, side() * 1.5, 0.04, 0.04, 1.2, { ring: true, alpha: 0.6 }); }
    else if (hull === LIGHTSHIP) { if (Math.random() < 0.12 * k * waves.power) this.drop(w, -0.3, 0, 1, 0.55, 1.4, { ring: true, alpha: 0.35 }); for (let n = this.some(1.2 * k); n--;) this.drop(w, -1.2, rnd(-0.5, 0.5), rnd(0.07, 0.13), 0.12, 1.1); }
    else { const wide = hull === JUNK ? 0.75 : 0.25; for (let n = this.some(2 * k); n--;) this.drop(w, back, side() * wide + rnd(-0.08, 0.08), rnd(0.08, 0.14), 0.12, rnd(0.7, 1.2) * k); }
  }
  draw(g: G, dt: number): void {
    for (const b of this.list) {
      b.left -= dt; b.x += b.vx * dt; b.y += b.vy * dt; b.r += b.grow * dt;
      if (b.left <= 0) continue;
      g.globalAlpha = (b.left / b.life) * b.alpha * Math.min(1.4, 0.5 + waves.power * 0.5); g.drawImage(print(b.ring), b.x - b.r, b.y - b.r, b.r * 2, b.r * 2);
    }
    g.globalAlpha = 1; this.list = this.list.filter((b) => b.left > 0);
  }
}
