// src/party/sessions.ts — GEMEINSAM (Branch "basis"). Spieleabend: wer ist da, was wird gespielt?
// Reine Logik ohne HTTP, damit sie testbar bleibt.
import type { Conn } from "../games/types";
import { CATALOG, type Entry } from "./catalog";

export const DEFAULT_CODE = "HAUS";
const LETTERS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const COLORS = ["#e4572e", "#2e86de", "#f2b134", "#3fa34d", "#9b5de5", "#ff8fab", "#17a2a2", "#8d6e4b", "#b8d430", "#5c6f82"];
const MAX_SESSIONS = 30;
const MAX_MEMBERS = 24;
/** Alle haben gewählt: kurze Bedenkzeit, damit noch jemand umschwenken oder dazukommen kann */
const ALL_MS = 6_000;
/** Die Hälfte hat gewählt: die anderen haben noch so lange */
const HALF_MS = 30_000;
const REVEAL_MS = 3_500;
const FORGET_MEMBER_MS = 10 * 60_000;
const FORGET_SESSION_MS = 30 * 60_000;
const RESET_GAME_MS = 2 * 60_000;

type Member = { pid: string; name: string; color: string; conn: Conn | null; offAt: number; vote: string | null; again: boolean };
type Phase = "vote" | "reveal" | "playing";
type Session = {
  code: string;
  members: Map<string, Member>;
  screens: Set<Conn>;
  phase: Phase;
  /** Ende der Abstimmung und wodurch es ausgelöst wurde */
  deadline: number;
  urgency: "none" | "half" | "all";
  revealUntil: number;
  game: Entry | null;
  tie: boolean;
  room: string;
  emptyAt: number;
  dirty: boolean;
};

export class Sessions {
  private readonly list = new Map<string, Session>();

  constructor(private readonly now: () => number = Date.now, private readonly random: () => number = Math.random) {
    this.make(DEFAULT_CODE);
  }

  private code(): string {
    return Array.from({ length: 4 }, () => LETTERS[Math.floor(this.random() * LETTERS.length)]).join("");
  }

  private make(code: string): Session {
    const s: Session = {
      code, members: new Map(), screens: new Set(), phase: "vote", deadline: 0, urgency: "none", revealUntil: 0,
      game: null, tie: false, room: "", emptyAt: this.now(), dirty: true,
    };
    this.list.set(code, s);
    return s;
  }

  create(): string | null {
    if (this.list.size >= MAX_SESSIONS) return null;
    let code = this.code();
    while (this.list.has(code)) code = this.code();
    return this.make(code).code;
  }

  overview(): { code: string; players: number; playing: string | null }[] {
    return [...this.list.values()].map((s) => ({ code: s.code, players: online(s).length, playing: s.phase === "playing" ? s.game!.title : null }));
  }

  join(conn: Conn): void {
    // Unbekannter Code: Der Server wurde neu gestartet, alte Links sollen weiter gehen
    const s = this.list.get(conn.room) ?? (this.list.size < MAX_SESSIONS ? this.make(conn.room) : null);
    if (!s) return conn.send(JSON.stringify({ t: "gone" }));
    s.dirty = true;
    if (conn.watch) {
      s.screens.add(conn);
      return;
    }
    const m = s.members.get(conn.pid);
    if (m) {
      m.conn = conn;
      if (conn.name) m.name = conn.name;
      return;
    }
    if (!conn.name || s.members.size >= MAX_MEMBERS) return conn.send(JSON.stringify({ t: conn.name ? "full" : "name" }));
    const used = [...s.members.values()].map((q) => q.color);
    const count = (c: string) => used.filter((u) => u === c).length;
    const color = [...COLORS].sort((a, b) => count(a) - count(b))[0];
    s.members.set(conn.pid, { pid: conn.pid, name: conn.name, color, conn, offAt: 0, vote: null, again: false });
  }

  leave(conn: Conn): void {
    const s = this.list.get(conn.room);
    if (!s) return;
    const m = s.members.get(conn.pid);
    if (conn.watch) s.screens.delete(conn);
    else if (m?.conn === conn) {
      m.conn = null;
      m.offAt = this.now();
    }
    if (online(s).length + s.screens.size === 0) s.emptyAt = this.now();
    s.dirty = true;
  }

  receive(conn: Conn, raw: string | Uint8Array): void {
    const s = this.list.get(conn.room);
    const m = conn.watch ? null : s?.members.get(conn.pid);
    if (!s) return;
    let msg: Record<string, unknown> | null;
    try { msg = JSON.parse(typeof raw === "string" ? raw : new TextDecoder().decode(raw)) as Record<string, unknown> | null; } catch { return; }
    if (!msg || typeof msg !== "object") return;
    s.dirty = true;
    if (msg.t === "again" && s.phase === "playing") {
      if (m) m.again = msg.on !== false;
      // Ohne Spieler darf auch der Bildschirm zurück, sonst entscheiden die Leute
      else if (conn.watch && online(s).length === 0) this.reopen(s);
      return;
    }
    if (!m || s.phase !== "vote") return;
    if (msg.t === "vote") m.vote = playable(s).some((g) => g.id === msg.game) ? (msg.game as string) : null;
    // Wartezeit abkürzen, sobald alle Anwesenden gewählt haben
    else if (msg.t === "go" && online(s).every((q) => valid(s, q))) this.decide(s);
  }

  private reopen(s: Session): void {
    Object.assign(s, { phase: "vote", game: null, urgency: "none", tie: false, dirty: true });
    for (const m of s.members.values()) { m.vote = null; m.again = false; }
  }

  private decide(s: Session): void {
    const votes = online(s).filter((m) => valid(s, m)).map((m) => m.vote);
    const tally = playable(s).map((g) => ({ g, n: votes.filter((v) => v === g.id).length }));
    const most = Math.max(...tally.map((x) => x.n));
    if (!(most > 0)) return;
    const best = tally.filter((x) => x.n === most);
    s.game = best[Math.floor(this.random() * best.length)].g;
    s.tie = best.length > 1;
    s.phase = "reveal";
    s.revealUntil = this.now() + REVEAL_MS;
    s.room = this.code(); // jede Runde in einem frischen Raum
    s.dirty = true;
  }

  tick(): void {
    const now = this.now();
    for (const s of this.list.values()) {
      const here = online(s);
      for (const m of s.members.values()) if (!m.conn && now - m.offAt > FORGET_MEMBER_MS) { s.members.delete(m.pid); s.dirty = true; }
      if (here.length + s.screens.size === 0) {
        if (s.phase !== "vote" && now - s.emptyAt > RESET_GAME_MS) this.reopen(s);
        if (s.code !== DEFAULT_CODE && now - s.emptyAt > FORGET_SESSION_MS) this.list.delete(s.code);
        continue;
      }
      if (s.phase === "vote") {
        const voted = here.filter((m) => valid(s, m)).length;
        // Wer allein ist, startet selbst: Vielleicht scannen die anderen gerade noch
        const urgency = here.length < 2 || !voted ? "none" : voted === here.length ? "all" : voted * 2 >= here.length ? "half" : "none";
        if (urgency !== s.urgency) {
          s.urgency = urgency;
          s.deadline = now + (urgency === "all" ? ALL_MS : HALF_MS);
          s.dirty = true;
        }
        if (urgency !== "none" && now >= s.deadline) this.decide(s);
      } else if (s.phase === "reveal") {
        if (now >= s.revealUntil) { s.phase = "playing"; s.dirty = true; }
      } else if (here.length && here.filter((m) => m.again).length >= needed(s)) this.reopen(s);
      if (s.dirty) this.publish(s, now);
    }
  }

  private publish(s: Session, now: number): void {
    s.dirty = false;
    const members = [...s.members.values()];
    const base = {
      t: "state", code: s.code, phase: s.phase, room: s.room, tie: s.tie, game: s.game,
      games: CATALOG.map((g) => ({ ...g, playable: !g.needsScreen || s.screens.size > 0 })),
      // Ohne pid: Sie ist der persönliche Schlüssel eines Spielers
      members: members.map((m) => ({ name: m.name, color: m.color, on: Boolean(m.conn), vote: valid(s, m) ? m.vote : null, again: m.again })),
      left: s.phase === "vote" && s.urgency !== "none" ? Math.max(0, s.deadline - now) : null,
      all: s.urgency === "all", need: needed(s),
    };
    for (const c of s.screens) c.send(JSON.stringify({ ...base, you: -1 }));
    members.forEach((m, you) => m.conn?.send(JSON.stringify({ ...base, you })));
  }
}

const online = (s: Session) => [...s.members.values()].filter((m) => m.conn);
const playable = (s: Session) => CATALOG.filter((g) => !g.needsScreen || s.screens.size > 0);
const valid = (s: Session, m: Member) => m.vote !== null && playable(s).some((g) => g.id === m.vote);
/** Mehrheit der Anwesenden */
const needed = (s: Session) => Math.floor(online(s).length / 2) + 1;
