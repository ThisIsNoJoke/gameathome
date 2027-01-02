// client/play/trail.ts — Spur aus Farbe: eine Furche im Boden oder ein Streifen in der Luft. Sie wächst, wo etwas entlangkommt, und verblasst.
import { BufferGeometry, Color, DoubleSide, DynamicDrawUsage, Float32BufferAttribute, Mesh, MeshLambertMaterial } from "three";

type Dot = { x: number; y: number; z: number; w: number; age: number; /** hier fängt etwas Neues an */ gap: boolean };
export class Trail {
  readonly mesh: Mesh<BufferGeometry, MeshLambertMaterial>;
  readonly dots: Dot[] = [];
  /** flat: liegt auf dem Boden. life: so viele Sekunden bleibt sie, danach verblasst sie langsam. */
  constructor(private readonly flat: boolean, private readonly life: number, color: Color, private readonly solid = 0.9, private readonly most = 260) {
    const g = new BufferGeometry(), at = (n: number) => { const a = new Float32BufferAttribute(most * 2 * n, n); a.setUsage(DynamicDrawUsage); return a; }, idx: number[] = [];
    g.setAttribute("position", at(3)); g.setAttribute("color", at(4));
    const normal = new Float32Array(most * 6);
    for (let i = 0; i < most * 2; i++) normal[i * 3 + (flat ? 1 : 2)] = 1;
    g.setAttribute("normal", new Float32BufferAttribute(normal, 3));
    for (let i = 1; i < most; i++) { const k = i * 2; idx.push(k - 2, k - 1, k, k, k - 1, k + 1); }
    g.setIndex(idx); g.setDrawRange(0, 0);
    this.mesh = new Mesh(g, new MeshLambertMaterial({ color, vertexColors: true, transparent: true, depthWrite: false, side: DoubleSide }));
    this.mesh.frustumCulled = false; this.mesh.receiveShadow = flat; this.mesh.renderOrder = flat ? 1 : 0;
  }
  private lifted = true;
  /** Abgesetzt: Die nächste Stelle hängt nicht mit der letzten zusammen */
  lift(): void { this.lifted = true; }
  /** Weiter bis hierher. Zu dicht beieinander zählt nicht. */
  add(x: number, y: number, z: number, w: number): void {
    const l = this.dots.at(-1);
    if (l && !this.lifted && Math.hypot(x - l.x, y - l.y, z - l.z) < 16) return;
    this.dots.push({ x, y, z, w, age: 0, gap: this.lifted || !l });
    this.lifted = false;
    if (this.dots.length > this.most) this.dots.shift();
  }
  /** v: Deckkraft insgesamt */
  update(dt: number, v = 1): void {
    const d = this.dots;
    for (const p of d) p.age += dt;
    while (d.length && d[0].age > this.life + 2) d.shift();
    const g = this.mesh.geometry, pos = g.attributes.position, col = g.attributes.color, n = d.length;
    for (let i = 0; i < n; i++) {
      const p = d[i], a = d[i - 1] && !p.gap ? d[i - 1] : p, b = d[i + 1] && !d[i + 1].gap ? d[i + 1] : p, dx = b.x - a.x, dy = this.flat ? b.z - a.z : b.y - a.y, l = Math.hypot(dx, dy) || 1;
      const end = Math.min(1, (n - i) / 4), start = p.gap ? 0.3 : 1, w = p.w * Math.min(end + 0.3, start, 1) * (1 + 0.12 * Math.sin(i * 1.7)), u = -dy / l * w, q = dx / l * w;
      const alpha = Math.max(0, Math.min(1, (this.life + 2 - p.age) / 2)) * this.solid * v, prev = p.gap ? 0 : alpha;
      for (const s of [0, 1]) { const k = i * 2 + s, m = s ? 1 : -1; pos.setXYZ(k, p.x + u * m, p.y + (this.flat ? 0 : q * m), p.z + (this.flat ? q * m : 0)); col.setXYZW(k, 1, 1, 1, prev); }
    }
    pos.needsUpdate = col.needsUpdate = true;
    // Über eine Lücke hinweg wird nichts gemalt: Die Stelle davor und danach ist durchsichtig
    for (let i = 1; i < n; i++) if (d[i].gap) { col.setW(i * 2 - 2, 0); col.setW(i * 2 - 1, 0); }
    g.setDrawRange(0, Math.max(0, n - 1) * 6);
  }
}
