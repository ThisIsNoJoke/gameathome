// src/kit/rooms.ts — GEMEINSAM. Räume für kleine Echtzeitspiele: Aufstellung, Computer, Wiederverbinden.
// Ein Spiel liefert nur Regeln (Rules) und eine Partie (Match). Alle sehen dasselbe, geheim ist hier nichts.
import type { Conn, GameModule, OpenRoom } from "../games/types";
import { diff } from "./delta";

export type Level = 0 | 1 | 2 | 3;
export type Seat = { pid: string | null; name: string; color: number; team: number; bot: Level; on: boolean; offAt: number };
export type Option = { key: string; label: string; values: { v: string; label: string }[]; standard: string };
export type Settings = Record<string, string>;

export interface Match {
  /** Partie entschieden: Der Spielleiter darf neu starten */
  readonly over: boolean;
  step(): void;
  input(seat: number, msg: Record<string, unknown>): void;
  /** Alles, was ein Gerät beim Einstieg wissen muss */
  intro(): object;
  /** Stand nach jedem Takt, immer vollständig und jedes Mal neu gebaut. Übertragen wird nur, was sich geändert hat (delta.ts) */
  snapshot(): object;
}
export type Rules = {
  id: string; title: string; tagline: string; tickRate: number;
  maxSeats: number;
  /** Zwei Teams oder jeder gegen jeden. Mit Funktion: so viele Teams (2 bis 4), wie die Einstellungen vorgeben */
  teams: boolean | ((settings: Settings) => number);
  /** So viele Plätze sind beim Öffnen eines Raums besetzt, den Rest füllen Computer */
  fill: number;
  botNames: string[];
  options: Option[];
  create(seats: readonly Seat[], settings: Settings): Match;
};
export type LobbyMsg = {
  t: "lobby"; code: string; you: number; boss: boolean; running: boolean; teams: boolean; /** Anzahl der Teams */ sides: number; max: number;
  seats: { name: string; color: number; team: number; bot: Level; on: boolean }[]; options: Option[]; settings: Settings; error: string;
};

const LEAVE_MS = 15_000;
const BOT_AFTER_MS = 2_000;
const EMPTY_MS = 5 * 60_000;
export const COLORS = 8;

/** 0 = Mensch steuert selbst. Wer länger weg ist, wird vom Computer vertreten */
export const driver = (s: Seat, now = Date.now()): Level => s.bot || (!s.on && now - s.offAt > BOT_AFTER_MS ? 2 : 0);

class Room {
  readonly seats: Seat[] = [];
  readonly conns = new Map<string, Conn>();
  readonly settings: Settings;
  match: Match | null = null;
  emptyAt = Date.now();
  private error = "";
  /** Taktnummer der Partie: Daran erkennen die Geräte, wann ein Stand dran ist */
  private n = 0;
  private last: object | null = null;
  /** Diese Verbindungen haben den letzten Stand schon, ihnen genügt die Änderung */
  private readonly fed = new Set<Conn>();

  constructor(readonly code: string, private readonly rules: Rules) {
    this.settings = Object.fromEntries(rules.options.map((o) => [o.key, o.standard]));
    for (let i = 0; i < rules.fill; i++) this.addBot(i % this.sides());
  }
  private sides(): number { const t = this.rules.teams; return typeof t === "function" ? t(this.settings) : 2; }
  /** Team mit den wenigsten Plätzen */
  private smallest(list: readonly Seat[]): number { const n = Array.from({ length: this.sides() }, (_, t) => list.filter((s) => s.team === t).length); return n.indexOf(Math.min(...n)); }
  /** Andere Anzahl Teams: alle neu verteilen, erst die Menschen, dann die Computer, und auf gleich große Teams auffüllen */
  private regroup(): void {
    const done: Seat[] = [];
    for (const s of [...this.seats].sort((a, b) => Number(!a.pid) - Number(!b.pid))) { s.team = this.smallest(done); done.push(s); }
    if (this.seats.some((s) => s.bot)) while (this.seats.length % this.sides() && this.seats.length < this.rules.maxSeats) this.addBot(this.smallest(this.seats));
  }

  private free<T extends "color">(key: T, n: number): number {
    for (let i = 0; i < n; i++) if (!this.seats.some((s) => s[key] === i)) return i;
    return 0;
  }
  private people(team?: number): Seat[] { return this.seats.filter((s) => s.pid && (team === undefined || s.team === team)); }
  private addBot(team: number): void {
    if (this.seats.length >= this.rules.maxSeats) return;
    const name = this.rules.botNames.find((n) => !this.seats.some((s) => s.name === n)) ?? "Computer";
    this.seats.push({ pid: null, name, color: this.free("color", COLORS), team, bot: 2, on: true, offAt: 0 });
  }
  boss(): Seat | undefined { return this.seats.find((s) => s.pid && s.on) ?? this.seats.find((s) => s.pid); }

  join(c: Conn): void {
    this.conns.set(c.pid, c);
    let seat = this.seats.find((s) => s.pid === c.pid);
    if (seat) { seat.on = true; if (c.name) seat.name = c.name; }
    else if (!c.watch) {
      // Menschen übernehmen den Platz eines Computers, auch mitten in der Partie, und zwar im Team mit weniger Menschen
      const team = this.smallest(this.people());
      seat = this.seats.find((s) => s.bot && s.team === team) ?? this.seats.find((s) => s.bot);
      const name = c.name || `Spieler ${this.people().length + 1}`;
      if (seat) Object.assign(seat, { pid: c.pid, name, bot: 0, on: true });
      else if (!this.match && this.seats.length < this.rules.maxSeats) this.seats.push({ pid: c.pid, name, color: this.free("color", COLORS), team, bot: 0, on: true, offAt: 0 });
    }
    this.lobby();
    if (this.match) c.send(this.opening());
  }

  leave(c: Conn): void {
    this.fed.delete(c);
    if (this.conns.get(c.pid) !== c) return; // alte Verbindung eines Reconnects
    this.conns.delete(c.pid);
    const s = this.seats.find((q) => q.pid === c.pid);
    if (s) { s.on = false; s.offAt = Date.now(); }
    if (!this.conns.size) this.emptyAt = Date.now();
    this.lobby();
  }

  lobby(): void {
    const boss = this.boss();
    for (const c of this.conns.values()) {
      const msg: LobbyMsg = {
        t: "lobby", code: this.code, you: this.seats.findIndex((s) => s.pid === c.pid), boss: !!boss && boss.pid === c.pid, running: !!this.match,
        teams: !!this.rules.teams, sides: this.sides(), max: this.rules.maxSeats, options: this.rules.options, settings: this.settings, error: this.error,
        seats: this.seats.map(({ name, color, team, bot, on }) => ({ name, color, team, bot, on })),
      };
      c.send(JSON.stringify(msg));
    }
    this.error = "";
  }
  private opening(): string { return JSON.stringify({ t: "start", ms: 1000 / this.rules.tickRate, ...this.match!.intro() }); }

  receive(c: Conn, raw: string | Uint8Array): void {
    let m: Record<string, unknown>;
    try { m = JSON.parse(typeof raw === "string" ? raw : new TextDecoder().decode(raw)) as Record<string, unknown>; } catch { return; }
    if (!m || typeof m !== "object" || Array.isArray(m)) return;
    if (m.t === "ping") return c.send(JSON.stringify({ t: "pong", at: Number(m.at) || 0 }));
    const i = this.seats.findIndex((s) => s.pid === c.pid), me = this.seats[i], boss = !!me && this.boss() === me;
    if (this.match) {
      if (me && m.t === "in") this.match.input(i, m);
      if (boss && this.match.over && m.t === "again") this.start();
      if (boss && m.t === "lobby") this.stop();
      return;
    }
    if (!me) return;
    const n = Number(m.i), other = this.seats[n], side = Number.isInteger(m.team) && (m.team as number) > 0 && (m.team as number) < this.sides() ? (m.team as number) : 0;
    if (m.t === "color") { for (let k = 1; k < COLORS; k++) { const q = (me.color + k) % COLORS; if (!this.seats.some((s) => s.color === q)) { me.color = q; break; } } }
    else if (m.t === "team") me.team = side;
    else if (!boss) return;
    else if (m.t === "bot+") this.addBot(side);
    else if (m.t === "bot" && other?.bot) other.bot = ((other.bot % 3) + 1) as Level;
    else if (m.t === "move" && other) other.team = (other.team + 1) % this.sides();
    else if (m.t === "kick" && other && other !== me) this.seats.splice(n, 1);
    else if (m.t === "set") {
      const o = this.rules.options.find((q) => q.key === m.key);
      const was = this.sides();
      if (o?.values.some((v) => v.v === m.v)) this.settings[o.key] = m.v as string;
      if (this.sides() !== was) this.regroup();
    } else if (m.t === "start") return this.start();
    this.lobby();
  }

  private start(): void {
    if (this.match) { this.match = null; this.seatWaiting(); }
    this.tidy(0);
    // Fehlt ein Gegner, springen Computer ein
    const all = Array.from({ length: this.sides() }, (_, t) => t);
    if (this.rules.teams) { for (const t of all) if (!this.seats.some((s) => s.team === t)) this.addBot(t); }
    else while (this.seats.length < 2) this.addBot(0);
    if (this.rules.teams && all.some((t) => !this.seats.some((s) => s.team === t))) { this.error = "Ein Team ist leer. Jemand muss wechseln."; return this.lobby(); }
    this.match = this.rules.create(this.seats, this.settings);
    this.n = 0; this.last = null; this.fed.clear();
    this.lobby();
    for (const c of this.conns.values()) c.send(this.opening());
  }
  private stop(): void {
    this.match = null;
    this.seatWaiting();
    this.lobby();
  }
  /** Wer während der Partie keinen Platz mehr bekam, darf jetzt mitspielen */
  private seatWaiting(): void {
    for (const c of [...this.conns.values()]) if (!c.watch && !this.seats.some((s) => s.pid === c.pid)) this.join(c);
  }
  /** Weggegangene räumen ihren Platz */
  private tidy(ms: number): boolean {
    const gone = this.seats.filter((s) => s.pid && !s.on && Date.now() - s.offAt >= ms);
    for (const s of gone) this.seats.splice(this.seats.indexOf(s), 1);
    return gone.length > 0;
  }

  tick(): void {
    if (!this.match) { if (this.tidy(LEAVE_MS)) this.lobby(); return; }
    this.match.step();
    const s = this.match.snapshot(), n = ++this.n;
    let full = "", part = "";
    for (const c of this.conns.values()) {
      if (this.last && this.fed.has(c)) c.send((part ||= JSON.stringify({ t: "d", n, d: diff(this.last, s) })));
      else { c.send((full ||= JSON.stringify({ t: "s", n, s }))); this.fed.add(c); }
    }
    this.last = s;
  }
}

export function arcade(rules: Rules): GameModule {
  const rooms = new Map<string, Room>();
  return {
    id: rules.id, title: rules.title, tagline: rules.tagline, ready: true, tickMs: 1000 / rules.tickRate,
    open(c) {
      let r = rooms.get(c.room);
      if (!r) rooms.set(c.room, (r = new Room(c.room, rules)));
      r.join(c);
    },
    message(c, data) { rooms.get(c.room)?.receive(c, data); },
    close(c) { rooms.get(c.room)?.leave(c); },
    tick() {
      for (const [code, r] of rooms) {
        if (r.conns.size) r.tick();
        else if (Date.now() - r.emptyAt > EMPTY_MS) rooms.delete(code);
      }
    },
    rooms: (): OpenRoom[] => [...rooms.values()].filter((r) => r.conns.size).map((r) => ({ code: r.code, players: r.seats.filter((s) => s.pid).map((s) => s.name), running: !!r.match })),
  };
}
