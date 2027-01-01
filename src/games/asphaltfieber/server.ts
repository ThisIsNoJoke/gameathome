// src/games/asphaltfieber/server.ts — Einstieg für den Server. Räume und Aufstellung kommen aus src/kit/rooms.ts.
import type { Conn, GameModule } from "../types";
import { arcade } from "../../kit/rooms";
import { carIndex } from "./cars";
import { Race } from "./race";
import { TRACKS } from "./track";

/** Autowahl je Gerät. Die Räume in src/kit kennen sie nicht, darum merkt sie sich das Spiel selbst; jedes Handy schickt sie beim Verbinden */
const picks = new Map<string, { c: Conn; car: number }>();

const game = arcade({
  id: "asphaltfieber", title: "Asphaltfieber", tagline: "GT-Rennen aus der Fahrersicht am eigenen Handy, der Fernseher zeigt das Feld von oben",
  tickRate: 30, skips: true, maxSeats: 8, teams: false, fill: 6,
  botNames: ["Rasmus", "Odile", "Tarek", "Milva", "Jorik", "Senta", "Bosse", "Imke"],
  options: [
    { key: "track", label: "Strecke", standard: "nebeltal", values: TRACKS.map((t) => ({ v: t.id, label: t.name })) },
    { key: "laps", label: "Runden", standard: "3", values: [{ v: "1", label: "1" }, { v: "2", label: "2" }, { v: "3", label: "3" }, { v: "5", label: "5" }] },
    { key: "help", label: "Aufholhilfe", standard: "an", values: [{ v: "an", label: "An" }, { v: "aus", label: "Aus" }] },
  ],
  create: (seats, settings) => new Race(seats, settings, undefined, (pid) => picks.get(pid)?.car),
});
export default {
  ...game,
  message(c, data) {
    if (typeof data === "string" && data.length < 80 && data.includes('"car"')) {
      try { const m = JSON.parse(data) as { t?: unknown; v?: unknown } | null, i = carIndex(m?.v); if (m?.t === "car") { if (i >= 0) picks.set(c.pid, { c, car: i }); return; } } catch { return; }
    }
    game.message(c, data);
  },
  close(c) { game.close(c); if (picks.get(c.pid)?.c === c) picks.delete(c.pid); /* nicht, wenn schon die neue Verbindung da ist */ },
} satisfies GameModule;
