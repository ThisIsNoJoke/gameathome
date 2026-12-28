// src/games/breitseite/maps.ts — Seekarten. Beschrieben wird nur die linke Hälfte, die rechte ist gespiegelt: fair für beide Teams.
export type Point = { x: number; y: number };
export type Isle = Point & { r: number };
/** Fahrrinne der Truppen, von links (Team 0) nach rechts */
export type Lane = { pts: Point[]; at: number[]; length: number };
/** Aussehen: Farben und Bewuchs stehen in client/art.ts */
export type Land = "insel" | "moor" | "kueste" | "fjord";
export type SeaMap = {
  id: string; name: string; land: Land; w: number; h: number; lanes: Lane[]; isles: Isle[]; towers: (Point & { team: number; lane: number })[]; harbors: Point[]; loot: Point[];
  /** Buchten für Nebenaufträge */
  bays: Point[];
  /** Morast: Heldenschiffe kommen nur langsam durch */
  mud: Isle[];
};

type Half = { id: string; name: string; land: Land; w: number; h: number; lanes: number[][][]; isles?: number[][]; coast?: number[][][]; towers: number[][][]; loot: number[][]; bays: number[][]; mud?: number[][] };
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

function build(m: Half): SeaMap {
  const lanes = m.lanes.map((half) => {
    const right = half.filter((p) => p[0] !== m.w / 2).map(([x, y]) => ({ x: m.w - x, y })).reverse();
    const pts = [...half.map(([x, y]) => ({ x, y })), ...right], at = [0];
    for (let i = 1; i < pts.length; i++) at.push(at[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
    return { pts, at, length: at[at.length - 1] };
  });
  const rounds = (list: number[][]): Isle[] => list.flatMap(([x, y, r]) => (x === m.w / 2 ? [{ x, y, r }] : [{ x, y, r }, { x: m.w - x, y, r }]));
  const points = (list: number[][]): Point[] => rounds(list).map(({ x, y }) => ({ x, y }));
  return {
    id: m.id, name: m.name, land: m.land, w: m.w, h: m.h, lanes, isles: rounds([...(m.isles ?? []), ...(m.coast ?? []).flatMap(ridge)]), mud: rounds(m.mud ?? []),
    towers: [0, 1].flatMap((team) => m.towers.flatMap((list, lane) => list.map(([x, y]) => ({ x: team ? m.w - x : x, y, team, lane })))),
    harbors: [{ x: 4, y: m.h / 2 }, { x: m.w - 4, y: m.h / 2 }], loot: points(m.loot), bays: points(m.bays),
  };
}

const up3 = [[10, 28], [14, 16], [24, 9], [36, 7.5], [50, 8]];
const up2 = [[10, 23.5], [16, 14], [26, 9], [42, 8]];
const shore = [[10, 26], [16, 17], [26, 14], [40, 15], [55, 13.5]], shoreLand = [[-3, -1, 8], [10, -1, 8.5], [23, 1, 7], [28, -5, 5], [33, -5, 5.5], [38, -5, 5], [43, 1, 7], [49, -4, 5], [55, -5, 5]];
const bog = [[10, 30], [15, 18], [25, 12], [38, 15], [47, 10], [55, 11]], bogLand = [[-3, 1, 6], [10, 2, 6], [22, 0, 5], [27, -4, 4], [31, -5, 4], [35, -4, 4], [41, 1, 5], [55, -1, 5]];
const outer = [[10, 38], [15, 20], [26, 10], [44, 9], [65, 10]], inner = [[11, 38], [22, 29], [40, 28], [65, 29.5]];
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
];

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
