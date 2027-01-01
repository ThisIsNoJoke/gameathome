// src/games/glutwacht/host.ts — Räume, Aufstellung, Wiederverbinden und Nachrichten
import type { Conn, OpenRoom } from "../types";
import { MAX_PLAYERS, MOODS, SIZES, type Mood, type Size } from "./defs";
import { Wilds, type Hand, type Snapshot, type Fresh, type Intro, type Stats } from "./engine";

const AWAY_MS = 3_000; // so lange bleibt die Figur stehen, wenn ein Handy weg ist
const LEAVE_MS = 20_000; // so lange bleibt der Platz in der Aufstellung frei
const EMPTY_MS = 10 * 60_000;

/** So viele Takte mehr als im besten Fall darf ein Bildschirm hinterher sein, bevor Stände ausgelassen werden (0,6 s) */
const SLACK = 12, FAR = 6;
/** Im Stau kommt höchstens jeder so vielte Stand; ohne Lebenszeichen (Seite im Hintergrund) noch seltener */
const SLOWEST = 5, REST = 20, AWAY = 60;
/** So viele Ereignisse (Töne, Funken) werden höchstens nachgeliefert. Entdecktes und Gefälltes geht nie verloren */
const KEEP = 60;
/** Was ein Bildschirm schon hat. got: letzter bestätigter Takt, best: kleinster Rückstand, held: noch nicht Gesendetes */
type Feed = { sent: number; got: number; best: number; pause: number; held: Fresh | null };

type Person = { pid: string; name: string; color: number; on: boolean; offAt: number };
export type LobbyMsg = {
  t: "lobby"; code: string; you: number; boss: boolean; running: boolean; screens: number; size: Size; mood: Mood;
  people: { name: string; color: number; on: boolean }[];
};
export type WorldMsg = { t: "world" } & Intro;
export type StateMsg = { t: "s" } & Snapshot & Fresh & { result?: ResultRow[] };
export type HandMsg = { t: "hand"; buzz: number } & Hand;
export type ResultRow = { name: string; color: number } & Stats;

class Room {
  readonly people: Person[] = [];
  readonly conns = new Map<string, Conn>();
  world: Wilds | null = null;
  size: Size = "mittel";
  mood: Mood = "rau";
  emptyAt = Date.now();
  private hands = new Map<string, string>();
  private readonly feeds = new Map<Conn, Feed>();
  private turn = 0;
  private told = false;

  constructor(readonly code: string, private readonly seed: () => number) {}

  private boss(): Person | undefined { return this.people.find((p) => p.on) ?? this.people[0]; }

  join(c: Conn): void {
    this.conns.set(c.pid, c);
    if (!c.watch) {
      let p = this.people.find((q) => q.pid === c.pid);
      if (!p && this.people.length < MAX_PLAYERS) {
        const used = new Set(this.people.map((q) => q.color));
        p = { pid: c.pid, name: c.name || `Gast ${this.people.length + 1}`, color: [0, 1, 2, 3, 4, 5, 6, 7].find((k) => !used.has(k)) ?? 0, on: true, offAt: 0 };
        this.people.push(p);
      }
      if (p) {
        p.on = true;
        if (c.name) p.name = c.name;
        if (this.world && !this.world.over) this.world.join(p.pid, p.name, p.color);
      }
    }
    this.hands.delete(c.pid);
    this.lobby();
    if (this.world && c.watch) { this.feeds.delete(c); c.send(this.intro()); }
  }
  private intro(): string { const m: WorldMsg = { t: "world", ...this.world!.intro() }; return JSON.stringify(m); }

  leave(c: Conn): void {
    this.feeds.delete(c);
    if (this.conns.get(c.pid) !== c) return; // alte Verbindung nach dem Wiederverbinden
    this.conns.delete(c.pid);
    const p = this.people.find((q) => q.pid === c.pid);
    if (p) { p.on = false; p.offAt = Date.now(); this.world?.input(p.pid, {}); }
    if (!this.conns.size) this.emptyAt = Date.now();
    this.lobby();
  }

  lobby(): void {
    const boss = this.boss(), screens = [...this.conns.values()].filter((c) => c.watch).length;
    for (const c of this.conns.values()) {
      const m: LobbyMsg = {
        t: "lobby", code: this.code, you: this.people.findIndex((p) => p.pid === c.pid), boss: !!boss && boss.pid === c.pid, running: !!this.world, screens, size: this.size, mood: this.mood,
        people: this.people.map(({ name, color, on }) => ({ name, color, on })),
      };
      c.send(JSON.stringify(m));
    }
  }

  receive(c: Conn, raw: string | Uint8Array): void {
    let m: Record<string, unknown>;
    try { m = JSON.parse(typeof raw === "string" ? raw : new TextDecoder().decode(raw)) as Record<string, unknown>; } catch { return; }
    if (!m || typeof m !== "object" || Array.isArray(m)) return;
    if (m.t === "got") {
      const f = this.feeds.get(c), k = m.k as number;
      if (f && Number.isInteger(k) && k > 0 && k <= f.sent) { f.got = Math.max(f.got, k); f.best = Math.min(f.best, f.sent - k); }
      return;
    }
    const me = this.people.find((p) => p.pid === c.pid), lead = c.watch || (!!me && this.boss() === me);
    if (this.world && !this.world.over) {
      if (me && m.t === "in") this.world.input(me.pid, m);
      else if (me && (m.t === "build" || m.t === "upgrade" || m.t === "craft")) {
        const why = this.world[m.t](me.pid, String(m.kind));
        c.send(JSON.stringify({ t: "say", ok: !why, text: why }));
      } else if (me && m.t === "mix") c.send(JSON.stringify({ t: "mixed", ...this.world.mix(me.pid, m.goods) }));
      else if (me && lead && m.t === "stop") this.stop();
      return;
    }
    if (m.t === "color" && me) {
      for (let k = 1; k < 8; k++) { const q = (me.color + k) % 8; if (!this.people.some((p) => p.color === q)) { me.color = q; break; } }
    } else if (!lead) return;
    else if (m.t === "size" && Object.hasOwn(SIZES, String(m.v))) this.size = m.v as Size;
    else if (m.t === "mood" && Object.hasOwn(MOODS, String(m.v))) this.mood = m.v as Mood;
    else if (m.t === "start") return this.start();
    else if (m.t === "stop") return this.stop();
    else return;
    this.lobby();
  }

  private start(): void {
    this.tidy(0);
    if (!this.people.length) return;
    this.world = new Wilds(this.size, this.mood, this.seed(), this.people.length);
    this.told = false;
    this.hands.clear(); this.feeds.clear();
    for (const p of this.people) this.world.join(p.pid, p.name, p.color);
    this.lobby();
    const intro = this.intro();
    for (const c of this.conns.values()) if (c.watch) c.send(intro);
  }
  private stop(): void { this.world = null; this.tidy(LEAVE_MS); this.lobby(); }
  /** Weggegangene räumen ihren Platz */
  private tidy(ms: number): boolean {
    const n = this.people.length;
    for (let i = n - 1; i >= 0; i--) if (!this.people[i].on && Date.now() - this.people[i].offAt >= ms) this.people.splice(i, 1);
    return this.people.length < n;
  }

  /** Kommt ein Bildschirm nicht nach, lässt der Server Stände aus. Sonst fiele er immer weiter zurück */
  private screen(c: Conn, s: StateMsg, fresh: Fresh, text: string): void {
    let f = this.feeds.get(c);
    if (!f) this.feeds.set(c, (f = { sent: s.k - 1, got: 0, best: Infinity, pause: 1, held: null }));
    const behind = s.k - f.got, late = f.got > 0 && behind > Math.min(f.best, FAR) + SLACK;
    f.pause = late ? Math.min(SLOWEST, f.pause + 0.2) : Math.max(1, f.pause - 0.02);
    const h = f.held, all: Fresh = h ? { ev: [...h.ev, ...fresh.ev].slice(-KEEP), news: [...h.news, ...fresh.news].slice(-2), tiles: [...h.tiles, ...fresh.tiles], gone: [...h.gone, ...fresh.gone] } : fresh;
    if (!s.over && s.k - f.sent < (late && behind > AWAY ? REST : Math.floor(f.pause))) { f.held = all; return; }
    c.send(h ? JSON.stringify({ ...s, ...all }) : text);
    f.sent = s.k; f.held = null;
  }

  tick(): void {
    const w = this.world;
    if (!w) { if (this.tidy(LEAVE_MS)) this.lobby(); return; }
    if (this.told) return;
    for (const p of this.people) if (!p.on && Date.now() - p.offAt > AWAY_MS) w.leave(p.pid);
    w.step();
    const fresh = w.flush(), s: StateMsg = { t: "s", ...w.snapshot(), ...fresh };
    if (w.over) { s.result = w.players.map((p) => ({ name: p.name, color: p.color, ...p.stats })); this.told = true; }
    const text = JSON.stringify(s);
    this.turn++;
    for (const c of this.conns.values()) {
      if (c.watch) { this.screen(c, s, fresh, text); continue; }
      const p = w.players.find((q) => q.pid === c.pid);
      if (!p || (this.turn % 3 && !p.buzz && !w.over)) continue;
      const h: HandMsg = { t: "hand", buzz: p.buzz, ...w.hand(p) }, line = JSON.stringify(h);
      p.buzz = 0;
      if (this.hands.get(c.pid) !== line) { this.hands.set(c.pid, line); c.send(line); }
    }
  }
}

export class Rooms {
  private readonly rooms = new Map<string, Room>();
  constructor(private readonly seed: () => number = () => Math.floor(Math.random() * 2 ** 31)) {}
  join(c: Conn): void {
    let r = this.rooms.get(c.room);
    if (!r) this.rooms.set(c.room, (r = new Room(c.room, this.seed)));
    r.join(c);
  }
  leave(c: Conn): void { this.rooms.get(c.room)?.leave(c); }
  receive(c: Conn, data: string | Uint8Array): void { this.rooms.get(c.room)?.receive(c, data); }
  world(code: string): Wilds | null { return this.rooms.get(code)?.world ?? null; }
  tick(): void {
    for (const [code, r] of this.rooms) {
      if (r.conns.size) r.tick();
      else if (Date.now() - r.emptyAt > EMPTY_MS) this.rooms.delete(code);
    }
  }
  open(): OpenRoom[] { return [...this.rooms.values()].filter((r) => r.conns.size).map((r) => ({ code: r.code, players: r.people.filter((p) => p.on).map((p) => p.name), running: !!r.world })); }
}
