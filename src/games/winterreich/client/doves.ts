// client/doves.ts — weiße Tauben über dem Land, solange Friederikes Weltfrieden gilt. Ein Zeichenaufruf
import * as THREE from "three";

const N = 60;
export class Doves {
  private t = { value: 0 };
  private mesh: THREE.InstancedMesh;
  private m = new THREE.Matrix4(); private q = new THREE.Quaternion(); private e = new THREE.Euler(); private p = new THREE.Vector3(); private s = new THREE.Vector3();
  constructor(scene: THREE.Scene) {
    // Rumpf, Schwanz und zwei Flügel aus wenigen Dreiecken. w: wie weit außen am Flügel
    const v = [[0.3, 0.02, 0, 0], [-0.2, 0, 0.06, 0], [-0.2, 0, -0.06, 0], [0.3, 0.02, 0, 0], [-0.2, -0.05, 0, 0], [-0.2, 0.05, 0, 0], [-0.18, 0, 0, 0], [-0.4, 0, 0.1, 0], [-0.4, 0, -0.1, 0]];
    for (const k of [1, -1]) v.push([0.14, 0.02, 0.03 * k, 0], [-0.12, 0.02, 0.03 * k, 0], [0.02, 0, 0.26 * k, 0.5], [-0.12, 0.02, 0.03 * k, 0], [-0.1, 0, 0.26 * k, 0.5], [0.02, 0, 0.26 * k, 0.5], [0.02, 0, 0.26 * k, 0.5], [-0.1, 0, 0.26 * k, 0.5], [-0.14, 0, 0.55 * k, 1]);
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(v.flatMap((a) => a.slice(0, 3)), 3));
    g.setAttribute("w", new THREE.Float32BufferAttribute(v.map((a) => a[3]), 1));
    this.mesh = new THREE.InstancedMesh(g, new THREE.ShaderMaterial({
      uniforms: { uT: this.t }, side: THREE.DoubleSide,
      vertexShader: "attribute float w; uniform float uT; varying float vL; void main(){ float ph=instanceMatrix[3][0]*.0+float(gl_InstanceID)*1.7, f=sin(uT*10.+ph)*(.55+.45*sin(uT*.8+ph)); vec3 p=position; p.y+=w*f*.42; p.z*=1.-.22*w*abs(f); vL=.86+.14*f*w; gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(p,1.); }",
      fragmentShader: "varying float vL; void main(){ gl_FragColor=vec4(vec3(1.,.985,.94)*vL,1.); }",
    }), N);
    this.mesh.frustumCulled = false; this.mesh.visible = false; scene.add(this.mesh);
  }
  /** k: 0 weg, 1 alle da. Sie steigen von (x,z) auf und kreisen über dem Bild */
  draw(dt: number, k: number, x: number, z: number, span: number): void {
    this.mesh.visible = k > 0.01;
    if (!this.mesh.visible) return;
    const t = (this.t.value += dt);
    for (let i = 0; i < N; i++) {
      const u = (i * 0.618) % 1, dir = i % 3 ? 1 : -1, r = span * (0.12 + 0.62 * u) * (0.35 + 0.65 * k), a = i * 2.4 + (dir * t * (1.5 + u)) / Math.max(3, r) * 2.2;
      this.p.set(x + Math.cos(a) * r, 0.6 + (3.4 + 3 * ((i * 0.37) % 1)) * k + 0.35 * Math.sin(t * 0.9 + i), z + Math.sin(a) * r);
      this.mesh.setMatrixAt(i, this.m.compose(this.p, this.q.setFromEuler(this.e.set(0.28 * dir, -a - (dir * Math.PI) / 2, 0, "YXZ")), this.s.setScalar(0.62)));
    }
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}
