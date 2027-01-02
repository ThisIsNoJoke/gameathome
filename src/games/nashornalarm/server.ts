// src/games/nashornalarm/server.ts — Anschluss an den gemeinsamen Server
import { TICK_RATE } from "../../kit/burg/world";
import { arcade } from "../../kit/rooms";
import { HERDS, minutes } from "./defs";
import { Nashornalarm } from "./engine";
import { STYLES } from "./map";

export default arcade({
  id: "nashornalarm", title: "Nashornalarm", tagline: "Gemeinsam einmauern, bevor die Nashörner kommen: Gold und Holz holen, Burg ausbauen, Gefangene befreien",
  tickRate: TICK_RATE, maxSeats: 8, teams: false, fill: 4,
  botNames: ["Bruno Brett", "Mörtel-Mia", "Kelle", "Zaunkönig", "Nagel", "Frau Latte", "Pfosten", "Klopfer"],
  options: [
    { key: "map", label: "Gegend", standard: "savanne", values: STYLES.map((s) => ({ v: s.id, label: s.name })) },
    { key: "hard", label: "Nashörner", standard: "mittel", values: [{ v: "leicht", label: "gemütlich" }, { v: "mittel", label: "wütend" }, { v: "schwer", label: "rasend" }] },
    { key: "herds", label: "Länge", standard: "100", slider: true, values: HERDS.map((n) => ({ v: String(n), label: `${n} Herden, etwa ${Math.round(minutes(n))} min` })) },
    { key: "size", label: "Kartengröße", standard: "gross", values: [{ v: "gross", label: "groß" }, { v: "riesig", label: "riesig" }] },
    { key: "free", label: "Wer erwischt wird", standard: "ja", values: [{ v: "ja", label: "kann befreit werden" }, { v: "nein", label: "ist endgültig raus" }] },
  ],
  skips: true,
  create: (seats, settings) => new Nashornalarm(seats, settings),
});
