// src/games/breitseite/defs.ts — alle Werte zum Nachstellen: Rümpfe, Ausrüstung, Truppen. 1 Einheit = etwa eine Bootslänge
export const TICK_RATE = 20;
export const MAX_LEVEL = 3;
/** Schaden bzw. Wirkung je Stufe, Meisterstufen siehe Way */
const LEVEL_POWER = [0, 1, 1.7, 2.6];
/** Preis je Stufe als Vielfaches des Grundpreises */
const LEVEL_PRICE = [0, 1, 1.2, 1.8, 2.6];
export const START_GOLD = 250;
/** Gold pro Sekunde für jeden */
export const INCOME = 3;

export type Ability = "segel" | "eisen" | "salve" | "welle" | "ramme" | "heilung" | "befehl";
export const ABILITIES: Record<Ability, { name: string; text: string; cooldown: number; lasts: number }> = {
  segel: { name: "Volle Segel", text: "4 Sekunden viel schneller", cooldown: 14, lasts: 4 },
  eisen: { name: "Eisenhaut", text: "4 Sekunden nur ein Drittel Schaden", cooldown: 18, lasts: 4 },
  salve: { name: "Dauerfeuer", text: "3 Sekunden dreifach so schnell schießen", cooldown: 16, lasts: 3 },
  welle: { name: "Flutwelle", text: "Schaden ringsum, stößt Schiffe weg", cooldown: 15, lasts: 0 },
  ramme: { name: "Rammstoß", text: "2 Sekunden Vollgas, wer im Weg ist, nimmt schweren Schaden", cooldown: 12, lasts: 2 },
  heilung: { name: "Flicken", text: "Repariert dich, Mitspieler und Truppen ringsum um ein Viertel", cooldown: 16, lasts: 0 },
  befehl: { name: "Feuerbefehl", text: "5 Sekunden schießen alle Mitspieler ringsum doppelt so schnell", cooldown: 20, lasts: 5 },
};
/** Wege im Schiffsbaum: Von der Schaluppe geht es zu einem Grundschiff, von dort zu einer von zwei Varianten */
export const PATHS = [
  { name: "Jagd", text: "schnell und wendig" }, { name: "Panzer", text: "hält viel aus" }, { name: "Kanonen", text: "viele Plätze" }, { name: "Helfer", text: "stärkt das Team" },
];
export type Hull = {
  name: string; /** Kurz für die Karte, mehr steht im Info-Fenster */ text: string; info: string;
  /** Nummer in PATHS, -1 = Anfang */ path: number; /** Von diesem Schiff aus baubar, -1 = Anfang */ from: number;
  price: number; hp: number; speed: number; turn: number; slots: number; ability: Ability; len: number; wid: number; /** Trefferfläche, falls sie nicht zur Länge passt: Schlanke Schiffe sollen nicht leichter zu treffen sein */ r?: number; masts: number; steel?: boolean;
};
/** Die Reihenfolge ist Teil des Protokolls, Neues hinten anhängen */
export const HULLS: Hull[] = [
  { name: "Schaluppe", text: "Dein erstes Schiff", info: "Klein und flink. Von hier führen vier Wege weiter.", path: -1, from: -1, price: 0, hp: 650, speed: 5.4, turn: 3.4, slots: 3, ability: "segel", len: 2.3, wid: 0.95, masts: 1 },
  { name: "Korvette", text: "Schnell, für Jäger", info: "Holt Gegner ein und ist schnell wieder weg. Gut für Nebenaufträge.", path: 0, from: 0, price: 500, hp: 900, speed: 6.3, turn: 3.6, slots: 4, ability: "segel", len: 3.2, wid: 0.88, r: 0.97, masts: 2 },
  { name: "Eisenkahn", text: "Fängt Treffer ab", info: "Langsam, aber zäh. Fahr voran und schütz die anderen.", path: 1, from: 0, price: 700, hp: 1500, speed: 4.6, turn: 2.6, slots: 4, ability: "eisen", len: 2.8, wid: 1.3, masts: 1, steel: true },
  { name: "Fregatte", text: "Fünf Plätze", info: "Ausgewogenes Kampfschiff mit viel Platz für Waffen.", path: 2, from: 0, price: 1000, hp: 1400, speed: 5.4, turn: 2.8, slots: 5, ability: "salve", len: 3.5, wid: 1.2, r: 1.15, masts: 2 },
  { name: "Dschunke", text: "Flutwelle, sechs Plätze", info: "Mitten ins Getümmel: Die Flutwelle trifft alles ringsum.", path: 2, from: 3, price: 2400, hp: 2700, speed: 4.9, turn: 2.3, slots: 6, ability: "welle", len: 3.8, wid: 1.45, masts: 3 },
  { name: "Katamaran", text: "Das schnellste Schiff", info: "Zwei Rümpfe, kaum Widerstand: Niemand holt dich ein. Ideal für Eilfracht und Überfälle.", path: 0, from: 1, price: 1600, hp: 1350, speed: 7.3, turn: 4, slots: 5, ability: "segel", len: 3.8, wid: 0.92, r: 1.12, masts: 3 },
  { name: "Langschiff", text: "Schnell und bissig", info: "Heranfahren, Dauerfeuer zünden, versenken. Hält selbst wenig aus.", path: 0, from: 1, price: 1800, hp: 1550, speed: 6.4, turn: 3.6, slots: 5, ability: "salve", len: 3.4, wid: 1.05, r: 1.08, masts: 2 },
  { name: "Schildkröte", text: "Hält am meisten aus", info: "Unter dem Eisenpanzer steckt mehr Rumpf als bei jedem anderen. Steht vor Türmen, damit die Truppen durchkommen.", path: 1, from: 2, price: 2100, hp: 3700, speed: 4.4, turn: 2.2, slots: 5, ability: "eisen", len: 3.5, wid: 1.6, masts: 1, steel: true },
  { name: "Bollwerk", text: "Schwimmendes Fort mit Rammsporn", info: "Mit dem Rammstoß durch Truppen und Schiffe pflügen, dann wieder abdrehen.", path: 1, from: 2, price: 1900, hp: 2700, speed: 5.2, turn: 2.8, slots: 5, ability: "ramme", len: 3.2, wid: 1.3, masts: 2, steel: true },
  { name: "Raddampfer", text: "Sieben Plätze", info: "Die meisten Waffen von allen, aber träge. Bleib hinter den anderen.", path: 2, from: 3, price: 2600, hp: 2300, speed: 4.5, turn: 2, slots: 7, ability: "salve", len: 4, wid: 1.5, masts: 3 },
  { name: "Versorger", text: "Flickt das Team", info: "Fahr mit Mitspielern und Truppen mit und halte sie über Wasser.", path: 3, from: 0, price: 600, hp: 1150, speed: 5.4, turn: 3, slots: 4, ability: "heilung", len: 2.7, wid: 1.15, masts: 1 },
  { name: "Rochen", text: "U-Boot, zäher Helfer", info: "Flickt das Team und repariert sich auch von allein, sogar im Kampf.", path: 3, from: 10, price: 1900, hp: 2400, speed: 5.2, turn: 2.7, slots: 5, ability: "heilung", len: 3.3, wid: 1.35, masts: 2 },
  { name: "Leuchtschiff", text: "Gibt den Feuerbefehl", info: "Je mehr Mitspieler neben dir fahren, desto stärker der Feuerbefehl.", path: 3, from: 10, price: 2100, hp: 2100, speed: 5.4, turn: 2.8, slots: 5, ability: "befehl", len: 3.4, wid: 1.25, masts: 3 },
];
/** Der Rochen repariert sich selbst, Rumpf je Sekunde */
export const HULL_REPAIR: Record<number, number> = { 11: 22 };
/** Baubar sind die Varianten des eigenen Schiffs, seine Geschwister und jedes Grundschiff, falls man den Weg wechseln will */
export const hullOpen = (now: number, to: number): boolean => !!HULLS[to] && to > 0 && to !== now && (HULLS[to].from === 0 || HULLS[to].from === now || HULLS[to].from === HULLS[now].from);

export type Gun = { damage: number; reload: number; range: number; speed: number; splash?: number; slow?: number; pull?: number; chain?: number; siege?: number };
type Boost = "hp" | "speed" | "repair" | "range" | "rate";
/** Meisterstufe nach Stufe 3. power: Vielfaches der Wirkung von Stufe 3, add: kommt fest dazu */
export type Way = { name: string; text: string; power: number; gun?: Partial<Gun>; add?: Partial<Record<Boost, number>> };
export type Gear = {
  name: string; /** Kurz für die Karte */ text: string; info: string; price: number;
  /** Nur Waffen: Schaden, Sekunden zwischen Schüssen, Reichweite, Fluggeschwindigkeit */
  gun?: Gun; ways: [Way, Way];
} & Partial<Record<Boost, number>>;
/** Die Reihenfolge ist Teil des Protokolls, Neues hinten anhängen. Die ersten sechs sind Waffen. */
export const GEAR: Gear[] = [
  { name: "Kanone", text: "Schnelle Schüsse", info: "Zuverlässig gegen alles.", price: 150, gun: { damage: 24, reload: 0.9, range: 7.5, speed: 17 },
    ways: [{ name: "Doppelrohr", text: "Schießt fast doppelt so oft", power: 0.8, gun: { reload: 0.5 } }, { name: "Langrohr", text: "Reicht viel weiter, trifft härter", power: 1.25, gun: { range: 10.5, speed: 21 } }] },
  { name: "Harpune", text: "Zieht Ziele heran", info: "Trifft hart und zieht das getroffene Schiff zu dir.", price: 250, gun: { damage: 58, reload: 2.1, range: 10, speed: 22, pull: 1.4 },
    ways: [{ name: "Ankerkette", text: "Zieht doppelt so weit heran", power: 1.15, gun: { pull: 3 } }, { name: "Walfänger", text: "Gewaltiger Einzeltreffer", power: 1.6 }] },
  { name: "Feuertopf", text: "Brennt auf der Fläche", info: "Trifft alles im Umkreis, stark gegen Truppen.", price: 280, gun: { damage: 27, reload: 1.5, range: 6.5, speed: 11, splash: 2.4 },
    ways: [{ name: "Flächenbrand", text: "Viel größerer Brand", power: 1.15, gun: { splash: 3.5 } }, { name: "Pechfeuer", text: "Heißer, frisst auch Mauern", power: 1.35, gun: { siege: 1.7 } }] },
  { name: "Frost\u00adkanone", text: "Bremst Schiffe", info: "Getroffene Schiffe fahren eine Weile langsamer.", price: 260, gun: { damage: 27, reload: 1.3, range: 7.5, speed: 15, slow: 1.6 },
    ways: [{ name: "Packeis", text: "Bremst doppelt so lang", power: 1.3, gun: { slow: 3.2 } }, { name: "Eishagel", text: "Bremst alle im Umkreis", power: 1.05, gun: { splash: 2 } }] },
  { name: "Mörser", text: "Weit, gegen Mauern", info: "Schießt sehr weit, doppelter Schaden an Türmen und Festung.", price: 380, gun: { damage: 58, reload: 3, range: 12.5, speed: 9, splash: 1.8, siege: 2 },
    ways: [{ name: "Mauerbrecher", text: "Vierfach gegen Türme und Festung", power: 1, gun: { siege: 4 } }, { name: "Streubombe", text: "Große Wirkung gegen Schiffe", power: 1.3, gun: { splash: 3 } }] },
  { name: "Blitzspule", text: "Springt weiter", info: "Der Blitz springt auf bis zu drei weitere Ziele.", price: 420, gun: { damage: 34, reload: 1.6, range: 7, speed: 60, chain: 3 },
    ways: [{ name: "Gewitter", text: "Springt auf sieben Ziele", power: 1.15, gun: { chain: 7 } }, { name: "Überladung", text: "Weniger Sprünge, viel mehr Schaden", power: 1.6, gun: { chain: 1 } }] },
  { name: "Eichen\u00adplanken", text: "Mehr Rumpf", info: "Du hältst mehr Treffer aus.", price: 200, hp: 350,
    ways: [{ name: "Eisenplatten", text: "Noch viel mehr Rumpf", power: 1.6 }, { name: "Leichtbau", text: "Etwas mehr Rumpf und schneller", power: 1.1, add: { speed: 0.12 } }] },
  { name: "Groß\u00adsegel", text: "Schneller fahren", info: "Mehr Tempo, immer.", price: 200, speed: 0.12,
    ways: [{ name: "Sturmsegel", text: "Noch schneller", power: 1.4 }, { name: "Starke Masten", text: "Dazu ein dicker Rumpf", power: 1, add: { hp: 550 } }] },
  { name: "Zimmer\u00admann", text: "Repariert ständig", info: "Flickt dein Schiff laufend, auch im Kampf.", price: 240, repair: 9,
    ways: [{ name: "Werftmeister", text: "Repariert viel schneller", power: 1.7 }, { name: "Stückmeister", text: "Dazu laden Waffen schneller", power: 1, add: { rate: 0.2 } }] },
  { name: "Fernrohr", text: "Mehr Reichweite", info: "Alle Waffen reichen weiter.", price: 260, range: 0.12,
    ways: [{ name: "Adlerauge", text: "Noch mehr Reichweite", power: 1.35 }, { name: "Zielhilfe", text: "Dazu laden Waffen schneller", power: 1, add: { rate: 0.2 } }] },
  { name: "Pulver\u00adkammer", text: "Schneller laden", info: "Alle Waffen schießen öfter.", price: 320, rate: 0.16,
    ways: [{ name: "Schnelllader", text: "Noch schneller laden", power: 1.4 }, { name: "Grobes Pulver", text: "Dazu mehr Reichweite", power: 1, add: { range: 0.12 } }] },
];
/** Stufen 4 und 5 sind die beiden Meisterstufen, man hat höchstens eine davon */
export const wayOf = (g: number, level: number): Way | undefined => (level > MAX_LEVEL ? GEAR[g].ways[level - MAX_LEVEL - 1] : undefined);
export const gearName = (g: number, level: number): string => wayOf(g, level)?.name ?? GEAR[g].name;
export type Stats = { gun?: Gun } & Record<Boost, number>;
/** Fertige Werte je Teil und Stufe, Schaden schon eingerechnet */
const STATS: Stats[][] = GEAR.map((q, g) => [0, 1, 2, 3, 4, 5].map((level) => {
  const way = wayOf(g, level), power = way ? LEVEL_POWER[MAX_LEVEL] * way.power : LEVEL_POWER[level], of = (k: Boost) => (q[k] ?? 0) * power + (way?.add?.[k] ?? 0);
  return { gun: q.gun && { ...q.gun, ...way?.gun, damage: q.gun.damage * power }, hp: of("hp"), speed: of("speed"), repair: of("repair"), range: of("range"), rate: of("rate") };
}));
export const gearStats = (g: number, level: number): Stats => STATS[g][level];
/** Summe über alles an Bord. sl: Teil mal 10 plus Stufe, wie im Stand */
export const boost = (sl: readonly number[], key: Boost): number => { let n = 0; for (const z of sl) n += STATS[Math.floor(z / 10)][z % 10][key]; return n; };
/** Weiteste Waffe an Bord */
export const reachOf = (sl: readonly number[]): number => Math.max(0, ...sl.map((z) => STATS[Math.floor(z / 10)][z % 10].gun?.range ?? 0)) * (1 + boost(sl, "range"));

export const gearPrice = (g: number, level: number): number => Math.round((GEAR[g].price * LEVEL_PRICE[Math.min(level, MAX_LEVEL + 1)]) / 10) * 10;
/** Beim Verkaufen gibt es die Hälfte zurück */
export const gearValue = (g: number, level: number): number => { let n = 0; for (let l = 1; l <= Math.min(level, MAX_LEVEL + 1); l++) n += gearPrice(g, l); return Math.round(n / 2); };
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
  // Nur gemeinsam gegen die See. Brander: damage ist die Explosion, range der Abstand, ab dem er sein Ziel ansteuert
  { name: "Brander", hp: 120, damage: 190, reload: 1, range: 6.5, speed: 4.3, gold: 24, r: 0.6, siege: 1.3 },
  { name: "Bombenschiff", hp: 430, damage: 62, reload: 3.2, range: 11.5, speed: 2, gold: 65, r: 0.9, siege: 1.8 },
  { name: "Flickboot", hp: 300, damage: 0, reload: 1.5, range: 5, speed: 2.9, gold: 45, r: 0.75, siege: 1 },
  { name: "Goldschiff", hp: 900, damage: 30, reload: 1.6, range: 5, speed: 1.9, gold: 80, r: 1.1, siege: 1 },
  { name: "Geisterschiff", hp: 1500, damage: 46, reload: 1.3, range: 8, speed: 1.5, gold: 250, r: 1.7, siege: 1.5 },
  { name: "Leviathan", hp: 1900, damage: 62, reload: 1.5, range: 7, speed: 1.7, gold: 300, r: 1.9, siege: 1.5 },
  // Derselbe Leviathan, solange er getaucht ist: schnell und nicht zu treffen
  { name: "Leviathan", hp: 1900, damage: 0, reload: 1, range: 0, speed: 4.2, gold: 300, r: 1.9, siege: 1 },
];
export const PIRATE = 3, KRAKEN = 4, BRANDER = 5, BOMBER = 6, MENDER = 7, TREASURE = 8, GHOST = 9, LEVIATHAN = 10, DIVED = 11;
/** Große Gegner: Haken, Frost und Flutwelle bewegen sie nicht */
export const isBig = (kind: number): boolean => kind === KRAKEN || kind >= GHOST;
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
/** Ausbau eines Turms für das ganze Team: Vielfaches von Mauer und Schaden, dazu Reichweite. Der Platz in der Liste ist die Stufe minus 1 */
export const TOWER_LEVELS = [{ price: 0, hp: 1, damage: 1, range: 0 }, { price: 400, hp: 1.45, damage: 1.3, range: 0.75 }, { price: 800, hp: 2, damage: 1.65, range: 1.5 }];
const TOWER_STATS = TOWER_LEVELS.map((q) => ({ ...TOWER, hp: TOWER.hp * q.hp, damage: TOWER.damage * q.damage, range: TOWER.range + q.range }));
export const towerStats = (level: number): typeof TOWER => TOWER_STATS[level - 1];
export const HARBOR = { hp: 4500, damage: 90, reload: 1, range: 9.5, r: 4 };
/** So nah an der eigenen Festung kann man einkaufen und wird repariert */
export const DOCK = 11;

// ---------- Eigene Regeln einzelner Karten ----------
/** Rumpf einer Eisscholle zu Beginn (die Startkanone braucht gut zwölf Sekunden, Gold gibt es dafür keins), Sekunden bis sie wieder zufriert */
export const ICE_HP = 330, REFREEZE = 75;
/** Treibeis: legt sich als Riegel quer über eine Fahrrinne, gespiegelt für beide Seiten. Umkreis und Rumpf je Scholle, erstes Mal, Abstand, Vorwarnung, so lange hält es. Ist die Stelle länger als `tries` Sekunden besetzt, bleibt sie frei */
export const DRIFT = { r: 2.7, hp: 240, first: 22, every: 24, warn: 3, lasts: 40, tries: 9 };
/** Strudelgold: liegt im Auge, erstes Mal, Sekunden bis zum nächsten, Lohn zu Beginn */
export const SWIRL_GOLD = { first: 30, every: 35, gold: 240 };
/** Kleine Strudel: entstehen paarweise an immer neuen Stellen mit Treibgut im Auge. Umkreis, erstes Mal, Abstand, Dauer, so lange wachsen sie */
export const EDDY = { r: 4, first: 18, every: 24, lasts: 17, grow: 2 };
/** Aus dieser Nähe sieht man Schiffe im Nebel; wer schießt, verrät sich für so viele Sekunden */
export const FOG_SIGHT = 3.5, FOG_LOUD = 1.2;
/** Gezeiten: so lange läuft die Strömung in eine Richtung, dann steht das Wasser kurz */
export const TIDE_RUN = 28, TIDE_REST = 5;
/** Vulkan: erster Ausbruch, Abstand, Vorwarnung in Sekunden, Schaden und Umkreis je Brocken */
export const ERUPTION = { first: 30, every: 30, warn: 2.8, pairs: 6, damage: 230, r: 2.5 };
/** Zwischen den Ausbrüchen spuckt er einzelne Brocken rund um den Krater: erstes Mal, Abstand, Entfernung vom Krater */
export const SPIT = { first: 8, every: 5, near: 9, far: 24 };
/** Lava bleibt auf dem Wasser liegen: Sekunden, Umkreis, Schaden je Sekunde */
export const LAVA = { lasts: 7, r: 2.1, burn: 55 };
