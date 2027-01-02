// client/play/stalk.ts — Biegsamer Stiel mit Tuscherand, in der Farbe eines gemalten Teils
import { type Color, DoubleSide, Float32BufferAttribute, BufferGeometry, Group, Mesh, MeshLambertMaterial } from "three";

const N = 18;
export class Stalk {
  readonly mesh = new Group();
  private readonly strips: { m: Mesh<BufferGeometry, MeshLambertMaterial>; w: number; z: number }[];
  constructor(color: Color, ink: string, wide: number) {
    this.strips = [[wide + 4, -1, ink], [wide, 0, color]].map(([w, z, c]) => {
      const g = new BufferGeometry(), idx: number[] = [], up = new Float32Array((N + 1) * 6);
      for (let i = 0; i < N; i++) { const k = i * 2; idx.push(k, k + 1, k + 2, k + 2, k + 1, k + 3); }
      for (let i = 2; i < up.length; i += 3) up[i] = 1;
      g.setAttribute("position", new Float32BufferAttribute(new Float32Array((N + 1) * 6), 3)); g.setAttribute("normal", new Float32BufferAttribute(up, 3)); g.setIndex(idx);
      const m = new Mesh(g, new MeshLambertMaterial({ color: c as Color, side: DoubleSide })); m.frustumCulled = false; m.castShadow = true; this.mesh.add(m);
      return { m, w: w as number, z: z as number };
    });
  }
  /** Vom Boden (x0, y0) senkrecht los, dann im Bogen bis zur Blüte (x1, y1) */
  shape(x0: number, y0: number, x1: number, y1: number, z: number, high: number): void {
    const cx = x0 + (x1 - x0) * 0.1, cy = y0 + high, p = (k: number): [number, number] => { const u = 1 - k; return [u * u * x0 + 2 * u * k * cx + k * k * x1, u * u * y0 + 2 * u * k * cy + k * k * y1]; };
    for (const { m, w, z: dz } of this.strips) {
      const pos = m.geometry.attributes.position;
      for (let i = 0; i <= N; i++) { const k = i / N, [x, y] = p(k), a = p(Math.max(0, k - 0.02)), b = p(Math.min(1, k + 0.02)), dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, t = w * (1.15 - k * 0.3) / 2; pos.setXYZ(i * 2, x - dy / l * t, y + dx / l * t, z + dz); pos.setXYZ(i * 2 + 1, x + dy / l * t, y - dx / l * t, z + dz); }
      pos.needsUpdate = true;
    }
  }
  dispose(): void { for (const { m } of this.strips) { m.geometry.dispose(); m.material.dispose(); } }
}
