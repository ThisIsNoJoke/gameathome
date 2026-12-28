// src/games/breitseite/server.ts — Anschluss an den gemeinsamen Server
import { arcade } from "../../kit/rooms";
import { TICK_RATE } from "./defs";
import { Breitseite } from "./engine";
import { MAPS } from "./maps";

export default arcade({
  id: "breitseite", title: "Breitseite", tagline: "Seeschlacht in zwei Teams: Schiff ausrüsten, Truppen begleiten, Festung versenken",
  tickRate: TICK_RATE, maxSeats: 8, teams: true, fill: 6,
  botNames: ["Backbord", "Planke", "Sturmböe", "Kielholm", "Anker", "Lotte Luv", "Smutje", "Muschel"],
  options: [
    { key: "map", label: "Seekarte", standard: "strassen", values: MAPS.map((m) => ({ v: m.id, label: m.name })) },
    { key: "time", label: "Höchstens", standard: "12", values: [{ v: "8", label: "8 min" }, { v: "12", label: "12 min" }, { v: "20", label: "20 min" }] },
  ],
  create: (seats, settings) => new Breitseite(seats, settings),
});
