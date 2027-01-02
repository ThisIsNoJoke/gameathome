// src/games/alte-mauern/defs.ts — alle Spielwerte. Balancing passiert hier. Kosten: [Gold, Holz, Stein].
import { T } from "../../kit/burg/land";
import type { Defs, Shot } from "../../kit/burg/world";

/** Vorteil jeder Ruine: gilt für alles, was im Umkreis ihres Herdfeuers steht */
export const RUINS = [
  { id: "turm", name: "Wachturm", perk: "Türme schießen 25 % weiter" },
  { id: "tempel", name: "Tempel", perk: "Magie-Türme machen 40 % mehr Schaden" },
  { id: "schmiede", name: "Schmiede", perk: "Bauen und Ausbauen 20 % billiger" },
  { id: "bergwerk", name: "Bergwerk", perk: "Zwei Adern, Goldminen bringen 50 % mehr" },
  { id: "kloster", name: "Kloster", perk: "Gebäude flicken sich von selbst" },
  { id: "wasser", name: "Wasserburg", perk: "Wassergraben, Mauern halten 50 % mehr aus" },
  { id: "arena", name: "Arena", perk: "60 % mehr Gold für erlegte Gegner" },
  { id: "archiv", name: "Archiv", perk: "Forschen ohne Werkstatt und zum halben Preis" },
] as const;
export const TURM = 0, TEMPEL = 1, SCHMIEDE = 2, BERGWERK = 3, KLOSTER = 4, WASSER = 5, ARENA = 6, ARCHIV = 7;
export const ZONES = ["Moor", "Frosthang", "Wüste", "Dornwald"] as const;
/** So weit vom Herdfeuer darf gebaut werden */
export const DOMAIN = 10.5;

const levels = (base: number, more: number, n: number, f: (dmg: number, i: number) => Partial<Shot> & Pick<Shot, "way" | "range" | "every" | "speed">): Shot[] => Array.from({ length: n }, (_, i) => { const dmg = Math.round(base * more ** i); return { dmg, ...f(dmg, i) }; });

export const DEFS: Defs = {
  goods: ["Gold", "Holz", "Stein"], start: [110, 80, 60],
  store: { [T.Tree]: 110, [T.Vein]: 4200, [T.Rubble]: 260 },
  builds: [
    { id: "fire", name: "Herdfeuer", short: "Erobert eine Ruine", text: "Erobert eine Ruine. Nur im Umkreis könnt ihr bauen. Das erste ist umsonst.", size: 2, secs: 3, socket: true, hp: [900, 1800, 3600], cost: [[180, 90, 90], [140, 80, 80], [360, 180, 180]] },
    { id: "wall", name: "Mauer", short: "Schließt Lücken", text: "Schließt Lücken. Gegner gehen lieber einen Umweg, solange es einen gibt.", size: 1, secs: 1, hp: [200, 520, 1200, 2700, 6000], cost: [[0, 0, 7], [8, 0, 10], [22, 0, 18], [60, 10, 32], [140, 20, 65]] },
    { id: "bow", name: "Bogenturm", short: "Gegen Boden und Luft", text: "Trifft Boden und Luft. Schwach gegen Panzer.", size: 1, secs: 2.2, hp: [160, 280, 460, 760, 1200], cost: [[40, 20, 0], [40, 20, 5], [90, 35, 12], [190, 60, 25], [400, 110, 50]],
      shot: levels(9, 1.95, 5, (_, i) => ({ way: "pfeil", range: 5.8 + i * 0.25, every: 0.8, speed: 15 })) },
    { id: "mortar", name: "Mörser", short: "Sprengt Gruppen", text: "Sprengt Gruppen und knackt Panzer. Nur am Boden.", size: 1, secs: 3.4, hp: [200, 340, 560, 900], cost: [[100, 20, 40], [120, 20, 45], [270, 40, 90], [560, 80, 170]],
      shot: levels(30, 2.05, 4, (_, i) => ({ way: "wucht", range: 6.8 + i * 0.3, every: 2.2, speed: 8, splash: 1.5 + i * 0.1, ground: true })) },
    { id: "frost", name: "Frostkristall", short: "Bremst Gegner", text: "Bremst alles in der Nähe seines Ziels, auch in der Luft.", size: 1, secs: 2.8, hp: [150, 260, 430], cost: [[70, 10, 35], [95, 15, 40], [210, 25, 80]],
      shot: [[8, 0.6], [18, 0.5], [40, 0.4]].map(([dmg, slow], i) => ({ way: "magie" as const, dmg, range: 5.4 + i * 0.4, every: 1.5, speed: 12, splash: 1.3 + i * 0.25, slow: [slow, 2.2] as [number, number] })) },
    { id: "rune", name: "Runenstein", short: "Blitze springen", text: "Blitze springen von Gegner zu Gegner. Gut gegen Geister und Dornen.", size: 1, secs: 3.4, hp: [180, 300, 500, 820], cost: [[120, 10, 60], [140, 10, 60], [310, 25, 110], [640, 50, 210]],
      shot: levels(20, 2, 4, (_, i) => ({ way: "magie", range: 5.6 + i * 0.25, every: 1.5, speed: 0, chain: 2 + i })) },
    { id: "kettle", name: "Giftkessel", short: "Vergiftet lange", text: "Wirkt langsam, aber lange. Gut gegen alles mit viel Leben.", size: 1, secs: 2.8, hp: [170, 290, 480], cost: [[80, 45, 10], [110, 50, 15], [240, 100, 30]],
      shot: [[10, 9], [22, 21], [48, 48]].map(([dmg, dps], i) => ({ way: "magie" as const, dmg, range: 5 + i * 0.4, every: 1.7, speed: 9, splash: 1.1 + i * 0.2, burn: [dps, 4] as [number, number], ground: true })) },
    { id: "shop", name: "Werkstatt", short: "Schaltet Neues frei", text: "Schaltet die Balliste, Forschung und Tauschen frei.", size: 2, secs: 5, most: 1, hp: [360], cost: [[80, 60, 40]] },
    { id: "bolt", name: "Balliste", short: "Schießt weit und hart", text: "Sehr weit, sehr hart, langsam. Gut gegen Trolle und Könige.", size: 1, secs: 4, need: "shop", hp: [200, 340, 560, 900], cost: [[150, 60, 30], [180, 60, 35], [380, 120, 70], [760, 220, 130]],
      shot: levels(85, 2.1, 4, (_, i) => ({ way: "pfeil", range: 9 + i * 0.5, every: 2.7, speed: 22 })) },
    { id: "mine", name: "Goldmine", short: "Bringt Gold", text: "Muss auf eine Goldader.", size: 2, secs: 4, vein: true, hp: [280, 440, 720, 1150], cost: [[0, 40, 0], [60, 30, 10], [150, 60, 25], [330, 110, 50]], make: [[2.4, 0, 0], [4.4, 0, 0], [7.5, 0, 0], [12, 0, 0]] },
    { id: "saw", name: "Sägewerk", short: "Bringt Holz", text: "Fällt Bäume im Umkreis.", size: 2, secs: 4, hp: [260, 420, 700], cost: [[35, 10, 10], [55, 25, 10], [130, 55, 25]], take: { tile: T.Tree, good: 1, rate: [1.5, 2.7, 4.5], reach: 7.5 } },
    { id: "quarry", name: "Steinmetz", short: "Bringt Stein", text: "Trägt Schutthaufen im Umkreis ab. Der Platz wird frei.", size: 2, secs: 4, hp: [280, 450, 750], cost: [[35, 20, 0], [60, 30, 5], [140, 60, 15]], take: { tile: T.Rubble, good: 2, rate: [1.4, 2.5, 4.2], reach: 8.5 } },
    { id: "hut", name: "Bauhütte", short: "Repariert von selbst", text: "Repariert alles im Umkreis von selbst.", size: 2, secs: 4, hp: [280, 450, 720], cost: [[70, 40, 30], [120, 50, 40], [260, 90, 80]], mend: { share: [0.008, 0.015, 0.026], reach: 5.5 } },
  ],
  mobs: [
    { id: "slime", name: "Schlickling", hp: 78, speed: 1.9, size: 0.42, dmg: 14, every: 1.2, gold: 8, bite: 0.5, soft: { pfeil: 1.1, magie: 0.75 } },
    { id: "blob", name: "Schlicktropfen", hp: 24, speed: 2.5, size: 0.25, dmg: 5, every: 1, gold: 2, bite: 0.5, soft: { pfeil: 1.1, magie: 0.75 } },
    { id: "wolf", name: "Frostwolf", hp: 48, speed: 3.5, size: 0.4, dmg: 12, every: 0.9, gold: 7, bite: 1, soft: { pfeil: 1.2 } },
    { id: "troll", name: "Eistroll", hp: 420, speed: 1.5, size: 0.75, dmg: 70, every: 1.8, gold: 38, bite: 2, big: true, soft: { pfeil: 0.85, magie: 1.25 } },
    { id: "beetle", name: "Panzerkäfer", hp: 100, speed: 2.05, size: 0.48, dmg: 22, every: 1.3, gold: 11, bite: 1, soft: { pfeil: 0.45, wucht: 1.4 } },
    { id: "scorpion", name: "Dünenskorpion", hp: 300, speed: 2.1, size: 0.7, dmg: 48, every: 1.3, gold: 32, bite: 1.5, big: true, soft: { pfeil: 0.6, wucht: 1.25 } },
    { id: "thorn", name: "Dornling", hp: 92, speed: 2.3, size: 0.42, dmg: 17, every: 1.1, gold: 9, bite: 1, soft: { magie: 1.3, wucht: 0.8 } },
    { id: "raven", name: "Aschenkrähe", hp: 46, speed: 2.9, size: 0.35, dmg: 11, every: 1, gold: 9, bite: 0.5, fly: true },
    { id: "ghost", name: "Mauergeist", hp: 130, speed: 1.8, size: 0.42, dmg: 24, every: 1.4, gold: 16, bite: 1, fly: true, soft: { pfeil: 0.35, magie: 1.6 } },
    { id: "king", name: "Steinkönig", hp: 6500, speed: 1.25, size: 1.35, dmg: 320, every: 2.2, gold: 500, bite: 3, big: true, boss: true, soft: { pfeil: 0.8, wucht: 1.1 } },
  ],
  techs: [
    { id: "dmg", name: "Scharfe Spitzen", text: "Türme +18 % Schaden", cost: [[90, 30, 20], [220, 70, 50], [480, 150, 100], [950, 280, 200]] },
    { id: "wall", name: "Alter Mörtel", text: "Gebäude +22 % Haltbarkeit", cost: [[70, 20, 60], [180, 50, 130], [400, 100, 260], [820, 200, 450]] },
    { id: "yield", name: "Gute Werkzeuge", text: "Minen, Sägewerke, Steinmetze +20 %", cost: [[90, 40, 20], [220, 90, 50], [460, 180, 100]] },
    { id: "hero", name: "Langbogen", text: "Ihr selbst schießt 60 % stärker und lauft 6 % schneller", cost: [[60, 30, 10], [150, 60, 20], [320, 120, 50], [650, 240, 100]] },
  ],
};
export const SLIME = 0, BLOB = 1, WOLF = 2, TROLL = 3, BEETLE = 4, SCORPION = 5, THORN = 6, RAVEN = 7, GHOST = 8, KING = 9;
/** Was aus jeder Landschaft kommt: Art, Punkte, ab Welle, Gewicht */
export const HORDES: [kind: number, points: number, from: number, weight: number][][] = [
  [[SLIME, 2, 1, 6], [BLOB, 0.7, 1, 2], [RAVEN, 1.6, 4, 2], [GHOST, 3, 7, 2]],
  [[WOLF, 1.5, 1, 6], [TROLL, 7, 4, 2.2], [GHOST, 3, 8, 1]],
  [[BEETLE, 2, 1, 6], [SCORPION, 6, 4, 2.4], [RAVEN, 1.6, 6, 1.5]],
  [[THORN, 2, 1, 6], [RAVEN, 1.6, 3, 2.5], [TROLL, 7, 9, 1]],
];
/** Wenige können sich schlechter helfen: Dann halten die Gegner weniger aus (Stelle = Zahl der Spieler) */
export const FEW = [1, 0.56, 0.74, 0.9, 1];
export const HARD = {
  leicht: { hp: 0.75, grow: 1.145, count: 0.7 },
  mittel: { hp: 1.05, grow: 1.19, count: 1 },
  schwer: { hp: 1.3, grow: 1.225, count: 1.2 },
};
export const FIRST = 65, PAUSE = 40, MOST_MOBS = 70, DOWN_SECONDS = 10, BOW = { dmg: 11, range: 4.6, every: 0.9 };
