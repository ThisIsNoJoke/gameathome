// src/games/winterreich/defs.ts — Spielwerte. Alles, was man am Balancing drehen will, steht hier.

export const TICK_RATE = 10;
export const DT = 1 / TICK_RATE;
export const POP_CAP = 80;
export const MAX_PLAYERS = 6;

export type Cost = { food?: number; wood?: number; gold?: number };
export type ResKind = "food" | "wood" | "gold";

export type UnitType = "villager" | "scout" | "spear" | "archer" | "knight" | "catapult";
export type BuildingType =
  | "tc" | "house" | "depot" | "farm" | "barracks" | "range" | "stable"
  | "workshop" | "smithy" | "tower" | "wonder";
export type NodeType = "tree" | "bush" | "mine";

export type UnitDef = {
  name: string; info: string; cost: Cost; time: number; hp: number; atk: number; cd: number;
  range: number; speed: number; sight: number; armor: number; pierce: number; age: number;
  pop: number; military: boolean; projectile?: "arrow" | "boulder"; splash?: number;
  bonus: Partial<Record<UnitType | "building", number>>;
};

export const UNITS: Record<UnitType, UnitDef> = {
  villager: { name: "Dorfbewohner", info: "Sammelt Rohstoffe und baut", cost: { food: 50 }, time: 8, hp: 35, atk: 3, cd: 1.4, range: 0, speed: 2.1, sight: 7, armor: 0, pierce: 0, age: 1, pop: 1, military: false, bonus: { building: 0.4 } },
  scout: { name: "Späher", info: "Schnell, erkundet die Karte", cost: { food: 60 }, time: 9, hp: 60, atk: 4, cd: 1.4, range: 0, speed: 3.9, sight: 11, armor: 0, pierce: 2, age: 1, pop: 1, military: true, bonus: { building: 0.2 } },
  spear: { name: "Speerträger", info: "Stark gegen Ritter", cost: { food: 40, wood: 25 }, time: 9, hp: 60, atk: 6, cd: 1.3, range: 0.35, speed: 2.1, sight: 8, armor: 1, pierce: 0, age: 1, pop: 1, military: true, bonus: { knight: 3, scout: 2.5, building: 0.6 } },
  archer: { name: "Bogenschütze", info: "Stark gegen Speerträger", cost: { wood: 35, gold: 30 }, time: 10, hp: 38, atk: 6, cd: 1.5, range: 5.5, speed: 2.1, sight: 9, armor: 0, pierce: 0, age: 1, pop: 1, military: true, projectile: "arrow", bonus: { spear: 1.5, building: 0.25 } },
  knight: { name: "Ritter", info: "Stark gegen Bogenschützen", cost: { food: 60, gold: 65 }, time: 14, hp: 120, atk: 11, cd: 1.5, range: 0, speed: 3.2, sight: 8, armor: 2, pierce: 3, age: 2, pop: 1, military: true, bonus: { archer: 1.3, catapult: 1.8, building: 0.5 } },
  catapult: { name: "Katapult", info: "Zertrümmert Gebäude", cost: { wood: 160, gold: 110 }, time: 22, hp: 80, atk: 26, cd: 4, range: 8, speed: 1.4, sight: 10, armor: 0, pierce: 5, age: 3, pop: 2, military: true, projectile: "boulder", splash: 1.4, bonus: { building: 3.2 } },
};

export type BuildingDef = {
  name: string; info: string; cost: Cost; time: number; hp: number; size: number; age: number;
  sight: number; pop?: number; trains?: UnitType[]; drop?: boolean; atk?: number; range?: number; walkable?: boolean;
};

export const BUILDINGS: Record<BuildingType, BuildingDef> = {
  tc: { name: "Rathaus", info: "Bildet Dorfbewohner aus. Fällt dein letztes Rathaus, bist du raus.", cost: { wood: 300, gold: 150 }, time: 60, hp: 1600, size: 4, age: 2, sight: 11, pop: 10, trains: ["villager", "scout"], drop: true, atk: 6, range: 7.5 },
  house: { name: "Haus", info: "Platz für 8 weitere Leute", cost: { wood: 40 }, time: 12, hp: 350, size: 2, age: 1, sight: 5, pop: 8 },
  depot: { name: "Lager", info: "Abgabestelle. Neben Wald oder Gold bauen!", cost: { wood: 70 }, time: 12, hp: 400, size: 2, age: 1, sight: 6, drop: true },
  farm: { name: "Feld", info: "Unendlich Nahrung für einen Dorfbewohner", cost: { wood: 50 }, time: 8, hp: 150, size: 2, age: 1, sight: 3, walkable: true },
  barracks: { name: "Kaserne", info: "Bildet Speerträger aus", cost: { wood: 130 }, time: 22, hp: 800, size: 3, age: 1, sight: 7, trains: ["spear"] },
  range: { name: "Schießstand", info: "Bildet Bogenschützen aus", cost: { wood: 140 }, time: 22, hp: 750, size: 3, age: 1, sight: 7, trains: ["archer"] },
  stable: { name: "Stall", info: "Bildet Ritter aus", cost: { wood: 150 }, time: 24, hp: 800, size: 3, age: 2, sight: 7, trains: ["knight"] },
  workshop: { name: "Werkstatt", info: "Baut Katapulte", cost: { wood: 200, gold: 60 }, time: 28, hp: 800, size: 3, age: 3, sight: 7, trains: ["catapult"] },
  smithy: { name: "Schmiede", info: "Bessere Waffen, Rüstung und Werkzeuge", cost: { wood: 120 }, time: 20, hp: 700, size: 2, age: 1, sight: 6 },
  tower: { name: "Wachturm", info: "Schießt auf Feinde", cost: { wood: 90, gold: 60 }, time: 26, hp: 700, size: 1, age: 2, sight: 11, atk: 9, range: 7.5 },
  wonder: { name: "Weihnachtsbaum", info: "Steht er 2½ Minuten, hast du gewonnen!", cost: { food: 600, wood: 700, gold: 600 }, time: 90, hp: 2200, size: 4, age: 3, sight: 12 },
};

export const BUILD_ORDER: BuildingType[] = ["house", "depot", "farm", "barracks", "range", "smithy", "stable", "tower", "tc", "workshop", "wonder"];

export const NODES: Record<NodeType, { name: string; kind: ResKind; amount: number }> = {
  tree: { name: "Tanne", kind: "wood", amount: 100 },
  bush: { name: "Beerenstrauch", kind: "food", amount: 200 },
  mine: { name: "Goldader", kind: "gold", amount: 700 },
};

export const GATHER_RATE: Record<ResKind | "farm", number> = { food: 0.95, wood: 0.85, gold: 0.8, farm: 0.72 };
export const CARRY = 10;

export type TechType = "age" | "weapons" | "armor" | "tools";
export const AGE_NAMES = ["", "Dorfzeit", "Ritterzeit", "Kaiserzeit"];
export const TECHS: Record<TechType, { name: string; info: string; at: BuildingType; levels: { cost: Cost; time: number; age: number }[] }> = {
  age: { name: "Zeitalter", info: "Schaltet neue Gebäude und Einheiten frei", at: "tc", levels: [{ cost: { food: 400 }, time: 30, age: 1 }, { cost: { food: 700, gold: 350 }, time: 40, age: 2 }] },
  tools: { name: "Werkzeuge", info: "Dorfbewohner sammeln 20 % schneller", at: "smithy", levels: [{ cost: { food: 100, wood: 80 }, time: 20, age: 1 }, { cost: { food: 200, gold: 120 }, time: 30, age: 2 }] },
  weapons: { name: "Waffen", info: "Alle Kämpfer machen mehr Schaden", at: "smithy", levels: [{ cost: { food: 120, gold: 60 }, time: 25, age: 1 }, { cost: { food: 250, gold: 180 }, time: 35, age: 2 }] },
  armor: { name: "Rüstung", info: "Alle Kämpfer halten mehr aus", at: "smithy", levels: [{ cost: { food: 120, wood: 80 }, time: 25, age: 1 }, { cost: { food: 250, gold: 150 }, time: 35, age: 2 }] },
};

export const WONDER_SECONDS = 150;
export const GIFT_FIRST = 150;
export const GIFT_EVERY = 110;
export const GIFT_LIFE = 90;

export const TEAM_COLORS = ["#d8313f", "#2f6fe0", "#f2b01e", "#8b45c9", "#19a08a", "#f07a24"];
export const TEAM_NAMES = ["Rot", "Blau", "Gelb", "Lila", "Türkis", "Orange"];
export const SHOUTS = ["Ho ho ho!", "Hilfe, ich werde angegriffen!", "Angriff!", "Wer will Frieden?", "Das Geschenk gehört mir!", "Gleich fliegen Steine!"];

export type BotLevel = 1 | 2 | 3 | 4 | 5 | 6;
/** Index = BotLevel, 0 = Mensch. Was die Stufen können, steht in ai.ts */
export const BOT_LEVELS = ["", "Kinderleicht", "Sehr leicht", "Leicht", "Mittel", "Schwer", "Extrem"];
export const BOT_DEFAULT: BotLevel = 3;
/** Vertretung für abwesende Menschen */
export const BOT_STAND_IN: BotLevel = 5;
