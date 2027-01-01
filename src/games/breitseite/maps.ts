// src/games/breitseite/maps.ts — Seekarten. Beschrieben wird nur die linke Hälfte, die rechte ist gespiegelt: fair für beide Teams.
// Karten für drei und vier Teams beschreiben nur den Teil von Team 0 (siehe star).
import { DRIFT, EDDY } from "./defs";

export type Point = { x: number; y: number };
export type Isle = Point & { r: number };
/** row: Treibeis. Alle Schollen mit derselben Nummer bilden zusammen einen Riegel, auf beiden Seiten. Fehlt sie, steht die Scholle von Anfang an */
export type Floe = Isle & { row?: number };
/** Fahrrinne der Truppen, vom ersten der beiden Teams (ends) zum zweiten */
export type Lane = { ends: [number, number]; pts: Point[]; at: number[]; length: number };
/** Aussehen: Farben und Bewuchs stehen in client/art.ts */
export type Land = "insel" | "moor" | "kueste" | "fjord" | "eis" | "vulkan";
/** Strömung in einem Rechteck um x, y. dir: Richtung bei Flut, 1 = nach rechts. Bei Ebbe läuft sie andersherum */
export type Stream = Point & { w: number; h: number; dir: number };
/** Eigene Regeln einer Karte, meist leer */
export type Extras = {
  /** Strudel: ziehen Schiffe im Kreis und zur Mitte, das Auge schleudert sie in Fahrtrichtung hinaus */
  swirls: Isle[];
  /** Hier entstehen zusätzlich immer wieder kleine Strudel, an diesen Stellen der linken Hälfte und gespiegelt rechts */
  eddies: Point[];
  /** Eisschollen: versperren den Weg, bis jemand sie zerschießt */
  ice: Floe[];
  streams: Stream[];
  /** Nebelbänke: Wer darin liegt, ist nur aus der Nähe zu treffen */
  fog: Isle[];
  /** Krater: Von hier fliegt regelmäßig Glut auf eine der Straßen */
  craters: Isle[];
};
export type SeaMap = {
  id: string; name: string; land: Land; w: number; h: number; lanes: Lane[]; isles: Isle[]; towers: (Point & { team: number; lane: number })[]; harbors: Point[]; loot: Point[];
  /** Buchten für Nebenaufträge */
  bays: Point[];
  /** Gleichwertige Buchten haben dieselbe Nummer und bekommen dieselben Aufträge */
  rows: number[];
  /** Morast: Heldenschiffe kommen nur langsam durch */
  mud: Isle[];
} & Extras;

type Half = { id: string; name: string; land: Land; w: number; h: number; lanes: number[][][]; isles?: number[][]; coast?: number[][][]; towers: number[][][]; loot: number[][]; bays: number[][]; mud?: number[][]; swirls?: number[][]; /** Kleine Strudel ab diesem x */ eddies?: number; ice?: number[][]; /** Auf diesen Höhen kann sich Treibeis über jede Fahrrinne legen */ drift?: number[]; fog?: number[][]; craters?: number[][]; /** [x, y, Breite, Höhe, Richtung], schon fertig gespiegelt */ streams?: number[][] };
const flipY = (h: number) => (p: number[]) => [p[0], h - p[1], ...p.slice(2)];
/** Beides: so wie beschrieben und nach unten gespiegelt */
const both = (h: number, list: number[][]) => [...list, ...list.map(flipY(h))];

/** Küste am Stück: dicht gesetzte Kreise entlang der Stützpunkte [x, y, Radius] */
function ridge(nodes: number[][]): number[][] {
  const out: number[][] = [];
  for (let i = 1; i < nodes.length; i++) {
    const a = nodes[i - 1], b = nodes[i], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / (Math.min(a[2], b[2]) * 0.45)));
    for (let k = i === 1 ? 0 : 1; k <= n; k++) out.push(a.map((v, j) => v + ((b[j] - v) * k) / n));
  }
  return out;
}

function path(ends: [number, number], pts: Point[]): Lane {
  const at = [0];
  for (let i = 1; i < pts.length; i++) at.push(at[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
  return { ends, pts, at, length: at[at.length - 1] };
}
function build(m: Half): SeaMap {
  const lanes = m.lanes.map((half) => {
    const right = half.filter((p) => p[0] !== m.w / 2).map(([x, y]) => ({ x: m.w - x, y })).reverse();
    return path([0, 1], [...half.map(([x, y]) => ({ x, y })), ...right]);
  });
  const rounds = (list: number[][]): Isle[] => list.flatMap(([x, y, r]) => (x === m.w / 2 ? [{ x, y, r }] : [{ x, y, r }, { x: m.w - x, y, r }]));
  const points = (list: number[][]): Point[] => rounds(list).map(({ x, y }) => ({ x, y }));
  const map: SeaMap = {
    id: m.id, name: m.name, land: m.land, w: m.w, h: m.h, lanes, isles: rounds([...(m.isles ?? []), ...(m.coast ?? []).flatMap(ridge)]), mud: rounds(m.mud ?? []),
    towers: [0, 1].flatMap((team) => m.towers.flatMap((list, lane) => list.map(([x, y]) => ({ x: team ? m.w - x : x, y, team, lane })))),
    harbors: [{ x: 4, y: m.h / 2 }, { x: m.w - 4, y: m.h / 2 }], loot: points(m.loot), bays: points(m.bays),
    rows: points(m.bays).map((p, _, all) => [...new Set(all.map((q) => q.y))].indexOf(p.y)),
    eddies: [], swirls: rounds(m.swirls ?? []), ice: rounds(m.ice ?? []), fog: rounds(m.fog ?? []), craters: rounds(m.craters ?? []), streams: (m.streams ?? []).map(([x, y, w, h, dir]) => ({ x, y, w, h, dir })),
  };
  if (m.eddies) map.eddies = calmSpots(map, m.eddies);
  map.ice.push(...(m.drift ?? []).flatMap((x, i) => map.lanes.flatMap((l, k) => barrier(map, l, x, i * map.lanes.length + k))));
  return map;
}
/** Ein Riegel Treibeis von Ufer zu Ufer quer über die Fahrrinne, dazu sein Spiegelbild. Zwischen zwei Schollen passt kein Schiff durch */
function barrier(m: SeaMap, l: Lane, x: number, row: number): Floe[] {
  let y = l.pts[0].y;
  for (let s = 0; s < l.length; s += 0.25) { const p = laneAt(l, s); if (p.x >= x) { y = p.y; break; } }
  const shore = (step: number) => { let v = y; while (v > 0 && v < m.h && ![...m.isles, ...m.ice].some((q) => Math.hypot(q.x - x, q.y - v) < q.r)) v += step; return v; };
  const top = shore(-0.1), wide = shore(0.1) - top, n = Math.ceil(wide / (DRIFT.r * 2 + 0.2));
  return Array.from({ length: n }, (_, k) => ({ x: x + (k % 2 ? 0.35 : -0.35), y: top + ((k + 0.5) * wide) / n, r: DRIFT.r, row }))
    .flatMap((q) => (x === m.w / 2 ? [{ ...q, x }] : [q, { ...q, x: m.w - q.x }]));
}
/** Freies Wasser neben den Straßen, mit Abstand zu allem, was fest steht */
function calmSpots(m: SeaMap, from: number): Point[] {
  const spots: Point[] = [], far = (x: number, y: number, list: Point[], d: number) => list.every((q) => Math.hypot(q.x - x, q.y - y) > d + ((q as Partial<Isle>).r ?? 0));
  for (let x = from; x < m.w / 2 - EDDY.r; x++) for (let y = 5; y < m.h - 4; y++) {
    const lane = Math.min(...m.lanes.map((l) => laneGap(l, x, y)));
    if (lane > 3.5 && lane < 11 && far(x, y, m.isles, 2.2) && far(x, y, m.swirls, 2.5) && far(x, y, m.towers, 5) && far(x, y, m.bays, 5)) spots.push({ x, y });
  }
  return spots;
}

/** Bewegung, die Team 0 auf ein anderes Team abbildet: Punkt und neue Nummern der Teams */
type Turn = { move(p: number[]): number[]; team: number[] };
type Part = { id: string; name: string; land: Land; w: number; h: number; harbor: number[]; /** Wege von Team 0 bis zur Mitte der Strecke zum Team `to` */ ways: { to: number; half: number[][]; towers: number[][] }[]; isles?: number[][]; coast?: number[][][]; loot: number[][]; bays: number[][] };
/** Karte für mehr als zwei Teams: Jedes hat genau dieselbe Lage, und zwischen je zwei Festungen gibt es eine Straße */
function star(m: Part, turns: Turn[]): SeaMap {
  const spread = (p: number[]): number[][] => { const out: number[][] = []; for (const t of turns) { const q = t.move(p); if (!out.some((o) => Math.hypot(o[0] - q[0], o[1] - q[1]) < 0.05)) out.push(q); } return out; };
  const all = (list: number[][]) => list.flatMap(spread), pt = ([x, y]: number[]): Point => ({ x, y }), isle = ([x, y, r]: number[]): Isle => ({ x, y, r });
  const ways = turns.flatMap((t) => m.ways.map((w) => ({ from: t.team[0], to: t.team[w.to], half: w.half.map(t.move).map(pt), towers: w.towers.map(t.move).map(pt) })));
  const pairs = ways.filter((w) => w.from < w.to), back = (w: (typeof ways)[number]) => ways.find((o) => o.from === w.to && o.to === w.from)!;
  const harbors: Point[] = [];
  for (const t of turns) harbors[t.team[0]] = pt(t.move(m.harbor));
  return {
    id: m.id, name: m.name, land: m.land, w: m.w, h: m.h, harbors, mud: [], eddies: [], swirls: [], ice: [], fog: [], craters: [], streams: [],
    lanes: pairs.map((w) => path([w.from, w.to], [...w.half, ...back(w).half.slice(0, -1).reverse()])),
    towers: harbors.flatMap((_, team) => ways.filter((w) => w.from === team).flatMap((w) => w.towers.map((p) => ({ ...p, team, lane: pairs.findIndex((o) => o === w || back(o) === w) })))),
    isles: [...all(m.isles ?? []), ...(m.coast ?? []).flatMap((c) => all(ridge(c)))].map(isle), loot: all(m.loot).map(pt), bays: all(m.bays).map(pt), rows: m.bays.flatMap((b, k) => spread(b).map(() => k)),
  };
}
/** Vier Ecken: spiegeln nach rechts, nach unten und beides */
const corners = (w: number, h: number): Turn[] => [
  { move: (p) => p, team: [0, 1, 2, 3] }, { move: ([x, ...q]) => [w - x, ...q], team: [1, 0, 3, 2] },
  { move: ([x, y, ...q]) => [w - x, h - y, ...q], team: [2, 3, 0, 1] }, { move: ([x, y, ...q]) => [x, h - y, ...q], team: [3, 2, 1, 0] },
];
/** Drei Spitzen um den Mittelpunkt, Team 0 unten links, dann im Uhrzeigersinn */
const triangle = (cx: number, cy: number): Turn[] => [0, 1, 2].flatMap((k) => [false, true].map((mirror): Turn => {
  // Spiegelachse zwischen Team 0 und 1 liegt bei 210 Grad
  const turn = (a: number) => (mirror ? 2 * (210 * Math.PI / 180) - a : a) + (k * 2 * Math.PI) / 3;
  return { team: (mirror ? [1, 0, 2] : [0, 1, 2]).map((t) => (t + k) % 3), move: ([x, y, ...q]) => { const a = turn(Math.atan2(y - cy, x - cx)), d = Math.hypot(x - cx, y - cy); return [cx + Math.cos(a) * d, cy + Math.sin(a) * d, ...q]; } };
}));
/** Abstand und Winkel vom Mittelpunkt */
const polar = (cx: number, cy: number) => (d: number, grad: number, ...q: number[]) => [cx + Math.cos(grad * Math.PI / 180) * d, cy + Math.sin(grad * Math.PI / 180) * d, ...q];
const o3 = polar(50, 46);

const up3 = [[10, 28], [14, 16], [24, 9], [36, 7.5], [50, 8]];
const up2 = [[10, 23.5], [16, 14], [26, 9], [42, 8]];
const shore = [[10, 26], [16, 17], [26, 14], [40, 15], [55, 13.5]], shoreLand = [[-3, -1, 8], [10, -1, 8.5], [23, 1, 7], [28, -5, 5], [33, -5, 5.5], [38, -5, 5], [43, 1, 7], [49, -4, 5], [55, -5, 5]];
const bog = [[10, 30], [15, 18], [25, 12], [38, 15], [47, 10], [55, 11]], bogLand = [[-3, 1, 6], [10, 2, 6], [22, 0, 5], [27, -4, 4], [31, -5, 4], [35, -4, 4], [41, 1, 5], [55, -1, 5]];
const outer = [[10, 38], [15, 20], [26, 10], [44, 9], [65, 10]], inner = [[11, 38], [22, 29], [40, 28], [65, 29.5]];
const rim = [[10, 30], [18, 18], [31, 10], [52, 8.5]], floe = [[10, 28], [16, 16], [27, 9.5], [52, 9]], tide = [[10, 30], [14, 17], [25, 9], [40, 7], [56, 7]], reef = [[10, 27], [15, 15], [26, 9.5], [48, 11]];
export const MAPS: SeaMap[] = [
  build({
    id: "strassen", name: "Drei Straßen", land: "insel", w: 100, h: 56,
    lanes: [up3, [[10, 28], [50, 28]], up3.map(flipY(56))],
    isles: both(56, [[24, 18.5, 4.4], [30.5, 18, 3.2], [43, 18.5, 3.4], [50, 18, 4.2]]),
    towers: [[[21, 5.8], [39, 4]], [[21, 25], [38, 31]], [[21, 50.2], [39, 52]]],
    loot: both(56, [[50, 24.5], [30, 23.3]]), bays: both(56, [[37, 18.5]]),
  }),
  build({
    id: "kueste", name: "Lange Küste", land: "kueste", w: 110, h: 52,
    lanes: [shore, shore.map(flipY(52))],
    coast: [shoreLand, shoreLand.map(flipY(52)), [[27, 26, 3], [38, 26, 5], [46, 26, 3]]],
    towers: [[[23, 10.5], [44, 10.5]], [[23, 41.5], [44, 41.5]]],
    loot: [[55, 26], ...both(52, [[20, 21.5]])], bays: both(52, [[33, 4.5], [55, 4.5]]),
  }),
  build({
    id: "moor", name: "Nebelmoor", land: "moor", w: 110, h: 60,
    lanes: [bog, [[10, 30], [22, 32], [33, 28], [44, 32], [55, 30]], bog.map(flipY(60))],
    isles: both(60, [[43.5, 21.5, 2.6], [49, 21, 3]]),
    coast: [bogLand, bogLand.map(flipY(60)), [[22, 21, 2.6], [28, 20.5, 3], [33, 21.5, 2.4]], [[22, 40.5, 2.6], [28, 41, 3], [33, 40, 2.4]]],
    towers: [[[18.4, 12.2], [43.5, 16.2]], [[20, 28.3], [39, 33.5]], [[18.4, 47.8], [43.5, 43.8]]],
    loot: both(60, [[38.3, 21.5]]), bays: both(60, [[31, 4.5], [55, 22.5]]),
    mud: both(60, [[38.3, 21.3, 3.7], [16.5, 23.5, 2.8], [55, 16.7, 3], [27, 25.2, 2]]),
  }),
  build({
    id: "fjord", name: "Fjord", land: "fjord", w: 90, h: 50,
    lanes: [[[10, 25], [18, 25], [26, 13], [36, 13], [45, 25]]],
    coast: [
      [[-3, 8, 9], [10, 9, 8.5], [16, 9, 7.5], [21, 2, 6], [26, -1, 6.5], [36, -2, 6.5], [41, 1, 6], [45, 3, 7], [45, 10, 6]],
      [[-3, 43, 9], [12, 43, 9], [21, 47, 8], [31, 45, 9], [31, 29, 8]], [[31, 45, 9], [38, 49, 8], [45, 47.5, 8]],
    ],
    towers: [[[24.5, 21], [34, 9.5]]],
    loot: [[14, 20.5], [45, 19.5]], bays: [[20.5, 33.5], [45, 34]],
  }),
  build({
    id: "weite", name: "Weites Meer", land: "insel", w: 130, h: 76,
    lanes: [outer, inner, inner.map(flipY(76)), outer.map(flipY(76))],
    coast: [
      [[28, 19.5, 4], [36, 19, 4.5]], [[52, 19.5, 4.2], [65, 19, 3.5]], [[28, 56.5, 4], [36, 57, 4.5]], [[52, 56.5, 4.2], [65, 57, 3.5]],
      [[26, 38, 3], [37, 38, 5]], [[55, 38, 5], [65, 38, 4]],
    ],
    towers: [[[18.5, 12.5], [50, 5.6]], [[27, 25.3], [50, 32]], [[27, 50.7], [50, 44]], [[18.5, 63.5], [50, 70.4]]],
    loot: both(76, [[65, 24.8], [20, 24.5]]), bays: [...both(76, [[44, 19.3]]), [46, 38]],
  }),
  build({
    id: "atoll", name: "Atoll", land: "insel", w: 84, h: 47,
    lanes: [up2, up2.map(flipY(47))],
    isles: [[42, 23.5, 6], [36, 20, 3.6], [36, 27, 3.6], [25, 21, 2.6], [25, 26, 2.6]],
    towers: [[[18, 8.2], [33, 4.8]], [[18, 38.8], [33, 42.2]]],
    loot: [[20, 23.5]], bays: [[30.2, 23.5], ...both(47, [[42, 14.3]])],
  }),
  build({
    id: "enge", name: "Meerenge", land: "kueste", w: 64, h: 36,
    lanes: [[[10, 18], [32, 18]]],
    coast: [[[-3, 1, 7], [8, 1, 6], [17, 3, 5], [24, 1, 6], [29, -3, 4], [32, -3, 4]], [[-3, 35, 7], [8, 35, 6], [17, 33, 5], [24, 35, 6], [29, 39, 4], [32, 39, 4]]],
    towers: [[[17, 14.5], [24.5, 21.5]]],
    loot: both(36, [[27, 11]]), bays: both(36, [[32, 6]]),
  }),
  build({
    id: "mahlstrom", name: "Mahlstrom", land: "kueste", w: 104, h: 60,
    lanes: [rim, rim.map(flipY(60))],
    isles: both(60, [[34, 23.5, 3], [29, 21.5, 2.4], [43.5, 17, 2.4]]),
    towers: [[[21.5, 12.2], [42, 5.6]], [[21.5, 47.8], [42, 54.4]]],
    loot: both(60, [[52, 22], [37, 30]]), bays: [[27, 30], ...both(60, [[52, 15.2]])],
    swirls: [[52, 30, 12.5]], eddies: 17,
  }),
  build({
    id: "packeis", name: "Packeis", land: "eis", w: 104, h: 56,
    lanes: [floe, floe.map(flipY(56))],
    isles: both(56, [[22, 20.5, 3], [26.5, 20, 3.4], [30.5, 19.5, 3.8], [42.5, 19.5, 3.8], [46, 19.5, 3.2]]),
    towers: [[[20.5, 9.6], [40, 5.4]], [[20.5, 46.4], [40, 50.6]]],
    loot: [[32, 28], ...both(56, [[52, 24.4]])], bays: [[36.5, 28], [52, 28.01]],
    ice: [[25.5, 28, 4.7], [44, 28, 4.8], ...both(56, [[36.5, 19.5, 2.3], [52, 19.5, 2.9]])],
    drift: [29, 34, 46, 52],
  }),
  build({
    id: "vulkan", name: "Vulkan", land: "vulkan", w: 108, h: 64,
    lanes: [[[10, 32], [14, 18], [25, 9], [40, 7], [54, 7]], [[10, 32], [30, 34], [54, 35]], [[10, 32], [14, 46], [25, 56], [40, 58], [54, 57.5]]],
    isles: [[54, 21, 7.5], [24, 22, 4], [30, 21, 3.4], [24, 44.5, 3.8], [31, 45.5, 3.4], [44.5, 46, 3.6]],
    towers: [[[21, 8.5], [40, 3.4]], [[22, 36.5], [39, 31]], [[20.5, 56], [40, 61.4]]],
    loot: [[54, 31], [36.5, 52]], bays: [[40, 20.5], [54, 46.5]],
    craters: [[54, 21, 2.6]],
  }),
  build({
    id: "gezeiten", name: "Gezeitenstrom", land: "insel", w: 112, h: 60,
    lanes: [tide, [[10, 30], [56, 30]], tide.map(flipY(60))],
    isles: both(60, [[30, 24.3, 2.6], [45, 24.6, 2.4], [38, 12.7, 2.1], [56, 12.6, 2.5]]),
    towers: [[[21, 8.5], [42, 3.4]], [[22, 26.8], [40, 33.4]], [[21, 51.5], [42, 56.6]]],
    loot: both(60, [[56, 18.5], [38, 22.5]]), bays: both(60, [[20, 21]]),
    streams: [[56, 18.5, 64, 6.4, 1], [56, 41.5, 64, 6.4, -1]],
  }),
  build({
    id: "riff", name: "Schmugglerriff", land: "insel", w: 96, h: 54,
    lanes: [reef, reef.map(flipY(54))],
    isles: [...both(54, [[28, 19, 2.8], [40, 20, 2.6]]), [35, 27, 3.2]],
    towers: [[[21, 8.5], [38, 6.7]], [[21, 45.5], [38, 47.3]]],
    loot: [[48, 31], [30, 27]], bays: [[23, 27], ...both(54, [[48, 20.5]])],
    fog: [[23, 27, 3.8], [48, 27, 3.6], ...both(54, [[34, 15.3, 3.4], [48, 19.4, 3.8]])],
  }),
  star({
    id: "dreispitz", name: "Dreispitz (3 Teams)", land: "kueste", w: 100, h: 82, harbor: o3(40, 150),
    ways: [{ to: 1, half: [o3(35, 161), o3(30, 180), o3(27, 197), o3(26, 210)], towers: [o3(34, 175), o3(23, 199)] }],
    isles: [o3(16, 178, 4)], coast: [[o3(43, 186, 5), o3(38.5, 210, 6)], [o3(56, 180, 9), o3(53, 210, 10)]],
    loot: [o3(22, 150)], bays: [o3(15, 210), o3(0, 0)],
  }, triangle(50, 46)),
  star({
    id: "windrose", name: "Windrose (4 Teams)", land: "insel", w: 120, h: 70, harbor: [8, 8.5],
    ways: [
      { to: 1, half: [[15.5, 7.5], [28, 7], [44, 9], [60, 8]], towers: [[27, 3.2], [46, 12.6]] },
      { to: 3, half: [[8, 16], [9, 26], [8.5, 35]], towers: [[12.8, 22]] },
      { to: 2, half: [[14, 14], [26, 20], [42, 22], [60, 35]], towers: [[27, 15.9], [48, 22]] },
    ],
    isles: [[36, 14.7, 2.8], [60, 16, 3], [20, 27, 2.6]], coast: [[[31, 35, 3.6], [40, 35, 4.4]]],
    loot: [[60, 35], [31, 27]], bays: [[60, 22.7], [22, 35]],
  }, corners(120, 70)),
];

/** Gemeinsam gegen die See: dieselbe Karte mit nur einer Festung, Team 0. Auf allen Straßen dorthin kommt Team 1, das keine Festung hat */
export function siege(m: SeaMap): SeaMap {
  const mine = m.lanes.map((_, k) => k).filter((k) => m.lanes[k].ends.includes(0));
  return {
    ...m, harbors: [m.harbors[0]], lanes: mine.map((k) => path([0, 1], m.lanes[k].ends[0] === 0 ? m.lanes[k].pts : [...m.lanes[k].pts].reverse())),
    towers: m.towers.filter((t) => t.team === 0).map((t) => ({ ...t, lane: mine.indexOf(t.lane) })),
  };
}
/** So weit vor der Festung tauchen die Angreifer auf, gemessen entlang der Straße */
export const siegeStart = (l: Lane): number => Math.min(l.length, 72);

export function laneAt(l: Lane, s: number): Point {
  let i = 1;
  while (i < l.pts.length - 1 && l.at[i] < s) i++;
  const a = l.pts[i - 1], b = l.pts[i], t = Math.max(0, Math.min(1, (s - l.at[i - 1]) / (l.at[i] - l.at[i - 1])));
  return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
}
/** Stelle auf der Fahrrinne, die einem Punkt am nächsten liegt */
export function laneProgress(l: Lane, x: number, y: number): number {
  let best = Infinity, s = 0;
  for (let i = 1; i < l.pts.length; i++) {
    const a = l.pts[i - 1], dx = l.pts[i].x - a.x, dy = l.pts[i].y - a.y, q = dx * dx + dy * dy;
    const t = Math.max(0, Math.min(1, ((x - a.x) * dx + (y - a.y) * dy) / q)), d = (a.x + dx * t - x) ** 2 + (a.y + dy * t - y) ** 2;
    if (d < best) { best = d; s = l.at[i - 1] + Math.sqrt(q) * t; }
  }
  return s;
}
/** Abstand eines Punkts zur Fahrrinne */
export function laneGap(l: Lane, x: number, y: number): number { const p = laneAt(l, laneProgress(l, x, y)); return Math.hypot(p.x - x, p.y - y); }
