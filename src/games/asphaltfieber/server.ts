// src/games/asphaltfieber/server.ts — Einstieg für den Server. Räume und Aufstellung kommen aus src/kit/rooms.ts.
import { arcade } from "../../kit/rooms";
import { Race } from "./race";
import { TRACKS } from "./track";

export default arcade({
  id: "asphaltfieber", title: "Asphaltfieber", tagline: "GT-Rennen aus der Fahrersicht am eigenen Handy, der Fernseher zeigt das Feld von oben",
  tickRate: 30, skips: true, maxSeats: 8, teams: false, fill: 6,
  botNames: ["Rasmus", "Odile", "Tarek", "Milva", "Jorik", "Senta", "Bosse", "Imke"],
  options: [
    { key: "track", label: "Strecke", standard: "nebeltal", values: TRACKS.map((t) => ({ v: t.id, label: t.name })) },
    { key: "laps", label: "Runden", standard: "3", values: [{ v: "1", label: "1" }, { v: "2", label: "2" }, { v: "3", label: "3" }, { v: "5", label: "5" }] },
    { key: "help", label: "Aufholhilfe", standard: "an", values: [{ v: "an", label: "An" }, { v: "aus", label: "Aus" }] },
  ],
  create: (seats, settings) => new Race(seats, settings),
});
