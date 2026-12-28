// client/rave.ts — das Fest im Dorf von Agamemnon: Discokugeln, Scheinwerfer, Laser, Boxentürme, Tanzfläche.
// Wird erst angelegt, wenn wirklich jemand feiert. Alles zusammen sind sieben Zeichenaufrufe.
import * as THREE from "three";
import type { Scene } from "./scene";

export const NEON = ["#ff2bd6", "#19f0ff", "#a6ff1f", "#8a4bff", "#ff7a1a", "#ff2a55"].map((c) => new THREE.Color(c));
const BLACK = new THREE.Color("#0b0b10"), GREY = new THREE.Color("#2a2b33"), CASE = new THREE.Color("#1c1d26"), WHITE = new THREE.Color("#ffffff");
const UP = new THREE.Vector3(0, 1, 0);

class Pile {
  n = 0;
  mesh: THREE.InstancedMesh;
  constructor(g: THREE.BufferGeometry, m: THREE.Material, private cap: number, order = 0) {
    this.mesh = new THREE.InstancedMesh(g, m, cap);
    this.mesh.setColorAt(0, WHITE); this.mesh.frustumCulled = false; this.mesh.count = 0; this.mesh.renderOrder = order;
  }
  add(m: THREE.Matrix4, c: THREE.Color): void { if (this.n < this.cap) { this.mesh.setMatrixAt(this.n, m); this.mesh.setColorAt(this.n++, c); } }
  end(): void { this.mesh.count = this.n; this.mesh.visible = this.n > 0; if (this.n) { this.mesh.instanceMatrix.needsUpdate = true; this.mesh.instanceColor!.needsUpdate = true; } this.n = 0; }
}

export class Rave {
  /** Schläge seit Beginn, treibt alles an */ beat = 0;
  /** 0 = Licht aus, 1 = volle Anlage */ power = 1;
  private time = { value: 0 };
  private balls: Pile; private rays: Pile; private floor: Pile; private solid: Pile; private cones: Pile; private glow: Pile; private pills: Pile;
  private m = new THREE.Matrix4(); private q = new THREE.Quaternion(); private p = new THREE.Vector3(); private s = new THREE.Vector3(); private d = new THREE.Vector3(); private e = new THREE.Euler(); private c = new THREE.Color();

  constructor(private scene: Scene) {
    const neon = (o: THREE.MeshBasicMaterialParameters = {}) => new THREE.MeshBasicMaterial({ toneMapped: false, ...o });
    // Spiegelkugel: jede Facette blitzt für sich auf
    this.balls = new Pile(new THREE.IcosahedronGeometry(1, 5), new THREE.ShaderMaterial({
      uniforms: { uT: this.time },
      vertexShader: "varying vec3 vP; varying vec3 vN; void main(){ vP=position; vN=normalize(mat3(instanceMatrix)*position); gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.); }",
      fragmentShader: `uniform float uT; varying vec3 vP; varying vec3 vN;
        float h(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
        void main(){
          vec3 n=normalize(vP); float lat=asin(clamp(n.y,-1.,1.))*6.4, row=floor(lat), ring=max(4.,floor(20.*cos((row+.5)/6.4))), lon=(atan(n.z,n.x)/6.2832+.5)*ring;
          vec2 f=vec2(fract(lon),fract(lat)); float gap=step(.09,f.x)*step(f.x,.91)*step(.09,f.y)*step(f.y,.91), r=h(vec2(floor(lon),row));
          float flash=pow(.5+.5*sin(uT*(1.5+r*3.)+r*40.),14.);
          vec3 hue=.5+.5*cos(6.2832*(r+uT*.08+vec3(0.,.33,.67)));
          vec3 c=mix(vec3(.10,.11,.16),vec3(.55,.6,.72),r*.7+.3*max(0.,vN.y))+hue*.35*r+mix(hue,vec3(1.),.6)*flash*2.2;
          gl_FragColor=vec4(c*mix(.12,1.,gap),1.);
        }`,
    }), 24);
    // Lichtkegel: Spitze oben, nach unten breiter und schwächer
    this.rays = new Pile(new THREE.CylinderGeometry(0.12, 1, 1, 10, 1, true).translate(0, -0.5, 0), new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
      vertexShader: "varying float vK; varying vec3 vC; void main(){ vK=-position.y; vC=instanceColor; gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.); }",
      fragmentShader: "varying float vK; varying vec3 vC; void main(){ gl_FragColor=vec4(vC*(.34-.26*vK),1.); }",
    }), 160, 3);
    this.floor = new Pile(new THREE.PlaneGeometry(0.93, 0.93).rotateX(-Math.PI / 2), neon({ transparent: true, opacity: 0.62, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }), 500, 1);
    this.solid = new Pile(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshLambertMaterial(), 260);
    this.cones = new Pile(new THREE.CylinderGeometry(1, 0.55, 0.3, 14).rotateX(Math.PI / 2), new THREE.MeshLambertMaterial(), 80);
    this.glow = new Pile(new THREE.BoxGeometry(1, 1, 1), neon(), 700);
    this.pills = new Pile(new THREE.CapsuleGeometry(0.5, 0.7, 4, 8), neon(), 160);
    for (const p of [this.balls, this.rays, this.floor, this.solid, this.cones, this.glow, this.pills]) scene.scene.add(p.mesh);
  }

  private put(to: Pile, c: THREE.Color, x: number, y: number, z: number, w: number, h: number, d: number, ry = 0, rx = 0, rz = 0): void {
    to.add(this.m.compose(this.p.set(x, y, z), this.q.setFromEuler(this.e.set(rx, ry, rz, "YXZ")), this.s.set(w, h, d)), c);
  }
  /** Strahl von a nach b, am Ende r breit */
  private ray(ax: number, ay: number, az: number, bx: number, by: number, bz: number, r: number, c: THREE.Color, k = 1): void {
    this.d.set(ax - bx, ay - by, az - bz); const l = this.d.length();
    this.rays.add(this.m.compose(this.p.set(ax, ay, az), this.q.setFromUnitVectors(UP, this.d.divideScalar(l)), this.s.set(r, l, r)), this.c.copy(c).multiplyScalar(k * this.power));
  }
  private ball(x: number, y: number, z: number, r: number): void {
    this.put(this.balls, WHITE, x, y, z, r, r, r, this.time.value * 0.7);
    this.put(this.solid, GREY, x, y + r + r * 1.2, z, 0.025, r * 2.4, 0.025);
  }

  /** Hauptbühne rund ums Rathaus */
  venue(x: number, z: number, size: number): void {
    const S = this.scene, B = this.beat, t = this.time.value, P = this.power, h = size / 2, pump = 1 - (B % 1), y0 = S.height(x, z), top = y0 + 5.6;
    this.ball(x, top, z, 1.05);
    if (P > 0) for (let k = 0; k < 14; k++) {
      const a = k * 0.449 + t * (k % 2 ? 0.55 : -0.38), d = h + 1.5 + 3.5 * (0.5 + 0.5 * Math.sin(t * 0.7 + k * 1.9)), bx = x + Math.cos(a) * d, bz = z + Math.sin(a) * d, c = (k + Math.floor(B / 8)) % 6;
      this.ray(x, top, z, bx, S.height(bx, bz), bz, 0.85, NEON[c]);
      if (k % 2 === 0) S.light(bx, bz, 3.6, 0.75 * P, NEON[c]);
    }
    // Tanzfläche, wechselt im Takt
    const R = Math.ceil(h + 3), step = Math.floor(B);
    for (let j = -R; j < R; j++) for (let i = -R; i < R; i++) {
      const fx = x + i + 0.5, fz = z + j + 0.5, far = Math.max(Math.abs(i + 0.5), Math.abs(j + 0.5));
      if (far < h || Math.hypot(i + 0.5, j + 0.5) > R + 0.4) continue;
      const v = (Math.abs(i * 7 + j * 13) + step * (1 + (Math.abs(i + j) % 2))) % 6, on = (i + j + step) & 1;
      this.put(this.floor, this.c.copy(NEON[v]).multiplyScalar((on ? 0.45 + 0.5 * pump : 0.13) * P + 0.03), fx, S.height(fx, fz) + 0.06, fz, 1, 1, 1);
    }
    // Vier Boxentürme, der Bass bewegt die Membranen
    for (let k = 0; k < 4; k++) {
      const a = [-1.02, -0.52, 2.09, 2.59][k], sx = x + Math.cos(a) * (h + 1.9) * 1.3, sz = z + Math.sin(a) * (h + 1.9) * 1.3, y = S.height(sx, sz), front = Math.PI / 4 - Math.sin(a - Math.PI / 4) * 0.35, ry = Math.PI / 2 - front; // Blick zum Publikum
      for (let q = 0; q < 3; q++) {
        const w = 1.15 - q * 0.12, yy = y + 0.5 + q * 0.98, push = 0.42 + (P ? 0.1 * pump * pump : 0);
        this.put(this.solid, CASE, sx, yy, sz, w, 0.95, 0.85, ry);
        this.put(this.cones, this.c.setRGB(0.5, 0.5, 0.56), sx + Math.cos(front) * push, yy, sz + Math.sin(front) * push, 0.36 + 0.05 * pump, 0.36 + 0.05 * pump, 0.4, ry);
        this.put(this.glow, this.c.copy(NEON[(k + q + step) % 6]).multiplyScalar(0.1 + P * (0.35 + 0.65 * pump)), sx + Math.cos(front) * 0.43, yy - 0.43, sz + Math.sin(front) * 0.43, w, 0.05, 0.04, ry);
      }
      // Laserfächer
      if (P > 0) for (let q = 0; q < 5; q++) {
        const la = a + (q - 2) * 0.24 + Math.sin(t * 0.9 + k) * 0.5, l = 11, up = 1.2 + 2.6 * (0.5 + 0.5 * Math.sin(t * 1.3 + k * 2));
        this.ray(sx, y + 3.1, sz, sx + Math.cos(la) * l, y + up, sz + Math.sin(la) * l, 0.05, NEON[k % 2 ? 2 : 0], 3);
      }
    }
    // Pult mit Reglern und Leuchtband
    const dx = x + h + 1.1, dz = z, dy = S.height(dx, dz);
    this.put(this.solid, BLACK, dx, dy + 0.45, dz, 0.6, 0.9, 2.2);
    for (let q = 0; q < 8; q++) { const e = 0.12 + 0.5 * Math.abs(Math.sin(B * 3.1 + q * 1.7)) * P; this.put(this.glow, NEON[(q + step) % 6], dx + 0.31, dy + 0.15 + e / 2, dz - 0.9 + q * 0.257, 0.03, e, 0.17); }
    for (const q of [-0.6, 0.6]) this.put(this.cones, GREY, dx, dy + 0.93, dz + q, 0.27, 0.27, 0.2, 0, Math.PI / 2);
    // Nebelmaschine
    if (P > 0 && Math.random() < 0.35) {
      const a = Math.random() * 6.28, c = NEON[(Math.random() * 6) | 0], d = h + 1 + Math.random() * 3.5, nx = x + Math.cos(a) * d, nz = z + Math.sin(a) * d;
      S.puff(nx, S.height(nx, nz) + 0.25, nz, { vx: Math.cos(a) * 0.4, vy: 0.12, vz: Math.sin(a) * 0.4, max: 3.4, size: 0.7, grow: 0.5, r: 0.3 + c.r * 0.3, g: 0.3 + c.g * 0.3, b: 0.34 + c.b * 0.3, a: 0.16 });
    }
  }

  /** Nebenfloor: kleine Kugel über jedem Haus, darunter farbiges Licht */
  annex(x: number, z: number, size: number, id: number): void {
    const S = this.scene, y = S.height(x, z) + 2.9, a = this.time.value * 0.9 + id, c = NEON[(id + Math.floor(this.beat / 4)) % 6];
    this.ball(x, y, z, 0.36);
    if (this.power <= 0) return;
    for (let k = 0; k < 3; k++) { const q = a + k * 2.094, d = size * 0.75, bx = x + Math.cos(q) * d, bz = z + Math.sin(q) * d; this.ray(x, y, z, bx, S.height(bx, bz), bz, 0.4, NEON[(id + k) % 6], 0.9); }
    S.light(x, z, size + 1.4, 0.6 * this.power, c);
  }

  /** Sonnenbrille, Irokese oder Kopfhörer, dazu Knicklichter. x y z = Mitte des Kopfs */
  dress(x: number, y: number, z: number, dir: number, id: number, dancing: boolean): void {
    const c = Math.cos(dir), s = Math.sin(dir), n = NEON[id % 6], n2 = NEON[(id * 5 + 2) % 6], at = (a: number, b: number): [number, number] => [x + c * a - s * b, z + s * a + c * b];
    const [gx, gz] = at(0.115, 0);
    this.put(this.solid, BLACK, gx, y + 0.02, gz, 0.045, 0.06, 0.24, -dir);
    const [lx, lz] = at(0.14, 0); this.put(this.glow, n2, lx, y + 0.045, lz, 0.012, 0.014, 0.24, -dir);
    if (id % 3 === 0) for (let k = 0; k < 4; k++) { const [hx, hz] = at(0.09 - k * 0.07, 0); this.put(this.glow, n, hx, y + 0.2 - Math.abs(k - 1) * 0.02, hz, 0.055, 0.17, 0.03, -dir); }
    else if (id % 3 === 1) { for (const b of [-0.135, 0.135]) { const [hx, hz] = at(0, b); this.put(this.glow, n, hx, y + 0.01, hz, 0.1, 0.11, 0.045, -dir); } this.put(this.solid, BLACK, x, y + 0.17, z, 0.05, 0.03, 0.29, -dir); }
    if (!dancing) return;
    for (const b of [-1, 1]) {
      const w = Math.sin(this.beat * Math.PI + (b > 0 ? 0 : 1.6) + id), [sx, sz] = at(0.14 + 0.08 * w, b * (0.27 + 0.06 * w));
      this.put(this.glow, b > 0 ? n : n2, sx, y + 0.24 + 0.13 * w, sz, 0.03, 0.27, 0.03, -dir, 0.5 * w * b, 0.5 * w);
    }
  }

  /** Bunte Pille schwebt überm Kopf und verschwindet darin, danach kreisen Farben. k läuft von 0 bis 1 */
  trip(x: number, y: number, z: number, id: number, k: number): void {
    const n = NEON[id % 6];
    if (k < 0.55) {
      const q = 1 - k / 0.55, yy = y + 0.25 + 0.75 * q, a = k * 9 + id;
      this.put(this.pills, n, x, yy, z, 0.17, 0.17, 0.17, a, 0, 0.7);
      this.put(this.pills, WHITE, x + 0.045 * Math.cos(a), yy - 0.06, z - 0.045 * Math.sin(a), 0.172, 0.12, 0.172, a, 0, 0.7);
    } else for (let q = 0; q < 6; q++) {
      const a = q * 1.047 + k * 14, r = 0.3 + (k - 0.55) * 0.9;
      this.put(this.glow, NEON[(q + id) % 6], x + Math.cos(a) * r, y + 0.12 + 0.12 * Math.sin(a * 2), z + Math.sin(a) * r, 0.06, 0.06, 0.06, a, a);
    }
  }

  end(dt: number): void {
    this.time.value += dt;
    for (const p of [this.balls, this.rays, this.floor, this.solid, this.cones, this.glow, this.pills]) p.end();
  }
}
