// src/kit/rooms.ts — GEMEINSAM. Räume für kleine Echtzeitspiele: Aufstellung, Computer, Wiederverbinden.
// Ein Spiel liefert nur Regeln (Rules) und eine Partie (Match). Alle sehen dasselbe, geheim ist hier nichts.
import type { Conn, GameModule, OpenRoom } from "../games/types";
import { diff, frame, type Wire } from "./delta";

export type Level = 0 | 1 | 2 | 3;
export type Seat = { pid: string | null; name: string; color: number; team: number; bot: Level; on: boolean; offAt: number; /** Verbunden, aber nicht dabei: Handy gesperrt oder es antwortet nicht */ away?: boolean };
export type Option = { key: string; label: string; values: { v: string; label: string }[]; standard: string; /** Schieberegler statt Knöpfe, für viele Werte der Reihe nach */ slider?: boolean };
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
  /** Eigenes Binärformat für Änderungen statt JSON. Der Client braucht dann dasselbe patch in Setup */
  wire?: Wire<any>;
  /** Kommt ein Gerät nicht nach, darf der Server Stände auslassen. Dafür muss jeder Stand für sich vollständig sein; nur die Liste ev wird gesammelt */
  skips?: boolean;
};
export type LobbyMsg = {
  t: "lobby"; code: string; you: number; boss: boolean; running: boolean; teams: boolean; /** Anzahl der Teams */ sides: number; max: number;
  seats: { name: string; color: number; team: number; bot: Level; on: boolean }[]; options: Option[]; settings: Settings; error: string;
};

const LEAVE_MS = 15_000;
const BOT_AFTER_MS = 2_000;
const EMPTY_MS = 5 * 60_000;
/** So viele Takte mehr als im besten Fall dürfen unterwegs sein, bevor Stände ausgelassen werden. Kurze Aussetzer im WLAN (bis etwa 0,5 s) sollen nicht zählen, dort würde Auslassen nur schaden */
const SLACK = 12;
/** Höchstens so viel Rückstand gilt als normale Laufzeit. Sonst bliebe, wer schon mit Stau einsteigt, für immer hinten */
const FAR = 6;
/** Nach einem Stau kommt vorerst nur jeder so vielte Stand, dann vorsichtig wieder mehr */
const SLOWEST = 5;
/** Ohne Bestätigung (Handy gesperrt, Seite im Hintergrund) kommt nach AWAY Takten nur noch jeder so vielte Stand */
const REST = 20, AWAY = 60;
/** So viele Ereignisse werden für ein langsames Gerät höchstens aufgehoben */
const KEEP = 150;
export const COLORS = 8;
/** Was eine Verbindung schon hat. base: letzter gesendeter Stand, got: letzter bestätigter Takt, best: kleinster Rückstand bisher */
type Feed = { base: object; sent: number; got: number; best: number; /** Takte zwischen zwei Ständen, wächst im Stau */ pause: number; missed: unknown[] };

/** 0 = Mensch steuert selbst. Wer länger weg ist, wird vom Computer vertreten */
export const driver = (s: Seat, now = Date.now()): Level => s.bot || ((!s.on || s.away) && now - s.offAt > BOT_AFTER_MS ? 2 : 0);

class Room {
  readonly seats: Seat[] = [];
  readonly conns = new Map<string, Conn>();
  readonly settings: Settings;
  match: Match | null = null;
  emptyAt = Date.now();
  private error = "";
  /** Taktnummer der Partie: Daran erkennen die Geräte, wann ein Stand dran ist */
  private n = 0;
  /** Diese Verbindungen haben schon einen Stand, ihnen genügt die Änderung */
  private readonly fed = new Map<Conn, Feed>();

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
  boss(): Seat | undefined { return this.seats.find((s) => s.pid && s.on && !s.away) ?? this.seats.find((s) => s.pid && s.on) ?? this.seats.find((s) => s.pid); }

  join(c: Conn): void {
    this.conns.set(c.pid, c);
    let seat = this.seats.find((s) => s.pid === c.pid);
    if (seat) { seat.on = true; seat.away = false; if (c.name) seat.name = c.name; }
    else if (!c.watch) {
      // Menschen übernehmen den Platz eines Computers, auch mitten in der Partie, und zwar im Team mit weniger Menschen
      const team = this.smallest(this.people());
      seat = this.seats.find((s) => s.bot && s.team === team) ?? this.seats.find((s) => s.bot);
      const name = c.name || `Spieler ${this.people().length + 1}`;
      if (seat) Object.assign(seat, { pid: c.pid, name, bot: 0, on: true, away: false });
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

  /** Antwortet nicht oder Handy gesperrt: Der Computer vertritt, der Platz bleibt */
  away(c: Conn, on: boolean): void {
    const s = this.conns.get(c.pid) === c && this.seats.find((q) => q.pid === c.pid);
    if (!s) return;
    s.away = on;
    if (on) s.offAt = Date.now();
    this.lobby();
  }

  lobby(): void {
    const boss = this.boss();
    for (const c of this.conns.values()) {
      const msg: LobbyMsg = {
        t: "lobby", code: this.code, you: this.seats.findIndex((s) => s.pid === c.pid), boss: !!boss && boss.pid === c.pid, running: !!this.match,
        teams: !!this.rules.teams, sides: this.sides(), max: this.rules.maxSeats, options: this.rules.options, settings: this.settings, error: this.error,
        seats: this.seats.map(({ name, color, team, bot, on, away }) => ({ name, color, team, bot, on: on && !away })),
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
    // Das Gerät hat den Faden verloren: von vorn, der nächste Stand kommt dann vollständig
    if (m.t === "sync") { this.fed.delete(c); this.lobby(); if (this.match) c.send(this.opening()); return; }
    const f = this.fed.get(c), got = m.got as number;
    if (f && Number.isInteger(got) && got > 0 && got <= this.n) { f.got = Math.max(f.got, got); f.best = Math.min(f.best, this.n - got); }
    if (m.t === "got") return;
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
    this.n = 0; this.fed.clear();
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
    const s = this.match.snapshot() as { ev?: unknown[] }, n = ++this.n, wire = this.rules.wire;
    let full = "";
    // Fast alle haben denselben letzten Stand, für sie wird nur einmal gerechnet
    const parts = new Map<object, string | Uint8Array>();
    for (const c of this.conns.values()) {
      const f = this.fed.get(c);
      if (!f) { c.send((full ||= JSON.stringify({ t: "s", n, s }))); this.fed.set(c, { base: s, sent: n, got: 0, best: Infinity, pause: 1, missed: [] }); continue; }
      // Mehr zu schicken, als durch die Leitung passt, ließe den Rückstand immer weiter wachsen
      const late = f.got > 0 && n - f.got > Math.min(f.best, FAR) + SLACK;
      f.pause = late ? Math.min(SLOWEST, f.pause + 0.2) : Math.max(1, f.pause - 0.02);
      if (this.rules.skips && n - f.sent < (late && n - f.got > AWAY ? REST : Math.floor(f.pause))) { f.missed = [...f.missed, ...(s.ev ?? [])].slice(-KEEP); continue; }
      const now = f.missed.length ? { ...s, ev: [...f.missed, ...(s.ev ?? [])] } : s;
      let part = now === s ? parts.get(f.base) : undefined;
      if (part === undefined) { part = wire ? frame(n, wire.diff(f.base, now)) : JSON.stringify({ t: "d", n, d: diff(f.base, now) }); if (now === s) parts.set(f.base, part); }
      c.send(part);
      f.base = now; f.sent = n; f.missed = [];
    }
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
    away(c, on) { rooms.get(c.room)?.away(c, on); },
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
