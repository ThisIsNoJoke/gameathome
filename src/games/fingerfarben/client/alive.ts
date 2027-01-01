// client/alive.ts — Erweckt Gemaltes zum Leben: aufgeblasen zu 3D, mit der Farbe der Kinder als Haut.
// Am gemalten Bild ändert sich nichts, beim Anhalten kehrt jede Figur an ihren Platz zurück.
import { AmbientLight, BufferAttribute, BufferGeometry, CanvasTexture, DirectionalLight, DoubleSide, Group, Color, Mesh, MeshBasicMaterial, MeshPhongMaterial, PCFSoftShadowMap, PerspectiveCamera, PlaneGeometry, Scene, SphereGeometry, SRGBColorSpace, WebGLRenderer } from "three";
import { H, W, type SheetId } from "../shared";
import { finish, style, sunlight } from "./style";
import { calm } from "./mood";
import { ACTS } from "./acts";
import type { Show } from "./shows";
import { ACTORS, blobMove, LAWN, LAWNS, moveFor, type Actor, type Move } from "./figures";
import { PICTURES } from "./pictures";
import { FLOOR, shadow, Stage } from "./stage";
import { PAPER } from "./textures";
import { drive, TRACKS, type Drive } from "./tracks";

const { sin, cos, PI } = Math;
const STEP = 6, FOV = 35, INK = 9, DARK = "#2f2c36";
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
type Shape = { paint(g: G, line: number): void; /** Nur ein Teil ist dick, der Rest bleibt dünn wie ein Ohr */ inner?: boolean; /** Gemalte Linien, die kein Umriss sind */ lines?(g: G, wide: number): void; flat(g: G): void; solid(g: G): void; cut?(g: G): void; under?(g: G): void; dark?: boolean; trim?(g: G): void; rim?(g: G): void; wipe?(g: G): void };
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

/** Genauer Umriss einer Form: für jede Ecke des Rasters der Abstand (innen positiv, in Punkten) und der nächste Punkt darauf */
type Outline = { far: Float32Array; ex: Float32Array; ey: Float32Array };
const BAND = 6; // so weit um den Umriss wird genau gerechnet, in Zellen
function outline(from: Uint8Array, x0: number, y0: number, nx: number, ny: number): Outline {
  const n = nx * ny, a = new Float32Array(n), far = new Float32Array(n).fill(BAND * BAND), ex = new Float32Array(n), ey = new Float32Array(n);
  for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) { const u = x + x0, v = y + y0; a[y * nx + x] = (u >= 0 && v >= 0 && u < GW && v < GH ? from[v * GW + u] : 0) - 127.5; }
  const segment = (ax: number, ay: number, bx: number, by: number) => {
    const dx = bx - ax, dy = by - ay, len = dx * dx + dy * dy || 1e-9;
    const u1 = Math.min(nx - 1, Math.floor(Math.max(ax, bx)) + BAND), v1 = Math.min(ny - 1, Math.floor(Math.max(ay, by)) + BAND);
    for (let y = Math.max(0, Math.ceil(Math.min(ay, by)) - BAND); y <= v1; y++) for (let x = Math.max(0, Math.ceil(Math.min(ax, bx)) - BAND); x <= u1; x++) {
      const f = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / len)), qx = ax + f * dx, qy = ay + f * dy, d = (x - qx) ** 2 + (y - qy) ** 2, i = y * nx + x;
      if (d < far[i]) { far[i] = d; ex[i] = qx; ey[i] = qy; }
    }
  };
  const hit: number[] = [];
  for (let y = 0; y < ny - 1; y++) for (let x = 0; x < nx - 1; x++) {
    const i = y * nx + x, p = a[i], q = a[i + 1], r = a[i + nx + 1], s = a[i + nx];
    if (p > 0 === q > 0 && q > 0 === r > 0 && r > 0 === s > 0) continue;
    hit.length = 0;
    if (p > 0 !== q > 0) hit.push(x + p / (p - q), y);
    if (q > 0 !== r > 0) hit.push(x + 1, y + q / (q - r));
    if (r > 0 !== s > 0) hit.push(x + s / (s - r), y + 1);
    if (s > 0 !== p > 0) hit.push(x, y + p / (p - s));
    for (let k = 0; k + 3 < hit.length; k += 4) segment(hit[k], hit[k + 1], hit[k + 2], hit[k + 3]);
  }
  for (let i = 0; i < n; i++) far[i] = Math.sqrt(far[i]) * STEP * (a[i] > 0 ? 1 : -1);
  return { far, ex, ey };
}

/** Höhe einer Seite über der Bildebene, dazu die Richtung der Oberfläche */
type Relief = { z: Float32Array; nx: Float32Array; ny: Float32Array; nz: Float32Array };

/** Aufblasen wie ein Kissen: am Rand null, innen rund, ohne Grate (Poisson-Gleichung) */
function inflate(o: Outline, nx: number, ny: number, depth: number): Relief {
  const n = nx * ny, z = new Float32Array(n), list: number[] = [], { far } = o;
  let top = 1e-6;
  for (let y = 1; y < ny - 1; y++) for (let x = 1; x < nx - 1; x++) if (far[y * nx + x] > 0) list.push(y * nx + x);
  const inside = Int32Array.from(list); // nur die Zellen innen, nicht jedes Mal das ganze Rechteck
  for (let round = 0; round < 260; round++) {
    let most = 0;
    for (let k = 0; k < inside.length; k++) { const i = inside[k], step = 1.9 * ((z[i - 1] + z[i + 1] + z[i - nx] + z[i + nx] + 1) / 4 - z[i]); z[i] += step; if (step > most) most = step; }
    if (round > 40 && most < 0.02) break;
  }
  for (const v of z) if (v > top) top = v;
  // Am Rand hat das Raster Treppen. Dort zählt der genaue Abstand mal der Steigung, die ein Stück weiter innen herrscht.
  const slope = new Float32Array(n), known = new Uint8Array(n), SAFE = 2.2 * STEP;
  for (const i of list) if (far[i] >= SAFE) { slope[i] = z[i] / far[i]; known[i] = 1; }
  const rim: number[] = [];
  for (let y = 1; y < ny - 1; y++) for (let x = 1; x < nx - 1; x++) { const i = y * nx + x; if (far[i] < SAFE && far[i] > -3 * STEP) rim.push(i); }
  for (let round = 0; round < 8; round++) {
    const next: [number, number][] = [];
    for (const i of rim) {
      let sum = 0, count = 0;
      for (const j of [i - 1, i + 1, i - nx, i + nx, i - nx - 1, i - nx + 1, i + nx - 1, i + nx + 1]) if (known[j]) { sum += slope[j]; count++; }
      if (count) next.push([i, sum / count]);
    }
    for (const [i, v] of next) { slope[i] = v; known[i] = 1; }
  }
  // Dünnes hat keine sichere Mitte: dort die eigene Steigung
  for (const i of rim) z[i] = far[i] * (known[i] ? slope[i] : Math.max(0.4, z[i] / Math.max(STEP / 2, far[i])));
  // Quadrat der Höhe: am Rand eine glatte Schräge, ihr Gefälle ist die Richtung der Oberfläche
  let q = new Float32Array(n);
  for (let i = 0; i < n; i++) q[i] = far[i] < -3 * STEP ? -0.02 : Math.sign(z[i]) * Math.pow(Math.abs(z[i]) / top, 1.24);
  for (let round = 0; round < 2; round++) { const old = q; q = old.slice(); for (const i of rim) q[i] = (old[i] * 4 + old[i - 1] + old[i + 1] + old[i - nx] + old[i + nx]) / 8; }
  const out: Relief = { z, nx: new Float32Array(n), ny: new Float32Array(n), nz: new Float32Array(n).fill(1) }, D = depth * depth;
  for (let i = 0; i < n; i++) z[i] = far[i] > 0 ? Math.sqrt(Math.max(0, q[i]) * D) : 0;
  for (let y = 1; y < ny - 1; y++) for (let x = 1; x < nx - 1; x++) {
    const i = y * nx + x;
    if (far[i] < -1.5 * STEP) continue;
    const gx = (q[i + 1] - q[i - 1]) * D / (4 * STEP), gy = (q[i + nx] - q[i - nx]) * D / (4 * STEP), len = Math.hypot(gx, gy, z[i]) || 1;
    out.nx[i] = -gx / len; out.ny[i] = gy / len; out.nz[i] = z[i] / len;
  }
  return out;
}

/** Platte mit runder Kante der Breite r. Darunter ist sie base dick, das sind bei Maschinen die geraden Wände. */
function plate(o: Outline, nx: number, ny: number, base: number, high: number, r: number): Relief {
  const n = nx * ny, out: Relief = { z: new Float32Array(n), nx: new Float32Array(n), ny: new Float32Array(n), nz: new Float32Array(n).fill(1) }, { far } = o;
  for (let y = 1; y < ny - 1; y++) for (let x = 1; x < nx - 1; x++) {
    const i = y * nx + x, q = 1 - Math.max(0, Math.min(1, far[i] / r));
    out.z[i] = base + (high - base) * Math.sqrt(1 - q * q);
    if (!q || far[i] < -1.5 * STEP) continue;
    const gx = far[i + 1] - far[i - 1], gy = far[i + nx] - far[i - nx], len = Math.hypot(gx, gy);
    if (len < 1e-3) continue;
    const f = q * Math.min(1, len / STEP); // auf dem Grat zwischen zwei Kanten zeigt die Fläche nach vorn
    out.nx[i] = -gx / len * f; out.ny[i] = gy / len * f; out.nz[i] = Math.sqrt(1 - f * f);
  }
  return out;
}

type Skin = Mesh<BufferGeometry, MeshPhongMaterial>;
/** group trägt Drehpunkt und Bewegung, body darin nur die Dicke: So hängt der Löffel am Arm, ohne mitgestaucht zu werden */
type Bit = { group: Group; body: Group; at: { x: number; y: number }; z: number; move?: Move; time: { value: number }; bend: { value: number }; /** 0 = liegt flach, 1 = lebendig */ k: { value: number }; wave: number };
type Body = { group: Group; home: { x: number; y: number }; move: Move; bits: Bit[]; puffs: Skin[]; /** Fährt auf der Strecke */ drive?: Drive; shade?: ReturnType<typeof shadow>; /** Schatten am Boden für Figuren, die stehen */ blot?: ReturnType<typeof shadow>; ground: number; wide: number };
type Piece = { shape: Shape; depth: number; z: number; at?: [number, number]; wave: number; move?: Move; pair?: boolean; on?: number; /** Umrisse für gerade Seitenwände */ walls?: string[]; glow?: boolean };

/** Vorder- und Rückseite einer Figur, aus einer oder mehreren Schichten */
class Sheets {
  private readonly pos: number[] = [];
  private readonly normal: number[] = [];
  private readonly uv: number[] = [];
  private readonly index: number[] = [];
  private readonly rough: number[] = [];
  constructor(private readonly x0: number, private readonly y0: number, private readonly nx: number, private readonly ny: number, private readonly px: number, private readonly py: number) {}

  /** painted: was außerhalb des Umrisses noch gemalt ist, etwa Schnurrhaare. hidden: Ecken, die ohnehin im Inneren stecken. */
  add(from: Relief, { far, ex, ey }: Outline, base: number, painted?: Uint8Array, hidden?: (i: number) => boolean): void {
    const { nx, ny, x0, y0 } = this, at = new Int32Array(nx * ny).fill(-1), loose = Boolean(style.border);
    const corner = (i: number): number => {
      if (at[i] >= 0) return at[i];
      let u = i % nx, v = (i - u) / nx, z = from.z[i];
      // Ecken knapp außerhalb rücken auf den Umriss: Dort treffen sich Vorder- und Rückseite ohne Treppen
      if (far[i] <= 0) { z = base; if (far[i] > -1.5 * STEP && !loose) { u = ex[i]; v = ey[i]; } }
      at[i] = this.pos.length / 3;
      for (const side of [1, -1]) {
        this.pos.push((x0 + u + 0.5) * STEP - this.px, this.py - (y0 + v + 0.5) * STEP, z * side);
        this.normal.push(from.nx[i], from.ny[i], from.nz[i] * side);
        this.uv.push((u + 0.5) / nx, 1 - (v + 0.5) / ny);
      }
      return at[i];
    };
    const face = (to: number[], a: number, b: number, c: number) => { const i = corner(a), j = corner(b), k = corner(c); to.push(i, j, k, i + 1, k + 1, j + 1); };
    const inked = (u: number, v: number) => { const a = u + x0, b = v + y0; return u >= 0 && v >= 0 && u < nx && v < ny && a >= 0 && b >= 0 && a < GW && b < GH && painted![b * GW + a] > 0 && (loose || far[v * nx + u] < -STEP); };
    const wanted = (x: number, y: number, s: number) => {
      const x2 = Math.min(nx - 1, x + s), y2 = Math.min(ny - 1, y + s);
      let covered = Boolean(hidden);
      if (hidden) for (let v = y; v <= y2 && covered; v++) for (let u = x; u <= x2; u++) if (!hidden(v * nx + u)) { covered = false; break; }
      if (covered) return false;
      for (let v = y; v <= y2; v++) for (let u = x; u <= x2; u++) if (far[v * nx + u] > 0) return true;
      if (painted) for (let v = y - 1; v <= y2 + 1; v++) for (let u = x - 1; u <= x2 + 1; u++) if (inked(u, v)) return true;
      return false;
    };
    const lay = (to: number[], s: number) => {
      for (let y = 0; y < ny - 1; y += s) for (let x = 0; x < nx - 1; x += s) if (wanted(x, y, s)) {
        const x2 = Math.min(nx - 1, x + s), y2 = Math.min(ny - 1, y + s), i = y * nx + x, r = y * nx + x2, d = y2 * nx + x, e = y2 * nx + x2;
        // Die Diagonale so legen, dass am Rand keine Zacke stehen bleibt
        if (+(far[i] > 0) + +(far[e] > 0) > +(far[r] > 0) + +(far[d] > 0)) { face(to, i, d, e); face(to, i, e, r); } else { face(to, i, d, r); face(to, r, d, e); }
      }
    };
    lay(this.index, 1);
    // Dasselbe, aber nur jede dritte Ecke: für kleine Doppelgänger (shows.ts)
    lay(this.rough, 3);
  }

  geometry(): BufferGeometry {
    const geo = new BufferGeometry();
    geo.setAttribute("position", new BufferAttribute(new Float32Array(this.pos), 3));
    geo.setAttribute("normal", new BufferAttribute(new Float32Array(this.normal), 3));
    geo.setAttribute("uv", new BufferAttribute(new Float32Array(this.uv), 2));
    geo.setIndex(this.index);
    geo.userData.rough = this.rough;
    return geo;
  }
}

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
  if (p.shape.under) { skin.globalCompositeOperation = "source-atop"; skin.fillStyle = p.shape.dark ? DARK : main(p.shape, picture); p.shape.under(skin); }
  if (p.shape.trim) { skin.globalCompositeOperation = "source-atop"; skin.strokeStyle = main(p.shape, picture); p.shape.trim(skin); }
  bleed(skin, p.shape.flat);
  if (p.shape.cut) { skin.globalCompositeOperation = p.walls ? "source-atop" : "destination-out"; skin.fillStyle = DARK; p.shape.cut(skin); }
  const body = new Group(), group = new Group();
  group.add(body);
  group.userData.side = 1;
  const bit: Bit = { group, body, at: { x: 0, y: 0 }, z: p.z, move: p.move, time: { value: 0 }, bend: { value: 0 }, k: { value: 0 }, wave: p.wave };
  if (style.border) {
    const g = canvas(skin.canvas.width, skin.canvas.height);
    for (let i = 0; i < 16; i++) g.drawImage(skin.canvas, cos(i * PI / 8) * style.border, sin(i * PI / 8) * style.border);
    g.globalCompositeOperation = "source-in"; g.fillStyle = "#fffdf7"; g.fillRect(0, 0, g.canvas.width, g.canvas.height);
    skin.setTransform(1, 0, 0, 1, 0, 0); skin.globalCompositeOperation = "destination-over"; skin.drawImage(g.canvas, 0, 0);
  }
  const deep = style.most ? Math.min(style.most, p.depth * style.thick) : p.depth * style.thick;
  const map = new CanvasTexture(skin.canvas);
  map.colorSpace = SRGBColorSpace; map.anisotropy = 4;
  const mat = new MeshPhongMaterial({ map, alphaTest: 0.5, specular: p.walls ? 0x111111 : 0x303030, shininess: p.walls ? 35 : 48 });
  const flatBox = p.walls && !style.bevel;
  if (flatBox) { finish(mat, bit.k); body.add(new Mesh(sheets(x0 * STEP - px, py - y0 * STEP, nx * STEP, ny * STEP, p.depth), mat), walls(p.walls!, p.depth, px, py, picture, bit.k)); return bit; }

  const whole = p.walls || style.shape !== "rund", rim = outline(whole ? all.alpha : cells(p.shape.flat).alpha, x0, y0, nx, ny);
  const skinned = new Sheets(x0, y0, nx, ny, px, py);
  let base = 0;
  if (whole) {
    // Platte mit runder Kante. Maschinen haben dazwischen gerade Wände, alles andere ist nur so dick wie die Rundung.
    const r = p.walls ? Math.min(style.bevel, deep * 0.8) : style.shape as number;
    base = p.walls ? deep - r : 0;
    skinned.add(plate(rim, nx, ny, base, deep, r), rim, base, all.alpha);
  } else if (p.shape.inner) {
    // Dickes und Dünnes sind zwei Körper, die ineinander stecken. So ist die Naht dazwischen glatt.
    const fat = outline(cells(p.shape.solid).alpha, x0, y0, nx, ny), thick = inflate(fat, nx, ny, deep), thin = inflate(rim, nx, ny, Math.min(deep, 20));
    skinned.add(thin, rim, 0, all.alpha, (i) => fat.far[i] > 0 && thick.z[i] > thin.z[i] + 4);
    skinned.add(thick, fat, 0);
  } else skinned.add(inflate(rim, nx, ny, deep), rim, 0, all.alpha);
  const geo = skinned.geometry();
  const { time, bend } = bit, side = new CanvasTexture(seamless(skin.canvas, p.shape, [x0 * STEP, y0 * STEP]));
  side.colorSpace = SRGBColorSpace; side.anisotropy = 4;
  mat.userData.side = side;
  const edgeColor = style.edge && linear(style.edge).map((v) => v.toFixed(4)).join(", ");
  mat.onBeforeCompile = (s) => {
    s.uniforms.time = time; s.uniforms.bend = bend; s.uniforms.sideMap = { value: side };
    // Von vorn der gemalte Umriss, gedreht die Farbe daneben: Sonst zieht sich die Linie als schwarzes Band um die Figur
    s.fragmentShader = "uniform sampler2D sideMap;\nvarying float vFront, vNz;\n" + s.fragmentShader
      .replace("#include <map_fragment>", "vec4 skin = mix(texture2D(sideMap, vMapUv), texture2D(map, vMapUv), smoothstep(0.80, 0.97, vFront));\n" + (edgeColor ? `skin.rgb = mix(texture2D(map, vMapUv).rgb, vec3(${edgeColor}), (1.0 - smoothstep(0.45, 0.62, vNz)) * vK);\n` : "") + "diffuseColor *= skin;")
      .replace("#include <opaque_fragment>", "float rim = 1.0 - abs(dot(normal, normalize(vViewPosition)));\noutgoingLight *= 1.0 - " + (style.edge ? "0.0" : "0.45") + " * smoothstep(0.72, 1.0, rim) * (1.0 - smoothstep(0.80, 0.97, vFront));\n#include <opaque_fragment>");
    s.vertexShader = "uniform float time, bend;\nvarying float vFront, vNz;\n" + s.vertexShader.replace("#include <begin_vertex>",
      `#include <begin_vertex>\nvNz = abs(normal.z);\nvFront = abs(dot(normalize((modelViewMatrix * vec4(0.0, 0.0, 1.0, 0.0)).xyz), normalize((modelViewMatrix * vec4(position, 1.0)).xyz)));\ntransformed.z += bend * uv.x * uv.x * sin(time * 6.0 - uv.x * 4.0);`);
  };
  finish(mat, bit.k, p.glow);
  const front = new Mesh(geo, mat);
  front.userData.glow = p.glow;
  body.add(front);
  if (p.walls) body.add(walls(p.walls, base, px, py, picture, bit.k));
  return bit;
}

/** Farbe ein paar Punkte über den Umriss hinausziehen. So endet die Figur an ihrer Form, und die ist weich, statt an den Pixeln der Haut. */
function bleed(skin: G, form: (g: G) => void): void {
  const w = skin.canvas.width, h = skin.canvas.height, wide = canvas(w, h), { e, f } = skin.getTransform();
  for (let i = 0; i < 8; i++) wide.drawImage(skin.canvas, cos(i * PI / 4) * 5, sin(i * PI / 4) * 5);
  // Nur rund um die Flächen, Schnurrhaare bleiben dünn
  const near = canvas(w, h), core = canvas(w, h);
  core.translate(e, f); form(core);
  for (let i = 0; i < 8; i++) near.drawImage(core.canvas, cos(i * PI / 4) * 5, sin(i * PI / 4) * 5);
  wide.globalCompositeOperation = "destination-in"; wide.drawImage(near.canvas, 0, 0);
  skin.save(); skin.setTransform(1, 0, 0, 1, 0, 0); skin.globalCompositeOperation = "destination-over"; skin.drawImage(wide.canvas, 0, 0); skin.restore();
  for (const g of [wide, near, core]) g.canvas.width = g.canvas.height = 0;
}

/** Dieselbe Haut, aber am Rand ohne Umriss: Die Farbe von innen läuft bis an die Kante */
function seamless(skin: HTMLCanvasElement, shape: Shape, [ox, oy]: [number, number]): HTMLCanvasElement {
  const w = skin.width, h = skin.height, inner = canvas(w, h), out = canvas(w, h), dirs = Array.from({ length: 8 }, (_, i) => [cos(i * PI / 4), sin(i * PI / 4)]);
  inner.drawImage(skin, 0, 0);
  inner.globalCompositeOperation = "destination-in";
  for (const [x, y] of dirs) inner.drawImage(skin, x * 18, y * 18);
  // Gemalte Linien kommen erst am Ende wieder dazu, sonst verschmieren sie
  if (shape.lines) { inner.globalCompositeOperation = "destination-out"; inner.translate(-ox, -oy); shape.lines(inner, 14); inner.setTransform(1, 0, 0, 1, 0, 0); }
  // Ebenso die Linie, an der ein dicker Teil aus einem dünnen steigt
  if (shape.inner) {
    const band = canvas(w, h), fat = canvas(w, h);
    fat.translate(-ox, -oy); shape.solid(fat);
    for (const [x, y] of dirs) band.drawImage(fat.canvas, x * 8, y * 8);
    fat.setTransform(1, 0, 0, 1, 0, 0); fat.globalCompositeOperation = "destination-in";
    const whole = canvas(w, h); whole.drawImage(fat.canvas, 0, 0);
    for (const [x, y] of dirs) fat.drawImage(whole.canvas, x * 14, y * 14);
    band.globalCompositeOperation = "destination-out"; band.drawImage(fat.canvas, 0, 0);
    inner.globalCompositeOperation = "destination-out"; inner.drawImage(band.canvas, 0, 0);
  }
  out.drawImage(inner.canvas, 0, 0);
  out.globalCompositeOperation = "destination-over";
  for (const r of [5, 10, 15, 20, 28, 36]) for (const [x, y] of dirs) out.drawImage(inner.canvas, x * r, y * r);
  // Dünnes wie Schnurrhaare hat kein Inneres und bleibt, wie es ist
  out.drawImage(skin, 0, 0);
  // Ein Hauch über den Rand hinaus, sonst blitzt zwischen Vorder- und Rückseite der Hintergrund durch
  const g = inner; g.globalCompositeOperation = "copy"; g.drawImage(skin, 0, 0); g.globalCompositeOperation = "source-over";
  for (const [x, y] of dirs) g.drawImage(skin, x * 4, y * 4);
  out.globalCompositeOperation = "destination-in";
  out.drawImage(g.canvas, 0, 0);
  if (shape.lines) {
    g.globalCompositeOperation = "copy"; g.fillStyle = "rgba(0,0,0,0)"; g.fillRect(0, 0, w, h); g.globalCompositeOperation = "source-over";
    g.translate(-ox, -oy); shape.lines(g, INK + 2); g.setTransform(1, 0, 0, 1, 0, 0);
    g.globalCompositeOperation = "source-in"; g.drawImage(skin, 0, 0);
    out.globalCompositeOperation = "source-over"; out.drawImage(g.canvas, 0, 0);
  }
  inner.canvas.width = inner.canvas.height = 0;
  return out.canvas;
}

/** Vorder- und Rückseite einer Maschine, beide mit der Bemalung */
function sheets(x: number, y: number, w: number, h: number, d: number): BufferGeometry {
  const geo = new BufferGeometry(), at = (z: number) => [x, y, z, x + w, y, z, x, y - h, z, x + w, y - h, z];
  geo.setAttribute("position", new BufferAttribute(new Float32Array([...at(d), ...at(-d)]), 3));
  geo.setAttribute("normal", new BufferAttribute(new Float32Array([...Array(4).fill([0, 0, 1]), ...Array(4).fill([0, 0, -1])].flat()), 3));
  geo.setAttribute("uv", new BufferAttribute(new Float32Array([0, 1, 1, 1, 0, 0, 1, 0, 0, 1, 1, 1, 0, 0, 1, 0]), 2));
  geo.setIndex([0, 2, 1, 1, 2, 3, 4, 5, 6, 5, 7, 6]);
  return geo;
}

type Rgb = [number, number, number];
const isInk = (c: Rgb) => Math.abs(c[0] - 38) + Math.abs(c[1] - 34) + Math.abs(c[2] - 43) < 26;
/** Farbe im gemalten Bild. Das Auslesen ist teuer, darum je Bild nur einmal. */
let seen: { picture: HTMLCanvasElement; px: Uint8ClampedArray; coarse: Uint8ClampedArray } | null = null;
function look(picture: HTMLCanvasElement): NonNullable<typeof seen> {
  if (seen?.picture !== picture) {
    const small = canvas(GW, GH);
    small.drawImage(picture, 0, 0, W / STEP, H / STEP);
    seen = { picture, px: picture.getContext("2d")!.getImageData(0, 0, W, H).data, coarse: small.getImageData(0, 0, GW, GH).data };
  }
  return seen;
}
/** Vorherrschende Farbe des sichtbaren Teils */
function main(shape: Shape, picture: HTMLCanvasElement): string {
  const own = cells(shape.flat).alpha, hidden = shape.under ? cells(shape.under).alpha : null, { coarse } = look(picture), votes = new Map<number, { n: number; c: Rgb }>();
  for (let i = 0; i < own.length; i++) if (own[i] > 200 && !hidden?.[i]) {
    const c: Rgb = [coarse[i * 4], coarse[i * 4 + 1], coarse[i * 4 + 2]];
    if (isInk(c)) continue;
    const key = (c[0] >> 5) << 6 | (c[1] >> 5) << 3 | c[2] >> 5, v = votes.get(key);
    if (v) v.n++; else votes.set(key, { n: 1, c });
  }
  const best = [...votes.values()].sort((a, b) => b.n - a.n)[0];
  return best ? `rgb(${best.c.join()})` : PAPER;
}

/** Seitenwände entlang der Umrisse, in der Farbe, die innen daneben gemalt ist */
/** three rechnet linear */
const toLinear = (s: number) => s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
const linear = (hex: string): Rgb => [1, 3, 5].map((i) => toLinear(parseInt(hex.slice(i, i + 2), 16) / 255)) as Rgb;
function walls(outlines: string[], d: number, px: number, py: number, picture: HTMLCanvasElement, k: { value: number }): Skin {
  const pos: number[] = [], normal: number[] = [], color: number[] = [], image = look(picture).px;
  const plain = style.edge && linear(style.edge);
  const sample = (x: number, y: number, nx: number, ny: number): Rgb => {
    if (plain) return plain;
    let c: Rgb = [255, 253, 247];
    for (const far of [13, 20, 28, 38]) {
      const u = Math.round(x + nx * far), v = Math.round(y + ny * far);
      if (u < 0 || v < 0 || u >= W || v >= H) break;
      const i = (v * W + u) * 4;
      c = [image[i], image[i + 1], image[i + 2]];
      if (!isInk(c)) break;
    }
    return c.map((q) => toLinear(q / 255)) as Rgb;
  };
  for (const outline of outlines) {
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", outline);
    const long = path.getTotalLength(), count = Math.max(8, Math.round(long / 12)), p = Array.from({ length: count }, (_, i) => path.getPointAtLength(i * long / count));
    let area = 0;
    p.forEach((a, i) => { const b = p[(i + 1) % count]; area += a.x * b.y - b.x * a.y; });
    const turn = area > 0 ? 1 : -1;
    // Richtung nach innen je Stück. An sanften Biegungen wird gemittelt, echte Ecken bleiben kantig.
    const way = p.map((a, i) => { const b = p[(i + 1) % count], len = Math.hypot(b.x - a.x, b.y - a.y) || 1; return [-(b.y - a.y) / len * turn, (b.x - a.x) / len * turn]; });
    const soft = (i: number, j: number) => { const [ax, ay] = way[i], [bx, by] = way[(j + count) % count]; if (ax * bx + ay * by < 0.75) return [-ax, ay]; const l = Math.hypot(ax + bx, ay + by); return [-(ax + bx) / l, (ay + by) / l]; };
    p.forEach((a, i) => {
      const b = p[(i + 1) % count], len = Math.hypot(b.x - a.x, b.y - a.y);
      if (len < 0.01) return;
      const nx = -(b.y - a.y) / len * turn, ny = (b.x - a.x) / len * turn; // nach innen
      const c = sample((a.x + b.x) / 2, (a.y + b.y) / 2, nx, ny), grow = 4.5;
      const ax = a.x - nx * grow - px, ay = py - a.y + ny * grow, bx = b.x - nx * grow - px, by = py - b.y + ny * grow;
      pos.push(ax, ay, d, ax, ay, -d, bx, by, d, bx, by, d, ax, ay, -d, bx, by, -d);
      const l = soft(i, i - 1), m = soft(i, i + 1);
      for (const q of [l, l, m, m, l, m]) { normal.push(q[0], q[1], 0); color.push(...c); }
    });
  }
  const geo = new BufferGeometry();
  geo.setAttribute("position", new BufferAttribute(new Float32Array(pos), 3));
  geo.setAttribute("normal", new BufferAttribute(new Float32Array(normal), 3));
  geo.setAttribute("color", new BufferAttribute(new Float32Array(color), 3));
  // Beide Seiten sichtbar, aber mit der Normale nach außen: Die Umlaufrichtung der Pfade ist nicht einheitlich
  const mat = new MeshPhongMaterial({ vertexColors: true, side: DoubleSide, specular: 0x111111 });
  mat.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace("#include <normal_fragment_begin>", "vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;"); };
  finish(mat, k);
  return new Mesh(geo, mat);
}

/** Warmer Schein hinter der Sonne, in ihrer Farbe */
function halo(color: Color, r: number): Mesh<PlaneGeometry, MeshBasicMaterial> {
  const g = canvas(128, 128), fade = g.createRadialGradient(64, 64, 12, 64, 64, 64);
  for (const [at, a] of [[0, 1], [0.3, 0.72], [0.55, 0.28], [0.8, 0.07], [1, 0]]) fade.addColorStop(at, `rgba(255,255,255,${a})`);
  g.fillStyle = fade; g.fillRect(0, 0, 128, 128);
  const m = new Mesh(new PlaneGeometry(r * 6, r * 6), new MeshBasicMaterial({ map: new CanvasTexture(g.canvas), color, transparent: true, depthWrite: false }));
  m.renderOrder = -20; m.frustumCulled = false;
  return m;
}

/** Wölkchen aus dem Auspuff */
const PUFFS = 5;
function puff(o: Skin, t: number, k: number, i: number): void {
  const age = (t * 0.7 + i / PUFFS) % 1;
  o.position.set(o.userData.x - age * 130, o.userData.y + age * 120, 0);
  o.scale.setScalar(Math.max(0.001, k * Math.min(1, t) * 52 * Math.sin(Math.PI * Math.sqrt(age))));
}

function assemble(at: [number, number] | undefined, move: Move, pieces: Piece[], picture: HTMLCanvasElement, exhaust?: [number, number], road?: Drive, ground?: [number, number]): Body {
  const group = new Group(), areas = pieces.map((p) => cells((g) => p.shape.paint(g, INK))), [cx, cy] = at ?? middle(areas[0]);
  const bits: Bit[] = [], pivots: [number, number][] = [], first: Bit[] = [];
  pieces.forEach((p, i) => {
    const pivot = pivots[i] = p.at ?? [cx, cy], parent = p.on === undefined ? null : first[p.on], [ox, oy] = p.on === undefined ? [cx, cy] : pivots[p.on];
    const b = first[i] = build(p, areas[i], pivot, picture);
    b.at = { x: pivot[0] - ox, y: oy - pivot[1] };
    (parent?.group ?? group).add(b.group);
    bits.push(b);
    if (!p.pair) return;
    // Zwilling auf der anderen Seite, teilt sich Form und Haut
    const twin = b.group.clone();
    twin.userData = { side: -1 };
    (parent?.group ?? group).add(twin);
    bits.push({ ...b, group: twin, body: twin.children[0] as Group, z: -b.z });
  });
  // Höhe der Mitte über dem Drehpunkt, für Überschläge
  const top = Math.min(...areas.map((c) => c.y)), bottom = Math.max(...areas.map((c) => c.y + c.h));
  group.userData.mid = cy - (top + bottom) / 2 * STEP;
  const puffs = exhaust ? Array.from({ length: PUFFS }, () => {
    const m: Skin = new Mesh(new SphereGeometry(1, 14, 10), new MeshPhongMaterial({ color: 0xdfe4e8 }));
    m.userData = { x: exhaust[0] - cx, y: cy - exhaust[1] };
    return m;
  }) : [];
  if (puffs.length) group.add(...puffs);
  const shade = road && shadow((Math.max(...areas.map((c) => c.x + c.w)) - Math.min(...areas.map((c) => c.x))) * STEP * 0.5, Math.max(...pieces.map((p) => p.depth + Math.abs(p.z))) * 1.15);
  if (shade) group.add(shade);
  const blot = ground && shadow(1, 1);
  if (blot) { blot.rotation.x = 0; blot.frustumCulled = false; }
  group.traverse((m) => { m.frustumCulled = false; if (m instanceof Mesh && m !== shade && m !== blot) m.castShadow = m.receiveShadow = !m.userData.glow; });
  return { group, home: { x: cx - W / 2, y: H / 2 - cy - (road ? FLOOR : 0) }, move, bits, puffs, drive: road, shade, blot, ground: ground ? H / 2 - ground[0] : 0, wide: ground?.[1] ?? 0 };
}

/** Teile eines Ausmalbilds */
function pieces(sheet: SheetId, actor: Actor): Piece[] {
  const pic = PICTURES[sheet], paths = (list: string[] | undefined, which: number[] = []) => which.map((i) => new Path2D(list![i]));
  return actor.parts.map((p) => {
    const some = (list: Path2D[]) => p.only ? p.areas.map((i) => { const [first, ...rest] = pic.areas[i].split(/(?=M)/); return new Path2D(p.only === "first" ? first : rest.join("")); }) : list;
    const areas = some(paths(pic.areas, p.areas)), solid = some(paths(pic.areas, p.solid ?? p.areas)), ink = paths(pic.ink, p.ink), black = paths(pic.black, p.black), cut = paths(pic.areas, p.cut), under = paths(pic.areas, p.under);
    const fill = (g: G, list: Path2D[]) => { g.fillStyle = PAPER; for (const d of list) g.fill(d); };
    const full = (g: G, list: Path2D[]) => { fill(g, list); g.strokeStyle = PAPER; g.lineWidth = INK; g.lineJoin = "round"; for (const d of list) g.stroke(d); };
    const shape: Shape = {
      paint(g, line) {
        fill(g, [...areas, ...black]);
        g.strokeStyle = PAPER; g.lineWidth = line; g.lineJoin = g.lineCap = "round";
        for (const d of [...areas, ...ink]) g.stroke(d);
      },
      flat: (g) => full(g, areas), solid: (g) => full(g, solid),
    };
    shape.inner = Boolean(p.solid) && !p.box;
    if (ink.length) shape.lines = (g, wide) => { g.strokeStyle = PAPER; g.lineWidth = wide; g.lineCap = "round"; for (const d of ink) g.stroke(d); };
    // Mit Umriss, damit von der Linie des Nachbarn nichts stehen bleibt
    const over = (g: G, list: Path2D[]) => { g.strokeStyle = g.fillStyle; g.lineWidth = 13; for (const d of list) { g.fill(d); g.stroke(d); } };
    if (cut.length) shape.cut = p.box ? (g) => over(g, cut) : (g) => fill(g, cut);
    if (under.length) shape.under = (g) => over(g, under);
    shape.dark = p.dark;
    if (p.bare) shape.trim = (g) => { g.lineWidth = 26; g.stroke(areas[0]); };
    return { shape, depth: p.depth, z: p.z ?? 0, at: p.at, wave: p.wave ?? 0, move: p.move, pair: p.pair, on: p.on, glow: p.glow, walls: p.box ? p.areas.map((i) => pic.areas[i]) : undefined };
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
    const paint = layer((i) => around[i] * 255 / 9), wipe = layer(() => 255);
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
    return { shape: { paint, flat: paint, solid: paint, wipe, rim: (to: G) => { to.drawImage(edge.canvas, 0, 0, GW * STEP, GH * STEP); } }, depth: Math.min(130, 14 + Math.sqrt(list.length) * STEP * 0.22), z: 0, wave: 0 };
  });
}

/** Wo eine Figur aufgestanden ist, geht der Hintergrund weiter: Zeile für Zeile mit der Farbe von links und rechts gefüllt */
function heal(page: G, hole: (g: G) => void): void {
  const { alpha } = cells(hole), g = canvas(GW, GH);
  g.drawImage(page.canvas, 0, 0, GW, GH);
  const img = g.getImageData(0, 0, GW, GH), px = img.data, old = px.slice();
  const dark = (x: number, y: number) => { const i = y * GW + x; return x >= 0 && y >= 0 && x < GW && y < GH && !alpha[i] && old[i * 4] + old[i * 4 + 1] + old[i * 4 + 2] < 230; };
  // Umrisse zählen nicht als Hintergrund, dunkel Ausgemaltes schon
  const good = (x: number, y: number) => !alpha[y * GW + x] && (!dark(x, y) || ((dark(x - 4, y) || dark(x + 4, y)) && (dark(x, y - 4) || dark(x, y + 4))));
  const far = (i: number, j: number) => Math.abs(old[i * 4] - old[j * 4]) + Math.abs(old[i * 4 + 1] - old[j * 4 + 1]) + Math.abs(old[i * 4 + 2] - old[j * 4 + 2]);
  for (let y = 0; y < GH; y++) {
    const row = y * GW, from: number[] = [];
    for (let x = 0; x < GW; x++) if (good(x, y)) from.push(x);
    if (!from.length) { if (y) for (let x = 0; x < GW; x++) if (alpha[row + x]) px.copyWithin((row + x) * 4, (row + x - GW) * 4, (row + x - GW) * 4 + 3); continue; }
    for (let k = 0; k <= from.length; k++) {
      let a = from[k - 1] ?? from[0], b = from[k] ?? from[k - 1];
      const start = k ? a + 1 : 0, end = k < from.length ? b : GW;
      if (start >= end) continue;
      // Zwei verschiedene Farben: Die häufigere ist der Hintergrund, sonst gäbe es einen Schmierstreifen
      if (far(row + a, row + b) > 60) { const votes = (q: number) => from.filter((x) => far(row + x, row + q) < 60).length; if (votes(a) < votes(b)) a = b; else b = a; }
      for (let x = start; x < end; x++) if (alpha[row + x]) for (let c = 0; c < 3; c++) {
        const f = b > a ? (x - a) / (b - a) : 0;
        px[(row + x) * 4 + c] = px[(row + a) * 4 + c] * (1 - f) + px[(row + b) * 4 + c] * f;
      }
    }
  }
  for (let i = 0; i < alpha.length; i++) if (!alpha[i]) px[i * 4 + 3] = 0;
  g.putImageData(img, 0, 0);
  page.drawImage(g.canvas, 0, 0, GW * STEP, GH * STEP);
}

export class Alive {
  /** Blatt ohne die Figuren, darüber die Figuren */
  private readonly page = canvas(W, H);
  private readonly view = document.createElement("canvas");
  private gl: WebGLRenderer | null = null;
  private readonly scene = new Scene();
  private readonly camera = new PerspectiveCamera(FOV, W / H, 100, 6000);
  private readonly ambient = new AmbientLight(0xffffff);
  private readonly sun = new DirectionalLight(0xffffff);
  /** Schwaches Licht von vorn: Was der Sonne abgewandt ist, bleibt erkennbar */
  private readonly fill = new DirectionalLight(0xffffff);
  private halo: { mesh: ReturnType<typeof halo>; of: Body } | null = null;
  private bodies: Body[] = [];
  private track = TRACKS[0];
  private stage: Stage | null = null;
  private show: Show | null = null;
  private props: { group: Group; frame(t: number, k: number): void } | null = null;
  private from = 0;
  private stopAt = 0;
  private last = 0;
  readonly layers = [this.page.canvas, this.view];

  constructor() {
    // Bildebene z = 0 deckt sich genau mit dem Blatt
    this.camera.position.z = H / 2 / Math.tan(FOV * Math.PI / 360);
    this.fill.position.set(0, 300, 1000);
    this.sun.castShadow = true;
    const { camera, mapSize } = this.sun.shadow;
    camera.left = -1500; camera.right = 1500; camera.top = 1300; camera.bottom = -1300; camera.near = 200; camera.far = 6000;
    mapSize.set(2048, 2048); this.sun.shadow.normalBias = 5; this.sun.shadow.bias = -0.0006; this.sun.shadow.radius = 3;
    this.scene.add(this.ambient, this.sun, this.fill);
    this.hide();
  }

  private renderer(): WebGLRenderer {
    const gl = new WebGLRenderer({ canvas: this.view, alpha: true, antialias: true, powerPreference: "high-performance" });
    gl.shadowMap.enabled = true; gl.shadowMap.type = PCFSoftShadowMap;
    return gl;
  }
  /** Schafft das Tablet die Bilder nicht flüssig, wird etwas gröber gezeichnet, statt zu ruckeln */
  private sharp = 2;
  private slow = 0;
  private pace(gap: number): void {
    if (gap > 200) return; // App war im Hintergrund
    this.slow = Math.max(0, this.slow + (gap > 24 ? 1 : -0.5));
    if (this.slow > 45 && this.sharp > 1.2) { this.sharp = Math.max(1.2, this.sharp - 0.4); this.slow = 0; }
  }

  /** 3D vorab aufwecken, damit der erste Zauberstab nicht auf Grafikkarte und Shader wartet */
  warm(): void {
    if (this.from || this.gl) return;
    try { this.gl = this.renderer(); this.gl.setSize(64, 48, false); this.gl.render(this.scene, this.camera); } catch { /* kein 3D */ }
  }
  get running(): boolean { return this.from > 0 && !this.stopAt; }

  /** Tut nichts, wenn das Tablet kein 3D kann oder das leere Blatt noch leer ist */
  start(sheet: SheetId, picture: HTMLCanvasElement, variant: number): void {
    this.clear();
    try { this.gl ??= this.renderer(); } catch { return; }
    const actors = ACTORS[sheet], list = ACTS[sheet], show = this.show = list ? list[variant % list.length] : null;
    const cast = actors ? actors.map((a, i) => ({ at: a.at, move: show?.act ? ((o, t, k, home, trip) => (show.act!(i) ?? a.move)(o, t, k, home, trip)) as Move : show ? show.moves?.[i] ?? a.move : moveFor(a, variant, i), ground: a.ground, puffs: a.puffs, drive: a.drive, pieces: pieces(sheet, a) }))
      : blobs(picture).map((p, i) => ({ at: undefined, ground: undefined, puffs: undefined, drive: undefined, move: blobMove(variant, i), pieces: [p] }));
    if (!cast.length) return;
    this.bodies = cast.map((c) => assemble(c.at, c.move, c.pieces, picture, c.puffs, c.drive, c.ground));
    this.daylight(actors?.findIndex((a) => a.light) ?? -1, cast.map((c) => c.pieces), picture);
    seen = null;
    const lead = cast.find((c) => c.drive)?.drive;
    this.track = TRACKS[(show ? show.track ?? 0 : variant) % TRACKS.length];
    if (lead) this.scene.add((this.stage = new Stage(this.track, lead.surface ?? "road", picture, LAWNS[sheet] ?? LAWN, Boolean(show?.own))).group);
    for (const b of this.bodies) { (b.drive ? this.stage!.group : this.scene).add(b.group); if (b.blot) this.scene.add(b.blot); }
    if (show?.props) {
      const group = new Group();
      (lead ? this.stage!.group : this.scene).add(group);
      this.props = { group, frame: show.props({ figures: this.bodies.map((b) => b.group), homes: this.bodies.map((b) => b.home), place: group, sun: sheet === "eule" || sheet === "rakete" ? -1 : actors?.findIndex((a) => a.light) ?? -1 }) };
    }
    this.page.drawImage(picture, 0, 0);
    for (const c of cast) for (const p of c.pieces) (p.shape.wipe ?? p.shape.paint)(this.page, 13);
    if (actors) heal(this.page, (g) => { for (const c of cast) for (const p of c.pieces) p.shape.paint(g, 30); });
    // Das erste Bild dauert am längsten (Shader, Texturen), die Uhr läuft erst danach
    this.from = this.last = performance.now();
    this.frame(this.from);
    this.from = this.last = performance.now();
    for (const l of this.layers) l.hidden = false;
  }

  /** Das Licht kommt von dort, wo die Sonne gemalt ist, mit einem Hauch ihrer Farbe. Ohne Sonne von links oben. */
  private daylight(index: number, parts: Piece[][], picture: HTMLCanvasElement): void {
    const b = this.bodies[index];
    this.sun.color.set(0xffffff);
    if (!b) sunlight.value.set(-0.45, 1, 0.55);
    else {
      sunlight.value.set(b.home.x / 620, 1, 0.3);
      const color = new Color(main(parts[index][0].shape, picture)), { r, g, b: blue } = color, white = Math.min(r, g, blue) > 0.8;
      if (white) color.set(0xfff0b0);
      this.sun.color.lerp(color, 0.25).multiplyScalar(1 / Math.max(this.sun.color.r, this.sun.color.g, this.sun.color.b));
      this.halo = { mesh: halo(color.lerp(new Color(0xffffff), 0.25), b.wide || 100), of: b };
      this.scene.add(this.halo.mesh);
    }
    sunlight.value.normalize();
    this.sun.position.copy(sunlight.value).multiplyScalar(2800);
  }

  stop(): void { if (this.running) this.stopAt = performance.now(); }
  /** Sofort weg, ohne Rückweg */
  clear(): void {
    for (const o of [...this.bodies.map((b) => b.group), ...this.bodies.flatMap((b) => b.blot ? [b.blot] : []), ...(this.props ? [this.props.group] : []), ...(this.stage ? [this.stage.group] : []), ...(this.halo ? [this.halo.mesh] : [])]) {
      o.traverse((m) => { if (m instanceof Mesh) { const q = m as Skin; q.geometry.dispose(); q.material.map?.dispose(); (q.material.userData.side as CanvasTexture | undefined)?.dispose(); q.material.dispose(); } });
      o.removeFromParent();
    }
    this.stage = this.props = this.show = this.halo = null;
    this.bodies = [];
    this.from = this.stopAt = 0;
    this.hide();
  }
  private hide(): void { for (const l of this.layers) l.hidden = true; }

  frame(now: number): void {
    if (!this.from || !this.gl) return;
    // Ruckelt es am Anfang, wartet die Animation, statt den Start zu überspringen
    if (!this.stopAt && now - this.from < 1500 && now - this.last > 60) this.from += now - this.last - 60;
    if (this.gl && now > this.from + 1500) this.pace(now - this.last);
    this.last = now;
    const back = this.stopAt ? (now - this.stopAt) / 800 : 0;
    if (back >= 1) return this.clear();
    const ease = (v: number) => { const q = Math.max(0, Math.min(1, v)); return q * q * (3 - 2 * q); };
    // Erst aufblasen, dann loslegen; auf dem Rückweg steht die Zeit still
    const age = ((this.stopAt || now) - this.from) / 1000, k = ease(age / 1.1) * (1 - ease(back)), t = style.fps ? Math.floor(Math.max(0, age - 1.1) * style.fps) / style.fps : Math.max(0, age - 1.1);
    this.ambient.intensity = Math.PI * (1 - 0.5 * k);
    this.sun.intensity = Math.PI * 0.72 * k;
    this.fill.intensity = Math.PI * 0.2 * k;
    this.sun.shadow.intensity = 0.75 * k;
    this.stage?.frame(k, t);
    for (const b of this.bodies) {
      b.group.position.set(b.home.x, b.home.y, 0);
      calm();
      const trip = b.drive && (this.show?.own ? this.show.own(b.group, t, k, b.home) : drive(b.group, this.track, b.drive, t, k, b.home));
      if (!trip) b.move(b.group, t, k, b.home);
      if (b.shade) b.shade.material.opacity = 0.2 * k;
      if (b.blot) {
        // Schatten bleibt am Boden und wird blasser, je höher die Figur springt
        const high = Math.max(0, b.group.position.y - b.home.y), s = b.group.scale.x / (1 + high / 500), z = b.group.position.z, far = 1903 / (1903 - z);
        const lean = -sunlight.value.x / sunlight.value.y; // fällt von der Sonne weg
        b.blot.position.set(b.group.position.x + lean * (b.wide * 0.35 * s + high * 0.5), b.ground + (far - 1) * 90 * Math.sign(z), z - 230 * s);
        b.blot.scale.set(b.wide * s * (1 + 0.3 * Math.abs(lean)), 34 * s, 1); b.blot.material.opacity = 0.26 * k / (1 + high / 160);
      }
      for (const [i, c] of b.bits.entries()) {
        // Flach liegen alle Teile fast aufeinander: der Reihe nach stapeln, sonst flimmern sie durcheinander
        c.group.position.set(c.at.x, c.at.y, c.z * k + (1 - k) * 3 * i * (c.group.userData.side as number));
        c.body.scale.z = Math.max(0.01, k);
        c.move?.(c.group, t, k, c.at, trip);
        c.k.value = k; c.time.value = t; c.bend.value = c.wave * k * Math.min(1, t);
      }
      b.puffs.forEach((m, i) => puff(m, t, k, i));
    }
    this.props?.frame(t, k);
    if (this.halo) {
      const { mesh, of } = this.halo, q = of.group;
      mesh.position.set(q.position.x, q.position.y, q.position.z - 90); mesh.scale.setScalar(q.scale.x * (1 + 0.06 * sin(t * 2.2 - 0.5)));
      mesh.material.opacity = 0.75 * k;
    }
    const w = this.view.clientWidth, h = this.view.clientHeight, ratio = Math.min(this.sharp, devicePixelRatio);
    if (w && (this.view.width !== Math.floor(w * ratio) || this.view.height !== Math.floor(h * ratio))) { this.gl.setPixelRatio(ratio); this.gl.setSize(w, h, false); }
    this.gl.render(this.scene, this.camera);
  }
}
