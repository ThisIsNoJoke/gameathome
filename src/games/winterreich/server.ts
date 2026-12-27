// src/games/winterreich/server.ts — Einstieg des Spiels auf dem Server.
// PLATZHALTER aus dem Branch "basis": darf vom Branch "winterreich" komplett ersetzt werden.
import type { Conn, GameModule } from "../types";

const conns = new Set<Conn>();

const game: GameModule = {
  id: "winterreich",
  title: "Winterreich",
  tagline: "Baue ein Dorf, sammle Rohstoffe und erobere die Nachbarn",
  ready: false,
  tickMs: 50,
  open(conn) { conns.add(conn); },
  message(conn, data) { conn.send(data); }, // Echo, zum Testen der Verbindung
  close(conn) { conns.delete(conn); },
  tick() {},
  rooms: () => [],
};
export default game;
