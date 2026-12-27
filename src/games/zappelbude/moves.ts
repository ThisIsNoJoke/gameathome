// src/games/zappelbude/moves.ts — Tanzschritte: Wertung (hits, axis) und Körperhaltungen für die Figur auf der Bühne.
// Alle Schritte dauern einen Takt (4 Schläge). Die Figur ist ein Spiegel: Ihr rechter Handschuh ist dort, wo das Handy ist.

/** v = auf und ab, h = seitlich, any = egal, still = nicht bewegen */
export type Axis = "v" | "h" | "any" | "still";
export type Point = readonly [x: number, y: number];
/** Einheit: Körpergröße ist etwa 1,8. y zeigt nach unten. Hände ab Schultermitte, Füße ab Bodenmitte. */
export type Pose = { x: number; y: number; lean: number; head: number; spin: number; rh: Point; lh: Point; rf: Point; lf: Point };
type Key = readonly [beat: number, pose: Partial<Pose>];
export type Move = { id: string; name: string; hint: string; axis: Axis; hits: readonly number[]; level: 0 | 1 | 2 | 9; keys: readonly Key[] };

export const BASE: Pose = { x: 0, y: 0, lean: 0, head: 0, spin: 0, rh: [0.3, 0.5], lh: [-0.3, 0.5], rf: [0.17, 0], lf: [-0.17, 0] };

const circle = (cx: number, cy: number, rx: number, ry: number, a: number): Point => [cx + Math.cos(a * 2 * Math.PI) * rx, cy + Math.sin(a * 2 * Math.PI) * ry];

export const MOVES: readonly Move[] = [
  { id: "wippen", name: "Mitwippen", hint: "locker werden", axis: "any", hits: [], level: 9, keys: [
    [0, { y: 0.06, rh: [0.34, 0.36], lh: [-0.34, 0.36], x: 0.05, head: 0.1 }], [0.5, { y: 0, rh: [0.3, 0.42], lh: [-0.3, 0.42] }],
    [1, { y: 0.06, rh: [0.34, 0.36], lh: [-0.34, 0.36], x: -0.05, head: -0.1 }], [1.5, { rh: [0.3, 0.42], lh: [-0.3, 0.42] }],
    [2, { y: 0.06, rh: [0.34, 0.36], lh: [-0.34, 0.36], x: 0.05, head: 0.1 }], [2.5, { rh: [0.3, 0.42], lh: [-0.3, 0.42] }],
    [3, { y: 0.06, rh: [0.34, 0.36], lh: [-0.34, 0.36], x: -0.05, head: -0.1 }], [3.5, { rh: [0.3, 0.42], lh: [-0.3, 0.42] }]] },
  { id: "hoch", name: "Arme hoch", hint: "beide Hände in die Luft", axis: "v", hits: [0, 2], level: 0, keys: [
    [0, { rh: [0.32, -0.56], lh: [-0.32, -0.56], y: -0.02, rf: [0.22, 0], lf: [-0.22, 0] }], [1, { rh: [0.36, 0.1], lh: [-0.36, 0.1], y: 0.09, rf: [0.22, 0], lf: [-0.22, 0] }],
    [2, { rh: [0.32, -0.56], lh: [-0.32, -0.56], y: -0.02, rf: [0.22, 0], lf: [-0.22, 0] }], [3, { rh: [0.36, 0.1], lh: [-0.36, 0.1], y: 0.09, rf: [0.22, 0], lf: [-0.22, 0] }]] },
  { id: "wischen", name: "Scheibenwischer", hint: "Arme weit zur Seite", axis: "h", hits: [0, 1, 2, 3], level: 0, keys: [
    [0, { rh: [0.6, -0.3], lh: [0.12, -0.32], x: 0.1, lean: 0.1, lf: [-0.26, 0], head: 0.12 }], [1, { rh: [-0.12, -0.32], lh: [-0.6, -0.3], x: -0.1, lean: -0.1, rf: [0.26, 0], head: -0.12 }],
    [2, { rh: [0.6, -0.3], lh: [0.12, -0.32], x: 0.1, lean: 0.1, lf: [-0.26, 0], head: 0.12 }], [3, { rh: [-0.12, -0.32], lh: [-0.6, -0.3], x: -0.1, lean: -0.1, rf: [0.26, 0], head: -0.12 }]] },
  { id: "boxen", name: "Boxen", hint: "die Handyhand schlägt auf 1 und 3", axis: "h", hits: [0, 2], level: 0, keys: [
    [0, { rh: [0.68, 0.02], lh: [-0.16, 0.12], x: 0.08, lean: 0.14, rf: [0.3, 0], lf: [-0.24, 0], y: 0.05 }], [1, { rh: [0.16, 0.12], lh: [-0.68, 0.02], x: -0.08, lean: -0.14, rf: [0.24, 0], lf: [-0.3, 0], y: 0.05 }],
    [2, { rh: [0.68, 0.02], lh: [-0.16, 0.12], x: 0.08, lean: 0.14, rf: [0.3, 0], lf: [-0.24, 0], y: 0.05 }], [3, { rh: [0.16, 0.12], lh: [-0.68, 0.02], x: -0.08, lean: -0.14, rf: [0.24, 0], lf: [-0.3, 0], y: 0.05 }]] },
  { id: "tief", name: "Tief runter", hint: "in die Knie, Hände mit", axis: "v", hits: [0, 2], level: 0, keys: [
    [0, { y: 0.4, rh: [0.4, 0.3], lh: [-0.4, 0.3], rf: [0.32, 0], lf: [-0.32, 0] }], [1, { y: 0, rh: [0.3, -0.3], lh: [-0.3, -0.3], rf: [0.32, 0], lf: [-0.32, 0] }],
    [2, { y: 0.4, rh: [0.4, 0.3], lh: [-0.4, 0.3], rf: [0.32, 0], lf: [-0.32, 0] }], [3, { y: 0, rh: [0.3, -0.3], lh: [-0.3, -0.3], rf: [0.32, 0], lf: [-0.32, 0] }]] },
  { id: "hampel", name: "Hampelmann", hint: "auf jeden Schlag", axis: "v", hits: [0, 1, 2, 3], level: 1, keys: [
    [0, { y: -0.04, rh: [0.36, -0.52], lh: [-0.36, -0.52], rf: [0.42, 0], lf: [-0.42, 0] }], [1, { y: 0.05, rh: [0.34, 0.42], lh: [-0.34, 0.42], rf: [0.08, 0], lf: [-0.08, 0] }],
    [2, { y: -0.04, rh: [0.36, -0.52], lh: [-0.36, -0.52], rf: [0.42, 0], lf: [-0.42, 0] }], [3, { y: 0.05, rh: [0.34, 0.42], lh: [-0.34, 0.42], rf: [0.08, 0], lf: [-0.08, 0] }]] },
  { id: "disco", name: "Sternengucker", hint: "Finger schräg hoch, dann zur Hüfte", axis: "v", hits: [0, 1, 2, 3], level: 0, keys: [
    [0, { rh: [0.5, -0.46], lh: [-0.26, 0.36], lean: 0.08, x: 0.06, rf: [0.3, 0], head: 0.15 }], [1, { rh: [-0.22, 0.42], lh: [-0.26, 0.36], lean: -0.1, x: -0.05, y: 0.06, rf: [0.3, 0], head: -0.1 }],
    [2, { rh: [0.5, -0.46], lh: [-0.26, 0.36], lean: 0.08, x: 0.06, rf: [0.3, 0], head: 0.15 }], [3, { rh: [-0.22, 0.42], lh: [-0.26, 0.36], lean: -0.1, x: -0.05, y: 0.06, rf: [0.3, 0], head: -0.1 }]] },
  { id: "lasso", name: "Lasso", hint: "Kreise über dem Kopf", axis: "h", hits: [0, 1, 2, 3], level: 1, keys:
    Array.from({ length: 16 }, (_, i): Key => [i / 4, { rh: circle(0.14, -0.52, 0.26, 0.09, i / 4), lh: [-0.28, 0.32], x: 0.06 * Math.cos((i / 8) * 2 * Math.PI), y: i % 4 ? 0.02 : 0.07, rf: [0.24, 0], lf: [-0.24, 0] }]) },
  { id: "huhn", name: "Hühnerhof", hint: "mit den Flügeln schlagen", axis: "v", hits: [0, 1, 2, 3], level: 1, keys: Array.from({ length: 8 }, (_, i): Key => i % 2
    ? [i / 2, { rh: [0.26, 0.26], lh: [-0.26, 0.26], y: 0.1, head: 0 }]
    : [i / 2, { rh: [0.48, -0.08], lh: [-0.48, -0.08], y: 0.02, head: i % 4 ? 0.16 : -0.16, rf: [0.22, i % 4 ? 0 : -0.14], lf: [-0.22, i % 4 ? -0.14 : 0] }]) },
  { id: "twist", name: "Twist", hint: "Hüfte und Hände gegeneinander", axis: "h", hits: [0, 1, 2, 3], level: 1, keys: [0, 1, 2, 3].map((i): Key => [i, i % 2
    ? { x: 0.12, y: 0.14, lean: -0.16, rh: [-0.06, 0.26], lh: [-0.52, 0.2], rf: [0.2, 0], lf: [-0.16, 0] }
    : { x: -0.12, y: 0.14, lean: 0.16, rh: [0.52, 0.2], lh: [0.06, 0.26], rf: [0.16, 0], lf: [-0.2, 0] }]) },
  { id: "drehung", name: "Drehung", hint: "einmal ganz herum", axis: "h", hits: [0, 2], level: 2, keys: [
    [0, { rh: [0.56, -0.06], lh: [-0.56, -0.06], spin: 0 }], [1, { rh: [0.4, 0.05], lh: [-0.4, 0.05], spin: 0.33, y: 0.03 }], [2, { rh: [0.4, 0.05], lh: [-0.4, 0.05], spin: 0.67 }], [3, { rh: [0.5, -0.3], lh: [-0.5, -0.3], spin: 1, y: 0.05 }]] },
  { id: "gitarre", name: "Luftgitarre", hint: "auf jeden Schlag schrammeln", axis: "v", hits: [0, 1, 2, 3], level: 1, keys: Array.from({ length: 8 }, (_, i): Key => i % 2
    ? [i / 2, { rh: [0.16, 0.2], lh: [-0.62, -0.04], lean: -0.1, y: 0.08, rf: [0.32, 0], lf: [-0.3, 0], head: -0.05 }]
    : [i / 2, { rh: [0.12, 0.48], lh: [-0.6, -0.02], lean: -0.04, y: 0.13, rf: [0.32, 0], lf: [-0.3, 0], head: 0.2 }]) },
  { id: "welle", name: "Achterbahn", hint: "Arme rüber, tief und wieder hoch", axis: "any", hits: [0, 1, 2, 3], level: 2, keys: [
    [0, { rh: [0.58, -0.36], lh: [0.2, -0.46], x: 0.14, lean: 0.12, rf: [0.34, 0], lf: [-0.28, 0] }], [1, { rh: [0.24, 0.42], lh: [-0.2, 0.42], y: 0.28, rf: [0.34, 0], lf: [-0.28, 0] }],
    [2, { rh: [-0.2, -0.46], lh: [-0.58, -0.36], x: -0.14, lean: -0.12, rf: [0.34, 0], lf: [-0.28, 0] }], [3, { rh: [0.24, 0.42], lh: [-0.2, 0.42], y: 0.28, rf: [0.34, 0], lf: [-0.28, 0] }]] },
  { id: "kick", name: "Can-Can", hint: "Bein hoch, Hand mit", axis: "v", hits: [0, 2], level: 2, keys: [
    [0, { rf: [0.44, -0.62], rh: [0.52, -0.2], lh: [-0.5, -0.1], lean: -0.12, x: -0.05 }], [1, { y: 0.08, rh: [0.3, 0.34], lh: [-0.3, 0.34] }],
    [2, { lf: [-0.44, -0.62], rh: [0.5, -0.3], lh: [-0.52, -0.2], lean: 0.12, x: 0.05 }], [3, { y: 0.08, rh: [0.3, 0.34], lh: [-0.3, 0.34] }]] },
  { id: "statue", name: "Standbild", hint: "nicht bewegen!", axis: "still", hits: [], level: 1, keys: [
    [0, { rh: [0.46, -0.44], lh: [-0.3, 0.3], lean: 0.1, x: 0.08, y: 0.05, rf: [0.38, 0], lf: [-0.22, 0], head: 0.2 }], [2.6, { rh: [0.46, -0.44], lh: [-0.3, 0.3], lean: 0.1, x: 0.08, y: 0.05, rf: [0.38, 0], lf: [-0.22, 0], head: 0.2 }]] },
];
export const MOVE: ReadonlyMap<string, Move> = new Map(MOVES.map((m) => [m.id, m]));

const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const mix2 = (a: Point, b: Point, t: number): Point => [mix(a[0], b[0], t), mix(a[1], b[1], t)];

/** Haltung an einer Stelle des Tanzes. Jede Haltung wird genau auf ihrem Schlag erreicht, davor ist die Bewegung. */
export function poseAt(bars: readonly { m: string }[], beat: number): Pose {
  const b = Math.max(0, beat), i = Math.min(bars.length - 1, Math.floor(b / 4)), move = MOVE.get(bars[i].m)!, inBar = Math.min(3.999, b - i * 4);
  let k = 0;
  while (k + 1 < move.keys.length && move.keys[k + 1][0] <= inBar) k++;
  const next = move.keys[k + 1] ?? [4, MOVE.get(bars[i + 1]?.m ?? move.id)!.keys[0][1]] as Key;
  const from = { ...BASE, ...move.keys[k][1] }, to = { ...BASE, ...next[1] }, start = move.keys[k][0], span = next[0] - start;
  let t = (inBar - start) / span;
  if (span >= 0.5) { t = Math.max(0, (t - 0.3) / 0.7); t = t * t * (3 - 2 * t); }
  const s0 = from.spin >= 1 ? 0 : from.spin;
  return {
    x: mix(from.x, to.x, t), y: mix(from.y, to.y, t), lean: mix(from.lean, to.lean, t), head: mix(from.head, to.head, t), spin: mix(s0, to.spin, t),
    rh: mix2(from.rh, to.rh, t), lh: mix2(from.lh, to.lh, t), rf: mix2(from.rf, to.rf, t), lf: mix2(from.lf, to.lf, t),
  };
}
/** Typische Haltung fürs Vorschaubild */
export const iconPose = (id: string): Pose => ({ ...BASE, ...MOVE.get(id)!.keys[id === "drehung" ? 3 : 0][1], spin: 0 });
