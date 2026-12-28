// src/games/fingerfarben/server.ts — Anschluss an den gemeinsamen Server
import type { GameModule } from "../types";
import { Room } from "./room";

/** Bilder überstehen eine Pause: So lange bleibt ein leerer Raum liegen */
const EMPTY_MS = 60 * 60_000;
const rooms = new Map<string, Room>();

const game: GameModule = {
  id: "fingerfarben", title: "Fingerfarben", tagline: "Für Kinder: mit allen Fingern malen und ausmalen, auf mehreren Tablets am selben Bild", ready: true, tickMs: 10_000,
  open(c) {
    let r = rooms.get(c.room);
    if (!r) rooms.set(c.room, (r = new Room(c.room)));
    r.join(c);
  },
  message(c, data) { rooms.get(c.room)?.receive(c, data); },
  close(c) { rooms.get(c.room)?.leave(c); },
  tick() { for (const [code, r] of rooms) if (!r.conns.size && Date.now() - r.emptyAt > EMPTY_MS) rooms.delete(code); },
  rooms: () => [...rooms.values()].filter((r) => r.conns.size).map((r) => ({ code: r.code, players: [...r.conns.keys()].filter((c) => !c.watch).map((c) => c.name || "Kind"), running: true })),
};
export default game;
