// src/games/alte-mauern/server.ts — Anschluss an den gemeinsamen Server
import { TICK_RATE } from "../../kit/burg/world";
import { arcade } from "../../kit/rooms";
import { AlteMauern } from "./engine";
import { STYLES } from "./map";

export default arcade({
  id: "alte-mauern", title: "Alte Mauern", tagline: "Turmverteidigung in einer untergegangenen Stadt: Herdfeuer entzünden, Lücken schließen, gemeinsam die Nacht des Steinkönigs überstehen",
  tickRate: TICK_RATE, maxSeats: 8, teams: false, fill: 4,
  botNames: ["Meister Quader", "Zinne", "Wendeltreppe", "Frau Söller", "Schlussstein", "Erker", "Mauerblume", "Kragstein"],
  options: [
    { key: "map", label: "Karte", standard: "vierlande", values: STYLES.map((s) => ({ v: s.id, label: s.name })) },
    { key: "hard", label: "Gegner", standard: "mittel", values: [{ v: "leicht", label: "zahm" }, { v: "mittel", label: "zäh" }, { v: "schwer", label: "gnadenlos" }] },
    { key: "waves", label: "Länge", standard: "14", values: [{ v: "9", label: "9 Wellen, 8 min" }, { v: "14", label: "14 Wellen, 11 min" }, { v: "20", label: "20 Wellen, 15 min" }] },
  ],
  skips: true,
  create: (seats, settings) => new AlteMauern(seats, settings),
});
