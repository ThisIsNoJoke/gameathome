// client/geo.ts — kleiner Baukasten: Grundformen zu einem Modell verschmelzen, Rundes bleibt weich.
// Jeder Eckpunkt trägt Farbe, Haut-Struktur, Leuchten und ein Körperteil (für Animationen im Shader).
import * as THREE from "three";
import type { Skin } from "./sculpt";

export const enum Part {
  Body = 0, LegA = 1, LegB = 2, Head = 3, Tail = 4, WingR = 5, WingL = 6, Claw = 7, Neck = 8, Whip = 9,
}
export type Opt = { /** Struktur der Haut: über 0 Fell, unter 0 Schuppen */ hide?: number; glow?: number; part?: Part; pivot?: [number, number, number]; rot?: [number, number, number]; s?: [number, number, number]; jitter?: number };

const c = new THREE.Color();
const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();

export class Model {
  private pos: number[] = [];
  private col: number[] = [];
  private mat: number[] = [];
  private part: number[] = [];
  private nrm: number[] = [];
  private idx: number[] = [];

  add(g: THREE.BufferGeometry, color: string, x = 0, y = 0, z = 0, o: Opt = {}): this {
    const flat = g.index ? g.toNonIndexed() : g;
    const p = flat.getAttribute("position") as THREE.BufferAttribute, nr = flat.getAttribute("normal") as THREE.BufferAttribute, nm = new THREE.Matrix3();
    e.set(...(o.rot ?? [0, 0, 0]));
    m.compose(new THREE.Vector3(x, y, z), q.setFromEuler(e), new THREE.Vector3(...(o.s ?? [1, 1, 1])));
    nm.getNormalMatrix(m);
    const v = new THREE.Vector3();
    c.set(color);
    let shade = 1;
    const first = this.pos.length / 3;
    for (let i = 0; i < p.count; i++) this.idx.push(first + i);
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i).applyMatrix4(m);
      if (o.jitter && i % 3 === 0) shade = 1 + (Math.sin(i * 12.9 + x * 7 + z * 3) * 0.5) * o.jitter;
      this.pos.push(v.x, v.y, v.z);
      this.col.push(c.r * shade, c.g * shade, c.b * shade);
      this.mat.push(o.hide ?? 0, o.glow ?? 0);
      v.fromBufferAttribute(nr, i).applyMatrix3(nm).normalize();
      this.nrm.push(v.x, v.y, v.z);
      const pv = o.pivot ?? [0, 0, 0];
      this.part.push(pv[0], pv[1], pv[2], o.part ? o.part + 0.98 : 0);
    }
    return this;
  }

  /** Gegossene Haut aus sculpt.ts */
  skin(s: Skin, hide: number): this {
    const first = this.pos.length / 3, n = s.pos.length / 3;
    for (const i of s.idx) this.idx.push(first + i);
    for (const [to, from] of [[this.pos, s.pos], [this.col, s.col], [this.nrm, s.nrm], [this.part, s.part]]) for (const v of from) to.push(v);
    for (let i = 0; i < n; i++) this.mat.push(hide, 0);
    return this;
  }
  /** Flächen aus fertigen Punkten, je drei ein Dreieck. Die Vorderseite zeigt zu face. */
  sheet(tris: number[][], color: string, face: number[], o: Opt = {}): this {
    const pos: number[] = [];
    for (let i = 0; i < tris.length; i += 3) {
      const [a, b, d] = [tris[i], tris[i + 1], tris[i + 2]], u = b.map((v, k) => v - a[k]), w = d.map((v, k) => v - a[k]);
      const out = (u[1] * w[2] - u[2] * w[1]) * face[0] + (u[2] * w[0] - u[0] * w[2]) * face[1] + (u[0] * w[1] - u[1] * w[0]) * face[2];
      pos.push(...a, ...(out < 0 ? d : b), ...(out < 0 ? b : d));
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals();
    return this.add(g, color, 0, 0, 0, o);
  }
  /** Gebogener Dorn oder Flosse: steht in Richtung up (Winkel in der x-y-Ebene), biegt sich um bend nach hinten */
  thorn(x: number, y: number, z: number, up: number, h: number, w: number, flat: number, bend: number, color: string, o: Opt = {}, lean = 0): this {
    const g = new THREE.ConeGeometry(w, h, 6, 4), p = g.getAttribute("position") as THREE.BufferAttribute;
    for (let i = 0; i < p.count; i++) { const t = p.getY(i) / h + 0.5; p.setX(i, p.getX(i) + bend * t * t * h); p.setY(i, p.getY(i) + h / 2); }
    g.computeVertexNormals();
    return this.add(g, color, x, y, z, { ...o, s: [1, 1, flat], rot: [lean, 0, up - Math.PI / 2] });
  }
  /** Stab zwischen zwei Punkten */
  rod(a: number[], b: number[], ra: number, rb: number, color: string, o: Opt = {}): this {
    const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), l = d.length(), t = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.divideScalar(l)));
    return this.add(new THREE.CylinderGeometry(rb, ra, l, 7, 5), color, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, { ...o, rot: [t.x, t.y, t.z] });
  }
  box(w: number, h: number, d: number, color: string, x: number, y: number, z: number, o?: Opt): this { return this.add(new THREE.BoxGeometry(w, h, d), color, x, y, z, o); }
  cyl(r0: number, r1: number, h: number, n: number, color: string, x: number, y: number, z: number, o?: Opt): this { return this.add(new THREE.CylinderGeometry(r0, r1, h, n), color, x, y, z, o); }
  cone(r: number, h: number, n: number, color: string, x: number, y: number, z: number, o?: Opt): this { return this.add(new THREE.ConeGeometry(r, h, n), color, x, y, z, o); }
  ball(r: number, color: string, x: number, y: number, z: number, o?: Opt): this { return this.add(new THREE.SphereGeometry(r, r < 0.07 ? 8 : 12, r < 0.07 ? 6 : 8), color, x, y, z, o); }
  rock(r: number, color: string, x: number, y: number, z: number, o?: Opt): this { return this.add(new THREE.DodecahedronGeometry(r, 0), color, x, y, z, o); }

  build(): THREE.BufferGeometry {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute("color", new THREE.Float32BufferAttribute(this.col, 3));
    g.setAttribute("aMat", new THREE.Float32BufferAttribute(this.mat, 2));
    g.setAttribute("aPart", new THREE.Float32BufferAttribute(this.part, 4));
    g.setAttribute("normal", new THREE.Float32BufferAttribute(this.nrm, 3));
    g.setIndex(this.idx);
    return g;
  }
}
