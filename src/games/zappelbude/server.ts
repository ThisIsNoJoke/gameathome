// src/games/zappelbude/server.ts — Räume, Ablauf und Wertung. Die Bühne (watch=1) spielt Musik und zeigt den Tanz, die Handys melden Bewegungen.
import type { Conn, GameModule, OpenRoom } from "../types";
import { choreograph, grade, judge, MAX_POINTS, MOVE, tapTempo, TAPS, worth, type Bar, type Gesture, type Grade, type Level } from "./choreo";
import { isDancer, type DancerId } from "./dancers";
import { startHttps } from "./https";
import { SONG, SONGS } from "./songs";

export const MAX_PLAYERS = 8;
const LEAVE_MS = 15_000, EMPTY_MS = 5 * 60_000, LOAD_MS = 30_000, LEAD_MS = 4_000, LATE_MS = 350, EXTERN_BARS = 34;

type Player = {
  pid: string; name: string; color: number; mode: "touch" | "motion"; on: boolean; offAt: number;
  points: number; last: Grade | null; grades: number[]; gestures: { at: number; k: "v" | "h"; p: number }[];
  /** Eigenheit von Handy und Mensch: kommt im Schnitt so viele ms zu spät */
  bias: number; quality: number;
};
export type Run = { song: string; title: string; startAt: number; bpm: number; bars: Bar[] };
export type FileSong = { name: string; bpm: number; first: number; bars: number };
export type Phase = "lobby" | "tap" | "load" | "play" | "result";
export type State = {
  t: "state"; code: string; phase: Phase; you: number; boss: boolean; speaker: boolean; stage: "keine" | "stumm" | "bereit";
  song: string; level: Level; dancer: DancerId; file: FileSong | null; taps: number; error: string; run: Run | null;
  players: { name: string; color: number; on: boolean; mode: string; points: number; last: Grade | null; grades: number[] }[];
};
export type RateMsg = { t: "rate"; bar: number; r: { points: number; last: Grade }[] };

const num = (v: unknown, lo: number, hi: number): number | null => (typeof v === "number" && v >= lo && v <= hi ? v : null);

class Room {
  readonly players: Player[] = [];
  readonly conns = new Map<string, Conn>();
  private readonly audio = new Set<Conn>();
  phase: Phase = "lobby";
  private song = SONGS[0].id;
  private level: Level = 0;
  private dancer: DancerId = "auto";
  private file: (FileSong & { from: Conn }) | null = null;
  private taps: number[] = [];
  private run: Run | null = null;
  private judged = 0;
  private loadUntil = 0;
  private error = "";
  emptyAt = Date.now();

  constructor(readonly code: string) {}

  private boss(): Player | undefined { return this.players.find((p) => p.on) ?? this.players[0]; }
  /** Genau eine Bühne macht Musik, weitere Bildschirme zeigen nur das Bild */
  private speaker(): Conn | undefined {
    const stages = [...this.conns.values()].filter((c) => c.watch), ready = stages.filter((c) => this.audio.has(c));
    return ready.find((c) => c === this.file?.from) ?? ready[0] ?? stages[0];
  }

  join(c: Conn): void {
    const old = this.conns.get(c.pid);
    if (old) this.audio.delete(old);
    this.conns.set(c.pid, c);
    const p = this.players.find((q) => q.pid === c.pid);
    if (p) { p.on = true; if (c.name) p.name = c.name; }
    else if (!c.watch) this.seat(c);
    this.sync();
  }
  private seat(c: Conn): void {
    if (this.players.length >= MAX_PLAYERS) return;
    const color = Array.from({ length: MAX_PLAYERS }, (_, i) => i).find((i) => !this.players.some((p) => p.color === i)) ?? 0;
    this.players.push({ pid: c.pid, name: c.name || `Tänzer ${this.players.length + 1}`, color, mode: "touch", on: true, offAt: 0, points: 0, last: null, grades: [0, 0, 0, 0], gestures: [], bias: 0, quality: 0 });
  }
  leave(c: Conn): void {
    this.audio.delete(c);
    if (this.file?.from === c) this.dropFile();
    if (this.conns.get(c.pid) !== c) return; // alte Verbindung eines Reconnects
    this.conns.delete(c.pid);
    const p = this.players.find((q) => q.pid === c.pid);
    if (p) { p.on = false; p.offAt = Date.now(); }
    if (!this.conns.size) this.emptyAt = Date.now();
    this.sync();
  }
  private dropFile(): void {
    this.file = null;
    if (this.song !== "datei") return;
    this.song = SONGS[0].id;
    if (this.phase === "play" || this.phase === "load") this.toLobby("Der Bildschirm mit der Musikdatei ist weg.");
  }
  private toLobby(error = ""): void { this.phase = "lobby"; this.run = null; this.taps = []; this.error = error; this.tidy(LEAVE_MS); }

  sync(): void {
    const speaker = this.speaker(), boss = this.boss();
    const file = this.file && { name: this.file.name, bpm: this.file.bpm, first: this.file.first, bars: this.file.bars };
    const players = this.players.map(({ name, color, on, mode, points, last, grades }) => ({ name, color, on, mode, points: Math.round(points), last, grades }));
    for (const c of this.conns.values()) {
      const s: State = {
        t: "state", code: this.code, phase: this.phase, you: this.players.findIndex((p) => p.pid === c.pid), boss: !!boss && boss.pid === c.pid,
        speaker: c === speaker, stage: !speaker ? "keine" : this.audio.has(speaker) ? "bereit" : "stumm",
        song: this.song, level: this.level, dancer: this.dancer, file, taps: this.taps.length, error: this.error, run: this.run, players,
      };
      c.send(JSON.stringify(s));
    }
  }

  receive(c: Conn, raw: string | Uint8Array): void {
    let m: Record<string, unknown>;
    try { m = JSON.parse(typeof raw === "string" ? raw : new TextDecoder().decode(raw)) as Record<string, unknown>; } catch { return; }
    if (!m || typeof m !== "object" || Array.isArray(m)) return;
    if (m.t === "ping") return c.send(JSON.stringify({ t: "pong", c: num(m.c, 0, 1e15) ?? 0, s: Date.now() }));
    if (c.watch) return this.fromStage(c, m);
    const me = this.players.find((p) => p.pid === c.pid);
    if (!me) return;
    const now = Date.now();
    if (m.t === "g") {
      const at = num(m.at, now - 2_000, now + 250), p = num(m.p, 0, 1);
      if (this.phase === "play" && at !== null && p !== null && (m.k === "v" || m.k === "h") && me.gestures.length < 80) me.gestures.push({ at, k: m.k, p });
      return;
    }
    if (m.t === "mode" && (m.v === "touch" || m.v === "motion")) { me.mode = m.v; me.bias = 0; return this.sync(); }
    if (m.t === "https") return void startHttps().then((port) => c.send(JSON.stringify({ t: "https", port })));
    if (me === this.boss()) this.fromBoss(m);
  }

  private fromStage(c: Conn, m: Record<string, unknown>): void {
    if (m.t === "audio") { if (m.on === true) this.audio.add(c); else this.audio.delete(c); }
    else if (m.t === "file" && this.phase !== "play" && this.phase !== "load" && this.audio.has(c)) {
      const bpm = num(m.bpm, 60, 200), first = num(m.first, 0, 600), bars = num(m.bars, 8, 120);
      if (bpm === null || first === null || bars === null || typeof m.name !== "string") return;
      this.file = { name: m.name.slice(0, 60), bpm, first, bars: Math.floor(bars), from: c };
      if (this.phase === "tap") this.toLobby();
      this.song = "datei";
    }
    else if (m.t === "ready" && this.phase === "load" && c === this.speaker() && m.song === this.song) return this.play(Date.now() + LEAD_MS);
    else if (this.players.length && (m.t === "song" || m.t === "level" || m.t === "dancer" || m.t === "start" || m.t === "lobby")) return this.fromBoss(m); // Bühne steht im selben Zimmer
    else return;
    this.sync();
  }

  private fromBoss(m: Record<string, unknown>): void {
    this.error = "";
    if (m.t === "lobby" && this.phase !== "lobby") this.toLobby();
    else if (m.t === "tap" && this.phase === "tap") return this.tap(num(m.at, Date.now() - 2_000, Date.now() + 250));
    else if (this.phase === "lobby" || this.phase === "result") {
      if (m.t === "song" && typeof m.v === "string" && (SONG.has(m.v) || m.v === "extern" || (m.v === "datei" && this.file))) { this.song = m.v; if (this.phase === "result") this.toLobby(); }
      else if (m.t === "level" && (m.v === 0 || m.v === 1 || m.v === 2)) this.level = m.v;
      else if (m.t === "dancer" && isDancer(m.v)) this.dancer = m.v;
      else if (m.t === "start") return this.start();
    }
    this.sync();
  }

  private start(): void {
    this.tidy(0);
    this.run = null; this.taps = [];
    if (this.song === "extern") this.phase = "tap";
    else if (!this.speaker() || !this.audio.has(this.speaker()!)) { this.phase = "lobby"; this.error = this.speaker() ? "Tippt einmal auf den Bildschirm, damit er Ton machen darf." : "Es fehlt ein Bildschirm, der die Musik spielt."; }
    else { this.phase = "load"; this.loadUntil = Date.now() + LOAD_MS; }
    this.sync();
  }
  private tap(at: number | null): void {
    if (at === null) return;
    const last = this.taps.at(-1);
    if (last !== undefined && at - last < 150) return;
    if (last !== undefined && at - last > 1_600) this.taps = []; // Pause: von vorn
    this.taps.push(at);
    if (this.taps.length < TAPS) return this.sync();
    const beat = tapTempo(this.taps);
    this.taps = [];
    if (!beat) { this.error = "Das war zu ungleichmäßig. Noch einmal, ganz ruhig auf jeden Schlag."; return this.sync(); }
    // Der erste Tipper gilt als „Eins“, der Tanz beginnt auf einem Taktanfang
    const bar = 240_000 / beat.bpm;
    this.play(beat.first + Math.ceil((Date.now() + LEAD_MS - beat.first) / bar) * bar, beat.bpm);
  }

  private play(startAt: number, bpm = 120): void {
    const own = SONG.get(this.song), f = this.song === "datei" ? this.file : null;
    const bars = own?.bars ?? f?.bars ?? EXTERN_BARS;
    this.run = { song: this.song, title: own?.title ?? f?.name ?? "Eure Musik", startAt, bpm: own?.bpm ?? f?.bpm ?? bpm, bars: choreograph(f ? f.name : this.song, bars, this.level) };
    this.judged = 0;
    for (const p of this.players) Object.assign(p, { points: 0, last: null, grades: [0, 0, 0, 0], gestures: [], quality: 0 });
    this.phase = "play";
    this.sync();
  }

  /** Weggegangene räumen ihren Platz, Wartende rücken nach */
  private tidy(ms: number): boolean {
    const n = this.players.length;
    for (const p of this.players.filter((q) => !q.on && Date.now() - q.offAt >= ms)) this.players.splice(this.players.indexOf(p), 1);
    const before = this.players.length;
    for (const c of this.conns.values()) if (!c.watch && !this.players.some((p) => p.pid === c.pid)) this.seat(c);
    return n !== before || before !== this.players.length;
  }

  tick(): void {
    const now = Date.now();
    if (this.phase === "load" && now > this.loadUntil) { this.toLobby("Der Bildschirm konnte die Musik nicht laden."); return this.sync(); }
    if (this.phase === "play" && this.run) return this.score(now, this.run);
    if (this.phase === "lobby" && this.tidy(LEAVE_MS)) this.sync();
  }

  private score(now: number, run: Run): void {
    const beatMs = 60_000 / run.bpm;
    while (this.judged < run.bars.length) {
      const i = this.judged, from = run.startAt + i * 4 * beatMs;
      // Der letzte gewertete Schlag ist die 4; danach noch auf langsame Handys warten
      if (now < from + 3.5 * beatMs + LATE_MS) return;
      this.judged++;
      const move = MOVE.get(run.bars[i].m)!, value = worth(run.bars, i);
      for (const p of this.players) {
        const list: Gesture[] = p.gestures.map((g) => ({ beat: (g.at - p.bias - from) / beatMs, k: g.k, p: g.p }));
        p.gestures = p.gestures.filter((_, k) => list[k].beat > 3.4); // gehört schon zum nächsten Takt
        if (!value) continue;
        const j = judge(move, list, beatMs, this.level);
        // Wer gar nicht mittanzt, bekommt fürs Stillstehen nichts
        const q = move.axis === "still" && p.quality < 0.2 ? 0 : j.quality;
        if (move.axis !== "still") p.quality = q;
        if (j.offset !== null) p.bias = Math.max(-180, Math.min(180, p.bias + j.offset * 0.3));
        p.last = grade(q);
        p.grades[p.last]++;
        p.points = Math.min(MAX_POINTS, p.points + q * value);
      }
      if (value) this.all({ t: "rate", bar: i, r: this.players.map((p) => ({ points: Math.round(p.points), last: p.last ?? 0 })) } satisfies RateMsg);
    }
    if (now > run.startAt + run.bars.length * 4 * beatMs + 1_500) { this.phase = "result"; this.sync(); }
  }
  private all(m: object): void { const s = JSON.stringify(m); for (const c of this.conns.values()) c.send(s); }
}

const rooms = new Map<string, Room>();
const game: GameModule = {
  id: "zappelbude", title: "Zappelbude", tagline: "Tanzt mit dem Handy in der Hand nach, was die Figur vormacht", ready: true, tickMs: 50,
  open(c) {
    let r = rooms.get(c.room);
    if (!r) rooms.set(c.room, (r = new Room(c.room)));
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
  rooms: (): OpenRoom[] => [...rooms.values()].filter((r) => r.conns.size).map((r) => ({ code: r.code, players: r.players.map((p) => p.name), running: r.phase === "play" })),
};
export default game;
