// src/games/glutwacht/defs.ts — alle Spielwerte. Balancing passiert hier.
export const TICK_RATE = 20;
export const MAX_PLAYERS = 8;
export const COLORS = ["#ff5a3c", "#2f9bff", "#ffd02e", "#3ecf6a", "#b36bff", "#ff8ad1", "#23d3c8", "#f4efe4"];

export type Good = "wood" | "food" | "stone" | "fur";
export const GOODS: readonly Good[] = ["wood", "food", "stone", "fur"];
export const GOOD_NAMES: Record<Good, string> = { wood: "Holz", food: "Nahrung", stone: "Stein", fur: "Fell" };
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

export const NODE = { tree: 0, bush: 1, mine: 2 } as const;
export const NODES = [
  { good: "wood" as Good, amount: 4, verb: "Holz hacken" },
  { good: "food" as Good, amount: 4, verb: "Beeren pflücken" },
  { good: "stone" as Good, amount: 6, verb: "Stein brechen" },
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

export type Build = "fire" | "wall" | "tower";
export const BUILDS: Record<Build, { name: string; text: string; cost: Cost; hp: number }> = {
  fire: { name: "Lagerfeuer", text: "Wärmt und heilt. Braucht Holz.", cost: { wood: 5 }, hp: 60 },
  wall: { name: "Palisade", text: "Hält Tiere auf, ihr könnt durch.", cost: { wood: 2 }, hp: 110 },
  tower: { name: "Wachturm", text: "Schießt von selbst auf Raubtiere.", cost: { wood: 12, stone: 8 }, hp: 260 },
};
export const BUILD_KEYS = Object.keys(BUILDS) as Build[];
export const FIRE = { start: 70, max: 160, perWood: 28, warm: 4.3, heat: 11, heal: 3.2 };
export const TOWER = { range: 9, damage: 11, every: 1.1 };

export type Upgrade = "blade" | "coat" | "bow";
/** Gilt für die ganze Gruppe, eine Stufe nach der anderen, nur an einem Feuer */
export const UPGRADES: Record<Upgrade, { name: string; text: string; costs: Cost[] }> = {
  blade: { name: "Klingen", text: "Alle schlagen härter zu.", costs: [{ stone: 6, wood: 4 }, { stone: 12, fur: 3 }, { stone: 20, fur: 6 }] },
  coat: { name: "Pelzmäntel", text: "Alle frieren langsamer.", costs: [{ fur: 7 }, { fur: 16 }] },
  bow: { name: "Bögen", text: "Alle können schießen.", costs: [{ wood: 10, fur: 2 }, { wood: 14, stone: 10 }] },
};
export const UPGRADE_KEYS = Object.keys(UPGRADES) as Upgrade[];

export type SiteKind = "camp" | "beacon" | "hut" | "chest";
export const SITE_KEYS: readonly SiteKind[] = ["camp", "beacon", "hut", "chest"];
/** Ein Leuchtfeuer zu entzünden kostet Zeit und mit jedem weiteren mehr. Zu mehreren geht es schneller */
export const BEACON = { cost: (lit: number): Cost => ({ wood: 14 + lit * 7, stone: lit * 6 }), seconds: 16, warm: 5 };

export const canPay = (s: Stock, c: Cost): boolean => GOODS.every((g) => s[g] >= (c[g] ?? 0));
