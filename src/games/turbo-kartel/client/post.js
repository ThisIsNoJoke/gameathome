// Nachbearbeitung für die Stufen mittel und hoch: Leuchten, Farbkurve und Randabdunklung.
// Das Leuchten entsteht in fünf kleinen Bildern (ab einem Viertel der Kantenlänge) und kommt erst im letzten
// Durchlauf dazu. So wird das große, geglättete Bild nur einmal beschrieben und einmal gelesen.
import * as THREE from "three";
import { FullScreenQuad } from "three/examples/jsm/postprocessing/Pass.js";
import { FINISH } from "./lite.js";

const LEVELS = 5;
const vertexShader = "varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }";
const pass = (uniforms, fragmentShader, extra = {}) => new FullScreenQuad(new THREE.ShaderMaterial({ uniforms, vertexShader, fragmentShader, depthTest: false, depthWrite: false, ...extra }));

export class Post {
  constructor(renderer, samples) {
    this.renderer = renderer;
    // 4 statt 8 Byte je Bildpunkt, wo der Grafikchip das kann
    const packed = renderer.extensions.has("EXT_color_buffer_float") ? { format: THREE.RGBFormat, type: THREE.UnsignedInt101111Type } : { type: THREE.HalfFloatType };
    this.target = new THREE.WebGLRenderTarget(4, 4, { ...packed, samples, resolveDepthBuffer: false });
    this.mips = Array.from({ length: LEVELS }, () => new THREE.WebGLRenderTarget(4, 4, { ...packed, depthBuffer: false }));
    const source = { map: { value: null }, texel: { value: new THREE.Vector2() } };
    // Nur Helles; helle Einzelpunkte zählen weniger, sonst funkelt das Leuchten
    this.bright = pass({ ...source }, `varying vec2 v; uniform sampler2D map; uniform vec2 texel;
      vec4 tap(vec2 o){ vec3 c = min(texture2D(map, v + o * texel).rgb, vec3(12.)); float l = max(c.r, max(c.g, c.b)); return vec4(c * smoothstep(.85, 1.35, l), 1.) / (1. + l); }
      void main(){ vec4 s = tap(vec2(-1.)) + tap(vec2(1.)) + tap(vec2(1., -1.)) + tap(vec2(-1., 1.)); gl_FragColor = vec4(s.rgb / s.a, 1.); }`);
    this.down = pass({ ...source }, `varying vec2 v; uniform sampler2D map; uniform vec2 texel;
      void main(){ vec3 c = texture2D(map, v).rgb * 4.; for (int i = 0; i < 4; i++) c += texture2D(map, v + (vec2(i & 1, i >> 1) * 2. - 1.) * texel).rgb; gl_FragColor = vec4(c / 8., 1.); }`);
    this.up = pass({ ...source }, `varying vec2 v; uniform sampler2D map; uniform vec2 texel;
      vec3 t(float x, float y){ return texture2D(map, v + vec2(x, y) * texel).rgb; }
      void main(){ gl_FragColor = vec4((t(-1., 0.) + t(1., 0.) + t(0., -1.) + t(0., 1.) + 2. * (t(-.5, .5) + t(.5, .5) + t(-.5, -.5) + t(.5, -.5))) / 12., 1.); }`,
      { transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor });
    this.last = pass({ map: { value: this.target.texture }, soft: { value: this.mips[0].texture }, power: { value: 0.4 } }, `varying vec2 v; uniform sampler2D map, soft; uniform float power;
      void main(){ vec2 e = v - .5; vec3 c = texture2D(map, v).rgb + texture2D(soft, v).rgb * power; c *= 1. - dot(e, e) * .5; gl_FragColor = vec4(c, 1.); ${FINISH}
        gl_FragColor.rgb += (fract(52.9829 * fract(dot(gl_FragCoord.xy, vec2(.06711, .00584)))) - .5) / 255.; }`); // Rasterung gegen Streifen im Himmel
  }

  set strength(v) { this.last.material.uniforms.power.value = v; }

  setSize(w, h) {
    this.target.setSize(w, h);
    this.mips.forEach((m, i) => m.setSize(Math.max(2, Math.ceil(w / (4 << i))), Math.max(2, Math.ceil(h / (4 << i)))));
  }

  draw(quad, from, to) {
    const { map, texel } = quad.material.uniforms;
    map.value = from.texture;
    texel.value.set(1 / from.width, 1 / from.height);
    this.renderer.setRenderTarget(to);
    quad.render(this.renderer);
  }

  /** scene zeichnet in this.target */
  render(scene) {
    const r = this.renderer, { mips } = this, clear = r.autoClear;
    scene(this.target);
    r.autoClear = false;
    this.draw(this.bright, this.target, mips[0]);
    for (let i = 1; i < LEVELS; i++) this.draw(this.down, mips[i - 1], mips[i]);
    for (let i = LEVELS - 1; i; i--) this.draw(this.up, mips[i], mips[i - 1]);
    r.setRenderTarget(null);
    this.last.render(r);
    r.autoClear = clear;
  }

  dispose() {
    for (const t of [this.target, ...this.mips]) t.dispose();
    for (const q of [this.bright, this.down, this.up, this.last]) { q.material.dispose(); q.dispose(); }
  }
}
