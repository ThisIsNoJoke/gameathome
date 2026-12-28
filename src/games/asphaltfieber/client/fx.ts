// src/games/asphaltfieber/client/fx.ts — Reifenrauch, Staub, Funken und Bremsspuren
import * as THREE from "three";
import { FINISH, type Light, PARS } from "./look";

const MAX = 360, SKID = 900;
export class Fx {
  readonly group = new THREE.Group();
  private p = new Float32Array(MAX * 4); private v = new Float32Array(MAX * 3); private life = new Float32Array(MAX * 2); private col = new Float32Array(MAX * 4); private at = 0; private pts: THREE.Points;
  private sp = new Float32Array(SKID * 12); private sa = new Float32Array(SKID * 4); private sk = 0; private skid: THREE.Mesh; private last = new Map<string, { x: number; y: number; z: number; w: number }>(); private dirty = false;
  constructor(light: Light) {
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(MAX * 3), 3)); g.setAttribute("aP", new THREE.BufferAttribute(this.p, 4)); g.setAttribute("aC", new THREE.BufferAttribute(this.col, 4));
    this.pts = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { ...light.uniforms, uH: { value: 600 } },
      vertexShader: `attribute vec4 aP, aC; varying vec4 vC; uniform float uH; void main(){ vC = aC; vec4 m = viewMatrix * vec4(aP.xyz, 1.); gl_Position = aC.a > .002 ? projectionMatrix * m : vec4(2., 2., 2., 1.); gl_PointSize = min(uH * aP.w / max(.4, -m.z), 420.); }`,
      fragmentShader: `${PARS} varying vec4 vC; void main(){ vec2 q = gl_PointCoord - .5; float r = length(q) * 2.; if (r > 1.) discard; bool spark = vC.r > 1.5; float a = spark ? 1. - r : (1. - r * r) * (.55 + .9 * texture2D(uNoise, gl_PointCoord * .35 + vC.rg).r); vec3 c = spark ? vC.rgb * 5. : vC.rgb * (uAmb + uSun * (.18 - q.y * .16)); gl_FragColor = vec4(c, clamp(a * vC.a, 0., 1.)); ${FINISH} }` }));
    this.pts.frustumCulled = false; this.pts.renderOrder = 9;
    const s = new THREE.BufferGeometry(), idx: number[] = []; for (let i = 0; i < SKID; i++) idx.push(i * 4, i * 4 + 1, i * 4 + 3, i * 4, i * 4 + 3, i * 4 + 2);
    s.setAttribute("position", new THREE.BufferAttribute(this.sp, 3)); s.setAttribute("aA", new THREE.BufferAttribute(this.sa, 1)); s.setIndex(idx);
    this.skid = new THREE.Mesh(s, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2, side: THREE.DoubleSide, vertexShader: `attribute float aA; varying float vA; void main(){ vA = aA; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`, fragmentShader: `varying float vA; void main(){ gl_FragColor = vec4(.006, .006, .007, vA); }` }));
    this.skid.frustumCulled = false; this.skid.renderOrder = 0; this.group.add(this.skid, this.pts);
  }
  private emit(x: number, y: number, z: number, vx: number, vy: number, vz: number, size: number, life: number, r: number, g: number, b: number, a: number): void {
    const i = this.at; this.at = (i + 1) % MAX; this.p.set([x, y, z, size], i * 4); this.v.set([vx, vy, vz], i * 3); this.life.set([life, life], i * 2); this.col.set([r, g, b, a], i * 4);
  }
  smoke(x: number, y: number, z: number, vx: number, vz: number, k: number): void { this.emit(x, y + 0.15, z, vx * 0.25 + (Math.random() - 0.5), 0.5 + Math.random() * 0.6, vz * 0.25 + (Math.random() - 0.5), 0.7, 0.9 + Math.random() * 0.5, 0.75, 0.76, 0.8, 0.28 * k); }
  dust(x: number, y: number, z: number, vx: number, vz: number, stone: boolean): void { this.emit(x, y + 0.1, z, vx * 0.35 + (Math.random() - 0.5) * 2, 0.8 + Math.random() * 1.6, vz * 0.35 + (Math.random() - 0.5) * 2, 0.8, 0.8 + Math.random() * 0.6, ...(stone ? [0.52, 0.45, 0.34] : [0.3, 0.27, 0.16]) as [number, number, number], 0.42); }
  spark(x: number, y: number, z: number, vx: number, vz: number): void { for (let i = 0; i < 12; i++) this.emit(x, y + 0.4, z, vx * 0.6 + (Math.random() - 0.5) * 7, 1 + Math.random() * 4, vz * 0.6 + (Math.random() - 0.5) * 7, 0.07, 0.25 + Math.random() * 0.35, 2, 1.1, 0.4, 1); }
  /** Reifenspur: key je Rad, strength 0 beendet sie */
  mark(key: string, x: number, y: number, z: number, nx: number, nz: number, strength: number): void {
    const l = this.last.get(key);
    if (strength <= 0.02) { if (l) this.last.delete(key); return; }
    if (l) { const d = Math.hypot(x - l.x, z - l.z); if (d < 0.45) return; if (d < 6) { const i = this.sk; this.sk = (i + 1) % SKID; const w = 0.13; this.sp.set([l.x - nx * w, l.y, l.z - nz * w, l.x + nx * w, l.y, l.z + nz * w, x - nx * w, y, z - nz * w, x + nx * w, y, z + nz * w], i * 12); this.sa.set([l.w, l.w, strength, strength], i * 4); this.dirty = true; } }
    this.last.set(key, { x, y, z, w: strength });
  }
  update(dt: number, h: number): void {
    for (let i = 0; i < MAX; i++) {
      if (this.life[i * 2] <= 0) { this.col[i * 4 + 3] = 0; continue; }
      this.life[i * 2] -= dt; const spark = this.col[i * 4] > 1.5, k = Math.exp(-dt * (spark ? 0.8 : 2.2));
      for (let q = 0; q < 3; q++) { this.v[i * 3 + q] *= k; this.p[i * 4 + q] += this.v[i * 3 + q] * dt; }
      if (spark) this.v[i * 3 + 1] -= 12 * dt; else { this.p[i * 4 + 3] += dt * 2.4; this.col[i * 4 + 3] *= Math.exp(-dt * 2.4); }
    }
    const a = this.pts.geometry.attributes; a.aP.needsUpdate = a.aC.needsUpdate = true; ((this.pts.material as THREE.ShaderMaterial).uniforms.uH as { value: number }).value = h * 1.1;
    if (this.dirty) { this.skid.geometry.attributes.position.needsUpdate = this.skid.geometry.attributes.aA.needsUpdate = true; this.dirty = false; }
  }
  dispose(): void { for (const m of [this.pts, this.skid]) { m.geometry.dispose(); (m.material as THREE.Material).dispose(); } this.group.removeFromParent(); }
}
