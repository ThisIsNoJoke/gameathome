// client/figures.ts — Wer auf welchem Bild lebendig wird und wie er sich bewegt.
// Nummern sind die Stellen in areas, ink und black des Bilds (pictures.ts).
import { Vector3, type Object3D } from "three";
import type { SheetId } from "../shared";

/** t: Sekunden seit dem Loslegen. k: 0 = liegt auf dem Blatt, 1 = ganz unterwegs. home: Platz auf dem Blatt, y nach oben */
export type Move = (o: Object3D, t: number, k: number, home: { x: number; y: number }) => void;
export type Part = {
  areas: number[];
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
export type Actor = { at?: [number, number]; move: Move; parts: Part[]; /** Macht immer dasselbe, wie Sonne und Wellen */ stay?: true; /** Eigene Abwechslung statt der allgemeinen */ others?: Move[]; /** Auspuff: hier steigen Wölkchen auf */ puffs?: [number, number] };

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

const ease = (v: number) => { const q = Math.max(0, Math.min(1, v)); return q * q * (3 - 2 * q); };

// ---------- Fahrzeuge: 4 Sekunden arbeiten, dann rechts aus dem Bild fahren und links wieder herein ----------
const WORK = 4, ROUND = 9, SMALL = 0.82;
/** Halbe Breite der Fahrzeuge, so weit fahren sie über den Rand hinaus */
const OUT = 570, WAY = 1600 + 2 * OUT;
/** act: 0 bis 1, wie weit Arm, Mulde oder Leiter gerade gehoben ist */
const act = (t: number) => { const q = t % ROUND; return ease(q / 1.3) * (1 - ease((q - 2.7) / 1.3)); };
const driven = (t: number) => (Math.floor(t / ROUND) + ease((t % ROUND - WORK) / (ROUND - WORK))) * WAY;
const ride = (stunt: (o: Object3D, a: number, k: number) => void = () => { /* fährt nur */ }): Move => (o, t, k, home) => {
  const x = (home.x + 800 + OUT + driven(t)) % WAY - 800 - OUT, rolling = t % ROUND > WORK;
  o.position.set(home.x + k * (x - home.x), home.y + (rolling ? k * 4 * abs(sin(t * 13)) : 0), 0);
  o.rotation.set(0, -k * (0.42 + 0.14 * sin(t * 0.9)), 0);
  o.scale.setScalar(1 - (1 - SMALL) * k);
  stunt(o, act(t), k);
};
const wheel = (r: number): Move => (o, t, k) => { o.rotation.z = k * wrap(-driven(t) / SMALL / r); };
/** Teil, das beim Arbeiten um seinen Drehpunkt schwenkt */
const lift = (angle: number): Move => (o, t, k) => { o.rotation.z = k * angle * act(t); };
/** Zwei Räder auf einer Achse, vorn und hinten */
const tyre = (tyreArea: number, hub: number, at: [number, number], r: number, z = 112): Part => ({ areas: [tyreArea, hub], box: true, pair: true, depth: 28, z, at, move: wheel(r) });

/** Trommel des Betonmischers */
const AXLE = new Vector3(1, 0.2, 0).normalize();

/** Bagger: senken, schaufeln, heben, zur Seite schwenken, auskippen */
const DIG = 6;
function dig(t: number): { boom: number; stick: number; bucket: number; turn: number } {
  const q = t % DIG, on = (from: number, to: number) => ease((q - from) / (to - from));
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
const ANY: Move[] = [salto, dance, peek, carousel, dash];
/** variant kommt vom Server und ist für alle gleich; mehrere Figuren auf einem Bild machen Verschiedenes */
export function moveFor(a: Actor, variant: number, index: number): Move {
  if (!variant || a.stay) return a.move;
  const list = a.others ?? ANY;
  return list[(variant - 1 + index) % list.length];
}

const sun = (area: number): Actor => ({ stay: true, move: pulse, parts: [{ areas: [area], depth: 70 }] });
const cloud = (area: number, way: number): Actor => ({ stay: true, move: drift(way), parts: [{ areas: [area], depth: 60 }] });
const one = (areas: number[], depth: number, move: Move, more: Partial<Part> & { pivot?: [number, number]; stay?: true } = {}): Actor => ({ at: more.pivot, stay: more.stay, move, parts: [{ areas, depth, ...more }] });

export const ACTORS: Partial<Record<SheetId, Actor[]>> = {
  fisch: [
    one(span(3, 11), 170, lap(-1, 330, 450, 0.9, 45), { solid: span(6, 11), ink: [0], black: [0], wave: 95 }),
    ...span(12, 16).map((i) => one([i], 30, rise(90 + i * 37 % 70, 60), { stay: true })),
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
    at: [815, 1020], puffs: [225, 860],
    // Vor lauter Freude ein Hüpfer mit Kunststück
    move: ride((o, a, k) => { o.position.y += k * 120 * a; o.rotation.z = k * 0.16 * sin(a * PI * 2); o.rotation.y -= k * 0.35 * a; }),
    parts: [
      { areas: [8, 9, 10, 11, 12, 13, 14, 19], box: true, depth: 125, cut: [15, 16], ink: [0, 1] },
      tyre(15, 17, [500, 890], 130), tyre(16, 18, [1130, 890], 130),
    ],
  }],
  bagger: [sun(0), {
    at: [540, 1030], puffs: [294, 520],
    move: (o, t, k) => { o.rotation.y = -k * 0.3; o.scale.setScalar(1 - 0.12 * k); },
    parts: [
      { areas: [3, 4, 5, 6], box: true, pair: true, depth: 42, z: 88 },
      { areas: [7, 8, 9, 10, 11, 12], box: true, depth: 105, at: [540, 860], cut: [13, 16], ink: [0], move: (o, t, k) => { o.rotation.y = k * dig(t).turn; } },
      { areas: [13, 16, 17], box: true, depth: 32, on: 1, at: [812, 802], under: [14], move: (o, t, k) => { o.rotation.z = k * dig(t).boom; } },
      { areas: [14, 18], box: true, depth: 26, on: 2, at: [1043, 346], under: [17], move: (o, t, k) => { o.rotation.z = k * dig(t).stick; } },
      { areas: [15], box: true, depth: 70, on: 3, at: [1184, 756], ink: [1], under: [14, 18], move: (o, t, k) => { o.rotation.z = k * dig(t).bucket; } },
    ],
  }],
  radlader: [sun(0), cloud(1, 150), {
    at: [800, 1005], puffs: [312, 520], move: ride(),
    parts: [
      { areas: [3, 4, 5, 6, 7, 14], box: true, depth: 105, cut: [10, 11], under: [8], ink: [0] },
      { areas: [8], box: true, pair: true, depth: 14, z: 78, at: [850, 730], under: [11, 9], move: lift(0.75) },
      { areas: [9], box: true, depth: 150, on: 1, at: [1140, 870], move: lift(-0.35) },
      tyre(10, 12, [370, 870], 138), tyre(11, 13, [880, 870], 138),
    ],
  }],
  kipper: [sun(0), cloud(1, -150), {
    at: [790, 1005], puffs: [1075, 455], move: ride(),
    parts: [
      { areas: [3, 9, 10, 11], box: true, depth: 110, cut: [12, 13, 14], ink: [0] },
      { areas: [4, 5, 6, 7, 8], box: true, depth: 125, at: [330, 800], under: [12, 13], move: lift(0.62) },
      tyre(12, 15, [400, 895], 112), tyre(13, 16, [665, 895], 112), tyre(14, 17, [1225, 895], 112),
    ],
  }],
  mischer: [sun(0), cloud(1, 150), {
    at: [790, 1005], puffs: [1075, 455], move: ride(),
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
    parts: [
      { areas: [3, 4], box: true, depth: 50, ink: [0], under: [8] },
      { areas: [5, 6, 7, 8, 9], box: true, depth: 45, at: [670, 330], ink: [1], move: (o, t, k) => { o.rotation.y = k * 0.85 * sin(t * 0.7); } },
      // Last fährt am Ausleger entlang und pendelt
      { areas: [10, 11], box: true, depth: 85, on: 1, at: [1235, 325], ink: [2, 3], move: (o, t, k, at) => { o.position.x = at.x - k * 190 * (1 - cos(t * 0.9)); o.rotation.z = k * 0.12 * sin(t * 2.3) * Math.min(1, t); } },
    ],
  }],
  walze: [sun(0), cloud(1, -150), {
    at: [760, 1005], puffs: [1030, 480],
    // Hin und her, immer schön platt walzen
    move: (o, t, k, home) => { o.position.x = home.x + k * 270 * sin(t * 0.9); o.position.y = home.y + k * 3 * abs(sin(t * 15)); o.rotation.y = -k * (0.42 + 0.1 * sin(t * 0.5)); o.scale.setScalar(1 - (1 - SMALL) * k); },
    parts: [
      { areas: [3, 4, 5, 6, 7, 8, 14], box: true, depth: 100, cut: [9, 11], ink: [0, 1] },
      { areas: [9, 10], box: true, pair: true, depth: 32, z: 105, at: [430, 850], move: (o, t, k) => { o.rotation.z = -k * 270 / SMALL / 155 * sin(t * 0.9); } },
      { areas: [11, 12, 13], box: true, depth: 145, at: [1100, 835], move: (o, t, k) => { o.rotation.z = -k * 270 / SMALL / 172 * sin(t * 0.9); } },
    ],
  }],
  traktor: [sun(0), {
    at: [760, 1007], puffs: [1031, 388], move: ride((o, a, k) => { o.rotation.z = k * 0.13 * a; o.position.y += k * 25 * a; }),
    parts: [
      { areas: [3, 4, 5, 6, 7, 8, 9, 10], box: true, depth: 95, cut: [11, 12], ink: [0] },
      { areas: [11, 13, 15], box: true, pair: true, depth: 40, z: 125, at: [470, 800], move: wheel(208) }, tyre(12, 14, [1120, 885], 122, 105),
    ],
  }],
  feuerwehr: [cloud(0, 150), sun(1), {
    at: [780, 1007], move: ride(),
    parts: [
      { areas: [4, 5, 6, 7, 8, 9, 10, 11, 13], box: true, depth: 120, cut: [14, 15], ink: [1] },
      { areas: [3], box: true, depth: 60, at: [190, 460], ink: [0], move: lift(0.6) },
      // Blaulicht pulsiert
      { areas: [12], box: true, depth: 70, at: [1180, 480], move: (o, t, k) => { o.scale.y = 1 + k * 0.35 * abs(sin(t * 6)); } },
      tyre(14, 16, [370, 890], 118), tyre(15, 17, [1190, 890], 118),
    ],
  }],
  zug: [sun(0), {
    at: [810, 1000], puffs: [1080, 310], move: ride((o, a, k) => { o.position.y += k * 10 * a * abs(sin(a * 30)); }),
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
    parts: [
      { areas: [4, 5, 6, 8, 9, 10, 11, 12], solid: [5, 6, 8, 9, 10, 11, 12], depth: 125, ink: [0], under: [13, 7] },
      { areas: [13], box: true, pair: true, depth: 9, z: 70, at: [1010, 655], move: (o, t, k) => { o.rotation.x = -k * (o.userData.side as number) * 1.15; } },
      { areas: [7], box: true, pair: true, depth: 7, z: 25, at: [350, 600], move: (o, t, k) => { o.rotation.x = -k * (o.userData.side as number) * 1.1; } },
      { areas: [14, 15, 16], depth: 26, at: [1412, 620], move: (o, t, k) => { o.rotation.x = k * wrap(t * 17); } },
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
      // Muss hinter den Wellen bleiben, unten ist der Rumpf abgeschnitten
      others: [
        (o, t, k, home) => { o.position.set(home.x + k * 120 * sin(t * 1.1), home.y - k * (75 + 45 * sin(t * 2.6)), -170 * k); o.rotation.set(0, k * 0.3 * sin(t * 1.3), k * 0.3 * sin(t * 2.6 + 0.6)); },
        (o, t, k, home) => { o.position.set(home.x + k * 380 * sin(t * 0.8), home.y - k * (60 + 10 * sin(t * 3)), -170 * k); o.rotation.y = k * wrap(t * 0.9); },
        (o, t, k, home) => { const x = (home.x + 1400 + t * 420) % 2800 - 1400; o.position.set(home.x + k * (x - home.x), home.y - k * (60 + 16 * sin(t * 4)), -170 * k); o.rotation.set(0, -k * 0.3, k * 0.12 * sin(t * 4)); },
      ],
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
const BLOB_MOVES: Move[] = [hop(90, 3, 0.8), twirl(1.1), sway(0.35, 2.4), hop(60, 4, 1.2), nod];
export const blobMove = (variant: number, index: number): Move => { const all = [...BLOB_MOVES, ...ANY]; return all[(index + variant * 3) % all.length]; };
