// client/tales/kit.ts — Bühne für die Geschichten: Wer kommt wann wohin, was brennt, regnet, spricht?
// Eine Geschichte ist eine Liste von Auftritten auf einer Zeitachse. Sie hat Anfang und Ende und läuft genau einmal.
// Wege sind Listen [Sekunde, x, …]. Dazwischen wird weich verbunden. Alles hängt nur von der Zeit ab, damit alle Tablets dasselbe zeigen.
import { BoxGeometry, BufferAttribute, BufferGeometry, CanvasTexture, CircleGeometry, Color, ConeGeometry, CylinderGeometry, DoubleSide, Euler, Group, IcosahedronGeometry, Matrix4, Mesh, MeshBasicMaterial, MeshPhongMaterial, Object3D, OctahedronGeometry, PlaneGeometry, Quaternion, SphereGeometry, TorusGeometry, Vector3, type Material } from "three";
import type { Move } from "../figures";
import { mood, type Mood } from "../mood";
import { heartGeo, PARTY, starGeo, Swarm, twins, type Cast, type Show } from "../shows";

export const { sin, cos, abs, min, max, floor, atan2, PI, hypot } = Math;
export const TAU = 2 * PI;
const sat = (v: number) => max(0, min(1, v));
export const ease = (v: number) => { const q = sat(v); return q * q * (3 - 2 * q); };
export const lerp = (a: number, b: number, f: number) => a + (b - a) * f;
const wrap = (a: number) => atan2(sin(a), cos(a));
/** 0 bis 1 zwischen zwei Zeitpunkten */
export const on = (t: number, a: number, b: number) => ease((t - a) / (b - a));
/** An ab a, aus ab b, mit weichen Rändern */
export const during = (t: number, a: number, b: number, soft = 0.4) => on(t, a, a + soft) * (1 - on(t, b - soft, b));
/** Bogen von 0 über 1 nach 0 */
export const arc = (v: number) => { const q = sat(v); return 4 * q * (1 - q); };
export const rnd = (i: number, salt = 0) => { const v = sin(i * 127.1 + salt * 311.7 + 1.7) * 43758.5453; return v - floor(v); };

// ---------- Wege ----------
export type Key = number[];
const STEPS = 30;
/** Weg über Schlüsselbilder, an Ecken abgerundet: Anfahren, Bremsen und Kurven kommen von selbst */
export class Path {
  private readonly at: Float32Array[] = [];
  constructor(keys: Key[], size: number, soft = 0.35, fill: number[] = []) {
    const n = floor((keys[keys.length - 1][0] + 2) * STEPS) + 2, r = floor(soft * STEPS);
    for (let c = 0; c < size; c++) {
      let list = new Float32Array(n), last = fill[c] ?? 0;
      const k = keys.map((q) => (last = q[c + 1] ?? last));
      for (let i = 0, j = 0; i < n; i++) { const t = i / STEPS; while (j < keys.length - 1 && keys[j + 1][0] <= t) j++; const a = keys[j], b = keys[j + 1]; list[i] = !b || t < a[0] ? k[j] : lerp(k[j], k[j + 1], (t - a[0]) / (b[0] - a[0] || 1)); }
      for (let round = 0; r > 0 && round < 2; round++) {
        const old = list; list = new Float32Array(n);
        for (let i = 0; i < n; i++) { let sum = 0; const w = min(r, i, n - 1 - i); for (let j = i - w; j <= i + w; j++) sum += old[j]; list[i] = sum / (2 * w + 1); }
      }
      this.at.push(list);
    }
  }
  get(t: number, c: number): number { const l = this.at[c], u = max(0, min(l.length - 1.001, t * STEPS)), i = floor(u); return lerp(l[i], l[i + 1], u - i); }
  speed(t: number, c: number): number { return (this.get(t + 0.05, c) - this.get(t - 0.05, c)) / 0.1; }
}

// ---------- Formen ----------
type Bit = [geo: BufferGeometry, color: number, x?: number, y?: number, z?: number, sx?: number, sy?: number, sz?: number, rx?: number, ry?: number, rz?: number];
export const G = {
  box: new BoxGeometry(1, 1, 1), ball: new SphereGeometry(1, 16, 12), cyl: new CylinderGeometry(1, 1, 1, 14), cone: new ConeGeometry(1, 1, 14), roof: new CylinderGeometry(1, 1, 1, 3).rotateX(PI / 2).rotateZ(PI), pyramid: new ConeGeometry(1, 1, 4).rotateY(PI / 4), ring: new TorusGeometry(1, 0.22, 10, 26), rock: new IcosahedronGeometry(1, 0), gem: new OctahedronGeometry(1), star: starGeo(), heart: heartGeo(),
};
const coat = (more: ConstructorParameters<typeof MeshPhongMaterial>[0] = {}) => new MeshPhongMaterial({ vertexColors: true, specular: 0x333333, shininess: 40, side: DoubleSide, ...more });
/** Viele bunte Grundformen zu einem Körper verschmelzen: ein Zeichenaufruf statt zwanzig */
export function solid(bits: Bit[], more?: ConstructorParameters<typeof MeshPhongMaterial>[0]): Mesh {
  const pos: number[] = [], normal: number[] = [], color: number[] = [], index: number[] = [], m = new Matrix4(), v = new Vector3(), nm = new Matrix4();
  for (const [geo, c, x = 0, y = 0, z = 0, sx = 1, sy = sx, sz = sx, rx = 0, ry = 0, rz = 0] of bits) {
    const from = pos.length / 3, p = geo.attributes.position, q = geo.attributes.normal, tint = new Color(c);
    m.compose(new Vector3(x, y, z), new Quaternion().setFromEuler(new Euler(rx, ry, rz)), new Vector3(sx, sy, sz)); nm.copy(m).invert().transpose();
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i).applyMatrix4(m); pos.push(v.x, v.y, v.z);
      v.fromBufferAttribute(q, i).transformDirection(nm); normal.push(v.x, v.y, v.z); color.push(tint.r, tint.g, tint.b);
    }
    if (geo.index) for (let i = 0; i < geo.index.count; i++) index.push(from + geo.index.getX(i)); else for (let i = 0; i < p.count; i++) index.push(from + i);
  }
  const geo = new BufferGeometry();
  geo.setAttribute("position", new BufferAttribute(new Float32Array(pos), 3)); geo.setAttribute("normal", new BufferAttribute(new Float32Array(normal), 3)); geo.setAttribute("color", new BufferAttribute(new Float32Array(color), 3)); geo.setIndex(index);
  return new Mesh(geo, coat(more));
}
/** Requisite. Beine und Arme bewegen sich von selbst, sobald sie läuft. */
export type Thing = Group & { userData: { legs?: Object3D[]; arms?: Object3D[]; head?: Object3D; tail?: Object3D; walker?: boolean; tall?: number } };
export const thing = (...parts: Object3D[]): Thing => { const g = new Group(); if (parts.length) g.add(...parts); return g as Thing; };
export const make = (bits: Bit[], more?: ConstructorParameters<typeof MeshPhongMaterial>[0]) => thing(solid(bits, more));
const INKY = 0x23262d, SKIN = [0xf4c9a4, 0x9b6440, 0xe5a878, 0xf7d7bb];

export type Beast = "cow" | "sheep" | "pig" | "cat" | "dog" | "duck" | "hen" | "rabbit" | "mouse" | "fox" | "horse" | "bear" | "frog" | "croc" | "hedgehog" | "bird" | "monkey" | "lion";
const BEASTS: Record<Beast, { c: number; b?: number; s: number; legs?: number; ears?: "up" | "long" | "round" | "flap"; snout?: number; beak?: number; tail?: "thin" | "bush" | "puff" | "curl"; extra?: "horn" | "wool" | "mane" | "spike" | "jaw" | "comb" }> = {
  cow: { c: 0xffffff, b: INKY, s: 1.5, ears: "flap", snout: 0xf5b5b5, tail: "thin", extra: "horn" }, sheep: { c: 0x4a4038, b: 0xfffaf0, s: 1.1, ears: "flap", extra: "wool", tail: "puff" }, pig: { c: 0xf7a8b8, s: 1.05, ears: "up", snout: 0xe77f95, tail: "curl" },
  cat: { c: 0xff9a3c, b: 0xffffff, s: 0.72, ears: "up", tail: "thin" }, dog: { c: 0xa86b3c, b: 0x6b3f20, s: 0.85, ears: "flap", snout: 0xe8c7a0, tail: "thin" }, duck: { c: 0xffd83a, s: 0.6, legs: 2, beak: 0xff8a1f, tail: "puff" }, hen: { c: 0xffffff, s: 0.65, legs: 2, beak: 0xffb21f, tail: "bush", extra: "comb" },
  rabbit: { c: 0xd9cfc4, s: 0.62, ears: "long", tail: "puff" }, mouse: { c: 0x9aa3ad, s: 0.45, ears: "round", tail: "thin" }, fox: { c: 0xf0762b, b: 0xffffff, s: 0.8, ears: "up", tail: "bush" }, horse: { c: 0x9a5b2e, b: 0x3e2415, s: 1.55, ears: "up", snout: 0xc89468, tail: "bush", extra: "mane" },
  bear: { c: 0x8a5a34, s: 1.4, ears: "round", snout: 0xd9ae82, tail: "puff" }, frog: { c: 0x4fbf4a, s: 0.55 }, croc: { c: 0x3f9e4d, s: 1.2, extra: "jaw", tail: "bush" }, hedgehog: { c: 0xd9b58a, b: 0x6a4a34, s: 0.55, extra: "spike" }, bird: { c: 0x3f8fe8, s: 0.45, legs: 2, beak: 0xffb21f, tail: "bush" }, monkey: { c: 0x8a5230, b: 0xf0c79a, s: 0.85, ears: "round", snout: 0xf0c79a, tail: "curl" }, lion: { c: 0xf2b441, b: 0xb5651d, s: 1.3, ears: "round", snout: 0xffe3b0, tail: "thin", extra: "mane" },
};
/** Kleines Tier, schaut nach rechts, Füße auf y = 0. Eine Kuh ist rund 130 hoch. */
export function beast(kind: Beast, tint?: number): Thing {
  const d = BEASTS[kind], c = tint ?? d.c, b = d.b ?? c, two = d.legs === 2, high = two ? 26 : kind === "croc" || kind === "hedgehog" || kind === "frog" ? 14 : 34, body: Bit[] = [], head: Bit[] = [], g = thing();
  const coatColor = d.extra === "wool" || d.extra === "spike" ? b : c;
  body.push([G.ball, coatColor, 0, high + 22, 0, kind === "croc" ? 62 : 42, 27, 25]);
  if (kind === "cow") for (const [x, y, z] of [[-14, 42, 19], [14, 26, 21], [-22, 24, -19], [12, 44, -17]]) body.push([G.ball, b, x, high - 12 + y, z, 14, 11, 7]);
  else if (d.b && !d.extra) body.push([G.ball, b, 12, high + 14, 0, 30, 18, 21]);
  if (d.extra === "wool") for (let i = 0; i < 16; i++) body.push([G.ball, b, 34 * cos(i * 2.4) * (0.5 + 0.5 * rnd(i)), high + 24 + 20 * sin(i * 1.7), 20 * sin(i * 2.4), 17]);
  if (d.extra === "spike") for (let i = 0; i < 26; i++) { const a = rnd(i) * PI - PI / 2, u = rnd(i, 1) * 1.9 - 1.2; body.push([G.cone, 0x4d3424, 34 * u - 4, high + 22 + 24 * cos(a), 24 * sin(a), 4, 20, 4, a, 0, 0.3]); }
  if (d.tail === "puff") body.push([G.ball, d.extra === "wool" ? b : 0xffffff === c ? 0xffffff : kind === "duck" ? c : 0xffffff, -42, high + 28, 0, 11]);
  if (d.tail === "curl") body.push([G.ring, c, -46, high + 32, 0, 9, 9, 9, 0, 0.4, 0]);
  const h = d.beak ? 24 : 25;
  head.push([G.ball, d.extra === "wool" ? c : c, 0, 0, 0, h, h * 0.95, h * 0.9]);
  if (d.extra === "mane" && kind === "lion") head.push([G.ball, b, -11, 0, 0, 22, 36, 34]);
  if (d.extra === "mane" && kind === "horse") for (let i = 0; i < 5; i++) head.push([G.ball, b, -18 - i * 5, 20 - i * 13, 0, 9, 13, 7]);
  if (d.snout) head.push([G.ball, d.snout, kind === "horse" ? 25 : 20, -8, 0, kind === "horse" ? 20 : 13, 11, 13]); else if (!d.beak && kind !== "frog" && kind !== "croc") head.push([G.ball, d.b && !d.extra ? b : c, 18, -7, 0, 12, 9, 11]);
  if (d.beak) head.push([G.cone, d.beak, h + 7, -3, 0, 8, 20, 9, 0, 0, -PI / 2]); else if (kind !== "croc") head.push([G.ball, kind === "pig" || kind === "cow" ? 0x9b4a5a : INKY, kind === "horse" ? 44 : 31, -4, 0, 4, 3.4, 5]);
  if (kind === "croc") head.push([G.box, c, 34, 0, 0, 62, 12, 30], [G.box, c, 34, -14, 0, 58, 9, 28, 0, 0, -0.22], ...[0, 1, 2, 3].flatMap((i): Bit[] => [[G.cone, 0xffffff, 18 + i * 13, -9, 12, 4, 9, 4, PI], [G.cone, 0xffffff, 18 + i * 13, -9, -12, 4, 9, 4, PI]]));
  for (const s of [-1, 1]) {
    head.push([G.ball, 0xffffff, 12, 8 + (kind === "frog" ? 12 : 0), s * 13, 8, 9, 7], [G.ball, INKY, 17, 8 + (kind === "frog" ? 12 : 0), s * 15, 4.6, 5.6, 4.6]);
    if (d.ears === "up") head.push([G.cone, c, -6, 27, s * 13, 9, 20, 7]);
    if (d.ears === "long") head.push([G.ball, c, -8, 40, s * 9, 7, 25, 5]);
    if (d.ears === "round") head.push([G.ball, c, -6, 21, s * 19, kind === "mouse" ? 14 : 9, kind === "mouse" ? 14 : 9, 5]);
    if (d.ears === "flap") head.push([G.ball, kind === "cow" ? INKY : b === 0xfffaf0 ? c : b, -7, 8, s * 26, 7, kind === "dog" ? 17 : 7, 12]);
    if (d.extra === "horn") head.push([G.cone, 0xe9dcc0, -2, 28, s * 12, 5, 15, 5]);
  }
  if (d.extra === "comb") head.push([G.ball, 0xe5322d, -2, 24, 0, 11, 8, 3], [G.ball, 0xe5322d, 20, -14, 0, 4, 8, 3]);
  const top = thing(solid(head)); top.position.set(two ? 30 : kind === "croc" ? 58 : 42, high + (two ? 48 : kind === "horse" ? 66 : kind === "croc" || kind === "frog" ? 26 : 44), 0);
  if (kind === "horse") body.push([G.cyl, c, 36, high + 44, 0, 15, 50, 13, 0, 0, -0.5]);
  g.add(solid(body), top);
  const legs = (two ? [[0, 11], [0, -11]] : [[24, 14], [-24, 14], [24, -14], [-24, -14]]).map(([x, z], i) => { const l = thing(solid([[G.cyl, d.beak ?? (kind === "cow" ? 0xffffff : c), 0, -high / 2, 0, two ? 3.5 : 7.5, high, two ? 3.5 : 7.5], [G.ball, d.beak ?? INKY, two ? 5 : 2, -high + 3, 0, two ? 9 : 9, 4, 8]])); l.position.set(x, high, z); l.userData.phase = i % 3 ? 0 : PI; return l; });
  g.add(...legs);
  if (d.tail === "thin" || d.tail === "bush") { const l = thing(solid(d.tail === "thin" ? [[G.cyl, c, -12, 12, 0, 3.5, 34, 3.5, 0, 0, 0.8], [G.ball, d.b ?? c, -25, 25, 0, 6]] : [[G.ball, kind === "hen" || kind === "bird" || kind === "croc" ? c : d.b && kind === "horse" ? b : c, kind === "croc" ? -34 : -18, kind === "croc" ? -8 : 6, 0, kind === "croc" ? 42 : 24, kind === "croc" ? 9 : 11, kind === "croc" ? 11 : 9, 0, 0, kind === "horse" ? 0.9 : kind === "croc" ? 0 : -0.5]])); l.position.set(kind === "croc" ? -50 : -36, high + 26, 0); g.add(l); g.userData.tail = l; }
  if (kind === "bird" || kind === "hen" || kind === "duck") { const arms = [1, -1].map((s) => { const l = thing(solid([[G.ball, new Color(c).multiplyScalar(0.85).getHex(), -6, 0, s * 12, 24, 5, 15]])); l.position.set(0, high + 28, s * 20); l.userData.side = s; return l; }); g.add(...arms); g.userData.wings = arms; }
  const outer = thing(g); g.scale.setScalar(d.s);
  Object.assign(outer.userData, { legs, head: top, tail: g.userData.tail, wings: g.userData.wings, walker: true, tall: (high + 78) * d.s });
  return outer;
}
export type Look = { skin?: number; hair?: number; hat?: "cap" | "helmet" | "straw" | "crown" | "police" | "pirate" | "cook"; hatColor?: number; dress?: boolean; mask?: boolean; big?: number };
/** Mensch, schaut nach rechts, rund 120 hoch */
export function person(shirt: number, look: Look = {}): Thing {
  const g = thing(), skin = SKIN[look.skin ?? 0], hair = look.hair ?? 0x5a3a22, hat = look.hatColor ?? shirt, pants = look.dress ? skin : 0x3b5b8c;
  const head: Bit[] = [[G.ball, skin, 0, 0, 0, 21, 22, 20], [G.ball, hair, -5, 6, 0, 21, 20, 21.5], [G.ball, skin, 20, -3, 0, 4]];
  for (const s of [-1, 1]) head.push([G.ball, INKY, 18, 3, s * 8, 3, 4, 3]);
  head.push([G.ball, 0xc2453d, 18.5, -9, 0, 3, 2.2, 6]);
  if (look.mask) head.push([G.box, INKY, 13, 3, 0, 14, 9, 38], [G.ball, 0xffffff, 20, 3, 8, 3.4], [G.ball, 0xffffff, 20, 3, -8, 3.4]);
  if (look.hat === "cap" || look.hat === "police") head.push([G.ball, hat, -2, 11, 0, 23, 15, 23], [G.box, look.hat === "police" ? INKY : hat, 20, 10, 0, 22, 4, 28]);
  if (look.hat === "helmet") head.push([G.ball, hat, -2, 7, 0, 25, 22, 25], [G.cyl, hat, 0, 6, 0, 30, 4, 28]);
  if (look.hat === "straw") head.push([G.cyl, 0xe9c46a, 0, 14, 0, 38, 4, 38], [G.cyl, 0xe9c46a, -1, 24, 0, 20, 18, 20]);
  if (look.hat === "crown") head.push([G.cyl, 0xffc400, -1, 22, 0, 16, 10, 16], ...[0, 1, 2, 3, 4].map((i): Bit => [G.cone, 0xffc400, 14 * cos(i * TAU / 5), 32, 14 * sin(i * TAU / 5), 5, 13, 5]));
  if (look.hat === "pirate") head.push([G.ball, INKY, -2, 17, 0, 22, 14, 34], [G.ball, 0xffffff, 16, 20, 0, 5]);
  if (look.hat === "cook") head.push([G.cyl, 0xffffff, -1, 22, 0, 17, 18, 17], [G.ball, 0xffffff, -1, 36, 0, 22, 14, 22]);
  const top = thing(solid(head)); top.position.y = 96;
  g.add(solid(look.dress ? [[G.cone, shirt, 0, 48, 0, 27, 62, 24]] : [[G.cyl, shirt, 0, 56, 0, 16, 38, 17], [G.ball, shirt, 0, 74, 0, 16, 8, 17], [G.ball, pants, 0, 38, 0, 16, 9, 17]]), top);
  const legs = [1, -1].map((s) => { const l = thing(solid([[G.cyl, pants, 0, -17, 0, 6.5, 34, 6.5], [G.ball, INKY, 4, -34, 0, 11, 5, 7]])); l.position.set(0, 38, s * 8.5); l.userData.phase = s > 0 ? 0 : PI; return l; });
  const arms = [1, -1].map((s) => { const l = thing(solid([[G.cyl, shirt, 0, -13, 0, 5.5, 28, 5.5], [G.ball, skin, 0, -30, 0, 7]])); l.position.set(0, 74, s * 21); l.userData.side = s; return l; });
  g.add(...legs, ...arms);
  const outer = thing(g); g.scale.setScalar(look.big ?? 1);
  Object.assign(outer.userData, { legs, arms, head: top, walker: true, tall: 128 * (look.big ?? 1) });
  return outer;
}
export const kid = (i: number) => person(PARTY[i % 7], { big: 0.8, skin: i % 4, hair: [0x5a3a22, 0xe8b84a, 0x23262d, 0xb5562a][i % 4], dress: i % 3 === 1 });

// ---------- Kulissen ----------
export const tree = (h = 260, fruit = 0): Thing => make([[G.cyl, 0x8a5a34, 0, h * 0.25, 0, h * 0.06, h * 0.5, h * 0.06], [G.ball, 0x3aa655, 0, h * 0.72, 0, h * 0.3], [G.ball, 0x4cb860, -h * 0.17, h * 0.58, h * 0.05, h * 0.21], [G.ball, 0x2f9a4c, h * 0.18, h * 0.6, 0, h * 0.22], ...(fruit ? Array.from({ length: 9 }, (_, i): Bit => [G.ball, fruit, h * 0.3 * cos(i * 2.4) * 0.9, h * (0.52 + 0.33 * rnd(i)), h * 0.24, h * 0.035]) : [])]);
export const house = (wall = 0xffe2a8, roof = 0xd8432f, w = 260, h = 180): Thing => make([[G.box, wall, 0, h / 2, 0, w, h, w * 0.7], [G.roof, roof, 0, h + w * 0.16, 0, w * 0.67, w * 0.33, w * 0.82], [G.box, 0x8a5230, 0, h * 0.27, w * 0.355, w * 0.2, h * 0.54, 6], ...[-1, 1].flatMap((s): Bit[] => [[G.box, 0xffffff, s * w * 0.32, h * 0.6, w * 0.352, w * 0.2, h * 0.3, 5], [G.box, 0x8fd3f5, s * w * 0.32, h * 0.6, w * 0.36, w * 0.16, h * 0.23, 5]]), [G.box, 0xa8523a, w * 0.26, h + w * 0.32, 0, w * 0.1, w * 0.2, w * 0.1]]);
export const barn = (): Thing => make([[G.box, 0xc23a2b, 0, 105, 0, 330, 210, 230], [G.roof, 0x6d5a4d, 0, 265, 0, 222, 112, 270], [G.box, 0xffffff, 0, 75, 116, 130, 150, 5], [G.box, 0x8c2b20, 0, 72, 119, 114, 140, 5], [G.box, 0xffffff, 0, 72, 122, 8, 160, 3, 0, 0, 0.65], [G.box, 0xffffff, 0, 72, 122, 8, 160, 3, 0, 0, -0.65], [G.box, 0xffffff, 0, 185, 117, 46, 40, 5]]);
/** Haus mit Zeichen am Giebel: Kreuz fürs Krankenhaus, Stern für die Polizei … */
export const station = (wall: number, roof: number, sign: "cross" | "star" | "heart" | "flame", color: number): Thing => make([[G.box, wall, 0, 120, 0, 360, 240, 200], [G.box, roof, 0, 248, 0, 390, 22, 226], [G.box, 0x3d4b57, 0, 70, 101, 90, 140, 5], ...[-125, 125].flatMap((x): Bit[] => [60, 160].map((y): Bit => [G.box, 0x8fd3f5, x, y + 20, 101, 60, 50, 5])), [G.cyl, 0xffffff, 0, 292, 60, 48, 12, 48, PI / 2], ...(sign === "cross" ? [[G.box, color, 0, 292, 70, 60, 20, 8], [G.box, color, 0, 292, 70, 20, 60, 8]] as Bit[] : [[sign === "star" ? G.star : sign === "heart" ? G.heart : G.cone, color, 0, 292, 70, 30, 30, 12]] as Bit[])]);
export const cone = (): Thing => make([[G.cone, 0xff6a1f, 0, 30, 0, 17, 60, 17], [G.cyl, 0xffffff, 0, 28, 0, 11, 11, 11], [G.box, 0xff6a1f, 0, 3, 0, 44, 6, 44]]);
export const crate = (c = 0xc98a4b): Thing => make([[G.box, c, 0, 30, 0, 60, 60, 60], [G.box, 0x8a5a34, 0, 30, 31, 60, 9, 3, 0, 0, 0.78], [G.box, 0x8a5a34, 0, 57, 31, 62, 8, 4], [G.box, 0x8a5a34, 0, 4, 31, 62, 8, 4]]);
export const gift = (c = 0xe5322d, r = 0xffd21f): Thing => make([[G.box, c, 0, 30, 0, 64, 60, 60], [G.box, r, 0, 30, 0, 12, 62, 62], [G.box, r, 0, 30, 0, 66, 62, 12], [G.ring, r, -12, 68, 0, 11, 11, 11, 0, 0.5, 0.5], [G.ring, r, 12, 68, 0, 11, 11, 11, 0, 0.5, -0.5]]);
export const bale = (): Thing => make([[G.cyl, 0xe9c25a, 0, 42, 0, 42, 62, 42, PI / 2], [G.ring, 0xc99a36, 0, 42, 32, 24, 24, 6], [G.ring, 0xc99a36, 0, 42, 32, 11, 11, 6]]);
export const rock = (s = 1, c = 0x8d8f96): Thing => make([[G.rock, c, 0, 34 * s, 0, 60 * s, 46 * s, 50 * s, 0.3, 0.7, 0], [G.rock, c, 38 * s, 18 * s, 14 * s, 30 * s, 24 * s, 30 * s, 1, 0.2, 0]]);
export const ball = (c = 0xe5322d, r = 24): Thing => { const g = make([[G.ball, c, 0, 0, 0, r], [G.ring, 0xffffff, 0, 0, 0, r * 0.86, r * 0.86, r * 0.6]]); g.userData.tall = r * 2; return g; };
export const flower = (c = 0xf56bb0, h = 80): Thing => make([[G.cyl, 0x3aa655, 0, h / 2, 0, 3.5, h, 3.5], [G.ball, 0x57b13f, 12, h * 0.35, 0, 14, 5, 6, 0, 0, 0.5], ...Array.from({ length: 6 }, (_, i): Bit => [G.ball, c, 15 * cos(i * TAU / 6), h + 15 * sin(i * TAU / 6), 0, 11, 11, 5]), [G.ball, 0xffd21f, 0, h, 4, 10, 10, 6]]);
export const sign = (c: number, shape: "stop" | "stripe" = "stop"): Thing => make([[G.cyl, 0x9aa3ad, 0, 70, 0, 4, 140, 4], ...(shape === "stop" ? [[G.cyl, c, 0, 160, 0, 34, 6, 34, PI / 2], [G.box, 0xffffff, 0, 160, 4, 44, 11, 4]] as Bit[] : [[G.box, c, 0, 160, 0, 80, 40, 5]] as Bit[])]);
/** Schranke oder Zaun: abwechselnd rot und weiß */
export const barrier = (w = 200): Thing => make([...Array.from({ length: 6 }, (_, i): Bit => [G.box, i % 2 ? 0xffffff : 0xe5322d, -w / 2 + (i + 0.5) * w / 6, 62, 0, w / 6, 20, 8]), [G.box, 0x7b838c, -w * 0.4, 31, 0, 8, 62, 8], [G.box, 0x7b838c, w * 0.4, 31, 0, 8, 62, 8]]);
export const fence = (n = 4): Thing => make([...Array.from({ length: n + 1 }, (_, i): Bit => [G.box, 0xb98a5a, (i - n / 2) * 60, 34, 0, 11, 68, 9]), [G.box, 0xcfa06c, 0, 50, 5, n * 60, 9, 5], [G.box, 0xcfa06c, 0, 26, 5, n * 60, 9, 5]]);
export const pond = (r = 150, c = 0x4db4ee): Thing => make([[G.cyl, c, 0, 5, 0, r, 6, r * 0.6], [G.ball, 0x57b13f, r * 0.4, 9, r * 0.15, 20, 3, 14], [G.ball, 0x57b13f, -r * 0.5, 9, -r * 0.1, 16, 3, 12]]);
export const raincloud = (c = 0x8a96a3): Thing => make([[G.ball, c, 0, 0, 0, 90, 58, 50], [G.ball, c, -85, -14, 0, 62, 42, 40], [G.ball, c, 85, -12, 0, 66, 44, 40]]);
/** Bogen über der Strecke, z. B. Ziel oder Tor */
export const gate = (c = 0xe5322d, w = 420, h = 330): Thing => make([[G.box, c, 0, h / 2, -w / 2, 22, h, 22], [G.box, c, 0, h / 2, w / 2, 22, h, 22], ...Array.from({ length: 14 }, (_, i): Bit => [G.box, (i + (i >> 3)) % 2 ? INKY : 0xffffff, 0, h - 12 + (i % 2) * 24, -w / 2 + (floor(i / 2) + 0.5) * w / 7, 14, 24, w / 7])]);
export const trophy = (): Thing => make([[G.cyl, 0xffc400, 0, 66, 0, 26, 40, 26], [G.ball, 0xffc400, 0, 46, 0, 26, 18, 26], [G.cyl, 0xffc400, 0, 24, 0, 6, 30, 6], [G.cyl, 0x8a5a34, 0, 7, 0, 24, 14, 24], [G.ring, 0xffc400, 30, 66, 0, 13], [G.ring, 0xffc400, -30, 66, 0, 13]]);
export const podium = (): Thing => make([[G.box, 0xffd21f, 0, 60, 0, 110, 120, 110], [G.box, 0xdfe4ea, -110, 40, 0, 110, 80, 110], [G.box, 0xd08a4a, 110, 28, 0, 110, 56, 110]]);
export const cake = (): Thing => make([[G.cyl, 0xf5b5d0, 0, 28, 0, 60, 56, 60], [G.cyl, 0xfffbe8, 0, 60, 0, 62, 12, 62], [G.cyl, 0xf5b5d0, 0, 84, 0, 38, 40, 38], [G.cyl, 0xfffbe8, 0, 106, 0, 40, 9, 40], ...[0, 1, 2, 3].flatMap((i): Bit[] => [[G.cyl, PARTY[i], 22 * cos(i * PI / 2), 124, 22 * sin(i * PI / 2), 4, 30, 4], [G.ball, 0xffb21f, 22 * cos(i * PI / 2), 144, 22 * sin(i * PI / 2), 5, 9, 5]])]);
export const chest = (): Thing => make([[G.box, 0x8a5230, 0, 34, 0, 120, 66, 76], [G.cyl, 0xa8683c, 0, 68, 0, 38, 120, 38, 0, 0, PI / 2], [G.box, 0xffc400, 0, 58, 40, 24, 30, 6], [G.box, 0xffc400, -46, 50, 0, 9, 100, 80], [G.box, 0xffc400, 46, 50, 0, 9, 100, 80]]);
export const island = (): Thing => make([[G.ball, 0xf0d28a, 0, 0, 0, 190, 50, 90], [G.cyl, 0xa8683c, 20, 120, 0, 11, 180, 11, 0, 0, -0.12], ...Array.from({ length: 6 }, (_, i): Bit => [G.ball, 0x3aa655, 32 + 62 * cos(i * TAU / 6), 205 - 12 * abs(cos(i * TAU / 6)), 44 * sin(i * TAU / 6), 66, 9, 20, 0, -i * TAU / 6, -0.25]), [G.ball, 0x6b3f20, 26, 196, 16, 12], [G.ball, 0x6b3f20, 42, 192, 14, 12]]);
export const tent = (c = 0xff8a1f): Thing => make([[G.roof, c, 0, 66, 0, 130, 132, 170], [G.cone, 0x5a3a22, 0, 45, 86, 34, 90, 3]]);
export const net = (c = 0xffffff): Thing => make([[G.box, 0xffffff, 0, 150, -130, 9, 9, 270], [G.box, 0xffffff, 0, 75, -262, 9, 150, 9], [G.box, 0xffffff, 0, 75, 2, 9, 150, 9], ...Array.from({ length: 8 }, (_, i): Bit => [G.box, c, 34, 75, -20 - i * 32, 2, 150, 2]), ...Array.from({ length: 5 }, (_, i): Bit => [G.box, c, 34, 15 + i * 32, -130, 2, 2, 264])]);
export const bridge = (w = 420): Thing => make([[G.box, 0xb98a5a, 0, 12, 0, w, 18, 260], ...[-1, 1].flatMap((s): Bit[] => [[G.box, 0x8a5a34, 0, 70, s * 126, w, 12, 9], ...[-0.45, -0.15, 0.15, 0.45].map((f): Bit => [G.box, 0x8a5a34, f * w, 42, s * 126, 11, 60, 9])])]);
export const river = (w = 240): Thing => make([[G.box, 0x4db4ee, 0, 4, -650, w, 4, 1900], [G.box, 0xbfe8ff, -w * 0.2, 7, -200, 9, 2, 90], [G.box, 0xbfe8ff, w * 0.2, 7, 90, 9, 2, 120], [G.box, 0xbfe8ff, 0, 7, -500, 9, 2, 140]]);

// ---------- Sprechblasen mit Zeichen, denn die Kinder lesen noch nicht ----------
export type Icon = "!" | "?" | "heart" | "star" | "zzz" | "note" | "fire" | "drop" | "ok" | "sad" | "food" | "sick" | "gift" | "home" | "cat";
function bubble(icon: Icon): Mesh {
  const c = document.createElement("canvas"), g = c.getContext("2d")!; c.width = c.height = 160;
  g.fillStyle = "#fff"; g.strokeStyle = "#23262d"; g.lineWidth = 7; g.lineJoin = g.lineCap = "round";
  g.beginPath(); g.arc(80, 68, 60, 0.75 * PI, 0.42 * PI + 0.0); g.lineTo(64, 154); g.closePath(); g.fill(); g.stroke();
  g.textAlign = "center"; g.textBaseline = "middle";
  const text = (s: string, color: string, size = 92) => { g.fillStyle = color; g.font = `900 ${size}px system-ui, sans-serif`; g.fillText(s, 80, 72); };
  const path = (d: string, color: string) => { g.save(); g.translate(40, 28); g.scale(80 / 24, 80 / 24); g.fillStyle = color; g.fill(new Path2D(d)); g.restore(); };
  const line = (d: string, color: string) => { g.save(); g.translate(40, 28); g.scale(80 / 24, 80 / 24); g.strokeStyle = color; g.lineWidth = 3; g.stroke(new Path2D(d)); g.restore(); };
  if (icon === "!") text("!", "#e5322d"); else if (icon === "?") text("?", "#2f7de0"); else if (icon === "zzz") text("Zz", "#5b3fc4", 62);
  else if (icon === "heart") path("M12 21C5 15 1 11 1 7a5.500 5.500 0 0 1 11-1.500A5.500 5.500 0 0 1 23 7c0 4-4 8-11 14z", "#e5322d");
  else if (icon === "star") path("M12 1l3.300 7 7.700.900-5.700 5.200 1.600 7.600L12 18l-6.900 3.700 1.600-7.600L1 8.900 8.700 8z", "#ffc400");
  else if (icon === "note") { path("M9 4l11-2v14a3.500 3 0 1 1-2.500-2.900V7L11.500 8v11a3.500 3 0 1 1-2.500-2.900z", "#23964a"); }
  else if (icon === "fire") { path("M12 1c1 5 7 7 7 14a7 7 0 0 1-14 0c0-3 2-5 3-7 1 2 2 3 3 3 1-3 0-6 1-10z", "#ff6a1f"); path("M12 13c1 2 3 3 3 5a3 3 0 0 1-6 0c0-2 2-3 3-5z", "#ffd21f"); }
  else if (icon === "drop") path("M12 1c4 6 8 10 8 14a8 8 0 0 1-16 0c0-4 4-8 8-14z", "#2f9fe0");
  else if (icon === "ok") line("M4 13l6 6L21 5", "#23964a");
  else if (icon === "sad" || icon === "sick") { path("M12 1a11 11 0 1 0 .01 0z", icon === "sick" ? "#9bd37a" : "#ffd21f"); path("M7.500 8a1.500 1.800 0 1 0 .01 0zM16.500 8a1.500 1.800 0 1 0 .01 0z", "#23262d"); g.save(); g.translate(40, 28); g.scale(80 / 24, 80 / 24); g.lineWidth = 1.8; g.strokeStyle = "#23262d"; g.stroke(new Path2D("M7 18c2.500-4 7.500-4 10 0")); g.restore(); }
  else if (icon === "food") { path("M12 7c4-4 10-1 9 6-1 6-5 10-7 10-1 0-1-.500-2-.500S11 23 10 23C8 23 4 19 3 13 2 6 8 3 12 7z", "#e5322d"); line("M12 6c0-2 1-4 3-5", "#8a5230"); }
  else if (icon === "gift") { path("M3 9h18v13H3z", "#e5322d"); path("M10 6h4v16h-4zM2 8h20v4H2z", "#ffd21f"); }
  else if (icon === "home") { path("M12 2L1 12h3v10h16V12h3z", "#2f7de0"); path("M9.500 14h5v8h-5z", "#fff"); }
  else if (icon === "cat") { path("M3 2l5 4h8l5-4v11a9 9 0 0 1-18 0z", "#ff8a1f"); path("M8 10a1.500 2 0 1 0 .01 0zM16 10a1.500 2 0 1 0 .01 0z", "#23262d"); }
  const m = new Mesh(new PlaneGeometry(1, 1).translate(0.1, 0.45, 0), new MeshBasicMaterial({ map: new CanvasTexture(c), transparent: true, depthTest: false }));
  m.renderOrder = 50;
  return m;
}

// ---------- Die Bühne ----------
type Point = Object3D | [x: number, y: number, z?: number] | ((t: number) => [number, number, number]);
type Put = { /** Größe */ s?: number; /** Blickrichtung am Anfang, 1 = rechts */ face?: number; /** dreht sich beim Bewegen nicht mit */ fix?: boolean; /** hüpft: Höhe */ hop?: number; /** Hüpfer je Sekunde */ beat?: number; /** rollt */ roll?: number; /** ohne Aufploppen */ hard?: boolean; /** Drehung um die Hochachse */ yaw?: number; /** verschwindet hier */ gone?: number; /** Neigung über die Zeit */ tilt?: (t: number) => number; soft?: number };
type Drive = { i?: number; s?: number; /** Höhe über dem Boden */ h?: (t: number) => number; job?: (t: number) => number; /** Neigung */ pitch?: (t: number) => number; roll?: (t: number) => number; mood?: (t: number) => Mood; /** Zeitspannen im Rückwärtsgang */ back?: [number, number][]; yaw?: number; soft?: number };
type Go = { i?: number; s?: number; /** Wohin die Figur auf dem Blatt schaut: 1 rechts, -1 links, 0 nach vorn */ face?: number; hop?: number; beat?: number; mood?: (t: number) => Mood; turn?: (t: number) => number; tilt?: (t: number) => number; lean?: (t: number) => number; size?: (t: number) => number; soft?: number };

export class Play {
  readonly root: Group;
  private readonly ticks: ((t: number, k: number) => void)[] = [];
  readonly drives = new Map<Object3D, (o: Object3D, t: number, k: number, home: { x: number; y: number }) => { way: number; job: number }>();
  readonly acts = new Map<number, Move>();
  constructor(readonly cast: Cast, /** Hauptfigur */ readonly star: number, /** Fahrzeug auf der Wiese */ readonly wheels: boolean, /** Boden */ readonly floor: number, readonly unit: number) { this.root = cast.place; }
  get hero(): Group { return this.cast.figures[this.star]; }
  each(f: (t: number, k: number) => void): void { this.ticks.push(f); }
  tick(t: number, k: number): void { for (const f of this.ticks) f(t, k); }

  /** Requisite auf die Bühne: [Sekunde, x, z, Höhe]. Ploppt zum ersten Zeitpunkt auf. */
  put<T extends Thing>(o: T, keys: Key[], q: Put = {}): T {
    const p = new Path(keys, 3, q.soft ?? 0.3), born = keys[0][0], u = o.userData, s = (q.s ?? 1) * this.unit * (this.wheels && u.walker ? 1.4 : 1), legs = u.legs ?? [], arms = u.arms ?? [], yaw0 = q.yaw ?? 0;
    let blot: Mesh | null = null;
    if (!this.wheels) { blot = new Mesh(new CircleGeometry(1, 20), new MeshBasicMaterial({ color: 0x10131a, transparent: true, depthWrite: false, opacity: 0.2 })); blot.renderOrder = -6; this.root.add(blot); }
    const yaws = this.facing(p, keys, q.face ?? 1, q.soft ?? 0.3);
    this.root.add(o);
    this.each((t, k) => {
      const age = t - born, pop = q.hard || born <= 0 ? 1 : age <= 0 ? 0 : min(1.12, ease(age / 0.3) * 1.12) - 0.12 * ease((age - 0.3) / 0.15), end = q.gone === undefined ? 1 : 1 - on(t, q.gone, q.gone + 0.35), v = hypot(p.speed(t, 0), p.speed(t, 1)) / this.unit;
      const step = min(1, v / 60), up = q.hop ? q.hop * abs(sin(t * PI * (q.beat ?? 2))) * (q.beat ? 1 : max(step, 0.001)) : u.walker ? 4 * step * abs(sin(t * 10)) : 0;
      o.visible = age >= 0 || q.hard === true;
      o.position.set(p.get(t, 0), this.floor + p.get(t, 2) + up * this.unit, p.get(t, 1)); o.scale.setScalar(max(1e-4, s * k * pop * end));
      o.rotation.set(0, q.fix || !u.walker ? yaw0 : yaws(t) + yaw0, q.tilt ? q.tilt(t) : 0);
      if (q.roll) o.rotation.z = -(p.get(t, 0) - keys[0][1]) / q.roll;
      for (const l of legs) l.rotation.z = 0.6 * step * sin(t * 10 + (l.userData.phase as number));
      const cheer = (u as { cheer?: [number, number][] }).cheer?.some(([a, b]) => t > a && t < b);
      for (const a of arms) { a.rotation.z = cheer ? PI - 0.3 + 0.35 * sin(t * 12) : -0.6 * step * sin(t * 10 + (a.userData.side as number > 0 ? 0 : PI)); a.rotation.x = cheer ? -0.35 * (a.userData.side as number) : 0; }
      if (cheer) o.position.y += 22 * abs(sin(t * 7)) * this.unit;
      for (const w of (u as { wings?: Object3D[] }).wings ?? []) w.rotation.x = -(w.userData.side as number) * (p.get(t, 2) > 12 ? 0.6 * sin(t * 18) : 0.9);
      if (u.head) u.head.rotation.z = 0.06 * sin(t * 2.3 + born);
      if (u.tail) u.tail.rotation.y = 0.5 * sin(t * (step ? 9 : 4) + born);
      if (blot) { const h = max(0, p.get(t, 2)) / this.unit; blot.position.set(o.position.x, this.floor, p.get(t, 1) - 3); blot.scale.set(max(1e-4, 34 * s * k * pop * end), 7 * s, 1); blot.visible = o.visible && !!u.walker && h < 60; }
    });
    return o;
  }
  /** Blick in Laufrichtung, im Stand bleibt der letzte */
  private facing(p: Path, keys: Key[], first: number, soft: number, back: [number, number][] = [], base = 0, hold = 0): (t: number) => number {
    const n = floor((keys[keys.length - 1][0] + 2) * STEPS) + 2, list = new Float32Array(n);
    let last = first < 0 ? PI : 0;
    for (let i = 0; i < n; i++) {
      const t = i / STEPS, x = p.speed(t, 0), z = p.speed(t, 1);
      if (hypot(x, z) > 25 && t > hold) { const r = back.some(([a, b]) => t >= a && t <= b), want = atan2(-z, x) + base, d = wrap(want - last); last += r && abs(d) > PI / 2 ? wrap(d + PI) : d; }
      list[i] = last;
    }
    const r = floor(max(0.12, soft) * STEPS), out = new Float32Array(n);
    for (let i = 0; i < n; i++) { let sum = 0; const w = min(r, i, n - 1 - i); for (let j = i - w; j <= i + w; j++) sum += list[j]; out[i] = sum / (2 * w + 1); }
    return (t) => { const u = max(0, min(n - 1.001, t * STEPS)), i = floor(u); return lerp(out[i], out[i + 1], u - i); };
  }
  /** Gemaltes Fahrzeug fährt: [Sekunde, x, z]. Beginnt dort, wo es auf dem Blatt steht. */
  drive(keys: Key[], q: Drive = {}): void {
    const i = q.i ?? this.star, fig = this.cast.figures[i], home = this.cast.homes[i], s = q.s ?? 0.5, all = [[0, home.x * s, 0], ...keys], p = new Path(all, 2, q.soft ?? 0.45), back = [...(q.back ?? []), ...short(all)], raw = this.facing.bind(this), near = hypot(all[1][1] - all[0][1], all[1][2]) < 420 ? all[1][0] + 0.3 : 0, turned = raw(p, all, 1, 0.4, back, 0, near), end = all[all.length - 1][0], from = end - min(3, (end - all[all.length - 2][0]) * 0.7), last = turned(from), rest = last - (abs(wrap(last)) > 2.4 ? wrap(last - PI) : wrap(last)), yaw = (t: number) => lerp(turned(t), rest, on(t, from, min(end, from + 1.2))), n = floor((all[all.length - 1][0] + 2) * STEPS) + 2, way = new Float32Array(n);
    for (let j = 1; j < n; j++) { const t = j / STEPS, d = hypot(p.get(t, 0) - p.get(t - 1 / STEPS, 0), p.get(t, 1) - p.get(t - 1 / STEPS, 1)); way[j] = way[j - 1] + (p.speed(t, 0) * Math.cos(yaw(t)) - p.speed(t, 1) * sin(yaw(t)) < 0 ? -d : d); }
    this.drives.set(fig, (o, t, k, at) => {
      if (q.mood) Object.assign(mood, q.mood(t));
      const h = q.h?.(t) ?? 0, w = max(0, min(n - 1, t * STEPS)), v = hypot(p.speed(t, 0), p.speed(t, 1));
      o.rotation.order = "YZX";
      o.position.set(lerp(at.x, p.get(t, 0), k), lerp(at.y, h + 4 + min(1, v / 200) * 2.5 * abs(sin(t * 17)), k), p.get(t, 1) * k);
      o.rotation.set((q.roll?.(t) ?? 0) * k, wrap(yaw(t) + (q.yaw ?? 0)) * k, wrap(q.pitch?.(t) ?? 0) * k); o.scale.setScalar(lerp(1, s, k));
      return { way: way[floor(w)] / s, job: q.job?.(t) ?? 0 };
    });
  }
  /** Gemalte Figur bewegt sich: [Sekunde, x, y, z], gemessen von ihrem Platz auf dem Blatt */
  go(keys: Key[], q: Go = {}): void {
    const i = q.i ?? this.star, home = this.cast.homes[i], all = keys[0][0] > 0 ? [[0, 0, 0, 0], ...keys] : keys, p = new Path(all, 3, q.soft ?? 0.35), face = q.face ?? 0, s = q.s ?? 0.55;
    const n = floor((all[all.length - 1][0] + 2) * STEPS) + 2, list = new Float32Array(n);
    let last = 0;
    for (let j = 0; j < n; j++) { const v = p.speed(j / STEPS, 0); if (abs(v) > 40) last = face ? (Math.sign(v) === face ? 0 : PI) : Math.sign(v) * 0.65; list[j] = last; }
    const r = 9, turn = (t: number) => { const c = floor(max(0, min(n - 1, t * STEPS))); let sum = 0, m = 0; for (let j = max(0, c - r); j <= min(n - 1, c + r); j++) { sum += list[j]; m++; } return sum / m; };
    this.acts.set(i, (o, t, k) => {
      if (q.mood) Object.assign(mood, q.mood(t));
      const v = min(1, hypot(p.speed(t, 0), p.speed(t, 1)) / 120), hop = q.hop ? q.hop * abs(sin(t * PI * (q.beat ?? 2))) * (q.beat ? 1 : v) : 0;
      if (mood.walk === undefined) mood.walk = v;
      o.position.set(home.x + k * p.get(t, 0), home.y + k * (p.get(t, 1) + hop), k * p.get(t, 2));
      o.rotation.set((q.lean?.(t) ?? 0) * k, k * (turn(t) + (q.turn?.(t) ?? 0)), k * (q.tilt?.(t) ?? 0)); o.scale.setScalar(lerp(1, s * (q.size?.(t) ?? 1), k * ease(t / 0.8 + 0.2)));
    });
  }
  /** Stelle an einer gemalten Figur: vor (dx), über (dy) und neben ihr (dz), dreht sich mit */
  at(dx: number, dy: number, dz = 0, i = this.star): (t: number) => [number, number, number] {
    const f = this.cast.figures[i];
    return () => { const c = cos(f.rotation.y), q = sin(f.rotation.y); return [f.position.x + dx * c + dz * q, f.position.y + dy, f.position.z - dx * q + dz * c]; };
  }
  /** Fährt oder fliegt mit: hängt zwischen a und b an der gemalten Figur */
  carry<T extends Thing>(o: T, dx: number, dy: number, a: number, b: number, q: { s?: number; dz?: number; yaw?: number; i?: number; tilt?: (t: number) => number } = {}): T {
    const f = this.cast.figures[q.i ?? this.star], at = this.at(dx, dy, q.dz, q.i ?? this.star), s = (q.s ?? 1) * this.unit * (this.wheels && o.userData.walker ? 1.4 : 1);
    this.root.add(o);
    this.each((t, k) => { o.visible = t > a && t < b; o.position.set(...at(t)); o.rotation.set(0, f.rotation.y + (q.yaw ?? 0), q.tilt?.(t) ?? 0); o.scale.setScalar(max(1e-4, k * s * on(t, a, a + (a > 0 ? 0.15 : 0.01)))); for (const l of o.userData.legs ?? []) l.rotation.z = 0; });
    return o;
  }
  /** Eigene Bewegung für eine gemalte Figur */
  act(i: number, f: Move): void { this.acts.set(i, f); }
  /** Noch einmal dieselbe gemalte Figur, etwa als Kind */
  twin(i = this.star): Thing { const [q] = twins(this.cast, i, 1), t = q.group as Thing; this.each(() => q.pose()); return t; }
  cheer(o: Thing, a: number, b: number): void { ((o.userData as { cheer?: [number, number][] }).cheer ??= []).push([a, b]); }
  where(p: Point, t: number): [number, number, number] { return typeof p === "function" ? p(t) : p instanceof Object3D ? [p.position.x, p.position.y, p.position.z] : [p[0], p[1] + this.floor, p[2] ?? 0]; }

  /** Sprechblase mit Zeichen. up: Höhe über der Figur */
  say(who: Point, icon: Icon, a: number, b: number, up?: number, dx = 0): void {
    const m = bubble(icon), h = up ?? (who instanceof Object3D ? ((who.userData.tall as number | undefined) ?? 120) * who.scale.x + 12 : 0);
    this.root.add(m);
    this.each((t, k) => { const [x, y, z] = this.where(who, t), s = who instanceof Object3D && up === undefined ? ((who.userData.tall as number | undefined) ?? 120) * this.unit * ((who.scale.x || 1) / this.unit) + 10 : h; m.visible = t > a && t < b; m.position.set(x + dx, y + s, z + 30); m.rotation.x = this.wheels ? -0.33 * k : 0; const q = during(t, a, b, 0.25); m.scale.setScalar(max(1e-4, k * 175 * this.unit * q * (1 + 0.05 * sin(t * 8)))); });
  }
  private swarm(kind: "smoke" | "drop" | "star" | "heart" | "leaf" | "snow" | "bubble" | "dirt" | "party" | "corn" | "coin", n: number, color?: number): Swarm {
    const m = (more: ConstructorParameters<typeof MeshPhongMaterial>[0]) => new MeshPhongMaterial(more);
    if (kind === "smoke") return new Swarm(this.root, new SphereGeometry(1, 10, 7), m({ color: color ?? 0xeef1f4, specular: 0, transparent: true, opacity: 0.8 }), n);
    if (kind === "bubble") return new Swarm(this.root, new SphereGeometry(1, 16, 12), m({ color: 0xbfe8ff, specular: 0xffffff, shininess: 120, transparent: true, opacity: 0.45, depthWrite: false }), n);
    if (kind === "drop") return new Swarm(this.root, new SphereGeometry(1, 8, 6), m({ color: color ?? 0x6fc8ff, transparent: true, opacity: 0.9 }), n);
    if (kind === "snow") return new Swarm(this.root, new SphereGeometry(1, 8, 6), m({ color: 0xffffff, emissive: 0x556677 }), n);
    if (kind === "dirt") return new Swarm(this.root, new OctahedronGeometry(1), m({ specular: 0 }), n, color ? [color] : [0x8a5a34, 0x6f4527, 0xa87445]);
    if (kind === "leaf") return new Swarm(this.root, new SphereGeometry(1, 8, 6).scale(1, 0.5, 0.2), m({ specular: 0 }), n, color ? [color] : [0x3aa655, 0x9bd32c, 0xffb21f]);
    if (kind === "corn") return new Swarm(this.root, new SphereGeometry(1, 8, 6), m({}), n, [color ?? 0xffd21f]);
    if (kind === "coin") return new Swarm(this.root, new CylinderGeometry(1, 1, 0.25, 14), m({ shininess: 90, emissive: 0x442d00 }), n, [0xffc400]);
    if (kind === "heart") return new Swarm(this.root, heartGeo(), m({ emissive: 0x220008 }), n, [0xe5322d, 0xf56bb0, 0xff6f91]);
    if (kind === "star") return new Swarm(this.root, starGeo(), m({ emissive: 0x554411, shininess: 80 }), n, color ? [color] : [0xffd21f, 0xfff1a0, 0xffb300]);
    return new Swarm(this.root, new BoxGeometry(1, 0.55, 0.08), m({ specular: 0x222222 }), n, PARTY);
  }
  /** Kleine Explosion: Sterne, Splitter, Wasser … */
  burst(at: Point, a: number, kind: Parameters<Play["swarm"]>[0] = "star", n = 26, power = 420, size = 20, color?: number): void {
    const s = this.swarm(kind, n, color), u = this.unit; let shown = true;
    this.each((t, k) => { const q = t - a; if (q < -0.1 || q > 1.8) { if (shown) for (let i = 0; i < n; i++) s.set(i, 0, 0, 0, 0); shown = false; return; } shown = true; const [x, y, z] = this.where(at, a); for (let i = 0; i < n; i++) { const w = rnd(i) * TAU, up = rnd(i, 1), v = power * u * (0.45 + 0.55 * rnd(i, 2)), live = q > 0 && q < 1.5 ? 1 - q / 1.5 : 0; s.set(i, x + cos(w) * v * q, y + (0.3 + up) * v * q - 420 * u * q * q, z + sin(w) * v * q * 0.7, k * size * u * live, q * 4 + i, q * 5, i); } });
  }
  /** Rauch, Dampf, Staub steigt auf */
  puff(at: Point, a: number, b: number, color?: number, size = 34, rise = 220, n = 18, wide = 50): void {
    const s = this.swarm("smoke", n, color), u = this.unit, T = 1.6;
    this.each((t, k) => { for (let i = 0; i < n; i++) { const born = a + ((i / n) * T) + T * floor((t - a - (i / n) * T) / T), q = (t - born) / T, live = born >= a && born < b && q >= 0 && q < 1; if (!live) { s.set(i, 0, 0, 0, 0); continue; } const [x, y, z] = this.where(at, born); s.set(i, x + (rnd(i) - 0.5) * 2 * wide * u * (0.4 + q), y + rise * u * q, z + (rnd(i, 1) - 0.5) * wide * u, k * size * u * (0.4 + q) * (1 - q * q)); } });
  }
  /** Feuer. grow: 0 bis 1 über die Zeit */
  fire(at: Point, r: number, h: number, grow: (t: number) => number, n = 16): void {
    const s = new Swarm(this.root, new ConeGeometry(1, 2.2, 9), new MeshBasicMaterial({ transparent: true, opacity: 0.92 }), n, [0xff5a1f, 0xff8a1f, 0xffd21f]), u = this.unit;
    this.each((t, k) => { const g = sat(grow(t)), [x, y, z] = this.where(at, t); for (let i = 0; i < n; i++) { const w = i * 2.4, d = r * u * Math.sqrt(i / n), q = h * u * (1 - 0.6 * i / n) * (0.75 + 0.3 * sin(t * 11 + i * 1.9)) * g; s.set(i, x + cos(w) * d, y + q * 0.5, z + sin(w) * d * 0.6 + 10, k * r * u * 0.42 * g, 0, 0, 0.12 * sin(t * 7 + i), k * q * 0.5); } });
  }
  /** Strahl von hier nach dort: Wasser, Beton, Körner */
  jet(from: Point, to: Point, a: number, b: number, kind: "drop" | "corn" | "dirt" | "star" | "snow" = "drop", size = 13, high = 120, color?: number, n = 60): void {
    const s = this.swarm(kind, n, color), T = 0.8, u = this.unit;
    this.each((t, k) => { for (let i = 0; i < n; i++) { const born = a + i / n * T + T * floor((t - a - i / n * T) / T), q = (t - born) / T; if (!(born >= a && born < b && q >= 0 && q < 1)) { s.set(i, 0, 0, 0, 0); continue; } const f = this.where(from, t), g = this.where(to, t), w = 26 * u * q; s.set(i, lerp(f[0], g[0], q) + (rnd(i) - 0.5) * w, lerp(f[1], g[1], q) + high * u * arc(q), lerp(f[2], g[2], q) + (rnd(i, 1) - 0.5) * w, k * size * u * (0.7 + 0.6 * q), i, q * 6, i); } });
  }
  /** Fällt vom Himmel */
  rain(kind: "drop" | "snow" | "party" | "leaf" | "star" | "heart" | "coin", a: number, b: number, n = 80, size = 12, box: [x: number, w: number, top: number, z?: number] = [0, 900, 800]): void {
    const s = this.swarm(kind, n), fast = kind === "drop" ? 900 : kind === "snow" ? 170 : 300, all = box[2], T = all / fast;
    this.each((t, k) => { for (let i = 0; i < n; i++) { const w = rnd(i, 4) * T, born = a + w + T * floor((t - a - w) / T), q = (t - born) / T; if (!(born >= a && born < b && q >= 0 && q < 1)) { s.set(i, 0, 0, 0, 0); continue; } s.set(i, box[0] + (rnd(i, 1) - 0.5) * 2 * box[1] + (kind === "drop" ? 0 : 34 * sin(t * 2 + i)), this.floor + all * (1 - q), (box[3] ?? 0) + (rnd(i, 2) - 0.5) * 420, k * size * this.unit, kind === "drop" ? 0 : t * 3 + i, kind === "drop" ? 0 : t * 2, i * (kind === "drop" ? 0 : 1), kind === "drop" ? k * size * 2.6 * this.unit : undefined); } });
  }
  /** Steigt aus jemandem auf */
  float(who: Point, kind: "heart" | "bubble" | "star" | "leaf", a: number, b: number, n = 10, size = 22, up = 130): void {
    const s = this.swarm(kind, n), T = 1.9, u = this.unit;
    this.each((t, k) => { for (let i = 0; i < n; i++) { const born = a + i / n * T + T * floor((t - a - i / n * T) / T), q = (t - born) / T; if (!(born >= a && born < b && q >= 0 && q < 1)) { s.set(i, 0, 0, 0, 0); continue; } const [x, y, z] = this.where(who, t); s.set(i, x + ((rnd(i) - 0.5) * 120 + 20 * sin(q * 7 + i)) * u, y + (up + 230 * q) * u, z + 40, k * size * u * min(1, q * 6) * (1 - on(q, 0.75, 1)), 0, 0.6 * sin(q * 6 + i), 0.2 * sin(q * 5 + i)); } });
  }
  /** Nacht: Himmel und Boden werden dunkel, die Figuren bleiben hell. Die Sonne geht unter, Sterne gehen auf. */
  night(a: number, b: number, dark = 0.72): void {
    const flat = (w: number, h: number) => { const m = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ color: 0x0b1440, transparent: true, opacity: 0, depthWrite: false })); m.renderOrder = -6; this.root.add(m); return m; }, list = [flat(14000, 9000)];
    if (this.wheels) { list[0].position.set(0, 0, -2020); list.push(flat(9000, 2560)); list[1].rotation.x = -PI / 2; list[1].position.set(0, 9, -760); } else list[0].position.z = -420;
    const stars = this.swarm("star", 34, 0xfff1a0), sun = this.cast.sun;
    this.each((t, k) => {
      const n = during(t, a, b, 1.2);
      for (const m of list) { m.material.opacity = dark * k * n; m.visible = n > 0.01; }
      for (let i = 0; i < stars.n; i++) stars.set(i, (rnd(i) - 0.5) * (this.wheels ? 4300 : 1900), this.wheels ? 900 + 900 * rnd(i, 1) : 60 + 560 * rnd(i, 1), this.wheels ? -1950 : -330, k * n * (this.wheels ? 26 : 13) * (0.7 + 0.5 * sin(t * 3 + i * 2)), 0, 0, i);
      if (sun !== undefined && sun >= 0) this.cast.figures[sun].position.y -= 1300 * n * k;
    });
  }
}

/** Kurze Stücke gegen die Blickrichtung fährt man rückwärts, statt zu wenden */
function short(keys: Key[]): [number, number][] {
  const out: [number, number][] = [];
  let way = 1;
  for (let i = 1; i < keys.length; i++) { const a = keys[i - 1], b = keys[i], dx = b[1] - a[1]; if (i === 1 && dx < 0) { out.push([a[0] - 0.4, b[0] + 0.4]); continue; } if (abs(dx) < 5 || abs(b[2] - a[2]) > abs(dx)) continue; if (Math.sign(dx) === way) continue; if (abs(dx) < 520 && abs(b[2] - a[2]) < 130) out.push([a[0] - 0.4, b[0] + 0.4]); else way = Math.sign(dx); }
  return out;
}
/** Teile, die auf Rädern fahren, brauchen eine Hauptfigur: Nummer in ACTORS */
export type Tell = (s: Play) => void;
export type Setup = { star: number; wheels?: boolean; floor?: number; unit?: number };
/** Baut aus einer Erzählung eine Nummer für den Zauberstab */
export function tale(at: Setup, name: string, long: number, tell: Tell): Show {
  let play: Play | null = null;
  const show: Show = {
    name, long,
    props: (c) => {
      const p = play = new Play(c, at.star, Boolean(at.wheels), at.floor ?? 0, at.unit ?? 1);
      tell(p);
      c.place.traverse((o) => { o.frustumCulled = false; if (o instanceof Mesh) { const m = o.material as Material; o.castShadow = o.receiveShadow = !m.transparent && !(m instanceof MeshBasicMaterial); } });
      return (t, k) => p.tick(t, k);
    },
  };
  if (at.wheels) show.own = (o, t, k, home) => play!.drives.get(o as Group)?.(o, t, k, home) ?? rest(o, k, home);
  show.act = (i) => play?.acts.get(i);
  return show;
}
/** Fahrzeug ohne eigenen Auftritt wartet abseits */
const rest = (o: Object3D, k: number, home: { x: number; y: number }) => { o.position.set(home.x, home.y, -300 * k); o.scale.setScalar(lerp(1, 0.5, k)); return { way: 0, job: 0 }; };
/** Arm, Leiter oder Mulde oben zwischen a und b */
export const lifted = (...spans: [number, number][]) => (t: number): number => { for (const [a, b] of spans) if (t > a && t < b + 1.3) return t < b ? min(2, t - a) : 2.7 + t - b; return 0; };
/** Bagger schaufelt zwischen a und b, sechs Sekunden je Schaufel */
export const digging = (a: number, b: number) => (t: number): number => t > a && t < b ? (t - a) % 6 : 0;
