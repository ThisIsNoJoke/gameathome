// src/games/asphaltfieber/client/post.ts — Nachbearbeitung der Stufen „hoch“ und „ultra“: Leuchten, Verschattung, Bewegungsunschärfe, Objektiv
import * as THREE from "three";
import { clamp } from "../track";

const VERT = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`;
const pass = (f: string, u: Record<string, unknown>, d: Record<string, number> = {}) => new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: `varying vec2 vUv;\n${f}`, uniforms: Object.fromEntries(Object.entries(u).map(([k, value]) => [k, { value }])), defines: d, depthTest: false, depthWrite: false });
const V2 = () => new THREE.Vector2();

/** Abstand vor der Kamera aus dem Tiefenbild */
const DEPTH = `uniform highp sampler2D z; uniform vec2 nf; float eye(vec2 q){ float d = texture2D(z, q).r * 2. - 1.; return 2. * nf.x * nf.y / (nf.y + nf.x - d * (nf.y - nf.x)); }`;

/** Ein einziger ungültiger Punkt (NaN) würde beim Weichzeichnen große schwarze Flecken machen */
const CLEAN = `vec3 clean(vec3 c){ return c.r + c.g + c.b < 1e5 ? max(c, 0.) : vec3(0.); }`;

export class Post {
  /** Das Bild vor der Nachbearbeitung. Alpha 0: Auto, bleibt scharf */
  readonly main: THREE.WebGLRenderTarget;
  private half: THREE.WebGLRenderTarget[]; private ao: THREE.WebGLRenderTarget[] = []; private scene = new THREE.Scene(); private cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); private quad: THREE.Mesh;
  private down: THREE.ShaderMaterial; private blur: THREE.ShaderMaterial; private out: THREE.ShaderMaterial; private occ: THREE.ShaderMaterial; private soft: THREE.ShaderMaterial; private before = new THREE.Matrix4(); private fresh = true; private n = 0;
  constructor(readonly ultra: boolean) {
    const o = { type: THREE.HalfFloatType, depthBuffer: false };
    this.main = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4, stencilBuffer: true });
    if (ultra) { const d = new THREE.DepthTexture(4, 4, THREE.UnsignedInt248Type); d.format = THREE.DepthStencilFormat; this.main.depthTexture = d; this.ao = [0, 1].map(() => new THREE.WebGLRenderTarget(4, 4, { depthBuffer: false })); }
    this.half = Array.from({ length: ultra ? 4 : 2 }, () => new THREE.WebGLRenderTarget(4, 4, o));
    this.down = pass(`${CLEAN} uniform sampler2D t; uniform vec2 px; uniform float cut; void main(){ vec3 c = vec3(0.); for (int i = 0; i < 4; i++) { vec3 q = min(clean(texture2D(t, vUv + px * (vec2(i & 1, i >> 1) * 2. - 1.)).rgb), vec3(14.)); c += q / (1. + max(q.r, max(q.g, q.b))); } c *= .25; c = c / max(.05, 1. - max(c.r, max(c.g, c.b))); gl_FragColor = vec4(max(c - cut, 0.) * (cut > 0. ? .8 : 1.), 1.); }`, { t: null, px: V2(), cut: 1.15 });
    this.blur = pass(`uniform sampler2D t; uniform vec2 px; void main(){ vec3 c = texture2D(t, vUv).rgb * .227; c += (texture2D(t, vUv + px * 1.385).rgb + texture2D(t, vUv - px * 1.385).rgb) * .316; c += (texture2D(t, vUv + px * 3.231).rgb + texture2D(t, vUv - px * 3.231).rgb) * .0703; gl_FragColor = vec4(c, 1.); }`, { t: null, px: V2() });
    // Verschattung in Ecken und unter Autos: wie viel vom Umfeld ragt über die Fläche
    this.occ = pass(`${DEPTH} uniform vec2 px, fov; vec3 at(vec2 q){ float e = eye(q); return vec3((q * 2. - 1.) * fov * e, -e); }
      void main(){ vec3 p = at(vUv); if (-p.z > 70.) { gl_FragColor = vec4(1.); return; }
        vec3 a = at(vUv + vec2(px.x, 0.)) - p, b = p - at(vUv - vec2(px.x, 0.)), c = at(vUv + vec2(0., px.y)) - p, d = p - at(vUv - vec2(0., px.y));
        vec3 n = normalize(cross(abs(a.z) < abs(b.z) ? a : b, abs(c.z) < abs(d.z) ? c : d)); float turn = fract(52.9829 * fract(dot(gl_FragCoord.xy, vec2(.06711, .00584)))) * 6.283, sum = 0.;
        float R = .75, r = clamp(R / (fov.y * -p.z) * .5, px.y * 3., .16);
        for (int i = 0; i < 12; i++) { float k = (float(i) + .5) / 12., g = turn + float(i) * 2.39996; vec2 q = vUv + vec2(cos(g) * fov.y / fov.x, sin(g)) * r * sqrt(k); vec3 v = at(q) - p; float l = dot(v, v); sum += max(0., dot(v, n) - .012 * -p.z * .25 - .01) / (l + .02) * smoothstep(R * R * 2., 0., l) * .62; }
        gl_FragColor = vec4(vec3(clamp(1. - sum / 12. * 2.4, 0., 1.)), 1.); gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(1.), smoothstep(30., 70., -p.z)); }`, { z: null, nf: V2(), px: V2(), fov: V2() });
    this.soft = pass(`${DEPTH} uniform sampler2D t; uniform vec2 px; void main(){ float e = eye(vUv), s = 0., w = 0.; for (int y = -2; y < 2; y++) for (int x = -2; x < 2; x++) { vec2 q = vUv + (vec2(x, y) + .5) * px; float k = max(0., 1. - abs(eye(q) - e) / (.04 * e + .05)) + .001; s += texture2D(t, q).r * k; w += k; } gl_FragColor = vec4(vec3(s / w), 1.); }`, { t: null, z: null, nf: V2(), px: V2() });
    this.out = pass(`${CLEAN} uniform sampler2D t, g; uniform float k, time; uniform vec2 mid;
      #ifdef ULTRA
      ${DEPTH} uniform sampler2D ao, wide; uniform mat4 back; uniform vec2 px; uniform float shut;
      #endif
      float dither(vec2 q){ return fract(52.9829 * fract(dot(q, vec2(.06711, .00584)))); }
      void main(){ vec2 c0 = vUv - .5; vec3 c;
      #ifdef ULTRA
        vec4 m = texture2D(t, vUv); c = clean(m.rgb) * mix(1., texture2D(ao, vUv).r, .85);
        // Wohin ist dieser Punkt seit dem letzten Bild gewandert? Entlang dieses Wegs mitteln, die Autos auslassen
        vec4 was = back * vec4(vec3(vUv, texture2D(z, vUv).r) * 2. - 1., 1.); vec2 v = (vUv - (was.xy / was.w * .5 + .5)) * shut * m.a; float l = length(v); v *= min(1., .055 / max(l, 1e-5));
        if (l > px.x) { float n = dither(gl_FragCoord.xy), w = 1.; for (int i = 0; i < 10; i++) { vec2 q = vUv + v * ((float(i) + n) / 10. - .5); vec4 s = texture2D(t, q); s.rgb = clean(s.rgb) * mix(1., texture2D(ao, q).r, .85); c += s.rgb * s.a; w += s.a; } c /= w; }
        c += texture2D(g, vUv).rgb * .75 + texture2D(wide, vUv).rgb * .5;
      #else
        vec2 d = vUv - mid; float r = smoothstep(.16, .75, length(d * vec2(1., .8))) * k; c = clean(texture2D(t, vUv).rgb); if (r > .01) { float n = dither(gl_FragCoord.xy); for (int i = 1; i < 6; i++) c += clean(texture2D(t, vUv - d * r * .075 * (float(i) - .5 + n * .8) / 5.).rgb); c /= 6.; }
        c += texture2D(g, vUv).rgb;
      #endif
        c *= 1. - .3 * smoothstep(.35, .95, length(c0)); gl_FragColor = vec4(c, 1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
        float lum = dot(gl_FragColor.rgb, vec3(.3, .6, .1)); gl_FragColor.rgb += (fract(sin(dot(gl_FragCoord.xy + time, vec2(12.9898, 78.233))) * 43758.5453) - .5) * .028 * (1. - lum * .7);
      }`, { t: null, g: null, k: 0, time: 0, mid: new THREE.Vector2(0.5, 0.55), ...(ultra ? { z: null, nf: V2(), ao: null, wide: null, back: new THREE.Matrix4(), px: V2(), shut: 0 } : {}) }, ultra ? { ULTRA: 1 } : {});
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); this.quad.frustumCulled = false; this.scene.add(this.quad);
  }
  /** Kamera ist gesprungen: ein Bild lang nichts verwischen */
  cut(): void { this.fresh = true; }
  render(r: THREE.WebGLRenderer, scene: THREE.Scene, cam: THREE.PerspectiveCamera, w: number, h: number, speed: number, dt: number): void {
    const [b, c, wb, wc] = this.half, u = (m: THREE.ShaderMaterial) => m.uniforms;
    if (this.main.width !== w || this.main.height !== h) { this.main.setSize(w, h); b.setSize(w >> 2, h >> 2); c.setSize(w >> 2, h >> 2); wb?.setSize(w >> 4, h >> 4); wc?.setSize(w >> 4, h >> 4); for (const q of this.ao) q.setSize(w >> 1, h >> 1); }
    r.setRenderTarget(this.main); r.clear(); r.render(scene, cam);
    const run = (m: THREE.ShaderMaterial, to: THREE.WebGLRenderTarget | null) => { this.quad.material = m; r.setRenderTarget(to); r.render(this.scene, this.cam); };
    const smear = (a: THREE.WebGLRenderTarget, q: THREE.WebGLRenderTarget, times: number) => { for (let i = 0; i < times; i++) { const s = 1 + i * 1.6; u(this.blur).t.value = a.texture; u(this.blur).px.value.set(s / a.width, 0); run(this.blur, q); u(this.blur).t.value = q.texture; u(this.blur).px.value.set(0, s / a.height); run(this.blur, a); } };
    u(this.down).t.value = this.main.texture; u(this.down).px.value.set(1 / w, 1 / h); u(this.down).cut.value = 1.15; run(this.down, b);
    if (wb) { u(this.down).t.value = b.texture; u(this.down).px.value.set(4 / w, 4 / h); u(this.down).cut.value = 0; run(this.down, wb); smear(wb, wc, 2); }
    smear(b, c, wb ? 1 : 2);
    const o = u(this.out);
    if (this.ultra) {
      const z = this.main.depthTexture, th = Math.tan((cam.fov * Math.PI) / 360), now = new THREE.Matrix4().multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
      for (const m of [this.occ, this.soft, this.out]) { u(m).z.value = z; u(m).nf.value.set(cam.near, cam.far); }
      u(this.occ).px.value.set(1 / w, 1 / h); u(this.occ).fov.value.set(th * cam.aspect, th); run(this.occ, this.ao[0]); u(this.soft).t.value = this.ao[0].texture; u(this.soft).px.value.set(2 / w, 2 / h); run(this.soft, this.ao[1]);
      o.ao.value = this.ao[1].texture; o.wide.value = wb.texture; o.px.value.set(1 / w, 1 / h); o.back.value.copy(this.fresh ? now : this.before).multiply(now.clone().invert());
      o.shut.value = dt > 0 ? clamp((0.5 / 60 / dt) * 1.15, 0, 1) : 0; this.before.copy(now); this.fresh = false;
    }
    o.t.value = this.main.texture; o.g.value = b.texture; o.k.value = clamp((speed - 22) / 55, 0, 1); o.time.value = (this.n = (this.n + 1) % 97) * 7.3; run(this.out, null);
  }
  dispose(): void { this.main.depthTexture?.dispose(); for (const x of [this.main, ...this.half, ...this.ao, this.down, this.blur, this.occ, this.soft, this.out, this.quad.geometry]) x.dispose(); }
}
