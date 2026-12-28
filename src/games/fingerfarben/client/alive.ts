// client/alive.ts — Erweckt Gemaltes zum Leben: aufgeblasen zu 3D, mit der Farbe der Kinder als Haut.
// Am gemalten Bild ändert sich nichts, beim Anhalten kehrt jede Figur an ihren Platz zurück.
import { AmbientLight, BufferAttribute, BufferGeometry, CanvasTexture, DirectionalLight, Group, Mesh, MeshPhongMaterial, PerspectiveCamera, Scene, SRGBColorSpace, WebGLRenderer } from "three";
import { H, W, type SheetId } from "../shared";
import { ACTORS, BLOB_MOVES, type Actor, type Move } from "./figures";
import { PICTURES } from "./pictures";
import { PAPER } from "./textures";

const STEP = 6, FOV = 35, INK = 9;
/** Grobes Raster über dem ganzen Blatt, darauf sitzen die Ecken der Figuren */
const GW = Math.ceil(W / STEP), GH = Math.ceil(H / STEP);
/** Selbst Gemaltes: kleinere Kleckse bleiben liegen, und höchstens so viele stehen auf */
const MIN_CELLS = 30, MAX_BLOBS = 14;
type G = CanvasRenderingContext2D;
function canvas(w: number, h: number): G {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  return c.getContext("2d", { willReadFrequently: w <= GW })!;
}

/** Eine Form zum Aufblasen. paint malt ihren Umriss samt Linien (line: Breite) in Papierfarbe, solid nur die dicken Flächen. */
type Shape = { paint(g: G, line: number): void; flat(g: G): void; solid(g: G): void; cut?(g: G): void; rim?(g: G): void; wipe?(g: G): void };
type Cells = { alpha: Uint8Array; x: number; y: number; w: number; h: number };

function cells(draw: (g: G) => void): Cells {
  const g = canvas(GW, GH), alpha = new Uint8Array(GW * GH);
  g.scale(1 / STEP, 1 / STEP);
  draw(g);
  const px = g.getImageData(0, 0, GW, GH).data;
  let x0 = GW, y0 = GH, x1 = 0, y1 = 0;
  for (let i = 0; i < alpha.length; i++) if ((alpha[i] = px[i * 4 + 3])) { const x = i % GW, y = (i - x) / GW; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; y1 = y; }
  return { alpha, x: x0, y: y0, w: x1 - x0 + 1, h: y1 - y0 + 1 };
}

/** Aufblasen wie ein Kissen: am Rand null, innen rund, ohne Grate (Poisson-Gleichung) */
function inflate(from: Uint8Array, x0: number, y0: number, nx: number, ny: number, depth: number): Float32Array {
  const inside = new Uint8Array(nx * ny);
  let z = new Float32Array(nx * ny), top = 1e-6;
  for (let y = 1; y < ny - 1; y++) for (let x = 1; x < nx - 1; x++) { const u = x + x0, v = y + y0; if (u >= 0 && v >= 0 && u < GW && v < GH && from[v * GW + u] > 127) inside[y * nx + x] = 1; }
  for (let round = 0; round < 260; round++) for (let y = 1; y < ny - 1; y++) for (let x = 1; x < nx - 1; x++) {
    const i = y * nx + x;
    if (inside[i]) z[i] += 1.9 * ((z[i - 1] + z[i + 1] + z[i - nx] + z[i + nx] + 1) / 4 - z[i]);
  }
  for (const v of z) if (v > top) top = v;
  for (let i = 0; i < z.length; i++) z[i] = Math.pow(Math.max(0, z[i]) / top, 0.62) * depth;
  // Treppen des Rasters am Rand glätten
  for (let round = 0; round < 3; round++) {
    const old = z;
    z = old.slice();
    for (let y = 1; y < ny - 1; y++) for (let x = 1; x < nx - 1; x++) { const i = y * nx + x; if (inside[i]) z[i] = (old[i] * 4 + old[i - 1] + old[i + 1] + old[i - nx] + old[i + nx]) / 8; }
  }
  return z;
}

type Bit = { mesh: Mesh<BufferGeometry, MeshPhongMaterial>; at: { x: number; y: number }; z: number; move?: Move; time: { value: number }; bend: { value: number }; wave: number };
type Body = { group: Group; home: { x: number; y: number }; move: Move; bits: Bit[] };
type Piece = { shape: Shape; depth: number; z: number; at?: [number, number]; wave: number; move?: Move };

/** Mitte einer Form auf dem Blatt */
const middle = (c: Cells): [number, number] => [(c.x + c.w / 2) * STEP, (c.y + c.h / 2) * STEP];

function build(p: Piece, all: Cells, [px, py]: [number, number], picture: HTMLCanvasElement): Bit {
  const x0 = all.x - 3, y0 = all.y - 3, nx = all.w + 6, ny = all.h + 6;
  // Haut: Bemalung und Umriss, alles andere durchsichtig
  const skin = canvas(nx * STEP, ny * STEP);
  skin.translate(-x0 * STEP, -y0 * STEP);
  p.shape.paint(skin, INK);
  skin.globalCompositeOperation = "source-in";
  skin.drawImage(picture, 0, 0);
  if (p.shape.rim) { skin.globalCompositeOperation = "darken"; p.shape.rim(skin); skin.globalCompositeOperation = "destination-in"; p.shape.paint(skin, INK); }
  if (p.shape.cut) { skin.globalCompositeOperation = "destination-out"; p.shape.cut(skin); }

  const thin = inflate(cells(p.shape.flat).alpha, x0, y0, nx, ny, Math.min(p.depth, 20)), thick = inflate(cells(p.shape.solid).alpha, x0, y0, nx, ny, p.depth);
  const n = nx * ny, pos = new Float32Array(n * 6), uv = new Float32Array(n * 4), index: number[] = [];
  for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) {
    const i = y * nx + x, z = Math.max(thin[i], thick[i]);
    for (const [k, side] of [[i, 1], [i + n, -1]]) { pos.set([(x0 + x + 0.5) * STEP - px, py - (y0 + y + 0.5) * STEP, z * side], k * 3); uv.set([(x + 0.5) / nx, 1 - (y + 0.5) / ny], k * 2); }
  }
  const near = (x: number, y: number) => { for (let v = y - 1; v <= y + 2; v++) for (let u = x - 1; u <= x + 2; u++) if (u >= 0 && v >= 0 && u < GW && v < GH && all.alpha[v * GW + u]) return true; return false; };
  for (let y = 0; y < ny - 1; y++) for (let x = 0; x < nx - 1; x++) if (near(x + x0, y + y0)) {
    const i = y * nx + x, r = i + 1, d = i + nx, e = d + 1;
    index.push(i, d, r, r, d, e, i + n, r + n, d + n, r + n, e + n, d + n);
  }
  const geo = new BufferGeometry();
  geo.setAttribute("position", new BufferAttribute(pos, 3));
  geo.setAttribute("uv", new BufferAttribute(uv, 2));
  geo.setIndex(index);
  geo.computeVertexNormals();
  const map = new CanvasTexture(skin.canvas);
  map.colorSpace = SRGBColorSpace; map.anisotropy = 4;
  const mat = new MeshPhongMaterial({ map, alphaTest: 0.5, specular: 0x2a2a2a, shininess: 35 });
  const time = { value: 0 }, bend = { value: 0 };
  mat.onBeforeCompile = (s) => {
    s.uniforms.time = time; s.uniforms.bend = bend;
    s.vertexShader = "uniform float time, bend;\n" + s.vertexShader.replace("#include <begin_vertex>",
      `#include <begin_vertex>\ntransformed.z += bend * uv.x * uv.x * sin(time * 6.0 - uv.x * 4.0);`);
  };
  const mesh = new Mesh(geo, mat);
  mesh.frustumCulled = false;
  return { mesh, at: { x: 0, y: 0 }, z: p.z, move: p.move, time, bend, wave: p.wave };
}

function assemble(at: [number, number] | undefined, move: Move, pieces: Piece[], picture: HTMLCanvasElement): Body {
  const group = new Group(), areas = pieces.map((p) => cells((g) => p.shape.paint(g, INK))), [cx, cy] = at ?? middle(areas[0]);
  const bits = pieces.map((p, i) => {
    const pivot = p.at ?? [cx, cy], b = build(p, areas[i], pivot, picture);
    b.at = { x: pivot[0] - cx, y: cy - pivot[1] };
    return b;
  });
  group.add(...bits.map((b) => b.mesh));
  return { group, home: { x: cx - W / 2, y: H / 2 - cy }, move, bits };
}

/** Teile eines Ausmalbilds */
function pieces(sheet: SheetId, actor: Actor): Piece[] {
  const pic = PICTURES[sheet], paths = (list: string[] | undefined, which: number[] = []) => which.map((i) => new Path2D(list![i]));
  return actor.parts.map((p) => {
    const areas = paths(pic.areas, p.areas), solid = paths(pic.areas, p.solid ?? p.areas), ink = paths(pic.ink, p.ink), black = paths(pic.black, p.black), cut = paths(pic.areas, p.cut);
    const fill = (g: G, list: Path2D[]) => { g.fillStyle = PAPER; for (const d of list) g.fill(d); };
    const shape: Shape = {
      paint(g, line) {
        fill(g, [...areas, ...black]);
        g.strokeStyle = PAPER; g.lineWidth = line; g.lineJoin = g.lineCap = "round";
        for (const d of [...areas, ...ink]) g.stroke(d);
      },
      flat: (g) => fill(g, areas), solid: (g) => fill(g, solid),
    };
    if (cut.length) shape.cut = (g) => fill(g, cut);
    return { shape, depth: p.depth, z: p.z ?? 0, at: p.at, wave: p.wave ?? 0, move: p.move };
  });
}

/** Zusammenhängende Kleckse auf einem leeren Blatt, die größten zuerst */
function blobs(picture: HTMLCanvasElement): Piece[] {
  const g = canvas(GW, GH), paper = [1, 3, 5].map((i) => parseInt(PAPER.slice(i, i + 2), 16));
  g.drawImage(picture, 0, 0, W / STEP, H / STEP);
  const px = g.getImageData(0, 0, GW, GH).data, on = new Uint8Array(GW * GH);
  const strength = (i: number) => px[i * 4 + 3] > 127 ? paper.reduce((sum, c, k) => sum + Math.abs(px[i * 4 + k] - c), 0) : 0;
  const painted = (i: number) => strength(i) > 45;
  // Um eine Zelle breiter: schließt Lücken in Glitzer und Wachs
  for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) if (painted(y * GW + x)) for (let v = Math.max(0, y - 1); v <= Math.min(GH - 1, y + 1); v++) for (let u = Math.max(0, x - 1); u <= Math.min(GW - 1, x + 1); u++) on[v * GW + u] = 1;
  const found: number[][] = [];
  for (let start = 0; start < on.length; start++) if (on[start]) {
    const list = [start];
    on[start] = 0;
    for (let k = 0; k < list.length; k++) {
      const i = list[k], x = i % GW;
      for (const j of [x > 0 ? i - 1 : -1, x < GW - 1 ? i + 1 : -1, i - GW, i + GW]) if (j >= 0 && j < on.length && on[j]) { on[j] = 0; list.push(j); }
    }
    if (list.length >= MIN_CELLS) found.push(list);
  }
  return found.sort((a, b) => b.length - a.length).slice(0, MAX_BLOBS).map((list) => {
    const member = new Uint8Array(GW * GH);
    for (const i of list) member[i] = 1;
    // Wie viele der neun Zellen ringsum dazugehören: macht aus dem groben Raster einen weichen Umriss
    const around = new Uint8Array(GW * GH);
    for (const i of list) { const x = i % GW, y = (i - x) / GW; for (let v = Math.max(0, y - 1); v <= Math.min(GH - 1, y + 1); v++) for (let u = Math.max(0, x - 1); u <= Math.min(GW - 1, x + 1); u++) around[v * GW + u]++; }
    const layer = (alpha: (i: number) => number) => {
      const g = canvas(GW, GH), img = g.createImageData(GW, GH);
      for (let i = 0; i < around.length; i++) if (around[i]) img.data.set([...paper, alpha(i)], i * 4);
      g.putImageData(img, 0, 0);
      return (to: G) => to.drawImage(g.canvas, 0, 0, GW * STEP, GH * STEP);
    };
    // Aufgeblasen wird nur das Innere, damit Vorder- und Rückseite am Umriss zusammenstoßen
    const paint = layer((i) => around[i] * 255 / 9), wipe = layer(() => 255), core = layer((i) => around[i] === 9 ? 255 : 0);
    // Rand mit der kräftigsten Farbe daneben einfärben, sonst läuft beim Aufblasen ein weißer Streifen um die Figur
    const edge = canvas(GW, GH), tint = edge.createImageData(GW, GH);
    for (const i of list) {
      let best = i, outside = false;
      for (let v = -3; v <= 3; v++) for (let u = -3; u <= 3; u++) {
        const x = i % GW + u, y = Math.floor(i / GW) + v, j = y * GW + x;
        if (x < 0 || y < 0 || x >= GW || y >= GH || !member[j]) { if (Math.abs(u) < 3 && Math.abs(v) < 3) outside = true; } else if (strength(j) > strength(best)) best = j;
      }
      // Auch knapp außerhalb, damit beim Vergrößern nichts ausblutet
      if (outside) for (const j of [i, i - 1, i + 1, i - GW, i + GW]) if (j >= 0 && j < member.length && (j === i || !member[j])) tint.data.set([...px.slice(best * 4, best * 4 + 3), 255], j * 4);
    }
    edge.putImageData(tint, 0, 0);
    return { shape: { paint, flat: core, solid: core, wipe, rim: (to: G) => { to.drawImage(edge.canvas, 0, 0, GW * STEP, GH * STEP); } }, depth: Math.min(130, 14 + Math.sqrt(list.length) * STEP * 0.22), z: 0, wave: 0 };
  });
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
  private last = 0;
  readonly layers = [this.page.canvas, this.view];

  constructor() {
    // Bildebene z = 0 deckt sich genau mit dem Blatt
    this.camera.position.z = H / 2 / Math.tan(FOV * Math.PI / 360);
    this.sun.position.set(-0.5, 1, 1);
    this.scene.add(this.ambient, this.sun);
    this.hide();
  }

  get running(): boolean { return this.from > 0 && !this.stopAt; }

  /** Tut nichts, wenn das Tablet kein 3D kann oder das leere Blatt noch leer ist */
  start(sheet: SheetId, picture: HTMLCanvasElement): void {
    this.clear();
    try { this.gl ??= new WebGLRenderer({ canvas: this.view, alpha: true, antialias: true }); } catch { return; }
    const actors = ACTORS[sheet];
    const cast = actors ? actors.map((a) => ({ at: a.at, move: a.move, pieces: pieces(sheet, a) }))
      : blobs(picture).map((p, i) => ({ at: undefined, move: BLOB_MOVES[i % BLOB_MOVES.length], pieces: [p] }));
    if (!cast.length) return;
    this.bodies = cast.map((c) => assemble(c.at, c.move, c.pieces, picture));
    this.scene.add(...this.bodies.map((b) => b.group));
    this.page.drawImage(picture, 0, 0);
    for (const c of cast) for (const p of c.pieces) (p.shape.wipe ?? p.shape.paint)(this.page, 13);
    // Das erste Bild dauert am längsten (Shader, Texturen), die Uhr läuft erst danach
    this.from = this.last = performance.now();
    this.frame(this.from);
    this.from = this.last = performance.now();
    for (const l of this.layers) l.hidden = false;
  }

  stop(): void { if (this.running) this.stopAt = performance.now(); }
  /** Sofort weg, ohne Rückweg */
  clear(): void {
    for (const b of this.bodies) { this.scene.remove(b.group); for (const { mesh } of b.bits) { mesh.geometry.dispose(); mesh.material.map?.dispose(); mesh.material.dispose(); } }
    this.bodies = [];
    this.from = this.stopAt = 0;
    this.hide();
  }
  private hide(): void { for (const l of this.layers) l.hidden = true; }

  frame(now: number): void {
    if (!this.from || !this.gl) return;
    // Ruckelt es am Anfang, wartet die Animation, statt den Start zu überspringen
    if (!this.stopAt && now - this.from < 1500 && now - this.last > 60) this.from += now - this.last - 60;
    this.last = now;
    const back = this.stopAt ? (now - this.stopAt) / 800 : 0;
    if (back >= 1) return this.clear();
    const ease = (v: number) => { const q = Math.max(0, Math.min(1, v)); return q * q * (3 - 2 * q); };
    // Erst aufblasen, dann loslegen; auf dem Rückweg steht die Zeit still
    const age = ((this.stopAt || now) - this.from) / 1000, k = ease(age / 1.1) * (1 - ease(back)), t = Math.max(0, age - 1.1);
    this.ambient.intensity = Math.PI * (1 - 0.4 * k);
    this.sun.intensity = Math.PI * 0.62 * k;
    for (const b of this.bodies) {
      b.group.position.set(b.home.x, b.home.y, 0);
      b.move(b.group, t, k, b.home);
      for (const c of b.bits) {
        c.mesh.position.set(c.at.x, c.at.y, c.z * k);
        c.mesh.scale.z = Math.max(0.01, k);
        c.move?.(c.mesh, t, k, c.at);
        c.time.value = t; c.bend.value = c.wave * k * Math.min(1, t);
      }
    }
    const w = this.view.clientWidth, h = this.view.clientHeight, ratio = Math.min(2, devicePixelRatio);
    if (w && (this.view.width !== Math.floor(w * ratio) || this.view.height !== Math.floor(h * ratio))) { this.gl.setPixelRatio(ratio); this.gl.setSize(w, h, false); }
    this.gl.render(this.scene, this.camera);
  }
}
