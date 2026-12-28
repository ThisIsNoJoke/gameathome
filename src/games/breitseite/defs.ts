// src/games/breitseite/defs.ts — alle Werte zum Nachstellen: Rümpfe, Ausrüstung, Truppen. 1 Einheit = etwa eine Bootslänge
export const TICK_RATE = 20;
export const MAX_LEVEL = 3;
/** Schaden bzw. Wirkung je Stufe */
export const LEVEL_POWER = [0, 1, 1.7, 2.6];
/** Preis je Stufe als Vielfaches des Grundpreises */
const LEVEL_PRICE = [0, 1, 1.2, 1.8];
export const START_GOLD = 250;
/** Gold pro Sekunde für jeden */
export const INCOME = 3;

export type Ability = "segel" | "eisen" | "salve" | "welle";
export const ABILITIES: Record<Ability, { name: string; text: string; cooldown: number; lasts: number }> = {
  segel: { name: "Volle Segel", text: "4 Sekunden viel schneller", cooldown: 14, lasts: 4 },
  eisen: { name: "Eisenhaut", text: "4 Sekunden nur ein Drittel Schaden", cooldown: 18, lasts: 4 },
  salve: { name: "Dauerfeuer", text: "3 Sekunden dreifach so schnell schießen", cooldown: 16, lasts: 3 },
  welle: { name: "Flutwelle", text: "Schaden ringsum, stößt Schiffe weg", cooldown: 15, lasts: 0 },
};
export type Hull = { name: string; price: number; hp: number; speed: number; turn: number; slots: number; ability: Ability; len: number; wid: number; masts: number };
export const HULLS: Hull[] = [
  { name: "Schaluppe", price: 0, hp: 650, speed: 5.4, turn: 3.4, slots: 3, ability: "segel", len: 2.3, wid: 0.95, masts: 1 },
  { name: "Korvette", price: 500, hp: 900, speed: 6.3, turn: 3.6, slots: 4, ability: "segel", len: 2.7, wid: 0.95, masts: 2 },
  { name: "Eisenkahn", price: 700, hp: 1500, speed: 4.6, turn: 2.6, slots: 4, ability: "eisen", len: 2.8, wid: 1.3, masts: 1 },
  { name: "Fregatte", price: 1300, hp: 1650, speed: 5.4, turn: 2.8, slots: 5, ability: "salve", len: 3.2, wid: 1.2, masts: 2 },
  { name: "Dreimaster", price: 2400, hp: 2700, speed: 4.9, turn: 2.3, slots: 6, ability: "welle", len: 3.8, wid: 1.45, masts: 3 },
];

export type Gear = {
  name: string; text: string; price: number;
  /** Nur Waffen: Schaden, Sekunden zwischen Schüssen, Reichweite, Fluggeschwindigkeit */
  gun?: { damage: number; reload: number; range: number; speed: number; splash?: number; slow?: number; pull?: number; chain?: number; siege?: number };
  hp?: number; speed?: number; repair?: number; range?: number; rate?: number;
};
/** Die Reihenfolge ist Teil des Protokolls, Neues hinten anhängen. Die ersten sechs sind Waffen. */
export const GEAR: Gear[] = [
  { name: "Kanone", text: "Schießt schnell auf das nächste Ziel", price: 150, gun: { damage: 24, reload: 0.9, range: 7.5, speed: 17 } },
  { name: "Harpune", text: "Trifft hart und zieht das Ziel heran", price: 250, gun: { damage: 58, reload: 2.1, range: 10, speed: 22, pull: 1.4 } },
  { name: "Feuertopf", text: "Brennt auf der Fläche, gut gegen Truppen", price: 280, gun: { damage: 27, reload: 1.5, range: 6.5, speed: 11, splash: 2.4 } },
  { name: "Frostkanone", text: "Bremst getroffene Schiffe", price: 260, gun: { damage: 27, reload: 1.3, range: 7.5, speed: 15, slow: 1.6 } },
  { name: "Mörser", text: "Sehr weit, doppelt gegen Türme und Festung", price: 380, gun: { damage: 58, reload: 3, range: 12.5, speed: 9, splash: 1.8, siege: 2 } },
  { name: "Blitzspule", text: "Springt auf bis zu drei weitere Ziele", price: 420, gun: { damage: 34, reload: 1.6, range: 7, speed: 60, chain: 3 } },
  { name: "Eichenplanken", text: "Mehr Rumpf", price: 200, hp: 350 },
  { name: "Großsegel", text: "Schneller fahren", price: 200, speed: 0.12 },
  { name: "Zimmermann", text: "Repariert ständig, auch im Kampf", price: 240, repair: 9 },
  { name: "Fernrohr", text: "Alle Waffen reichen weiter", price: 260, range: 0.12 },
  { name: "Pulverkammer", text: "Alle Waffen laden schneller", price: 320, rate: 0.16 },
];
export const gearPrice = (g: number, level: number): number => Math.round((GEAR[g].price * LEVEL_PRICE[level]) / 10) * 10;
/** Beim Verkaufen gibt es die Hälfte zurück */
export const gearValue = (g: number, level: number): number => { let n = 0; for (let l = 1; l <= level; l++) n += gearPrice(g, l); return Math.round(n / 2); };
/** Der alte Rumpf wird zur Hälfte angerechnet */
export const hullPrice = (from: number, to: number): number => Math.max(0, HULLS[to].price - HULLS[from].price / 2);

export type Troop = { name: string; hp: number; damage: number; reload: number; range: number; speed: number; gold: number; r: number; siege: number };
export const TROOPS: Troop[] = [
  { name: "Kutter", hp: 170, damage: 11, reload: 1, range: 4.2, speed: 2.7, gold: 18, r: 0.65, siege: 1 },
  { name: "Mörserboot", hp: 110, damage: 24, reload: 2, range: 7, speed: 2.7, gold: 26, r: 0.65, siege: 1 },
  { name: "Galeone", hp: 650, damage: 42, reload: 1.8, range: 5.2, speed: 2.3, gold: 75, r: 1, siege: 2.5 },
  // Neutrale in den Buchten, segeln in keiner Welle mit
  { name: "Pirat", hp: 260, damage: 17, reload: 1.1, range: 5.5, speed: 3, gold: 35, r: 0.75, siege: 1 },
  { name: "Krake", hp: 2300, damage: 55, reload: 1.6, range: 6, speed: 0, gold: 120, r: 1.7, siege: 1 },
];
export const PIRATE = 3, KRAKEN = 4;
/** So viel mehr Rumpf und Schaden haben neue Truppen je Minute Spielzeit */
export const TROOP_GROWTH = 0.24;
/** Höchstens so viele Truppen fahren je Welle in einer Straße */
export const LANE_MAX = 10;
/** Truppen je Welle und Team, sie werden auf alle Straßen verteilt */
export const waveSize = (lanes: number, crew: number): number => Math.max(4 * lanes, Math.min(LANE_MAX * lanes, Math.round(crew * 2.7)));

/** Nebenaufträge in den Buchten. gold: für alle Helfer vor Ort, share: für den Rest des Teams */
export const QUESTS = [
  { name: "Wrack", text: "Schatz bergen: in der Bucht bleiben", done: "birgt den Schatz aus dem Wrack", gold: 170, share: 40, hold: 5 },
  { name: "Piratennest", text: "Alle Piraten versenken", done: "räumt das Piratennest aus", gold: 150, share: 50, hold: 0 },
  { name: "Eilfracht", text: "Fracht holen und zur markierten Bucht bringen", done: "liefert die Eilfracht ab", gold: 260, share: 50, hold: 0 },
  { name: "Signalfeuer", text: "Feuer entzünden, ruft Galeonen in jede Straße", done: "entzündet das Signalfeuer: Verstärkung kommt", gold: 60, share: 20, hold: 6 },
  { name: "Krake", text: "Gemeinsam erlegen, macht das Team 45 Sekunden stärker", done: "besiegt den Kraken und kämpft jetzt stärker", gold: 200, share: 80, hold: 0 },
];
export const WRECK = 0, NEST = 1, CARGO = 2, BEACON = 3, BEAST = 4;
/** So weit reicht eine Bucht */
export const BAY = 3;
export const QUEST_FIRST = 35, QUEST_PAUSE = 35, QUEST_STAYS = 110, CARGO_TIME = 80, BOON = 45;
export const MAX_SEATS = 16;
export const WAVE_EVERY = 16;
export const TOWER = { hp: 1500, damage: 80, reload: 1.3, range: 8.5, r: 1.5 };
export const HARBOR = { hp: 4500, damage: 90, reload: 1, range: 9.5, r: 4 };
/** So nah an der eigenen Festung kann man einkaufen und wird repariert */
export const DOCK = 11;
