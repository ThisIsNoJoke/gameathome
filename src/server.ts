// src/server.ts
import type { ServerWebSocket } from "bun";
import { networkInterfaces } from "node:os";
import { ARENA, PULSE_COOLDOWN_TICKS, TICK_RATE, timeLeftSeconds } from "./game/engine";
import { RoomManager, type ClientData } from "./game/rooms";
import { closeGameSocket, handleGameRequest, messageGameSocket, openGameSocket, startGames, type GameSocketData } from "./games/host";
import {
  encodeServerMessage,
  parseClientPing,
  parsePlayerInput,
  parseStartRound,
  type Role,
} from "./protocol/messages";

const PORT = Number(process.env.PORT ?? 3000);

const roomManager = new RoomManager();

const MIME_TYPES: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon",
  ".json": "application/json; charset=utf-8",
};

function detectLanIps(): string[] {
  const override = process.env.ADVERTISE_HOST?.trim();
  if (override) return [override.replace(/^https?:\/\//, "").split("/")[0]];

  try {
    const out = Bun.spawnSync({ cmd: ["ifconfig"], stdout: "pipe", stderr: "ignore" });
    const text = new TextDecoder().decode(out.stdout);
    const found: string[] = [];
    for (const block of text.split(/\n(?=\S)/)) {
      const iface = /^(\S+):/.exec(block)?.[1] ?? "";
      if (iface === "lo") continue;
      const m = /\binet\s+(\d+\.\d+\.\d+\.\d+)\b/.exec(block);
      if (m && !found.includes(m[1])) {
        // WLAN-Interfaces bevorzugen (Hotspot / LAN), z. B. wlan0 vor Mobilfunk
        if (/^(wlan|swlan|ap)/.test(iface)) found.unshift(m[1]);
        else found.push(m[1]);
      }
    }
    if (found.length) return found;
  } catch {
    // ifconfig fehlt: unten geht es ohne weiter
  }
  try {
    return Object.values(networkInterfaces()).flatMap((l) => l ?? []).filter((a) => a.family === "IPv4" && !a.internal).map((a) => a.address);
  } catch {
    return []; // Android sperrt das je nach Version
  }
}

function locationHost(req: Request): string {
  return new URL(req.url).host;
}

function serveStatic(urlPath: string): Response {
  const match = /^\/(tv|pad)(?:\/(.*))?$/.exec(urlPath);
  if (!match) return new Response("Not found", { status: 404 });

  const dir = match[1];
  const rel = match[2] || "index.html";
  if (rel.includes("..") || !/^[a-zA-Z0-9._/-]+$/.test(rel)) {
    return new Response("Not found", { status: 404 });
  }
  const file = Bun.file(`./public/${dir}/${rel}`);
  if (!file.exists()) return new Response("Not found", { status: 404 });

  const ext = rel.slice(rel.lastIndexOf("."));
  return new Response(file, {
    headers: { "Content-Type": MIME_TYPES[ext] ?? "application/octet-stream" },
  });
}

setInterval(() => {
  roomManager.tickAll((room, players) => {
    const snapshot = encodeServerMessage({
      type: "state",
      room: room.code,
      tick: room.engine.tick,
      phase: room.engine.phase,
      round: room.engine.round,
      timeLeft: timeLeftSeconds(room.engine),
      arena: ARENA,
      players,
      orbs: room.engine.orbs,
      pulses: room.engine.pulses,
      winnerId: room.engine.winnerId,
      winnerName: room.engine.winnerName,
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
          phase: room.engine.phase,
          timeLeft: timeLeftSeconds(room.engine),
          cooldown: 1 - me.cooldownTicks / PULSE_COOLDOWN_TICKS,
          winnerName: room.engine.winnerName,
        })
      );
    }
  });
}, 1000 / TICK_RATE);

const server = Bun.serve<ClientData | GameSocketData>({
  port: PORT,
  hostname: "0.0.0.0",

  async fetch(req, srv) {
    const url = new URL(req.url);

    // Alle neueren Spiele: /, /g/<id>/, /ws/<id>, /api/games (siehe src/games/host.ts)
    const handled = await handleGameRequest(req, url, srv);
    if (handled !== null) return handled;

    if (url.pathname === "/ws") {
      const roleParam = url.searchParams.get("role");
      const role: Role = roleParam === "screen" ? "screen" : "pad";
      const roomCode = (url.searchParams.get("room") ?? roomManager.makeRoomCode()).toUpperCase();
      const playerName = url.searchParams.get("name")?.slice(0, 16) || undefined;
      const requestedId = url.searchParams.get("id") ?? "";
      const id = /^[a-zA-Z0-9_-]{4,16}$/.test(requestedId)
        ? requestedId
        : crypto.randomUUID().slice(0, 8);

      const upgraded = srv.upgrade(req, {
        data: { id, roomCode, role, playerName },
      });
      return upgraded ? undefined : new Response("WebSocket upgrade failed", { status: 400 });
    }

    if (url.pathname === "/api/room") {
      const code = url.searchParams.get("code") ?? "";
      return Response.json(roomManager.getStats(code));
    }

    if (url.pathname === "/health") {
      return Response.json({ ok: true });
    }

    if (url.pathname === "/api/info") {
      const ips = detectLanIps();
      const lanIp = ips[0] ?? null;
      return Response.json({
        port: PORT,
        lanIp,
        ipAddresses: ips,
        advertisedHost: lanIp ? `${lanIp}:${PORT}` : locationHost(req),
      });
    }

    if (url.pathname === "/diag") {
      const ips = detectLanIps();
      return new Response(
        `<!doctype html><meta charset="utf-8"><title>Orb Rush — Diagnose</title>` +
        `<body style="font-family:system-ui;background:#070b14;color:#e5eefb;padding:24px">` +
        `<h1 style="color:#a3e635">✅ Server erreichbar!</h1>` +
        `<p>Host: ${locationHost(req)} · LAN-/Hotspot-IP: ${ips.join(", ") || "unbekannt"} · Port: ${PORT}</p>` +
        `<p><a style="color:#22d3ee" href="/tv">Zum TV-Bildschirm</a></p></body>`,
        { headers: { "Content-Type": "text/html; charset=utf-8" } }
      );
    }

    if (url.pathname === "/tv" || url.pathname === "/pad" || url.pathname.startsWith("/tv/") || url.pathname.startsWith("/pad/")) {
      return serveStatic(url.pathname);
    }

    return new Response("Not found", { status: 404 });
  },

  websocket: {
    open(socket) {
      if (openGameSocket(socket)) return;
      const ws = socket as ServerWebSocket<ClientData>;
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

    message(socket, raw) {
      if (messageGameSocket(socket, raw)) return;
      const ws = socket as ServerWebSocket<ClientData>;
      const { id, roomCode, role } = ws.data;
      if (role === "screen") {
        if (parseStartRound(raw)) roomManager.startRound(roomCode);
        return;
      }

      const ping = parseClientPing(raw);
      if (ping) {
        ws.send(encodeServerMessage({ type: "pong", t: ping.t }));
        return;
      }

      const input = parsePlayerInput(raw);
      if (!input) return;

      roomManager.pushInput(roomCode, id, input);
    },

    close(socket) {
      if (closeGameSocket(socket)) return;
      roomManager.leave(socket as ServerWebSocket<ClientData>);
    },
  },
});

startGames();
console.log(`Party Game Server läuft auf http://0.0.0.0:${server.port} (Spiele: /, Orb Rush: /tv und /pad)`);
