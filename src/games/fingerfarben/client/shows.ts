// client/shows.ts — Eigene Nummern für den Zauberstab: je Bild mehrere kleine Geschichten mit Wasser, Ballons, Funken …
// Welche davon noch laufen, steht in acts.ts, die neuen Geschichten in tales/.
import { BoxGeometry, BufferGeometry, Color, ConeGeometry, CylinderGeometry, DoubleSide, ExtrudeGeometry, Group, InstancedMesh, Mesh, MeshBasicMaterial, MeshPhongMaterial, Object3D, OctahedronGeometry, Shape, SphereGeometry, TorusGeometry, type Material } from "three";
import type { SheetId } from "../shared";
import type { Move } from "./figures";
import { mood } from "./mood";
import type { Trip } from "./tracks";

export type Cast = { /** Figuren in der Reihenfolge von ACTORS */ figures: Group[]; homes: { x: number; y: number }[]; /** Hier hinein bauen: liegt bei Fahrzeugen auf dem Boden (y = 0), sonst Blattmitte */ place: Group; /** Nummer der Sonne, -1 ohne */ sun?: number };
type Props = (t: number, k: number) => void;
/** Fahrzeug ohne Strecke: bewegt sich selbst und meldet Weg und Arbeit für Räder und Arme */
type Own = (o: Object3D, t: number, k: number, home: { x: number; y: number }) => Trip;
export type Show = {
  name: string;
  /** Geschichte mit Anfang und Ende: so viele Sekunden, danach geht es von selbst zurück aufs Blatt */
  long?: number;
  /** Bewegung je Figur, fehlt sie, gilt die übliche */
  moves?: Record<number, Move>;
  /** Geschichten: eigener Auftritt je Figur, sonst gilt die übliche Bewegung */
  act?: (i: number) => Move | undefined;
  /** Fahrzeuge: diese Strecke. Mit own steht nur die Wiese da. */
  track?: number; own?: Own;
  props?: (c: Cast) => Props;
};

const { sin, cos, abs, min, max, floor, atan2, PI } = Math;
const TAU = 2 * PI;
const sat = (v: number) => max(0, min(1, v));
const ease = (v: number) => { const q = sat(v); return q * q * (3 - 2 * q); };
const lerp = (a: number, b: number, f: number) => a + (b - a) * f;
const wrap = (a: number) => atan2(sin(a), cos(a));
/** 0 bis 1 zwischen zwei Zeitpunkten */
const on = (t: number, from: number, to: number) => ease((t - from) / (to - from));
/** Hoch und wieder herunter */
const arc = (v: number) => { const q = sat(v); return 4 * q * (1 - q); };
/** Fester Zufall, damit alle Tablets dasselbe zeigen */
const rnd = (i: number, salt = 0) => { const v = sin(i * 127.1 + salt * 311.7 + 1.7) * 43758.5453; return v - floor(v); };
const put = (o: Object3D, home: { x: number; y: number }, k: number, x: number, y: number, z = 0) => o.position.set(lerp(home.x, x, k), lerp(home.y, y, k), z * k);
const size = (o: Object3D, k: number, s: number) => o.scale.setScalar(lerp(1, s, k));

// ---------- Requisiten ----------
const shine = (color: number, more: { opacity?: number; glow?: number } = {}) => new MeshPhongMaterial({ color, specular: 0x444444, shininess: 60, side: DoubleSide, transparent: more.opacity !== undefined, opacity: more.opacity ?? 1, depthWrite: more.opacity === undefined, emissive: more.glow ?? 0 });
const add = (to: Object3D, geo: BufferGeometry, mat: Material, x = 0, y = 0, z = 0): Mesh => { const m = new Mesh(geo, mat); m.position.set(x, y, z); m.frustumCulled = false; to.add(m); return m; };
const outline = (r: (a: number) => number, n: number): Shape => { const s = new Shape(); for (let i = 0; i < n; i++) { const a = PI / 2 + i * TAU / n; s[i ? "lineTo" : "moveTo"](cos(a) * r(i), sin(a) * r(i)); } return s; };
const FLAT = { depth: 0.35, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.1, bevelSegments: 2, curveSegments: 10 };
export const starGeo = () => new ExtrudeGeometry(outline((i) => i % 2 ? 0.5 : 1, 10), FLAT).translate(0, 0, -0.17);
export function heartGeo(): BufferGeometry {
  const s = new Shape();
  s.moveTo(0, -1); s.bezierCurveTo(-1.7, 0.1, -1, 1.2, 0, 0.4); s.bezierCurveTo(1, 1.2, 1.7, 0.1, 0, -1);
  return new ExtrudeGeometry(s, FLAT).translate(0, 0, -0.17);
}
export const PARTY = [0xe5322d, 0xff8a1f, 0xffd21f, 0x23964a, 0x2f7de0, 0x5b3fc4, 0xf56bb0];

/** Viele gleiche Teilchen in einem Rutsch gezeichnet. set() mit Größe 0 versteckt eins. */
export class Swarm {
  private readonly mesh: InstancedMesh;
  private readonly at = new Object3D();
  constructor(to: Object3D, geo: BufferGeometry, mat: Material, readonly n: number, colors?: number[]) {
    this.mesh = new InstancedMesh(geo, mat, n);
    this.mesh.frustumCulled = false;
    for (let i = 0; i < n; i++) { this.set(i, 0, 0, 0, 0); if (colors) this.mesh.setColorAt(i, new Color(colors[i % colors.length])); }
    to.add(this.mesh);
  }
  set(i: number, x: number, y: number, z: number, s: number, rx = 0, ry = 0, rz = 0, sy = s): void {
    this.at.position.set(x, y, z); this.at.rotation.set(rx, ry, rz); this.at.scale.set(max(s, 1e-4), max(sy, 1e-4), max(s, 1e-4)); this.at.updateMatrix();
    this.mesh.setMatrixAt(i, this.at.matrix); this.mesh.instanceMatrix.needsUpdate = true;
  }
}
const ball = (seg = 14) => new SphereGeometry(1, seg, max(8, seg - 4));
const bubbles = (to: Object3D, n: number) => new Swarm(to, ball(18), new MeshPhongMaterial({ color: 0xbfe8ff, specular: 0xffffff, shininess: 120, transparent: true, opacity: 0.45, depthWrite: false }), n);
const smoke = (to: Object3D, n: number, color = 0xeef1f4) => new Swarm(to, ball(10), new MeshPhongMaterial({ color, specular: 0, transparent: true, opacity: 0.85 }), n);
const confetti = (to: Object3D, n: number) => new Swarm(to, new BoxGeometry(1, 0.55, 0.08), new MeshPhongMaterial({ specular: 0x222222 }), n, PARTY);
const sparks = (to: Object3D, n: number, colors = [0xffd21f, 0xfff1a0, 0xffb300]) => new Swarm(to, starGeo(), new MeshPhongMaterial({ emissive: 0x554411, shininess: 80 }), n, colors);
/** Konfetti regnet herab, height: von wo */
const rain = (s: Swarm, t: number, k: number, r: number, height: number, floorY: number, big = 1) => {
  for (let i = 0; i < s.n; i++) {
    const wait = rnd(i, 4) * 3, q = t - wait, fall = 260 + 160 * rnd(i), all = height - floorY, y = height - (max(0, q) * fall) % all;
    s.set(i, (rnd(i, 1) - 0.5) * r * 2 + 40 * sin(q * 2 + i), y, (rnd(i, 2) - 0.4) * 500, q > 0 ? k * 20 * big : 0, q * 3 + i, q * 2, i);
  }
};
/** Stoß nach außen, q: Sekunden seit dem Knall */
const burst = (s: Swarm, q: number, k: number, x: number, y: number, z: number, power: number, big: number, from = 0, n = s.n) => {
  for (let i = from; i < from + n; i++) {
    const a = rnd(i) * TAU, up = rnd(i, 1), v = power * (0.45 + 0.55 * rnd(i, 2)), live = q > 0 && q < 1.5 ? 1 - q / 1.5 : 0;
    s.set(i, x + cos(a) * v * q, y + (0.3 + up) * v * q - 420 * q * q, z + sin(a) * v * q * 0.7, k * big * live, q * 4 + i, q * 5, i);
  }
};

/** Dieselbe Figur noch einmal, macht alle Bewegungen des Originals mit und teilt sich dessen Form und Haut */
export function twins(c: Cast, index: number, n: number): { group: Group; pose(): void }[] {
  const from = c.figures[index], light = new Map<BufferGeometry, BufferGeometry>();
  const lighter = (geo: BufferGeometry): BufferGeometry => {
    const rough = geo.userData.rough as number[] | undefined;
    if (!rough) return geo;
    let q = light.get(geo);
    if (!q) { q = new BufferGeometry(); for (const [k, a] of Object.entries(geo.attributes)) q.setAttribute(k, a); q.setIndex(rough); light.set(geo, q); }
    return q;
  };
  return Array.from({ length: n }, () => {
    const group = from.clone(true), pairs: [Object3D, Object3D][] = [], outer = new Group();
    const walk = (a: Object3D, b: Object3D) => a.children.forEach((q, i) => { pairs.push([q, b.children[i]]); walk(q, b.children[i]); });
    walk(from, group);
    group.traverse((o) => { o.frustumCulled = false; if (o instanceof Mesh) o.geometry = lighter(o.geometry as BufferGeometry); });
    group.position.set(0, 0, 0); group.rotation.set(0, 0, 0); group.scale.setScalar(1);
    outer.add(group); c.place.add(outer);
    return { group: outer, pose() { for (const [a, b] of pairs) { b.position.copy(a.position); b.quaternion.copy(a.quaternion); b.scale.copy(a.scale); } } };
  });
}

// ---------- Fahrzeuge ohne Strecke ----------
const HALF = 0.5;
/** Fahrzeug auf den Boden stellen */
const park = (o: Object3D, home: { x: number; y: number }, k: number, x: number, h: number, z: number, yaw = 0, pitch = 0, lean = 0, s = HALF) => {
  o.rotation.order = "YZX";
  o.position.set(lerp(home.x, x, k), lerp(home.y, h + 4, k), z * k); o.rotation.set(lean * k, wrap(yaw) * k, wrap(pitch) * k); size(o, k, s);
};

/** Schanze: Anlauf, Rampe, Flug, Landung. x läuft endlos von links nach rechts */
const RAMP = { from: -520, to: -160, h: 200 }, LAND = 640;
const jump = (speed: number) => (t: number, startX: number) => {
  const all = 2500, way = speed * (t < 1.2 ? t * t / 2.4 : t - 0.6), turns = floor((startX + all / 2 + way) / all), x = (startX + all / 2 + way) % all - all / 2, { from, to, h } = RAMP;
  // Beim ersten Mal steht das Auto schon dort, wo die Schanze hinkommt: erst einmal hinaus
  if (!turns) return { x, way, height: 0, pitch: 0, air: 0, down: -1, turns };
  const air = (x - to) / (LAND - to), flying = air > 0 && air < 1;
  const height = x < from || x > LAND ? 0 : x < to ? h * (x - from) / (to - from) : h * (1 - air) + 330 * arc(air);
  const pitch = x < from || x > LAND ? 0 : x < to ? atan2(h, to - from) : lerp(0.5, -0.3, ease(air));
  return { x, way, height, pitch, air: flying ? air : 0, down: x > LAND && x < LAND + 500 ? (x - LAND) / speed : -1, turns };
};
const ramp = (to: Object3D): Object3D => {
  const g = new Group(), s = new Shape(), w = 330;
  s.moveTo(RAMP.from, 0); s.lineTo(RAMP.to, RAMP.h); s.lineTo(RAMP.to, 0);
  add(g, new ExtrudeGeometry(s, { depth: w, bevelEnabled: false }), shine(0xff8a1f), 0, 0, -w / 2);
  const slope = atan2(RAMP.h, RAMP.to - RAMP.from), long = Math.hypot(RAMP.h, RAMP.to - RAMP.from);
  for (let i = 0; i < 4; i++) { const f = (i + 0.5) / 4, m = add(g, new BoxGeometry(long / 9, 4, w * 0.98), shine(0xffffff), lerp(RAMP.from, RAMP.to, f), RAMP.h * f + 3, 0); m.rotation.z = slope; }
  to.add(g);
  return g;
};

const balloon = (to: Object3D, color: number, x: number, y: number, r: number): Mesh => { const m = add(to, ball(24), shine(color, { glow: new Color(color).multiplyScalar(0.12).getHex() }), x, y); m.scale.set(r, r * 1.18, r); return m; };

export const SHOWS: Partial<Record<SheetId, Show[]>> = {
  // ---------------------------------------------------------------- Fisch
  fisch: [
    { name: "Runde" },
    {
      name: "Kuss mit Blasen",
      // Kommt ganz nah, schaut heraus und pustet
      moves: { 0: (o, t, k, home) => { const q = t % 5.2, near = on(q, 0.2, 1.7) * (1 - on(q, 4, 5.2)), blow = on(q, 1.9, 2.3) * (1 - on(q, 3, 3.5)); put(o, home, k, home.x * (1 - near), home.y + 25 * sin(t * 2), 380 * near); o.rotation.set(0, k * (1.12 * near + 0.12 * sin(t * 3)), k * 0.06 * sin(t * 2.4)); const s = lerp(0.8, 0.72, near); o.scale.set(lerp(1, s, k), lerp(1, s * (1 + 0.12 * blow), k), lerp(1, s * (1 + 0.2 * blow), k)); } },
      props: (c) => { const b = bubbles(c.place, 46); return (t, k) => { for (let i = 0; i < b.n; i++) { const q = t % 5.2 - 1.9 - rnd(i, 3) * 1.1, a = rnd(i) * TAU, r = (30 + 210 * rnd(i, 1)) * q, live = q > 0 ? min(1, q * 5) * (1 - on(q, 1.7, 2.1)) : 0; b.set(i, cos(a) * r + 20 * sin(t * 4 + i), -20 + sin(a) * r * 0.7 + 110 * q * q, 620 + 260 * q, k * live * (12 + 42 * rnd(i, 2))); } }; },
    },
    {
      name: "Delfinsprung",
      // Schnellt in hohem Bogen aus dem Wasser, dreht sich dabei einmal
      moves: { 0: (o, t, k, home) => { const T = 2.7, n = floor(t / T), way = n % 2 ? 1 : -1, u = t % T / T, go = min(1, t / 0.6), x = way * lerp(-620, 620, u), y = -760 + 1150 * arc(u), slope = atan2(1150 * 4 * (1 - 2 * u), 1240); put(o, home, k * go, x, y, 0); o.rotation.set(0, k * go * (way < 0 ? 0 : PI), k * go * wrap((way < 0 ? -slope : slope) + (n % 3 === 2 ? TAU * ease((u - 0.25) / 0.5) : 0))); if (way > 0) o.rotation.z = k * go * wrap(slope); size(o, k, 0.62); } },
      props: (c) => {
        const sea = [0, 1].map((i) => { const s = new Shape(); s.moveTo(-1100, -500); for (let x = -1100; x <= 1100; x += 25) s.lineTo(x, 26 * sin(x / 70 + i * 1.6)); s.lineTo(1100, -500); return add(c.place, new ExtrudeGeometry(s, { depth: 20, bevelEnabled: false }), shine([0x2f9fe0, 0x59c3f2][i], { opacity: 0.72 }), 0, -400, i ? 160 : -160); });
        const drops = new Swarm(c.place, ball(8), shine(0x9fe0ff), 60);
        return (t, k) => {
          sea.forEach((m, i) => { m.position.x = (i ? 1 : -1) * 220 * sin(t * 0.7) * k; m.position.y = -900 + 500 * k + 10 * sin(t * 2 + i); });
          const T = 2.7, n = floor(t / T), way = n % 2 ? 1 : -1, q = t % T;
          burst(drops, q - 0.28, k, way * -480, -400, 60, 620, 20, 0, 30); burst(drops, q - 2.35, k, way * 480, -400, 60, 620, 20, 30, 30);
        };
      },
    },
    {
      name: "Schwarm",
      moves: { 0: (o, t, k, home) => { const a = t * 0.85, go = min(1, t); put(o, home, k * go, -430 * sin(a), 40 + 120 * sin(a * 2), -330 * (1 - cos(a))); o.rotation.y = k * go * -atan2(330 * sin(a), 430 * cos(a)); size(o, k, 0.68); } },
      props: (c) => { const list = twins(c, 0, 7); return (t, k) => list.forEach((f, i) => { const a = (t - 0.95 - i * 0.22) * 0.85, late = on(t, 0.6 + i * 0.15, 1.6 + i * 0.15), side = (i % 3 - 1) * 170; f.pose(); f.group.position.set(-430 * sin(a) + 40 * sin(i * 2.1), 40 + 120 * sin(a * 2) + side + 20 * sin(t * 3 + i), -330 * (1 - cos(a)) - 60 + 60 * (i % 2)); f.group.rotation.y = -atan2(330 * sin(a), 430 * cos(a)); f.group.scale.setScalar(max(1e-4, k * late * (0.2 + 0.05 * (i % 3)))); }); },
    },
  ],
  // ---------------------------------------------------------------- Schmetterling
  schmetterling: [
    { name: "Rundflug" },
    {
      name: "Blumenwiese",
      // Fliegt von Blüte zu Blüte und klappt beim Naschen die Flügel zusammen
      moves: { 0: (o, t, k, home) => { const T = 2.6, n = floor(t / T), q = t % T / T, f = ease(q / 0.55), spot = (i: number) => [-480, 40, 520, -200][(i + 4) % 4], tall = (i: number) => [20, 120, -10, 60][(i + 4) % 4], rest = on(q, 0.55, 0.65) * (1 - on(q, 0.9, 1)), x = lerp(n ? spot(n - 1) : home.x, spot(n), f); put(o, home, k * min(1, t), x, lerp(n ? tall(n - 1) : home.y, tall(n), f) + 180 * arc(q / 0.55) + 14 * sin(t * 7) * (1 - rest), 120); o.rotation.set(-k * 0.35, k * 0.5 * sin(t * 1.3), -k * 0.35 * arc(q / 0.55) * Math.sign(spot(n) - spot(n - 1))); size(o, k, 0.42); mood.wings = lerp(0.5 + 0.75 * sin(t * 13), 1.15 + 0.12 * sin(t * 3), rest); } },
      props: (c) => {
        const flowers = [-480, 40, 520, -200].map((x, i) => {
          const g = new Group(), high = [430, 530, 400, 470][i], head = new Group();
          add(g, new CylinderGeometry(11, 15, high, 8), shine(0x3aa655), 0, high / 2);
          for (const s of [-1, 1]) { const leaf = add(g, ball(12), shine(0x57b13f), s * 52, high * 0.35); leaf.scale.set(58, 20, 14); leaf.rotation.z = s * 0.5; }
          for (let p = 0; p < 8; p++) { const a = p * TAU / 8, m = add(head, ball(14), shine([0xf56bb0, 0xffd21f, 0xe5322d, 0x5b3fc4][i]), cos(a) * 66, sin(a) * 66); m.scale.set(46, 28, 16); m.rotation.z = a; }
          add(head, ball(16), shine([0xffd21f, 0xff8a1f, 0xffd21f, 0xffd21f][i]), 0, 0, 14).scale.setScalar(38);
          head.position.y = high; g.add(head); g.position.set(x, -600, 0); c.place.add(g);
          return { g, head };
        });
        return (t, k) => flowers.forEach(({ g, head }, i) => { const up = on(t, i * 0.15, 0.9 + i * 0.15); g.scale.setScalar(max(1e-4, k * up)); g.rotation.z = 0.05 * sin(t * 1.7 + i * 2); head.rotation.z = 0.15 * sin(t * 1.2 + i); });
      },
    },
    {
      name: "Glitzerspirale",
      moves: { 0: (o, t, k, home) => { const [x, y] = spiral(t); put(o, home, k * min(1, t), x, y, 60); o.rotation.set(-k * 0.3, k * 0.6 * sin(t * 2.1), k * wrap(-0.5 * sin(t * 2.1 + 0.7))); size(o, k, 0.5); mood.wings = 0.45 + 0.7 * sin(t * 12); } },
      props: (c) => { const s = sparks(c.place, 90, [0xffd21f, 0xf56bb0, 0x59c3f2, 0xffffff, 0x9bd32c]); return (t, k) => { for (let i = 0; i < s.n; i++) { const life = 2.6, q = (t * 1 + i / s.n * life) % life, born = t - q, [x, y] = spiral(born); s.set(i, x + (rnd(i) - 0.5) * 90, y + (rnd(i, 1) - 0.5) * 90 - 60 * q * q, 0, born > 0.9 ? k * 44 * (1 - q / life) * (0.6 + 0.4 * sin(t * 12 + i)) : 0, 0, t * 3 + i, t + i); } }; },
    },
    {
      name: "Viele Schmetterlinge",
      moves: { 0: (o, t, k, home) => { put(o, home, k, 40 * sin(t), 30 * sin(t * 1.7) + 15 * sin(t * 8), -120); o.rotation.set(-k * 0.35, k * 0.4 * sin(t * 0.9), 0); size(o, k, 0.62); mood.wings = 0.5 + 0.7 * sin(t * 9); } },
      props: (c) => { const list = twins(c, 0, 9); return (t, k) => list.forEach((f, i) => { const a = t * (0.7 + 0.05 * i) * (i % 2 ? 1 : -1) + i * TAU / 9, out = on(t, 0.5 + i * 0.12, 1.8 + i * 0.12); f.pose(); f.group.position.set(cos(a) * 590 * out, sin(a) * 390 * out + 24 * sin(t * 6 + i), 60 + 130 * sin(a + i)); f.group.rotation.set(-0.3, 0.5 * sin(t + i), 0.5 * cos(a)); f.group.scale.setScalar(max(1e-4, k * out * (0.15 + 0.05 * (i % 3)))); }); },
    },
  ],
  // ---------------------------------------------------------------- Katze (0) und Ball (1)
  katze: [
    { name: "Hüpfen" },
    {
      name: "Kopfball",
      moves: {
        0: (o, t, k, home) => { const T = 1.15, q = t % T / T, hit = max(0, 1 - abs(q < 0.5 ? q : q - 1) * 9), go = min(1, t); put(o, home, k, 0, home.y - 60, -60); o.rotation.y = k * 0.18 * sin(t * 1.4); o.scale.set(lerp(1, 0.72 * (1 + 0.05 * hit), k), lerp(1, 0.72 * (1 - 0.08 * hit * go), k), lerp(1, 0.72, k)); mood.nod = 0.09 * sin(t * PI / T); mood.look = 0.22 * sin(t * 1.4); },
        1: (o, t, k, home) => { const T = 1.15, q = t % T / T, go = ease(t / 1.1), side = 70 * sin(t * PI / T); put(o, home, k * go, side, 215 + 330 * arc(q), 40); o.rotation.z = k * wrap(-t * 3); size(o, k, 0.8); },
      },
      props: (c) => { const s = sparks(c.place, 24); return (t, k) => burst(s, t < 1.15 ? -1 : t % 1.15, k, 0, 190, 80, 420, 20); },
    },
    {
      name: "Ballfangen",
      // Der Ball rollt weg, die Katze duckt sich und springt hinterher
      moves: {
        0: (o, t, k, home) => { const T = 2.8, n = floor(t / T), q = t % T, way = n % 2 ? 1 : -1, u = sat((q - 1.2) / 0.8), x = lerp(n ? -way * 430 : 0, way * 430, ease(u)), crouch = on(q, 0.6, 1.1) * (1 - on(q, 1.15, 1.3)), wiggle = crouch * 0.07 * sin(q * 26), land = max(0, 1 - abs(q - 2.05) * 6); put(o, home, k, x, home.y - 40 + 330 * arc(u), -60); o.rotation.set(0, k * way * (0.75 + 0.1 * sin(t * 2)), k * (wiggle - way * 0.3 * (u - 0.5) * arc(u) * 2)); o.scale.set(lerp(1, 0.62 * (1 + 0.08 * (crouch + land)), k), lerp(1, 0.62 * (1 - 0.16 * crouch - 0.12 * land + 0.08 * arc(u)), k), lerp(1, 0.62, k)); mood.nod = 0.05 * sin(t * 5); mood.look = way * 0.15; },
        1: (o, t, k, home) => { const T = 2.8, n = floor(t / T), q = t % T, way = n % 2 ? 1 : -1, f = ease(q / 1.6), a = n ? -way * 640 : home.x, x = lerp(a, way * 640, f); put(o, home, k, x, -330 + 60 * abs(sin(q * 5)) * (1 - f), 190); o.rotation.z = k * wrap(-(x - home.x) / 100); size(o, k, 0.8); },
      },
    },
    {
      name: "Schnurren",
      moves: { 0: (o, t, k, home) => { const near = on(t, 0, 1.6); put(o, home, k, 0, home.y - 180 * near + 6 * sin(t * 30) * near, 330 * near); o.rotation.set(0, k * 0.25 * sin(t * 0.9), k * 0.07 * sin(t * 1.3)); o.scale.set(lerp(1, 0.8 + 0.012 * sin(t * 6), k), lerp(1, 0.8 - 0.012 * sin(t * 6), k), lerp(1, 0.8, k)); mood.nod = 0.22 * sin(t * 1.3); mood.look = 0.3 * sin(t * 0.65); }, 1: (o, t, k, home) => { put(o, home, k, -640 + 40 * sin(t), home.y - 30, 0); o.rotation.z = -k * 0.4 * sin(t); } },
      props: (c) => { const s = new Swarm(c.place, heartGeo(), shine(0xffffff, { glow: 0x220008 }), 22, [0xe5322d, 0xf56bb0, 0xff6f91]); return (t, k) => { for (let i = 0; i < s.n; i++) { const T = 3.4, q = t - 1 - i / s.n * T, u = q > 0 ? q % T / T : 0; s.set(i, (rnd(i) - 0.5) * 1250 + 40 * sin(q * 2 + i), -420 + 1050 * u, 120 * rnd(i, 3), q > 0 ? k * (26 + 34 * rnd(i, 2)) * min(1, u * 6) * (1 - on(u, 0.8, 1)) : 0, 0, 0.7 * sin(q * 2.4 + i), 0.2 * sin(q * 3 + i)); } }; },
    },
  ],
  // ---------------------------------------------------------------- Dino (1), Sonne (0), Blatt (2)
  dino: [
    { name: "Spaziergang" },
    {
      name: "Stampfen",
      // Bäumt sich auf und stampft, dass alles wackelt
      moves: {
        1: (o, t, k, home) => { const [up, hit] = stomp(t); put(o, home, k, 60 + 6 * sin(t * 60) * hit, home.y - 20 + 70 * up, 0); o.rotation.set(0, k * (0.32 + 0.1 * sin(t)), k * -0.34 * up); o.scale.set(lerp(1, 0.86 * (1 + 0.05 * hit), k), lerp(1, 0.86 * (1 - 0.09 * hit), k), lerp(1, 0.86, k)); mood.walk = 0.5 * up; },
        0: (o, t, k, home) => { const hit = stomp(t)[1]; put(o, home, k, home.x, home.y + 70 * hit); size(o, k, 1 + 0.1 * hit); },
        2: (o, t, k) => { const hit = stomp(t)[1]; o.position.y += k * 90 * hit; o.rotation.z = k * (0.1 * sin(t * 2) + 0.5 * hit * sin(t * 30)); },
      },
      props: (c) => {
        const dust = smoke(c.place, 26, 0xd9c7a0), rocks = new Swarm(c.place, new OctahedronGeometry(1), new MeshPhongMaterial({ specular: 0 }), 12, [0x8a7a68, 0xa8937a, 0x6f6255]);
        return (t, k) => {
          const q = t < 1.35 ? -1 : (t - 1.35) % 1.9;
          for (let i = 0; i < dust.n; i++) { const a = i / dust.n * TAU, live = q >= 0 ? max(0, 1 - q / 1.1) : 0; dust.set(i, -100 + cos(a) * (210 + 420 * q), -470 + 60 * q + 14 * sin(a), 60 + sin(a) * 170, k * live * (26 + 34 * rnd(i)) * min(1, 0.4 + q * 4)); }
          for (let i = 0; i < rocks.n; i++) { const x = (i / rocks.n - 0.46) * 1500, y = q >= 0 ? max(0, (560 + 260 * rnd(i)) * q - 1050 * q * q) : 0; rocks.set(i, x, -520 + y, 130 + 60 * rnd(i, 2), k * (13 + 16 * rnd(i, 1)), q * 5 * (y ? 1 : 0) + i, i, i); }
        };
      },
    },
    {
      name: "Blätterschmaus",
      moves: {
        // Geht hin, beugt sich hinunter, zupft, kaut und freut sich
        1: (o, t, k, home) => { const q = t % 6, bow = on(q, 0.5, 1.4) * (1 - on(q, 2.1, 2.8)), chew = on(q, 2.6, 3) * (1 - on(q, 4.6, 5)), joy = on(q, 4.7, 5) * (1 - on(q, 5.8, 6)); put(o, home, k, 170 - 20 * bow, home.y - 10 + 80 * joy * abs(sin(t * 9)), -30); o.rotation.set(0, k * (0.22 + 0.15 * joy * sin(t * 9)), k * (0.38 * bow + 0.035 * chew * sin(t * 15))); size(o, k, 0.88); mood.walk = joy * 1.2; },
        2: (o, t, k, home) => { const q = t % 6, gone = on(q, 1.5, 2.2), grow = on(q, 4.8, 5.8), s = max(0.02, 1 - gone + grow); put(o, home, k, home.x - 40, home.y + 60 * gone * (1 - grow)); o.rotation.z = k * (0.12 * sin(t * 2) + 0.3 * sin(t * 28) * on(q, 1.3, 1.5) * (1 - gone)); o.scale.setScalar(lerp(1, 1.25 * s, k)); },
      },
      props: (c) => { const bits = new Swarm(c.place, ball(10), shine(0x3aa655), 22); return (t, k) => { const q = t % 6 - 1.7; for (let i = 0; i < bits.n; i++) { const u = q - 1.4 * i / bits.n, live = u > 0 && u < 0.9 ? 1 - u : 0; bits.set(i, -590 + (rnd(i) - 0.5) * 420 * u, -210 + 260 * u * rnd(i, 1) - 560 * u * u, 120, k * live * 17, i, 0, u * 6, k * live * 7); } }; },
    },
    {
      name: "Dinokinder",
      moves: { 1: (o, t, k, home) => { const [x, z, yaw] = parade(t); put(o, home, k, x, home.y + 26 + 12 * abs(sin(t * 6)), z); o.rotation.y = k * yaw; size(o, k, 0.62); } },
      props: (c) => { const list = twins(c, 1, 4); return (t, k) => list.forEach((f, i) => { const [x, z, yaw] = parade(max(0, t - 1.5 - i * 0.85)), late = on(t, 0.6 + i * 0.25, 1.6 + i * 0.25); f.pose(); f.group.position.set(x, -450 + 46 * abs(sin(t * 7 + i * 1.3)), z); f.group.rotation.y = yaw; f.group.scale.setScalar(max(1e-4, k * late * 0.25)); }); },
    },
  ],
  // ---------------------------------------------------------------- Mond (0), Planet (1), Sterne (2 bis 7), Rakete (8)
  rakete: [
    {
      name: "Start",
      // Countdown-Wackeln, Rauch, hinauf, und von unten wieder herein
      moves: { 8: (o, t, k, home) => { const T = 6.4, q = t % T, shake = on(q, 0, 0.5) * (1 - on(q, 1.5, 1.8)), up = q < 1.5 ? 0 : (q - 1.5) ** 2 * 420, back = on(q, 4.3, 6.1), y = q < 4.2 ? min(home.y + up, 1500) : lerp(-1500, home.y, back); put(o, home, k, home.x + 7 * shake * sin(t * 55), y); o.rotation.y = k * wrap(max(0, min(q, 6.1) - 1.5) * TAU / 4.6); size(o, k, 0.86); mood.fire = q < 1.5 ? 0.25 * shake : 0.7 * (1 - back); } },
      props: (c) => { const s = smoke(c.place, 44); return (t, k) => { const q = t % 6.4; for (let i = 0; i < s.n; i++) { const born = 0.3 + i / s.n * 1.9, u = q - born, a = rnd(i) * TAU, live = u > 0 ? min(1, u * 4) * (1 - on(u, 0.9, 1.9)) : 0; s.set(i, cos(a) * (60 + 380 * u), -520 + 70 * rnd(i, 1) + 90 * u, 120 + sin(a) * 160, k * live * (44 + 60 * rnd(i, 2))); } }; },
    },
    {
      name: "Mondlandung",
      moves: {
        0: (o, t, k, home) => { put(o, home, k * on(t, 0, 1.4), -260, -640, -80); size(o, k * on(t, 0, 1.4), 3.1); o.rotation.z = k * 0.03 * sin(t); },
        8: (o, t, k, home) => { const q = (t - 0.6) % 6.5, a = on(q, 0, 2.2), hop = q > 2.5 && q < 4.6 ? arc((q - 2.5) % 0.7 / 0.7) * 90 : 0, off = on(q, 4.7, 6.5); put(o, home, k * min(1, t), lerp(lerp(620, -260, a), 900, off * off), lerp(lerp(780, 60, a) + hop, 1100, off * off), 60); o.rotation.z = k * (0.35 * sin(PI * a) - 0.75 * off); o.rotation.y = k * 0.5 * sin(t); size(o, k, 0.42); mood.fire = q < 2.2 ? 0.3 : off > 0 ? 0.8 : -0.75; },
        ...Object.fromEntries([1, 2, 3, 4, 5, 6, 7].map((i) => [i, twinkle(i)])),
      },
      props: (c) => {
        const flag = new Group(), dust = smoke(c.place, 16, 0xe7dccb);
        add(flag, new CylinderGeometry(5, 5, 190, 8), shine(0xdfe4ea), 0, 95); const cloth = add(flag, new BoxGeometry(110, 66, 5), shine(0xe5322d), 57, 155); const st = add(flag, starGeo(), shine(0xffd21f), 57, 155, 6); st.scale.set(22, 22, 10);
        flag.position.set(-20, -215, 90); flag.rotation.z = -0.22; c.place.add(flag);
        return (t, k) => { const q = (t - 0.6) % 6.5, up = on(q, 2.7, 3.2) * (1 - on(q, 6.1, 6.5)); flag.scale.setScalar(max(1e-4, k * up)); cloth.rotation.y = st.rotation.y = 0.25 * sin(t * 5); for (let i = 0; i < dust.n; i++) { const u = q - 2, a = i / dust.n * TAU, live = u > 0 && u < 1 ? 1 - u : 0; dust.set(i, -260 + cos(a) * (70 + 280 * u), -195 + 30 * u, 90 + sin(a) * 120, k * live * 30); } };
      },
    },
    {
      name: "Sternenflug",
      // Man fliegt hinterher, die Sterne sausen vorbei
      moves: { 8: (o, t, k, home) => { put(o, home, k, 130 * sin(t * 0.9), 60 * sin(t * 1.3), 0); o.rotation.order = "ZXY"; o.rotation.set(-k * 1.02, k * wrap(t * 0.8 + TAU * ease((t % 4 - 2.4) / 1.2)), -k * 0.4 * cos(t * 0.9)); size(o, k, 0.62); mood.fire = 0.5; }, ...Object.fromEntries([0, 1, 2, 3, 4, 5, 6, 7].map((i) => [i, (o: Object3D, t: number, k: number, home: { x: number; y: number }) => { const go = on(t, 0.2, 1.4); o.position.set(home.x * (1 + 1.4 * k * go), home.y * (1 + 1.4 * k * go), -k * 200 * go); size(o, k, 1 - 0.7 * go); }])) },
      props: (c) => { const s = sparks(c.place, 80, [0xffd21f, 0xffffff, 0xffe680, 0x9fdcff]); return (t, k) => { for (let i = 0; i < s.n; i++) { const u = (t * 0.75 + rnd(i, 3)) % 1, a = rnd(i) * TAU, r = 260 + 700 * rnd(i, 1); s.set(i, cos(a) * r, sin(a) * r * 0.75, -3600 + 5000 * u, k * on(t, 0.4, 1.6) * (12 + 16 * rnd(i, 2)) * min(1, u * 5), 0, 0, i + t); } }; },
    },
    {
      name: "Planetenrunde",
      moves: {
        1: (o, t, k, home) => { const f = on(t, 0, 1.5); put(o, home, k * f, 0, 0, -150); size(o, k * f, 1.9); o.rotation.set(k * 0.15 * sin(t), k * 0.3 * sin(t * 0.8), k * 0.1 * sin(t * 0.6)); },
        8: (o, t, k, home) => { const a = t * 1.5 * min(1, t / 2) + PI / 2, x = 560 * cos(a), z = 430 * sin(a), go = min(1, t); put(o, home, k * go, x, 150 * cos(a), -150 + z); o.rotation.order = "ZYX"; o.rotation.set(0, k * wrap(t * 1.5), k * go * (sin(a) > 0 ? 1 : -1) * 1.35 * ease(abs(sin(a)) * 2.5)); size(o, k, 0.34); mood.fire = 0.6; },
        ...Object.fromEntries([0, 2, 3, 4, 5, 6, 7].map((i) => [i, twinkle(i)])),
      },
      props: (c) => { const s = sparks(c.place, 40, [0xff8a1f, 0xffd21f, 0xffffff]); return (t, k) => { for (let i = 0; i < s.n; i++) { const past = t - 0.12 - i * 0.028, a = past * 1.5 * min(1, past / 2) + PI / 2; s.set(i, 560 * cos(a), 150 * cos(a), -150 + 430 * sin(a), past > 1.2 ? k * 17 * (1 - i / s.n) : 0, 0, 0, i); } }; },
    },
  ],
  // ---------------------------------------------------------------- Sonne (0), Eisbecher (1), Törtchen (2)
  eis: [
    { name: "Hüpfen" },
    {
      name: "Kugeln jonglieren",
      moves: { 1: (o, t, k, home) => { put(o, home, k, 0, home.y - 30, -120); o.rotation.y = k * 0.12 * sin(t * 1.2); o.scale.set(lerp(1, 0.66, k), lerp(1, 0.66 * (1 + 0.03 * sin(t * 9)), k), lerp(1, 0.66, k)); const go = ease(t / 0.8), T = 2.4, homes = [[610, 440], [970, 440], [790, 300]]; mood.scoops = homes.map(([hx, hy], i) => { const u = ((t + i * T / 3) % T) / T, a = u < 0.5 ? u * 2 : (u - 0.5) * 2, x = u < 0.5 ? lerp(560, 1020, a) : lerp(1020, 560, a), y = u < 0.5 ? 440 - 640 * arc(a) : 430 - 330 * arc(a); return [go * (x - hx), go * (hy - y)] as [number, number]; }); mood.scoops.push([go * 0, go * (40 + 500 * arc(t % 1.2 / 1.2))]); } },
    },
    {
      name: "Streuselregen",
      moves: { 1: (o, t, k, home) => { const beat = abs(sin(t * 4)); put(o, home, k, 0, home.y - 30 + 55 * beat, -100); o.rotation.y = k * wrap(t * 1.7); o.scale.set(lerp(1, 0.78 * (1 + 0.04 * (0.5 - beat)), k), lerp(1, 0.78 * (1 - 0.08 * (0.5 - beat)), k), lerp(1, 0.78, k)); }, 2: (o, t, k, home) => { put(o, home, k, home.x, home.y + 130 * abs(sin(t * 4 + 1))); o.rotation.y = k * wrap(-t * 3); } },
      props: (c) => { const s = new Swarm(c.place, new CylinderGeometry(0.28, 0.28, 1.7, 8), new MeshPhongMaterial({ shininess: 80 }), 110, PARTY); return (t, k) => rain(s, t, k, 850, 700, -480, 1.15); },
    },
    {
      name: "Turm bis zum Himmel",
      // Kugel um Kugel fällt herunter, der Turm schwankt, dann hüpft alles wieder weg
      moves: { 1: (o, t, k, home) => { put(o, home, k * on(t, 0, 1), 0, home.y - 40, -150); o.rotation.z = k * 0.03 * sin(t * 2.6); size(o, k * on(t, 0, 1), 0.5); mood.scoops = [[0, 0], [0, 0], [0, 0], [0, tower(t).top]]; } },
      props: (c) => {
        const scoops = [0xf56bb0, 0x9bd32c, 0xfff3d0, 0x59c3f2, 0xff8a1f].map((color) => { const g = new Group(); add(g, ball(26), shine(color)).scale.set(86, 78, 86); for (let j = 0; j < 9; j++) add(g, ball(12), shine(color), cos(j * TAU / 9) * 74, -44, sin(j * TAU / 9) * 74).scale.set(26, 20, 26); c.place.add(g); return g; });
        return (t, k) => { const q = t % 8.5; scoops.forEach((g, i) => { const fall = sat((q - 1.2 - i * 0.65) / 0.55), away = sat((q - 6.6 + i * 0.1) / 0.8), rest = 25 + i * 100, y = lerp(900, rest, fall * fall) + 12 * sin((q - 1.75 - i * 0.65) * 22) * (fall === 1 ? Math.exp(-(q - 1.75 - i * 0.65) * 5) : 0), lean = 0.05 * sin(t * 2.6) * i; g.position.set(lean * 160 + (i % 2 ? 1 : -1) * 900 * away, y + 300 * arc(away) - 500 * away * away, -150); g.scale.setScalar(max(1e-4, k * (fall > 0 && away < 1 ? 1 : 0))); g.rotation.z = -lean; }); };
      },
    },
  ],
  // ---------------------------------------------------------------- Sonne (0), Bagger (1)
  bagger: [
    { name: "Runde mit Graben" },
    {
      name: "Schatz",
      // Buddelt immer am selben Fleck, bis ein Stern aus der Erde springt
      own: (o, t, k, home) => { park(o, home, k, -230, 0, -20, 0.18); return { way: 0, job: t < 0.5 ? 0 : (t - 0.5) % 6 }; },
      props: (c) => {
        const hill = add(c.place, ball(22), new MeshPhongMaterial({ color: 0x8a5a34, specular: 0 }), 250, -6, 30); hill.scale.set(190, 60, 130);
        const clods = new Swarm(c.place, new OctahedronGeometry(1), new MeshPhongMaterial({ specular: 0 }), 26, [0x8a5a34, 0x6f4527, 0xa87445]), gold = add(c.place, starGeo(), shine(0xffc400, { glow: 0x553300 })), glow = sparks(c.place, 40);
        return (t, k) => {
          const q = t < 0.5 ? 0 : (t - 0.5) % 6, pop = sat((q - 2.1) / 1.1);
          hill.scale.set(190 * k, max(0.01, 60 * k * (1 - 0.25 * on(q, 1.2, 2) + 0.25 * on(q, 5, 6))), 130 * k);
          burst(clods, q - 1.5, k, 250, 40, 60, 480, 20);
          const y = 40 + 420 * ease(pop) + 16 * sin(t * 4), live = on(q, 2.1, 2.4) * (1 - on(q, 5.4, 5.9));
          gold.position.set(300, y, 60); gold.rotation.y = wrap(t * 3); gold.scale.setScalar(max(1e-4, k * live * 95));
          burst(glow, q - 2.9, k, 300, 470, 60, 620, 26);
        };
      },
    },
    {
      name: "Baggertanz",
      own: (o, t, k, home) => { const beat = abs(sin(t * 3.6)), go = min(1, t); park(o, home, k, 130 * sin(t * 0.9), 55 * beat * go, -120, 0.3 * sin(t * 1.8), 0.07 * sin(t * 3.6) * go, 0, 0.56); mood.turn = wrap(ease(((t % 4) - 2) / 2) * TAU); return { way: 260 * sin(t * 0.9), job: 1.2 + 1.7 * (0.5 - 0.5 * cos(t * 3.6)) }; },
      props: (c) => { const s = confetti(c.place, 90); return (t, k) => rain(s, t, k, 900, 1000, 0, 1.3); },
    },
    {
      name: "Erdberg",
      // Fährt an, schaufelt, schwenkt und kippt: Der Haufen hinter ihm wächst
      own: (o, t, k, home) => { park(o, home, k, -60 + 30 * sin(t * 0.4), 0, 60, 0.35); return { way: 30 * sin(t * 0.4), job: t < 0.4 ? 0 : (t - 0.4) % 6 }; },
      props: (c) => {
        const pile = add(c.place, new ConeGeometry(1, 1, 18), new MeshPhongMaterial({ color: 0x9a6a3e, specular: 0 }), 330, 0, -330), clods = new Swarm(c.place, new OctahedronGeometry(1), new MeshPhongMaterial({ specular: 0 }), 40, [0x8a5a34, 0x6f4527, 0xa87445]), flag = new Group();
        add(flag, new CylinderGeometry(5, 5, 130, 8), shine(0xffffff), 0, 65); add(flag, new BoxGeometry(80, 48, 4), shine(0xe5322d), 42, 106); c.place.add(flag);
        return (t, k) => {
          const loads = max(0, t - 0.4 - 4), n = min(4, floor(loads / 6) + on(loads % 6, 0, 0.8) - (loads <= 0 ? 1 : 0) + 1), h = 90 + 75 * n, r = 150 + 45 * n, q = t < 0.4 ? -1 : (t - 0.4) % 6 - 3.6;
          pile.scale.set(max(0.01, r * k), max(0.01, h * k), max(0.01, r * k)); pile.position.y = h * k / 2;
          flag.position.set(330, h - 12, -330); flag.scale.setScalar(max(1e-4, k * on(t, 1, 1.6))); flag.rotation.z = 0.08 * sin(t * 3);
          for (let i = 0; i < clods.n; i++) { const u = q - rnd(i) * 0.7, live = u > 0 && u < 0.85 ? 1 : 0; clods.set(i, 330 + (rnd(i, 1) - 0.5) * 190, max(h * 0.6, 430 - 620 * u * u), -300 + (rnd(i, 2) - 0.5) * 130, k * live * (10 + 14 * rnd(i, 3)), i, u * 6, i); }
        };
      },
    },
  ],
  // ---------------------------------------------------------------- Wolke (0), Sonne (1), Feuerwehr (2)
  feuerwehr: [
    { name: "Runde mit Leiter" },
    {
      name: "Feuer löschen",
      own: (o, t, k, home) => { const go = on(t, 0, 1.4); park(o, home, k, lerp(home.x * 0.5, -390, go), 0, 0, 0.12); return { way: (lerp(home.x * 0.5, -390, go) - home.x * 0.5) / HALF, job: t < 1.2 ? 0 : min(2, t - 1.2) }; },
      props: (c) => {
        const wood = new Group();
        for (let i = 0; i < 6; i++) { const m = add(wood, new CylinderGeometry(20, 20, 230, 10), shine(0x8a5a34), 0, 24 + (i > 2 ? 34 : 0), (i % 3 - 1) * 50); m.rotation.set(0, i > 2 ? 0.8 : -0.4, PI / 2); }
        wood.position.set(430, 0, 0); c.place.add(wood);
        const fire = new Swarm(c.place, new ConeGeometry(1, 2.2, 10), new MeshBasicMaterial({ transparent: true, opacity: 0.9 }), 22, [0xff5a1f, 0xff8a1f, 0xffd21f]), water = new Swarm(c.place, ball(8), shine(0x6fc8ff, { opacity: 0.9 }), 90), steam = smoke(c.place, 18);
        return (t, k) => {
          const q = t % 9, wet = on(q, 2.8, 5.6), burn = (1 - wet) * on(q, 0, 0.6) + on(q, 8.2, 9), spray = on(q, 2, 2.3) * (1 - on(q, 6.4, 6.8));
          wood.scale.setScalar(max(1e-4, k));
          for (let i = 0; i < fire.n; i++) { const a = i * 2.4, r = 95 * Math.sqrt(i / fire.n), h = (150 - r) * (0.75 + 0.35 * sin(t * 11 + i * 1.9)) * burn; fire.set(i, 430 + cos(a) * r, 60 + h * 0.9, sin(a) * r * 0.7 + 30, k * 44 * burn * (1 - r / 190), 0, 0, 0.12 * sin(t * 7 + i), k * max(0, h)); }
          // Der Strahl kommt von der Leiterspitze und trifft das Holz
          const x0 = -330, y0 = 545, x1 = 420, y1 = 70;
          for (let i = 0; i < water.n; i++) { const u = (t * 1.25 + i / water.n) % 1; water.set(i, lerp(x0, x1, u) + 26 * (rnd(i) - 0.5) * u, lerp(y0, y1, u) + 210 * arc(u) * 0.8, 30 + 60 * (rnd(i, 1) - 0.5) * u, k * spray * (9 + 12 * u)); }
          for (let i = 0; i < steam.n; i++) { const u = (t * 0.55 + i / steam.n) % 1; steam.set(i, 430 + 110 * (rnd(i) - 0.5) + 60 * u, 90 + 420 * u, 30, k * arc(wet) * 1 * (30 + 60 * u) * (1 - u) + k * on(q, 5, 5.6) * (1 - on(q, 6.6, 7.4)) * 40 * (1 - u)); }
        };
      },
    },
    {
      name: "Regenbogen",
      own: (o, t, k, home) => { park(o, home, k, 0, 5 * abs(sin(t * 8)), 90, 0.1 * sin(t)); return { way: 0, job: min(2, t) }; },
      props: (c) => {
        const bow = PARTY.map((color, i) => add(c.place, new TorusGeometry(760 - i * 34, 17.5, 8, 72, PI), shine(color, { opacity: 0.85, glow: new Color(color).multiplyScalar(0.25).getHex() }), 0, -40, -420)), water = new Swarm(c.place, ball(8), shine(0x6fc8ff, { opacity: 0.9 }), 120);
        return (t, k) => {
          bow.forEach((m, i) => { const s = k * on(t, 1.8 + i * 0.12, 2.9 + i * 0.12); m.scale.setScalar(max(1e-4, s)); });
          for (let i = 0; i < water.n; i++) { const u = (t * 0.7 + i / water.n) % 1, a = (rnd(i) - 0.5) * 1.5, live = on(t, 1.4, 2); water.set(i, 60 + 620 * sin(a) * u, 540 + 700 * u - 1150 * u * u, 90 + 260 * (rnd(i, 1) - 0.5) * u, k * live * 14 * (1 - 0.4 * u)); }
        };
      },
    },
    { name: "Einsatz über den Hügel", track: 4 },
  ],
  // ---------------------------------------------------------------- Sonne (0), Wolke (1), Rennwagen (2)
  rennwagen: [
    { name: "Rundkurs" },
    {
      name: "Schanze mit Schraube",
      own: (o, t, k, home) => { const j = JUMP(t, home.x * HALF), n = j.turns; park(o, home, k, j.x, j.height, 0, 0, j.pitch, n % 2 ? 0 : wrap(TAU * ease(j.air))); if (n % 2 && j.air) o.rotation.z = k * wrap(j.pitch + TAU * ease(j.air)); return { way: j.way / HALF, job: 0 }; },
      props: (c) => { const r = ramp(c.place), s = confetti(c.place, 60), d = smoke(c.place, 16); return (t, k) => { r.scale.setScalar(max(1e-4, k * on(t, 1, 1.6))); const home = c.homes[2], j = JUMP(t, home.x * HALF); burst(s, j.down < 0 ? -1 : j.down + 0.02, k, LAND, 60, 80, 720, 24); for (let i = 0; i < d.n; i++) { const a = i / d.n * TAU, q = j.down, live = q >= 0 && q < 0.5 ? 1 - q * 2 : 0; d.set(i, LAND + cos(a) * (60 + 500 * q), 20, 40 + sin(a) * (60 + 300 * q), k * live * 40); } }; },
    },
    {
      name: "Donuts",
      own: (o, t, k, home) => { const go = min(1, t), a = t * 2.6 * min(1, t / 2); park(o, home, k, 170 * sin(a) * go, 0, -230 - 150 * cos(a) * go, a + 0.75, 0, 0.05, 0.52); return { way: t * 900, job: 0 }; },
      props: (c) => { const s = smoke(c.place, 60); return (t, k) => { for (let i = 0; i < s.n; i++) { const u = (t * 0.7 + i / s.n) % 1, past = t - u / 0.7, a = past * 2.6 * min(1, max(0, past) / 2) + 0.75; s.set(i, 170 * sin(a - 0.75) - cos(a) * 170 + 170 * (rnd(i) - 0.5), 24 + 130 * u * rnd(i, 1), -230 - 150 * cos(a - 0.75) + sin(a) * 170, past > 0.4 ? k * (24 + 80 * u) * (1 - u) : 0); } }; },
    },
    {
      name: "Rennen gegen zwei",
      track: 0,
      props: (c) => { const list = twins(c, 2, 2), f = c.figures[2], hue = ["gbr", "brg"]; list.forEach((q, i) => q.group.traverse((o) => { if (o instanceof Mesh && o.material instanceof MeshPhongMaterial) { const from = o.material as MeshPhongMaterial, keep = from.userData; from.userData = {}; const m = from.clone(); from.userData = keep; 
          // Farben vertauschen: aus Rot wird Blau oder Grün, was die Kinder gemalt haben, bleibt erkennbar
          m.onBeforeCompile = (s, r) => { from.onBeforeCompile(s, r); s.fragmentShader = s.fragmentShader.replace("#include <color_fragment>", `#include <color_fragment>\ndiffuseColor.rgb = diffuseColor.${hue[i]};`); };
          m.customProgramCacheKey = () => hue[i] + from.onBeforeCompile.toString();
          o.material = m; } })); const past: { t: number; p: Object3D }[] = []; return (t, k) => { const now = new Object3D(); now.position.copy(f.position); now.quaternion.copy(f.quaternion); now.scale.copy(f.scale); if (past.length && past[past.length - 1].t > t) past.length = 0; past.push({ t, p: now }); while (past.length > 240) past.shift(); list.forEach((q, i) => { const gap = 0.85 + i * 0.8 + 0.2 * sin(t * 1.1 + i * 2), a = past.findLast((h) => h.t <= t - gap) ?? past[0]; q.pose(); q.group.position.copy(a.p.position); q.group.quaternion.copy(a.p.quaternion); q.group.scale.copy(a.p.scale).multiplyScalar(max(1e-4, k * on(t, 0.8 + i * 0.4, 1.6 + i * 0.4))); q.group.translateZ((i ? 1 : -1) * 78 * k); }); }; },
    },
  ],
  // ---------------------------------------------------------------- Sonne (0), Wolke (1), Auto (2)
  auto: [
    { name: "Rundkurs" },
    {
      name: "Ballonfahrt",
      // Bunte Ballons heben das Auto in die Luft
      own: (o, t, k, home) => { const up = floatUp(t); park(o, home, k, 220 * sin(t * 0.5) * up, 125 * up + 20 * sin(t * 1.6) * up, -60, 0.35 * sin(t * 0.7), 0.09 * sin(t * 1.3) * up, 0, 0.5); return { way: t * 90, job: 0 }; },
      props: (c) => {
        const g = new Group(), list = Array.from({ length: 9 }, (_, i) => { const a = i * 2.4, r = i ? 62 * Math.sqrt(i) : 0, x = cos(a) * r, y = 350 + 62 * sin(a) * Math.sqrt(i) * 0.8 + (i ? 0 : 60), z = 50 * sin(i * 1.7); const m = balloon(g, PARTY[i % 7], x, y, 62), len = Math.hypot(x, y - 60), rope = add(g, new CylinderGeometry(1.6, 1.6, len, 5), shine(0xffffff), x / 2, y / 2, z / 2); m.position.z = z; rope.rotation.z = -atan2(x, y); return m; });
        c.place.add(g);
        return (t, k) => { const f = c.figures[2]; g.position.set(f.position.x, f.position.y + 295 * k, f.position.z); g.rotation.z = 0.08 * sin(t * 1.1); g.scale.setScalar(max(1e-4, k * on(t, 0.1, 1))); list.forEach((m, i) => { m.rotation.z = 0.1 * sin(t * 2 + i); }); };
      },
    },
    {
      name: "Hüpfauto",
      own: (o, t, k, home) => { const go = min(1, t), q = t * 4.4, beat = abs(sin(q)); park(o, home, k, 60 * sin(t), 90 * beat * go, 0, 0.5 * sin(t * 1.1), 0.2 * sin(q) * go, 0, 0.6); return { way: 220 * sin(t), job: 0 }; },
      props: (c) => { const s = confetti(c.place, 80), d = smoke(c.place, 12); return (t, k) => { rain(s, t, k, 900, 1000, 0, 1.3); const u = t * 4.4 / PI % 1; for (let i = 0; i < d.n; i++) { const way = i % 2 ? 1 : -1; d.set(i, 60 * sin(t) + way * (170 + (120 + 120 * rnd(i)) * u), 18 + 50 * u * rnd(i, 1), 60 + 120 * (rnd(i, 2) - 0.5), t > 0.8 ? k * 26 * (1 - u) : 0); } }; },
    },
    {
      name: "Sprung über die Schanze",
      own: (o, t, k, home) => { const j = JUMP(t, home.x * HALF); park(o, home, k, j.x, j.height, 0, 0, j.pitch); return { way: j.way / HALF, job: 0 }; },
      props: (c) => { const r = ramp(c.place), ring = add(c.place, new TorusGeometry(250, 20, 12, 48), shine(0xffd21f, { glow: 0x443300 }), 240, 500, 0), s = sparks(c.place, 40); ring.rotation.y = PI / 2 - 0.35; return (t, k) => { r.scale.setScalar(max(1e-4, k * on(t, 1, 1.6))); const j = JUMP(t, c.homes[2].x * HALF), near = j.turns ? 1 - min(1, abs(j.x - 240) / 260) : 0; ring.scale.setScalar(max(1e-4, k * on(t, 1.2, 2) * (1 + 0.1 * near))); burst(s, j.turns && j.x > 240 && j.x < 1200 ? (j.x - 240) / 800 : -1, k, 240, 480, 60, 560, 26); }; },
    },
  ],
};

const JUMP = jump(900);
function spiral(t: number): [number, number] { const a = t * 2.1; return [cos(a) * (330 + 190 * sin(t * 0.6)), sin(a) * (250 + 90 * sin(t * 0.6))]; }
/** Aufbäumen und Aufprall */
function stomp(t: number): [up: number, hit: number] { const q = (t + 0.55) % 1.9; return [on(q, 0.3, 1.3) * (1 - on(q, 1.6, 1.9)) * min(1, t * 2), t < 1.35 ? 0 : Math.exp(-((t - 1.35) % 1.9) * 7)]; }
/** Gänsemarsch im Bogen */
function parade(t: number): [x: number, z: number, yaw: number] { const a = t * 0.62; return [-470 * sin(a) + 40, -300 * (1 - cos(a)), -atan2(300 * sin(a), 470 * cos(a))]; }
function twinkle(i: number): Move { return (o, t, k) => { size(o, k, 1 + 0.22 * sin(t * 3 + i * 1.7)); o.rotation.z = k * 0.4 * sin(t + i); }; }
/** Kirsche liegt obenauf, solange der Turm steht */
function tower(t: number): { top: number } { const q = t % 8.5, up = on(q, 0.7, 1.2) * (1 - on(q, 6.9, 7.6)); return { top: up * (1085 + 12 * sin(t * 5)) }; }
function floatUp(t: number): number { const q = t % 11; return on(q, 0.9, 3.4) * (1 - on(q, 9, 11)); }
