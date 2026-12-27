// client/geo.ts — kleiner Baukasten: Grundformen zu einem Low-Poly-Modell verschmelzen.
// Jeder Eckpunkt trägt Farbe, Teamfarben-Anteil, Leuchten und ein Körperteil (für Animationen im Shader).
import * as THREE from "three";

export const enum Part {
  Body = 0, LegL = 1, LegR = 2, ArmR = 3, ArmL = 4, HoofA = 5, HoofB = 6, Lever = 7,
  CarryFood = 8, CarryWood = 9, CarryGold = 10, Axe = 11, Pick = 12, Hammer = 13, Basket = 14, Thrust = 15,
}
export type Opt = { team?: number; glow?: number; part?: Part; pivot?: [number, number, number]; rot?: [number, number, number]; s?: [number, number, number]; jitter?: number };

const c = new THREE.Color();
const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();

export class Model {
  private pos: number[] = [];
  private col: number[] = [];
  private mat: number[] = [];
  private part: number[] = [];

  add(g: THREE.BufferGeometry, color: string, x = 0, y = 0, z = 0, o: Opt = {}): this {
    const flat = g.index ? g.toNonIndexed() : g;
    const p = flat.getAttribute("position") as THREE.BufferAttribute;
    e.set(...(o.rot ?? [0, 0, 0]));
    m.compose(new THREE.Vector3(x, y, z), q.setFromEuler(e), new THREE.Vector3(...(o.s ?? [1, 1, 1])));
    const v = new THREE.Vector3();
    c.set(color);
    let shade = 1;
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i).applyMatrix4(m);
      if (o.jitter && i % 3 === 0) shade = 1 + (Math.sin(i * 12.9 + x * 7 + z * 3) * 0.5) * o.jitter;
      this.pos.push(v.x, v.y, v.z);
      this.col.push(c.r * shade, c.g * shade, c.b * shade);
      this.mat.push(o.team ?? 0, o.glow ?? 0);
      const pv = o.pivot ?? [0, 0, 0];
      this.part.push(pv[0], pv[1], pv[2], o.part ?? 0);
    }
    return this;
  }

  box(w: number, h: number, d: number, color: string, x: number, y: number, z: number, o?: Opt): this { return this.add(new THREE.BoxGeometry(w, h, d), color, x, y, z, o); }
  cyl(r0: number, r1: number, h: number, n: number, color: string, x: number, y: number, z: number, o?: Opt): this { return this.add(new THREE.CylinderGeometry(r0, r1, h, n), color, x, y, z, o); }
  cone(r: number, h: number, n: number, color: string, x: number, y: number, z: number, o?: Opt): this { return this.add(new THREE.ConeGeometry(r, h, n), color, x, y, z, o); }
  ball(r: number, color: string, x: number, y: number, z: number, o?: Opt): this { return this.add(new THREE.SphereGeometry(r, 7, 5), color, x, y, z, o); }
  rock(r: number, color: string, x: number, y: number, z: number, o?: Opt): this { return this.add(new THREE.DodecahedronGeometry(r, 0), color, x, y, z, o); }

  /** Satteldach, First entlang x */
  gable(len: number, wid: number, h: number, color: string, x: number, y: number, z: number, o?: Opt): this {
    const s = new THREE.Shape([new THREE.Vector2(-wid / 2, 0), new THREE.Vector2(wid / 2, 0), new THREE.Vector2(0, h)]);
    const g = new THREE.ExtrudeGeometry(s, { depth: len, bevelEnabled: false });
    g.translate(0, 0, -len / 2);
    g.rotateY(Math.PI / 2);
    return this.add(g, color, x, y, z, o);
  }

  /** Dach mit Überstand, Teamfarbe und dicker Schneehaube. dir=1 dreht den First auf z */
  roof(len: number, wid: number, h: number, color: string, x: number, y: number, z: number, dir = 0, snow = 0.62): this {
    const rot: [number, number, number] = [0, dir ? Math.PI / 2 : 0, 0];
    this.gable(len, wid, h, color, x, y, z, { rot, team: 1, jitter: 0.14 });
    const sh = h * snow;
    this.gable(len + 0.08, wid * snow + 0.1, sh + 0.09, "#f7fbff", x, y + h - sh, z, { rot });
    return this;
  }

  /** Fachwerkwand mit leuchtenden Fenstern */
  walls(w: number, h: number, d: number, color: string, x: number, y: number, z: number, beam = "#5a3a22"): this {
    this.box(w, h, d, color, x, y + h / 2, z);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) this.box(0.09, h, 0.09, beam, x + (sx * w) / 2, y + h / 2, z + (sz * d) / 2);
    this.box(w + 0.06, 0.08, d + 0.06, beam, x, y + h, z);
    this.box(w + 0.05, 0.07, d + 0.05, beam, x, y + h * 0.45, z);
    return this;
  }
  window(x: number, y: number, z: number, side: "x" | "z", s = 0.2): this {
    this.box(side === "x" ? 0.05 : s, s * 1.2, side === "x" ? s : 0.05, "#ffc85a", x, y, z, { glow: 0.9 });
    return this.box(side === "x" ? 0.09 : s + 0.08, 0.05, side === "x" ? s + 0.08 : 0.09, "#f7fbff", x, y - s * 0.68, z);
  }
  flag(x: number, y: number, z: number, h: number, s = 1): this {
    this.cyl(0.025, 0.03, h, 5, "#7a5836", x, y + h / 2, z);
    this.box(0.42 * s, 0.26 * s, 0.03, "#ffffff", x + 0.22 * s, y + h - 0.15 * s, z, { team: 1 });
    return this.ball(0.045, "#f4c542", x, y + h, z);
  }

  build(): THREE.BufferGeometry {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute("color", new THREE.Float32BufferAttribute(this.col, 3));
    g.setAttribute("aMat", new THREE.Float32BufferAttribute(this.mat, 2));
    g.setAttribute("aPart", new THREE.Float32BufferAttribute(this.part, 4));
    g.computeVertexNormals();
    return g;
  }
}
