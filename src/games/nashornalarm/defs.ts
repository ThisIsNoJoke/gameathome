// src/games/nashornalarm/defs.ts — alle Spielwerte. Balancing passiert hier. Kosten: [Gold, Holz].
import { T } from "../../kit/burg/land";
import type { Defs } from "../../kit/burg/world";

export const DEFS: Defs = {
  goods: ["Gold", "Holz"], start: [70, 90],
  store: { [T.Tree]: 110, [T.Vein]: 4500 },
  builds: [
    { id: "wall", name: "Mauer", text: "Hält Nashörner auf. Ihr selbst klettert drüber.", size: 1, secs: 1.1, hp: [170, 430, 1000, 2300, 5200], cost: [[0, 8], [10, 8], [26, 14], [65, 26], [150, 55]] },
    { id: "sling", name: "Steinschleuder", text: "Günstiger Turm gegen alles Kleine.", size: 1, secs: 2.5, hp: [150, 260, 420, 700, 1100], cost: [[35, 25], [40, 20], [85, 35], [180, 60], [380, 110]],
      shot: [9, 18, 35, 70, 140].map((dmg, i) => ({ way: "pfeil", dmg, range: 5.6 + i * 0.25, every: 0.85, speed: 13 })) },
    { id: "mine", name: "Goldmine", text: "Muss auf eine Goldader. Die Ader ist irgendwann fast leer.", size: 2, secs: 4, vein: true, hp: [260, 420, 700, 1100], cost: [[0, 35], [60, 30], [150, 60], [340, 110]], make: [[2.4, 0], [4.4, 0], [7.5, 0], [12, 0]] },
    { id: "saw", name: "Sägewerk", text: "Fällt Bäume im Umkreis. Wer alles fällt, steht im Freien.", size: 2, secs: 4, hp: [260, 420, 700], cost: [[35, 15], [55, 30], [130, 60]], take: { tile: T.Tree, good: 1, rate: [1.5, 2.7, 4.5], reach: 6.5 } },
    { id: "thorn", name: "Dornenwall", text: "Schwächer als Mauer, aber wer dagegen rennt, tut sich weh.", size: 1, secs: 1.4, hp: [120, 300, 700, 1600], cost: [[12, 14], [25, 18], [60, 30], [140, 60]], thorns: [14, 34, 80, 180] },
    { id: "mud", name: "Schlammwerfer", text: "Bremst alle im Umkreis des Treffers.", size: 1, secs: 3, hp: [160, 280, 460], cost: [[70, 40], [90, 45], [200, 80]],
      shot: [[6, 0.6], [14, 0.5], [32, 0.4]].map(([dmg, slow], i) => ({ way: "wucht", dmg, range: 5.5 + i * 0.4, every: 1.6, speed: 9, splash: 1.3 + i * 0.2, slow: [slow, 2.2] })) },
    { id: "shop", name: "Werkstatt", text: "Schaltet Katapult, Speerturm und Forschung frei.", size: 2, secs: 5, most: 1, hp: [320], cost: [[90, 80]] },
    { id: "cata", name: "Katapult", text: "Große Brocken treffen ganze Gruppen. Gut gegen Panzer.", size: 2, secs: 4.5, need: "shop", hp: [300, 480, 760, 1200], cost: [[130, 80], [150, 70], [320, 120], [650, 220]],
      shot: [34, 72, 150, 310].map((dmg, i) => ({ way: "wucht", dmg, range: 7.2 + i * 0.3, every: 2.3, speed: 8, splash: 1.7 + i * 0.1 })) },
    { id: "spear", name: "Speerturm", text: "Sehr weit, sehr hart, aber langsam.", size: 1, secs: 4, need: "shop", hp: [200, 340, 560, 900], cost: [[150, 70], [180, 70], [380, 130], [760, 240]],
      shot: [80, 170, 350, 720].map((dmg, i) => ({ way: "pfeil", dmg, range: 9 + i * 0.5, every: 2.8, speed: 20 })) },
    { id: "hut", name: "Flickhütte", text: "Repariert alles im Umkreis von selbst.", size: 2, secs: 4, hp: [260, 420, 680], cost: [[70, 60], [120, 70], [260, 120]], mend: { share: [0.008, 0.015, 0.026], reach: 5 } },
    { id: "salt", name: "Salzstein", text: "Nashörner in der Nähe lecken lieber daran, als euch zu jagen.", size: 1, secs: 2, most: 2, hp: [700, 1700, 4000], cost: [[45, 30], [110, 50], [260, 110]], lure: 8 },
  ],
  mobs: [
    { id: "calf", name: "Kalb", hp: 42, speed: 3.75, size: 0.36, dmg: 9, every: 1, gold: 5, bite: 0.5 },
    { id: "rhino", name: "Nashorn", hp: 120, speed: 3.15, size: 0.55, dmg: 24, every: 1.3, gold: 11, bite: 1 },
    { id: "ram", name: "Rammbock", hp: 170, speed: 2.9, size: 0.6, dmg: 30, every: 1.4, gold: 18, bite: 1.5 },
    { id: "tank", name: "Panzerbulle", hp: 430, speed: 2.1, size: 0.85, dmg: 62, every: 1.7, gold: 38, bite: 2, big: true, soft: { pfeil: 0.55, wucht: 1.35 } },
    { id: "giant", name: "Koloss", hp: 1500, speed: 1.75, size: 1.15, dmg: 150, every: 2, gold: 120, bite: 3, big: true, soft: { pfeil: 0.8, wucht: 1.1 } },
    { id: "boss", name: "Urhorn", hp: 5200, speed: 2, size: 1.6, dmg: 300, every: 1.9, gold: 500, bite: 3, big: true, boss: true, soft: { pfeil: 0.85 } },
  ],
  techs: [
    { id: "dmg", name: "Scharfe Steine", text: "Türme +18 % Schaden", cost: [[100, 40], [240, 90], [520, 180], [1000, 320]] },
    { id: "wall", name: "Dicke Balken", text: "Gebäude +22 % Haltbarkeit", cost: [[80, 80], [200, 160], [440, 300], [900, 520]] },
    { id: "yield", name: "Gute Werkzeuge", text: "Minen und Sägewerke +20 %", cost: [[90, 50], [220, 110], [460, 220]] },
    { id: "boots", name: "Flinke Stiefel", text: "Ihr lauft 9 % schneller", cost: [[60, 30], [150, 60], [320, 120]] },
  ],
};
export const KALB = 0, NASHORN = 1, RAMME = 2, PANZER = 3, KOLOSS = 4, URHORN = 5;

/** Was Nashörner aushalten, je nach Zahl der Spieler. Zu dritt ist es am schwersten, sich zu helfen. Allein und zu zweit ist Gefangenschaft nicht gleich das Ende */
export const FEW = [1, 1, 1.05, 0.86, 1];
/** hp: Leben, grow: Zuwachs je Herde, count: Menge, lives: so oft darf jemand gefangen werden (je Spieler), first: Sekunden bis zur ersten Herde, boss: Wucht des Urhorns, mild: verloren ist erst, wenn die Leben aus sind */
export const HARD = {
  leicht: { hp: 0.5, grow: 1.065, count: 0.48, lives: 4, first: 50, boss: 0.55, mild: true },
  mittel: { hp: 0.82, grow: 1.11, count: 0.7, lives: 3, first: 42, boss: 0.9, mild: false },
  schwer: { hp: 1, grow: 1.135, count: 0.84, lives: 2, first: 36, boss: 1, mild: false },
};
export const PAUSE = 42, MOST_MOBS = 64, ESCAPE_TAPS = 45, RESCUE_SECONDS = 2;
