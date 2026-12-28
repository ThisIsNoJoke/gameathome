// client/alive.ts — Erweckt Gemaltes zum Leben: aufgeblasen zu 3D, mit der Farbe der Kinder als Haut.
// Am gemalten Bild ändert sich nichts, beim Anhalten kehrt jede Figur an ihren Platz zurück.
import { AmbientLight, BufferAttribute, BufferGeometry, CanvasTexture, DirectionalLight, DoubleSide, Group, Mesh, MeshPhongMaterial, PerspectiveCamera, Scene, SphereGeometry, SRGBColorSpace, WebGLRenderer } from "three";
import { H, W, type SheetId } from "../shared";
import { calm } from "./mood";
import { SHOWS, type Show } from "./shows";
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
type Shape = { paint(g: G, line: number): void; flat(g: G): void; solid(g: G): void; cut?(g: G): void; under?(g: G): void; dark?: boolean; trim?(g: G): void; rim?(g: G): void; wipe?(g: G): void };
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
  const inside = new Uint8Array(nx * ny), list: number[] = [];
  let z = new Float32Array(nx * ny), top = 1e-6;
  for (let y = 1; y < ny - 1; y++) for (let x = 1; x < nx - 1; x++) { const u = x + x0, v = y + y0; if (u >= 0 && v >= 0 && u < GW && v < GH && from[v * GW + u] > 127) { inside[y * nx + x] = 1; list.push(y * nx + x); } }
  const cellsIn = Int32Array.from(list); // nur die Zellen innen, nicht jedes Mal das ganze Rechteck
  for (let round = 0; round < 260; round++) for (let k = 0; k < cellsIn.length; k++) {
    const i = cellsIn[k];
    z[i] += 1.9 * ((z[i - 1] + z[i + 1] + z[i - nx] + z[i + nx] + 1) / 4 - z[i]);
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

type Skin = Mesh<BufferGeometry, MeshPhongMaterial>;
/** group trägt Drehpunkt und Bewegung, body darin nur die Dicke: So hängt der Löffel am Arm, ohne mitgestaucht zu werden */
type Bit = { group: Group; body: Group; at: { x: number; y: number }; z: number; move?: Move; time: { value: number }; bend: { value: number }; wave: number };
type Body = { group: Group; home: { x: number; y: number }; move: Move; bits: Bit[]; puffs: Skin[]; /** Fährt auf der Strecke */ drive?: Drive; shade?: ReturnType<typeof shadow>; /** Schatten am Boden für Figuren, die stehen */ blot?: ReturnType<typeof shadow>; ground: number; wide: number };
type Piece = { shape: Shape; depth: number; z: number; at?: [number, number]; wave: number; move?: Move; pair?: boolean; on?: number; /** Umrisse für gerade Seitenwände */ walls?: string[] };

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
  if (p.shape.cut) { skin.globalCompositeOperation = p.walls ? "source-atop" : "destination-out"; skin.fillStyle = DARK; p.shape.cut(skin); }
  const body = new Group(), group = new Group();
  group.add(body);
  group.userData.side = 1;
  const bit: Bit = { group, body, at: { x: 0, y: 0 }, z: p.z, move: p.move, time: { value: 0 }, bend: { value: 0 }, wave: p.wave };
  const map = new CanvasTexture(skin.canvas);
  map.colorSpace = SRGBColorSpace; map.anisotropy = 4;
  const mat = new MeshPhongMaterial({ map, alphaTest: 0.5, specular: p.walls ? 0x111111 : 0x303030, shininess: p.walls ? 35 : 48 });
  if (p.walls) { body.add(new Mesh(sheets(x0 * STEP - px, py - y0 * STEP, nx * STEP, ny * STEP, p.depth), mat), walls(p.walls, p.depth, px, py, picture)); return bit; }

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
  // Dieselben Ecken, aber nur jede dritte: für kleine Doppelgänger (shows.ts)
  const rough: number[] = [], R = 3;
  const inside = (x: number, y: number) => { for (let v = y - 1; v <= y + R + 1; v++) for (let u = x - 1; u <= x + R + 1; u++) if (u >= 0 && v >= 0 && u < GW && v < GH && all.alpha[v * GW + u]) return true; return false; };
  for (let y = 0; y < ny - 1; y += R) for (let x = 0; x < nx - 1; x += R) if (inside(x + x0, y + y0)) {
    const x2 = Math.min(nx - 1, x + R), y2 = Math.min(ny - 1, y + R), i = y * nx + x, r = y * nx + x2, d = y2 * nx + x, e = y2 * nx + x2;
    rough.push(i, d, r, r, d, e, i + n, r + n, d + n, r + n, e + n, d + n);
  }
  geo.userData.rough = rough;
  const { time, bend } = bit, side = new CanvasTexture(seamless(skin.canvas));
  side.colorSpace = SRGBColorSpace; side.anisotropy = 4;
  mat.userData.side = side;
  mat.onBeforeCompile = (s) => {
    s.uniforms.time = time; s.uniforms.bend = bend; s.uniforms.sideMap = { value: side };
    // Von vorn der gemalte Umriss, gedreht die Farbe daneben: Sonst zieht sich die Linie als schwarzes Band um die Figur
    s.fragmentShader = "uniform sampler2D sideMap;\nvarying float vFront;\n" + s.fragmentShader
      .replace("#include <map_fragment>", "vec4 skin = mix(texture2D(sideMap, vMapUv), texture2D(map, vMapUv), smoothstep(0.80, 0.97, vFront));\ndiffuseColor *= skin;")
      .replace("#include <opaque_fragment>", "float rim = 1.0 - abs(dot(normal, normalize(vViewPosition)));\noutgoingLight *= 1.0 - 0.55 * smoothstep(0.72, 1.0, rim) * (1.0 - smoothstep(0.80, 0.97, vFront));\n#include <opaque_fragment>");
    s.vertexShader = "uniform float time, bend;\nvarying float vFront;\n" + s.vertexShader.replace("#include <begin_vertex>",
      `#include <begin_vertex>\nvFront = abs(dot(normalize((modelViewMatrix * vec4(0.0, 0.0, 1.0, 0.0)).xyz), normalize((modelViewMatrix * vec4(position, 1.0)).xyz)));\ntransformed.z += bend * uv.x * uv.x * sin(time * 6.0 - uv.x * 4.0);`);
  };
  body.add(new Mesh(geo, mat));
  return bit;
}

/** Dieselbe Haut, aber am Rand ohne Umriss: Die Farbe von innen läuft bis an die Kante */
function seamless(skin: HTMLCanvasElement): HTMLCanvasElement {
  const w = skin.width, h = skin.height, inner = canvas(w, h), out = canvas(w, h), dirs = Array.from({ length: 8 }, (_, i) => [cos(i * PI / 4), sin(i * PI / 4)]);
  inner.drawImage(skin, 0, 0);
  inner.globalCompositeOperation = "destination-in";
  for (const [x, y] of dirs) inner.drawImage(skin, x * 13, y * 13);
  out.drawImage(inner.canvas, 0, 0);
  out.globalCompositeOperation = "destination-over";
  for (const r of [5, 10, 15]) for (const [x, y] of dirs) out.drawImage(inner.canvas, x * r, y * r);
  // Dünnes wie Schnurrhaare hat kein Inneres und bleibt, wie es ist
  out.drawImage(skin, 0, 0);
  // Ein Hauch über den Rand hinaus, sonst blitzt zwischen Vorder- und Rückseite der Hintergrund durch
  const g = inner; g.globalCompositeOperation = "copy"; g.drawImage(skin, 0, 0); g.globalCompositeOperation = "source-over";
  for (const [x, y] of dirs) g.drawImage(skin, x * 4, y * 4);
  out.globalCompositeOperation = "destination-in";
  out.drawImage(g.canvas, 0, 0);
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
function walls(outlines: string[], d: number, px: number, py: number, picture: HTMLCanvasElement): Skin {
  const pos: number[] = [], normal: number[] = [], color: number[] = [], image = look(picture).px;
  const sample = (x: number, y: number, nx: number, ny: number): Rgb => {
    let c: Rgb = [255, 253, 247];
    for (const far of [13, 20, 28, 38]) {
      const u = Math.round(x + nx * far), v = Math.round(y + ny * far);
      if (u < 0 || v < 0 || u >= W || v >= H) break;
      const i = (v * W + u) * 4;
      c = [image[i], image[i + 1], image[i + 2]];
      if (!isInk(c)) break;
    }
    return c.map((q) => { const s = q / 255; return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; }) as Rgb; // three rechnet linear
  };
  for (const outline of outlines) {
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", outline);
    const long = path.getTotalLength(), count = Math.max(8, Math.round(long / 12)), p = Array.from({ length: count }, (_, i) => path.getPointAtLength(i * long / count));
    let area = 0;
    p.forEach((a, i) => { const b = p[(i + 1) % count]; area += a.x * b.y - b.x * a.y; });
    const turn = area > 0 ? 1 : -1;
    p.forEach((a, i) => {
      const b = p[(i + 1) % count], len = Math.hypot(b.x - a.x, b.y - a.y);
      if (len < 0.01) return;
      const nx = -(b.y - a.y) / len * turn, ny = (b.x - a.x) / len * turn; // nach innen
      const c = sample((a.x + b.x) / 2, (a.y + b.y) / 2, nx, ny), grow = 3;
      const ax = a.x - nx * grow - px, ay = py - a.y + ny * grow, bx = b.x - nx * grow - px, by = py - b.y + ny * grow;
      pos.push(ax, ay, d, ax, ay, -d, bx, by, d, bx, by, d, ax, ay, -d, bx, by, -d);
      for (let k = 0; k < 6; k++) { normal.push(-nx, ny, 0); color.push(...c); }
    });
  }
  const geo = new BufferGeometry();
  geo.setAttribute("position", new BufferAttribute(new Float32Array(pos), 3));
  geo.setAttribute("normal", new BufferAttribute(new Float32Array(normal), 3));
  geo.setAttribute("color", new BufferAttribute(new Float32Array(color), 3));
  // Beide Seiten sichtbar, aber mit der Normale nach außen: Die Umlaufrichtung der Pfade ist nicht einheitlich
  const mat = new MeshPhongMaterial({ vertexColors: true, side: DoubleSide, specular: 0x111111 });
  mat.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace("#include <normal_fragment_begin>", "vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;"); };
  return new Mesh(geo, mat);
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
  group.traverse((m) => { m.frustumCulled = false; });
  return { group, home: { x: cx - W / 2, y: H / 2 - cy - (road ? FLOOR : 0) }, move, bits, puffs, drive: road, shade, blot, ground: ground ? H / 2 - ground[0] : 0, wide: ground?.[1] ?? 0 };
}

/** Teile eines Ausmalbilds */
function pieces(sheet: SheetId, actor: Actor): Piece[] {
  const pic = PICTURES[sheet], paths = (list: string[] | undefined, which: number[] = []) => which.map((i) => new Path2D(list![i]));
  return actor.parts.map((p) => {
    const areas = paths(pic.areas, p.areas), solid = paths(pic.areas, p.solid ?? p.areas), ink = paths(pic.ink, p.ink), black = paths(pic.black, p.black), cut = paths(pic.areas, p.cut), under = paths(pic.areas, p.under);
    const fill = (g: G, list: Path2D[]) => { g.fillStyle = PAPER; for (const d of list) g.fill(d); };
    const shape: Shape = {
      paint(g, line) {
        fill(g, [...areas, ...black]);
        g.strokeStyle = PAPER; g.lineWidth = line; g.lineJoin = g.lineCap = "round";
        for (const d of [...areas, ...ink]) g.stroke(d);
      },
      flat: (g) => fill(g, areas), solid: (g) => fill(g, solid),
    };
    // Mit Umriss, damit von der Linie des Nachbarn nichts stehen bleibt
    const over = (g: G, list: Path2D[]) => { g.strokeStyle = g.fillStyle; g.lineWidth = 13; for (const d of list) { g.fill(d); g.stroke(d); } };
    if (cut.length) shape.cut = p.box ? (g) => over(g, cut) : (g) => fill(g, cut);
    if (under.length) shape.under = (g) => over(g, under);
    shape.dark = p.dark;
    if (p.bare) shape.trim = (g) => { g.lineWidth = 26; g.stroke(areas[0]); };
    return { shape, depth: p.depth, z: p.z ?? 0, at: p.at, wave: p.wave ?? 0, move: p.move, pair: p.pair, on: p.on, walls: p.box ? p.areas.map((i) => pic.areas[i]) : undefined };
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
    this.sun.position.set(-0.5, 1, 1);
    this.scene.add(this.ambient, this.sun);
    this.hide();
  }

  /** 3D vorab aufwecken, damit der erste Zauberstab nicht auf Grafikkarte und Shader wartet */
  warm(): void {
    if (this.from || this.gl) return;
    try { this.gl = new WebGLRenderer({ canvas: this.view, alpha: true, antialias: true, powerPreference: "high-performance" }); this.gl.setSize(64, 48, false); this.gl.render(this.scene, this.camera); } catch { /* kein 3D */ }
  }
  get running(): boolean { return this.from > 0 && !this.stopAt; }

  /** Tut nichts, wenn das Tablet kein 3D kann oder das leere Blatt noch leer ist */
  start(sheet: SheetId, picture: HTMLCanvasElement, variant: number): void {
    this.clear();
    try { this.gl ??= new WebGLRenderer({ canvas: this.view, alpha: true, antialias: true }); } catch { return; }
    const actors = ACTORS[sheet], list = SHOWS[sheet], show = this.show = list ? list[variant % list.length] : null;
    const cast = actors ? actors.map((a, i) => ({ at: a.at, move: show ? show.moves?.[i] ?? a.move : moveFor(a, variant, i), ground: a.ground, puffs: a.puffs, drive: a.drive, pieces: pieces(sheet, a) }))
      : blobs(picture).map((p, i) => ({ at: undefined, ground: undefined, puffs: undefined, drive: undefined, move: blobMove(variant, i), pieces: [p] }));
    if (!cast.length) return;
    this.bodies = cast.map((c) => assemble(c.at, c.move, c.pieces, picture, c.puffs, c.drive, c.ground));
    seen = null;
    const lead = cast.find((c) => c.drive)?.drive;
    this.track = TRACKS[(show ? show.track ?? 0 : variant) % TRACKS.length];
    if (lead) this.scene.add((this.stage = new Stage(this.track, lead.surface ?? "road", picture, LAWNS[sheet] ?? LAWN, Boolean(show?.own))).group);
    for (const b of this.bodies) { (b.drive ? this.stage!.group : this.scene).add(b.group); if (b.blot) this.scene.add(b.blot); }
    if (show?.props) {
      const group = new Group();
      (lead ? this.stage!.group : this.scene).add(group);
      this.props = { group, frame: show.props({ figures: this.bodies.map((b) => b.group), homes: this.bodies.map((b) => b.home), place: group }) };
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

  stop(): void { if (this.running) this.stopAt = performance.now(); }
  /** Sofort weg, ohne Rückweg */
  clear(): void {
    for (const o of [...this.bodies.map((b) => b.group), ...this.bodies.flatMap((b) => b.blot ? [b.blot] : []), ...(this.props ? [this.props.group] : []), ...(this.stage ? [this.stage.group] : [])]) {
      o.traverse((m) => { if (m instanceof Mesh) { const q = m as Skin; q.geometry.dispose(); q.material.map?.dispose(); (q.material.userData.side as CanvasTexture | undefined)?.dispose(); q.material.dispose(); } });
      o.removeFromParent();
    }
    this.stage = this.props = this.show = null;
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
    this.stage?.frame(k, t);
    for (const b of this.bodies) {
      b.group.position.set(b.home.x, b.home.y, 0);
      calm();
      const trip = b.drive && (this.show?.own ? this.show.own(b.group, t, k, b.home) : drive(b.group, this.track, b.drive, t, k, b.home));
      if (!trip) b.move(b.group, t, k, b.home);
      if (b.shade) b.shade.material.opacity = 0.32 * k;
      if (b.blot) {
        // Schatten bleibt am Boden und wird blasser, je höher die Figur springt
        const high = Math.max(0, b.group.position.y - b.home.y), s = b.group.scale.x / (1 + high / 500), z = b.group.position.z, far = 1903 / (1903 - z);
        b.blot.position.set(b.group.position.x, b.ground + (far - 1) * 90 * Math.sign(z), z - 230 * s);
        b.blot.scale.set(b.wide * s, 34 * s, 1); b.blot.material.opacity = 0.26 * k / (1 + high / 160);
      }
      for (const [i, c] of b.bits.entries()) {
        // Flach liegen alle Teile fast aufeinander: der Reihe nach stapeln, sonst flimmern sie durcheinander
        c.group.position.set(c.at.x, c.at.y, c.z * k + (1 - k) * 3 * i * (c.group.userData.side as number));
        c.body.scale.z = Math.max(0.01, k);
        c.move?.(c.group, t, k, c.at, trip);
        c.time.value = t; c.bend.value = c.wave * k * Math.min(1, t);
      }
      b.puffs.forEach((m, i) => puff(m, t, k, i));
    }
    this.props?.frame(t, k);
    const w = this.view.clientWidth, h = this.view.clientHeight, ratio = Math.min(2, devicePixelRatio);
    if (w && (this.view.width !== Math.floor(w * ratio) || this.view.height !== Math.floor(h * ratio))) { this.gl.setPixelRatio(ratio); this.gl.setSize(w, h, false); }
    this.gl.render(this.scene, this.camera);
  }
}
