// src/games/breitseite/server.ts — Anschluss an den gemeinsamen Server
import { arcade } from "../../kit/rooms";
import { MAX_SEATS, TICK_RATE } from "./defs";
import { Breitseite } from "./engine";
import { MAPS } from "./maps";
import { wire } from "./pack";

export default arcade({
  id: "breitseite", title: "Breitseite", tagline: "Seeschlacht in zwei bis vier Teams oder alle gemeinsam gegen die See: Schiff ausrüsten, Festung halten, Festung versenken",
  tickRate: TICK_RATE, maxSeats: MAX_SEATS, teams: (s) => s.mode === "see" ? 1 : MAPS.find((m) => m.id === s.map)?.harbors.length ?? 2, fill: 6,
  botNames: ["Backbord", "Planke", "Sturmböe", "Kielholm", "Anker", "Lotte Luv", "Smutje", "Muschel", "Bugspriet", "Hering", "Käpt'n Kork", "Leuchtboje", "Tauwerk", "Möwe", "Seestern", "Klabauter"],
  options: [
    { key: "mode", label: "Spielart", standard: "teams", values: [{ v: "teams", label: "Gegeneinander" }, { v: "see", label: "Gemeinsam gegen die See" }] },
    // Im Aufstellungsbild nur zu sehen, wenn gemeinsam gespielt wird (style.css)
    { key: "sea", label: "Stärke der See", standard: "mittel", values: [{ v: "leicht", label: "leicht" }, { v: "mittel", label: "mittel" }, { v: "schwer", label: "schwer" }] },
    { key: "map", label: "Seekarte", standard: "strassen", values: [...MAPS.map((m) => ({ v: m.id, label: m.name })), { v: "zufall", label: "Zufall" }] },
    { key: "time", label: "Höchstens", standard: "12", values: [{ v: "8", label: "8 min" }, { v: "12", label: "12 min" }, { v: "20", label: "20 min" }] },
  ],
  wire, skips: true,
  create: (seats, settings) => new Breitseite(seats, settings),
});
