// src/games/querschlaeger/server.ts — Anschluss an den gemeinsamen Server
import { arcade } from "../../kit/rooms";
import { Querschlaeger, TICK_RATE } from "./engine";
import { MAPS } from "./maps";

export default arcade({
  id: "querschlaeger", title: "Querschläger", tagline: "Zwei Panzerteams, und jeder Schuss prallt von den Wänden ab",
  tickRate: TICK_RATE, maxSeats: 8, teams: true, fill: 6,
  botNames: ["Blech", "Niete", "Kette", "Kimme", "Rost", "Bolzer", "Stahlhelga", "Rumpel"],
  options: [
    { key: "map", label: "Karte", standard: "hof", values: [...MAPS.map((m) => ({ v: m.id, label: m.name })), { v: "zufall", label: "Zufall" }] },
    { key: "mode", label: "Ziel", standard: "punkte", values: [{ v: "punkte", label: "Abschüsse" }, { v: "leben", label: "Je 3 Leben" }] },
    { key: "time", label: "Spielzeit", standard: "4", values: [{ v: "2", label: "2 min" }, { v: "4", label: "4 min" }, { v: "8", label: "8 min" }] },
    { key: "friendly", label: "Mitspieler treffen", standard: "aus", values: [{ v: "aus", label: "Aus" }, { v: "an", label: "An" }] },
  ],
  create: (seats, settings) => new Querschlaeger(seats, settings),
});
