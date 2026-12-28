// src/kit/playback.ts — GEMEINSAM. Spielt die Stände des Servers gleichmäßig ab, auch wenn sie im WLAN unregelmäßig ankommen.
// Jeder Stand trägt seine Taktnummer. Gezeigt wird ein Zeitpunkt knapp in der Vergangenheit: so weit zurück wie nötig,
// damit der nächste Stand fast immer schon da ist, und so wenig wie möglich. Ohne Browser lauffähig.
type Item<S> = { n: number; s: S };
/** So viele Stände zählen für die Schätzung, bei 20 je Sekunde rund fünf Sekunden */
const WINDOW = 100;
/** Mehr Verzögerung fühlt sich schlechter an als ein seltener Ruckler */
const MOST = 220;
/** So weit darf über den neuesten Stand hinaus geschätzt werden, in Takten */
const BEYOND = 0.15;

export class Playback<S> {
  a: Item<S> | null = null;
  b: Item<S> | null = null;
  private queue: Item<S>[] = [];
  private late: number[] = [];
  private head = 0;
  private before = 0;
  /** Früheste beobachtete Ankunft, bezogen auf Takt 0 */
  private base = 0;
  /** Gewünschter Abstand zum Server in ms, für die Anzeige im Menü */
  delay = 0;

  constructor(readonly tickMs: number) {}

  push(n: number, s: S, now: number): void {
    this.queue.push({ n, s });
    this.late.push(now - n * this.tickMs);
    if (this.late.length > WINDOW) this.late.shift();
    const sorted = [...this.late].sort((x, y) => x - y);
    this.base = sorted[0];
    this.delay = this.tickMs + Math.min(MOST - this.tickMs, sorted[Math.floor((sorted.length - 1) * 0.96)] - this.base + 4);
  }
  get waiting(): number { return this.queue.length; }

  /** Rückt vor und meldet jeden erreichten Stand genau einmal. t: Stelle zwischen a und b, null = noch nichts da */
  advance(now: number, reached: (s: S, n: number) => void): number | null {
    const next = () => { this.a = this.b; this.b = this.queue.shift()!; this.a ??= this.b; reached(this.b.s, this.b.n); };
    const want = now - this.base - this.delay, dt = Math.max(0, now - this.before);
    this.before = now;
    if (!this.b) { if (!this.queue.length) return null; this.head = Math.max(want, this.queue[0].n * this.tickMs); next(); }
    else {
      // Rückstand sanft aufholen; nur nach langen Aussetzern springen
      const off = want - this.head - dt;
      this.head = off > 400 ? want : this.head + dt * Math.max(0.8, Math.min(1.3, 1 + off / 300));
    }
    while (this.queue.length && this.head > this.b!.n * this.tickMs) next();
    const a = this.a!, b = this.b!, most = (b.n + BEYOND) * this.tickMs;
    if (this.head > most) this.head = most;
    return b.n > a.n ? Math.max(0, (this.head / this.tickMs - a.n) / (b.n - a.n)) : 1;
  }
}
