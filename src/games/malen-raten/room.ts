// src/games/malen-raten/room.ts — Spielregeln und Raum. Zeit kommt von außen, damit alles testbar bleibt.
// Wichtig: Das Wort geht nur an Geräte, die es kennen dürfen. Der Fernseher gehört nicht dazu.
import type { Conn } from "../types";
import { EASY, HARD } from "./words";

export const W = 1200, H = 900;
export const COLORS = 12, WIDTHS = 4;
export const MAX_PLAYERS = 12;
const CHOOSE_MS = 15_000, REVEAL_MS = 7_000, AWAY_MS = 10_000, LEAVE_MS = 15_000, WAIT_MS = 30_000, GUESS_GAP_MS = 250;
const MAX_NUMBERS = 80_000;
export const OPTIONS = {
  rounds: { label: "Runden", values: [["1", "1"], ["2", "2"], ["3", "3"]], standard: "2" },
  time: { label: "Zeit zum Malen", values: [["50", "50 s"], ["80", "80 s"], ["120", "120 s"]], standard: "80" },
  words: { label: "Begriffe", values: [["leicht", "Leicht"], ["gemischt", "Gemischt"], ["schwer", "Schwer"]], standard: "gemischt" },
} as const;
export type OptionKey = keyof typeof OPTIONS;

/** ["s", Farbe, Breite, x, y, …] Strich, ["p", x, y, …] Fortsetzung, ["f", Farbe, x, y] Füllen, ["x"] alles weg, ["u"] zurück */
export type Ink = [string, ...number[]];
export type Phase = "lobby" | "choose" | "draw" | "reveal" | "end";
export type StateMsg = {
  t: "state"; code: string; phase: Phase; you: number; boss: boolean; settings: Record<OptionKey, string>; round: number; rounds: number; left: number; total: number;
  players: { name: string; color: number; score: number; gain: number; on: boolean; got: boolean }[]; drawer: number; word: string; mask: string; choices: string[]; waiting: boolean;
};
type Player = { pid: string; name: string; color: number; score: number; gain: number; on: boolean; offAt: number; got: boolean; guessAt: number };

/** Groß/klein, Umlaute, Leerzeichen und Bindestriche sind beim Raten egal */
export const fold = (s: string) => s.toLowerCase().replace(/ß/g, "ss").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/([aou])e/g, "$1").replace(/[^a-z0-9]/g, "");
export function distance(a: string, b: string): number {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let k = 1; k <= b.length; k++) next[k] = Math.min(row[k] + 1, next[k - 1] + 1, row[k - 1] + (a[i - 1] === b[k - 1] ? 0 : 1));
    row = next;
  }
  return row[b.length];
}
export function judge(guess: string, word: string): "right" | "close" | "wrong" {
  const g = fold(guess), w = fold(word);
  if (!g) return "wrong";
  if (g === w || fold(guess.replace(/^\s*(der|die|das|ein|eine|einen)\s+/i, "")) === w) return "right";
  return w.length > 3 && distance(g, w) <= (w.length > 7 ? 2 : 1) ? "close" : "wrong";
}

export class Room {
  phase: Phase = "lobby";
  readonly conns = new Map<string, Conn>();
  readonly players: Player[] = [];
  readonly settings: Record<OptionKey, string> = { rounds: OPTIONS.rounds.standard, time: OPTIONS.time.standard, words: OPTIONS.words.standard };
  emptyAt: number;
  word = "";
  ink: Ink[] = [];
  round = 0;
  private numbers = 0;
  private drawer: Player | null = null;
  private choices: string[] = [];
  private queue: Player[] = [];
  private until = 0;
  private total = 0;
  private shown: number[] = [];
  private used = new Set<string>();
  private gallery: { name: string; word: string; ink: Ink[] }[] = [];

  constructor(readonly code: string, private readonly now: () => number = Date.now, private readonly random: () => number = Math.random) { this.emptyAt = now(); }

  // ---------- Kommen und Gehen ----------
  join(c: Conn): void {
    this.conns.set(c.pid, c);
    const p = this.players.find((q) => q.pid === c.pid);
    if (p) { p.on = true; if (c.name) p.name = c.name; }
    else if (!c.watch) this.seat(c);
    this.tell();
    if (this.phase === "draw" || this.phase === "reveal") c.send(JSON.stringify({ t: "ink", full: true, ops: this.ink }));
    if (this.phase === "end") c.send(this.galleryMsg());
  }
  private seat(c: Conn): void {
    if (this.players.length >= MAX_PLAYERS) return;
    let color = 0;
    while (this.players.some((q) => q.color === color)) color++;
    const p: Player = { pid: c.pid, name: c.name || `Spieler ${this.players.length + 1}`, color, score: 0, gain: 0, on: true, offAt: 0, got: false, guessAt: 0 };
    this.players.push(p);
    if (this.phase !== "lobby" && this.phase !== "end") this.queue.push(p); // kommt in dieser Runde noch dran
  }
  leave(c: Conn): void {
    if (this.conns.get(c.pid) !== c) return; // alte Verbindung nach einem Reconnect
    this.conns.delete(c.pid);
    const p = this.players.find((q) => q.pid === c.pid);
    if (p) { p.on = false; p.offAt = this.now(); }
    if (!this.conns.size) this.emptyAt = this.now();
    if (this.phase === "draw" && this.allGot()) this.reveal(); else this.tell();
  }
  private boss(): Player | undefined { return this.players.find((p) => p.on); }
  private here(): Player[] { return this.players.filter((p) => p.on); }

  // ---------- Nachrichten vom Gerät ----------
  receive(c: Conn, raw: string | Uint8Array): void {
    let m: Record<string, unknown>;
    try { m = JSON.parse(typeof raw === "string" ? raw : new TextDecoder().decode(raw)) as Record<string, unknown>; } catch { return; }
    if (!m || typeof m !== "object") return;
    const me = this.players.find((p) => p.pid === c.pid);
    if (!me) return;
    if (m.t === "ink") { if (this.phase === "draw" && me === this.drawer && Array.isArray(m.ops)) this.draw(c, m.ops.slice(0, 60)); return; }
    if (m.t === "guess") { if (this.phase === "draw" && typeof m.text === "string") this.guess(me, m.text.trim().slice(0, 40)); return; }
    if (m.t === "pick") { if (this.phase === "choose" && me === this.drawer) { const w = this.choices[Number(m.i)]; if (w) this.begin(w); } return; }
    if (me !== this.boss()) return;
    if (m.t === "set" && this.phase === "lobby") {
      const o = Object.hasOwn(OPTIONS, String(m.key)) ? OPTIONS[m.key as OptionKey] : null;
      if (o?.values.some(([v]) => v === m.v)) { this.settings[m.key as OptionKey] = m.v as string; this.tell(); }
    } else if (m.t === "start" && (this.phase === "lobby" || this.phase === "end") && this.here().length >= 2) this.start();
    else if (m.t === "lobby" && this.phase !== "lobby") this.stop();
  }

  private draw(from: Conn, ops: unknown[]): void {
    const clean: Ink[] = [];
    for (const op of ops) {
      if (!Array.isArray(op)) continue;
      const kind = op[0], n = op.slice(1, 601).map(Number), last = this.ink.at(-1);
      if (!n.every(Number.isFinite) || this.numbers + n.length > MAX_NUMBERS) continue;
      const int = (v: number, max: number) => Math.max(0, Math.min(max, Math.round(v))), xy = (a: number[]) => a.map((v, i) => int(v, i % 2 ? H : W));
      let out: Ink | null = null;
      if (kind === "s" && n.length === 4) { out = ["s", int(n[0], COLORS - 1), int(n[1], WIDTHS - 1), ...xy(n.slice(2))]; this.ink.push([...out]); }
      else if (kind === "p" && n.length && n.length % 2 === 0 && last?.[0] === "s") { const p = xy(n); out = ["p", ...p]; last.push(...p); }
      else if (kind === "f" && n.length === 3) { out = ["f", int(n[0], COLORS - 1), int(n[1], W - 1), int(n[2], H - 1)]; this.ink.push(out); }
      else if (kind === "x") { out = ["x"]; this.ink.push(out); }
      else if (kind === "u" && last) { out = ["u"]; this.numbers -= last.length; this.ink.pop(); }
      if (!out) continue;
      if (kind !== "u") this.numbers += out.length;
      clean.push(out);
    }
    if (!clean.length) return;
    const msg = JSON.stringify({ t: "ink", ops: clean });
    for (const c of this.conns.values()) if (c !== from) c.send(msg);
  }

  private guess(p: Player, text: string): void {
    const now = this.now();
    if (!text || p === this.drawer || p.got || now - p.guessAt < GUESS_GAP_MS) return;
    p.guessAt = now;
    const kind = judge(text, this.word), i = this.players.indexOf(p);
    // Knapp daneben sieht nur, wer geraten hat: Sonst wäre es ein Geschenk für alle anderen
    if (kind === "close") { this.conns.get(p.pid)?.send(JSON.stringify({ t: "say", i, kind, text })); return; }
    this.all({ t: "say", i, kind, text: kind === "right" ? "" : text });
    if (kind === "wrong") return;
    p.got = true;
    p.gain = 50 + Math.round((50 * Math.max(0, this.until - now)) / this.total);
    p.score += p.gain;
    if (this.allGot()) this.reveal(); else this.tell();
  }
  private allGot(): boolean {
    const g = this.players.filter((p) => p !== this.drawer && (p.on || p.got));
    return g.length > 0 && g.every((p) => p.got);
  }

  // ---------- Ablauf ----------
  private start(): void {
    this.tidy(0);
    for (const c of this.conns.values()) if (!c.watch && !this.players.some((p) => p.pid === c.pid)) this.seat(c);
    for (const p of this.players) { p.score = 0; p.gain = 0; }
    this.gallery = []; this.round = 0; this.queue = [];
    this.next();
  }
  private stop(): void {
    this.phase = "lobby"; this.drawer = null; this.word = ""; this.ink = [];
    for (const p of this.players) { p.gain = 0; p.got = false; }
    this.tell();
  }
  private timer(ms: number): void { this.total = ms; this.until = this.now() + ms; }

  private next(): void {
    if (this.here().length < 2) { // allein malt niemand: Pause, bis jemand kommt oder die Geduld endet
      this.phase = "reveal"; this.word = ""; this.ink = []; this.timer(0);
      return this.tell();
    }
    for (;;) {
      if (!this.queue.length) {
        if (this.round >= Number(this.settings.rounds)) return this.finish();
        this.round++;
        this.queue = [...this.players];
        if (!this.here().length) return this.finish();
      }
      const p = this.queue.shift()!;
      if (p.on) { this.drawer = p; break; }
    }
    for (const p of this.players) { p.got = false; p.gain = 0; }
    this.phase = "choose"; this.word = ""; this.ink = []; this.numbers = 0; this.shown = [];
    this.choices = this.deal();
    this.timer(CHOOSE_MS);
    this.tell();
  }
  private deal(): string[] {
    const mode = this.settings.words, out: string[] = [];
    for (let k = 0; k < 3; k++) {
      const pool = mode === "leicht" ? EASY : mode === "schwer" ? HARD : k === 0 ? EASY : k === 1 ? HARD : this.random() < 0.5 ? EASY : HARD;
      let free = pool.filter((w) => !this.used.has(w) && !out.includes(w));
      if (!free.length) { for (const w of pool) this.used.delete(w); free = pool.filter((w) => !out.includes(w)); }
      out.push(free[Math.floor(this.random() * free.length)]);
    }
    return out;
  }
  private begin(word: string): void {
    this.word = word;
    for (const w of this.choices) this.used.add(w);
    this.phase = "draw";
    this.timer(Number(this.settings.time) * 1000);
    this.tell();
  }
  private reveal(): void {
    const d = this.drawer!, gains = this.players.filter((p) => p !== d && (p.on || p.got)).map((p) => (p.got ? p.gain : 0));
    d.gain = gains.length ? Math.round(gains.reduce((a, b) => a + b, 0) / gains.length) : 0;
    d.score += d.gain;
    if (this.ink.length) this.gallery.push({ name: d.name, word: this.word, ink: this.ink });
    this.phase = "reveal";
    this.timer(REVEAL_MS);
    this.tell();
  }
  private finish(): void {
    this.phase = "end"; this.drawer = null;
    this.tell();
    const g = this.galleryMsg();
    for (const c of this.conns.values()) c.send(g);
  }
  private galleryMsg(): string { return JSON.stringify({ t: "gallery", items: this.gallery }); }

  tick(): void {
    const now = this.now(), late = now >= this.until, d = this.drawer;
    if (this.phase === "lobby") { if (this.tidy(LEAVE_MS)) this.tell(); return; }
    if (this.phase === "end") return;
    const gone = !!d && !d.on && now - d.offAt > AWAY_MS;
    if (this.phase === "choose") { if (gone) this.next(); else if (late) this.begin(this.choices[Math.floor(this.random() * 3)]); }
    else if (this.phase === "draw") { if (late || gone) this.reveal(); else this.hint(); }
    else if (late) { // zu zweit weiter, sonst kurz auf Rückkehrer warten
      if (this.here().length >= 2) this.next();
      else if (now - this.until > WAIT_MS) this.finish();
    }
  }
  /** Nach der halben Zeit ein Buchstabe, nach drei Vierteln bei längeren Wörtern noch einer */
  private hint(): void {
    const left = (this.until - this.now()) / this.total, letters = [...this.word].flatMap((ch, i) => (/\p{L}/u.test(ch) ? [i] : []));
    const want = letters.length < 3 ? 0 : left < 0.25 && letters.length > 5 ? 2 : left < 0.5 ? 1 : 0;
    if (this.shown.length >= want) return;
    const free = letters.filter((i) => !this.shown.includes(i));
    this.shown.push(free[Math.floor(this.random() * free.length)]);
    this.tell();
  }
  private tidy(ms: number): boolean {
    const gone = this.players.filter((p) => !p.on && this.now() - p.offAt >= ms);
    for (const p of gone) this.players.splice(this.players.indexOf(p), 1);
    return gone.length > 0;
  }

  // ---------- Nachrichten an die Geräte ----------
  private all(m: object): void { const s = JSON.stringify(m); for (const c of this.conns.values()) c.send(s); }
  private tell(): void {
    const boss = this.boss(), mask = [...this.word].map((ch, i) => (/\p{L}/u.test(ch) && !this.shown.includes(i) ? "_" : ch)).join("");
    const base = {
      t: "state" as const, code: this.code, phase: this.phase, settings: this.settings, round: this.round, rounds: Number(this.settings.rounds), left: Math.max(0, this.until - this.now()), total: this.total,
      players: this.players.map(({ name, color, score, gain, on, got }) => ({ name, color, score, gain, on, got })), drawer: this.drawer ? this.players.indexOf(this.drawer) : -1, waiting: this.phase === "reveal" && this.here().length < 2,
    };
    for (const c of this.conns.values()) {
      const p = this.players.find((q) => q.pid === c.pid), knows = this.phase === "reveal" || (this.phase === "draw" && !!p && (p === this.drawer || p.got));
      const m: StateMsg = {
        ...base, you: p ? this.players.indexOf(p) : -1, boss: !!p && p === boss, word: knows ? this.word : "", mask: this.phase === "draw" ? mask : "",
        choices: this.phase === "choose" && !!p && p === this.drawer ? this.choices : [],
      };
      c.send(JSON.stringify(m));
    }
  }
}
