// client/fire.ts — alle Flammen und Lichthöfe in einem Zeichenaufruf. Die Flamme entsteht im Shader, ohne Bilder
import * as THREE from "three";
import type { Uniforms } from "./scene";

const CAP = 420;

export class Fire {
  mesh: THREE.Mesh<THREE.InstancedBufferGeometry, THREE.ShaderMaterial>;
  private n = 0;
  private pos = new THREE.InstancedBufferAttribute(new Float32Array(CAP * 4), 4);
  private kind = new THREE.InstancedBufferAttribute(new Float32Array(CAP * 2), 2);

  constructor(u: Uniforms) {
    const g = new THREE.InstancedBufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0], 3));
    g.setIndex([0, 1, 2, 0, 2, 3]);
    g.setAttribute("iPos", this.pos); g.setAttribute("iKind", this.kind);
    this.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, uniforms: { uTime: u.uTime, uNight: u.uNight },
      // iKind.y: 0 Flamme (steht auf dem Punkt), 1 Lichthof (um den Punkt herum, etwas zur Kamera gerückt)
      vertexShader: `attribute vec4 iPos; attribute vec2 iKind; varying vec2 vU; varying vec2 vK;
        void main() {
          vU = position.xy; vK = iKind;
          vec4 p = viewMatrix * vec4(iPos.xyz, 1.);
          if (iKind.y < .5) p.xyz += vec3(position.x * iPos.w * .46, position.y * iPos.w * 1.35, iPos.w * .3);
          else p.xyz += vec3(position.x * iPos.w, (position.y * 2. - 1.) * iPos.w, iPos.w * .5);
          gl_Position = projectionMatrix * p;
        }`,
      fragmentShader: `varying vec2 vU; varying vec2 vK; uniform float uTime, uNight;
        void main() {
          if (vK.y > .5) {
            float r = length(vec2(vU.x, vU.y * 2. - 1.)), a = max(0., 1. - r);
            gl_FragColor = vec4(vec3(1., .46, .13) * a * a * (.17 + .15 * uNight), 0.);
            return;
          }
          float t = uTime * 1.3 + vK.x * 3.7, y = vU.y;
          float n = sin(y * 7. - t * 8. + vU.x * 2.) * .5 + sin(y * 13. - t * 13. + vK.x) * .3 + sin(vU.x * 5. + t * 5.) * .3;
          float w = pow(1. - y, .75) * smoothstep(-.12, .16, y) * (.78 + .2 * n);
          float d = 1. - abs(vU.x + n * .24 * y) / max(w, .001);
          float a = smoothstep(0., .5, d);
          if (a <= 0.) discard;
          vec3 c = mix(vec3(.95, .16, .02), vec3(1., .62, .12), smoothstep(.1, .55, d));
          c = mix(c, vec3(1., .95, .68), smoothstep(.45, .95, d) * (1. - y));
          gl_FragColor = vec4(c * a, a * .5 * (1. - y));
        }`,
    }));
    this.mesh.frustumCulled = false; this.mesh.renderOrder = 3;
  }
  begin(): void { this.n = 0; }
  add(x: number, y: number, z: number, size: number, seed: number, kind: 0 | 1): void {
    if (this.n >= CAP) return;
    this.pos.setXYZW(this.n, x, y, z, size);
    this.kind.setXY(this.n++, seed % 97, kind);
  }
  end(): void {
    this.mesh.geometry.instanceCount = this.n;
    this.mesh.visible = this.n > 0;
    for (const a of [this.pos, this.kind]) { a.clearUpdateRanges(); a.addUpdateRange(0, this.n * a.itemSize); a.needsUpdate = true; }
  }
}
