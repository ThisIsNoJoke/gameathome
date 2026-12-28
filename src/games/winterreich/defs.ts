// src/games/winterreich/defs.ts — Spielwerte. Alles, was man am Balancing drehen will, steht hier.

export const TICK_RATE = 10;
export const DT = 1 / TICK_RATE;
export const POP_CAP = 80;

/** Spieltempo, in der Lobby wählbar. peace: Sekunden, in denen niemand angreifen kann. eco: Sammeln, Ausbilden, Bauen, Forschen. move: Laufen und Kämpfen. */
export const PACES = [
  { name: "Gemütlich", info: "15 Min. Frieden", eco: 0.42, move: 0.78, peace: 900 },
  { name: "Normal", info: "6 Min. Frieden", eco: 0.64, move: 0.88, peace: 360 },
  { name: "Schnell", info: "kein Frieden", eco: 1.1, move: 1, peace: 0 },
] as const;
export const DEFAULT_PACE = 1;

/** Kartengröße, in der Lobby wählbar. Kantenlänge in Kacheln für 2, 3 bis 4 und 5 bis 6 Spieler. */
export const LANDS = [
  { name: "Mittel", info: "kurze Wege", size: [64, 80, 96] },
  { name: "Groß", info: "Platz für jeden", size: [90, 112, 132] },
  { name: "Riesig", info: "weite Reisen", size: [120, 144, 168] },
] as const;
export const DEFAULT_LAND = 1;
export const MAX_PLAYERS = 6;

export type Cost = { food?: number; wood?: number; gold?: number };
export type ResKind = "food" | "wood" | "gold";

export type UnitType =
  | "villager" | "scout" | "spear" | "archer" | "knight" | "catapult"
  | "sword" | "skirm" | "crossbow" | "horsearcher" | "ram" | "elephant" | "healer" | "trader"
  /** Helden, siehe HEROES */ | "heroFoot" | "heroBow" | "heroHorse" | "heroBeast" | "heroGiant";
export type BuildingType =
  | "tc" | "house" | "depot" | "farm" | "barracks" | "range" | "stable"
  | "workshop" | "smithy" | "tower" | "wonder"
  | "wall" | "gate" | "castle" | "market" | "temple";
export type NodeType = "tree" | "bush" | "mine";

export type UnitDef = {
  name: string; info: string; cost: Cost; time: number; hp: number; atk: number; cd: number;
  range: number; speed: number; sight: number; armor: number; pierce: number; age: number;
  pop: number; military: boolean; projectile?: "arrow" | "boulder"; splash?: number;
  /** Läuft als Reiter bzw. ist ein Belagerungsgerät */ mounted?: boolean; siege?: boolean;
  bonus: Partial<Record<UnitType | "building", number>>;
};

export const UNITS: Record<UnitType, UnitDef> = {
  villager: { name: "Dorfbewohner", info: "Sammelt Rohstoffe und baut", cost: { food: 50 }, time: 8, hp: 35, atk: 3, cd: 1.4, range: 0, speed: 2.1, sight: 7, armor: 0, pierce: 0, age: 1, pop: 1, military: false, bonus: { building: 0.4 } },
  scout: { name: "Späher", info: "Schnell, erkundet die Karte", cost: { food: 60 }, time: 9, hp: 60, atk: 4, cd: 1.4, range: 0, speed: 3.9, sight: 11, armor: 0, pierce: 2, age: 1, pop: 1, military: true, mounted: true, bonus: { building: 0.2 } },
  spear: { name: "Speerträger", info: "Stark gegen Reiter und Elefanten", cost: { food: 40, wood: 25 }, time: 9, hp: 60, atk: 6, cd: 1.3, range: 0.35, speed: 2.1, sight: 8, armor: 1, pierce: 0, age: 1, pop: 1, military: true, bonus: { knight: 3, scout: 2.5, horsearcher: 2.2, elephant: 3.2, building: 0.3 } },
  archer: { name: "Bogenschütze", info: "Stark gegen Speer- und Schwertkämpfer", cost: { wood: 35, gold: 30 }, time: 10, hp: 38, atk: 6, cd: 1.5, range: 5.5, speed: 2.1, sight: 9, armor: 0, pierce: 0, age: 2, pop: 1, military: true, projectile: "arrow", bonus: { spear: 1.5, sword: 1.25, building: 0.12 } },
  knight: { name: "Ritter", info: "Stark gegen Bogenschützen", cost: { food: 60, gold: 65 }, time: 14, hp: 100, atk: 9.5, cd: 1.5, range: 0, speed: 3.2, sight: 8, armor: 2, pierce: 3, age: 3, pop: 1, military: true, mounted: true, bonus: { archer: 1.3, skirm: 1.5, crossbow: 1.3, healer: 1.5, catapult: 1.8, building: 0.3 } },
  catapult: { name: "Katapult", info: "Zertrümmert Gebäude", cost: { wood: 160, gold: 110 }, time: 22, hp: 80, atk: 26, cd: 4, range: 8, speed: 1.4, sight: 10, armor: 0, pierce: 5, age: 4, pop: 2, military: true, projectile: "boulder", splash: 1.4, siege: true, bonus: { building: 5 } },
  sword: { name: "Schwertkämpfer", info: "Stark gegen Speerträger und Gebäude", cost: { food: 55, gold: 20 }, time: 10, hp: 72, atk: 8, cd: 1.35, range: 0, speed: 2.15, sight: 8, armor: 2, pierce: 1, age: 2, pop: 1, military: true, bonus: { spear: 1.45, skirm: 1.4, ram: 2.2, building: 0.4 } },
  skirm: { name: "Plänkler", info: "Billig, stark gegen Schützen", cost: { food: 30, wood: 35 }, time: 8, hp: 42, atk: 4, cd: 1.7, range: 5, speed: 2.25, sight: 9, armor: 0, pierce: 4, age: 2, pop: 1, military: true, projectile: "arrow", bonus: { archer: 2.6, crossbow: 2.2, horsearcher: 2.2, building: 0.12 } },
  crossbow: { name: "Armbrustschütze", info: "Durchschlägt schwere Rüstung", cost: { wood: 45, gold: 50 }, time: 12, hp: 46, atk: 11, cd: 2.3, range: 6, speed: 1.95, sight: 9, armor: 0, pierce: 1, age: 4, pop: 1, military: true, projectile: "arrow", bonus: { knight: 1.5, elephant: 1.6, sword: 1.3, building: 0.15 } },
  horsearcher: { name: "Reiterschütze", info: "Schießt und weicht schnell aus", cost: { wood: 50, gold: 65 }, time: 14, hp: 62, atk: 7, cd: 1.7, range: 4.8, speed: 3.3, sight: 9, armor: 0, pierce: 1, age: 4, pop: 1, military: true, mounted: true, projectile: "arrow", bonus: { spear: 1.2, sword: 1.3, healer: 1.5, building: 0.12 } },
  ram: { name: "Rammbock", info: "Bricht Mauern und Tore, Pfeile prallen ab", cost: { wood: 170, gold: 60 }, time: 20, hp: 190, atk: 15, cd: 2.4, range: 0.5, speed: 1.35, sight: 7, armor: -2, pierce: 60, age: 3, pop: 2, military: true, siege: true, bonus: { building: 6.5 } },
  elephant: { name: "Kriegselefant", info: "Walzt Truppen und Mauern nieder", cost: { food: 170, gold: 110 }, time: 24, hp: 340, atk: 17, cd: 1.9, range: 0.5, speed: 1.75, sight: 8, armor: 2, pierce: 4, age: 4, pop: 3, military: true, splash: 1.2, bonus: { building: 1.5 } },
  healer: { name: "Heiler", info: "Heilt verletzte Kämpfer in der Nähe", cost: { food: 40, gold: 60 }, time: 14, hp: 40, atk: 5, cd: 1.5, range: 4.5, speed: 2.1, sight: 9, armor: 0, pierce: 0, age: 3, pop: 1, military: false, bonus: {} },
  trader: { name: "Händler", info: "Bringt Gold. Je weiter der Weg, desto mehr", cost: { wood: 80, gold: 30 }, time: 14, hp: 60, atk: 0, cd: 1, range: 0, speed: 2.2, sight: 6, armor: 0, pierce: 0, age: 2, pop: 1, military: false, bonus: {} },
  heroFoot: { name: "Held", info: "Führt zu Fuß", cost: {}, time: 22, hp: 420, atk: 19, cd: 1.15, range: 0, speed: 2.35, sight: 11, armor: 3, pierce: 3, age: 2, pop: 1, military: true, bonus: { building: 0.7 } },
  heroBow: { name: "Held", info: "Kämpft aus der Ferne", cost: {}, time: 22, hp: 330, atk: 20, cd: 1.3, range: 6.5, speed: 2.3, sight: 11, armor: 1, pierce: 3, age: 2, pop: 1, military: true, projectile: "arrow", bonus: { building: 0.3 } },
  heroHorse: { name: "Held", info: "Führt zu Pferd", cost: {}, time: 22, hp: 400, atk: 19, cd: 1.25, range: 0, speed: 3.3, sight: 11, armor: 3, pierce: 3, age: 2, pop: 1, military: true, mounted: true, bonus: { building: 0.5 } },
  heroBeast: { name: "Held", info: "Führt vom Elefanten aus", cost: {}, time: 22, hp: 640, atk: 25, cd: 1.7, range: 0.5, speed: 2.0, sight: 11, armor: 3, pierce: 5, age: 2, pop: 1, military: true, splash: 1.4, bonus: { building: 1.6 } },
  heroGiant: { name: "Held", info: "Überragt alle", cost: {}, time: 22, hp: 760, atk: 24, cd: 1.8, range: 0.9, speed: 1.9, sight: 13, armor: 3, pierce: 4, age: 2, pop: 1, military: true, splash: 1.5, bonus: { building: 2 } },
};

const EPOCH_NAMES: Partial<Record<UnitType, string[]>> = {
  spear: ["", "Speerkämpfer", "Hoplit", "Legionär", "Speerträger", "Speerträger"],
  knight: ["", "Reiter", "Reiter", "Reiter", "Ritter", "Ritter"],
  sword: ["", "", "Schwertkämpfer", "Prätorianer", "Schwertkämpfer", "Schwertkämpfer"],
};
/** Kämpfer heißen in jeder Epoche anders */
export const unitName = (t: UnitType, age: number): string => EPOCH_NAMES[t]?.[age] ?? UNITS[t].name;

export type BuildingDef = {
  name: string; info: string; cost: Cost; time: number; hp: number; size: number; age: number;
  sight: number; pop?: number; trains?: UnitType[]; drop?: boolean; atk?: number; range?: number; walkable?: boolean;
  /** So viele Leute finden darin Schutz */ hold?: number;
};

export const BUILDINGS: Record<BuildingType, BuildingDef> = {
  tc: { name: "Rathaus", info: "Bildet Dorfbewohner aus. Fällt dein letztes Rathaus, bist du raus.", cost: { wood: 300, gold: 150 }, time: 60, hp: 4000, size: 4, age: 2, sight: 11, pop: 10, trains: ["villager", "scout"], drop: true, atk: 6, range: 7.5, hold: 20 },
  house: { name: "Haus", info: "Platz für 8 weitere Leute", cost: { wood: 40 }, time: 12, hp: 350, size: 2, age: 1, sight: 5, pop: 8 },
  depot: { name: "Lager", info: "Abgabestelle. Neben Wald oder Gold bauen!", cost: { wood: 70 }, time: 12, hp: 400, size: 2, age: 1, sight: 6, drop: true },
  farm: { name: "Feld", info: "Unendlich Nahrung für einen Dorfbewohner", cost: { wood: 50 }, time: 8, hp: 150, size: 2, age: 1, sight: 3, walkable: true },
  barracks: { name: "Kaserne", info: "Bildet Fußsoldaten aus", cost: { wood: 130 }, time: 22, hp: 800, size: 3, age: 1, sight: 7, trains: ["spear", "sword"] },
  range: { name: "Schießstand", info: "Bildet Schützen aus", cost: { wood: 140 }, time: 22, hp: 750, size: 3, age: 2, sight: 7, trains: ["archer", "skirm", "crossbow"] },
  stable: { name: "Stall", info: "Bildet Reiter aus", cost: { wood: 150 }, time: 24, hp: 800, size: 3, age: 3, sight: 7, trains: ["knight", "horsearcher"] },
  workshop: { name: "Werkstatt", info: "Baut Belagerungsgeräte", cost: { wood: 200, gold: 60 }, time: 28, hp: 800, size: 3, age: 3, sight: 7, trains: ["ram", "catapult"] },
  smithy: { name: "Schmiede", info: "Bessere Waffen, Rüstung und Werkzeuge", cost: { wood: 120 }, time: 20, hp: 700, size: 2, age: 2, sight: 6 },
  tower: { name: "Wachturm", info: "Schießt auf Feinde. Mit Besatzung noch öfter", cost: { wood: 90, gold: 60 }, time: 26, hp: 700, size: 1, age: 2, sight: 11, atk: 9, range: 7.5, hold: 5 },
  wonder: { name: "Weihnachtsbaum", info: "Steht er 2½ Minuten, hast du gewonnen!", cost: { food: 600, wood: 700, gold: 600 }, time: 90, hp: 1700, size: 4, age: 5, sight: 12 },
  wall: { name: "Mauer", info: "Hält Feinde auf", cost: { wood: 5 }, time: 2.6, hp: 260, size: 1, age: 1, sight: 2 },
  gate: { name: "Tor", info: "Lässt nur dich und Verbündete durch", cost: { wood: 40 }, time: 10, hp: 480, size: 2, age: 1, sight: 5 },
  castle: { name: "Burg", info: "Starke Festung mit Besatzung und Elefanten", cost: { wood: 450, gold: 350 }, time: 75, hp: 4200, size: 4, age: 4, sight: 12, trains: ["elephant"], atk: 13, range: 9, hold: 20 },
  market: { name: "Markt", info: "Tauscht Rohstoffe und schickt Händler los", cost: { wood: 150 }, time: 24, hp: 700, size: 3, age: 2, sight: 7, trains: ["trader"] },
  temple: { name: "Tempel", info: "Bildet Heiler aus", cost: { wood: 140, gold: 60 }, time: 26, hp: 800, size: 3, age: 3, sight: 7, trains: ["healer"] },
};

/** Bauliste, in der Leiste nach Reitern sortiert */
export const BUILD_TABS: { name: string; list: BuildingType[] }[] = [
  { name: "Dorf", list: ["house", "depot", "farm", "market", "smithy", "tc", "wonder"] },
  { name: "Truppen", list: ["barracks", "range", "stable", "temple", "workshop"] },
  { name: "Befestigung", list: ["wall", "gate", "tower", "castle"] },
];

// ---------- Mauern ----------
/** Mehr Mauerstücke pro Spieler nimmt das Spiel nicht an */
export const WALL_CAP = 260;
export const WALL_NAMES = ["Palisade", "Steinmauer", "Festungsmauer"];
export const GATE_NAMES = ["Palisadentor", "Steintor", "Festungstor"];
export const TOWER_NAMES = ["Wachturm", "Wehrturm", "Bergfried"];
/** Lebenspunkte je Ausbaustufe, bezogen auf die erste Stufe */
export const CASTLE_NAMES = ["Burg", "Festung", "Zitadelle"];
/** Kleine Überraschung: Wer so heißt, dessen Dorf feiert nach dem ersten Aufstieg bis zum Einsturz (siehe rave in sim.ts) */
export const RAVER = /^\s*agamemnon\s*$/i;
/** Noch eine: Leonidas mit den Griechen. Nach dem ersten Aufstieg gibt es im Dorf nur noch Krieger (sparta in sim.ts) */
export const SPARTAN = (name: string, faction: number): boolean => faction === 1 && /^\s*leonidas\s*$/i.test(name);
/** Lebenskraft und Schlagkraft gegenüber einem gewöhnlichen Speerträger */
export const SPARTAN_MIGHT = 1.6;
/** So viele Sekunden dauert das Fest */
export const RAVE_SECONDS = 150;
export const FORT_HP = { wall: [1, 3, 5.5], tower: [1, 1.8, 2.8], castle: [1, 1.5, 2.2] };
export const TOWER_ATK = [0, 4, 9];
export const CASTLE_ATK = [0, 5, 11];

// ---------- Feuer ----------
/** Schaden je Sekunde, den Brand anrichtet. Steinbauten (ab Ausbaustufe 1) leiden weniger */
export const BURN = { building: 9, stone: 4, unit: 3, ground: 9 };
/** So lange brennt es nach einem Feuerpfeil, einem Brandgeschoss und auf dem Boden */
export const BURN_TIME = { arrow: 3, boulder: 7, ground: 5 };
/** Art eines Schusses im Ereignis „shot“: 1 = Stein, 2 = brennt, beides lässt sich kombinieren */
export const SHOT = { stone: 1, fire: 2 };
/** Radius der Ringmauer um das Rathaus */
export const RING = 12;

/** Kacheln einer Mauerlinie von a nach b */
export function wallLine(x0: number, y0: number, x1: number, y1: number): [number, number][] {
  const n = Math.min(60, Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0))), out: [number, number][] = [];
  for (let k = 0; k <= n; k++) out.push([Math.round(x0 + ((x1 - x0) * k) / (n || 1)), Math.round(y0 + ((y1 - y0) * k) / (n || 1))]);
  return out;
}
/** Ringmauer mit vier Toren. Tore stehen auf 2×2 Kacheln, sie werden zuerst gebaut */
export function wallRing(cx: number, cy: number): { gates: [number, number][]; walls: [number, number][] } {
  const c = [Math.floor(cx), Math.floor(cy)], k = Math.round(RING * 0.42), R = RING;
  const pts: [number, number][] = [[-k, -R], [k, -R], [R, -k], [R, k], [k, R], [-k, R], [-R, k], [-R, -k]];
  const seen = new Set<string>(), walls: [number, number][] = [];
  const gates: [number, number][] = [[-1, -R], [R - 1, -1], [-1, R - 1], [-R, -1]].map(([x, y]) => [x + c[0], y + c[1]]);
  for (const [x, y] of gates) for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]]) seen.add(`${x + a},${y + b}`);
  pts.forEach((p, i) => {
    const q = pts[(i + 1) % pts.length];
    for (const [x, y] of wallLine(p[0] + c[0], p[1] + c[1], q[0] + c[0], q[1] + c[1])) if (!seen.has(`${x},${y}`)) { seen.add(`${x},${y}`); walls.push([x, y]); }
  });
  return { gates, walls };
}

export const NODES: Record<NodeType, { name: string; kind: ResKind; amount: number }> = {
  tree: { name: "Tanne", kind: "wood", amount: 100 },
  bush: { name: "Beerenstrauch", kind: "food", amount: 200 },
  mine: { name: "Goldader", kind: "gold", amount: 900 },
};

export const GATHER_RATE: Record<ResKind | "farm", number> = { food: 0.95, wood: 0.85, gold: 0.8, farm: 0.72 };
export const CARRY = 10;

export const TECH_KEYS = ["tools", "weapons", "armor", "walls", "towers", "plough", "cart", "arrows", "horses", "siege", "medicine", "castles", "fire", "volley", "blaze"] as const;
export type TechType = "age" | (typeof TECH_KEYS)[number];
export const AGE_NAMES = ["", "Frühzeit", "Griechenzeit", "Römerzeit", "Ritterzeit", "Kaiserzeit"];
export const AGE_INFO = ["", "", "Schützen, Schwertkämpfer, Markt, Schmiede und Wachtürme", "Steinmauern, Reiter, Tempel und Rammböcke", "Burg, Kriegselefanten, Armbrüste und Katapulte", "Festungsmauern, Bergfried und Weihnachtsbaum"];
export const MAX_AGE = 5;
/** Jedes Zeitalter macht alle Kämpfer und Gebäude etwas stärker */
export const AGE_BONUS = 0.12;
export const TECHS: Record<TechType, { name: string; info: string; at: BuildingType[]; names?: string[]; levels: { cost: Cost; time: number; age: number }[] }> = {
  age: { name: "Zeitalter", info: "Schaltet neue Gebäude und Einheiten frei", at: ["tc"], levels: [
    { cost: { food: 400 }, time: 40, age: 1 }, { cost: { food: 650, wood: 200 }, time: 50, age: 2 },
    { cost: { food: 850, gold: 350 }, time: 60, age: 3 }, { cost: { food: 1100, gold: 650 }, time: 70, age: 4 }] },
  tools: { name: "Werkzeuge", info: "Dorfbewohner sammeln 15 % schneller", at: ["smithy"], levels: [{ cost: { food: 100, wood: 80 }, time: 20, age: 2 }, { cost: { food: 200, gold: 120 }, time: 30, age: 3 }, { cost: { food: 350, gold: 250 }, time: 40, age: 4 }] },
  weapons: { name: "Waffen", info: "Alle Kämpfer machen mehr Schaden", at: ["smithy"], levels: [{ cost: { food: 120, gold: 60 }, time: 25, age: 2 }, { cost: { food: 250, gold: 180 }, time: 35, age: 3 }, { cost: { food: 400, gold: 320 }, time: 45, age: 4 }] },
  armor: { name: "Rüstung", info: "Alle Kämpfer halten mehr aus", at: ["smithy"], levels: [{ cost: { food: 120, wood: 80 }, time: 25, age: 2 }, { cost: { food: 250, gold: 150 }, time: 35, age: 3 }, { cost: { food: 400, gold: 300 }, time: 45, age: 4 }] },
  walls: { name: "Mauerbau", names: WALL_NAMES.slice(1).map((n) => n + "n"), info: "Baut alle Mauern und Tore aus", at: ["wall", "gate"], levels: [{ cost: { wood: 250, gold: 120 }, time: 35, age: 3 }, { cost: { wood: 450, gold: 350 }, time: 50, age: 5 }] },
  towers: { name: "Turmbau", names: ["Wehrtürme", "Bergfriede"], info: "Baut alle Türme aus", at: ["tower"], levels: [{ cost: { wood: 200, gold: 120 }, time: 30, age: 3 }, { cost: { wood: 350, gold: 300 }, time: 45, age: 5 }] },
  plough: { name: "Pflug", info: "Felder bringen 20 % mehr", at: ["depot"], levels: [{ cost: { food: 80, wood: 120 }, time: 22, age: 2 }, { cost: { food: 180, wood: 220 }, time: 32, age: 3 }] },
  cart: { name: "Handkarren", info: "Dorfbewohner tragen mehr und laufen schneller", at: ["depot"], levels: [{ cost: { food: 150, wood: 150 }, time: 28, age: 2 }, { cost: { food: 300, wood: 200 }, time: 38, age: 4 }] },
  arrows: { name: "Pfeilspitzen", info: "Schützen und Türme schießen weiter und härter", at: ["range"], levels: [{ cost: { food: 120, gold: 80 }, time: 28, age: 3 }, { cost: { food: 250, gold: 200 }, time: 40, age: 4 }] },
  horses: { name: "Zucht", info: "Reiter sind schneller und zäher", at: ["stable"], levels: [{ cost: { food: 180, gold: 80 }, time: 30, age: 3 }, { cost: { food: 320, gold: 180 }, time: 40, age: 4 }] },
  siege: { name: "Belagerung", info: "Rammböcke und Katapulte richten 30 % mehr an", at: ["workshop"], levels: [{ cost: { wood: 250, gold: 150 }, time: 35, age: 4 }] },
  castles: { name: "Burgbau", names: CASTLE_NAMES.slice(1), info: "Baut alle Burgen aus", at: ["castle"], levels: [{ cost: { wood: 350, gold: 250 }, time: 40, age: 4 }, { cost: { wood: 600, gold: 450 }, time: 55, age: 5 }] },
  fire: { name: "Feuerpfeile", info: "Pfeile von Schützen, Türmen und Burgen setzen Ziele in Brand", at: ["range", "tower"], levels: [{ cost: { wood: 200, gold: 150 }, time: 35, age: 3 }] },
  volley: { name: "Pfeilhagel", info: "Schützen treffen mehrere Ziele, Türme und Burgen schießen mehr Pfeile", at: ["range", "tower"], levels: [{ cost: { food: 250, gold: 200 }, time: 40, age: 4 }, { cost: { food: 400, gold: 350 }, time: 50, age: 5 }] },
  blaze: { name: "Brandgeschosse", info: "Katapulte schleudern Feuer. Boden und Gebäude brennen weiter", at: ["workshop"], levels: [{ cost: { wood: 300, gold: 250 }, time: 40, age: 4 }] },
  medicine: { name: "Heilkunst", info: "Heiler heilen doppelt so schnell", at: ["temple"], levels: [{ cost: { food: 150, gold: 120 }, time: 30, age: 3 }] },
};

// ---------- Fraktionen und Wege ----------
export type UnitClass = "foot" | "shot" | "horse" | "siege" | "other";
export const CLASS: Record<UnitType, UnitClass> = {
  villager: "other", healer: "other", trader: "other", heroFoot: "other", heroBow: "other", heroHorse: "other", heroBeast: "other", heroGiant: "other", scout: "horse", spear: "foot", sword: "foot", archer: "shot", skirm: "shot", crossbow: "shot",
  knight: "horse", horsearcher: "horse", elephant: "horse", ram: "siege", catapult: "siege",
};
/** Faktoren, 1 = unverändert. hp/dmg/cost gelten je Truppenart, alles andere fürs ganze Volk */
const NEUTRAL = {
  hpFoot: 1, hpShot: 1, hpHorse: 1, hpSiege: 1, dmgFoot: 1, dmgShot: 1, dmgHorse: 1, dmgSiege: 1, costFoot: 1, costShot: 1, costHorse: 1, costSiege: 1,
  /** Ausbildungstempo */ train: 1, food: 1, wood: 1, gold: 1, farm: 1, /** Bautempo */ build: 1, /** Kosten der Befestigungen */ fort: 1, fortHp: 1, buildHp: 1,
  /** Forschungskosten */ tech: 1, trade: 1, /** Aufschlag am Markt */ fee: 1, /** Laufgeschwindigkeit der Kämpfer */ march: 1, heal: 1,
};
export type Mods = typeof NEUTRAL;

/** Bei jedem Aufstieg wählt man eine Richtung: Krieg, Wirtschaft oder Bollwerk. In der Römerzeit kommt der eigene Weg der Fraktion dazu */
export const BRANCHES = { war: "Krieg", eco: "Wirtschaft", fort: "Bollwerk", own: "Eigener Weg" } as const;
type Path = { name: string; info: string; age: number; way: keyof typeof BRANCHES; mod: Partial<Mods> };
const way = (age: number, w: Path["way"], name: string, info: string, mod: Partial<Mods>): Path => ({ age, way: w, name, info, mod });
export const PATHS = {
  sparta: way(2, "war", "Sparta", "Fußsoldaten halten 15 % mehr aus", { hpFoot: 1.15 }),
  athen: way(2, "eco", "Athen", "Forschung kostet 25 % weniger", { tech: 0.75 }),
  mykene: way(2, "fort", "Mykene", "Mauern, Türme und Burgen kosten 30 % weniger", { fort: 0.7 }),
  legion: way(3, "war", "Legion", "Kämpfer sind 25 % schneller ausgebildet", { train: 1.25 }),
  strassen: way(3, "eco", "Straßenbau", "Alles Sammeln geht 10 % schneller", { food: 1.1, wood: 1.1, gold: 1.1, farm: 1.1 }),
  limes: way(3, "fort", "Limes", "Mauern und Türme halten 40 % mehr aus", { fortHp: 1.4 }),
  rittertum: way(4, "war", "Rittertum", "Reiter und Elefanten machen 20 % mehr Schaden", { dmgHorse: 1.2 }),
  handel: way(4, "eco", "Handelsbund", "Händler bringen 50 % mehr, Tauschen ist günstiger", { trade: 1.5, fee: 0.4 }),
  burgherr: way(4, "fort", "Burgherr", "Befestigungen kosten 25 % weniger, Gebäude halten 15 % mehr aus", { fort: 0.75, buildHp: 1.15 }),
  eroberer: way(5, "war", "Eroberer", "Alle Kämpfer machen 12 % mehr Schaden", { dmgFoot: 1.12, dmgShot: 1.12, dmgHorse: 1.12, dmgSiege: 1.12 }),
  gold: way(5, "eco", "Goldenes Zeitalter", "Alles Sammeln geht 20 % schneller", { food: 1.2, wood: 1.2, gold: 1.2, farm: 1.2 }),
  ewig: way(5, "fort", "Ewige Stadt", "Alle Gebäude halten 30 % mehr aus", { buildHp: 1.3 }),
  // Eigene Wege der Fraktionen
  testudo: way(3, "own", "Schildkröte", "Fußsoldaten halten 25 % mehr aus, laufen aber etwas langsamer", { hpFoot: 1.25, march: 0.95 }),
  akademie: way(3, "own", "Akademie", "Forschung kostet 40 % weniger, Heiler heilen 50 % mehr", { tech: 0.6, heal: 1.5 }),
  furor: way(3, "own", "Kampfrausch", "Fußsoldaten machen 20 % mehr Schaden", { dmgFoot: 1.2 }),
  soeldner: way(3, "own", "Söldnerheer", "Reiter und Schützen kosten 20 % weniger", { costHorse: 0.8, costShot: 0.8 }),
  parther: way(3, "own", "Pfeilregen", "Schützen halten 15 % mehr aus und machen 15 % mehr Schaden", { hpShot: 1.15, dmgShot: 1.15 }),
  raubzug: way(3, "own", "Raubzug", "Kämpfer laufen 12 % schneller, Gold sammeln geht 15 % schneller", { march: 1.12, gold: 1.15 }),
} satisfies Record<string, Path>;
export type PathId = keyof typeof PATHS;
export const PATH_KEYS = Object.keys(PATHS) as PathId[];

export type Faction = { name: string; motto: string; good: string[]; bad: string[]; mod: Partial<Mods>; own: PathId; /** Einheiten, die es hier früher gibt */ early: Partial<Record<UnitType, number>>; face: UnitType };
export const FACTIONS: Faction[] = [
  { name: "Römer", motto: "Harte Fußsoldaten, schnelle Baumeister", good: ["Fußsoldaten halten 10 % mehr aus", "Bauen geht 25 % schneller"], bad: ["Reiter kosten 20 % mehr"], mod: { hpFoot: 1.1, build: 1.25, costHorse: 1.2 }, own: "testudo", early: {}, face: "sword" },
  { name: "Griechen", motto: "Kluge Köpfe, starke Verteidiger", good: ["Forschung kostet 20 % weniger", "Befestigungen halten 20 % mehr aus"], bad: ["Ausbilden dauert 15 % länger"], mod: { tech: 0.8, fortHp: 1.2, train: 0.87 }, own: "akademie", early: {}, face: "spear" },
  { name: "Germanen", motto: "Große, billige Heere aus dem Wald", good: ["Fußsoldaten kosten 15 % weniger", "Holz sammeln geht 15 % schneller"], bad: ["Befestigungen halten 30 % weniger aus"], mod: { costFoot: 0.85, wood: 1.15, fortHp: 0.7 }, own: "furor", early: {}, face: "sword" },
  { name: "Karthager", motto: "Reiche Händler mit Kriegselefanten", good: ["Händler bringen 40 % mehr, Gold sammeln geht 10 % schneller", "Kriegselefanten schon ab der Römerzeit im Stall"], bad: ["Fußsoldaten halten 12 % weniger aus"], mod: { trade: 1.4, gold: 1.1, hpFoot: 0.88 }, own: "soeldner", early: { elephant: 3 }, face: "elephant" },
  { name: "Perser", motto: "Pfeile und schnelle Reiter", good: ["Schützen machen 15 % mehr Schaden", "Reiterschützen schon ab der Römerzeit"], bad: ["Fußsoldaten machen 12 % weniger Schaden"], mod: { dmgShot: 1.15, dmgFoot: 0.88 }, own: "parther", early: { horsearcher: 3 }, face: "horsearcher" },
  { name: "Nordmänner", motto: "Wilde Angreifer mit vollen Speichern", good: ["Fußsoldaten und Reiter machen 10 % mehr Schaden", "Nahrung sammeln geht 10 % schneller"], bad: ["Forschung kostet 25 % mehr"], mod: { dmgFoot: 1.1, dmgHorse: 1.1, food: 1.1, farm: 1.1, tech: 1.25 }, own: "raubzug", early: {}, face: "knight" },
];

export function modsOf(faction: number, paths: readonly PathId[]): Mods {
  const m: Mods = { ...NEUTRAL };
  for (const q of [FACTIONS[faction]?.mod ?? {}, ...paths.map((w) => PATHS[w].mod as Partial<Mods>)]) for (const k in q) m[k as keyof Mods] *= q[k as keyof Mods]!;
  return m;
}
export const pathsFor = (age: number, faction: number): PathId[] => PATH_KEYS.filter((k) => PATHS[k].age === age && (PATHS[k].way !== "own" || FACTIONS[faction].own === k));
const cap = (c: UnitClass) => (c[0].toUpperCase() + c.slice(1)) as "Foot" | "Shot" | "Horse" | "Siege";
/** Wert für die Truppenart, z. B. classMod(m, "hp", "spear") */
export const classMod = (m: Mods, k: "hp" | "dmg" | "cost", t: UnitType): number => (CLASS[t] === "other" || t === "scout" ? 1 : m[`${k}${cap(CLASS[t])}`]);
export const unitAge = (t: UnitType, faction: number): number => FACTIONS[faction]?.early[t] ?? UNITS[t].age;
/** Was dieses Gebäude ausbildet. Frühe Kriegselefanten kommen aus dem Stall, weil es noch keine Burg gibt */
export const trainsOf = (t: BuildingType, faction: number): UnitType[] => (t === "stable" && FACTIONS[faction]?.early.elephant ? [...BUILDINGS.stable.trains!, "elephant"] : BUILDINGS[t].trains ?? []);

// ---------- Helden ----------
/** Reichweite der Aura und der Fähigkeit in Kacheln */
export const HERO_AURA = 7;
export const HERO_REACH = 8;
/** Sekunden, bis die Fähigkeit wieder bereit ist, und bis ein gefallener Held ersetzt werden kann */
export const POWER_EVERY = 70;
export const HERO_REST = 60;
/** Friederike: Pause zwischen zwei Kerzen, Pause bis zur ersten, Kerzen bis zum Sieg, Epoche für die letzte, Sekunden bis zum Sieg */
export const PEACE = { every: 210, first: 90, candles: 4, age: 4, finale: 60 };
/** Was die Aura Kämpfern in der Nähe bringt, auch denen der Verbündeten */
export const AURAS = {
  dmg: { bit: 1, info: "Kämpfer in der Nähe machen 15 % mehr Schaden" },
  ward: { bit: 2, info: "Kämpfer in der Nähe nehmen 15 % weniger Schaden" },
  speed: { bit: 4, info: "Kämpfer in der Nähe laufen 18 % schneller" },
  regen: { bit: 8, info: "Kämpfer in der Nähe heilen von selbst" },
  rate: { bit: 16, info: "Kämpfer in der Nähe greifen 15 % schneller an" },
  siege: { bit: 32, info: "Truppen in der Nähe richten an Gebäuden 30 % mehr an" },
  wealth: { bit: 64, info: "Dorfbewohner in der Nähe sammeln 25 % schneller" },
  plan: { bit: 4 | 16, info: "Kämpfer in der Nähe laufen und schlagen schneller" },
} as const;
export const POWERS = {
  rally: { sec: 10, info: "Truppen in der Nähe stürmen 10 Sekunden lang: schneller und 40 % mehr Schaden" },
  shield: { sec: 10, info: "Truppen in der Nähe nehmen 10 Sekunden lang nur halben Schaden" },
  arrows: { sec: 0, info: "Pfeilregen auf die Feinde in der Nähe" },
  quake: { sec: 2.5, info: "Wirft Feinde ringsum zu Boden: Schaden und 2,5 Sekunden betäubt" },
  heal: { sec: 0, info: "Heilt Truppen in der Nähe sofort um die Hälfte" },
  fear: { sec: 9, info: "Feinde in der Nähe sind 9 Sekunden lang langsam und schlagen nur halb so hart zu" },
  /** Wirkt auf der ganzen Karte, siehe worldPeace in sim.ts */
  peace: { sec: 40, info: "40 Sekunden Frieden auf der ganzen Karte: Alle Heere kehren heim, Feuer erlöschen, deine Leute werden geheilt. Jedes Mal brennt eine Adventskerze mehr. Bei der vierten beginnt „Frieden auf Erden“: Überlebt Friederike eine Minute, hast du gewonnen" },
  chaos: { sec: 6, info: "Feinde in der Nähe rennen 6 Sekunden lang kopflos durcheinander" },
  riches: { sec: 0, info: "Lässt Nahrung, Holz und Gold regnen. Je später das Zeitalter, desto mehr" },
  word: { sec: 4, info: "Ruft ein Wort, das es nicht gibt. Feinde grübeln 4 Sekunden lang reglos darüber" },
  gadget: { sec: 0, info: "Bastelt aus Resten ein kostenloses Belagerungsgerät, höchstens drei zugleich" },
  flurry: { sec: 5, info: "Trifft blitzschnell bis zu zehn Feinde ringsum und rennt dann allen davon" },
  plan: { sec: 9, info: "Meisterplan: Truppen in der Nähe sind 9 Sekunden lang schneller, stärker und zäher" },
} as const;
export type Hero = { name: string; title: string; age: number; t: "heroFoot" | "heroBow" | "heroHorse" | "heroBeast" | "heroGiant"; aura: keyof typeof AURAS; power: keyof typeof POWERS; call: string };
const hero = (name: string, title: string, t: Hero["t"], aura: Hero["aura"], power: Hero["power"], call: string) => ({ name, title, t, aura, power, call });
/** Drei je Fraktion: Griechenzeit, Römerzeit, Ritterzeit. Modelle in world/h0 bis h5 */
export const HEROES: Hero[][] = [
  [hero("Fabius Maximus", "Der Zauderer", "heroFoot", "ward", "shield", "Schildwall"), hero("Marcellus", "Schwert Roms", "heroFoot", "siege", "fear", "Drohung"), hero("Scipio", "Bezwinger Karthagos", "heroHorse", "speed", "rally", "Sturmangriff")],
  [hero("Perikles", "Erster Bürger Athens", "heroFoot", "regen", "heal", "Flammende Rede"), hero("Brasidas", "Schrecken Athens", "heroFoot", "dmg", "shield", "Phalanx"), hero("Alexander", "Der Große", "heroHorse", "speed", "rally", "Hammerschlag")],
  [hero("Ariovist", "Heerkönig", "heroFoot", "rate", "rally", "Kampfrausch"), hero("Arminius", "Sieger im Teutoburger Wald", "heroFoot", "speed", "fear", "Hinterhalt"), hero("Theoderich", "König der Goten", "heroHorse", "dmg", "quake", "Donnerritt")],
  [hero("Hamilkar", "Der Blitz", "heroFoot", "rate", "rally", "Blitzschlag"), hero("Maharbal", "Reiterführer", "heroHorse", "speed", "fear", "Umzingelung"), hero("Hannibal", "Bezwinger der Alpen", "heroBeast", "siege", "quake", "Elefantensturm")],
  [hero("Kyros", "Gründer des Reichs", "heroHorse", "speed", "heal", "Gnade des Königs"), hero("Dareios", "König der Könige", "heroBow", "rate", "arrows", "Verdunkelte Sonne"), hero("Xerxes", "Herr der Heere", "heroBow", "dmg", "arrows", "Sturm der Unsterblichen")],
  [hero("Lagertha", "Schildmaid", "heroFoot", "ward", "shield", "Schildburg"), hero("Erik der Rote", "Entdecker Grönlands", "heroFoot", "regen", "rally", "Raserei"), hero("Harald Hardrada", "Der Harte", "heroHorse", "dmg", "quake", "Donner Thors")],
].map((l) => l.map((h, i) => ({ ...h, age: i + 2 })));
/** Die Familie. Steht jedem Volk offen. Modelle in world/hx, gleiche Reihenfolge */
export const FAMILY: Hero[] = [
  { ...hero("Friederike", "Die Friedensgöttin", "heroFoot", "regen", "peace", "Weltfrieden"), age: 2 },
  { ...hero("Christoph", "Der Erfinder neuer Worte", "heroFoot", "rate", "word", "Neues Wort"), age: 2 },
  { ...hero("Julia", "Die Göttin des Wohlstands", "heroFoot", "wealth", "riches", "Geldregen"), age: 2 },
  { ...hero("Maximilian", "Der Flinke", "heroHorse", "speed", "flurry", "Wirbelwind"), age: 3 },
  { ...hero("Clara", "Die Herrscherin über das Chaos", "heroFoot", "dmg", "chaos", "Chaos"), age: 3 },
  { ...hero("Christoph", "Der Erfinder und Bastler", "heroFoot", "siege", "gadget", "Wundermaschine"), age: 3 },
  { ...hero("Paulina", "Der Riese", "heroGiant", "ward", "quake", "Riesenstampfer"), age: 4 },
  { ...hero("Markus", "Der Stratege", "heroFoot", "plan", "plan", "Meisterplan"), age: 4 },
];
/** Alle Helden, die diese Fraktion rufen kann: erst drei eigene, dann die Familie */
const CHOICE = HEROES.map((l) => [...l, ...FAMILY]);
export const heroesOf = (faction: number): Hero[] => CHOICE[faction] ?? CHOICE[0];
/** Christophs Wortschatz */
export const WORDS = ["Schneeflockigkeit!", "Wumsfidel!", "Plätzchenpanzer!", "Krachologie!", "Glühweinig!", "Verschlittert!", "Tannenbaumeln!", "Knusperös!", "Zimtsternhagel!", "Muffelwuchtig!", "Quatschonaut!", "Rentierisch!", "Bratapfelzorn!", "Gefrierlich!", "Flauschkanone!", "Ratzfatzikal!"];
const HERO_COST: Cost[] = [{ food: 200, gold: 150 }, { food: 350, gold: 250 }, { food: 500, gold: 400 }];
/** Spätere Helden sind teurer und stärker */
export const heroCost = (h: Hero): Cost => HERO_COST[h.age - 2];
export const heroMight = (h: Hero): number => [1, 1.2, 1.45][h.age - 2];
export const isHero = (t: UnitType): t is Hero["t"] => t.startsWith("hero");

// ---------- Kosten mit allen Vergünstigungen (Server und Anzeige rechnen gleich) ----------
const cut = (c: Cost, f: number): Cost => (f === 1 ? c : Object.fromEntries(Object.entries(c).map(([k, v]) => [k, Math.max(1, Math.round(v * f))])));
export function buildCost(t: BuildingType, m: Mods, walls = 0): Cost {
  let c = BUILDINGS[t].cost;
  if (t === "wall" && walls) c = walls === 1 ? { wood: 6, gold: 2 } : { wood: 7, gold: 4 };
  if (t === "gate" && walls) c = walls === 1 ? { wood: 50, gold: 15 } : { wood: 60, gold: 30 };
  return cut(c, t === "wall" || t === "gate" || t === "tower" || t === "castle" ? m.fort : 1);
}
export const unitCost = (t: UnitType, m: Mods): Cost => cut(UNITS[t].cost, classMod(m, "cost", t));
export const techCost = (k: TechType, level: number, m: Mods): Cost => cut(TECHS[k].levels[level].cost, k === "age" ? 1 : m.tech);

// ---------- Markt ----------
export const TRADE_LOT = 100;
/** Gold für 100 Einheiten beim Verkauf bzw. Preis beim Kauf. rate schwankt mit jedem Handel */
export const sellGold = (rate: number, m: Mods): number => Math.round(rate * (1 - 0.25 * m.fee));
export const buyGold = (rate: number, m: Mods): number => Math.round(rate * (1 + 0.25 * m.fee));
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
