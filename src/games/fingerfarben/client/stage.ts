// client/stage.ts — Die Landschaft unter den Fahrzeugen: Wiese in der Farbe der Kinder, Straße oder Schienen, Bäume.
// Klappt aus dem Blatt heraus nach hinten, beim Anhalten wieder zurück.
import { BoxGeometry, BufferAttribute, BufferGeometry, CanvasTexture, CircleGeometry, ConeGeometry, CylinderGeometry, DoubleSide, Group, Mesh, MeshBasicMaterial, MeshPhongMaterial, MirroredRepeatWrapping, PlaneGeometry, RepeatWrapping, SRGBColorSpace, type Material } from "three";
import { H } from "../shared";
import type { Surface, Track } from "./tracks";

/** Hier stehen die Räder auf dem Blatt */
export const FLOOR = H / 2 - 1005;
const TILT = 0.33, WIDE = 5600, BACK = 2050, FRONT = 520;
export type Rect = [x: number, y: number, w: number, h: number];

function texture(w: number, h: number, draw: (g: CanvasRenderingContext2D) => void): CanvasTexture {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  draw(c.getContext("2d")!);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace; t.anisotropy = 8;
  return t;
}
const fill = (g: CanvasRenderingContext2D, color: string, x: number, y: number, w: number, h: number) => { g.fillStyle = color; g.fillRect(x, y, w, h); };
/** Ein Stück Fahrbahn: quer 0 bis 256, längs 0 bis 256 */
const SURFACES: Record<Surface, (g: CanvasRenderingContext2D) => void> = {
  road(g) { fill(g, "#50545e", 0, 0, 256, 256); fill(g, "#f4f1e8", 10, 0, 8, 256); fill(g, "#f4f1e8", 238, 0, 8, 256); fill(g, "#f4f1e8", 124, 50, 8, 156); },
  race(g) {
    fill(g, "#474b55", 0, 0, 256, 256);
    for (const x of [0, 238]) for (let i = 0; i < 4; i++) fill(g, i % 2 ? "#f7f4ec" : "#d8322c", x, i * 64, 18, 64);
    for (const x of [88, 164]) fill(g, "#c9ccd2", x, 70, 4, 116);
  },
  dirt(g) { fill(g, "#b98a5a", 0, 0, 256, 256); fill(g, "#a27547", 40, 0, 52, 256); fill(g, "#a27547", 164, 0, 52, 256); for (let i = 0; i < 40; i++) fill(g, i % 2 ? "#cda274" : "#94683d", i * 71 % 250, i * 113 % 250, 6, 6); },
  rail(g) {
    fill(g, "#a89c8e", 0, 0, 256, 256);
    for (let i = 0; i < 60; i++) fill(g, i % 2 ? "#bdb2a5" : "#8f8478", i * 71 % 250, i * 113 % 250, 8, 8);
    for (let i = 0; i < 4; i++) fill(g, "#7a5233", 14, 16 + i * 64, 228, 30);
    for (const x of [52, 192]) { fill(g, "#59606b", x, 0, 12, 256); fill(g, "#dfe4ea", x + 3, 0, 5, 256); }
  },
};

export class Stage {
  readonly group = new Group();
  private readonly grow: Group[] = [];
  private readonly fade: Material[] = [];
  private readonly bare: boolean;

  constructor(private readonly track: Track, surface: Surface, picture: HTMLCanvasElement, lawn: Rect, /** Nur Wiese und Bäume, ohne Fahrbahn */ bare = false) {
    this.group.position.y = FLOOR;
    this.ground(picture, lawn);
    this.bare = bare;
    const wide = surface === "rail" ? track.width * 0.68 : track.width, cuts = Math.max(1, Math.round(track.len / wide));
    if (bare) { this.trees(wide); this.group.traverse((o) => { o.frustumCulled = false; }); return; }
    const map = texture(256, 256, SURFACES[surface]);
    map.wrapS = map.wrapT = RepeatWrapping;
    this.layer(new Mesh(this.ribbon(wide, cuts), new MeshPhongMaterial({ map, side: DoubleSide, specular: 0x080808 })), 2);
    const sides = this.sides(wide);
    if (sides) this.layer(new Mesh(sides, new MeshPhongMaterial({ color: track.bank ? 0x9c7a52 : 0xb9bec8, side: DoubleSide, specular: 0 })), 1);
    if (surface === "race") this.line(wide);
    if (!track.bank) this.pillars(wide);
    this.trees(wide);
    this.group.traverse((o) => { o.frustumCulled = false; });
  }

  private layer(m: Mesh, order: number): void {
    const mat = m.material as Material;
    mat.transparent = true;
    m.renderOrder = order - 10; m.receiveShadow = true;
    this.fade.push(mat);
    this.group.add(m);
  }

  private ground(picture: HTMLCanvasElement, [x, y, w, h]: Rect): void {
    const map = texture(w, h, (g) => {
      g.drawImage(picture, x, y, w, h, 0, 0, w, h);
      // Noch nicht ausgemalt: dann eben grün
      const px = g.getImageData(0, 0, w, h).data;
      let blank = 0, all = 0;
      for (let i = 0; i < px.length; i += 164) { all++; if (Math.min(px[i], px[i + 1], px[i + 2]) > 238) blank++; }
      if (blank > all * 0.75) { g.globalCompositeOperation = "multiply"; fill(g, "#a9d67c", 0, 0, w, h); }
    });
    map.wrapS = map.wrapT = MirroredRepeatWrapping;
    map.repeat.set(WIDE / w, (BACK + FRONT) / h / 1.4);
    const m = new Mesh(new PlaneGeometry(WIDE, BACK + FRONT), new MeshPhongMaterial({ map, specular: 0 }));
    m.rotation.x = -Math.PI / 2;
    m.position.z = (FRONT - BACK) / 2;
    this.layer(m, 0);
  }

  /** Rechter und linker Rand der Fahrbahn an jedem Punkt */
  private edges(wide: number): { l: [number, number]; r: [number, number]; h: number }[] {
    const p = this.track.points, n = p.length - 1;
    return p.map((a, i) => {
      const b = p[i < n ? i + 1 : this.track.loop ? 1 : n], c = p[i > 0 ? i - 1 : this.track.loop ? n - 1 : 0], dx = b.x - c.x, dz = b.z - c.z, d = Math.hypot(dx, dz) * 2 / wide;
      return { l: [a.x + dz / d, a.z - dx / d], r: [a.x - dz / d, a.z + dx / d], h: a.h + 2 };
    });
  }
  private ribbon(wide: number, cuts: number): BufferGeometry {
    const pos: number[] = [], uv: number[] = [], normal: number[] = [], index: number[] = [], e = this.edges(wide);
    e.forEach(({ l, r, h }, i) => {
      pos.push(l[0], h, l[1], r[0], h, r[1]);
      uv.push(0, i / (e.length - 1) * cuts, 1, i / (e.length - 1) * cuts);
      normal.push(0, 1, 0, 0, 1, 0);
      if (i) { const k = i * 2; index.push(k - 2, k - 1, k, k - 1, k + 1, k); }
    });
    return mesh(pos, normal, index, uv);
  }
  /** Damm bis zum Boden oder der Rand einer Brücke */
  private sides(wide: number): BufferGeometry | null {
    const pos: number[] = [], normal: number[] = [], index: number[] = [], e = this.edges(wide), { bank } = this.track;
    for (const side of ["l", "r"] as const) e.forEach((a, i) => {
      const b = e[i + 1];
      if (!b || Math.max(a.h, b.h) < 5) return;
      const k = pos.length / 3, low = (h: number) => bank ? 0 : Math.max(0, h - 34);
      pos.push(a[side][0], a.h - 1, a[side][1], b[side][0], b.h - 1, b[side][1], a[side][0], low(a.h), a[side][1], b[side][0], low(b.h), b[side][1]);
      for (let j = 0; j < 4; j++) normal.push(0, 0.3, 0.95);
      index.push(k, k + 2, k + 1, k + 1, k + 2, k + 3);
    });
    return pos.length ? mesh(pos, normal, index) : null;
  }
  /** Start und Ziel, kariert */
  private line(wide: number): void {
    const map = texture(256, 64, (g) => { for (let i = 0; i < 32; i++) fill(g, (i + (i >> 4)) % 2 ? "#1d1f25" : "#ffffff", i % 16 * 16, (i >> 4) * 32, 16, 32); });
    const p = this.track.pose(this.track.start + 330, 40), m = new Mesh(new PlaneGeometry(wide * 0.86, wide * 0.2), new MeshPhongMaterial({ map, specular: 0 }));
    const turn = new Group();
    m.rotation.set(-Math.PI / 2, 0, Math.PI / 2);
    this.layer(m, 3);
    turn.position.set(p.x, p.h + 5, p.z); turn.rotation.y = p.yaw;
    turn.add(m); this.group.add(turn);
  }
  private pillars(wide: number): void {
    const { points } = this.track, solid = points.filter((p) => p.h > 90);
    for (let i = 8; i < solid.length; i += 14) {
      const p = solid[i];
      // Nicht dort, wo unten jemand durchfährt
      if (points.some((q) => q.h < 20 && Math.hypot(q.x - p.x, q.z - p.z) < wide * 0.78)) continue;
      const g = new Group(), m = new Mesh(new BoxGeometry(34, p.h - 30, wide * 0.6), new MeshPhongMaterial({ color: 0xa3a9b5 }));
      m.castShadow = m.receiveShadow = true;
      m.position.y = (p.h - 30) / 2; g.add(m); g.position.set(p.x, 0, p.z);
      const n = this.track.pose(points.indexOf(p) / (points.length - 1) * this.track.len, 40); g.rotation.y = n.yaw;
      this.grow.push(g); this.group.add(g);
    }
  }
  /** Immer an denselben Stellen, damit alle Tablets dasselbe zeigen */
  private trees(wide: number): void {
    const cone = new ConeGeometry(1, 1, 9), stem = new CylinderGeometry(1, 1, 1, 7), bark = new MeshPhongMaterial({ color: 0x8a5a34 });
    const greens = [0x2f9a4c, 0x57b13f, 0x1f8258].map((color) => new MeshPhongMaterial({ color, specular: 0 }));
    for (let i = 0; i < 46; i++) {
      const x = (i * 0.618034 % 1 - 0.5) * 3900, z = -230 - (i * 0.754878 % 1) * 1700, tall = 130 + i * 37 % 90;
      if (this.bare ? z > -760 : this.track.points.some((p) => Math.hypot(p.x - x, p.z - z) < wide / 2 + 95 || (p.z < z && z - p.z < 230 && Math.abs(p.x - x) < 60))) continue;
      const g = new Group(), add = (geo: BufferGeometry, mat: Material, r: number, h: number, y: number) => { const m = new Mesh(geo, mat); m.scale.set(r, h, r); m.position.y = y; m.castShadow = true; g.add(m); };
      add(stem, bark, tall * 0.08, tall * 0.4, tall * 0.2);
      add(cone, greens[i % 3], tall * 0.36, tall * 0.65, tall * 0.6);
      add(cone, greens[i % 3], tall * 0.26, tall * 0.5, tall * 0.92);
      g.position.set(x, 0, z);
      this.grow.push(g); this.group.add(g);
    }
  }

  /** k: 0 = flach im Blatt verschwunden, 1 = aufgeklappt */
  frame(k: number, t: number): void {
    this.group.rotation.x = TILT * k;
    for (const m of this.fade) m.opacity = Math.min(1, k * 1.6);
    this.grow.forEach((g, i) => { g.scale.setScalar(Math.max(0.001, k)); if (g.children.length > 1) g.rotation.z = 0.03 * Math.sin(t * 1.6 + i); });
  }
}

function mesh(pos: number[], normal: number[], index: number[], uv?: number[]): BufferGeometry {
  const geo = new BufferGeometry();
  geo.setAttribute("position", new BufferAttribute(new Float32Array(pos), 3));
  geo.setAttribute("normal", new BufferAttribute(new Float32Array(normal), 3));
  if (uv) geo.setAttribute("uv", new BufferAttribute(new Float32Array(uv), 2));
  geo.setIndex(index);
  return geo;
}

/** Schatten unter einem Fahrzeug, hängt an ihm */
export function shadow(half: number, deep: number): Mesh<BufferGeometry, MeshBasicMaterial> {
  const m = new Mesh<BufferGeometry, MeshBasicMaterial>(new CircleGeometry(1, 28), new MeshBasicMaterial({ color: 0x10131a, transparent: true, depthWrite: false }));
  m.rotation.x = -Math.PI / 2; m.scale.set(half, deep, 1); m.position.y = 4; m.renderOrder = -5;
  return m;
}
