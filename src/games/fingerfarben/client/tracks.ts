// client/tracks.ts — Strecken als reine Mathematik: Wo ist ein Fahrzeug, wohin schaut es? Ohne Browser, damit testbar.
// Alles liegt auf dem Boden: x nach rechts, z auf die Kinder zu, h ist die Höhe. z = 0 ist das Blatt.
import { CatmullRomCurve3, Vector3, type Object3D } from "three";

export type Surface = "road" | "race" | "dirt" | "rail";
export type Drive = {
  /** Tempo auf der Strecke, Einheiten je Sekunde */
  speed: number;
  /** Achsabstand auf dem Blatt: Daraus folgt, wie das Fahrzeug in der Kurve und am Hang steht */
  base: number;
  surface?: Surface;
  /** Hält nach jeder Runde vorn an und arbeitet so viele Sekunden */
  work?: number;
  /** Spur: 1 = rechts, -1 = links, 0 = Mitte. Schienen haben nur eine. */
  lane?: number;
  /** Größer zeigen, wenn mehrere kleine Fahrzeuge auf dem Bild sind */
  size?: number;
  /** Legt sich in die Kurve */
  lean?: number;
  /** Mal schneller, mal langsamer: Überholen beim Rennen. Zahl verschiebt den Rhythmus. */
  chase?: number;
};
/** way: gefahrener Weg in Einheiten des Blatts, für die Räder. job: Sekunden seit dem Anhalten, beim Fahren gleich work. */
export type Trip = { way: number; job: number };
export type Spot = { x: number; h: number; z: number };

const ROAD = 640, GAP = 12;
export class Track {
  readonly points: Spot[];
  readonly len: number;
  /** Wo es losgeht: vorn in der Mitte, Fahrt nach rechts */
  readonly start: number;
  readonly width: number;

  /** size: Fahrzeuge auf dieser Strecke gegenüber dem Blatt. bank: Bahndamm bis zum Boden, sonst Brücke auf Pfeilern. */
  constructor(readonly name: string, readonly size: number, readonly loop: boolean, list: [x: number, z: number, h?: number][], readonly bank = true, from: [number, number] = [0, 0]) {
    const curve = new CatmullRomCurve3(list.map(([x, z, h]) => new Vector3(x, h ?? 0, z)), loop);
    curve.arcLengthDivisions = 2000;
    this.len = curve.getLength();
    const n = Math.round(this.len / GAP);
    this.points = curve.getSpacedPoints(n).map((p) => ({ x: p.x, h: Math.max(0, p.y), z: p.z }));
    this.width = ROAD * size;
    let best = 0, near = Infinity;
    for (let i = 0; i < n; i++) {
      const p = this.points[i], d = Math.hypot(p.x - from[0], p.z - from[1]);
      if (d < near && this.points[i + 1].x > p.x) { near = d; best = i; }
    }
    this.start = best * this.len / n;
  }

  /** Punkt nach s Einheiten. Offene Strecken gehen an den Enden geradeaus weiter. */
  at(s: number): Spot {
    const n = this.points.length - 1, u = (this.loop ? ((s % this.len) + this.len) % this.len : s) / this.len * n;
    const i = Math.max(0, Math.min(n - 1, Math.floor(u))), a = this.points[i], b = this.points[i + 1], f = u - i;
    return { x: a.x + (b.x - a.x) * f, h: a.h + (b.h - a.h) * f, z: a.z + (b.z - a.z) * f };
  }

  /** Fahrzeug mit zwei Achsen auf der Strecke, side: Abstand nach rechts von der Mitte */
  pose(s: number, base: number, side = 0): Spot & { yaw: number; pitch: number; bend: number } {
    const at = this.loop ? s : ((s % this.len) + this.len) % this.len;
    const a = this.at(at - base / 2), b = this.at(at + base / 2), m = this.at(at), dx = b.x - a.x, dz = b.z - a.z, flat = Math.hypot(dx, dz);
    const turn = Math.atan2((b.x - m.x) * (m.z - a.z) - (b.z - m.z) * (m.x - a.x), (b.x - m.x) * (m.x - a.x) + (b.z - m.z) * (m.z - a.z));
    // Lange Fahrzeuge schneiden die Kurve; halb ausgeglichen bleiben vorn, hinten und Mitte auf der Fahrbahn
    return { x: (a.x + b.x) / 4 + m.x / 2 - dz / flat * side, h: (a.h + b.h) / 2, z: (a.z + b.z) / 4 + m.z / 2 + dx / flat * side, yaw: Math.atan2(-dz, dx), pitch: Math.atan2(b.h - a.h, flat), bend: turn / (base / 2) };
  }
}

const ring = (n: number, make: (a: number) => [number, number, number?]) => Array.from({ length: n }, (_, i) => make(i * 2 * Math.PI / n));
const { sin, cos, abs, PI } = Math;
/** Kehre als Halbkreis von hinten nach vorn, side: 1 = rechts herum außen, -1 = links */
const bend = (x: number, z: number, r: number, side: 1 | -1) => Array.from({ length: 9 }, (_, i): [number, number] => [x + side * r * sin(i * PI / 8), z - r * cos(i * PI / 8)]);
/** Eine je Bewegung des Zauberstabs (VARIANTS). Die erste kommt am häufigsten. */
export const TRACKS: Track[] = [
  new Track("Rundkurs", 0.5, true, ring(24, (a) => [800 * Math.sign(sin(a)) * abs(sin(a)) ** 0.8, -640 + 540 * Math.sign(cos(a)) * abs(cos(a)) ** 0.8])),
  new Track("S-Kurve", 0.52, false, [[-1700, -500], [-1100, -560], [-650, -250], [-150, -130], [350, -420], [700, -900], [1200, -1000], [1800, -850]]),
  new Track("Acht mit Brücke", 0.42, true, ring(40, (a) => {
    const off = abs(a - PI);
    return [870 * sin(a), -560 - 410 * sin(2 * a), off < 1.2 ? 168 * (1 + cos(off / 1.2 * PI)) : 0];
  }), false, [-400, -210]),
  new Track("Serpentinen", 0.43, false, [[-1900, -1650], [-1200, -1650], [-300, -1650], [300, -1650], ...bend(620, -1265, 385, 1), [200, -880], [-200, -880], ...bend(-560, -495, 385, -1), [-150, -110], [500, -110], [1000, -110], [1500, -110]]),
  new Track("Hügel", 0.52, false, Array.from({ length: 17 }, (_, i) => { const x = -1600 + i * 200, q = Math.max(-1, Math.min(1, x / 1000)); return [x, -420 - 160 * cos(x / 700), 125 * (1 + cos(q * PI))]; })),
  new Track("Weite Kurve", 0.6, false, [[-2000, -1500], [-1600, -1080], [-1050, -620], [-500, -300], [0, -170], [500, -230], [1050, -520], [1600, -960], [2050, -1450]]),
];

const ease = (v: number) => { const q = Math.max(0, Math.min(1, v)); return q * q * (3 - 2 * q); };
/** Weg auf der Strecke nach t Sekunden, und wie weit die Arbeit ist */
export function trip(track: Track, d: Drive, t: number): { dist: number; job: number } {
  if (d.work) {
    const run = track.len / d.speed, round = d.work + run, q = t % round;
    return { dist: (Math.floor(t / round) + ease((q - d.work) / run)) * track.len, job: Math.min(q, d.work) };
  }
  // Sanft anfahren, dann gleichmäßig
  const go = t < 1.4 ? t * t / 2.8 : t - 0.7;
  return { dist: d.speed * go + (d.chase === undefined ? 0 : 130 * (sin(t * 0.8 + d.chase) - sin(d.chase)) * Math.min(1, t / 3)), job: 0 };
}

/** Setzt ein Fahrzeug auf die Strecke. k: 0 = liegt auf dem Blatt, 1 = fährt. home: Platz auf dem Blatt über dem Boden. */
export function drive(o: Object3D, track: Track, d: Drive, t: number, k: number, home: { x: number; y: number }): Trip {
  const size = track.size * (d.size ?? 1), { dist, job } = trip(track, d, t);
  const p = track.pose(track.start + home.x * size + dist, d.base * size, d.surface === "rail" ? 0 : (d.lane ?? 1) * track.width / 4);
  o.rotation.order = "YZX"; // erst Hang, dann Richtung
  o.position.set(home.x + k * (p.x - home.x), home.y + k * (p.h + 4 - home.y), k * p.z);
  o.rotation.set(-k * (d.lean ?? 0) * Math.max(-0.0022, Math.min(0.0022, p.bend)) * 300, k * p.yaw, k * p.pitch);
  o.scale.setScalar(1 + k * (size - 1));
  return { way: dist / size, job };
}
