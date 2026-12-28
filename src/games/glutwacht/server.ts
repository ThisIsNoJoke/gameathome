// src/games/glutwacht/server.ts — Anschluss an den gemeinsamen Server
import type { GameModule } from "../types";
import { TICK_RATE } from "./defs";
import { Rooms } from "./host";

const rooms = new Rooms();

const game: GameModule = {
  id: "glutwacht",
  title: "Glutwacht",
  tagline: "Gemeinsam überleben: Wildnis erkunden, Feuer hüten, Raubtiere abwehren",
  ready: true,
  tickMs: 1000 / TICK_RATE,
  open(conn) { rooms.join(conn); },
  message(conn, data) { rooms.receive(conn, data); },
  close(conn) { rooms.leave(conn); },
  tick() { rooms.tick(); },
  rooms: () => rooms.open(),
};
export default game;
