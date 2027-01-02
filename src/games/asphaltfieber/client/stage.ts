// src/games/asphaltfieber/client/stage.ts — Das Bild am Handy: Zeichner, Kamera, Autos, Qualitätsstufen, Nachbearbeitung
import * as THREE from "three";
import type { Car } from "../physics";
import { at, clamp, CURB, lerp, type Track, wrap } from "../track";
import { CarView, loadCar, type CarKit } from "./car";
import type { Drive, Pose } from "./drive";
import { Fx } from "./fx";
import { type Light, makeLight, skyMesh } from "./look";
import { Post } from "./post";
import { makeWorld, type World } from "./world";

export type Level = "sparsam" | "mittel" | "hoch" | "ultra";
/** Bildpunkte in Millionen, mehr wird nie gerechnet */
const PIXELS: Record<Level, number> = { sparsam: 0.75, mittel: 1.35, hoch: 1.9, ultra: 2.5 };
export const CAMS = ["Verfolger", "Nah", "Haube"] as const;

/** 0 sparsam bis 3 ultra */
const RANK: Record<Level, 0 | 1 | 2 | 3> = { sparsam: 0, mittel: 1, hoch: 2, ultra: 3 };

/** Spiegelbild der echten Umgebung für den Lack: ein Würfel ums eigene Auto, je Bild wird eine Seite erneuert */
class Mirror {
  private rt = new THREE.WebGLCubeRenderTarget(192, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }); private cube = new THREE.CubeCamera(0.4, 900, this.rt); private side = 0;
  get map(): THREE.Texture { return this.rt.texture; }
  update(r: THREE.WebGLRenderer, scene: THREE.Scene, x: number, y: number, z: number, all: boolean): void {
    this.cube.position.set(x, y, z); if (this.cube.coordinateSystem !== r.coordinateSystem) { this.cube.coordinateSystem = r.coordinateSystem; this.cube.updateCoordinateSystem(); } this.cube.updateMatrixWorld();
    for (let k = all ? 6 : 1; k--; ) { this.side = (this.side + 1) % 6; if (this.side === 3 && !all) this.side = 4; /* unten ist nur Asphalt */ r.setRenderTarget(this.rt, this.side); r.clear(); r.render(scene, this.cube.children[this.side] as THREE.Camera); }
    r.setRenderTarget(null);
  }
  dispose(): void { this.rt.dispose(); }
}

type Body = { view: CarView; roll: number; pitch: number; u: number; r: number; ax: number; lit: number; y: number };
export class Stage {
  readonly renderer: THREE.WebGLRenderer; readonly scene = new THREE.Scene(); readonly cam = new THREE.PerspectiveCamera(52, 1, 0.12, 2600);
  /** Die Stufe war zu viel für dieses Gerät, hier ist die nächste */
  onDrop: ((now: Level) => void) | null = null;
  /** Stufe selbst gewählt: nur die Auflösung passt sich an */
  pinned = false; /** Grafikchip und letzte Auffälligkeit, fürs Menü */ gpu = ""; note = "";
  level: Level; cam3 = 0; fps = 60; scale = 1;
  private kit!: CarKit; private light: Light | null = null; private world: World | null = null; private track: Track | null = null; private bodies: Body[] = []; private fx: Fx | null = null; private post: Post | null = null; private mirror: Mirror | null = null; private newMirror = true; private camWas = -2; private job = 0; private made: Level | null = null;
  private yaw = 0; private camY = 0; private shake = 0; private w = 0; private h = 0; private seen = 0; private frames = 0; private slowFor = 0; private goodFor = 0; private turn = 0; private pose: Pose = { x: 0, z: 0, h: 0 }; private back = 5.9; private warm = 0; private checks = 0;
  constructor(canvas: HTMLCanvasElement, level: Level) {
    this.level = level;
    // Ohne Alpha: sonst scheint an Laubrändern und Autos die Seite durch
    const o = { alpha: false, antialias: true, stencil: true, depth: true, powerPreference: "high-performance" } as const, context = canvas.getContext("webgl2", o) as WebGL2RenderingContext | null; if (!context) throw new Error("WebGL 2 fehlt");
    this.renderer = new THREE.WebGLRenderer({ canvas, context, ...o });
    this.renderer.toneMapping = THREE.CustomToneMapping; this.renderer.info.autoReset = false;
    const info = context.getExtension("WEBGL_debug_renderer_info"); this.gpu = String(context.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : context.RENDERER));
  }
  get ready(): boolean { return !!this.world; }

  setLevel(l: Level): void { this.level = l; this.scale = 1; this.w = 0; this.warm = 0; this.checks = 0; this.slowFor = 0; }
  private size(): void {
    const el = this.renderer.domElement, cw = el.clientWidth || innerWidth, ch = el.clientHeight || innerHeight, want = Math.min(devicePixelRatio || 1, Math.sqrt((PIXELS[this.level] * 1e6) / (cw * ch))) * this.scale, w = Math.round(cw * want), h = Math.round(ch * want);
    if (w === this.w && h === this.h) return;
    this.w = w; this.h = h; this.renderer.setPixelRatio(1); this.renderer.setSize(w, h, false); this.cam.aspect = w / h;
  }

  /** Lädt eine Strecke mit Autos; you < 0: niemand am Steuer */
  async load(track: Track, seats: { color: number; car: number }[], you: number): Promise<void> {
    const job = ++this.job;
    this.kit ??= await loadCar();
    if (job !== this.job) return;
    if (this.track !== track || !this.world || this.made !== this.level) {
      this.clear();
      const light = await makeLight(this.renderer, track.theme), detail = RANK[this.level], world = await makeWorld(track, light, detail);
      if (job !== this.job) { world.dispose(); light.dispose(); return; }
      this.light = light; this.track = track; this.world = world; this.made = this.level; this.renderer.toneMappingExposure = light.look.exposure;
      this.fx = new Fx(light); this.scene.add(world.group, skyMesh(light), this.fx.group);
      const sun = new THREE.DirectionalLight(new THREE.Color(...light.look.sun), 0.62); sun.position.copy(light.dir).multiplyScalar(100); this.scene.add(sun);
    }
    const light = this.light!; for (const b of this.bodies) b.view.dispose();
    this.bodies = seats.map((s, i) => { const view = new CarView(this.kit, light, s.car, s.color, i + 1, this.level !== "sparsam" && (i === you || RANK[this.level] > 1), i === you && this.level !== "sparsam"); this.scene.add(view.root); return { view, roll: 0, pitch: 0, u: 0, r: 0, ax: 0, lit: 1, y: 0 }; });
    this.yaw = track.h[0]; this.camY = track.y[0];
    // Alles vorab auf den Grafikchip, damit unterwegs nichts stockt
    this.size(); this.newMirror = true; this.setup(); if (this.post) this.renderer.setRenderTarget(this.post.main); const ready = this.renderer.compileAsync(this.scene, this.cam).catch(() => {}); this.renderer.setRenderTarget(null); await ready; this.warm = 0; this.checks = 0; this.slowFor = 0;
  }
  /** Was die Stufe an Zwischenbildern braucht */
  private setup(): void {
    const k = RANK[this.level];
    if (this.post && (k < 2 || this.post.ultra !== k > 2)) { this.post.dispose(); this.post = null; } if (k > 1) this.post ??= new Post(k > 2);
    if (k > 2) { this.mirror ??= new Mirror(); } else { this.mirror?.dispose(); this.mirror = null; }
    for (const b of this.bodies) b.view.reflect(this.mirror?.map ?? null);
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
    this.watchSpeed(dt); this.size(); this.turn += dt;
    const you = Math.max(0, drive.you), me = this.bodies[you];
    this.bodies.forEach((b, i) => {
      const c = drive.cars[i], p = drive.pose(i, this.pose); this.seat(b, c, p);
      if (dt > 0) { const ax = clamp((c.u - b.u) / dt, -18, 12), k = 1 - Math.exp(-dt * 9); b.u = c.u; b.ax += (ax - b.ax) * k; b.roll += (clamp(-c.u * c.r * 0.0021, -0.045, 0.045) - b.roll) * k; b.pitch += (clamp(-b.ax * 0.0019, -0.022, 0.03) - b.pitch) * k; }
      b.lit += (world.shadeAt(p.x, p.z) - b.lit) * Math.min(1, dt * 14);
      const dist = Math.hypot(p.x - this.cam.position.x, p.z - this.cam.position.z), rank = RANK[this.level], low = rank === 0;
      b.view.setLod(i === you ? (low ? 1 : 0) : dist < [0, 8, 14, 24][rank] ? 0 : dist < (low ? 26 : 45) ? 1 : 2);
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
    const mode = orbit !== null ? -1 : this.cam3;
    if (this.mirror) { const was = root.visible, all = (m: THREE.Texture | null) => { for (const b of this.bodies) b.view.reflect(m); }; root.visible = false; all(null); this.mirror.update(r, this.scene, p.x, y + 0.75, p.z, this.newMirror); this.newMirror = false; all(this.mirror.map); root.visible = was; }
    if (this.post) { if (mode !== this.camWas) this.post.cut(); this.post.render(r, this.scene, cam, this.w, this.h, orbit === null ? sp : 0, dt); } else { r.setRenderTarget(null); r.render(this.scene, cam); }
    this.camWas = mode; if (this.checks < 3 && ++this.checks === 3) this.proof();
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
  /** Kommt überhaupt ein Bild an? Manche Grafiktreiber scheitern stumm an einer Stufe, dann eine tiefer */
  private proof(): void {
    const gl = this.renderer.getContext(), n = 16, p = new Uint8Array(4); let top = 0; this.renderer.setRenderTarget(null);
    for (let i = 0; i < n * 4 && top < 12; i++) { gl.readPixels(Math.floor(((i % n) + 0.5) / n * this.w), Math.floor((Math.floor(i / n) + 0.5) / 4 * this.h), 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, p); top = Math.max(top, p[0], p[1], p[2]); }
    if (top >= 12 || gl.isContextLost() || this.level === "sparsam") return;
    this.note = `Stufe ${this.level} blieb schwarz (Fehler ${gl.getError()})`; this.lower();
  }
  private lower(): void { const to = (["sparsam", "sparsam", "mittel", "hoch"] as const)[RANK[this.level]]; this.setLevel(to); this.made = to; this.setup(); this.onDrop?.(to); }
  /** Zu langsam: weniger Bildpunkte, später eine Stufe tiefer. Läuft es lange rund, wird es wieder schärfer */
  private watchSpeed(dt: number): void {
    if (dt <= 0 || dt > 0.3) return;
    // Die ersten Sekunden stockt jedes Handy (Shader, Bilder hochladen): zählt nicht
    if ((this.warm += dt) < 4) return;
    this.seen += dt; this.frames++;
    if (this.seen < 1) return;
    this.fps = this.frames / this.seen; this.seen = this.frames = 0;
    if (this.fps >= 50) { this.slowFor = 0; if (this.fps > 57 && ++this.goodFor > 12 && this.scale < 1) { this.scale = Math.min(1, this.scale * 1.08); this.goodFor = 0; } return; }
    this.goodFor = 0;
    if (++this.slowFor < 2) return;
    this.slowFor = 0;
    if (RANK[this.level] > 1 && !this.pinned && this.scale <= 0.62) this.lower(); else this.scale = Math.max(0.6, this.scale * (this.fps < 32 ? 0.75 : 0.88));
  }

}
const COUNT = 6.8;
