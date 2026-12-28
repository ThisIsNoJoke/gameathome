// client/alive.ts — Erweckt ausgemalte Figuren zum Leben: aufgeblasen zu 3D, mit der Farbe der Kinder als Haut.
// Am gemalten Bild ändert sich nichts, beim Anhalten kehrt jede Figur an ihren Platz zurück.
import { AmbientLight, BufferAttribute, BufferGeometry, CanvasTexture, DirectionalLight, Mesh, MeshPhongMaterial, PerspectiveCamera, Scene, SRGBColorSpace, WebGLRenderer } from "three";
import { H, W, type SheetId } from "../shared";
import { PICTURES } from "./pictures";
import { PAPER } from "./textures";

type Move = (m: Mesh, t: number, k: number, home: { x: number; y: number }) => void;
type Figure = {
  /** Nummern der Formen in pictures.ts */
  areas: number[];
  /** Davon der dicke Rumpf, der Rest bleibt flach wie eine Flosse */
  solid: number[];
  depth: number;
  /** Ausschlag der Welle, die von vorn nach hinten durch den Körper läuft */
  wave: number;
  move: Move;
};

const swim: Move = (m, t, k, home) => {
  // Ellipse in die Tiefe: erst nach hinten weg, dann auf die Kinder zu
  const a = t * 0.9, x = 330, z = 450;
  let yaw = Math.atan2(-z * Math.sin(a), x * Math.cos(a));
  if (k === 1) m.userData.yaw = yaw; else yaw = (m.userData.yaw as number | undefined) ?? yaw;
  m.position.set(home.x - k * x * Math.sin(a), home.y + k * 45 * Math.sin(a * 2), -k * z * (1 - Math.cos(a)));
  m.rotation.set(0, k * yaw, k * 0.07 * Math.sin(a * 2));
  m.scale.set(1 - 0.25 * k, 1 - 0.25 * k, 1);
};
const rise = (speed: number): Move => (m, t, k, home) => {
  const r = 60, span = H + 2 * r, y = (home.y + H / 2 + r + t * speed) % span - H / 2 - r;
  m.position.set(home.x + k * 22 * Math.sin(t * 2 + home.x), home.y + k * (y - home.y), 0);
};
const FIGURES: Partial<Record<SheetId, Figure[]>> = {
  fisch: [
    { areas: [3, 4, 5, 6, 7, 8, 9, 10, 11], solid: [6, 7, 8, 9, 10, 11], depth: 170, wave: 95, move: swim },
    ...[12, 13, 14, 15, 16].map((i) => ({ areas: [i], solid: [i], depth: 30, wave: 0, move: rise(90 + i * 37 % 70) })),
  ],
};

const STEP = 6, FOV = 35;
function canvas(w: number, h: number): CanvasRenderingContext2D {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  return c.getContext("2d")!;
}

/** Aufblasen wie ein Kissen: am Rand null, innen rund, ohne Grate (Poisson-Gleichung) */
function inflate(paths: Path2D[], x0: number, y0: number, nx: number, ny: number, depth: number): { inside: Uint8Array; z: Float32Array } {
  const g = canvas(nx, ny);
  g.setTransform(1 / STEP, 0, 0, 1 / STEP, -x0 / STEP + 0.5, -y0 / STEP + 0.5);
  for (const p of paths) g.fill(p);
  const px = g.getImageData(0, 0, nx, ny).data, inside = new Uint8Array(nx * ny), z = new Float32Array(nx * ny);
  for (let i = 0; i < inside.length; i++) inside[i] = px[i * 4 + 3] > 127 ? 1 : 0;
  for (let round = 0; round < 260; round++) for (let y = 1; y < ny - 1; y++) for (let x = 1; x < nx - 1; x++) {
    const i = y * nx + x;
    if (inside[i]) z[i] += 1.9 * ((z[i - 1] + z[i + 1] + z[i - nx] + z[i + nx] + 1) / 4 - z[i]);
  }
  const top = z.reduce((a, b) => Math.max(a, b), 1e-6);
  for (let i = 0; i < z.length; i++) z[i] = Math.pow(Math.max(0, z[i]) / top, 0.62) * depth;
  // Treppen des Rasters am Rand glätten
  let soft = z;
  for (let round = 0; round < 3; round++) {
    const old = soft;
    soft = old.slice();
    for (let y = 1; y < ny - 1; y++) for (let x = 1; x < nx - 1; x++) { const i = y * nx + x; if (inside[i]) soft[i] = (old[i] * 4 + old[i - 1] + old[i + 1] + old[i - nx] + old[i + nx]) / 8; }
  }
  return { inside, z: soft };
}

type Body = { mesh: Mesh<BufferGeometry, MeshPhongMaterial>; move: Move; home: { x: number; y: number }; time: { value: number }; bend: { value: number }; wave: number };

function build(f: Figure, paths: Path2D[], picture: HTMLCanvasElement): Body {
  const all = f.areas.map((i) => paths[i]);
  // Haut: Bemalung und Umriss, alles andere durchsichtig
  const skin = canvas(W, H);
  skin.lineWidth = 9; skin.lineJoin = "round";
  for (const p of all) { skin.fill(p); skin.stroke(p); }
  const a = skin.getImageData(0, 0, W, H).data;
  let x0 = W, y0 = H, x1 = 0, y1 = 0;
  for (let i = 3, k = 0; i < a.length; i += 4, k++) if (a[i]) { const x = k % W, y = (k - x) / W; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; y1 = y; }
  skin.globalCompositeOperation = "source-in";
  skin.drawImage(picture, 0, 0);
  x0 -= STEP * 2; y0 -= STEP * 2;
  const nx = Math.ceil((x1 - x0) / STEP) + 3, ny = Math.ceil((y1 - y0) / STEP) + 3, w = (nx - 1) * STEP, h = (ny - 1) * STEP;
  const cut = canvas(w, h);
  cut.drawImage(skin.canvas, -x0, -y0);

  const thin = inflate(all, x0, y0, nx, ny, Math.min(f.depth, 20)), thick = inflate(f.solid.map((i) => paths[i]), x0, y0, nx, ny, f.depth);
  const n = nx * ny, pos = new Float32Array(n * 6), uv = new Float32Array(n * 4), index: number[] = [];
  for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) {
    const i = y * nx + x, z = Math.max(thin.z[i], thick.z[i]);
    for (const [k, side] of [[i, 1], [i + n, -1]]) { pos.set([x * STEP - w / 2, h / 2 - y * STEP, z * side], k * 3); uv.set([x / (nx - 1), 1 - y / (ny - 1)], k * 2); }
  }
  const near = (x: number, y: number) => { for (let v = -1; v <= 2; v++) for (let u = -1; u <= 2; u++) if (thin.inside[(y + v) * nx + x + u]) return true; return false; };
  for (let y = 0; y < ny - 1; y++) for (let x = 0; x < nx - 1; x++) if (near(x, y)) {
    const i = y * nx + x, r = i + 1, d = i + nx, e = d + 1;
    index.push(i, d, r, r, d, e, i + n, r + n, d + n, r + n, e + n, d + n);
  }
  const geo = new BufferGeometry();
  geo.setAttribute("position", new BufferAttribute(pos, 3));
  geo.setAttribute("uv", new BufferAttribute(uv, 2));
  geo.setIndex(index);
  geo.computeVertexNormals();
  const map = new CanvasTexture(cut.canvas);
  map.colorSpace = SRGBColorSpace; map.anisotropy = 4;
  const mat = new MeshPhongMaterial({ map, alphaTest: 0.5, specular: 0x2a2a2a, shininess: 35 });
  const time = { value: 0 }, bend = { value: 0 };
  mat.onBeforeCompile = (s) => {
    s.uniforms.time = time; s.uniforms.bend = bend;
    s.vertexShader = "uniform float time, bend;\n" + s.vertexShader.replace("#include <begin_vertex>",
      `#include <begin_vertex>\nfloat back = uv.x * uv.x;\ntransformed.z += bend * back * sin(time * 6.0 - uv.x * 4.0);`);
  };
  const mesh = new Mesh(geo, mat);
  mesh.frustumCulled = false;
  return { mesh, move: f.move, home: { x: x0 + w / 2 - W / 2, y: H / 2 - y0 - h / 2 }, time, bend, wave: f.wave };
}

export class Alive {
  /** Blatt mit weißen Stellen, darüber die Figuren */
  private readonly page = canvas(W, H);
  private readonly view = document.createElement("canvas");
  private gl: WebGLRenderer | null = null;
  private readonly scene = new Scene();
  private readonly camera = new PerspectiveCamera(FOV, W / H, 100, 6000);
  private readonly ambient = new AmbientLight(0xffffff);
  private readonly sun = new DirectionalLight(0xffffff);
  private bodies: Body[] = [];
  private from = 0;
  private stopAt = 0;
  readonly layers = [this.page.canvas, this.view];

  constructor() {
    // Bildebene z = 0 deckt sich genau mit dem Blatt
    this.camera.position.z = H / 2 / Math.tan(FOV * Math.PI / 360);
    this.sun.position.set(-0.5, 1, 1);
    this.scene.add(this.ambient, this.sun);
    this.hide();
  }

  get running(): boolean { return this.from > 0 && !this.stopAt; }

  /** false, wenn das Tablet kein 3D kann oder das Blatt keine Figuren hat */
  start(sheet: SheetId, picture: HTMLCanvasElement): boolean {
    const figures = FIGURES[sheet];
    if (!figures) return false;
    this.clear();
    try { this.gl ??= new WebGLRenderer({ canvas: this.view, alpha: true, antialias: true }); } catch { return false; }
    const paths = PICTURES[sheet].areas.map((d) => new Path2D(d)), g = this.page;
    this.bodies = figures.map((f) => build(f, paths, picture));
    this.scene.add(...this.bodies.map((b) => b.mesh));
    g.drawImage(picture, 0, 0);
    g.fillStyle = g.strokeStyle = PAPER; g.lineWidth = 13; g.lineJoin = "round";
    for (const f of figures) for (const i of f.areas) { g.fill(paths[i]); g.stroke(paths[i]); }
    this.from = performance.now();
    this.frame(this.from);
    for (const l of this.layers) l.hidden = false;
    return true;
  }

  stop(): void { if (this.running) this.stopAt = performance.now(); }
  /** Sofort weg, ohne Rückweg */
  clear(): void {
    for (const b of this.bodies) { this.scene.remove(b.mesh); b.mesh.geometry.dispose(); b.mesh.material.map?.dispose(); b.mesh.material.dispose(); }
    this.bodies = [];
    this.from = this.stopAt = 0;
    this.hide();
  }
  private hide(): void { for (const l of this.layers) l.hidden = true; }

  frame(now: number): void {
    if (!this.from || !this.gl) return;
    const back = this.stopAt ? (now - this.stopAt) / 800 : 0;
    if (back >= 1) return this.clear();
    const ease = (v: number) => { const q = Math.max(0, Math.min(1, v)); return q * q * (3 - 2 * q); };
    // Erst aufblasen, dann losschwimmen; auf dem Rückweg steht die Zeit still
    const age = ((this.stopAt || now) - this.from) / 1000, puff = ease(age / 1.1) * (1 - ease(back)), t = Math.max(0, age - 1.1);
    const k = this.stopAt ? 1 - ease(back) : ease(age / 1.1);
    this.ambient.intensity = Math.PI * (1 - 0.4 * puff);
    this.sun.intensity = Math.PI * 0.62 * puff;
    for (const b of this.bodies) {
      b.move(b.mesh, t, k, b.home);
      b.mesh.scale.z = Math.max(0.01, puff) * b.mesh.scale.x;
      b.time.value = t; b.bend.value = b.wave * puff * Math.min(1, t);
    }
    const w = this.view.clientWidth, h = this.view.clientHeight, ratio = Math.min(2, devicePixelRatio);
    if (w && (this.view.width !== Math.floor(w * ratio) || this.view.height !== Math.floor(h * ratio))) { this.gl.setPixelRatio(ratio); this.gl.setSize(w, h, false); }
    this.gl.render(this.scene, this.camera);
  }
}
