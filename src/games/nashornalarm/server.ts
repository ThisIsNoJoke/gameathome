// src/games/nashornalarm/server.ts — Anschluss an den gemeinsamen Server
import { TICK_RATE } from "../../kit/burg/world";
import { arcade } from "../../kit/rooms";
import { Nashornalarm } from "./engine";
import { STYLES } from "./map";

export default arcade({
  id: "nashornalarm", title: "Nashornalarm", tagline: "Gemeinsam einmauern, bevor die Nashörner kommen: Gold und Holz holen, Burg ausbauen, Gefangene befreien",
  tickRate: TICK_RATE, maxSeats: 8, teams: false, fill: 4,
  botNames: ["Bruno Brett", "Mörtel-Mia", "Kelle", "Zaunkönig", "Nagel", "Frau Latte", "Pfosten", "Klopfer"],
  options: [
    { key: "map", label: "Gegend", standard: "savanne", values: STYLES.map((s) => ({ v: s.id, label: s.name })) },
    { key: "hard", label: "Nashörner", standard: "mittel", values: [{ v: "leicht", label: "gemütlich" }, { v: "mittel", label: "wütend" }, { v: "schwer", label: "rasend" }] },
    { key: "herds", label: "Länge", standard: "12", values: [{ v: "8", label: "8 Herden, 7 min" }, { v: "12", label: "12 Herden, 10 min" }, { v: "18", label: "18 Herden, 14 min" }] },
  ],
  skips: true,
  create: (seats, settings) => new Nashornalarm(seats, settings),
});
