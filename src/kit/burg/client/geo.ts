// src/kit/burg/client/geo.ts — GEMEINSAM (Nashornalarm, Alte Mauern). Baukasten: Grundformen und gegossene Haut zu einem Modell verschmelzen.
// Blickrichtung ist +x, Boden ist y = 0, 1 Einheit = 1 Kachel. Jeder Eckpunkt trägt Farbe, Spielerfarbe, Leuchten und ein Körperteil für die Bewegung im Shader.
import * as THREE from "three";
import type { Skin } from "./sculpt";

export const enum Part {
  Body = 0, LegA = 1, LegB = 2, Head = 3, Tail = 4, WingR = 5, WingL = 6, Arm = 7, ArmOff = 8,
  /** Gebäude: dreht sich zum Ziel, dreht sich dauernd, rollt, schwebt, flackert */
  Turret = 20, Spin = 21, Roll = 22, Float = 23, Flame = 24,
}
export type Opt = { team?: number; glow?: number; part?: Part; pivot?: [number, number, number]; rot?: [number, number, number]; s?: [number, number, number]; /** Flächen leicht verschieden hell */ jitter?: number; /** Farbe zum oberen Ende hin */ top?: string };

const c = new THREE.Color(), c2 = new THREE.Color(), m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();

export class Model {
  private pos: number[] = []; private col: number[] = []; private mat: number[] = []; private part: number[] = []; private nrm: number[] = []; private idx: number[] = [];
  /** Gilt für alles, was danach kommt, solange nichts anderes angegeben ist */
  base: Opt = {};

  add(g: THREE.BufferGeometry, color: string, x = 0, y = 0, z = 0, opt: Opt = {}): this {
    const o = { ...this.base, ...opt }, flat = g.index ? g.toNonIndexed() : g, p = flat.getAttribute("position") as THREE.BufferAttribute, nr = flat.getAttribute("normal") as THREE.BufferAttribute, nm = new THREE.Matrix3();
    m.compose(new THREE.Vector3(x, y, z), q.setFromEuler(e.set(...(o.rot ?? [0, 0, 0]))), new THREE.Vector3(...(o.s ?? [1, 1, 1])));
    nm.getNormalMatrix(m); c.set(color); if (o.top) c2.set(o.top);
    const v = new THREE.Vector3(), first = this.pos.length / 3, pv = o.pivot ?? [0, 0, 0];
    let lo = 0, hi = 1, shade = 1;
    if (o.top) { lo = Infinity; hi = -Infinity; for (let i = 0; i < p.count; i++) { const h = p.getY(i); lo = Math.min(lo, h); hi = Math.max(hi, h); } }
    for (let i = 0; i < p.count; i++) {
      const t = o.top ? (p.getY(i) - lo) / (hi - lo || 1) : 0;
      v.fromBufferAttribute(p, i).applyMatrix4(m);
      if (o.jitter && i % 3 === 0) shade = 1 + Math.sin(i * 12.9 + x * 7 + z * 3 + y * 5) * 0.5 * o.jitter;
      this.idx.push(first + i); this.pos.push(v.x, v.y, v.z);
      this.col.push((c.r + (c2.r - c.r) * t) * shade, (c.g + (c2.g - c.g) * t) * shade, (c.b + (c2.b - c.b) * t) * shade);
      this.mat.push(o.team ?? 0, o.glow ?? 0);
      v.fromBufferAttribute(nr, i).applyMatrix3(nm).normalize();
      this.nrm.push(v.x, v.y, v.z); this.part.push(pv[0], pv[1], pv[2], o.part ? o.part + 0.98 : 0);
    }
    return this;
  }
  skin(s: Skin): this {
    const first = this.pos.length / 3, n = s.pos.length / 3;
    for (const i of s.idx) this.idx.push(first + i);
    for (const [to, from] of [[this.pos, s.pos], [this.col, s.col], [this.nrm, s.nrm], [this.part, s.part]]) for (const v of from) to.push(v);
    for (let i = 0; i < n; i++) this.mat.push(0, 0);
    return this;
  }
  box(w: number, h: number, d: number, color: string, x: number, y: number, z: number, o?: Opt): this { return this.add(new THREE.BoxGeometry(w, h, d), color, x, y, z, o); }
  /** Quader mit gebrochenen Kanten: wirkt gleich viel weniger nach Klotz */
  brick(w: number, h: number, d: number, color: string, x: number, y: number, z: number, o?: Opt, bevel = 0.05): this {
    const b = Math.min(bevel, w / 3, h / 3, d / 3), pts: THREE.Vector3[] = [];
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) for (const sz of [-1, 1]) for (let k = 0; k < 3; k++) pts.push(new THREE.Vector3((sx * w) / 2 - (k === 0 ? 0 : sx * b), (sy * h) / 2 - (k === 1 ? 0 : sy * b), (sz * d) / 2 - (k === 2 ? 0 : sz * b)));
    return this.add(hull(pts), color, x, y, z, o);
  }
  cyl(r0: number, r1: number, h: number, n: number, color: string, x: number, y: number, z: number, o?: Opt): this { return this.add(new THREE.CylinderGeometry(r0, r1, h, n), color, x, y, z, o); }
  cone(r: number, h: number, n: number, color: string, x: number, y: number, z: number, o?: Opt): this { return this.add(new THREE.ConeGeometry(r, h, n), color, x, y, z, o); }
  ball(r: number, color: string, x: number, y: number, z: number, o?: Opt): this { return this.add(new THREE.SphereGeometry(r, r < 0.09 ? 7 : 11, r < 0.09 ? 5 : 8), color, x, y, z, o); }
  rock(r: number, color: string, x: number, y: number, z: number, o?: Opt): this { return this.add(new THREE.DodecahedronGeometry(r, 0), color, x, y, z, o); }
  /** Stab zwischen zwei Punkten */
  rod(a: number[], b: number[], ra: number, rb: number, color: string, o: Opt = {}, n = 6): this {
    const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), l = d.length(), t = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.divideScalar(l)));
    return this.add(new THREE.CylinderGeometry(rb, ra, l, n), color, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, { ...o, rot: [t.x, t.y, t.z] });
  }
  /** Gebogenes Horn von a in Richtung dir, biegt sich nach bend */
  horn(a: number[], dir: number[], bend: number[], len: number, r: number, color: string, top: string, o: Opt = {}): this {
    const N = 5; let p = [...a], d = [...dir];
    for (let i = 0; i < N; i++) {
      const l = Math.hypot(...d), n = p.map((v, k) => v + (d[k] / l) * (len / N)), t = i / (N - 1);
      c.set(color).lerp(c2.set(top), t);
      this.rod(p, n, r * (1 - i / N), Math.max(0.006, r * (1 - (i + 1) / N)), "#" + c.getHexString(), o, 7);
      p = n; d = d.map((v, k) => v / l + bend[k] / N);
    }
    return this;
  }
  /** Satteldach, First entlang x, oder mit turn entlang z */
  roof(len: number, wid: number, h: number, color: string, x: number, y: number, z: number, o: Opt = {}, turn = false): this {
    const g = new THREE.ExtrudeGeometry(new THREE.Shape([new THREE.Vector2(-wid / 2, 0), new THREE.Vector2(wid / 2, 0), new THREE.Vector2(0, h)]), { depth: len, bevelEnabled: false });
    g.translate(0, 0, -len / 2); if (!turn) g.rotateY(Math.PI / 2);
    this.add(g, color, x, y, z, { ...o });
    // Ziegelreihen: jede steht ein Stück über die darunter
    const N = 4, a = Math.atan2(h, wid / 2), l = Math.hypot(h, wid / 2), hue = new THREE.Color();
    for (const s of [-1, 1]) for (let i = 0; i < N; i++) {
      const t = (i + 0.5) / N, across = s * (wid / 2) * (1 - t), up = h * t + 0.03, c1 = "#" + hue.set(color).multiplyScalar(i % 2 ? 0.8 : 0.64).getHexString();
      this.box(turn ? l / N + 0.03 : len + 0.06, 0.05, turn ? len + 0.06 : l / N + 0.03, c1, x + (turn ? across : 0), y + up, z + (turn ? 0 : across), { ...o, jitter: 0, rot: turn ? [0, 0, -s * (a - 0.07)] : [s * (a - 0.07), 0, 0] });
    }
    return this.box(turn ? 0.1 : len + 0.1, 0.08, turn ? len + 0.1 : 0.1, "#" + hue.set(color).multiplyScalar(0.5).getHexString(), x, y + h + 0.03, z, { ...o, jitter: 0 });
  }
  flag(x: number, y: number, z: number, h: number, s = 1): this { this.cyl(0.02, 0.028, h, 5, "#6b4a2c", x, y + h / 2, z); return this.box(0.4 * s, 0.24 * s, 0.025, "#ffffff", x + 0.21 * s, y + h - 0.14 * s, z, { team: 1 }); }
  build(): THREE.BufferGeometry {
    const g = new THREE.BufferGeometry(), set = (k: string, a: number[], n: number) => g.setAttribute(k, new THREE.Float32BufferAttribute(a, n));
    // Unten etwas dunkler: billiger Ersatz für Verdeckung
    for (let i = 0; i < this.col.length / 3; i++) { const k = 0.74 + 0.26 * Math.min(1, Math.max(0, this.pos[i * 3 + 1]) / 0.45); for (let j = 0; j < 3; j++) this.col[i * 3 + j] *= this.mat[i * 2 + 1] > 0 ? 1 : k; }
    set("position", this.pos, 3); set("color", this.col, 3); set("aMat", this.mat, 2); set("aPart", this.part, 4); set("normal", this.nrm, 3);
    g.setIndex(this.idx); g.computeBoundingSphere();
    return g;
  }
}
/** Konvexe Hülle weniger Punkte, mit flachen Flächen */
function hull(p: THREE.Vector3[]): THREE.BufferGeometry {
  const out: number[] = [], n = p.length, mid = p.reduce((s, v) => s.add(v), new THREE.Vector3()).divideScalar(n), seen = new Set<string>(), ab = new THREE.Vector3(), ac = new THREE.Vector3(), nr = new THREE.Vector3();
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) for (let k = j + 1; k < n; k++) {
    nr.crossVectors(ab.subVectors(p[j], p[i]), ac.subVectors(p[k], p[i])); if (nr.lengthSq() < 1e-12) continue;
    nr.normalize(); const d = nr.dot(p[i]); if (nr.dot(mid) > d) nr.negate();
    const D = nr.dot(p[i]); if (p.some((v) => nr.dot(v) > D + 1e-6)) continue;
    const key = [nr.x, nr.y, nr.z, D].map((v) => Math.round(v * 1000)).join(); if (seen.has(key)) continue; seen.add(key);
    // Alle Punkte dieser Fläche im Kreis ordnen und als Fächer ausgeben
    const on = p.filter((v) => Math.abs(nr.dot(v) - D) < 1e-6), o = on.reduce((s, v) => s.add(v), new THREE.Vector3()).divideScalar(on.length), u = on[0].clone().sub(o).normalize(), w = new THREE.Vector3().crossVectors(nr, u);
    on.sort((a, b) => Math.atan2(a.clone().sub(o).dot(w), a.clone().sub(o).dot(u)) - Math.atan2(b.clone().sub(o).dot(w), b.clone().sub(o).dot(u)));
    for (let t = 1; t < on.length - 1; t++) for (const v of [on[0], on[t], on[t + 1]]) out.push(v.x, v.y, v.z);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(out, 3)); g.computeVertexNormals(); return g;
}
