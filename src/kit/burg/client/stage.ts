// src/kit/burg/client/stage.ts — GEMEINSAM (Nashornalarm, Alte Mauern). Das 3D-Bild: Gelände aus der Karte, Landschaft, Licht, Kamera, fliegende Geschosse und Splitter.
import * as THREE from "three";
import { noise, rng, T } from "../land";
import { Batch, look, Scenery, shared } from "./batch";
import type { Model } from "./geo";

export type Ground = { w: number; h: number; tiles: Uint8Array; zone: Uint8Array; veins: [number, number][]; spots: { x: number; y: number; r: number; kind: number }[]; deco?: Uint8Array; relics?: [number, number, number, number][] };
/** Womit ein Spiel Mauern, Säulen und Einzelstücke selbst aufstellt. find: liegt auf freiem Boden und verschwindet, wenn dort gebaut wird */
export type Dresser = { ground: Ground; /** flat: zu niedrig für einen eigenen Schatten */ kind: (make: () => Model, flat?: boolean) => number; put: (kind: number, x: number, y: number, z: number, turn: number) => void; find: (kind: number, cell: number, x: number, y: number, z: number, turn: number) => void; height: (x: number, y: number) => number };
export type Theme = {
  sky: string; haze: [number, number]; sun: string; sunPower: number; air: string; earth: string; airPower: number; water: string;
  /** Bodenfarbe je Landschaft: Grundton und zweiter Ton zum Mischen */
  soil: [string, string][]; rock: string[]; mud: string; road: string; hill: [string, string][]; bed: string;
  trees: (() => Model)[][]; rocks: (() => Model)[]; wall: (() => Model)[]; /** Statt wall und prop: stellt Mauern und Säulen selbst auf */ dress?: (d: Dresser) => void; /** Bilder der Bodenbeläge, Nummer wie in Land.deco */ paving?: { types: number[]; draw: (type: number) => HTMLCanvasElement; /** Deckkraft und Tönung je Landschaft */ worn: [number, string][] }; prop: () => Model; rubble: () => Model; vein: () => Model;
  /** Kleinkram ohne Wirkung je Landschaft */
  decor: (() => Model)[][]; decorChance: number[];
};
export type Flight = { kind: string; x0: number; y0: number; z0: number; to: () => [number, number, number]; arc: number; t: number; time: number; size: number; end?: (x: number, y: number, z: number) => void };
type Chip = { x: number; y: number; z: number; vx: number; vy: number; vz: number; left: number; life: number; size: number; color: THREE.Color; g: number };

const HILL = 0.42;
export class Stage {
  readonly canvas = document.createElement("canvas");
  readonly gl: THREE.WebGLRenderer;
  readonly scene = new THREE.Scene();
  readonly cam = new THREE.PerspectiveCamera(36, 1, 1, 260);
  private readonly sun = new THREE.DirectionalLight();
  private readonly air = new THREE.HemisphereLight();
  private readonly batches = new Map<string, Batch>();
  private readonly world = new THREE.Group();
  private scenery = new Scenery(); private blocks = new Scenery();
  private ground!: Ground;
  private readonly chips: Chip[] = [];
  readonly flights: Flight[] = [];
  private readonly mats = { solid: look({}), rise: look({ rise: true }), sway: look({ sway: true }), clear: look({ clear: 0.45 }), depth: look({ depth: true }), depthRise: look({ depth: true, rise: true }) };
  /** Blickpunkt, sichtbare Breite in Kacheln, Neigung */
  readonly eye = { x: 0, y: 0, span: 12, pitch: 0.98 };
  shake = 0;
  private slow = 0; private ratio = Math.min(2, devicePixelRatio || 1); private frames = 0; private spent = 0; private shadows = true;

  constructor(private readonly theme: Theme, private readonly big: boolean) {
    this.gl = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: true, powerPreference: "high-performance" });
    this.gl.toneMapping = THREE.ACESFilmicToneMapping; this.gl.toneMappingExposure = 1.12;
    this.gl.shadowMap.enabled = true; this.gl.shadowMap.type = THREE.PCFSoftShadowMap;
    this.canvas.id = "world"; this.canvas.style.cssText = "position:fixed;inset:0;width:100%;height:100%";
    this.scene.background = new THREE.Color(theme.sky); this.scene.fog = new THREE.Fog(theme.sky, ...theme.haze);
    this.sun.color.set(theme.sun); this.sun.intensity = theme.sunPower; this.sun.castShadow = true;
    this.sun.shadow.mapSize.setScalar(big ? 2048 : 1024); this.sun.shadow.bias = -0.0006; this.sun.shadow.normalBias = 0.035; this.sun.shadow.radius = 3;
    this.air.color.set(theme.air); this.air.groundColor.set(theme.earth); this.air.intensity = theme.airPower;
    this.scene.add(this.sun, this.sun.target, this.air, this.world);
  }
  /** Modell anmelden. kind: Gebäude wachsen, Durchsichtiges ist die Vorschau */
  model(key: string, make: () => Model, kind: "solid" | "rise" | "clear" = "solid"): void {
    if (!this.batches.has(key)) this.batches.set(key, new Batch(make().build(), this.scene, this.mats[kind], kind === "clear" ? null : kind === "rise" ? this.mats.depthRise : this.mats.depth));
  }
  has(key: string): boolean { return this.batches.has(key); }
  at(key: string): Batch { return this.batches.get(key)!; }
  begin(): void { for (const b of this.batches.values()) b.begin(); }

  // ---------- Gelände ----------
  tile(x: number, y: number): number { const { w, h, tiles } = this.ground, i = Math.floor(x), j = Math.floor(y); return i < 0 || j < 0 || i >= w || j >= h ? T.Rock : tiles[j * w + i]; }
  /** Höhe, auf der man steht: eben, nur Anhöhen liegen höher */
  height(x: number, y: number): number {
    const u = x - 0.5, v = y - 0.5, i = Math.floor(u), j = Math.floor(v), s = (t: number) => t * t * (3 - 2 * t), f = s(u - i), g = s(v - j), h = (a: number, b: number) => (this.tile(a, b) === T.Hill ? HILL : 0);
    return (h(i, j) * (1 - f) + h(i + 1, j) * f) * (1 - g) + (h(i, j + 1) * (1 - f) + h(i + 1, j + 1) * f) * g;
  }
  build(ground: Ground): void {
    this.ground = ground;
    this.world.traverse((o) => { if (o instanceof THREE.Mesh) o.geometry.dispose(); }); this.world.clear(); this.flights.length = this.chips.length = 0;
    const { w, h, tiles, zone } = ground, th = this.theme, seed = 11, R = 2, nx = w * R + 1, ny = h * R + 1, pos = new Float32Array(nx * ny * 3), col = new Float32Array(nx * ny * 3), uv = new Float32Array(nx * ny * 2), idx: number[] = [];
    const color = (c: string) => new THREE.Color(c), soil = th.soil.map((p) => p.map(color)), hill = th.hill.map((p) => p.map(color)), rock = th.rock.map(color), mud = color(th.mud), road = color(th.road), bed = color(th.bed), out = new THREE.Color(), c = new THREE.Color();
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const x = i / R, y = j / R, n = j * nx + i, n1 = noise(x / 2.2, y / 2.2, seed), n2 = noise(x / 6, y / 6, seed + 1), n3 = noise(x * 1.7, y * 1.7, seed + 2);
      // Alle Kacheln, die diesen Eckpunkt berühren
      let up = true, wet = true, k = 0; out.setRGB(0, 0, 0);
      for (const [ox, oy] of [[-0.01, -0.01], [0.01, -0.01], [-0.01, 0.01], [0.01, 0.01]]) {
        const tx = Math.max(0, Math.min(w - 1, Math.floor(x + ox))), ty = Math.max(0, Math.min(h - 1, Math.floor(y + oy))), t = tiles[ty * w + tx], z = zone[ty * w + tx] % soil.length;
        if (t !== T.Rock) up = false; if (t !== T.Water) wet = false;
        c.copy(soil[z][0]).lerp(soil[z][1], Math.max(0, Math.min(1, n1 * 0.75 + n2 * 0.7 - 0.25)));
        if (t === T.Hill) c.copy(hill[z][0]).lerp(hill[z][1], n1);
        else if (t === T.Road) c.lerp(road, 0.55 + n3 * 0.45);
        else if (t === T.Mud) c.lerp(mud, 0.8 + n3 * 0.2);
        else if (t === T.Water) c.copy(bed);
        else if (t === T.Rock) c.lerp(rock[z], 0.8);
        out.add(c); k++;
      }
      out.multiplyScalar((1 / k) * (0.9 + n3 * 0.2));
      const g = this.height(x, y) + (n1 - 0.5) * 0.07;
      // Ufer schlängeln sich, statt den Kacheln zu folgen
      const shore = !up && !wet && this.touches(x, y, T.Water), bx = shore ? (noise(x * 1.1, y * 1.1, seed + 3) - 0.5) * 0.8 : 0, by = shore ? (noise(x * 1.1 + 30, y * 1.1, seed + 4) - 0.5) * 0.8 : 0;
      pos[n * 3] = x + bx; pos[n * 3 + 2] = y + by; pos[n * 3 + 1] = up ? g + 0.45 + n2 * 0.5 + n3 * 0.3 : wet ? -0.5 : shore ? -0.06 : g;
      col.set([out.r, out.g, out.b], n * 3); uv[n * 2] = x / 5; uv[n * 2 + 1] = y / 5;
      if (i < nx - 1 && j < ny - 1) idx.push(n, n + nx, n + 1, n + 1, n + nx, n + nx + 1);
    }
    const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(pos, 3)); geo.setAttribute("color", new THREE.BufferAttribute(col, 3)); geo.setAttribute("uv", new THREE.BufferAttribute(uv, 2)); geo.setIndex(idx); geo.computeVertexNormals();
    const land = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ vertexColors: true, map: grain(this.gl) })); land.receiveShadow = true; this.world.add(land);
    if (th.paving && ground.deco) this.pave(pos, idx, nx, R);
    // Weite außerhalb der Karte
    const rim = new THREE.Mesh(new THREE.PlaneGeometry(w * 5, h * 5).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ color: rock[0] })); rim.position.set(w / 2, -0.3, h / 2); this.world.add(rim);
// Wasser nur, wo welches ist, samt Ufer: Eine einzige große Fläche kostet viel und schimmert auf manchen Geräten durch den Boden
    const wp: number[] = [], wi: number[] = [];
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let near = false; for (let j = -1; j <= 1 && !near; j++) for (let i = -1; i <= 1; i++) if (tiles[(y + j) * w + x + i] === T.Water && x + i >= 0 && x + i < w) near = true; if (!near) continue; const n = wp.length / 3; wp.push(x, 0, y, x, 0, y + 1, x + 1, 0, y, x + 1, 0, y + 1); wi.push(n, n + 1, n + 2, n + 2, n + 1, n + 3); }
    if (wi.length) { const wg = new THREE.BufferGeometry(); wg.setAttribute("position", new THREE.Float32BufferAttribute(wp, 3)); wg.setIndex(wi); wg.computeVertexNormals(); const water = new THREE.Mesh(wg, ripple(th.water)); water.position.y = -0.15; water.receiveShadow = true; this.world.add(water); }
    this.dress();
  }
  /** Bodenbelag liegt genau auf dem Gelände: gleiche Punkte, eigene Farbe. Zum Rand hin und nach Zufall bricht er weg */
  private pave(pos: Float32Array, idx: number[], nx: number, R: number): void {
    const { w, h, tiles, zone } = this.ground, deco = this.ground.deco!, p = this.theme.paving!, tint = p.worn.map(([, c]) => new THREE.Color(c)), n = pos.length / 3, normal = (this.world.children[0] as THREE.Mesh).geometry.getAttribute("normal");
    for (const type of p.types) {
      const col = new Float32Array(n * 4), uv = new Float32Array(n * 2), use = (x: number, y: number) => x >= 0 && y >= 0 && x < w && y < h && deco[y * w + x] === type && tiles[y * w + x] < T.Wall && tiles[y * w + x] !== T.Water, tri: number[] = [];
      for (let k = 0; k < n; k++) {
        const x = (k % nx) / R, y = Math.floor(k / nx) / R, cx = Math.min(w - 1, Math.floor(x)), cy = Math.min(h - 1, Math.floor(y)), z = zone[cy * w + cx] % p.worn.length, edge = [[0, 0], [-1, 0], [0, -1], [-1, -1]].filter(([a, b]) => { const X = Math.floor(x + (a ? -0.01 : 0.01)), Y = Math.floor(y + (b ? -0.01 : 0.01)); return !use(X, Y) && tiles[Y * w + X] !== T.Wall && tiles[Y * w + X] !== T.Prop; }).length, v = noise(x / 1.8, y / 1.8, 33) * 0.75 + noise(x / 0.7, y / 0.7, 34) * 0.25;
        uv[k * 2] = x / 4; uv[k * 2 + 1] = -y / 4; col.set([tint[z].r, tint[z].g, tint[z].b, Math.max(0, Math.min(1, (p.worn[z][0] - v) * 5 + 0.5)) * (edge ? 0.45 : 1)], k * 4);
      }
      for (let i = 0; i < idx.length; i += 6) { const a = idx[i]; if (use(Math.floor((a % nx) / R + 0.01), Math.floor(Math.floor(a / nx) / R + 0.01))) for (let j = 0; j < 6; j++) tri.push(idx[i + j]); }
      if (!tri.length) continue;
      const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); g.setAttribute("normal", normal); g.setAttribute("color", new THREE.BufferAttribute(col, 4)); g.setAttribute("uv", new THREE.BufferAttribute(uv, 2)); g.setIndex(tri);
      let map = this.floors.get(type); if (!map) { map = new THREE.CanvasTexture(p.draw(type)); map.wrapS = map.wrapT = THREE.RepeatWrapping; map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = Math.min(8, this.gl.capabilities.getMaxAnisotropy()); this.floors.set(type, map); }
      const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ vertexColors: true, map, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 })); m.receiveShadow = true; m.renderOrder = -1; this.world.add(m);
    }
  }
  private readonly floors = new Map<number, THREE.Texture>();
  private touches(x: number, y: number, t: number): boolean { return [[-0.01, -0.01], [0.01, -0.01], [-0.01, 0.01], [0.01, 0.01]].some(([a, b]) => this.tile(x + a, y + b) === t); }
  private dress(): void {
    const { w, h, tiles, zone } = this.ground, th = this.theme, r = rng(77), S = (this.scenery = new Scenery()), { solid, sway, depth } = this.mats;
    const kinds = (list: (() => Model)[], m = solid, d: THREE.Material | null = depth) => list.map((f) => S.kind(f().build(), m, d));
    const trees = th.trees.map((t) => kinds(t, sway)), rocks = kinds(th.rocks), walls = kinds(th.wall), [prop, rubble, vein] = kinds([th.prop, th.rubble, th.vein]), decor = th.decor.map((d) => kinds(d, sway, null));
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const c = y * w + x, t = tiles[c], z = zone[c], X = x + 0.5, Y = y + 0.5, j = () => (r() - 0.5) * 0.35, g = this.height(X, Y);
      if (t === T.Tree) { const l = trees[z % trees.length]; S.put(l[Math.floor(r() * l.length)], c, X + j(), g, Y + j(), r() * 6.3, 0.85 + r() * 0.4, 0.85 + r() * 0.5); }
      else if (t === T.Rock) {
        // Je weiter drinnen im Gebirge, desto höher; außen Brocken, die den Rand schließen
        let deep = 3; for (let q = 1; q < 3 && deep === 3; q++) for (const [ox, oy] of [[q, 0], [-q, 0], [0, q], [0, -q]]) if (this.tile(X + ox, Y + oy) !== T.Rock) { deep = q; break; }
        if (deep > 2 && r() < 0.45) continue;
        const s = 0.85 + r() * 0.3 + deep * 0.1; S.put(rocks[Math.min(rocks.length - 1, Math.floor(r() * rocks.length))], -1, X + j() * 0.5, deep > 1 ? 0.3 : -0.05, Y + j() * 0.5, r() * 6.3, s, s * (0.8 + deep * 0.28 + noise(x / 3, y / 3, 5) * 0.7));
      }
      else if (th.dress && (t === T.Wall || t === T.Prop)) continue;
      else if (t === T.Wall) { const n = noise(x / 2.3, y / 2.3, 9); S.put(walls[Math.min(walls.length - 1, Math.floor(n * 1.15 * walls.length))], -1, X, g, Y, Math.floor(r() * 4) * Math.PI / 2, 1, 0.8 + noise(x / 1.7, y / 1.7, 4) * 0.65); }
      else if (t === T.Prop) S.put(prop, -1, X, g, Y, r() * 6.3, 1, 0.6 + r() * 0.7);
      else if (t === T.Rubble) S.put(rubble, c, X, g, Y, r() * 6.3, 0.9 + r() * 0.25);
      else if (t < T.Water && t !== T.Road && t !== T.Mud && r() < th.decorChance[z % th.decorChance.length] * (this.ground.deco?.[c] ? 0.3 : 1)) { const l = decor[z % decor.length]; if (l.length) S.put(l[Math.floor(r() * l.length)], -1, X + j() * 2, g, Y + j() * 2, r() * 6.3, 0.7 + r() * 0.6); }
    }
    // Gebirge um die Karte herum, damit sie nirgends einfach aufhört
    for (let y = -7; y < h + 7; y += 2) for (let x = -7; x < w + 7; x += 2) { if (x > -1 && y > -1 && x < w && y < h) continue; const s = 1.5 + r() * 0.9; S.put(rocks[Math.floor(r() * rocks.length)], -1, x + r(), 0.1, y + r(), r() * 6.3, s, s * (0.9 + r() * 0.7)); }
    for (const [x, y] of this.ground.veins) S.put(vein, y * w + x + 1e6, x + 1, this.height(x + 1, y + 1), y + 1, r() * 6.3, 1);
    const B = (this.blocks = new Scenery(18)); // größere Blöcke: viele verschiedene Stücke, also lieber weniger Aufrufe
    th.dress?.({ ground: this.ground, kind: (f, flat) => B.kind(f().build(), solid, flat ? null : depth), put: (k, x, y, z, turn) => B.put(k, -1, x, y, z, turn, 1), find: (k, c, x, y, z, turn) => B.put(k, c, x, y, z, turn, 1), height: (x, y) => this.height(x, y) });
    this.world.add(S.finish(), B.finish());
  }
  /** Hier steht jetzt ein Gebäude: Fundstücke weg */
  cover(c: number): void { this.blocks.drop(c, true); }
  /** Kachel ist leer geräumt */
  clear(c: number, now = false): void { this.ground.tiles[c] = T.Open; this.scenery.drop(c, now); }

  // ---------- Effekte ----------
  burst(x: number, y: number, z: number, n: number, speed: number, colors: string[], size = 0.12, life = 0.7, g = 9): void {
    for (let i = 0; i < n && this.chips.length < 260; i++) { const a = Math.random() * 6.3, v = speed * (0.3 + Math.random() * 0.7), l = life * (0.6 + Math.random() * 0.6); this.chips.push({ x, y, z, vx: Math.cos(a) * v, vy: speed * (0.4 + Math.random() * 0.8), vz: Math.sin(a) * v, left: l, life: l, size: size * (0.6 + Math.random() * 0.7), color: new THREE.Color(colors[i % colors.length]), g }); }
  }
  private effects(dt: number): void {
    const chip = this.at("chip");
    for (const c of this.chips) { c.left -= dt; c.x += c.vx * dt; c.y += c.vy * dt; c.z += c.vz * dt; c.vy -= c.g * dt; if (c.y < 0.03 && c.g > 0) { c.y = 0.03; c.vy *= -0.3; c.vx *= 0.7; c.vz *= 0.7; } const s = c.size * Math.min(1, (c.left / c.life) * 2); if (s > 0) chip.add(c.x, c.y, c.z, c.x * 9, s, c.color, 0, 0, 0, 0, s, c.y * 5); }
    for (let i = this.chips.length - 1; i >= 0; i--) if (this.chips[i].left <= 0) this.chips.splice(i, 1);
    for (let i = this.flights.length - 1; i >= 0; i--) {
      const f = this.flights[i]; f.t += dt * 1000;
      const k = Math.min(1, f.t / f.time), [tx, ty, tz] = f.to(), lift = f.arc * 4 * k * (1 - k), x = f.x0 + (tx - f.x0) * k, y = f.y0 + (ty - f.y0) * k + lift, z = f.z0 + (tz - f.z0) * k;
      if (k >= 1) { f.end?.(tx, ty, tz); this.flights.splice(i, 1); continue; }
      const flat = Math.hypot(tx - f.x0, tz - f.z0) || 1, rise = (ty - f.y0 + f.arc * 4 * (1 - 2 * k)) / flat;
      this.at("fly-" + f.kind).add(x, y, z, -Math.atan2(tz - f.z0, tx - f.x0), f.size, undefined, 0, 0, 0, 0, f.size, Math.atan(rise));
    }
  }

  // ---------- Bild ----------
  /** lift: Bildpunkte am unteren Rand, die Bedienelemente verdecken */
  render(w: number, h: number, dt: number, lift = 0): void {
    shared.uTime.value = (shared.uTime.value + dt) % 3600;
    this.adapt(dt);
    if (this.canvas.width !== Math.round(w * this.ratio) || this.canvas.height !== Math.round(h * this.ratio)) { this.gl.setPixelRatio(this.ratio); this.gl.setSize(w, h, false); }
    const e = this.eye, view = h - lift, tan = Math.tan((this.cam.fov * Math.PI) / 360), aspect = w / view;
    // span gilt für die kürzere Bildseite, damit Hoch- und Querformat ähnlich viel zeigen
    const dist = (aspect < 1 ? e.span / aspect : e.span) / (2 * tan) * (h / view) * (aspect < 1 ? 0.84 : 0.9);
    this.shake = Math.max(0, this.shake - dt * 1.6);
    const s = this.shake * this.shake * 0.35, jx = Math.sin(shared.uTime.value * 61) * s, jy = Math.cos(shared.uTime.value * 53) * s;
    this.cam.aspect = w / h; this.cam.setViewOffset(w, h, 0, lift / 2, w, h);
    this.cam.position.set(e.x + jx, Math.sin(e.pitch) * dist, e.y + Math.cos(e.pitch) * dist + jy); this.cam.lookAt(e.x + jx, 0, e.y + jy); this.cam.updateProjectionMatrix(); this.cam.updateMatrixWorld();
    const f = this.scene.fog as THREE.Fog; f.near = this.theme.haze[0] + dist * 0.8; f.far = this.theme.haze[1] + dist * 1.3;
    const r = Math.min(60, e.span * (aspect < 1 ? 0.75 / aspect : 0.75 * aspect) + 5), step = (r * 2) / this.sun.shadow.mapSize.x, sx = Math.round(e.x / step) * step, sy = Math.round(e.y / step) * step, cam = this.sun.shadow.camera;
    this.sun.position.set(sx - 22, 40, sy + 13); this.sun.target.position.set(sx, 0, sy);
    if (cam.right !== r) { cam.left = cam.bottom = -r; cam.right = cam.top = r; cam.near = 1; cam.far = 100; cam.updateProjectionMatrix(); }
    this.scenery.tick(dt); this.blocks.tick(dt); this.effects(dt);
    for (const b of this.batches.values()) b.end();
    this.gl.render(this.scene, this.cam);
  }
  /** Zu langsam: erst weniger Bildpunkte, dann ohne Schatten */
  private adapt(dt: number): void {
    this.frames++; this.spent += dt;
    if (this.spent < 2) return;
    const fps = this.frames / this.spent; this.frames = this.spent = 0;
    if (document.hidden) return;
    this.slow = fps < 32 ? this.slow + 1 : 0;
    if (this.slow < 2) return;
    this.slow = 0;
    if (this.ratio > 1) this.ratio = Math.max(1, this.ratio - 0.35);
    else if (this.shadows) { this.shadows = false; this.sun.castShadow = false; }
    else if (this.ratio > 0.6) this.ratio -= 0.2;
  }
  private readonly v = new THREE.Vector3();
  /** Weltpunkt → Bildpunkt */
  screen(x: number, y: number, z: number, w: number, h: number): { x: number; y: number; on: boolean } { this.v.set(x, z, y).project(this.cam); return { x: (this.v.x * 0.5 + 0.5) * w, y: (-this.v.y * 0.5 + 0.5) * h, on: Math.abs(this.v.x) < 1.15 && Math.abs(this.v.y) < 1.15 && this.v.z < 1 }; }
  /** Bildpunkt → Stelle auf der Karte */
  pick(px: number, py: number, w: number, h: number): [number, number] {
    let x = 0, y = 0, lift = 0;
    for (let n = 0; n < 3; n++) { this.v.set((px / w) * 2 - 1, -(py / h) * 2 + 1, 0.5).unproject(this.cam).sub(this.cam.position); const t = (lift - this.cam.position.y) / this.v.y; x = this.cam.position.x + this.v.x * t; y = this.cam.position.z + this.v.z * t; lift = this.height(x, y); }
    return [x, y];
  }
  /** Kleines Bild eines Modells für Menüs */
  portrait(key: string, size: number, zoom = 1, team = "#ffffff"): HTMLCanvasElement {
    const keep = { bg: this.scene.background, fog: this.scene.fog, sun: this.sun.castShadow }, out = document.createElement("canvas"), b = this.at(key); out.width = out.height = size;
    this.world.visible = false; for (const o of this.batches.values()) { o.begin(); o.end(); }
    b.begin(); b.add(0, 0, 0, -0.5, 1, new THREE.Color(team), 1, 0.6); b.end();
    this.scene.background = null; this.scene.fog = null; this.sun.castShadow = false; this.sun.position.set(-22, 40, 20); this.sun.target.position.set(0, 0, 0); this.sun.target.updateMatrixWorld();
    const box = b.mesh.geometry.boundingSphere ?? (b.mesh.geometry.computeBoundingSphere(), b.mesh.geometry.boundingSphere!), cam = new THREE.PerspectiveCamera(24, 1, 0.1, 60), d = (box.radius * 2.35) / zoom + 0.4;
    cam.position.set(box.center.x + d * 1.1, box.center.y + d * 1.15, box.center.z + d * 1.9); cam.lookAt(box.center);
    this.gl.setPixelRatio(1); this.gl.setSize(size, size, false); this.gl.setClearColor(0, 0); this.gl.clear(); this.gl.render(this.scene, cam);
    out.getContext("2d")!.drawImage(this.canvas, 0, 0);
    this.scene.background = keep.bg; this.scene.fog = keep.fog; this.sun.castShadow = keep.sun; this.world.visible = true; b.begin(); b.end();
    return out;
  }
}

/** Kachelbares Korn für den Boden: weiche Flecken und feine Halme, hell um 1 */
function grain(gl: THREE.WebGLRenderer): THREE.Texture {
  const S = 512, c = document.createElement("canvas"); c.width = c.height = S;
  const g = c.getContext("2d")!, r = rng(5); g.fillStyle = "#dcdcdc"; g.fillRect(0, 0, S, S);
  const wrap = (x: number, y: number, R: number, f: (x: number, y: number) => void) => { for (const ox of [-S, 0, S]) for (const oy of [-S, 0, S]) if (x + ox > -R && x + ox < S + R && y + oy > -R && y + oy < S + R) f(x + ox, y + oy); };
  for (let i = 0; i < 120; i++) { const R = 20 + r() * 55, l = r() < 0.5 ? 0 : 255, a = 0.05 + r() * 0.05; wrap(r() * S, r() * S, R, (x, y) => { const q = g.createRadialGradient(x, y, 0, x, y, R); q.addColorStop(0, `rgba(${l},${l},${l},${a})`); q.addColorStop(1, `rgba(${l},${l},${l},0)`); g.fillStyle = q; g.fillRect(x - R, y - R, R * 2, R * 2); }); }
  for (let i = 0; i < 5200; i++) { const l = 4 + r() * 9, a = -1.57 + (r() - 0.5) * 1.3, t = r() < 0.5; g.strokeStyle = t ? `rgba(255,255,255,${0.1 + r() * 0.16})` : `rgba(0,0,0,${0.06 + r() * 0.12})`; g.lineWidth = 1 + r(); wrap(r() * S, r() * S, 14, (x, y) => { g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = Math.min(8, gl.capabilities.getMaxAnisotropy()); return t;
}
function ripple(color: string): THREE.Material {
  const m = new THREE.MeshPhongMaterial({ color, transparent: true, opacity: 0.82, shininess: 90, specular: "#a8c8d8" });
  m.onBeforeCompile = (s) => {
    s.uniforms.uTime = shared.uTime;
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec2 vPos;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvPos = position.xz;");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec2 vPos; uniform float uTime;")
      .replace("#include <normal_fragment_maps>", `vec2 p = vPos * 1.7; float a = uTime * .7;
        vec2 d = vec2(cos(p.x * 1.3 + a + sin(p.y * .9)) + .6 * cos(p.x * 2.9 - p.y * 1.7 + a * 1.6), cos(p.y * 1.5 - a + sin(p.x * 1.1)) + .6 * cos(p.y * 3.1 + p.x * 1.3 + a * 1.3)) * .09;
        normal = normalize((viewMatrix * vec4(d.x, 1., d.y, 0.)).xyz);`);
  };
  return m;
}
