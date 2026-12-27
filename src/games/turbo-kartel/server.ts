// src/games/turbo-kartel/server.ts — Einstieg des Spiels auf dem Server (siehe ../types.ts)
import type { GameModule } from "../types";
import { KART_TICK_RATE } from "./engine";
import { Rooms } from "./host";

const rooms = new Rooms();

const game: GameModule = {
  id: "turbo-kartel",
  title: "Turbo Kartel",
  tagline: "3D-Rennen: Fernseher als Bildschirm, bis zu 10 Handys als Lenkrad",
  ready: true,
  tickMs: 1000 / KART_TICK_RATE,
  open(conn) { rooms.join(conn); },
  message(conn, data) { rooms.receive(conn, data); },
  close(conn) { rooms.leave(conn); },
  tick() { rooms.tick(); },
  rooms: () => rooms.open(),
};
export default game;
