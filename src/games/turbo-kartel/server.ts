// src/games/turbo-kartel/server.ts — Einstieg des Spiels auf dem Server.
// PLATZHALTER aus dem Branch "basis": darf vom Branch "turbo-kartel" komplett ersetzt werden.
import type { Conn, GameModule } from "../types";

const conns = new Set<Conn>();

const game: GameModule = {
  id: "turbo-kartel",
  title: "Turbo Kartel",
  tagline: "Rennspiel für alle Handys im WLAN",
  ready: false,
  tickMs: 50,
  open(conn) { conns.add(conn); },
  message(conn, data) { conn.send(data); }, // Echo, zum Testen der Verbindung
  close(conn) { conns.delete(conn); },
  tick() {},
  rooms: () => [],
};
export default game;
