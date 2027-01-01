// src/games/asphaltfieber/race.ts — Ein Rennen: Start, Runden, Platzierung, Wertung. Kennt weder Netz noch Browser.
import { driver, type Match, type Seat, type Settings } from "../../kit/rooms";
import { botInput } from "./bots";
import { type Car, DT, type Input, makeCar, putOn, stepCars } from "./physics";
import { STOCK } from "./cars";
import { clamp, getTrack, type Track } from "./track";

/** Kommt so viele Schritte nichts vom Handy (lädt noch, gesperrt, Funkloch), hält ein Computer das Auto auf der Strecke */
const QUIET = 45;
/** Sekunden vor dem Start: Kamerafahrt, dann fünf rote Lampen */
export const COUNTDOWN = 7;
/** Nach dem Sieger haben die anderen so lange Zeit */
const AFTER = 35;
type Racer = {
  car: Car; queue: Input[]; client: string; ack: number;
  /** Zurückgelegter Weg ab der Startlinie, lap: beendete Runden */
  way: number; lap: number; lapAt: number; best: number; time: number; rank: number; stuck: number;
  /** Schritte ohne Nachricht vom Handy */
  quiet: number;
};
/** Ereignisse: [Art, Platz, Wert] — lap: Rundenzeit, fast: schnellste Runde, done: Platzierung, hit: Wucht, back: zurückgesetzt */
export type Ev = [string, number, number];
export type Snap = {
  /** Schritte seit Beginn; Startzeit ist n / 60 - COUNTDOWN */
  n: number; over: boolean;
  /** Je Auto: x z h u v r st i  Lenkung Gas Bremse  help Runde Weg Platz Zeit Beste ack */
  c: number[][]; ev: Ev[];
};
export type Intro = { track: string; laps: number; seats: { name: string; color: number; bot: number; /** Nummer in CARS */ car: number }[] };
const round = (v: number, q: number) => Math.round(v * q) / q;

export class Race implements Match {
  readonly track: Track;
  readonly laps: number;
  readonly racers: Racer[];
  over = false;
  n = 0;
  private ev: Ev[] = [];
  private finished = 0; private firstAt = Infinity; private fastest = Infinity; private last = 0; private debt = 0;

  /** Auto je Platz, für das ganze Rennen fest */
  private readonly models: number[];

  /** clock: Millisekunden; null rechnet je Aufruf genau zwei Schritte (Tests). pick: Wahl eines Menschen, sonst der Reihe nach */
  constructor(private readonly seats: readonly Seat[], private readonly settings: Settings, private readonly clock: (() => number) | null = () => performance.now(), pick: (pid: string) => number | undefined = () => undefined) {
    this.models = seats.map((s, i) => (s.pid ? pick(s.pid) : undefined) ?? i % STOCK);
    this.track = getTrack(settings.track); this.laps = Number(settings.laps) || 3;
    // Menschen starten hinten, damit es etwas zu überholen gibt
    const order = seats.map((s, i) => ({ i, k: s.pid ? 100 + i : -s.bot * 10 + i })).sort((a, b) => a.k - b.k).map((o) => o.i);
    this.racers = seats.map((_, i) => {
      const g = order.indexOf(i), s = this.track.length - 9 - g * 8;
      return { car: makeCar(this.track, s, g % 2 ? 2.7 : -2.7), queue: [], client: "", ack: 0, way: s - this.track.length, lap: 0, lapAt: 0, best: 0, time: 0, rank: g + 1, stuck: 0, quiet: 0 };
    });
  }
  get time(): number { return this.n * DT - COUNTDOWN; }

  input(seat: number, m: Record<string, unknown>): void {
    const r = this.racers[seat];
    if (!r) return;
    if (m.back === true) { if (!r.time && this.time > 1) this.back(seat); return; }
    if (typeof m.k !== "string" || !Number.isSafeInteger(m.q) || !Array.isArray(m.l) || m.l.length > 40) return;
    if (r.client !== m.k) { r.client = m.k.slice(0, 12); r.queue = []; r.ack = m.q as number; }
    const num = (v: unknown, lo: number) => (typeof v === "number" && Number.isFinite(v) ? clamp(v, lo, 1) : 0);
    for (const q of m.l) if (Array.isArray(q)) r.queue.push({ steer: num(q[0], -1), gas: num(q[1], 0), brake: num(q[2], 0) });
  }
  private back(i: number): void {
    const r = this.racers[i], t = this.track;
    // Nicht in ein anderes Auto setzen
    let d = 0;
    for (const x of [0, 3, -3]) if (!this.racers.some((o) => o !== r && Math.abs(o.car.s - r.car.s) < 7 && Math.abs(o.car.d - x) < 2.6)) { d = x; break; }
    putOn(t, r.car, r.car.s, d); r.car.u = 8; r.stuck = 0; this.ev.push(["back", i, 0]);
  }

  step(): void {
    let k = 2;
    if (this.clock) {
      const now = this.clock();
      this.debt = Math.min(this.debt + (this.last ? now - this.last : 1000 / 30) / 1000, 0.25); this.last = now;
      k = Math.floor(this.debt / DT + 1e-6); this.debt -= k * DT;
    }
    while (k--) this.tick();
  }
  private tick(): void {
    const cars = this.racers.map((r) => r.car), t = this.track;
    this.n++;
    this.racers.forEach((r, i) => {
      const s = this.seats[i], bot = s.bot || (r.time ? 2 : driver(s)) || (r.quiet > QUIET && !r.queue.length ? 1 : 0);
      r.quiet = r.queue.length ? 0 : r.quiet + 1;
      if (r.queue.length) {
        // Zu viel auf Vorrat heißt Verzögerung: Überzähliges fallen lassen, das Handy gleicht sich an
        while (r.queue.length > 7) { r.queue.shift(); r.ack++; }
        const q = r.queue.shift()!; r.ack++;
        if (!bot) r.car.in = q;
      }
      if (bot) r.car.in = r.time ? this.cool(cars, i) : botInput(t, cars, i, bot, this.time);
    });
    stepCars(t, cars, this.time < 0);
    if (this.time < 0) return;
    for (const [i, r] of this.racers.entries()) this.progress(r, i);
    const lead = [...this.racers].sort((a, b) => (a.time && b.time ? a.time - b.time : a.time ? -1 : b.time ? 1 : b.way - a.way));
    lead.forEach((r, k) => { r.rank = k + 1; });
    for (const [i, r] of this.racers.entries()) {
      const gap = lead[0].way - r.way;
      r.car.help = this.settings.help === "aus" ? 0 : round(clamp((gap - 25) / 1600, 0, 0.12) * (this.seats[i].bot ? 0.4 : 1), 1000);
    }
    const people = this.racers.filter((_, i) => this.seats[i].pid && this.seats[i].on);
    if (!this.over && (this.racers.every((r) => r.time) || (people.length > 0 && people.every((r) => r.time)) || this.time > this.firstAt + AFTER)) this.over = true;
  }
  /** Auslaufrunde */
  private cool(cars: Car[], i: number): Input { const q = botInput(this.track, cars, i, 1, this.time); return cars[i].u > 38 ? { ...q, gas: 0 } : { ...q, gas: q.gas * 0.7 }; }

  private progress(r: Racer, i: number): void {
    const L = this.track.length, c = r.car;
    // Weg fortschreiben: Unterschied zur letzten Lage, über die Startlinie hinweg richtig gerechnet
    const d = ((((c.s - r.way) % L) + 1.5 * L) % L) - L / 2;
    r.way += d;
    if (c.hit > 2.5) this.ev.push(["hit", i, round(c.hit, 10)]);
    if (r.time) return;
    if (r.way >= (r.lap + 1) * L) {
      const lap = this.time - r.lapAt; r.lap++; r.lapAt = this.time;
      if (!r.best || lap < r.best) r.best = lap;
      this.ev.push(["lap", i, round(lap, 1000)]);
      if (lap < this.fastest) { this.fastest = lap; if (r.lap > 1) this.ev.push(["fast", i, round(lap, 1000)]); }
      if (r.lap >= this.laps) { r.time = this.time; this.finished++; this.firstAt = Math.min(this.firstAt, this.time); this.ev.push(["done", i, this.finished]); }
    }
    const wants = c.in.gas > 0.3 || c.in.brake > 0.3;
    r.stuck = Math.abs(c.u) < 2 && wants ? r.stuck + DT : 0;
    if (r.stuck > 3.5) this.back(i);
  }

  intro(): Intro { return { track: this.track.id, laps: this.laps, seats: this.seats.map((s, i) => ({ name: s.name, color: s.color, bot: s.bot, car: this.models[i] })) }; }
  snapshot(): Snap {
    const c = this.racers.map((r) => { const q = r.car; return [round(q.x, 1e3), round(q.z, 1e3), round(q.h, 1e4), round(q.u, 1e3), round(q.v, 1e3), round(q.r, 1e4), round(q.st, 1e3), q.i,
      round(q.in.steer, 100), round(q.in.gas, 100), round(q.in.brake, 100), q.help, r.lap, round(r.way, 10), r.rank, round(r.time, 1e3), round(r.best, 1e3), r.ack]; });
    const ev = this.ev; this.ev = [];
    return { n: this.n, over: this.over, c, ev };
  }
}
