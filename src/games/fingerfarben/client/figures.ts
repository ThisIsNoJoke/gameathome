// client/figures.ts — Wer auf welchem Bild lebendig wird und wie er sich bewegt.
// Nummern sind die Stellen in areas, ink und black des Bilds (pictures.ts).
import { Vector3, type Object3D } from "three";
import type { SheetId } from "../shared";
import { mood } from "./mood";
import type { Rect } from "./stage";
import type { Drive, Trip } from "./tracks";

/** t: Sekunden seit dem Loslegen. k: 0 = liegt auf dem Blatt, 1 = ganz unterwegs. home: Platz auf dem Blatt, y nach oben. trip: nur bei Teilen von Fahrzeugen */
export type Move = (o: Object3D, t: number, k: number, home: { x: number; y: number }, trip?: Trip) => void;
export type Part = {
  areas: number[];
  /** Nur dieses Stück eines Pfads aus mehreren: das erste oder alle weiteren */
  only?: "first" | "rest";
  /** Leuchtet selbst, wird also nicht beschienen und wirft keinen Schatten */
  glow?: true;
  /** Dicke Formen, der Rest bleibt flach. Fehlt es, sind alle dick. */
  solid?: number[];
  ink?: number[];
  black?: number[];
  /** Aus diesem Teil ausgeschnitten, weil dort ein anderer Teil sitzt. Bei box: dunkel wie ein Radkasten. */
  cut?: number[];
  /** Verdeckt von Teilen, die sich wegbewegen: dort mit der eigenen Farbe auffüllen */
  under?: number[];
  /** Verdecktes dunkel statt in der eigenen Farbe, wo Kinder gar nicht hinkommen */
  dark?: boolean;
  /** Umriss in der eigenen Farbe: gegen die schwarze Naht bei Teilen, die sich ganz drehen */
  bare?: boolean;
  /** Gerade Seitenwände statt aufgeblasen, für Maschinen */
  box?: boolean;
  /** Zweimal bauen, vorn und hinten, zum Beispiel Räder. o.userData.side ist 1 oder -1. */
  pair?: boolean;
  /** Hängt am Teil mit dieser Nummer und bewegt sich mit */
  on?: number;
  depth: number;
  /** Abstand nach vorn */
  z?: number;
  /** Drehpunkt auf dem Blatt */
  at?: [number, number];
  /** Ausschlag der Welle, die von links nach rechts durch den Körper läuft */
  wave?: number;
  move?: Move;
};
export type Actor = { at?: [number, number]; /** Von hier kommt das Licht (alive.ts) */ light?: true; move: Move; /** Fährt auf einer Strecke (tracks.ts), move zählt dann nicht. Fahrzeuge hüpfen nicht. */ drive?: Drive; parts: Part[]; /** Macht immer dasselbe, wie Sonne und Wellen */ stay?: true; /** Eigene Abwechslung statt der allgemeinen */ others?: Move[]; /** Auspuff: hier steigen Wölkchen auf */ puffs?: [number, number]; /** Steht auf dem Boden: dort liegt ein Schatten (Höhe auf dem Blatt, halbe Breite) */ ground?: [number, number] };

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
const nod: Move = (o, t, k) => { o.rotation.z = k * (mood.nod ?? 0.1 * sin(t * 2)); o.rotation.y = k * (mood.look ?? 0.45 * sin(t * 1.1)); };
const drift = (way: number): Move => (o, t, k, home) => { o.position.x = home.x + k * way * sin(t * 0.5); };
const pulse: Move = (o, t, k) => { o.scale.setScalar(1 + k * 0.09 * sin(t * 2.2)); };
const flap = (side: 1 | -1, late = 0): Move => (o, t, k) => { o.rotation.y = k * side * (mood.wings ?? 0.5 + 0.75 * sin(t * 7 - late)) * Math.min(1, t); };
const leg = (phase: number): Move => (o, t, k) => { o.rotation.z = k * 0.35 * sin(t * 6 + phase) * Math.min(1, t) * (mood.walk ?? 1); };

/** Eiskugel: bleibt im Becher, bis die Nummer sie hochwirft */
const scoop = (i: number): Move => (o, t, k) => { const p = mood.scoops?.[i]; if (p) { o.position.x += k * p[0]; o.position.y += k * p[1]; } };
const ease = (v: number) => { const q = Math.max(0, Math.min(1, v)); return q * q * (3 - 2 * q); };

// ---------- Fahrzeuge: fahren auf Strecken, wer arbeitet, hält dafür nach jeder Runde vorn an ----------
const still: Move = () => { /* das macht die Strecke */ };
const vehicle = (at: [number, number], speed: number, base: number, parts: Part[], more: Partial<Drive> & { puffs?: [number, number] } = {}): Actor => ({ at, move: still, drive: { speed, base, ...more }, parts, puffs: more.puffs });
const WORK = 4;
/** 0 bis 1, wie weit Arm, Mulde oder Leiter gerade gehoben ist */
const act = (trip?: Trip) => trip ? ease(trip.job / 1.3) * (1 - ease((trip.job - 2.7) / 1.3)) : 0;
const wheel = (r: number): Move => (o, t, k, home, trip) => { o.rotation.z = k * wrap(-(trip?.way ?? 0) / r); };
/** Teil, das beim Arbeiten um seinen Drehpunkt schwenkt */
const lift = (angle: number): Move => (o, t, k, home, trip) => { o.rotation.z = k * angle * act(trip); };
/** Blaulicht */
const flash: Move = (o, t, k) => { o.scale.y = 1 + k * 0.35 * abs(sin(t * 6)); };
/** Zwei Räder auf einer Achse, vorn und hinten */
const tyre = (tyreArea: number, hub: number, at: [number, number], r: number, z = 112): Part => ({ areas: [tyreArea, hub], box: true, pair: true, depth: 28, z, at, move: wheel(r) });

/** Trommel des Betonmischers */
const AXLE = new Vector3(1, 0.2, 0).normalize();

/** Bagger: senken, schaufeln, heben, zur Seite schwenken, auskippen */
const DIG = 6;
function dig(trip?: Trip): { boom: number; stick: number; bucket: number; turn: number } {
  const q = trip?.job ?? 0, on = (from: number, to: number) => ease((q - from) / (to - from));
  return {
    boom: -0.2 * on(0, 1) + 0.5 * on(1.8, 2.8) - 0.3 * on(5, 6), stick: 0.3 * on(0, 0.9) - 0.55 * on(0.9, 1.9) + 0.25 * on(5, 6),
    bucket: -0.5 * on(1, 2) + 1.3 * on(3.6, 4.3) - 0.8 * on(5, 6), turn: -0.75 * on(2.6, 3.6) + 0.75 * on(4.5, 5.7),
  };
}

// ---------- Abwechslung: passt auf jede Figur. Arme, Räder und Flügel machen dabei weiter. ----------
/** Überschlag um die eigene Mitte, auch wenn der Drehpunkt am Boden liegt */
const flip = (o: Object3D, angle: number, size: number) => {
  const mid = (o.userData.mid as number | undefined ?? 0) * size;
  o.rotation.z = angle; o.position.x += mid * sin(angle); o.position.y += mid * (1 - cos(angle));
};
const salto: Move = (o, t, k, home) => {
  const u = Math.max(0, Math.min(1, (t % 2.8 - 0.7) / 1.3)), way = Math.floor(t / 2.8) % 2 ? 1 : -1, size = 1 - 0.3 * k;
  o.position.set(home.x, home.y + k * 1050 * u * (1 - u), 0);
  o.rotation.y = -k * 0.35; o.scale.setScalar(size);
  flip(o, k * wrap(way * 2 * PI * ease(u)), size);
};
const dance: Move = (o, t, k, home) => {
  const beat = abs(sin(t * 4.2)), size = 1 - 0.25 * k;
  o.position.set(home.x + k * 230 * sin(t * 1.4), home.y + k * 80 * beat, 0);
  o.rotation.set(0, k * 0.75 * sin(t * 2.1), k * 0.14 * sin(t * 4.2));
  o.scale.set(size * (1 + k * 0.06 * (0.5 - beat)), size * (1 - k * 0.14 * (0.5 - beat)), size);
};
/** Kommt neugierig ganz nah heran, schaut nach links und rechts und geht wieder */
const peek: Move = (o, t, k, home) => {
  const near = ease((t % 6) / 1.8) * (1 - ease((t % 6 - 4) / 1.8)), away = Math.min(1, t);
  o.position.set(home.x * (1 - 0.5 * k * near), home.y - k * near * home.y * 0.3, k * (620 * near - 500 * away));
  o.rotation.set(k * 0.12 * near * sin(t * 3), k * 0.8 * sin(t * 1.9), k * 0.1 * sin(t * 2.7) * near);
};
const carousel: Move = (o, t, k, home) => {
  const a = t * 1.2;
  o.position.set(home.x * (1 - k * Math.min(1, t)) + k * 420 * sin(a), home.y + k * 50 * abs(sin(t * 4)), -k * 420 * (1 - cos(a)));
  o.rotation.y = k * wrap(t * 2.6); o.scale.setScalar(1 - 0.35 * k);
};
/** Saust rechts hinaus und kommt links wieder herein */
const dash: Move = (o, t, k, home) => {
  const x = (home.x + 1500 + (Math.floor(t / 3.4) + ease((t % 3.4 - 0.9) / 2.2)) * 3000) % 3000 - 1500, wind = t % 3.4 < 0.9 ? sin(t % 3.4 / 0.9 * PI) : 0;
  o.position.set(home.x + k * (x - home.x) - k * 70 * wind, home.y + k * 30 * abs(sin(t * 9)), 0);
  o.rotation.set(0, -k * 0.4, k * (0.1 * wind - 0.05)); o.scale.setScalar(1 - 0.28 * k);
};
/** Kurve in der Luft: Nase immer in Flugrichtung, in die Kurve gelegt */
const circle = (x: number, z: number, speed: number, climb: number, size = 0.5): Move => (o, t, k, home) => {
  const a = t * speed, go = Math.min(1, t / 1.5);
  o.rotation.order = "YZX";
  o.position.set(home.x * (1 - k * go) + k * x * sin(a), home.y + k * go * climb * sin(a * 2), -k * (150 + z * (1 - cos(a))));
  o.rotation.set(-k * go * 0.45, k * Math.atan2(z * sin(a), x * cos(a)), k * go * 0.25 * cos(a * 2)); o.scale.setScalar(1 - (1 - size) * k);
};
/** Geradeaus durchs Bild, rechts hinaus und links wieder herein */
const pass = (speed: number, climb: number): Move => (o, t, k, home) => {
  const way = t * t / (t + 1) * speed, all = 3000, x = (home.x + all / 2 + way) % all - all / 2;
  o.position.set(home.x + k * (x - home.x), home.y + k * climb * x / 1500, -200 * k);
  o.rotation.set(k * 0.12 * sin(t), -k * 0.3, k * Math.atan2(climb, 1500)); o.scale.setScalar(1 - 0.45 * k);
};
const FLIGHTS: Move[] = [circle(620, 480, 0.9, 60), pass(620, 0), circle(420, 700, 1.1, 130), pass(520, 260)];
const sail = (speed: number, wave: number, tilt: number): Move => (o, t, k, home) => {
  const x = (home.x + 1400 + speed * t * t / (t + 1)) % 2800 - 1400;
  o.position.set(home.x + k * (x - home.x), home.y - k * (60 + wave * sin(t * 2)), -170 * k); o.rotation.set(0, -k * 0.3, k * tilt * sin(t * 2 + 0.6));
};
const ANY: Move[] = [salto, dance, peek, carousel, dash];
/** variant kommt vom Server und ist für alle gleich; mehrere Figuren auf einem Bild machen Verschiedenes */
export function moveFor(a: Actor, variant: number, index: number): Move {
  if (!variant || a.stay) return a.move;
  const list = a.others ?? ANY;
  return list[(variant - 1 + index) % list.length];
}

/** Die Scheibe atmet und nickt freundlich, der Strahlenkranz dreht sich langsam um sie und reckt sich im Takt */
const shine: Move = (o, t, k) => { o.scale.setScalar(1 + k * 0.05 * sin(t * 2.2)); };
const nodding: Move = (o, t, k) => { o.rotation.set(k * 0.16 * sin(t * 1.1), k * 0.3 * sin(t * 0.8), 0); };
const wreath: Move = (o, t, k) => { o.rotation.z = -k * wrap(t * 0.32) ; o.scale.setScalar(1 + k * 0.07 * sin(t * 2.2 - 0.9)); };
const sun = (area: number): Actor => ({ light: true, stay: true, move: shine, parts: [{ areas: [area], only: "first", depth: 74, glow: true, move: nodding }, { areas: [area], only: "rest", depth: 20, glow: true, move: wreath }] });
const cloud = (area: number, way: number): Actor => ({ stay: true, move: drift(way), parts: [{ areas: [area], depth: 60 }] });
const one = (areas: number[], depth: number, move: Move, more: Partial<Part> & { pivot?: [number, number]; stay?: true } = {}): Actor => ({ at: more.pivot, stay: more.stay, move, parts: [{ areas, depth, ...more }] });

/** Stück des Blatts, aus dem die Wiese neben der Strecke wird: Boden ohne Linien */
export const LAWN: Rect = [20, 1040, 1560, 150];
export const LAWNS: Partial<Record<SheetId, Rect>> = { auto: [10, 800, 200, 90], zug: [20, 1056, 1560, 134], gueterzug: [20, 1056, 1560, 134], rennen: [20, 350, 1560, 50] };

export const ACTORS: Partial<Record<SheetId, Actor[]>> = {
  fisch: [
    { move: lap(-1, 330, 450, 0.9, 45), parts: [
      { areas: [4, 5, 6, 7, 8, 9, 11], solid: [6, 7, 8, 9, 11], depth: 185, ink: [0], black: [0], wave: 30 },
      { areas: [3], depth: 26, at: [1130, 600], under: [6, 8], wave: 60, move: (o, t, k) => { o.rotation.y = k * 0.65 * sin(t * 7) * Math.min(1, t); } },
      // Seitenflossen rudern, vorn und hinten eine
      { areas: [10], depth: 16, pair: true, z: 168, at: [600, 605], move: (o, t, k) => { o.rotation.y = -k * (o.userData.side as number) * (0.55 + 0.4 * sin(t * 5)) * Math.min(1, t); } },
    ] },
    ...span(12, 16).map((i) => one([i], 30, rise(90 + i * 37 % 70, 60), { stay: true })),
  ],
  schmetterling: [{
    at: [800, 640],
    move: (o, t, k, home) => { o.position.set(home.x + k * 260 * sin(t * 0.8), home.y + k * (110 * sin(t * 1.6) + 18 * sin(t * 7)), -k * 250 * (1 - cos(t * 0.8))); o.rotation.set(-k * 0.45, k * 0.6 * sin(t * 0.8), -k * 0.2 * sin(t * 0.8)); o.scale.setScalar(1 - 0.25 * k); },
    parts: [
      { areas: [2, 8, 10], depth: 18, z: -6, at: [795, 640], move: flap(1, 0.7) }, { areas: [3, 9, 11], depth: 18, z: -6, at: [805, 640], move: flap(-1, 0.7) },
      { areas: [0, 4, 6], depth: 20, z: 6, at: [795, 560], under: [2], move: flap(1) }, { areas: [1, 5, 7], depth: 20, z: 6, at: [805, 560], under: [3], move: flap(-1) },
      { areas: [12, 13, 14, 15], depth: 78, ink: [0, 1, 2], black: [0, 1, 2, 3] },
    ],
  }],
  katze: [{
    at: [800, 1090], move: hop(70, 3, 0.7), ground: [1128, 270],
    parts: [
      { areas: [1], depth: 52, at: [1060, 890], move: sway(0.35, 4) },
      { areas: [2, 3], depth: 175, under: [13, 14] }, { areas: [13], depth: 75, z: 110, at: [660, 1080] }, { areas: [14], depth: 75, z: 110, at: [940, 1080] },
      { areas: span(4, 12), solid: span(8, 12), depth: 215, z: 40, at: [800, 700], ink: [0, 1], black: [0, 1], move: nod },
    ],
  }, one([15, 16], 115, (o, t, k, home) => { const x = 560 * (1 - cos(t * 0.8)); o.position.set(home.x + k * x, home.y, k * 330 * Math.min(1, t)); o.rotation.z = k * wrap(-x / 120); })],
  dino: [sun(0), {
    at: [780, 1080], move: lap(-1, 260, 420, 0.7, 14, 0.8), ground: [1085, 400],
    parts: [
      { areas: [2, 3, 4, 5, 6, 9, 10, 13, 14, 15, 16], solid: [9, 10, 13, 14, 15, 16], depth: 185, under: [11, 12], ink: [0], black: [0, 1] },
      { areas: [11], depth: 62, z: 105, at: [565, 850], ink: [2], move: leg(0) }, { areas: [12], depth: 62, z: 105, at: [925, 860], ink: [3], move: leg(PI) },
      { areas: [7], depth: 62, z: -105, at: [680, 840], under: [11], move: leg(PI) }, { areas: [8], depth: 62, z: -105, at: [1040, 840], under: [12], move: leg(0) },
    ],
  }, one([17], 25, sway(0.15, 2), { ink: [1], pivot: [210, 1130] })],
  haus: [
    sun(0), cloud(1, 160),
    { at: [830, 1020], move: hop(60, 3.4, 0.55), parts: [{ areas: span(3, 9), depth: 130, ink: [0], black: [0] }] },
    one(span(10, 14), 90, sway(0.12, 1.7), { solid: span(11, 14), pivot: [260, 1040] }),
    one(span(16, 21), 24, sway(0.3, 3), { ink: [1], pivot: [1370, 1160] }),
  ],
  auto: [sun(0), cloud(1, -170), {
    at: [815, 1020], move: still, drive: { speed: 720, base: 630 }, puffs: [225, 860],
    parts: [
      { areas: [11, 12, 13, 14, 19], box: true, depth: 132, cut: [15, 16], ink: [0, 1] },
      { areas: [8, 9, 10], box: true, depth: 100, on: 0, at: [815, 640], under: [11] },
      tyre(15, 17, [500, 890], 130), tyre(16, 18, [1130, 890], 130),
    ],
  }],
  bagger: [sun(0), {
    at: [540, 1030], move: still, drive: { speed: 430, base: 420, work: DIG, surface: "dirt", lane: 0 }, puffs: [294, 520],
    parts: [
      { areas: [3, 4, 5, 6], box: true, pair: true, depth: 42, z: 88 },
      { areas: [7, 8, 9, 10, 11, 12], box: true, depth: 105, at: [540, 860], cut: [13, 16], ink: [0], move: (o, t, k, home, trip) => { o.rotation.y = k * wrap(dig(trip).turn + (mood.turn ?? 0)); } },
      { areas: [13, 16, 17], box: true, depth: 32, on: 1, at: [812, 802], under: [14], move: (o, t, k, home, trip) => { o.rotation.z = k * dig(trip).boom; } },
      { areas: [14, 18], box: true, depth: 26, on: 2, at: [1043, 346], under: [17], move: (o, t, k, home, trip) => { o.rotation.z = k * dig(trip).stick; } },
      { areas: [15], box: true, depth: 70, on: 3, at: [1184, 756], ink: [1], under: [14, 18], move: (o, t, k, home, trip) => { o.rotation.z = k * dig(trip).bucket; } },
    ],
  }],
  radlader: [sun(0), cloud(1, 150), {
    at: [800, 1005], move: still, drive: { speed: 520, base: 510, work: WORK, surface: "dirt", lane: 0 }, puffs: [312, 520],
    parts: [
      { areas: [3, 4, 5, 6, 7, 14], box: true, depth: 105, cut: [10, 11], under: [8], ink: [0] },
      { areas: [8], box: true, pair: true, depth: 14, z: 78, at: [850, 730], under: [11, 9], move: lift(0.75) },
      { areas: [9], box: true, depth: 150, on: 1, at: [1140, 870], move: lift(-0.35) },
      tyre(10, 12, [370, 870], 138), tyre(11, 13, [880, 870], 138),
    ],
  }],
  kipper: [sun(0), cloud(1, -150), {
    at: [790, 1005], move: still, drive: { speed: 560, base: 820, work: WORK }, puffs: [1075, 455],
    parts: [
      { areas: [3, 9, 10, 11], box: true, depth: 110, cut: [12, 13, 14], ink: [0] },
      { areas: [4, 5, 6, 7, 8], box: true, depth: 125, at: [330, 800], under: [12, 13], move: lift(0.62) },
      tyre(12, 15, [400, 895], 112), tyre(13, 16, [665, 895], 112), tyre(14, 17, [1225, 895], 112),
    ],
  }],
  mischer: [sun(0), cloud(1, 150), {
    at: [790, 1005], move: still, drive: { speed: 480, base: 840 }, puffs: [1075, 455],
    parts: [
      { areas: [3, 4, 5, 6, 10, 11, 12, 13], box: true, depth: 105, cut: [14, 15, 16], under: [7], ink: [0] },
      // Trommel dreht sich um ihre schräge Achse
      { areas: [7, 8, 9], bare: true, depth: 205, at: [605, 560], under: [10], move: (o, t, k) => { o.quaternion.setFromAxisAngle(AXLE, k * wrap(t * 2.2)); } },
      tyre(14, 17, [380, 895], 112), tyre(15, 18, [640, 895], 112), tyre(16, 19, [1225, 895], 112),
    ],
  }],
  kran: [sun(0), cloud(1, 130), {
    at: [670, 1030],
    move: (o, t, k) => { o.scale.setScalar(1 - 0.1 * k); },
    // Steht fest. Zur Abwechslung schaut man um ihn herum.
    others: [0.35, -0.5, 0.7].map((a): Move => (o, t, k) => { o.rotation.y = k * a * sin(t * 0.6); o.scale.setScalar(1 - 0.15 * k); }),
    parts: [
      { areas: [3, 4], box: true, depth: 50, ink: [0], under: [8] },
      { areas: [5, 6, 7, 8, 9], box: true, depth: 45, at: [670, 330], ink: [1], move: (o, t, k) => { o.rotation.y = k * (mood.jib ?? 0.85 * sin(t * 0.7)); } },
      // Last fährt am Ausleger entlang und pendelt
      { areas: [10, 11], box: true, depth: 85, on: 1, at: [1235, 325], ink: [2, 3], move: (o, t, k, at) => { o.position.x = at.x - k * 380 * (mood.cart ?? (1 - cos(t * 0.9)) / 2); o.position.y = at.y - k * (mood.drop ?? 0); o.rotation.z = k * (mood.cart === undefined ? 0.12 : 0.05) * sin(t * 2.3) * Math.min(1, t); } },
    ],
  }],
  walze: [sun(0), cloud(1, -150), {
    at: [760, 1005], move: still, drive: { speed: 240, base: 670, lane: 0 }, puffs: [1030, 480],
    parts: [
      { areas: [3, 4, 5, 6, 7, 8, 14], box: true, depth: 100, cut: [9, 11], ink: [0, 1] },
      { areas: [9, 10], box: true, pair: true, depth: 32, z: 105, at: [430, 850], move: wheel(155) },
      { areas: [11, 12, 13], box: true, depth: 145, at: [1100, 835], move: wheel(172) },
    ],
  }],
  traktor: [sun(0), {
    at: [760, 1007], move: still, drive: { speed: 380, base: 650, surface: "dirt", lane: 0 }, puffs: [1031, 388],
    parts: [
      { areas: [3, 4, 5, 6, 7, 8, 9, 10], box: true, depth: 95, cut: [11, 12], ink: [0] },
      { areas: [11, 13, 15], box: true, pair: true, depth: 40, z: 125, at: [470, 800], move: wheel(208) }, tyre(12, 14, [1120, 885], 122, 105),
    ],
  }],
  feuerwehr: [cloud(0, 150), sun(1), {
    at: [780, 1007], move: still, drive: { speed: 700, base: 820, work: WORK },
    parts: [
      { areas: [4, 5, 6, 7, 8, 9, 10, 11, 13], box: true, depth: 120, cut: [14, 15], ink: [1] },
      { areas: [3], box: true, depth: 60, at: [190, 460], ink: [0], move: lift(0.6) },
      { areas: [12], box: true, depth: 70, at: [1180, 480], move: flash },
      tyre(14, 16, [370, 890], 118), tyre(15, 17, [1190, 890], 118),
    ],
  }],
  zug: [sun(0), {
    at: [810, 1000], move: still, drive: { speed: 560, base: 750, surface: "rail" }, puffs: [1080, 310],
    parts: [
      { areas: [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14], box: true, depth: 110, cut: [15, 16, 19, 20], ink: [0] },
      tyre(15, 17, [400, 870], 130), tyre(16, 18, [700, 870], 130), tyre(19, 21, [960, 910], 90), tyre(20, 22, [1155, 910], 90),
    ],
  }],
  flugzeug: [sun(0), cloud(1, -220), cloud(2, 200), cloud(3, -180), {
    at: [820, 610],
    // Fliegt einen Looping, danach einen Moment geradeaus
    move: (o, t, k, home) => {
      const q = t % 7, a = 2 * PI * ease((q - 1.5) / 4);
      o.position.set(home.x + k * (300 * sin(a) + 40 * sin(t)), home.y + k * (250 * (1 - cos(a)) - 200 * Math.min(1, t) + 18 * sin(t * 3)), -k * 250);
      o.rotation.set(0, -k * 0.35, k * wrap(a)); o.scale.setScalar(1 - 0.45 * k);
    },
    others: FLIGHTS,
    parts: [
      { areas: [4, 5, 6, 8, 9, 10, 11, 12], solid: [5, 6, 8, 9, 10, 11, 12], depth: 125, ink: [0], under: [13, 7] },
      { areas: [13], box: true, pair: true, depth: 9, z: 70, at: [1010, 655], move: (o, t, k) => { o.rotation.x = -k * (o.userData.side as number) * 1.15; } },
      { areas: [7], box: true, pair: true, depth: 7, z: 25, at: [350, 600], move: (o, t, k) => { o.rotation.x = -k * (o.userData.side as number) * 1.1; } },
      { areas: [14, 15, 16], depth: 26, at: [1412, 620], move: (o, t, k) => { o.rotation.x = k * wrap(t * 17); } },
    ],
  }],
  rennwagen: [sun(0), cloud(1, -160), vehicle([740, 1005], 1050, 795, [
    { areas: [5, 8, 9, 10], box: true, depth: 82, cut: [11, 12], ink: [0], under: [6] },
    { areas: [3, 4], depth: 78, on: 0, at: [740, 690], under: [5, 10] },
    // Flügel vorn und hinten so breit wie der ganze Wagen
    { areas: [6], box: true, depth: 138, on: 0, at: [250, 640], under: [5] }, { areas: [7], box: true, depth: 142, on: 0, at: [1400, 905] },
    tyre(11, 13, [335, 865], 140, 122), tyre(12, 14, [1130, 865], 140, 122),
  ], { surface: "race", chase: 0 })],
  // Drei Wagen auf drei Spuren überholen sich gegenseitig
  rennen: [sun(0), cloud(1, 120),
    one([4, 5], 14, sway(0.1, 3), { pivot: [620, 330], stay: true }), one([6, 7], 14, sway(0.1, 3, 1), { pivot: [1070, 330], stay: true }),
    ...([[8, 430, 670, 1, -1.2], [18, 1110, 880, 1.05, 0], [28, 480, 1130, 1.1, 1.2]] as const).map(([a, x, y, s, lane], i) => vehicle([x, y], 900, 375 * s, [
      { areas: [a + 1, a + 2, a + 3, a + 4, a + 5], box: true, depth: 44, cut: [a + 6, a + 7] },
      { areas: [a], box: true, depth: 28, on: 0, at: [x + 20 * s, y - 150 * s], under: [a + 1] },
      tyre(a + 6, a + 8, [x - 190 * s, y - 66 * s], 66 * s, 58), tyre(a + 7, a + 9, [x + 185 * s, y - 66 * s], 66 * s, 58),
    ], { surface: "race", lane, chase: i * 2.1 }))],
  polizei: [sun(0), cloud(1, -160), vehicle([800, 1005], 900, 730, [
    { areas: [5, 6, 7, 8, 9, 10, 11], box: true, depth: 125, cut: [12, 13], ink: [0, 1] },
    { areas: [3, 4], box: true, depth: 95, at: [742, 440], move: flash },
    tyre(12, 14, [440, 880], 126), tyre(13, 15, [1170, 880], 126),
  ], { puffs: [165, 870] })],
  krankenwagen: [sun(0), cloud(1, 140), vehicle([790, 1005], 820, 780, [
    { areas: [4, 5, 6, 7, 8, 9, 10, 11], box: true, depth: 125, cut: [12, 13], ink: [0] },
    { areas: [3], box: true, depth: 80, at: [865, 350], move: flash },
    tyre(12, 14, [400, 885], 122), tyre(13, 15, [1180, 885], 122),
  ])],
  bus: [sun(0), cloud(1, -150), vehicle([675, 1005], 560, 510, [
    { areas: span(3, 12), box: true, depth: 130, cut: [13, 14], ink: [0] },
    tyre(13, 15, [420, 885], 122), tyre(14, 16, [930, 885], 122),
  ], { puffs: [125, 860] })],
  motorrad: [sun(0), cloud(1, -150), vehicle([795, 1005], 950, 830, [
    { areas: [3, 5], box: true, depth: 34, at: [380, 850], under: [7, 8, 9, 10, 11, 12, 16], move: wheel(155) },
    { areas: [4, 6], box: true, depth: 30, at: [1210, 850], under: [7], move: wheel(155) },
    { areas: [7], box: true, pair: true, depth: 8, z: 46, under: [13, 15, 12] },
    { areas: [8, 9, 10, 11], box: true, depth: 44, under: [16, 12] },
    { areas: [12, 13], box: true, depth: 56, under: [14, 15, 16] },
    { areas: [14], depth: 95, under: [15, 17, 18, 12] },
    { areas: [15], pair: true, depth: 26, z: 78 },
    { areas: [16], pair: true, depth: 32, z: 66 },
    { areas: [17, 18], depth: 88, move: (o, t, k) => { o.rotation.z = k * 0.06 * sin(t * 1.7); } },
  ], { lean: 1, puffs: [290, 880] })],
  monstertruck: [sun(0), cloud(1, -140), vehicle([785, 1005], 620, 730, [
    { areas: [3], box: true, depth: 70, under: [10, 11], dark: true },
    // Die Karosserie federt weich nach, die Räder bleiben am Boden
    { areas: [4, 5, 6, 7, 8, 9], box: true, depth: 120, at: [785, 640], under: [10, 11], ink: [0, 1], move: (o, t, k) => { o.rotation.z = k * 0.03 * sin(t * 3); } },
    { areas: [10, 12], box: true, pair: true, depth: 62, z: 170, at: [420, 790], move: wheel(215) }, { areas: [11, 13], box: true, pair: true, depth: 62, z: 170, at: [1150, 790], move: wheel(215) },
  ], { surface: "dirt", lane: 0, puffs: [317, 320] })],
  muellauto: [sun(0), cloud(1, 130), vehicle([760, 1005], 520, 795, [
    { areas: [3, 4, 6, 8, 9, 10, 11], box: true, depth: 115, cut: [13, 14, 15], ink: [0] },
    // Klappe hinten schwenkt auf
    { areas: [5, 7], box: true, depth: 112, at: [330, 290], move: lift(-0.95) },
    { areas: [12], box: true, depth: 40, at: [1135, 470], move: flash },
    tyre(13, 16, [420, 895], 112), tyre(14, 17, [680, 895], 112), tyre(15, 18, [1215, 895], 112),
  ], { work: WORK })],
  // Lok und zwei Wagen, jeder knickt in der Kurve für sich ein
  gueterzug: [sun(0), cloud(1, 160),
    ...([[90, 5, 8], [590, 14, 17]] as const).map(([x, load, a]) => vehicle([x + 200, 1000], 480, 220, [
      { areas: [a, a + 1], box: true, depth: 84, cut: [a + 2, a + 3] },
      load === 5 ? { areas: [5, 6, 7], depth: 78, under: [8] } : { areas: [14, 15, 16], box: true, depth: 60, under: [17] },
      tyre(a + 2, a + 4, [x + 90, 940], 60, 90), tyre(a + 3, a + 5, [x + 310, 940], 60, 90),
    ], { surface: "rail", size: 1.15 })),
    vehicle([1300, 1000], 480, 260, [
      { areas: [23, 24, 25, 26, 27, 28, 29, 30], box: true, depth: 88, cut: [31, 32, 33] },
      tyre(31, 34, [1170, 935], 65, 92), tyre(32, 35, [1300, 935], 65, 92), tyre(33, 36, [1430, 935], 65, 92),
    ], { surface: "rail", size: 1.15, puffs: [1385, 540] })],
  hubschrauber: [sun(0), cloud(1, 200), cloud(2, -220), cloud(3, 180), {
    at: [787, 600], move: circle(480, 260, 0.7, 50, 0.62), others: [pass(480, 0), circle(420, 500, 0.9, 110, 0.65), pass(420, 280)],
    parts: [
      { areas: [7, 8, 9, 10, 11, 12], solid: [9, 10, 11, 12], depth: 170, under: [13, 14, 15, 16] },
      { areas: [4], box: true, pair: true, depth: 12, z: 105 }, { areas: [5, 6], box: true, pair: true, depth: 10, z: 95, under: [4] },
      { areas: [13, 14], box: true, depth: 26, at: [787, 252], move: (o, t, k) => { o.rotation.y = k * wrap(t * 15); o.scale.y = 1 - 0.65 * k; } },
      { areas: [15, 16], box: true, depth: 8, z: 34, at: [180, 340], move: (o, t, k) => { o.rotation.z = k * wrap(t * 19); } },
    ],
  }],
  schildkroete: [sun(0), cloud(1, 150), {
    // Kriecht gemütlich im Kreis
    at: [760, 1040], move: lap(1, 300, 380, 0.45, 0, 0.75),
    parts: [
      { areas: [3, 7, 8, 9, 10, 11, 12, 13], solid: [7, 8, 9, 10, 11, 12, 13], depth: 220, under: [6, 14, 15] },
      { areas: [6, 16, 17], solid: [6], depth: 85, at: [1040, 800], ink: [0], black: [0], under: [7, 8], move: (o, t, k) => { o.rotation.z = k * 0.12 * sin(t * 1.7); o.position.x -= k * 90 * ease(sin(t * 0.7) * 3 - 2); } },
      { areas: [14], depth: 50, z: 120, at: [530, 870], ink: [1], move: leg(0) }, { areas: [15], depth: 50, z: 120, at: [810, 870], ink: [2], move: leg(PI) },
      { areas: [4], depth: 50, z: -120, at: [405, 860], under: [14, 8], move: leg(PI) }, { areas: [5], depth: 50, z: -120, at: [925, 860], under: [15, 8], move: leg(0) },
    ],
  }],
  pinguin: [sun(0), {
    // Watschelt von einem Fuß auf den anderen
    at: [770, 1100], move: (o, t, k, home) => { o.position.set(home.x + k * 260 * sin(t * 0.7), home.y, -k * 200); o.rotation.set(0, k * 0.7 * cos(t * 0.7) * Math.min(1, t), k * 0.13 * sin(t * 5) * Math.min(1, t)); o.scale.setScalar(1 - 0.12 * k); },
    parts: [
      { areas: [8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18], solid: [8, 13, 16, 17, 18], depth: 200, black: [0, 1], under: [6, 7] },
      { areas: [4], depth: 45, z: 60, under: [8], move: (o, t, k) => { o.position.y += k * 45 * Math.max(0, sin(t * 5)) * Math.min(1, t); } }, { areas: [5], depth: 45, z: 60, under: [8], move: (o, t, k) => { o.position.y += k * 45 * Math.max(0, -sin(t * 5)) * Math.min(1, t); } },
      { areas: [6], depth: 32, at: [545, 590], under: [8], move: (o, t, k) => { o.rotation.z = -k * (0.4 + 0.35 * sin(t * 5)) * Math.min(1, t); } }, { areas: [7], depth: 32, at: [995, 590], under: [8], move: (o, t, k) => { o.rotation.z = k * (0.4 + 0.35 * sin(t * 5)) * Math.min(1, t); } },
    ],
  }, one([19], 45, (o, t, k, home) => { const a = Math.max(0, t % 3 - 1) / 2; o.position.set(home.x, home.y + k * 1300 * a * (1 - a), 150 * k); o.rotation.z = k * wrap(2 * PI * ease(a)); }, { black: [2], stay: true })],
  eule: [
    { ...one([0], 110, pulse, { stay: true, glow: true }), light: true }, ...span(1, 5).map((i) => one([i], 22, twirl(0.8 + i * 0.2), { stay: true })),
    {
      at: [800, 660],
      move: (o, t, k, home) => { const a = t * 0.8, go = Math.min(1, t); o.position.set(home.x + k * 420 * sin(a), home.y + k * go * (90 + 60 * sin(a * 2) + 22 * sin(t * 7)), -k * 350 * (1 - cos(a))); o.rotation.set(0, k * 0.8 * sin(a), -k * 0.25 * cos(a) * go); o.scale.setScalar(1 - 0.25 * k); },
      parts: [
        { areas: [11, 12, 13, 14, 15, 16, 17, 18, 19], solid: [11, 17], depth: 170, ink: [0, 1], black: [0, 1] },
        { areas: [9], depth: 34, z: -10, at: [590, 560], under: [11], move: (o, t, k) => { o.rotation.z = -k * (0.8 + 0.7 * sin(t * 7)) * Math.min(1, t); } },
        { areas: [10], depth: 34, z: -10, at: [1010, 560], under: [11], move: (o, t, k) => { o.rotation.z = k * (0.8 + 0.7 * sin(t * 7)) * Math.min(1, t); } },
      ],
    },
  ],
  roboter: [sun(0), one([1], 40, twirl(1.4), { stay: true }), {
    at: [800, 1090], move: (o, t, k, home) => { o.position.set(home.x + k * 200 * sin(t * 0.8), home.y, -k * 250); o.rotation.y = k * 0.7 * sin(t * 1.3); },
    parts: [
      { areas: [13, 14, 19, 20, 21, 22, 23], box: true, depth: 120, ink: [1], under: [15] },
      // Der Kopf dreht sich ruckartig wie bei einer Maschine
      { areas: [3, 4, 15, 16, 17, 18, 24, 25], box: true, depth: 105, at: [800, 480], ink: [0], black: [0, 1], move: (o, t, k) => { const a = Math.floor(t / 1.2), f = ease((t % 1.2) / 0.35), p = [0, 0.7, 0, -0.7, 0, 2 * PI]; o.rotation.y = k * wrap(p[a % 6] % (2 * PI) + (p[(a + 1) % 6] - p[a % 6] % (2 * PI)) * f); } },
      { areas: [5, 6], box: true, depth: 50, at: [450, 600], under: [14], move: (o, t, k) => { o.rotation.x = k * 1.1 * sin(t * 4) * Math.min(1, t); } }, { areas: [7, 8], box: true, depth: 50, at: [1150, 600], under: [14], move: (o, t, k) => { o.rotation.x = -k * 1.1 * sin(t * 4) * Math.min(1, t); } },
      { areas: [9, 11], box: true, depth: 60, at: [665, 880], under: [14], move: (o, t, k) => { o.rotation.x = -k * 0.4 * sin(t * 4) * Math.min(1, t); } }, { areas: [10, 12], box: true, depth: 60, at: [935, 880], under: [14], move: (o, t, k) => { o.rotation.x = k * 0.4 * sin(t * 4) * Math.min(1, t); } },
    ],
  }],
  marienkaefer: [one([1, 2, 3, 4, 5, 6, 7, 8], 40, roll(0.6), { pivot: [270, 260] }), {
    at: [800, 660],
    move: (o, t, k, home) => { o.position.set(home.x + k * 330 * sin(t * 0.8), home.y + k * (150 * sin(t * 1.3) + 12 * sin(t * 19)), -k * 420 * Math.min(1, t)); o.rotation.set(-k * 0.6, k * 0.35 * sin(t * 0.8), -k * 0.45 * sin(t * 0.8 + 0.4)); },
    parts: [
      { areas: [9, 10, 19, 20], depth: 90, z: -20, ink: [0, 1, 2, 3, 4], black: [0, 1, 2, 3], under: [11, 12], dark: true },
      { areas: [11, 13, 14, 15], depth: 85, z: 30, at: [800, 350], move: (o, t, k) => { const on = Math.min(1, t) * k; o.rotation.z = -on * (0.55 + 0.12 * sin(t * 24)); o.rotation.y = -on * 0.35; } },
      { areas: [12, 16, 17, 18], depth: 85, z: 30, at: [800, 350], move: (o, t, k) => { const on = Math.min(1, t) * k; o.rotation.z = on * (0.55 + 0.12 * sin(t * 24)); o.rotation.y = on * 0.35; } },
    ],
  }],
  krake: [
    {
      at: [800, 560],
      move: (o, t, k, home) => { o.position.set(home.x + k * 160 * sin(t * 0.7), home.y + k * (50 + 80 * sin(t * 1.8)), -k * 250); o.rotation.y = k * 0.6 * sin(t * 0.9); },
      parts: [
        { areas: [7, 8, 9, 10, 11, 12, 13, 14], depth: 190, ink: [0], black: [0, 1], move: (o, t, k) => { const q = k * 0.07 * sin(t * 3.6); o.scale.x = 1 + q; o.scale.y = 1 - q; } },
        ...([[1, 600, 640, 1], [2, 660, 665, 1], [3, 750, 670, 1], [4, 1000, 640, -1], [5, 940, 665, -1], [6, 850, 670, -1]] as const).map(([area, x, y, side], i): Part => (
          { areas: [area], depth: 48, z: -20, at: [x, y], under: [7], move: (o, t, k) => { o.rotation.z = k * side * 0.28 * sin(t * 3.6 - i % 3 * 0.7) * Math.min(1, t); o.rotation.y = k * 0.3 * sin(t * 2 + i); } })),
      ],
    },
    ...span(15, 19).map((i) => one([i], 30, rise(90 + i * 37 % 70, 60), { stay: true })),
  ],
  rakete: [
    one([0, 1, 2, 3], 110, sway(0.3, 0.8)), one([4, 5], 80, nod, { solid: [4] }),
    ...span(6, 11).map((i) => one([i], 24, twirl(1.2 + i * 0.17))),
    {
      at: [800, 620],
      move: (o, t, k, home) => { rise(1, 720)(o, 420 * t * t / (t + 1), k, home); o.position.x = home.x; o.rotation.y = k * wrap(t * 1.4); },
      others: [
        // Runde durchs All, Spitze voran
        (o, t, k, home) => { const a = t * 1.1 * Math.min(1, t / 2); o.position.set(home.x + k * 520 * (cos(a) - 1) * 0.9 + k * 450, home.y * (1 - k) + k * 330 * sin(a), -k * 900); o.rotation.z = k * wrap(a); o.rotation.y = 0; o.scale.setScalar(1 - 0.35 * k); },
        // Schräg nach oben hinaus, unten wieder herein
        (o, t, k, home) => { const all = 3400, d = (all / 2 + 700 * t * t / (t + 1.5)) % all - all / 2; o.position.set(home.x + k * d * 0.6, home.y + k * d * 0.8, -k * 300); o.rotation.z = -k * 0.6435; o.scale.setScalar(1 - 0.3 * k); },
      ],
      parts: [
        { areas: [12, 13], depth: 110, at: [800, 935], move: (o, t, k) => { o.scale.y = 1 + k * ((mood.fire ?? 0) + 0.18 * sin(t * 23) + 0.12 * sin(t * 37)); } },
        { areas: [14, 15], depth: 26, z: -4 },
        { areas: [14], depth: 26, pair: true, at: [800, 800], move: (o, t, k) => { o.rotation.y = k * (o.userData.side as number) * PI / 2; } },
        { areas: span(16, 20), depth: 185, ink: [0] },
      ],
    },
  ],
  boot: [
    sun(0), cloud(1, -170),
    {
      at: [795, 960],
      // Fährt immer vorwärts. Etwas nach hinten, denn unten ist der Rumpf abgeschnitten und muss hinter den Wellen bleiben.
      move: sail(300, 14, 0.07), others: [sail(420, 26, 0.16), sail(220, 40, 0.24), sail(560, 12, 0.05)],
      parts: [{ areas: span(2, 11), solid: [2, 7, 8, 9, 10, 11], depth: 110, cut: [12, 13] }],
    },
    one([12, 13], 40, (o, t, k) => { o.scale.y = 1 + k * 0.06 * sin(t * 2); }, { pivot: [800, 1200], stay: true }),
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
    { light: true, stay: true, at: [300, 300], move: shine, parts: [{ areas: [0], depth: 80, glow: true, move: nodding }, { areas: span(1, 8), under: [10, 12, 15, 16], depth: 22, glow: true, move: wreath }] },
    { at: [790, 1090], move: hop(80, 3.2, 1.1), ground: [1096, 260], parts: [
      { areas: [9], depth: 26, z: -70, at: [950, 480], under: [11] },
      { areas: [10], depth: 170, at: [610, 440], under: [12, 13, 15, 16], move: scoop(0) }, { areas: [11], depth: 170, at: [970, 440], under: [12, 13, 15, 16], move: scoop(1) },
      { areas: [12, 13], depth: 185, z: 26, at: [790, 300], under: [14, 15, 16], move: scoop(2) }, { areas: [14], depth: 58, z: 26, at: [790, 85], ink: [0], move: scoop(3) },
      { areas: [15, 19, 20, 21], depth: 290 }, { areas: [16], depth: 300, z: 0 }, { areas: [17], depth: 40 }, { areas: [18], depth: 200 },
    ] },
    { at: [1370, 1090], move: hop(120, 4.1, 0.9), ground: [1096, 130], parts: [{ areas: [23, 24, 25], depth: 128 }] },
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
const BLOB_MOVES: Move[] = [hop(90, 3, 0.8), twirl(1.1), sway(0.35, 2.4), hop(60, 4, 1.2), nod];
export const blobMove = (variant: number, index: number): Move => { const all = [...BLOB_MOVES, ...ANY]; return all[(index + variant * 3) % all.length]; };
