// src/games/glutwacht/defs.ts — alle Spielwerte. Balancing passiert hier.
export const TICK_RATE = 20;
export const MAX_PLAYERS = 8;
export const COLORS = ["#ff5a3c", "#2f9bff", "#ffd02e", "#3ecf6a", "#b36bff", "#ff8ad1", "#23d3c8", "#f4efe4"];

export type Good = "wood" | "food" | "stone" | "fur" | "clay" | "ore" | "iron";
export const GOODS: readonly Good[] = ["wood", "food", "stone", "fur", "clay", "ore", "iron"];
export const GOOD_NAMES: Record<Good, string> = { wood: "Holz", food: "Nahrung", stone: "Stein", fur: "Fell", clay: "Lehm", ore: "Erz", iron: "Eisen" };
export type Stock = Record<Good, number>;
export type Cost = Partial<Stock>;

export type Size = "klein" | "mittel" | "gross";
export const SIZES: Record<Size, { label: string; tiles: number; beacons: number }> = {
  klein: { label: "Klein, etwa 10 Minuten", tiles: 84, beacons: 3 },
  mittel: { label: "Mittel, etwa 15 Minuten", tiles: 108, beacons: 4 },
  gross: { label: "Groß, etwa 25 Minuten", tiles: 132, beacons: 5 },
};
export type Mood = "mild" | "rau" | "gnadenlos";
export const MOODS: Record<Mood, { label: string; beasts: number; damage: number; cold: number; embers: number }> = {
  mild: { label: "Mild", beasts: 0.65, damage: 0.65, cold: 0.75, embers: 5 },
  rau: { label: "Rau", beasts: 1, damage: 1, cold: 1, embers: 3 },
  gnadenlos: { label: "Gnadenlos", beasts: 1.45, damage: 1.35, cold: 1.3, embers: 2 },
};

export const DAY = 105, NIGHT = 65; // Sekunden
export const SIGHT = { day: 9.5, night: 7.5, storm: 6 };

export const PLAYER = {
  speed: 3.3, radius: 0.3,
  /** Verlust je Sekunde */
  hunger: 0.44, cold: 0.5, coldNight: 1.25, storm: 1.7, freeze: 2.6, starve: 1.6,
  /** Ab hier isst jeder von selbst aus dem gemeinsamen Vorrat */
  eatAt: 55, meal: 25,
  swing: 0.5, reach: 1.55, damage: 12, perBlade: 8,
  shot: 0.95, range: 8.5, arrow: 13, perBow: 9,
  downFor: 30, revive: 2,
};
/** Weiter dürfen sich zwei Mitspieler nicht voneinander entfernen: halbe Breite und Höhe des Bildes in Kacheln */
export const LEASH = { u: 12, v: 8 };

export const NODE = { tree: 0, bush: 1, mine: 2, clay: 3 } as const;
export const NODES = [
  { good: "wood" as Good, amount: 4, verb: "Holz hacken" },
  { good: "food" as Good, amount: 4, verb: "Beeren pflücken" },
  { good: "stone" as Good, amount: 6, verb: "Stein brechen" },
  { good: "clay" as Good, amount: 5, verb: "Lehm graben" },
];

export type BeastKind = "hare" | "deer" | "wolf" | "boar" | "bear" | "boss" | "dragon";
export type BeastDef = { hp: number; speed: number; damage: number; reach: number; windup: number; rest: number; radius: number; shy: boolean; notice: number; loot: Cost; name: string };
export const BEASTS: Record<BeastKind, BeastDef> = {
  hare: { hp: 8, speed: 3.6, damage: 0, reach: 0, windup: 0, rest: 0, radius: 0.2, shy: true, notice: 3.5, loot: { food: 2 }, name: "Hase" },
  deer: { hp: 30, speed: 3.7, damage: 0, reach: 0, windup: 0, rest: 0, radius: 0.4, shy: true, notice: 4.5, loot: { food: 4, fur: 2 }, name: "Hirsch" },
  wolf: { hp: 34, speed: 3.5, damage: 8, reach: 1.15, windup: 0.3, rest: 0.9, radius: 0.35, shy: false, notice: 7.5, loot: { fur: 1 }, name: "Wolf" },
  boar: { hp: 75, speed: 3, damage: 15, reach: 1.25, windup: 0.5, rest: 1.2, radius: 0.45, shy: false, notice: 5, loot: { food: 3, fur: 1 }, name: "Keiler" },
  bear: { hp: 190, speed: 2.8, damage: 22, reach: 1.7, windup: 0.65, rest: 1.3, radius: 0.65, shy: false, notice: 6, loot: { food: 5, fur: 4 }, name: "Bär" },
  boss: { hp: 850, speed: 2.7, damage: 26, reach: 2.3, windup: 0.8, rest: 1.2, radius: 1.1, shy: false, notice: 99, loot: {}, name: "Der Urbär" },
  dragon: { hp: 1400, speed: 1.9, damage: 24, reach: 2.9, windup: 0.75, rest: 1.1, radius: 1.3, shy: false, notice: 99, loot: {}, name: "Rauhgrimm, der Frostdrache" },
};
export const BEAST_KEYS = Object.keys(BEASTS) as BeastKind[];
export const STOMP = { radius: 3.6, damage: 30, windup: 1.3, every: 7 };

/** Finale: kreist und speit Frost von oben, landet dann für eine Weile. Nur am Boden erreichen ihn Klingen. Zeiten in Sekunden */
export const DRAGON = {
  /** Pause nach dem Urbären */ after: 12, air: 13, ground: 17, land: 1.7, rise: 1.3, fly: 6.5, circle: 7.5,
  spit: { every: 3.4, windup: 1.5, radius: 1.9, damage: 20 }, breath: { every: 5.5, windup: 1.25, damage: 24 }, crash: { radius: 2.8, damage: 22 },
  /** Frost kühlt aus und drückt getroffene Feuer */ chill: 28, douse: 18,
};

export type Build = "fire" | "wall" | "tower" | "spikes" | "mud" | "oven";
/** pass: Mitspieler können hindurch, Tiere nicht. Steht auch auf Eis */
export const BUILDS: Record<Build, { name: string; text: string; cost: Cost; hp: number; pass?: boolean }> = {
  fire: { name: "Lagerfeuer", text: "Wärmt und heilt. Braucht Holz.", cost: { wood: 5 }, hp: 60 },
  wall: { name: "Palisade", text: "Hält Tiere auf, ihr könnt durch.", cost: { wood: 2 }, hp: 110, pass: true },
  tower: { name: "Wachturm", text: "Schießt von selbst auf Raubtiere.", cost: { stone: 10, clay: 4 }, hp: 260 },
  spikes: { name: "Stachelbarrikade", text: "Hält auf und verletzt, wer dagegen anrennt.", cost: { wood: 4, stone: 2 }, hp: 90, pass: true },
  mud: { name: "Lehmwall", text: "Hält dreimal so viel aus wie eine Palisade.", cost: { wood: 3, clay: 3 }, hp: 330, pass: true },
  oven: { name: "Ofen", text: "Wärmt weit, spart Holz, gart Essen und schmilzt Erz zu Eisen.", cost: { wood: 6, stone: 8, clay: 6 }, hp: 320 },
};
export const BUILD_KEYS = Object.keys(BUILDS) as Build[];
export const FIRE = { start: 70, max: 160, perWood: 28, warm: 4.3, heat: 11, heal: 3.2 };
/** burn: Verbrauch gegenüber dem Lagerfeuer, auch im Sturm. meal: so viel sättigt Gegartes. smelt: Sekunden je Eisen */
export const OVEN = { warm: 6.5, burn: 0.5, meal: 42, smelt: 1 };
export const TOWER = { range: 9, damage: 11, every: 1.1 };
/** Schaden am Tier bei jedem Biss in die Stacheln und beim Hineinrennen */
export const SPIKES = { bite: 13, charge: 34 };

export type Upgrade = "blade" | "coat" | "bow" | "axe" | "pick" | "torch";
/** Gilt für die ganze Gruppe, eine Stufe nach der anderen, nur an einem Feuer. Was Eisen braucht, entsteht nur am Ofen */
export const UPGRADES: Record<Upgrade, { name: string; text: string; cost: Cost }[]> = {
  blade: [
    { name: "Steinklingen", text: "Alle schlagen härter zu.", cost: { stone: 4, fur: 1 } },
    { name: "Eisenklingen", text: "Alle schlagen viel härter zu.", cost: { iron: 3, wood: 6 } },
    { name: "Geschliffene Klingen", text: "Die schärfsten Klingen der Wildnis.", cost: { iron: 4, stone: 10 } },
  ],
  coat: [
    { name: "Pelzmäntel", text: "Alle frieren langsamer.", cost: { fur: 7 } },
    { name: "Beschlagene Mäntel", text: "Noch wärmer, und Bisse tun weniger weh.", cost: { fur: 8, iron: 2 } },
  ],
  bow: [
    { name: "Bögen", text: "Alle können schießen.", cost: { wood: 10, fur: 2 } },
    { name: "Eisenpfeile", text: "Pfeile treffen viel härter.", cost: { wood: 8, fur: 2, iron: 2 } },
  ],
  axe: [{ name: "Steinaxt", text: "Jeder Hieb bringt doppelt Holz.", cost: { wood: 3, stone: 4 } }],
  pick: [{ name: "Spitzhacke", text: "Doppelt Stein, und im Fels steckt Erz.", cost: { wood: 5, stone: 6, fur: 2 } }],
  torch: [{ name: "Fackeln", text: "Nachts seht ihr weiter und friert weniger.", cost: { wood: 6, food: 3 } }],
};
export const UPGRADE_KEYS = Object.keys(UPGRADES) as Upgrade[];
export const TORCH = { sight: 1.8, cold: 0.8 };
/** Anteil des Schadens, der durch beschlagene Mäntel geht */
export const ARMOR = 0.82;

/** Sofort verbraucht, geht überall */
export const SALVE = { name: "Heilsalbe", text: "Heilt alle in der Nähe sofort.", cost: { food: 3, clay: 2 } as Cost, heal: 45, radius: 7 };

/** Alles, was man herausfinden kann. Die Zutaten ergeben sich aus den Kosten: Wer genau diese Sorten zusammenlegt, hat die Idee.
 *  id: Bau, "salve" oder Ausrüstung mit Stufe, z. B. "blade1" */
export type Recipe = { id: string; name: string; text: string; cost: Cost };
export const RECIPES: readonly Recipe[] = [
  ...BUILD_KEYS.map((id) => ({ id: id as string, ...BUILDS[id] })),
  { id: "salve", ...SALVE },
  ...UPGRADE_KEYS.flatMap((u) => UPGRADES[u].map((q, i) => ({ id: u + (i + 1), ...q }))),
];
/** Das kann jeder von Anfang an */
export const BASICS: readonly string[] = ["fire", "wall"];
export const MIX_MAX = 3;
export const sorts = (c: Cost): Good[] => GOODS.filter((g) => c[g]);

export type SiteKind = "camp" | "beacon" | "hut" | "chest";
export const SITE_KEYS: readonly SiteKind[] = ["camp", "beacon", "hut", "chest"];
/** Ein Leuchtfeuer zu entzünden kostet Zeit und mit jedem weiteren mehr. Zu mehreren geht es schneller */
export const BEACON = { cost: (lit: number): Cost => ({ wood: 14 + lit * 7, stone: lit * 6 }), seconds: 16, warm: 5 };

export const canPay = (s: Stock, c: Cost): boolean => GOODS.every((g) => s[g] >= (c[g] ?? 0));
