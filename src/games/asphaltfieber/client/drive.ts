// src/games/asphaltfieber/client/drive.ts — Vorausrechnen am Handy: Eingaben wirken sofort, der Server korrigiert sanft.
// Jeder Stand vom Server wird übernommen und mit den noch unbestätigten Eingaben neu durchgerechnet, mit allen Autos und Berührungen.
import { patch } from "../../../kit/delta";
import { type Car, DT, type Input, makeCar, stepCars } from "../physics";
import { COUNTDOWN, type Snap } from "../race";
import { type Track, wrap } from "../track";

/** Setzt Stände vom Server zusammen: erst einer im Ganzen ("s"), danach nur Änderungen ("d"), siehe src/kit/delta.ts */
export class Feed {
  private last: Snap | null = null;
  reset(): void { this.last = null; }
  /** null: Nachricht ist kein Stand oder der Anfang fehlt */
  take(m: { t?: string; s?: unknown; d?: unknown }): Snap | null {
    if (m.t === "s") return (this.last = m.s as Snap);
    return m.t === "d" && this.last ? (this.last = patch(this.last, m.d)) : null;
  }
}
export type Pose = { x: number; z: number; h: number };
export function readCar(t: Track, a: number[], c: Car): void {
  [c.x, c.z, c.h, c.u, c.v, c.r, c.st, c.i] = a as [number, number, number, number, number, number, number, number];
  c.in = { steer: a[8], gas: a[9], brake: a[10] }; c.help = a[11];
  const k = c.i, sh = Math.sin(t.h[k]), ch = Math.cos(t.h[k]), dx = c.x - t.x[k], dz = c.z - t.z[k];
  c.s = k * t.step + dx * sh + dz * ch; c.d = -dx * ch + dz * sh;
}
export class Drive {
  readonly cars: Car[]; readonly prev: Pose[]; readonly err: Pose[];
  private pending: { q: number; in: Input }[] = []; private q = 0; private sent = 0; private debt = 0; private n = 0; private live = false; private done = false;
  private readonly key = Math.random().toString(36).slice(2, 10);
  /** Größte Wucht seit dem letzten Bild, je Auto */
  readonly hits: number[];
  constructor(readonly track: Track, readonly you: number, count: number, private send: (m: object) => void) {
    this.cars = Array.from({ length: count }, (_, i) => makeCar(track, -9 - i * 8, 0)); this.prev = this.cars.map(({ x, z, h }) => ({ x, z, h })); this.err = this.cars.map(() => ({ x: 0, z: 0, h: 0 })); this.hits = this.cars.map(() => 0);
  }
  get time(): number { return this.n * DT - COUNTDOWN; }

  snap(s: Snap): void {
    const was = this.cars.map(({ x, z, h }) => ({ x, z, h }));
    s.c.forEach((a, i) => readCar(this.track, a, this.cars[i]));
    const ack = s.c[this.you]?.[17] ?? 0;
    this.pending = this.pending.filter((p) => p.q >= ack); this.n = s.n;
    const me = this.cars[this.you]; this.done = !!s.c[this.you]?.[15];
    for (const p of this.pending) { if (me && !this.done) me.in = p.in; stepCars(this.track, this.cars, ++this.n * DT < COUNTDOWN); }
    this.cars.forEach((c, i) => {
      const e = this.err[i], dx = was[i].x - c.x, dz = was[i].z - c.z, far = !this.live || Math.hypot(dx, dz) > 9;
      if (far) { e.x = e.z = e.h = 0; Object.assign(this.prev[i], { x: c.x, z: c.z, h: c.h }); return; }
      e.x += dx; e.z += dz; e.h = wrap(e.h + wrap(was[i].h - c.h));
      this.prev[i].x -= dx; this.prev[i].z -= dz; this.prev[i].h -= wrap(was[i].h - c.h);
    });
    this.live = true;
  }
  /** Zeit vergehen lassen; read liefert die Eingabe für jeden Rechenschritt */
  run(dt: number, read: (c: Car) => Input): void {
    if (!this.live) return;
    this.debt = Math.min(this.debt + dt, 0.12);
    while (this.debt >= DT) {
      this.debt -= DT;
      this.cars.forEach((c, i) => Object.assign(this.prev[i], { x: c.x, z: c.z, h: c.h }));
      const me = this.cars[this.you];
      if (me) {
        const v = read(me), r = (x: number) => Math.round(x * 100) / 100, q = { steer: r(v.steer), gas: r(v.gas), brake: r(v.brake) };
        if (!this.done) me.in = q; if (this.pending.length < 60) this.pending.push({ q: this.q, in: q }); this.q++;
      }
      stepCars(this.track, this.cars, ++this.n * DT < COUNTDOWN);
      this.cars.forEach((c, i) => { this.hits[i] = Math.max(this.hits[i], c.hit); });
      if (me && this.q - this.sent >= 2) { const l = this.pending.filter((p) => p.q >= this.sent).map((p) => [p.in.steer, p.in.gas, p.in.brake]); this.send({ t: "in", k: this.key, q: this.sent, l }); this.sent = this.q; }
    }
    this.err.forEach((e, i) => { const k = Math.exp(-dt * (i === this.you ? 7 : 6)); e.x *= k; e.z *= k; e.h *= k; });
  }
  /** Lage fürs Bild: zwischen zwei Schritten, Korrekturen weich verteilt */
  pose(i: number, out: Pose): Pose {
    const c = this.cars[i], p = this.prev[i], e = this.err[i], t = this.debt / DT;
    out.x = p.x + (c.x - p.x) * t + e.x; out.z = p.z + (c.z - p.z) * t + e.z; out.h = p.h + wrap(c.h - p.h) * t + e.h; return out;
  }
}
