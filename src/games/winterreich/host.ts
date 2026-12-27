// src/games/winterreich/host.ts — Lobby + laufende Partie, unabhängig vom Transport.
// Auf dem Server hängt ein WebSocket dran, im Solo-Modus ein direkter Funktionsaufruf.
import { Bot } from "./ai";
import { BUILDINGS, MAX_PLAYERS, SHOUTS, TICK_RATE, UNITS, type BotLevel, type BuildingType, type UnitType } from "./defs";
import { Game, type Building, type Command, type GameEvent } from "./sim";

export const UNIT_KEYS = Object.keys(UNITS) as UnitType[];
export const BUILDING_KEYS = Object.keys(BUILDINGS) as BuildingType[];

export type Seat = { pid: string | null; name: string; color: number; team: number; bot: BotLevel | 0; on: boolean; offAt: number };
export type Client = { pid: string; send: (msg: string) => void; watch: boolean; known: Map<string, string>; synced: boolean };

export type LobbyMsg = { t: "lobby"; code: string; you: number; boss: boolean; phase: "lobby" | "game"; seats: { name: string; color: number; team: number; bot: number; on: boolean }[]; watchers: number };
export type StartMsg = {
  t: "start"; you: number; size: number; terrain: string; nodes: number[][]; starts: { x: number; y: number }[];
  players: { name: string; color: number; team: number; bot: number }[]; explored: string; seed: number;
};
export type SnapMsg = {
  t: "s"; k: number; e: (number | string)[][]; r: number[]; n: number[]; v: (string | number)[][]; b: unknown[][];
  me?: number[]; pl: number[][]; pause: boolean;
};

const NODE_KEYS = ["tree", "bush", "mine"];
const OFFLINE_BOT_MS = 25_000;

export class GameHost {
  seats: Seat[] = [];
  clients = new Map<string, Client>();
  game: Game | null = null;
  bots: Bot[] = [];
  paused = false;
  emptySince: number | null = Date.now();
  private standIns = new Map<number, Bot>();

  constructor(public code: string) {}

  // ---------- Verbindung ----------
  join(pid: string, name: string, watch: boolean, send: (msg: string) => void): void {
    this.emptySince = null;
    const c: Client = { pid, send, watch, known: new Map(), synced: false };
    this.clients.set(pid, c);
    let seat = this.seats.find((s) => s.pid === pid);
    if (seat) { seat.on = true; if (name) seat.name = name; }
    else if (!watch && !this.game) {
      if (this.seats.length >= MAX_PLAYERS) {
        // Ein Mensch verdrängt einen Computergegner
        const b = this.seats.findIndex((s) => s.bot);
        if (b >= 0) this.seats.splice(b, 1);
      }
      if (this.seats.length < MAX_PLAYERS) {
        seat = { pid, name: name || `Spieler ${this.seats.length + 1}`, color: this.freeColor(), team: this.freeTeam(), bot: 0, on: true, offAt: 0 };
        this.seats.push(seat);
      }
    }
    if (this.game) this.sync(c);
    this.lobby();
  }

  leave(pid: string, send?: unknown): void {
    const c = this.clients.get(pid);
    if (!c || (send && c.send !== send)) return; // alte Verbindung eines Reconnects
    this.clients.delete(pid);
    const i = this.seats.findIndex((s) => s.pid === pid);
    if (i >= 0) {
      this.seats[i].on = false;
      this.seats[i].offAt = Date.now();
    }
    if (this.clients.size === 0) this.emptySince = Date.now();
    this.lobby();
  }

  private freeColor(): number { for (let c = 0; c < 6; c++) if (!this.seats.some((s) => s.color === c)) return c; return 0; }
  private freeTeam(): number { for (let c = 0; c < 6; c++) if (!this.seats.some((s) => s.team === c)) return c; return 0; }
  private boss(): string | null { return (this.seats.find((s) => s.pid && s.on) ?? this.seats.find((s) => s.pid))?.pid ?? null; }

  lobby(): void {
    const boss = this.boss();
    for (const c of this.clients.values()) {
      const msg: LobbyMsg = {
        t: "lobby", code: this.code, you: this.seats.findIndex((s) => s.pid === c.pid), boss: c.pid === boss, phase: this.game ? "game" : "lobby",
        seats: this.seats.map(({ name, color, team, bot, on }) => ({ name, color, team, bot, on: on || bot > 0 })),
        watchers: [...this.clients.values()].filter((q) => q.watch).length,
      };
      c.send(JSON.stringify(msg));
    }
  }

  receive(pid: string, raw: string): void {
    let m: Record<string, unknown>;
    try { m = JSON.parse(raw) as Record<string, unknown>; } catch { return; }
    if (!m || typeof m !== "object") return;
    const c = this.clients.get(pid);
    if (!c) return;
    const me = this.seats.findIndex((s) => s.pid === pid);
    const boss = this.boss() === pid;
    switch (m.t) {
      case "ping": c.send(JSON.stringify({ t: "pong", at: m.at })); return;
      case "cmd":
        if (this.game && me >= 0 && !this.paused && m.cmd && typeof m.cmd === "object") {
          try { this.game.command(me, m.cmd as Command); } catch (err) { console.error("Ungültiger Befehl", err); }
        }
        return;
      case "shout":
        if (me >= 0 && SHOUTS[Number(m.i)]) this.game?.events.push({ to: -1, d: ["chat", me, SHOUTS[Number(m.i)]] });
        return;
      case "pause":
        if (this.game && me >= 0 && this.game.winner < 0) { this.paused = !this.paused; this.game.events.push({ to: -1, d: ["chat", me, this.paused ? "macht Pause" : "spielt weiter"] }); this.flush(); }
        return;
      case "again":
        if (boss && this.game && this.game.winner >= 0) { this.endGame(); }
        return;
    }
    if (this.game) return;
    // ab hier: Lobby-Einstellungen
    if (m.t === "me" && me >= 0) {
      const s = this.seats[me];
      if (typeof m.name === "string" && m.name.trim()) s.name = m.name.trim().slice(0, 14);
      if (m.color === "next") { let k = s.color; do k = (k + 1) % 6; while (k !== s.color && this.seats.some((q) => q !== s && q.color === k)); s.color = k; }
      if (m.team === "next") s.team = (s.team + 1) % Math.max(2, this.seats.length);
    }
    if (boss) {
      const i = Number(m.i), s = this.seats[i];
      if (m.t === "bot+" && this.seats.length < MAX_PLAYERS) {
        const names = ["Schneekönigin", "Knecht Ruprecht", "Nussknacker", "Frau Holle", "Krampus", "Zimtstern"].filter((n) => !this.seats.some((q) => q.name === n));
        this.seats.push({ pid: null, name: names[0] ?? "Computer", color: this.freeColor(), team: this.freeTeam(), bot: 1, on: true, offAt: 0 });
      } else if (m.t === "bot" && s?.bot) s.bot = ((s.bot % 3) + 1) as BotLevel;
      else if (m.t === "kick" && s && s.pid !== pid) this.seats.splice(i, 1);
      else if (m.t === "team" && s) s.team = (s.team + 1) % Math.max(2, this.seats.length);
      else if (m.t === "start") { const err = this.start(); if (err) c.send(JSON.stringify({ t: "err", msg: err })); return; }
    }
    this.lobby();
  }

  // ---------- Partie ----------
  start(seed = (Math.random() * 1e9) | 0): string | null {
    this.seats = this.seats.filter((s) => s.bot || s.on);
    if (this.seats.length < 2) return "Es fehlt ein Gegner. Füge einen Computer hinzu oder warte auf Mitspieler.";
    if (new Set(this.seats.map((s) => s.team)).size < 2) return "Alle sind im selben Team. Ändere mindestens ein Team.";
    this.game = new Game(this.seats.map((s) => ({ name: s.name, team: s.team, color: s.color, bot: s.bot })), seed);
    this.bots = this.seats.flatMap((s, i) => (s.bot ? [new Bot(this.game!, i, s.bot)] : []));
    this.standIns.clear();
    this.paused = false;
    for (const c of this.clients.values()) this.sync(c);
    this.lobby();
    return null;
  }

  endGame(): void {
    this.game = null;
    this.bots = [];
    this.seats = this.seats.filter((s) => s.bot || s.on);
    // Zuschauer, die während der Partie dazukamen, dürfen jetzt mitspielen
    for (const c of this.clients.values()) {
      c.known.clear(); c.synced = false;
      if (!c.watch && !this.seats.some((s) => s.pid === c.pid) && this.seats.length < MAX_PLAYERS) {
        this.seats.push({ pid: c.pid, name: `Spieler ${this.seats.length + 1}`, color: this.freeColor(), team: this.freeTeam(), bot: 0, on: true, offAt: 0 });
      }
    }
    this.lobby();
  }

  private sync(c: Client): void {
    const g = this.game!;
    c.known.clear();
    c.synced = true;
    const you = this.seats.findIndex((s) => s.pid === c.pid);
    const msg: StartMsg = {
      t: "start", you, size: g.map.size, seed: g.map.seed, terrain: g.map.terrain.join(""), starts: g.map.starts,
      nodes: g.nodes.map((n) => [n.id, NODE_KEYS.indexOf(n.t), n.tx, n.ty]),
      players: g.players.map(({ name, color, team, bot }) => ({ name, color, team, bot })),
      explored: you >= 0 ? g.explored[you].join("") : "",
    };
    c.send(JSON.stringify(msg));
  }

  tick(): void {
    const g = this.game;
    if (!g || this.paused) return;
    for (const b of this.bots) b.step();
    const now = Date.now();
    this.seats.forEach((s, i) => {
      if (!s.pid) return;
      if (s.on) this.standIns.delete(i);
      else if (now - s.offAt > OFFLINE_BOT_MS) {
        let b = this.standIns.get(i);
        if (!b) { b = new Bot(g, i, 2); this.standIns.set(i, b); g.events.push({ to: -1, d: ["news", `${s.name} ist weg, der Computer übernimmt`] }); }
        b.step();
      }
    });
    g.step();
    this.flush();
  }

  private flush(): void {
    const g = this.game!;
    const S = g.map.size;
    const enc = new Map<number, string>();
    const raw = new Map<number, (number | string)[]>();
    for (const u of g.units) {
      if (u.inside) continue;
      const a = [u.id, 0, UNIT_KEYS.indexOf(u.t), u.o, Math.round(u.x * 32), Math.round(u.y * 32), Math.ceil((u.hp / u.mhp) * 100), u.anim, ((Math.round((u.dir / 6.2832) * 64) % 64) + 64) % 64, u.carry >= 3 ? (u.ck === "food" ? 1 : u.ck === "wood" ? 2 : 3) : 0];
      raw.set(u.id, a); enc.set(u.id, a.join());
    }
    for (const b of g.buildings) {
      const a = [b.id, 1, BUILDING_KEYS.indexOf(b.t), b.o, b.tx, b.ty, Math.ceil((b.hp / b.mhp) * 100), Math.floor(b.prog * 100), g.players[b.o].age, b.queue.length ? 1 : 0];
      raw.set(b.id, a); enc.set(b.id, a.join());
    }
    for (const f of g.gifts) { const a = [f.id, 3, 0, -1, Math.round(f.x * 32), Math.round(f.y * 32)]; raw.set(f.id, a); enc.set(f.id, a.join()); }

    const events = g.events, gone = g.gone;
    g.events = []; g.gone = [];
    const pl = g.players.map((p) => [p.age, p.alive ? 1 : 0, p.pop, Math.round(p.stats.gathered), p.stats.kills, p.stats.lost, p.stats.gifts]);

    for (const c of this.clients.values()) {
      if (!c.synced) continue;
      const you = this.seats.findIndex((s) => s.pid === c.pid);
      const all = you < 0 || g.winner >= 0 || !g.players[you].alive;
      const vis = all ? null : g.vis[you];
      const e: (number | string)[][] = [], r: number[] = [];
      const see = (x: number, y: number) => !vis || vis[(y | 0) * S + (x | 0)] === 1;
      const seeB = (b: Building) => {
        if (!vis || g.ally(you, b.o)) return true;
        for (let y = b.ty; y < b.ty + b.size; y++) for (let x = b.tx; x < b.tx + b.size; x++) if (vis[y * S + x]) return true;
        return false;
      };
      const now = new Set<string>();
      const put = (id: number) => {
        const k = String(id), s = enc.get(id)!;
        now.add(k);
        if (c.known.get(k) !== s) { c.known.set(k, s); e.push(raw.get(id)!); }
      };
      for (const u of g.units) if (!u.inside && (g.ally(you, u.o) || see(u.x, u.y))) put(u.id);
      for (const f of g.gifts) put(f.id);
      for (const b of g.buildings) { if (seeB(b)) put(b.id); else if (c.known.has(String(b.id))) now.add(String(b.id)); }
      for (const [k, s] of c.known) {
        if (now.has(k) || k[0] === "b") continue;
        const a = s.split(",");
        if (a[1] === "1" && vis) {
          // Zerstörtes Gebäude im Nebel bleibt als Erinnerung stehen, bis man wieder hinsieht
          const n = BUILDINGS[BUILDING_KEYS[Number(a[2])]].size;
          let any = false;
          for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (vis[(Number(a[5]) + y) * S + Number(a[4]) + x]) any = true;
          if (!any) continue;
        }
        c.known.delete(k);
        r.push(Number(k));
      }
      const b: unknown[][] = [];
      if (you >= 0) for (const q of g.buildings) {
        if (q.o !== you) continue;
        const a = [q.id, q.queue.map((i) => [i.u ?? i.tech, Math.round((1 - i.left / i.total) * 50) * 2]), q.rally ? [q.rally.x, q.rally.y] : 0, q.rallyRes ?? 0, q.auto ?? 0, q.held];
        const k = "b" + q.id, s = JSON.stringify(a);
        if (c.known.get(k) !== s) { c.known.set(k, s); b.push(a); }
      }
      const p = you >= 0 ? g.players[you] : null;
      const msg: SnapMsg = {
        t: "s", k: g.tick, e, r, n: gone, b, pl, pause: this.paused,
        v: events.filter((ev: GameEvent) => (ev.to === -1 || ev.to === you) && (!ev.see || see(Number(ev.d[ev.d[0] === "shot" ? 1 : 2]), Number(ev.d[ev.d[0] === "shot" ? 2 : 3])) || (ev.d[0] === "shot" && see(Number(ev.d[3]), Number(ev.d[4]))))).map((ev) => ev.d),
        me: p ? [Math.floor(p.food), Math.floor(p.wood), Math.floor(p.gold), p.pop, p.cap, p.age, p.tools, p.weapons, p.armor, p.bell ? 1 : 0] : undefined,
      };
      c.send(JSON.stringify(msg));
    }
  }
}

export class Rooms {
  private hosts = new Map<string, GameHost>();
  get(code: string): GameHost {
    let h = this.hosts.get(code);
    if (!h) { h = new GameHost(code); this.hosts.set(code, h); }
    return h;
  }
  has(code: string): boolean { return this.hosts.has(code); }
  /** Räume, denen man noch beitreten kann (für die Startseite) */
  open(): { code: string; players: string[]; running: boolean }[] {
    return [...this.hosts.values()].filter((h) => h.clients.size > 0).map((h) => ({ code: h.code, players: h.seats.filter((s) => !s.bot).map((s) => s.name), running: !!h.game }));
  }
  tick(): void {
    for (const [code, h] of this.hosts) {
      if (h.clients.size === 0) {
        if (h.emptySince !== null && Date.now() - h.emptySince > 5 * 60_000) this.hosts.delete(code);
        continue; // niemand da: Partie wartet
      }
      h.tick();
    }
  }
}
export const RTS_TICK_MS = 1000 / TICK_RATE;
