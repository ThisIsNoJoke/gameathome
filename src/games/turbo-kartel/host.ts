// src/games/turbo-kartel/host.ts — Räume, Verbindungen und Nachrichten
import type { Conn, OpenRoom } from "../types";
import {
  addRacer,
  BOT_LEVELS,
  createKartState,
  driftLevel,
  humans,
  KART_TICK_RATE,
  lapOf,
  LAPS,
  PILOTS,
  removeRacer,
  selectBotLevel,
  selectTrack,
  setInput,
  startRace,
  stepKartEngine,
  type KartEvent,
} from "./engine";
import { TRACKS, wrapAngle } from "./track";

const RECONNECT_GRACE_MS = 15_000;
const EMPTY_ROOM_TTL_MS = 60_000;

function decode(raw: string | Uint8Array): Record<string, unknown> | null {
  try {
    const parsed: unknown = JSON.parse(typeof raw === "string" ? raw : new TextDecoder().decode(raw));
    return parsed && typeof parsed === "object" ? (parsed as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

function clampAxis(value: unknown): number {
  return typeof value === "number" && Number.isFinite(value) ? Math.max(-1, Math.min(1, value)) : 0;
}

const r2 = (v: number) => Math.round(v * 100) / 100;
const r3 = (v: number) => Math.round(v * 1000) / 1000;

/** Übersetzt zwischen Rennlogik und Nachrichten eines Raums. */
export class KartGame {
  readonly state = createKartState();

  addPlayer(playerId: string, name?: string) {
    return addRacer(this.state, playerId, name);
  }

  removePlayer(playerId: string): void {
    removeRacer(this.state, playerId);
  }

  handlePadMessage(playerId: string, msg: Record<string, unknown>): void {
    if (msg.type === "start_round") startRace(this.state);
    else if (msg.type === "track") selectTrack(this.state, Number(msg.index));
    else if (msg.type === "bots") selectBotLevel(this.state, Number(msg.level));
    else if (msg.type === "pilot") {
      const kart = this.state.karts.get(playerId);
      const pilot = Number(msg.pilot);
      if (kart && Number.isInteger(pilot) && PILOTS[pilot]) kart.pilot = pilot;
    } else if (!("type" in msg)) {
      setInput(this.state, playerId, {
        steer: clampAxis(msg.dx),
        drift: Boolean(msg.drift),
        brake: Boolean(msg.brake),
        item: Boolean(msg.action),
      });
    }
  }

  handleScreenMessage(msg: Record<string, unknown>): void {
    if (msg.type === "start_round") startRace(this.state);
    else if (msg.type === "track") selectTrack(this.state, Number(msg.index));
    else if (msg.type === "bots") selectBotLevel(this.state, Number(msg.level));
  }

  step(): void {
    stepKartEngine(this.state);
  }

  screenState(): string {
    const s = this.state;
    return JSON.stringify({
      type: "state",
      tick: s.tick,
      rate: KART_TICK_RATE,
      phase: s.phase,
      round: s.round,
      count: s.phase === "countdown" ? Math.ceil(s.phaseTicks / KART_TICK_RATE) : 0,
      time: s.raceTick / KART_TICK_RATE,
      track: s.trackIndex,
      bots: s.botLevel,
      laps: LAPS,
      karts: [...s.karts.values()].map((k) => ({
        id: k.id,
        name: k.name,
        color: k.color,
        pilot: k.pilot,
        bot: k.bot,
        points: k.points,
        x: r2(k.x),
        y: r2(k.y),
        z: r2(k.z),
        h: r3(wrapAngle(k.h)),
        v: r2(k.v),
        s: r2(k.s),
        steer: r2(k.wheel),
        air: k.air,
        drift: k.drift,
        lvl: driftLevel(k),
        boost: r2(k.boost),
        spin: r2(k.spin),
        shield: r2(k.shield),
        safe: k.safe > 0,
        fall: k.falling > 0,
        hook: k.hookTime > 0 ? k.hookTarget : null,
        sparks: k.sparks,
        item: k.item,
        place: k.place,
        lap: lapOf(s, k),
        fin: k.finishTick === null ? null : r2(k.finishTick / KART_TICK_RATE),
      })),
      taken: s.sparkBack.flatMap((back, i) => (back > s.tick ? [i] : [])),
      traps: s.traps.map((t) => ({ id: t.id, x: r2(t.x), y: r2(t.y), z: r2(t.z), ...(t.oil ? { s: r2(t.oil.s), d: r2(t.oil.d) } : {}) })),
      shots: s.shots.map((t) => ({ id: t.id, x: r2(t.x), y: r2(t.y), z: r2(t.z), h: r2(t.h), c: s.karts.get(t.owner)?.color })),
      events: s.events,
    });
  }

  padState(playerId: string): string | null {
    const s = this.state;
    const k = s.karts.get(playerId);
    if (!k) return null;
    const mine: KartEvent[] = s.events.filter((e) => e.id === playerId || (e.t === "hook" && e.v === playerId));
    return JSON.stringify({
      type: "pad_state",
      name: k.name,
      color: k.color,
      pilot: k.pilot,
      phase: s.phase,
      track: s.trackIndex,
      bots: s.botLevel,
      count: s.phase === "countdown" ? Math.ceil(s.phaseTicks / KART_TICK_RATE) : 0,
      place: k.place,
      total: s.karts.size,
      lap: lapOf(s, k),
      laps: LAPS,
      sparks: k.sparks,
      item: k.item,
      lvl: driftLevel(k),
      v: Math.round(Math.abs(k.v)),
      boost: k.boost > 0,
      air: k.air,
      drift: k.drift !== 0,
      ride: s.track.theme === "hof" ? "tractor" : "car", // Fahrgeräusch, passend zu THEMES in client/world.js
      fin: k.finishTick !== null,
      points: k.points,
      events: mine,
    });
  }
}

type Room = {
  code: string;
  game: KartGame;
  screens: Set<Conn>;
  pads: Map<string, Conn>;
  /** Spieler ohne Verbindung und seit wann; ihr Fahrzeug fährt solange automatisch */
  away: Map<string, number>;
  emptySince: number;
};

export class Rooms {
  private readonly rooms = new Map<string, Room>();

  constructor(private readonly now: () => number = Date.now) {}

  join(conn: Conn): void {
    let room = this.rooms.get(conn.room);
    if (!room) {
      room = { code: conn.room, game: new KartGame(), screens: new Set(), pads: new Map(), away: new Map(), emptySince: this.now() };
      this.rooms.set(conn.room, room);
    }
    if (conn.watch) {
      room.screens.add(conn);
      return;
    }
    if (!room.game.addPlayer(conn.pid, conn.name)) {
      conn.send(JSON.stringify({ type: "full" }));
      return;
    }
    room.pads.set(conn.pid, conn);
    room.away.delete(conn.pid);
    conn.send(JSON.stringify({ type: "join", tracks: TRACKS.map((t) => t.name), bots: BOT_LEVELS }));
  }

  receive(conn: Conn, raw: string | Uint8Array): void {
    const room = this.rooms.get(conn.room);
    const msg = decode(raw);
    if (!room || !msg) return;
    if (msg.type === "ping") conn.send(JSON.stringify({ type: "pong", t: msg.t }));
    else if (conn.watch) room.game.handleScreenMessage(msg);
    else if (room.pads.get(conn.pid) === conn) room.game.handlePadMessage(conn.pid, msg);
  }

  leave(conn: Conn): void {
    const room = this.rooms.get(conn.room);
    if (!room) return;
    if (conn.watch) room.screens.delete(conn);
    else if (room.pads.get(conn.pid) === conn) {
      // sonst: alte Verbindung nach einem Reconnect
      room.pads.delete(conn.pid);
      room.away.set(conn.pid, this.now());
    }
    if (room.screens.size + room.pads.size === 0) room.emptySince = this.now();
  }

  tick(): void {
    const now = this.now();
    for (const room of this.rooms.values()) {
      for (const [pid, since] of room.away) {
        if (now - since < RECONNECT_GRACE_MS) continue;
        room.away.delete(pid);
        room.game.removePlayer(pid);
      }
      if (room.screens.size + room.pads.size === 0) {
        if (now - room.emptySince >= EMPTY_ROOM_TTL_MS) this.rooms.delete(room.code);
        continue;
      }
      room.game.step();
      if (room.screens.size > 0) {
        const snapshot = room.game.screenState();
        for (const conn of room.screens) conn.send(snapshot);
      }
      for (const [pid, conn] of room.pads) {
        const state = room.game.padState(pid);
        if (state) conn.send(state);
      }
    }
  }

  open(): OpenRoom[] {
    return [...this.rooms.values()]
      .filter((r) => r.screens.size > 0)
      .map((r) => ({ code: r.code, players: humans(r.game.state).map((k) => k.name), running: r.game.state.phase !== "lobby" }));
  }
}
