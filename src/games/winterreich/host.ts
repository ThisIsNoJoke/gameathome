// src/games/winterreich/host.ts — Lobby + laufende Partie, unabhängig vom Transport.
// Auf dem Server hängt ein WebSocket dran, im Solo-Modus ein direkter Funktionsaufruf.
import { Bot } from "./ai";
import { BattleCam, EYE_EVERY } from "./battle";
import { BOT_DEFAULT, BOT_LEVELS, BOT_STAND_IN, BUILDINGS, DEFAULT_LAND, DEFAULT_PACE, FACTIONS, LANDS, MAX_PLAYERS, PACES, PATH_KEYS, SHOUTS, TECH_KEYS, TICK_RATE, UNITS, WONDER_SECONDS, type BotLevel, type BuildingType, type UnitType } from "./defs";
import { Game, type Building, type Command, type GameEvent, type Unit } from "./sim";

export const UNIT_KEYS = Object.keys(UNITS) as UnitType[];
export const BUILDING_KEYS = Object.keys(BUILDINGS) as BuildingType[];

export type Seat = { pid: string | null; name: string; color: number; team: number; bot: BotLevel | 0; faction: number; on: boolean; offAt: number };
export type Client = { pid: string; send: (msg: string) => void; watch: boolean; known: Map<string, string>; synced: boolean; /** Fernseher zu schwach für die Kampfansicht */ noEyes?: boolean };

export type LobbyMsg = { t: "lobby"; code: string; you: number; boss: boolean; phase: "lobby" | "game"; seats: { name: string; color: number; team: number; bot: number; faction: number; on: boolean }[]; watchers: number; pace: number; land: number };
export type StartMsg = {
  mv: number; peace: number;
  t: "start"; you: number; size: number; terrain: string; nodes: number[][]; starts: { x: number; y: number }[];
  players: { name: string; color: number; team: number; bot: number; faction: number }[]; explored: string; seed: number;
};
export type SnapMsg = {
  t: "s"; k: number; e: (number | string)[][]; r: number[]; n: number[]; v: (string | number)[][]; b: unknown[][];
  me?: number[]; pl: number[][]; pause: boolean;
};

/** Für Fernseher und Zuschauer: Standorte erst, wenn sich alle gefunden haben */
export type TvMsg = {
  t: "tv"; k: number; pause: boolean; size: number; open: boolean;
  /** Läuft gerade ein Kampf, den man aus der Ich-Perspektive sieht? Die Bilder dazu kommen als FightMsg */ fight: boolean;
  players: StartMsg["players"]; pl: number[][];
  /** Je Spieler die Nummern der gefundenen Gegner, null bei Computern */
  met: (number[] | null)[];
  /** [Spieler, Sekunden bis zum Sieg] */
  wonder: [number, number] | null;
  v: (string | number)[][];
  /** Ein Zeichen je Feld: 0 Schnee, 1 Eis, 2 Tanne, 3 Beeren, 4 Gold. Nur bei Änderung */
  map?: string;
  /** Gebäude: Art, Spieler, Feld x, Feld y, Baufortschritt in % */
  b: number[][];
  /** Von Gegnern gesehene Truppen: Kennung, Spieler, x, y, Anzahl, Marschrichtung (-1 = steht), kämpft (0/1) */
  a: number[][];
};

const NODE_KEYS = ["tree", "bush", "mine"];
const OFFLINE_BOT_MS = 25_000;
const TV_EVERY = 5; // Takte
/** Ereignisse ohne Ortsangabe bzw. mit einem Ort, den ohnehin alle erfahren */
const PUBLIC_EVENTS = new Set<string | number>(["chat", "news", "peace", "age", "sleigh", "wonder", "win", "hero", "truce", "finale"]);
/** So weit um ein entdecktes Gebäude herum gilt das Dorf als bekannt */
const VILLAGE = 16;
/** Kämpfer in diesem Abstand zählen als eine Truppe */
const TROOP = 5;

export class GameHost {
  seats: Seat[] = [];
  clients = new Map<string, Client>();
  game: Game | null = null;
  bots: Bot[] = [];
  paused = false;
  pace = DEFAULT_PACE;
  land = DEFAULT_LAND;
  emptySince: number | null = Date.now();
  /** Lebende Kulisse der Startseite: darf alles sehen */
  scenery = false;
  private standIns = new Map<number, Bot>();
  /** Wer hat wen gefunden, und welche Gebäude kennt mindestens ein Gegner? */
  private met: Set<number>[] = [];
  private spotted = new Set<number>();
  private open = false;
  private readonly cam = new BattleCam();
  /** Ereignisse, die auf das nächste Bild der Kampfansicht warten */
  private felt: (string | number)[][] = [];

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
        seat = { pid, name: name || `Spieler ${this.seats.length + 1}`, color: this.freeColor(), team: this.freeTeam(), bot: 0, faction: this.freeFaction(), on: true, offAt: 0 };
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
  private freeFaction(): number { const l = FACTIONS.map((_, f) => f).filter((f) => !this.seats.some((s) => s.faction === f)); return l[(Math.random() * l.length) | 0] ?? 0; }
  private boss(): string | null { return (this.seats.find((s) => s.pid && s.on) ?? this.seats.find((s) => s.pid))?.pid ?? null; }

  lobby(): void {
    const boss = this.boss();
    for (const c of this.clients.values()) {
      const msg: LobbyMsg = {
        t: "lobby", pace: this.pace, land: this.land, code: this.code, you: this.seats.findIndex((s) => s.pid === c.pid), boss: c.pid === boss, phase: this.game ? "game" : "lobby",
        seats: this.seats.map(({ name, color, team, bot, faction, on }) => ({ name, color, team, bot, faction, on: on || bot > 0 })),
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
      case "eyes": c.noEyes = m.on === false; return;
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
      if (FACTIONS[Number(m.faction)]) s.faction = Number(m.faction);
      if (m.color === "next") { let k = s.color; do k = (k + 1) % 6; while (k !== s.color && this.seats.some((q) => q !== s && q.color === k)); s.color = k; }
      if (m.team === "next") s.team = (s.team + 1) % Math.max(2, this.seats.length);
    }
    if (boss) {
      const i = Number(m.i), s = this.seats[i];
      if (m.t === "pace") this.pace = (this.pace + 1) % PACES.length;
      if (m.t === "land") this.land = (this.land + 1) % LANDS.length;
      if (m.t === "bot+" && this.seats.length < MAX_PLAYERS) {
        const names = ["Schneekönigin", "Knecht Ruprecht", "Nussknacker", "Frau Holle", "Krampus", "Zimtstern"].filter((n) => !this.seats.some((q) => q.name === n));
        this.seats.push({ pid: null, name: names[0] ?? "Computer", color: this.freeColor(), team: this.freeTeam(), bot: BOT_DEFAULT, faction: this.freeFaction(), on: true, offAt: 0 });
      } else if (m.t === "bot" && s?.bot) s.bot = ((s.bot % (BOT_LEVELS.length - 1)) + 1) as BotLevel;
      else if (m.t === "faction" && s?.bot && FACTIONS[Number(m.f)]) s.faction = Number(m.f);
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
    this.game = new Game(this.seats.map((s) => ({ name: s.name, team: s.team, color: s.color, bot: s.bot, faction: s.faction })), seed, this.pace, this.land);
    this.bots = this.seats.flatMap((s, i) => (s.bot ? [new Bot(this.game!, i, s.bot)] : []));
    this.standIns.clear();
    this.paused = false;
    this.met = this.seats.map(() => new Set());
    this.spotted.clear();
    this.cam.reset();
    this.open = false;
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
        this.seats.push({ pid: c.pid, name: `Spieler ${this.seats.length + 1}`, color: this.freeColor(), team: this.freeTeam(), bot: 0, faction: this.freeFaction(), on: true, offAt: 0 });
      }
    }
    this.lobby();
  }

  private sync(c: Client): void {
    const g = this.game!;
    c.known.clear();
    c.synced = true;
    const you = this.seats.findIndex((s) => s.pid === c.pid);
    if (you < 0 && !this.scenery) return this.screen(c, []);
    const msg: StartMsg = {
      t: "start", mv: g.mv, peace: g.peace, you, size: g.map.size, seed: g.map.seed, terrain: g.map.terrain.join(""), starts: g.map.starts,
      nodes: g.nodes.map((n) => [n.id, NODE_KEYS.indexOf(n.t), n.tx, n.ty]),
      players: g.players.map(({ name, color, team, bot, faction }) => ({ name, color, team, bot, faction })),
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
        if (!b) { b = new Bot(g, i, BOT_STAND_IN); this.standIns.set(i, b); g.events.push({ to: -1, d: ["news", `${s.name} ist weg, der Computer übernimmt`] }); }
        b.step();
      }
    });
    g.step();
    this.flush();
  }

  /** Alle gefunden? Einmal aufgedeckt bleibt die Karte offen */
  private discover(): void {
    const g = this.game!, S = g.map.size;
    g.players.forEach((p, i) => {
      if (!p.alive) return;
      for (const b of g.buildings) {
        if (g.ally(i, b.o) || (this.met[i].has(b.o) && this.spotted.has(b.id))) continue;
        for (let y = b.ty; y < b.ty + b.size; y++) for (let x = b.tx; x < b.tx + b.size; x++) if (g.vis[i][y * S + x]) { this.met[i].add(b.o); this.spotted.add(b.id); }
      }
    });
    const alive = g.players.map((_, i) => i).filter((i) => g.players[i].alive);
    const people = alive.filter((i) => this.seats[i].pid); // Computer haben nichts zu verbergen
    this.open ||= g.winner >= 0 || (people.length ? people : alive).every((i) => alive.every((o) => g.ally(i, o) || this.met[i].has(o)));
  }

  private screen(c: Client, events: (string | number)[][]): void {
    const g = this.game!, tree = g.buildings.find((b) => b.t === "wonder" && b.prog >= 1);
    const msg: TvMsg = {
      t: "tv", k: g.tick, pause: this.paused, size: g.map.size, open: this.open, fight: this.cam.on && !c.noEyes, v: events, b: [], a: [],
      players: g.players.map(({ name, color, team, bot, faction }) => ({ name, color, team, bot, faction })), pl: this.stats(),
      met: this.seats.map((s, i) => (s.pid ? [...this.met[i]] : null)),
      wonder: tree ? [tree.o, Math.max(0, Math.ceil(WONDER_SECONDS - (g.time - tree.since)))] : null,
    };
    if (this.open) {
      const cells = [...g.map.terrain].map(String);
      for (const n of g.nodes) cells[n.ty * g.map.size + n.tx] = String(NODE_KEYS.indexOf(n.t) + 2);
      const map = cells.join("");
      if (c.known.get("map") !== map) { c.known.set("map", map); msg.map = map; }
      const known = g.buildings.filter((b) => this.spotted.has(b.id));
      // Versteckte Außenposten bleiben geheim, bis sie jemand sieht
      msg.b = g.buildings.filter((b) => g.winner >= 0 || known.some((q) => q.o === b.o && Math.hypot(q.x - b.x, q.y - b.y) < VILLAGE))
        .map((b) => [BUILDING_KEYS.indexOf(b.t), b.o, b.tx, b.ty, Math.floor(b.prog * 100)]);
      msg.a = this.troops();
    }
    c.send(JSON.stringify(msg));
  }

  /** Sieht gerade ein Gegner diese Figur? */
  private spied(u: Unit): boolean {
    const g = this.game!;
    return g.winner >= 0 || g.players.some((p, i) => p.alive && !g.ally(i, u.o) && g.vis[i][(u.y | 0) * g.map.size + (u.x | 0)] === 1);
  }

  /** Kämpfer zu Truppen zusammenfassen, aber nur die, die ein Gegner gerade sieht: Überraschungsangriffe bleiben geheim.
   *  Späher und Dorfbewohner zählen nicht */
  private troops(): number[][] {
    const g = this.game!;
    let out: { id: number; o: number; list: Unit[] }[] = [];
    for (const u of g.units) {
      if (u.inside || u.t === "scout" || !UNITS[u.t].military || !this.spied(u)) continue;
      const near = out.filter((q) => q.o === u.o && q.list.some((v) => Math.hypot(v.x - u.x, v.y - u.y) < TROOP));
      if (near.length) out = out.filter((q) => !near.includes(q));
      out.push({ id: Math.min(u.id, ...near.map((q) => q.id)), o: u.o, list: [u, ...near.flatMap((q) => q.list)] });
    }
    return out.map(({ id, o, list }) => {
      const mean = (f: (u: Unit) => number, of = list) => of.reduce((n, u) => n + f(u), 0) / of.length;
      const going = list.filter((u) => u.anim === 1);
      const dir = going.length * 2 > list.length ? Math.atan2(mean((u) => Math.sin(u.dir), going), mean((u) => Math.cos(u.dir), going)) : null;
      const round = (v: number) => Math.round(v * 100) / 100;
      return [id, o, round(mean((u) => u.x)), round(mean((u) => u.y)), list.length, dir === null ? -1 : round((dir + 2 * Math.PI) % (2 * Math.PI)), list.some((u) => u.anim === 6) ? 1 : 0];
    });
  }

  private stats(): number[][] {
    return this.game!.players.map((p) => [p.age, p.alive ? 1 : 0, p.pop, Math.round(p.stats.gathered), p.stats.kills, p.stats.lost, p.stats.gifts, p.rave && p.alive ? 1 + Math.floor((this.game!.time - p.rave) * 10) : 0, p.sparta ? 1 : 0, p.candles, Math.ceil(p.finale), Math.max(0, Math.ceil(this.game!.truce - this.game!.time))]);
  }

  private flush(): void {
    const g = this.game!;
    if (g.tick % TV_EVERY === 0 || g.winner >= 0) this.discover();
    const S = g.map.size;
    const enc = new Map<number, string>();
    const raw = new Map<number, (number | string)[]>();
    for (const u of g.units) {
      if (u.inside) continue;
      const a = [u.id, 0, UNIT_KEYS.indexOf(u.t), u.o, Math.round(u.x * 32), Math.round(u.y * 32), Math.ceil((u.hp / u.mhp) * 100), u.anim, ((Math.round((u.dir / 6.2832) * 64) % 64) + 64) % 64, u.carry >= 3 ? (u.ck === "food" ? 1 : u.ck === "wood" ? 2 : 3) : 0, u.burn > 0 ? 1 : 0, u.tier + 1, (u.rage > g.time ? 1 : 0) | (u.ward > g.time ? 2 : 0) | (u.weak > g.time ? 4 : 0) | (u.stun > g.time ? 8 : 0) | (u.daze > g.time ? 32 : 0)];
      raw.set(u.id, a); enc.set(u.id, a.join());
    }
    for (const b of g.buildings) {
      const a = [b.id, 1, BUILDING_KEYS.indexOf(b.t), b.o, b.tx, b.ty, Math.ceil((b.hp / b.mhp) * 100), Math.floor(b.prog * 100), g.players[b.o].age, (b.queue.length ? 1 : 0) + (b.burn > 0 ? 2 : 0), b.t === "tower" ? g.players[b.o].towers : b.t === "castle" ? g.players[b.o].castles : g.players[b.o].walls];
      raw.set(b.id, a); enc.set(b.id, a.join());
    }
    for (const f of g.gifts) { const a = [f.id, 3, 0, -1, Math.round(f.x * 32), Math.round(f.y * 32)]; raw.set(f.id, a); enc.set(f.id, a.join()); }

    const events = g.events, gone = g.gone;
    g.events = []; g.gone = [];
    const pl = this.stats();
    const watched = !this.scenery && [...this.clients.values()].some((c) => c.synced && !c.noEyes && !this.seats.some((s) => s.pid === c.pid));
    const due = watched && !this.paused && g.tick % EYE_EVERY === 0;
    if (!watched) this.cam.reset(); else if (due) this.cam.step(g);
    if (this.cam.on) this.felt.push(...events.map((ev) => ev.d)); else this.felt.length = 0;
    const fight = due && this.cam.on ? JSON.stringify(this.cam.frame(g, raw, this.felt.splice(0), (q) => (q.k === 0 ? this.spied(q) : this.spotted.has(q.id)))) : "";

    for (const c of this.clients.values()) {
      if (!c.synced) continue;
      const you = this.seats.findIndex((s) => s.pid === c.pid);
      if (you < 0 && !this.scenery) {
        const shown = events.filter((ev) => ev.to === -1 && PUBLIC_EVENTS.has(ev.d[0])).map((ev) => ev.d);
        if (shown.length || this.paused || g.tick % TV_EVERY === 0) this.screen(c, shown);
        if (fight && !c.noEyes) c.send(fight);
        continue;
      }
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
      for (const u of g.units) if (!u.inside && (g.ally(you, u.o) || see(u.x, u.y) || (u.tier >= 0 && g.players[u.o].finale > 0))) put(u.id);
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
        const a = [q.id, q.queue.map((i) => [i.hero !== undefined ? `hero${i.hero + 1}` : i.u ?? i.tech, Math.round((1 - i.left / i.total) * 50) * 2]), q.rally ? [q.rally.x, q.rally.y] : 0, q.rallyRes ?? 0, q.auto ?? 0, q.held];
        const k = "b" + q.id, s = JSON.stringify(a);
        if (c.known.get(k) !== s) { c.known.set(k, s); b.push(a); }
      }
      const p = you >= 0 ? g.players[you] : null;
      const msg: SnapMsg = {
        t: "s", k: g.tick, e, r, n: gone, b, pl, pause: this.paused,
        v: events.filter((ev: GameEvent) => (ev.to === -1 || ev.to === you) && (!ev.see || see(Number(ev.d[ev.d[0] === "shot" ? 1 : 2]), Number(ev.d[ev.d[0] === "shot" ? 2 : 3])) || (ev.d[0] === "shot" && see(Number(ev.d[3]), Number(ev.d[4]))))).map((ev) => ev.d),
        me: p ? [Math.floor(p.food), Math.floor(p.wood), Math.floor(p.gold), p.pop, p.cap, p.age, p.bell ? 1 : 0, Math.round(g.rates.food), Math.round(g.rates.wood), p.path.reduce((a, w) => a | (1 << PATH_KEYS.indexOf(w)), 0), ...TECH_KEYS.map((k) => p[k]), Math.max(0, Math.ceil(p.heroAt - g.time)), Math.max(0, Math.ceil(p.powerAt - g.time))] : undefined,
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
