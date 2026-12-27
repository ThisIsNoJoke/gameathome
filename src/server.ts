// src/server.ts
import type { ServerWebSocket } from "bun";

type Role = "screen" | "pad";

type ClientData = {
  id: string;
  roomCode: string;
  role: Role;
  playerName?: string;
};

type PlayerInput = {
  playerId: string;
  dx: number; // -1..1
  dy: number; // -1..1
  action: boolean;
  seq: number;
};

type PlayerState = {
  id: string;
  name: string;
  x: number;
  y: number;
  score: number;
  color: string;
  lastInputSeq: number;
};

type RoomState = {
  code: string;
  screens: Set<ServerWebSocket<ClientData>>;
  pads: Map<string, ServerWebSocket<ClientData>>;
  players: Map<string, PlayerState>;
  inputQueue: PlayerInput[];
  tick: number;
};

const PORT = Number(process.env.PORT ?? 3000);
const TICK_RATE = 20; // 20 Hz -> Clients interpolieren per requestAnimationFrame
const ARENA_W = 1280;
const ARENA_H = 720;
const SPEED_PER_TICK = 10;

const COLORS = ["#22d3ee", "#f97316", "#a3e635", "#f43f5e", "#eab308", "#c084fc"];
const rooms = new Map<string, RoomState>();

function makeRoomCode(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 4; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return rooms.has(code) ? makeRoomCode() : code;
}

function getOrCreateRoom(code: string): RoomState {
  const normalized = code.trim().toUpperCase() || makeRoomCode();
  let room = rooms.get(normalized);
  if (!room) {
    room = {
      code: normalized,
      screens: new Set(),
      pads: new Map(),
      players: new Map(),
      inputQueue: [],
      tick: 0,
    };
    rooms.set(normalized, room);
  }
  return room;
}

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

function stepRoom(room: RoomState): void {
  room.tick++;

  // Inputs aus Queue verarbeiten (server-autoritär)
  while (room.inputQueue.length > 0) {
    const input = room.inputQueue.shift()!;
    const player = room.players.get(input.playerId);
    if (!player) continue;

    const len = Math.hypot(input.dx, input.dy);
    const nx = len > 1 ? input.dx / len : input.dx;
    const ny = len > 1 ? input.dy / len : input.dy;

    player.x = clamp(player.x + nx * SPEED_PER_TICK, 24, ARENA_W - 24);
    player.y = clamp(player.y + ny * SPEED_PER_TICK, 24, ARENA_H - 24);
    player.lastInputSeq = input.seq;

    if (input.action) {
      player.score += 1;
    }
  }

  if (room.screens.size === 0 && room.pads.size === 0) {
    return;
  }

  const snapshot = JSON.stringify({
    type: "state",
    room: room.code,
    tick: room.tick,
    arena: { w: ARENA_W, h: ARENA_H },
    players: Array.from(room.players.values()),
  });

  for (const ws of room.screens) {
    ws.send(snapshot);
  }

  // Controller bekommen nur kompakte Status-Infos (eigener Slot + Score)
  for (const [playerId, ws] of room.pads) {
    const me = room.players.get(playerId);
    if (!me) continue;
    ws.send(
      JSON.stringify({
        type: "pad_state",
        room: room.code,
        playerId,
        score: me.score,
        color: me.color,
      })
    );
  }
}

setInterval(() => {
  for (const room of rooms.values()) {
    stepRoom(room);
    if (room.screens.size === 0 && room.pads.size === 0 && room.tick % 200 === 0) {
      rooms.delete(room.code);
    }
  }
}, 1000 / TICK_RATE);

const server = Bun.serve<ClientData>({
  port: PORT,
  hostname: "0.0.0.0", // erreichbar im lokalen WLAN / Hotspot

  async fetch(req, srv) {
    const url = new URL(req.url);

    if (url.pathname === "/ws") {
      const roleParam = url.searchParams.get("role");
      const role: Role = roleParam === "screen" ? "screen" : "pad";
      const roomCode = (url.searchParams.get("room") ?? makeRoomCode()).toUpperCase();
      const playerName = url.searchParams.get("name")?.slice(0, 16) || undefined;
      const id = crypto.randomUUID().slice(0, 8);

      const upgraded = srv.upgrade(req, {
        data: { id, roomCode, role, playerName },
      });
      return upgraded ? undefined : new Response("WebSocket upgrade failed", { status: 400 });
    }

    if (url.pathname === "/api/room") {
      const code = (url.searchParams.get("code") ?? "").toUpperCase();
      const room = code ? getOrCreateRoom(code) : getOrCreateRoom(makeRoomCode());
      return Response.json({
        room: room.code,
        players: room.players.size,
        screens: room.screens.size,
      });
    }

    if (url.pathname === "/tv" || url.pathname === "/") {
      return new Response(Bun.file("./public/tv/index.html"));
    }

    if (url.pathname === "/pad") {
      return new Response(Bun.file("./public/pad/index.html"));
    }

    return new Response("Not found", { status: 404 });
  },

  websocket: {
    open(ws) {
      const { id, roomCode, role, playerName } = ws.data;
      const room = getOrCreateRoom(roomCode);

      if (role === "screen") {
        room.screens.add(ws);
        ws.send(JSON.stringify({ type: "joined", role: "screen", room: room.code }));
        return;
      }

      room.pads.set(id, ws);
      const color = COLORS[room.players.size % COLORS.length];
      room.players.set(id, {
        id,
        name: playerName ?? `Spieler ${room.players.size + 1}`,
        x: ARENA_W / 2 + (Math.random() - 0.5) * 200,
        y: ARENA_H / 2 + (Math.random() - 0.5) * 200,
        score: 0,
        color,
        lastInputSeq: 0,
      });

      ws.send(JSON.stringify({ type: "joined", role: "pad", room: room.code, playerId: id, color }));
    },

    message(ws, raw) {
      const { id, roomCode, role } = ws.data;
      if (role !== "pad") return;

      const room = rooms.get(roomCode);
      if (!room) return;

      let parsed: { dx?: unknown; dy?: unknown; action?: unknown; seq?: unknown };
      try {
        parsed = JSON.parse(typeof raw === "string" ? raw : new TextDecoder().decode(raw));
      } catch {
        return;
      }

      const dx = typeof parsed.dx === "number" && Number.isFinite(parsed.dx) ? clamp(parsed.dx, -1, 1) : 0;
      const dy = typeof parsed.dy === "number" && Number.isFinite(parsed.dy) ? clamp(parsed.dy, -1, 1) : 0;
      const action = Boolean(parsed.action);
      const seq = typeof parsed.seq === "number" && Number.isFinite(parsed.seq) ? parsed.seq : 0;

      // Queue begrenzen, damit ein hängender Room keinen Speicher frisst
      if (room.inputQueue.length < 512) {
        room.inputQueue.push({ playerId: id, dx, dy, action, seq });
      }
    },

    close(ws) {
      const { id, roomCode, role } = ws.data;
      const room = rooms.get(roomCode);
      if (!room) return;

      if (role === "screen") {
        room.screens.delete(ws);
      } else {
        room.pads.delete(id);
        room.players.delete(id);
      }
    },
  },
});

console.log(`Party Game Server läuft auf http://0.0.0.0:${server.port} (TV: /tv, Pad: /pad)`);
