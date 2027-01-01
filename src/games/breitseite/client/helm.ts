// src/games/breitseite/client/helm.ts — das eigene Schiff sofort bewegen, statt auf die Antwort des Servers zu warten.
// Vom neuesten Stand aus wird mit denselben Regeln nachgerechnet, was der Daumen seitdem getan hat. Der Server behält recht:
// Abweichungen werden in Sekundenbruchteilen ausgeglichen. Ohne Browser lauffähig.
import { boost, TICK_RATE } from "../defs";
import type { HeroView } from "../engine";
import type { SeaMap } from "../maps";
import { hullRadius, nudge, Sea, steer, topSpeed, type Sailing } from "../sail";

const TICK = 1000 / TICK_RATE;
/** Länger wird bei einem Aussetzer nicht vorausgefahren */
const MOST = 500;
type Order = { q: number; at: number; x: number; y: number };
export type Fix = { x: number; y: number; d: number };

export class Helm {
  private readonly sea: Sea;
  private orders: Order[] = [];
  /** Serverzeit, zu der ein Befehl wirkt, minus Sendezeit am Handy; der mittlere Wert gilt */
  private lags: number[] = [];
  private lag = 0;
  private n = 0;
  private ack = -1;
  private p: HeroView | null = null;
  private others: { x: number; y: number; r: number }[] = [];
  private towers: number[] = [];
  private err: Fix = { x: 0, y: 0, d: 0 };
  private last: Fix | null = null;
  /** Weit versetzt, zum Beispiel zurück im Hafen: Die Kamera soll springen */
  jumped = false;

  constructor(map: SeaMap) { this.sea = new Sea(map); }

  sent(q: number, x: number, y: number, now: number): void {
    this.orders.push({ q, at: now, x, y });
    if (this.orders.length > 60) this.orders.shift();
  }
  /** Neuester Stand, gleich bei Ankunft. towers, ice: Zustand der Türme und Eisschollen */
  server(n: number, all: HeroView[], you: number, towers: number[], now: number, ice: number[] = [], tide = 0, eddies: number[][] = []): void {
    const was = this.p?.on ? this.reckon(now) : null, p = all[you];
    this.sea.solid = ice.map(Boolean); this.sea.tide = tide; this.sea.eddies = eddies.map(([, x, y, r]) => ({ x, y, r }));
    if (!p) { this.p = null; return; }
    if (p.q !== this.ack) {
      this.ack = p.q;
      const o = this.orders.find((c) => c.q === p.q);
      if (o) { this.lags.push((n - 1) * TICK - o.at); if (this.lags.length > 21) this.lags.shift(); this.lag = [...this.lags].sort((a, b) => a - b)[this.lags.length >> 1]; }
    }
    this.n = n; this.p = p; this.towers = towers;
    this.others = all.flatMap((o, i) => (i !== you && o.on ? [{ x: o.x, y: o.y, r: hullRadius(o.hl) }] : []));
    if (!p.on) return;
    const is = this.reckon(now);
    if (!is) return;
    if (!was || Math.hypot(was.x - is.x, was.y - is.y) > 2.5) { this.err = { x: 0, y: 0, d: 0 }; this.jumped = true; }
    else { this.err.x += was.x - is.x; this.err.y += was.y - is.y; const d = was.d - is.d; this.err.d += Math.atan2(Math.sin(d), Math.cos(d)); }
  }
  private reckon(now: number): Fix | null {
    const p = this.p;
    if (!p || !this.lags.length) return null;
    const from = this.n * TICK - this.lag, h: Sailing = { x: p.x, y: p.y, dir: p.d, speed: p.v, r: hullRadius(p.hl) };
    const bonus = boost(p.sl, "speed");
    let left = Math.max(0, Math.min(MOST, now - from)), t = now - left, k = 0;
    while (left > 0.01) {
      const ms = Math.min(TICK, left);
      while (k + 1 < this.orders.length && this.orders[k + 1].at <= t + 1) k++;
      const o = this.orders[k];
      steer(h, p.hl, topSpeed(p.hl, bonus, !!p.ac, !!p.sw, this.sea.muddy(h)), o?.x ?? 0, o?.y ?? 0, ms / 1000);
      this.sea.drift(h, ms / 1000);
      for (const q of this.others) nudge(h, q, 0);
      this.sea.clear(h, (i) => this.towers[i] > 0);
      left -= ms; t += ms;
    }
    return { x: h.x, y: h.y, d: h.dir };
  }
  /** Wo das Schiff jetzt zu zeichnen ist. null = noch keine Antwort auf einen Befehl, dann gilt der gewöhnliche Stand */
  at(now: number, dt: number): Fix | null {
    const r = this.p?.on ? this.reckon(now) : null;
    if (!r) return this.p && !this.p.on ? this.last : null; // gesunken: liegen bleiben, bis auch das Bild so weit ist
    const k = Math.exp(-dt * 9), e = this.err;
    e.x *= k; e.y *= k; e.d *= k;
    return (this.last = { x: r.x + e.x, y: r.y + e.y, d: r.d + e.d });
  }
}
