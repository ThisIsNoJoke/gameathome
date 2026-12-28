// src/games/asphaltfieber/client/stage.ts — Das Bild am Handy: Zeichner, Kamera, Autos, Qualitätsstufen, Nachbearbeitung
import * as THREE from "three";
import type { Car } from "../physics";
import { at, clamp, CURB, lerp, type Track, wrap } from "../track";
import { CarView, loadCar, type CarKit } from "./car";
import type { Drive, Pose } from "./drive";
import { Fx } from "./fx";
import { type Light, makeLight, skyMesh } from "./look";
import { makeWorld, type World } from "./world";

export type Level = "sparsam" | "mittel" | "hoch";
/** Bildpunkte in Millionen, mehr wird nie gerechnet */
const PIXELS: Record<Level, number> = { sparsam: 0.75, mittel: 1.35, hoch: 1.9 };
export const CAMS = ["Verfolger", "Nah", "Haube"] as const;

/** Nachbearbeitung der Stufe „hoch": Leuchten, Bewegungsunschärfe am Rand, Randabdunklung */
class Post {
  private a: THREE.WebGLRenderTarget; private b: THREE.WebGLRenderTarget; private c: THREE.WebGLRenderTarget; private scene = new THREE.Scene(); private cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); private quad: THREE.Mesh; private down: THREE.ShaderMaterial; private blur: THREE.ShaderMaterial; private out: THREE.ShaderMaterial;
  constructor() {
    const o = { type: THREE.HalfFloatType, depthBuffer: false }; this.a = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4, stencilBuffer: true }); this.b = new THREE.WebGLRenderTarget(4, 4, o); this.c = new THREE.WebGLRenderTarget(4, 4, o);
    const v = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`, m = (f: string, u: Record<string, THREE.IUniform>) => new THREE.ShaderMaterial({ vertexShader: v, fragmentShader: f, uniforms: u, depthTest: false, depthWrite: false });
    this.down = m(`varying vec2 vUv; uniform sampler2D t; uniform vec2 px; void main(){ vec3 c = vec3(0.); for (int i = 0; i < 4; i++) { vec3 q = min(texture2D(t, vUv + px * (vec2(i & 1, i >> 1) * 2. - 1.)).rgb, vec3(12.)); c += q / (1. + max(q.r, max(q.g, q.b))); } c *= .25; c = c / max(.05, 1. - max(c.r, max(c.g, c.b))); gl_FragColor = vec4(max(c - 1.15, 0.) * .8, 1.); }`, { t: { value: null }, px: { value: new THREE.Vector2() } });
    this.blur = m(`varying vec2 vUv; uniform sampler2D t; uniform vec2 px; void main(){ vec3 c = texture2D(t, vUv).rgb * .227; c += (texture2D(t, vUv + px * 1.385).rgb + texture2D(t, vUv - px * 1.385).rgb) * .316; c += (texture2D(t, vUv + px * 3.231).rgb + texture2D(t, vUv - px * 3.231).rgb) * .0703; gl_FragColor = vec4(c, 1.); }`, { t: { value: null }, px: { value: new THREE.Vector2() } });
    this.out = m(`varying vec2 vUv; uniform sampler2D t, g; uniform float k; uniform vec2 mid; void main(){ vec2 d = vUv - mid; float r = smoothstep(.16, .75, length(d * vec2(1., .8))) * k; vec3 c = texture2D(t, vUv).rgb; if (r > .01) { float n = fract(52.9829 * fract(dot(gl_FragCoord.xy, vec2(.06711, .00584)))); for (int i = 1; i < 6; i++) c += texture2D(t, vUv - d * r * .075 * (float(i) - .5 + n * .8) / 5.).rgb; c /= 6.; }
      c += texture2D(g, vUv).rgb; c *= 1. - .32 * smoothstep(.35, .95, length(vUv - .5)); gl_FragColor = vec4(c, 1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}`, { t: { value: null }, g: { value: null }, k: { value: 0 }, mid: { value: new THREE.Vector2(0.5, 0.55) } });
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); this.quad.frustumCulled = false; this.scene.add(this.quad);
  }
  render(r: THREE.WebGLRenderer, scene: THREE.Scene, cam: THREE.Camera, w: number, h: number, speed: number): void {
    if (this.a.width !== w || this.a.height !== h) { this.a.setSize(w, h); this.b.setSize(w >> 2, h >> 2); this.c.setSize(w >> 2, h >> 2); }
    r.setRenderTarget(this.a); r.clear(); r.render(scene, cam);
    const pass = (m: THREE.ShaderMaterial, to: THREE.WebGLRenderTarget | null) => { this.quad.material = m; r.setRenderTarget(to); r.render(this.scene, this.cam); };
    this.down.uniforms.t.value = this.a.texture; this.down.uniforms.px.value.set(1 / w, 1 / h); pass(this.down, this.b);
    for (let i = 0; i < 2; i++) { const s = 1 + i * 1.6; this.blur.uniforms.t.value = this.b.texture; this.blur.uniforms.px.value.set((s * 4) / w, 0); pass(this.blur, this.c); this.blur.uniforms.t.value = this.c.texture; this.blur.uniforms.px.value.set(0, (s * 4) / h); pass(this.blur, this.b); }
    this.out.uniforms.t.value = this.a.texture; this.out.uniforms.g.value = this.b.texture; this.out.uniforms.k.value = clamp((speed - 22) / 55, 0, 1); pass(this.out, null);
  }
  dispose(): void { for (const x of [this.a, this.b, this.c, this.down, this.blur, this.out, this.quad.geometry]) x.dispose(); }
}

type Body = { view: CarView; roll: number; pitch: number; u: number; r: number; ax: number; lit: number; y: number };
export class Stage {
  readonly renderer: THREE.WebGLRenderer; readonly scene = new THREE.Scene(); readonly cam = new THREE.PerspectiveCamera(52, 1, 0.12, 2600);
  /** Die Stufe „hoch“ war zu viel für dieses Gerät */
  onDrop: (() => void) | null = null;
  level: Level; cam3 = 0; fps = 60; scale = 1;
  private kit!: CarKit; private light: Light | null = null; private world: World | null = null; private track: Track | null = null; private bodies: Body[] = []; private fx: Fx | null = null; private post: Post | null = null; private job = 0; private made: Level | null = null;
  private yaw = 0; private camY = 0; private shake = 0; private w = 0; private h = 0; private seen = 0; private frames = 0; private slowFor = 0; private goodFor = 0; private turn = 0; private pose: Pose = { x: 0, z: 0, h: 0 }; private back = 5.9;
  constructor(canvas: HTMLCanvasElement, level: Level) {
    this.level = level;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, stencil: true, powerPreference: "high-performance" });
    this.renderer.toneMapping = THREE.CustomToneMapping; this.renderer.info.autoReset = false;
  }
  get ready(): boolean { return !!this.world; }

  setLevel(l: Level): void { this.level = l; this.scale = 1; this.w = 0; }
  private size(): void {
    const el = this.renderer.domElement, cw = el.clientWidth || innerWidth, ch = el.clientHeight || innerHeight, want = Math.min(devicePixelRatio || 1, Math.sqrt((PIXELS[this.level] * 1e6) / (cw * ch))) * this.scale, w = Math.round(cw * want), h = Math.round(ch * want);
    if (w === this.w && h === this.h) return;
    this.w = w; this.h = h; this.renderer.setPixelRatio(1); this.renderer.setSize(w, h, false); this.cam.aspect = w / h;
  }

  /** Lädt eine Strecke mit Autos; you < 0: niemand am Steuer */
  async load(track: Track, seats: { color: number }[], you: number): Promise<void> {
    const job = ++this.job;
    this.kit ??= await loadCar();
    if (job !== this.job) return;
    if (this.track !== track || !this.world || this.made !== this.level) {
      this.clear();
      const light = await makeLight(this.renderer, track.theme), detail = this.level === "sparsam" ? 0 : this.level === "mittel" ? 1 : 2, world = await makeWorld(track, light, detail);
      if (job !== this.job) { world.dispose(); light.dispose(); return; }
      this.light = light; this.track = track; this.world = world; this.made = this.level; this.renderer.toneMappingExposure = light.look.exposure;
      this.fx = new Fx(light); this.scene.add(world.group, skyMesh(light), this.fx.group);
      const sun = new THREE.DirectionalLight(new THREE.Color(...light.look.sun), 0.62); sun.position.copy(light.dir).multiplyScalar(100); this.scene.add(sun);
    }
    const light = this.light!; for (const b of this.bodies) b.view.dispose();
    this.bodies = seats.map((s, i) => { const view = new CarView(this.kit, light, s.color, i + 1, this.level !== "sparsam" && (i === you || this.level === "hoch")); this.scene.add(view.root); return { view, roll: 0, pitch: 0, u: 0, r: 0, ax: 0, lit: 1, y: 0 }; });
    this.yaw = track.h[0]; this.camY = track.y[0];
    // Alles vorab auf den Grafikchip, damit unterwegs nichts stockt
    this.size(); await this.renderer.compileAsync(this.scene, this.cam).catch(() => {});
  }
  paint(i: number, color: number): void { this.bodies[i]?.view.paint(color); }
  clear(): void {
    for (const b of this.bodies) b.view.dispose();
    this.bodies = []; this.fx?.dispose(); this.fx = null; this.world?.dispose(); this.world = null; this.light?.dispose(); this.light = null;
    for (const o of [...this.scene.children]) { if (o instanceof THREE.Mesh) { o.geometry.dispose(); (o.material as THREE.Material).dispose(); } o.removeFromParent(); }
  }

  private seat(b: Body, c: Car, p: Pose): void {
    const t = this.track!, a = wrap(p.h - t.h[c.i]), n = t.n, gs = (t.y[(c.i + 1) % n] - t.y[(c.i - 1 + n) % n]) / (2 * t.step), gd = at(t.bank, t, c.s);
    const sf = gs * Math.cos(a) - gd * Math.sin(a), sl = -gs * Math.sin(a) - gd * Math.cos(a), rough = c.off ? Math.sin(c.s * 1.7) * 0.018 * clamp(Math.abs(c.u) / 12, 0, 1) : 0;
    const f = new THREE.Vector3(Math.sin(p.h), sf, Math.cos(p.h)).normalize(), l = new THREE.Vector3(Math.cos(p.h), sl, -Math.sin(p.h)).normalize(), up = new THREE.Vector3().crossVectors(f, l).normalize(); l.crossVectors(up, f);
    b.y = at(t.y, t, c.s) + c.d * gd + rough + (Math.abs(c.d) > t.half + CURB ? -0.01 : 0.02);
    b.view.root.position.set(p.x, b.y, p.z); b.view.root.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(l, up, f));
  }

  /** Ein Bild. orbit: Kamerafahrt um das Auto (Start, Ziel) mit dieser Stelle 0 bis 1, sonst null. aside: Auto neben die Aufstellung rücken */
  frame(drive: Drive, dt: number, orbit: number | null, lamps: number, aside = false): void {
    const t = this.track, world = this.world, fx = this.fx; if (!t || !world || !fx) return;
    this.size(); this.watchSpeed(dt); this.turn += dt;
    const you = Math.max(0, drive.you), me = this.bodies[you];
    this.bodies.forEach((b, i) => {
      const c = drive.cars[i], p = drive.pose(i, this.pose); this.seat(b, c, p);
      if (dt > 0) { const ax = clamp((c.u - b.u) / dt, -18, 12), k = 1 - Math.exp(-dt * 9); b.u = c.u; b.ax += (ax - b.ax) * k; b.roll += (clamp(-c.u * c.r * 0.0021, -0.045, 0.045) - b.roll) * k; b.pitch += (clamp(-b.ax * 0.0019, -0.022, 0.03) - b.pitch) * k; }
      b.lit += (world.shadeAt(p.x, p.z) - b.lit) * Math.min(1, dt * 14);
      const dist = Math.hypot(p.x - this.cam.position.x, p.z - this.cam.position.z), low = this.level === "sparsam";
      b.view.setLod(i === you ? (low ? 1 : 0) : dist < (low ? 0 : this.level === "hoch" ? 14 : 8) ? 0 : dist < (low ? 26 : 45) ? 1 : 2);
      b.view.update({ roll: b.roll, pitch: b.pitch, steer: -c.st * (0.42 / (1 + (Math.abs(c.u) / 17) ** 1.55) + 0.02), travel: Math.abs(c.u) * dt, brake: c.in.brake > 0.1 && drive.time > 0 || drive.time < 0, lit: b.lit });
      if (dist < 90 && dt > 0) this.tyres(i, c, p, b, fx);
      if (drive.hits[i] > 2.2) { const s = Math.sign(c.d) || 1, q = b.view.root.position; if (dist < 80) fx.spark(q.x - Math.cos(p.h) * s, q.y, q.z + Math.sin(p.h) * s, Math.sin(p.h) * c.u, Math.cos(p.h) * c.u); if (i === you) this.shake = Math.min(1, this.shake + drive.hits[i] * 0.06); }
      drive.hits[i] = 0;
    });
    // ---------- Kamera ----------
    const c = drive.cars[you], p = drive.pose(you, this.pose), y = me.y, tall = this.cam.aspect < 1, sp = Math.abs(c.u), cam = this.cam;
    this.shake *= Math.exp(-dt * 5); const jit = (this.shake * 0.12 + (c.off ? 0.02 : 0) * clamp(sp / 20, 0, 1) + Math.max(0, sp - 55) * 0.00018), J = (k: number) => Math.sin(this.turn * k) * Math.cos(this.turn * k * 0.61 + 1) * jit;
    const slide = clamp(Math.atan2(c.v, Math.max(6, sp)), -0.5, 0.5); this.yaw += wrap(p.h + slide * 0.55 - this.yaw) * (1 - Math.exp(-dt * 7.5)); if (dt === 0 || drive.time < -COUNT) this.yaw = p.h;
    this.camY += (y - this.camY) * (1 - Math.exp(-dt * 12)); if (Math.abs(this.camY - y) > 3) this.camY = y;
    const sh = Math.sin(this.yaw), ch = Math.cos(this.yaw), root = me.view.root; root.visible = true; let fov = (tall ? 66 : 47) + clamp(sp * 0.16, 0, 13);
    if (orbit !== null) {
      const a = p.h + 2.55 - orbit * 2.35, r = lerp(5.6, 6.6, orbit) * (aside ? (tall ? 1.55 : 1.3) : 1), h = lerp(0.75, 1.7, orbit); fov = tall ? 62 : 40;
      cam.position.set(p.x + Math.sin(a) * r, y + h, p.z + Math.cos(a) * r); cam.lookAt(p.x, y + 0.62, p.z);
    } else if (this.cam3 === 2) {
      const q = new THREE.Vector3(0, 1.02, 0.62).applyQuaternion(root.quaternion).add(root.position); cam.position.copy(q); cam.position.y += J(41) * 0.5; root.visible = false; fov += 9;
      const f = new THREE.Vector3(c.st * -0.06, -0.035, 1).applyQuaternion(root.quaternion); cam.up.set(0, 1, 0).applyQuaternion(root.quaternion); cam.lookAt(q.add(f)); cam.up.set(0, 1, 0);
    } else {
      const near = this.cam3 === 1, want = (near ? 4.7 : 5.9) + clamp(me.ax * 0.045, -0.5, 0.55) + sp * 0.008; this.back += (want - this.back) * (1 - Math.exp(-dt * 5));
      const hgt = near ? 1.28 : 1.72, bx = p.x - sh * this.back, bz = p.z - ch * this.back; cam.position.set(bx + ch * J(37), this.camY + hgt + J(43), bz - sh * J(37));
      const s2 = c.s + 9, ahead = at(t.y, t, s2) - y; cam.lookAt(p.x + sh * 6, this.camY + (near ? 0.78 : 0.88) + ahead * 0.35, p.z + ch * 6); cam.rotateZ(clamp(-c.r * 0.022, -0.03, 0.03));
    }
    if (Math.abs(cam.fov - fov) > 0.02) cam.fov = orbit !== null ? fov : lerp(cam.fov, fov, 1 - Math.exp(-dt * 6)); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    if (aside) { cam.setViewOffset(this.w, this.h, tall ? 0 : this.w * 0.28, tall ? this.h * 0.28 : 0, this.w, this.h); } else if (cam.view) cam.clearViewOffset();
    world.lamps.value = lamps; world.update(cam.position, orbit === null ? sp : 0, new THREE.Vector3(Math.sin(p.h), 0, Math.cos(p.h)), this.turn); fx.update(dt, this.h / Math.tan((cam.fov * Math.PI) / 360) / 2);
    const r = this.renderer; r.info.reset();
    if (this.level === "hoch") { this.post ??= new Post(); this.post.render(r, this.scene, cam, this.w, this.h, orbit === null ? sp : 0); } else { r.setRenderTarget(null); r.render(this.scene, cam); }
  }
  private tyres(i: number, c: Car, p: Pose, b: Body, fx: Fx): void {
    const sh = Math.sin(p.h), ch = Math.cos(p.h), wx = sh * c.u + ch * c.v, wz = ch * c.u - sh * c.v, sp = Math.abs(c.u);
    for (const sd of [-1, 1]) {
      const x = p.x - sh * 1.31 + ch * 0.98 * sd, z = p.z - ch * 1.31 - sh * 0.98 * sd, s = c.off ? 0 : clamp((c.slip - 0.22) * 1.4, 0, 0.75);
      fx.mark(`${i}${sd}`, x, b.y + 0.012 + sd * c.d * 0, z, ch, -sh, s);
      if (s > 0.12 && Math.random() < s * 0.7) fx.smoke(x, b.y, z, wx, wz, s);
      if (c.off && sp > 7 && Math.random() < 0.35) fx.dust(x, b.y, z, wx, wz, Math.abs(c.d) < (c.d > 0 ? this.track!.right : this.track!.left)[c.i] * 0.8);
    }
  }
  /** Zu langsam: weniger Bildpunkte, später eine Stufe tiefer. Läuft es lange rund, wird es wieder schärfer */
  private watchSpeed(dt: number): void {
    if (dt <= 0 || dt > 0.3) return;
    this.seen += dt; this.frames++;
    if (this.seen < 1) return;
    this.fps = this.frames / this.seen; this.seen = this.frames = 0;
    const drop = () => { this.setLevel("mittel"); this.made = "mittel"; this.onDrop?.(); };
    if (this.fps >= 50) { this.slowFor = 0; if (this.fps > 57 && ++this.goodFor > 12 && this.scale < 1) { this.scale = Math.min(1, this.scale * 1.08); this.goodFor = 0; } return; }
    this.goodFor = 0;
    if (++this.slowFor < 2) return;
    this.slowFor = 0;
    if (this.level === "hoch" && (this.fps < 32 || this.scale <= 0.62)) drop(); else this.scale = Math.max(0.6, this.scale * (this.fps < 32 ? 0.75 : 0.88));
  }

}
const COUNT = 6.8;
