// client/figures.ts — Wer auf welchem Bild lebendig wird und wie er sich bewegt.
// Nummern sind die Stellen in areas, ink und black des Bilds (pictures.ts).
import type { Object3D } from "three";
import type { SheetId } from "../shared";

/** t: Sekunden seit dem Loslegen. k: 0 = liegt auf dem Blatt, 1 = ganz unterwegs. home: Platz auf dem Blatt, y nach oben */
export type Move = (o: Object3D, t: number, k: number, home: { x: number; y: number }) => void;
export type Part = {
  areas: number[];
  /** Dicke Formen, der Rest bleibt flach. Fehlt es, sind alle dick. */
  solid?: number[];
  ink?: number[];
  black?: number[];
  /** Aus diesem Teil ausgeschnitten, weil dort ein anderer Teil sitzt */
  cut?: number[];
  depth: number;
  /** Abstand nach vorn */
  z?: number;
  /** Drehpunkt auf dem Blatt */
  at?: [number, number];
  /** Ausschlag der Welle, die von links nach rechts durch den Körper läuft */
  wave?: number;
  move?: Move;
};
export type Actor = { at?: [number, number]; move: Move; parts: Part[] };

const { sin, cos, abs, PI } = Math;
/** Kürzester Weg zurück, damit beim Anhalten niemand zehn Umdrehungen aufholt */
const wrap = (a: number) => Math.atan2(sin(a), cos(a));
const span = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => from + i);

/** Runde in die Tiefe: nach hinten weg, dann auf die Kinder zu. look: -1 schaut nach links, 1 nach rechts */
const lap = (look: 1 | -1, x: number, z: number, speed: number, bob: number, size = 0.75): Move => (o, t, k, home) => {
  const a = t * speed;
  o.position.set(home.x + look * k * x * sin(a), home.y + k * bob * sin(a * 2), -k * z * (1 - cos(a)));
  o.rotation.y = k * look * Math.atan2(z * sin(a), x * cos(a));
  o.scale.setScalar(1 - (1 - size) * k);
};
/** Steigt nach oben aus dem Blatt und kommt unten wieder herein. r: halbe Höhe der Figur */
const rise = (speed: number, r: number): Move => (o, t, k, home) => {
  const all = 1200 + 2 * r, y = (home.y + 600 + r + t * speed) % all - 600 - r;
  o.position.set(home.x + k * 22 * sin(t * 2 + home.x), home.y + k * (y - home.y), 0);
};
const hop = (height: number, speed: number, yaw: number): Move => (o, t, k, home) => {
  const up = abs(sin(t * speed));
  o.position.set(home.x, home.y + k * height * up, 0);
  o.rotation.y = k * yaw * sin(t * speed / 2);
  o.scale.set(1 + k * 0.05 * (0.5 - up), 1 - k * 0.09 * (0.5 - up), 1);
};
const sway = (angle: number, speed: number, late = 0): Move => (o, t, k) => { o.rotation.z = k * angle * sin(t * speed - late) * Math.min(1, t); };
const twirl = (speed: number): Move => (o, t, k) => { o.rotation.y = k * wrap(t * speed); };
const roll = (speed: number): Move => (o, t, k) => { o.rotation.z = k * wrap(t * speed); };
const nod: Move = (o, t, k) => { o.rotation.z = k * 0.1 * sin(t * 2); o.rotation.y = k * 0.45 * sin(t * 1.1); };
const drift = (way: number): Move => (o, t, k, home) => { o.position.x = home.x + k * way * sin(t * 0.5); };
const pulse: Move = (o, t, k) => { o.scale.setScalar(1 + k * 0.09 * sin(t * 2.2)); };
const flap = (side: 1 | -1): Move => (o, t, k) => { o.rotation.y = k * side * (0.5 + 0.75 * sin(t * 7)) * Math.min(1, t); };
const leg = (phase: number): Move => (o, t, k) => { o.rotation.z = k * 0.35 * sin(t * 6 + phase) * Math.min(1, t); };

const sun = (area: number): Actor => ({ move: pulse, parts: [{ areas: [area], depth: 70 }] });
const cloud = (area: number, way: number): Actor => ({ move: drift(way), parts: [{ areas: [area], depth: 60 }] });
const one = (areas: number[], depth: number, move: Move, more: Partial<Part> & { pivot?: [number, number] } = {}): Actor => ({ at: more.pivot, move, parts: [{ areas, depth, ...more }] });

export const ACTORS: Partial<Record<SheetId, Actor[]>> = {
  fisch: [
    one(span(3, 11), 170, lap(-1, 330, 450, 0.9, 45), { solid: span(6, 11), ink: [0], black: [0], wave: 95 }),
    ...span(12, 16).map((i) => one([i], 30, rise(90 + i * 37 % 70, 60))),
  ],
  schmetterling: [{
    at: [800, 640],
    move: (o, t, k, home) => { o.position.set(home.x + k * 260 * sin(t * 0.8), home.y + k * (110 * sin(t * 1.6) + 18 * sin(t * 7)), -k * 250 * (1 - cos(t * 0.8))); o.rotation.set(-k * 0.45, k * 0.6 * sin(t * 0.8), -k * 0.2 * sin(t * 0.8)); o.scale.setScalar(1 - 0.25 * k); },
    parts: [
      { areas: [0, 2, 4, 6, 8, 10], depth: 14, at: [795, 600], move: flap(1) },
      { areas: [1, 3, 5, 7, 9, 11], depth: 14, at: [805, 600], move: flap(-1) },
      { areas: [12, 13, 14, 15], depth: 60, ink: [0, 1, 2], black: [0, 1, 2, 3] },
    ],
  }],
  katze: [{
    at: [800, 1090], move: hop(70, 3, 0.7),
    parts: [
      { areas: [1], depth: 40, at: [1060, 890], move: sway(0.35, 4) },
      { areas: [2, 3, 13, 14], depth: 130, ink: [2] },
      { areas: span(4, 12), solid: span(8, 12), depth: 150, z: 40, at: [800, 700], ink: [0, 1], black: [0, 1], move: nod },
    ],
  }, one([15, 16], 115, (o, t, k, home) => { const x = 560 * (1 - cos(t * 0.8)); o.position.set(home.x + k * x, home.y, k * 330 * Math.min(1, t)); o.rotation.z = k * wrap(-x / 120); })],
  dino: [sun(0), {
    move: lap(-1, 260, 420, 0.7, 14, 0.8),
    parts: [
      { areas: [2, 3, 4, 5, 6, 9, 10, 13, 14, 15, 16], solid: [9, 10, 13, 14, 15, 16], depth: 160, cut: [11, 12], ink: [0], black: [0, 1] },
      { areas: [11], depth: 50, z: 85, at: [565, 850], ink: [2], move: leg(0) }, { areas: [12], depth: 50, z: 85, at: [925, 860], ink: [3], move: leg(PI) },
      { areas: [7], depth: 50, z: -85, at: [680, 840], move: leg(PI) }, { areas: [8], depth: 50, z: -85, at: [1040, 840], move: leg(0) },
    ],
  }, one([17], 25, sway(0.15, 2), { ink: [1], pivot: [210, 1130] })],
  haus: [
    sun(0), cloud(1, 160),
    { at: [830, 1020], move: hop(60, 3.4, 0.55), parts: [{ areas: span(3, 9), depth: 130, ink: [0], black: [0] }] },
    one(span(10, 14), 90, sway(0.12, 1.7), { solid: span(11, 14), pivot: [260, 1040] }),
    one(span(16, 21), 24, sway(0.3, 3), { ink: [1], pivot: [1370, 1160] }),
  ],
  auto: [sun(0), cloud(1, -170), {
    move: lap(1, 300, 430, 0.9, 6),
    parts: [
      { areas: [8, 9, 10, 11, 12, 13, 14, 19], depth: 160, cut: [15, 16], ink: [0, 1] },
      { areas: [15, 17], depth: 150, at: [500, 890], move: roll(-7) }, { areas: [16, 18], depth: 150, at: [1130, 890], move: roll(-7) },
    ],
  }],
  rakete: [
    one([0, 1, 2, 3], 110, sway(0.3, 0.8)), one([4, 5], 80, nod, { solid: [4] }),
    ...span(6, 11).map((i) => one([i], 24, twirl(1.2 + i * 0.17))),
    {
      at: [800, 620],
      move: (o, t, k, home) => { rise(1, 720)(o, 420 * t * t / (t + 1), k, home); o.position.x = home.x; o.rotation.y = k * wrap(t * 1.4); },
      parts: [
        { areas: [12, 13], depth: 50, at: [800, 935], move: (o, t, k) => { o.scale.y = 1 + k * (0.18 * sin(t * 23) + 0.12 * sin(t * 37)); } },
        { areas: span(14, 20), solid: span(16, 20), depth: 150, ink: [0] },
      ],
    },
  ],
  boot: [
    sun(0), cloud(1, -170),
    {
      at: [795, 960],
      // Etwas nach hinten, damit der Rumpf hinter den Wellen verschwindet
      move: (o, t, k, home) => { o.position.set(home.x + k * 260 * sin(t * 0.7), home.y - k * (55 + 14 * sin(t * 2)), -170 * k); o.rotation.set(0, k * 0.5 * sin(t * 0.7), k * 0.08 * sin(t * 1.6)); },
      parts: [{ areas: span(2, 11), solid: [2, 7, 8, 9, 10, 11], depth: 110, cut: [12, 13] }],
    },
    one([12, 13], 40, (o, t, k) => { o.scale.y = 1 + k * 0.06 * sin(t * 2); }, { pivot: [800, 1200] }),
  ],
  blume: [
    {
      at: [800, 1080], move: sway(0.08, 1.6),
      parts: [
        { areas: [1, 2, 3], depth: 24, ink: [0, 1] },
        { areas: span(4, 12), solid: [12], depth: 80, z: 30, at: [800, 400], ink: [2], black: [0, 1], move: (o, t, k) => { o.rotation.z = k * 0.5 * sin(t * 1.6); o.rotation.y = k * 0.4 * sin(t * 0.9); } },
      ],
    },
    one([13, 14], 60, sway(0.18, 2.1, 1), { solid: [14], pivot: [235, 1090] }),
    one(span(15, 18), 55, lap(-1, 420, 420, 1.5, 120, 1), { ink: [3], black: [2] }),
  ],
  eis: [
    one(span(0, 8), 50, roll(0.7), { solid: [0], pivot: [300, 300] }),
    { at: [790, 1090], move: hop(80, 3.2, 1.1), parts: [{ areas: [...span(9, 21)], depth: 150, ink: [0] }] },
    { at: [1370, 1090], move: hop(120, 4.1, 0.9), parts: [{ areas: [23, 24, 25], depth: 85 }] },
  ],
  schneemann: [
    { at: [1325, 1050], move: twirl(1), parts: [{ areas: span(1, 5), depth: 90 }] },
    {
      at: [700, 1130], move: hop(70, 3, 0.8),
      parts: [
        { areas: [6, 7, 9, 10, 15, 16, 17, 18], depth: 170, ink: [0, 1] },
        { areas: [8, 11, 12, 13, 14], depth: 110, z: 40, at: [700, 480], ink: [2], black: [0, 1], move: nod },
      ],
    },
    { at: [225, 1040], move: hop(110, 4.3, 1), parts: [{ areas: [19, 20, 21], depth: 75 }] },
  ],
  formen: [
    one([0, 1, 2], 150, twirl(1)), one([3, 4], 110, twirl(-1.2)), one([5, 6], 90, roll(0.9)),
    one([7, 8], 90, twirl(1.3)), one([9, 10], 120, pulse), one(span(11, 17), 70, roll(-0.8), { pivot: [1300, 860] }),
  ],
};

/** Selbst Gemaltes auf den leeren Blättern: reihum eine andere Bewegung */
export const BLOB_MOVES: Move[] = [hop(90, 3, 0.8), twirl(1.1), sway(0.35, 2.4), hop(60, 4, 1.2), nod];
