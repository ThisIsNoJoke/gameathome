// client/geo.ts — kleiner Baukasten: Grundformen zu einem Modell verschmelzen, Rundes bleibt weich.
// Jeder Eckpunkt trägt Farbe, Teamfarben-Anteil, Leuchten und ein Körperteil (für Animationen im Shader).
import * as THREE from "three";

export const enum Part {
  Body = 0, LegA = 1, LegB = 2, Head = 3, Tail = 4,
}
export type Opt = { team?: number; glow?: number; part?: Part; pivot?: [number, number, number]; rot?: [number, number, number]; s?: [number, number, number]; jitter?: number };

const c = new THREE.Color();
const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();

export class Model {
  private pos: number[] = [];
  private col: number[] = [];
  private mat: number[] = [];
  private part: number[] = [];
  private nrm: number[] = [];

  add(g: THREE.BufferGeometry, color: string, x = 0, y = 0, z = 0, o: Opt = {}): this {
    const flat = g.index ? g.toNonIndexed() : g;
    const p = flat.getAttribute("position") as THREE.BufferAttribute, nr = flat.getAttribute("normal") as THREE.BufferAttribute, nm = new THREE.Matrix3();
    e.set(...(o.rot ?? [0, 0, 0]));
    m.compose(new THREE.Vector3(x, y, z), q.setFromEuler(e), new THREE.Vector3(...(o.s ?? [1, 1, 1])));
    nm.getNormalMatrix(m);
    const v = new THREE.Vector3();
    c.set(color);
    let shade = 1;
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i).applyMatrix4(m);
      if (o.jitter && i % 3 === 0) shade = 1 + (Math.sin(i * 12.9 + x * 7 + z * 3) * 0.5) * o.jitter;
      this.pos.push(v.x, v.y, v.z);
      this.col.push(c.r * shade, c.g * shade, c.b * shade);
      this.mat.push(o.team ?? 0, o.glow ?? 0);
      v.fromBufferAttribute(nr, i).applyMatrix3(nm).normalize();
      this.nrm.push(v.x, v.y, v.z);
      const pv = o.pivot ?? [0, 0, 0];
      this.part.push(pv[0], pv[1], pv[2], o.part ?? 0);
    }
    return this;
  }

  box(w: number, h: number, d: number, color: string, x: number, y: number, z: number, o?: Opt): this { return this.add(new THREE.BoxGeometry(w, h, d), color, x, y, z, o); }
  cyl(r0: number, r1: number, h: number, n: number, color: string, x: number, y: number, z: number, o?: Opt): this { return this.add(new THREE.CylinderGeometry(r0, r1, h, n), color, x, y, z, o); }
  cone(r: number, h: number, n: number, color: string, x: number, y: number, z: number, o?: Opt): this { return this.add(new THREE.ConeGeometry(r, h, n), color, x, y, z, o); }
  ball(r: number, color: string, x: number, y: number, z: number, o?: Opt): this { return this.add(new THREE.SphereGeometry(r, 14, 10), color, x, y, z, o); }
  rock(r: number, color: string, x: number, y: number, z: number, o?: Opt): this { return this.add(new THREE.DodecahedronGeometry(r, 0), color, x, y, z, o); }

  build(): THREE.BufferGeometry {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute("color", new THREE.Float32BufferAttribute(this.col, 3));
    g.setAttribute("aMat", new THREE.Float32BufferAttribute(this.mat, 2));
    g.setAttribute("aPart", new THREE.Float32BufferAttribute(this.part, 4));
    g.setAttribute("normal", new THREE.Float32BufferAttribute(this.nrm, 3));
    return g;
  }
}
