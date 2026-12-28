// src/games/breitseite/maps.ts — Seekarten. Beschrieben wird nur die linke Hälfte, die rechte ist gespiegelt: fair für beide Teams.
export type Point = { x: number; y: number };
export type Isle = Point & { r: number };
/** Fahrrinne der Truppen, von links (Team 0) nach rechts */
export type Lane = { pts: Point[]; at: number[]; length: number };
export type SeaMap = { id: string; name: string; w: number; h: number; lanes: Lane[]; isles: Isle[]; towers: (Point & { team: number; lane: number })[]; harbors: Point[]; loot: Point[] };

type Half = { id: string; name: string; w: number; h: number; lanes: number[][][]; isles: number[][]; towers: number[][][]; loot: number[][] };
const flipY = (h: number) => (p: number[]) => [p[0], h - p[1], ...p.slice(2)];

function build(m: Half): SeaMap {
  const lanes = m.lanes.map((half) => {
    const right = half.filter((p) => p[0] !== m.w / 2).map(([x, y]) => ({ x: m.w - x, y })).reverse();
    const pts = [...half.map(([x, y]) => ({ x, y })), ...right], at = [0];
    for (let i = 1; i < pts.length; i++) at.push(at[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
    return { pts, at, length: at[at.length - 1] };
  });
  return {
    id: m.id, name: m.name, w: m.w, h: m.h, lanes,
    isles: m.isles.flatMap(([x, y, r]) => (x === m.w / 2 ? [{ x, y, r }] : [{ x, y, r }, { x: m.w - x, y, r }])),
    towers: [0, 1].flatMap((team) => m.towers.flatMap((list, lane) => list.map(([x, y]) => ({ x: team ? m.w - x : x, y, team, lane })))),
    harbors: [{ x: 4, y: m.h / 2 }, { x: m.w - 4, y: m.h / 2 }],
    loot: m.loot.flatMap(([x, y]) => (x === m.w / 2 ? [{ x, y }] : [{ x, y }, { x: m.w - x, y }])),
  };
}

const up3 = [[10, 28], [14, 16], [24, 9], [36, 7.5], [50, 8]], isles3 = [[24, 18.5, 4.4], [30.5, 18, 3.2], [43, 18.5, 3.4], [50, 18, 4.2]];
const up2 = [[10, 23.5], [16, 14], [26, 9], [42, 8]];
export const MAPS: SeaMap[] = [
  build({
    id: "strassen", name: "Drei Straßen", w: 100, h: 56,
    lanes: [up3, [[10, 28], [50, 28]], up3.map(flipY(56))],
    isles: [...isles3, ...isles3.map(flipY(56))],
    towers: [[[21, 5.8], [39, 4]], [[21, 25], [38, 31]], [[21, 50.2], [39, 52]]],
    loot: [[37, 18.5], [37, 37.5], [50, 24.5], [50, 31.5]],
  }),
  build({
    id: "atoll", name: "Atoll", w: 84, h: 47,
    lanes: [up2, up2.map(flipY(47))],
    isles: [[42, 23.5, 6], [36, 20, 3.6], [36, 27, 3.6], [25, 21, 2.6], [25, 26, 2.6]],
    towers: [[[18, 8.2], [33, 4.8]], [[18, 38.8], [33, 42.2]]],
    loot: [[30.2, 23.5], [42, 14.5], [42, 32.5]],
  }),
  build({
    id: "enge", name: "Meerenge", w: 64, h: 36,
    lanes: [[[10, 18], [32, 18]]],
    isles: [[17, 5, 4], [23.5, 3.5, 3], [32, 4.5, 4.5], [17, 31, 4], [23.5, 32.5, 3], [32, 31.5, 4.5]],
    towers: [[[17, 14.5], [24.5, 21.5]]],
    loot: [[32, 11.5], [32, 24.5]],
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
