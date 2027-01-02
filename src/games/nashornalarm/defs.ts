// src/games/nashornalarm/defs.ts — alle Spielwerte. Balancing passiert hier. Kosten: [Gold, Holz].
import { T } from "../../kit/burg/land";
import type { BuildDef, Defs } from "../../kit/burg/world";

/** Fünf Stufen eines Ausbaupfads: jede rund doppelt so stark und gut doppelt so teuer wie die davor */
const five = <V>(f: (i: number) => V): V[] => [0, 1, 2, 3, 4].map(f);
const grow = (a: number, k: number) => five((i) => Math.round(a * k ** i));
const costs = (gold: number, wood: number): number[][] => five((i) => [Math.round((gold * 2.05 ** i) / 10) * 10, Math.round((wood * 1.6 ** i) / 5) * 5]);
type Path = { id: string; name: string; short: string; text: string; cost: number[][]; hp: number[] } & Partial<BuildDef>;
/** Ein Gebäude mit seinen Ausbaupfaden */
const tree = (b: BuildDef, ...paths: Path[]): BuildDef[] => [{ ...b, into: paths.map((p) => p.id) }, ...paths.map((p) => ({ size: b.size, secs: b.secs, vein: b.vein, ...p, from: b.id }))];

/** Forschung für lange Partien: Preise wachsen bis zur Stufe n weiter */
function long(first: number[][], n: number): number[][] { const l = first.map((c) => [...c]); while (l.length < n) { const [g, w] = l[l.length - 1]; l.push([Math.round((g * 1.24) / 10) * 10, Math.round((w * 1.13) / 10) * 10]); } return l; }

export const DEFS: Defs = {
  goods: ["Gold", "Holz"], start: [70, 90],
  store: { [T.Tree]: 110, [T.Vein]: 4500 },
  builds: [
    ...tree({ id: "wall", name: "Mauer", short: "Hält Nashörner auf", text: "Hält Nashörner auf. Ihr selbst klettert drüber.", size: 1, secs: 1.1, hp: [170, 430, 1000, 2300], cost: [[0, 8], [10, 8], [26, 14], [65, 26]] },
      { id: "fort", name: "Bollwerk", short: "Hält am meisten aus", text: "Dick, schwer und kaum kleinzukriegen.", hp: grow(5600, 1.9), cost: costs(140, 50) },
      { id: "barb", name: "Stachelwehr", short: "Hält und sticht", text: "Hält weniger aus als ein Bollwerk, aber wer dagegen rennt, tut sich richtig weh.", hp: grow(3900, 1.8), cost: costs(160, 60), thorns: grow(220, 2) }),
    ...tree({ id: "sling", name: "Steinschleuder", short: "Günstiger Turm", text: "Günstiger Turm gegen alles Kleine.", size: 1, secs: 2.5, hp: [150, 260, 420], cost: [[35, 25], [40, 20], [85, 35]],
      shot: [9, 18, 35].map((dmg, i) => ({ way: "pfeil", dmg, range: 5.6 + i * 0.25, every: 0.85, speed: 13 })) },
      { id: "rapid", name: "Schnellschleuder", short: "Schießt pausenlos", text: "Ein Hagel kleiner Steine auf ein einzelnes Ziel.", hp: grow(620, 1.5), cost: costs(180, 60), shot: grow(31, 2).map((dmg, i) => ({ way: "pfeil", dmg, range: 6.3 + i * 0.2, every: 0.34, speed: 15 })) },
      { id: "shard", name: "Scherbenschleuder", short: "Trifft auch daneben", text: "Die Steine zersplittern und treffen alle, die dicht beisammen stehen.", hp: grow(620, 1.5), cost: costs(190, 65), shot: grow(48, 2).map((dmg, i) => ({ way: "pfeil", dmg, range: 6.1 + i * 0.2, every: 0.9, speed: 12, splash: 1.25 + i * 0.08 })) }),
    ...tree({ id: "mine", name: "Goldmine", short: "Bringt Gold", text: "Muss auf eine Goldader. Die Ader ist irgendwann fast leer.", size: 2, secs: 4, vein: true, hp: [260, 420, 700], cost: [[0, 35], [60, 30], [150, 60]], make: [[2.4, 0], [4.4, 0], [7.5, 0]] },
      { id: "deep", name: "Tiefstollen", short: "Wird nie leer", text: "Gräbt so tief, dass die Ader nie versiegt.", deep: true, hp: grow(1100, 1.5), cost: costs(300, 110), make: [11, 16, 23, 32, 45].map((v) => [v, 0]) },
      { id: "rush", name: "Goldrausch", short: "Viel Gold, bald leer", text: "Findet eine neue Ader und plündert sie schnell. Danach kommt nur noch ein Drittel.", hp: grow(1000, 1.5), cost: costs(280, 100), make: [17, 27, 42, 64, 96].map((v) => [v, 0]) }),
    ...tree({ id: "saw", name: "Sägewerk", short: "Bringt Holz", text: "Fällt Bäume im Umkreis. Wer alles fällt, steht im Freien.", size: 2, secs: 4, hp: [260, 420, 700], cost: [[35, 15], [55, 30], [130, 60]], take: { tile: T.Tree, good: 1, rate: [1.5, 2.7, 4.5], reach: 6.5 } },
      { id: "mill", name: "Großsägewerk", short: "Viel Holz, großer Umkreis", text: "Holt Bäume von weit her, solange es welche gibt.", hp: grow(1000, 1.5), cost: costs(220, 60), take: { tile: T.Tree, good: 1, rate: [8, 12, 17, 24, 34], reach: 11 } },
      { id: "grove", name: "Baumschule", short: "Holz ohne zu fällen", text: "Zieht eigene Bäume. Der Wald bleibt stehen, das Holz geht nie aus.", hp: grow(900, 1.5), cost: costs(240, 70), make: [5.5, 8, 11.5, 16, 23].map((v) => [0, v]) }),
    { id: "thorn", name: "Dornenwall", short: "Mauer, die sticht", text: "Schwächer als Mauer, aber wer dagegen rennt, tut sich weh.", size: 1, secs: 1.4, hp: [120, 300, 700, 1600, 3600], cost: [[12, 14], [25, 18], [60, 30], [140, 60], [330, 110]], thorns: [14, 34, 80, 180, 400] },
    ...tree({ id: "mud", name: "Schlammwerfer", short: "Turm, der bremst", text: "Bremst alle im Umkreis des Treffers.", size: 1, secs: 3, hp: [160, 280, 460], cost: [[70, 40], [90, 45], [200, 80]],
      shot: [[6, 0.6], [14, 0.5], [32, 0.4]].map(([dmg, slow], i) => ({ way: "wucht", dmg, range: 5.5 + i * 0.4, every: 1.6, speed: 9, splash: 1.3 + i * 0.2, slow: [slow, 2.2] })) },
      { id: "glue", name: "Zähschlamm", short: "Bremst am stärksten", text: "Wer hier hineintritt, kommt kaum noch vom Fleck.", hp: grow(680, 1.5), cost: costs(270, 110), shot: grow(50, 1.9).map((dmg, i) => ({ way: "wucht", dmg, range: 6.5 + i * 0.25, every: 1.5, speed: 9, splash: 1.8 + i * 0.12, slow: [0.3 - i * 0.03, 3] })) },
      { id: "slide", name: "Schlammlawine", short: "Große Fläche, harter Schlag", text: "Bremst etwas weniger, begräbt dafür ganze Gruppen.", hp: grow(680, 1.5), cost: costs(300, 120), shot: grow(105, 2).map((dmg, i) => ({ way: "wucht", dmg, range: 6.5 + i * 0.25, every: 1.8, speed: 8, splash: 2.3 + i * 0.15, slow: [0.45, 2.2] })) }),
    ...tree({ id: "bees", name: "Bienenkorb", short: "Springt von Ziel zu Ziel", text: "Die Bienen stechen und fliegen gleich zum nächsten Nashorn weiter.", size: 1, secs: 2.8, hp: [140, 250, 420], cost: [[55, 45], [75, 45], [170, 80]],
      shot: [13, 26, 52].map((dmg, i) => ({ way: "magie", dmg, range: 5.2 + i * 0.25, every: 1.15, speed: 7, chain: 2 })) },
      { id: "hornet", name: "Hornissennest", short: "Sticht richtig zu", text: "Weniger Sprünge, aber jeder Stich brennt lange nach.", hp: grow(620, 1.5), cost: costs(260, 110), shot: grow(110, 2).map((dmg, i) => ({ way: "magie", dmg, range: 6 + i * 0.2, every: 1.1, speed: 9, chain: 1, burn: [dmg * 0.25, 3] })) },
      { id: "swarm", name: "Riesenschwarm", short: "Erwischt alle", text: "Springt auf bis zu acht weitere Nashörner über.", hp: grow(620, 1.5), cost: costs(260, 110), shot: grow(76, 2).map((dmg, i) => ({ way: "magie", dmg, range: 6 + i * 0.2, every: 1.15, speed: 8, chain: 4 + i })) }),
    ...tree({ id: "pitch", name: "Pechkessel", short: "Setzt in Brand", text: "Kurze Reichweite, aber was getroffen ist, brennt weiter. Gut gegen alles mit viel Leben.", size: 1, secs: 2.8, hp: [180, 320, 520], cost: [[60, 50], [80, 50], [180, 90]],
      shot: [[5, 12], [10, 25], [20, 52]].map(([dmg, b], i) => ({ way: "magie", dmg, range: 4.3 + i * 0.25, every: 1.5, speed: 9, splash: 1.1, burn: [b, 4] })) },
      { id: "blaze", name: "Feuersturm", short: "Brennt ganze Flächen ab", text: "Eine Feuerwand vor der Mauer.", hp: grow(760, 1.5), cost: costs(290, 120), shot: grow(88, 2).map((b, i) => ({ way: "magie", dmg: b * 0.5, range: 5.2 + i * 0.2, every: 1.5, speed: 9, splash: 2.1 + i * 0.12, burn: [b, 4] })) },
      { id: "ember", name: "Ewige Glut", short: "Brennt heiß und lange", text: "Trifft nur wenige, die aber brennen lichterloh. Gut gegen Kolosse und das Urhorn.", hp: grow(760, 1.5), cost: costs(290, 120), shot: grow(185, 2).map((b, i) => ({ way: "magie", dmg: b * 0.3, range: 5.2 + i * 0.2, every: 1.3, speed: 10, splash: 0.8, burn: [b, 8] })) }),
    { id: "shop", name: "Werkstatt", short: "Bessere Türme", text: "Schaltet Katapult, Speerturm, Donnergong, Trommel und Forschung frei. Jede Stufe lässt deine Türme schneller schießen.", size: 2, secs: 5, most: 1, hp: [320, 650, 1300, 2600, 5200], cost: [[90, 80], [190, 110], [480, 240], [1300, 480], [3200, 900]], drill: [1, 1.1, 1.2, 1.32, 1.45] },
    ...tree({ id: "cata", name: "Katapult", short: "Trifft ganze Gruppen", text: "Große Brocken treffen ganze Gruppen. Gut gegen Panzer.", size: 2, secs: 4.5, need: "shop", hp: [300, 480, 760], cost: [[130, 80], [150, 70], [320, 120]],
      shot: [34, 72, 150].map((dmg, i) => ({ way: "wucht", dmg, range: 7.2 + i * 0.3, every: 2.3, speed: 8, splash: 1.7 + i * 0.1 })) },
      { id: "fire", name: "Brandkatapult", short: "Große Fläche, brennt nach", text: "Brennende Brocken, nach denen alles ringsum weiterbrennt.", hp: grow(1200, 1.5), cost: costs(620, 210), shot: grow(215, 2).map((dmg, i) => ({ way: "wucht", dmg, range: 8 + i * 0.25, every: 2.3, speed: 8, splash: 2.1 + i * 0.1, burn: [dmg * 0.3, 4] })) },
      { id: "crush", name: "Felsbrecher", short: "Ein riesiger Brocken", text: "Zerschmettert Panzer und betäubt, was danebensteht.", hp: grow(1300, 1.5), cost: costs(660, 220), shot: grow(470, 2).map((dmg, i) => ({ way: "wucht", dmg, range: 8 + i * 0.25, every: 2.7, speed: 7, splash: 1.3, stun: 0.5 + i * 0.1 })) }),
    ...tree({ id: "spear", name: "Speerturm", short: "Schießt weit und hart", text: "Sehr weit, sehr hart, aber langsam.", size: 1, secs: 4, need: "shop", hp: [200, 340, 560], cost: [[150, 70], [180, 70], [380, 130]],
      shot: [80, 170, 350].map((dmg, i) => ({ way: "pfeil", dmg, range: 9 + i * 0.5, every: 2.8, speed: 20 })) },
      { id: "harpoon", name: "Harpune", short: "Hält die Großen fest", text: "Ein gewaltiger Treffer, der das Ziel ausbremst.", hp: grow(900, 1.5), cost: costs(730, 230), shot: grow(780, 2).map((dmg, i) => ({ way: "pfeil", dmg, range: 10.5 + i * 0.3, every: 2.7, speed: 20, slow: [0.5, 2.5] })) },
      { id: "volley", name: "Speersalve", short: "Drei Ziele auf einmal", text: "Wirft mehrere Speere zugleich, jeden auf ein anderes Ziel.", hp: grow(900, 1.5), cost: costs(730, 230), shot: grow(330, 2).map((dmg, i) => ({ way: "pfeil", dmg, range: 10 + i * 0.3, every: 2.5, speed: 20, multi: 3 + Math.floor(i / 2) })) }),
    ...tree({ id: "gong", name: "Donnergong", short: "Betäubt alles ringsum", text: "Jeder Schlag trifft und betäubt alle Nashörner in der Nähe. Gehört direkt hinter die Mauer.", size: 1, secs: 3.5, need: "shop", hp: [240, 420, 680], cost: [[120, 60], [150, 70], [320, 120]],
      shot: [18, 38, 80].map((dmg, i) => ({ way: "wucht", dmg, range: 3.1 + i * 0.2, every: 3.2, speed: 0, pulse: true, stun: 0.5 + i * 0.15 })) },
      { id: "quake", name: "Bebengong", short: "Schlägt hart zu", text: "Der Boden bebt: viel Schaden auf alle ringsum.", hp: grow(1000, 1.5), cost: costs(520, 190), shot: grow(190, 2).map((dmg, i) => ({ way: "wucht", dmg, range: 3.8 + i * 0.2, every: 2.8, speed: 0, pulse: true, stun: 0.7 })) },
      { id: "hush", name: "Starrgong", short: "Betäubt am längsten", text: "Danach steht erst einmal alles still.", hp: grow(1000, 1.5), cost: costs(500, 180), shot: grow(75, 2).map((dmg, i) => ({ way: "wucht", dmg, range: 4.2 + i * 0.25, every: 3, speed: 0, pulse: true, stun: 1.3 + i * 0.2 })) }),
    ...tree({ id: "drum", name: "Trommel", short: "Stärkt Türme daneben", text: "Feuert alle Türme in der Nähe an, auch die der anderen. Von mehreren Trommeln zählt nur die beste.", size: 1, secs: 3, need: "shop", hp: [200, 360, 600], cost: [[110, 70], [170, 80], [360, 140]], aura: { reach: 4, dmg: [0.1, 0.15, 0.2] } },
      { id: "war", name: "Kriegstrommel", short: "Mehr Schaden", text: "Die Türme schlagen viel härter zu.", hp: grow(900, 1.5), cost: costs(560, 200), aura: { reach: 4.6, dmg: [0.3, 0.38, 0.46, 0.55, 0.65] } },
      { id: "hunt", name: "Jagdtrommel", short: "Schneller und weiter", text: "Die Türme schießen schneller und weiter.", hp: grow(900, 1.5), cost: costs(560, 200), aura: { reach: 4.6, rate: [0.18, 0.23, 0.28, 0.34, 0.4], range: [0.08, 0.1, 0.12, 0.15, 0.18] } }),
    { id: "hut", name: "Flickhütte", short: "Repariert von selbst", text: "Repariert alles im Umkreis von selbst.", size: 2, secs: 4, hp: [260, 420, 680, 1100, 1800], cost: [[70, 60], [120, 70], [260, 120], [700, 230], [1700, 420]], mend: { share: [0.008, 0.014, 0.021, 0.028, 0.036], reach: 5 } },
    { id: "salt", name: "Salzstein", short: "Lockt Nashörner an", text: "Nashörner in der Nähe lecken lieber daran, als euch zu jagen.", size: 1, secs: 2, most: 2, hp: [700, 1700, 4000, 9500, 22000], cost: [[45, 30], [110, 50], [260, 110], [650, 220], [1600, 420]], lure: 8 },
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
    { id: "dmg", name: "Scharfe Steine", text: "Türme +18 % Schaden", cost: long([[100, 40], [240, 90], [520, 180], [1000, 320]], 20) },
    { id: "wall", name: "Dicke Balken", text: "Gebäude +22 % Haltbarkeit", cost: long([[80, 80], [200, 160], [440, 300], [900, 520]], 20) },
    { id: "yield", name: "Gute Werkzeuge", text: "Minen und Holz +20 %", cost: long([[90, 50], [220, 110], [460, 220]], 8) },
    { id: "boots", name: "Flinke Stiefel", text: "Ihr lauft 9 % schneller", cost: [[60, 30], [150, 60], [320, 120], [700, 220]] },
  ],
};
export const KALB = 0, NASHORN = 1, RAMME = 2, PANZER = 3, KOLOSS = 4, URHORN = 5;

/** Was Nashörner aushalten, je nach Zahl der Spieler. Zu dritt ist es am schwersten, sich zu helfen. Allein und zu zweit ist Gefangenschaft nicht gleich das Ende */
export const FEW = [1, 1, 1.05, 0.86, 1, 0.97, 0.94, 0.91, 0.88];
/** hp: Leben, grow: Zuwachs je Takt (42 Sekunden), late: Zuwachs nach den ersten zwölf Takten, count: Menge, lives: so oft darf jemand gefangen werden (je Spieler), first: Sekunden bis zur ersten Herde, boss: Wucht des Urhorns, mild: dass alle zugleich sitzen, macht nichts, strict: dann ist Schluss */
export const HARD = {
  leicht: { hp: 0.5, grow: 1.065, late: 1.035, count: 0.48, lives: 4, first: 50, boss: 0.55, mild: true, strict: false },
  mittel: { hp: 0.82, grow: 1.11, late: 1.05, count: 0.7, lives: 3, first: 42, boss: 0.9, mild: false, strict: false },
  schwer: { hp: 1, grow: 1.135, late: 1.06, count: 0.84, lives: 2, first: 36, boss: 1, mild: false, strict: true },
};
/** Ein Takt: So viele Sekunden lagen ursprünglich zwischen zwei Herden. Die Stärke richtet sich nach der Spielzeit, nicht nach der Zahl der Herden */
export const BEAT = 42;
/** Herden zur Auswahl und wie lange die Partie etwa dauert: Je mehr, desto dichter folgen sie aufeinander */
export const HERDS = Array.from({ length: 20 }, (_, i) => (i + 1) * 10);
export const minutes = (herds: number): number => 8 * (herds / 10) ** 0.7;
export const MOST_MOBS = 64, ESCAPE_TAPS = 45, RESCUE_SECONDS = 2;
