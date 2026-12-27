// src/games/malen-raten/server.ts — Anschluss an den gemeinsamen Server
import type { GameModule } from "../types";
import { Room } from "./room";

const EMPTY_MS = 5 * 60_000;
const rooms = new Map<string, Room>();

const game: GameModule = {
  id: "malen-raten", title: "Malen und Raten", tagline: "Einer malt, alle anderen tippen, was es sein soll", ready: true, tickMs: 200,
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
  rooms: () => [...rooms.values()].filter((r) => r.conns.size).map((r) => ({ code: r.code, players: r.players.map((p) => p.name), running: r.phase !== "lobby" })),
};
export default game;
