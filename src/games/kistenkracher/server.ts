// src/games/kistenkracher/server.ts — Anschluss an den gemeinsamen Server
import { arcade } from "../../kit/rooms";
import { Kistenkracher, TICK_RATE } from "./engine";

export default arcade({
  id: "kistenkracher", title: "Kistenkracher", tagline: "Bomben legen im Labyrinth, Kisten schieben, als Letzter stehen",
  tickRate: TICK_RATE, maxSeats: 8, teams: false, fill: 4,
  botNames: ["Lunte", "Schwefel", "Rußnase", "Zunder", "Knirsch", "Pulver", "Docht", "Funzel"],
  options: [
    { key: "map", label: "Spielfeld", standard: "labyrinth", values: [{ v: "labyrinth", label: "Labyrinth" }, { v: "gitter", label: "Gitter" }, { v: "hallen", label: "Lagerhallen" }] },
    { key: "wins", label: "Siege zum Gewinnen", standard: "3", values: [{ v: "1", label: "1" }, { v: "3", label: "3" }, { v: "5", label: "5" }] },
  ],
  create: (seats, settings) => new Kistenkracher(seats, settings),
});
