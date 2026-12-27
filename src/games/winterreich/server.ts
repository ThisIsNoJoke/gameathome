// src/games/winterreich/server.ts — verbindet die Räume mit dem gemeinsamen Server (siehe ../types.ts)
import type { Conn, GameModule } from "../types";
import { Rooms, RTS_TICK_MS } from "./host";

const rooms = new Rooms();

const game: GameModule = {
  id: "winterreich",
  title: "Winterreich",
  tagline: "Baue ein Dorf, sammle Rohstoffe und erobere die Nachbarn",
  ready: true,
  tickMs: RTS_TICK_MS,
  open(c: Conn) { rooms.get(c.room).join(c.pid, c.name, c.watch, c.send); },
  message(c, data) { rooms.get(c.room).receive(c.pid, typeof data === "string" ? data : new TextDecoder().decode(data)); },
  close(c) { rooms.get(c.room).leave(c.pid, c.send); },
  tick() { rooms.tick(); },
  rooms: () => rooms.open(),
};
export default game;
