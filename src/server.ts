// src/server.ts
import { ARENA } from "./game/engine";
import { RoomManager, type ClientData } from "./game/rooms";
import { encodeServerMessage, parsePlayerInput, type Role } from "./protocol/messages";

const PORT = Number(process.env.PORT ?? 3000);
const TICK_RATE = 20; // 20 Hz -> Clients interpolieren per requestAnimationFrame

const roomManager = new RoomManager();

setInterval(() => {
  roomManager.tickAll((room, players) => {
    const snapshot = encodeServerMessage({
      type: "state",
      room: room.code,
      tick: room.engine.tick,
      arena: ARENA,
      players,
    });

    for (const ws of room.screens) {
      ws.send(snapshot);
    }

    for (const [playerId, ws] of room.pads) {
      const me = room.engine.players.get(playerId);
      if (!me) continue;

      ws.send(
        encodeServerMessage({
          type: "pad_state",
          room: room.code,
          playerId,
          score: me.score,
          color: me.color,
        })
      );
    }
  });
}, 1000 / TICK_RATE);

const server = Bun.serve<ClientData>({
  port: PORT,
  hostname: "0.0.0.0",

  async fetch(req, srv) {
    const url = new URL(req.url);

    if (url.pathname === "/ws") {
      const roleParam = url.searchParams.get("role");
      const role: Role = roleParam === "screen" ? "screen" : "pad";
      const roomCode = (url.searchParams.get("room") ?? roomManager.makeRoomCode()).toUpperCase();
      const playerName = url.searchParams.get("name")?.slice(0, 16) || undefined;
      const id = crypto.randomUUID().slice(0, 8);

      const upgraded = srv.upgrade(req, {
        data: { id, roomCode, role, playerName },
      });
      return upgraded ? undefined : new Response("WebSocket upgrade failed", { status: 400 });
    }

    if (url.pathname === "/api/room") {
      const code = url.searchParams.get("code") ?? "";
      return Response.json(roomManager.getStats(code));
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

      if (role === "screen") {
        const room = roomManager.joinScreen(roomCode, ws);
        ws.send(encodeServerMessage({ type: "join", role: "screen", room: room.code }));
        return;
      }

      const { room, player } = roomManager.joinPad(roomCode, id, ws, playerName);
      ws.send(
        encodeServerMessage({
          type: "join",
          role: "pad",
          room: room.code,
          playerId: player.id,
          color: player.color,
        })
      );
    },

    message(ws, raw) {
      const { id, roomCode, role } = ws.data;
      if (role !== "pad") return;

      const input = parsePlayerInput(raw);
      if (!input) return;

      roomManager.pushInput(roomCode, id, input);
    },

    close(ws) {
      roomManager.leave(ws);
    },
  },
});

console.log(`Party Game Server läuft auf http://0.0.0.0:${server.port} (TV: /tv, Pad: /pad)`);
