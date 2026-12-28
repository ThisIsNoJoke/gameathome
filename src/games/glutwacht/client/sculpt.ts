// client/sculpt.ts — Tierkörper aus einem Guss: Muskeln als Kapseln, weich verschmolzen, dann als eine Haut vernetzt.
// Jeder Punkt der Haut weiß, zu welchem Gelenk er gehört und wie stark. So biegen sich Schulter und Knie statt abzureißen.
import * as THREE from "three";

type V3 = [number, number, number];
/** Ein Muskel von a nach b mit Dicke ra → rb. wide streckt ihn zur Seite, both spiegelt ihn auf die andere Körperseite */
export type Muscle = { a: V3; b: V3; r: [number, number]; c: string; wide?: number; part?: number; pivot?: V3 };
export type Skin = { pos: number[]; nrm: number[]; col: number[]; part: number[]; idx: number[] };
type Opts = { cell: number; blend: number; /** Zotteln */ shag?: number; belly?: string; back?: string; seed?: number };

const wave = (x: number, y: number, z: number) => Math.sin(x * 9.1 + Math.sin(z * 13.7) * 1.3) * Math.sin(y * 11.3 + x * 4.1) * Math.sin(z * 12.7 + y * 5.3);

export function sculpt(list: Muscle[], o: Opts): Skin {
  const n = list.length, cell = o.cell, k = o.blend, shag = o.shag ?? 0, dist = new Float64Array(n);
  const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
  for (const m of list) for (const p of [m.a, m.b]) for (let i = 0; i < 3; i++) { const r = Math.max(...m.r) * (i === 2 ? Math.max(1, m.wide ?? 1) : 1) + k + cell * 2; lo[i] = Math.min(lo[i], p[i] - r); hi[i] = Math.max(hi[i], p[i] + r); }
  lo[1] = Math.max(lo[1], -cell * 2);
  // Alles Feste vorab in ein flaches Feld: Anfang, Richtung, 1/Länge², Dicke, Breite
  const K = 10, f = new Float64Array(n * K);
  list.forEach((m, i) => { const w = m.wide ?? 1, bx = m.b[0] - m.a[0], by = m.b[1] - m.a[1], bz = (m.b[2] - m.a[2]) / w; f.set([...m.a, bx, by, bz, 1 / (bx * bx + by * by + bz * bz || 1), m.r[0], m.r[1] - m.r[0], 1 / w], i * K); });
  const field = (x: number, y: number, z: number): number => {
    let near = 1e9;
    for (let i = 0; i < n; i++) {
      const o = i * K, px = x - f[o], py = y - f[o + 1], pz = (z - f[o + 2]) * f[o + 9], bx = f[o + 3], by = f[o + 4], bz = f[o + 5];
      let t = (px * bx + py * by + pz * bz) * f[o + 6];
      t = t < 0 ? 0 : t > 1 ? 1 : t;
      const ex = px - bx * t, ey = py - by * t, ez = pz - bz * t, d = Math.sqrt(ex * ex + ey * ey + ez * ez) - f[o + 7] - f[o + 8] * t;
      dist[i] = d; if (d < near) near = d;
    }
    let sum = 0;
    for (let i = 0; i < n; i++) if (dist[i] - near < k * 6) sum += Math.exp((near - dist[i]) / k);
    return near - k * (Math.log(sum) - 0.2) + (shag ? shag * wave(x * 1.4, y * 2.6, z * 2.6) : 0);
  };
  // Erst grob abtasten, nur nahe der Oberfläche fein: spart den Großteil der Rechnung
  const N = [0, 1, 2].map((i) => Math.ceil((hi[i] - lo[i]) / cell / 4) * 4 + 1), [nx, ny, nz] = N, grid = new Float32Array(nx * ny * nz), at = (x: number, y: number, z: number) => (z * ny + y) * nx + x;
  for (let z = 0; z < nz; z += 4) for (let y = 0; y < ny; y += 4) for (let x = 0; x < nx; x += 4) {
    const d = field(lo[0] + (x + 1.5) * cell, lo[1] + (y + 1.5) * cell, lo[2] + (z + 1.5) * cell), fine = Math.abs(d) < cell * 4.2 + shag;
    for (let c = z; c < Math.min(nz, z + 4); c++) for (let b = y; b < Math.min(ny, y + 4); b++) for (let a = x; a < Math.min(nx, x + 4); a++) grid[at(a, b, c)] = fine ? field(lo[0] + a * cell, lo[1] + b * cell, lo[2] + c * cell) : d;
  }
  const out: Skin = { pos: [], nrm: [], col: [], part: [], idx: [] }, id = new Int32Array(nx * ny * nz).fill(-1);
  const tints = list.map((m) => new THREE.Color(m.c)), belly = new THREE.Color(o.belly ?? "#888"), back = new THREE.Color(o.back ?? "#888"), c = new THREE.Color();
  for (let z = 0; z < nz - 1; z++) for (let y = 0; y < ny - 1; y++) for (let x = 0; x < nx - 1; x++) {
    let sx = 0, sy = 0, sz = 0, hits = 0;
    const g = (i: number) => grid[at(x + (i & 1), y + ((i >> 1) & 1), z + (i >> 2))];
    for (let i = 0; i < 8; i++) for (const bit of [1, 2, 4]) {
      if (i & bit) continue;
      const p = g(i), q = g(i | bit);
      if (p < 0 === q < 0) continue;
      const t = p / (p - q);
      sx += (i & 1) + (bit === 1 ? t : 0); sy += ((i >> 1) & 1) + (bit === 2 ? t : 0); sz += (i >> 2) + (bit === 4 ? t : 0); hits++;
    }
    if (!hits) continue;
    const px = lo[0] + (x + sx / hits) * cell, py = lo[1] + (y + sy / hits) * cell, pz = lo[2] + (z + sz / hits) * cell;
    id[at(x, y, z)] = out.pos.length / 3;
    out.pos.push(px, Math.max(0, py), pz);
    // Richtung der Oberfläche aus den acht Ecken der Zelle
    let ax = 0, ay = 0, az = 0;
    for (let i = 0; i < 8; i++) { const v = g(i); ax += i & 1 ? v : -v; ay += i & 2 ? v : -v; az += i & 4 ? v : -v; }
    const l = Math.hypot(ax, ay, az) || 1; ax /= l; ay /= l; az /= l;
    out.nrm.push(ax, ay, az);
    // Farbe und Gelenk nach Nähe zu den Muskeln mischen
    field(px, py, pz);
    let sum = 0, r = 0, gr = 0, b = 0, body = 0, lead = -1, most = 0;
    const near = Math.min(...dist), limb = new Map<string, number>();
    for (let i = 0; i < n; i++) {
      const w = Math.exp((near - dist[i]) / (k * 0.8)); if (w < 0.01) continue;
      sum += w; r += tints[i].r * w; gr += tints[i].g * w; b += tints[i].b * w;
      const m = list[i];
      if (!m.part) { body += w; continue; }
      const key = m.part + "|" + m.pivot!.join(), v = (limb.get(key) ?? 0) + w;
      limb.set(key, v);
      if (v > most) { most = v; lead = i; }
    }
    c.setRGB(r / sum, gr / sum, b / sum);
    const trunk = Math.min(1, body / sum + 0.35);
    c.lerp(back, Math.max(0, ay - 0.35) * 0.85 * trunk).lerp(belly, Math.max(0, -ay - 0.1) * 0.8 * trunk);
    const v = 1 + wave(px * 3.1 + 2, py * 3.7, pz * 3.3) * 0.16 + wave(px * 0.9, py * 1.3 + 1, pz) * 0.14, dim = 1 - Math.max(0, -ay) * 0.22;
    out.col.push(c.r * v * dim, c.g * v * dim, c.b * v * dim);
    if (lead < 0) out.part.push(0, 0, 0, 0);
    else { const m = list[lead]; out.part.push(...m.pivot!, m.part! + 0.98 * (most / (most + body))); }
  }
  const quad = (a: number, b: number, d: number, e: number, flip: boolean) => { if (a < 0 || b < 0 || d < 0 || e < 0) return; if (flip) out.idx.push(a, d, b, b, d, e); else out.idx.push(a, b, d, b, e, d); };
  for (let z = 1; z < nz - 1; z++) for (let y = 1; y < ny - 1; y++) for (let x = 1; x < nx - 1; x++) {
    const inside = grid[at(x, y, z)] < 0;
    if (inside !== grid[at(x + 1, y, z)] < 0) quad(id[at(x, y - 1, z - 1)], id[at(x, y, z - 1)], id[at(x, y - 1, z)], id[at(x, y, z)], !inside);
    if (inside !== grid[at(x, y + 1, z)] < 0) quad(id[at(x - 1, y, z - 1)], id[at(x, y, z - 1)], id[at(x - 1, y, z)], id[at(x, y, z)], inside);
    if (inside !== grid[at(x, y, z + 1)] < 0) quad(id[at(x - 1, y - 1, z)], id[at(x, y - 1, z)], id[at(x - 1, y, z)], id[at(x, y, z)], !inside);
  }
  return out;
}

/** Wo ein Strahl aus dem Inneren die Haut trifft: Punkt und Richtung nach außen */
export function surface(s: Skin, from: number[], dir: number[]): { p: V3; n: V3 } {
  const l = Math.hypot(...dir), d = dir.map((v) => v / l), hit: { off: number; i: number }[] = [];
  for (let i = 0; i < s.pos.length; i += 3) {
    const v = [s.pos[i] - from[0], s.pos[i + 1] - from[1], s.pos[i + 2] - from[2]], t = v[0] * d[0] + v[1] * d[1] + v[2] * d[2];
    if (t <= 0 || s.nrm[i] * d[0] + s.nrm[i + 1] * d[1] + s.nrm[i + 2] * d[2] < 0.1) continue;
    hit.push({ off: Math.hypot(v[0] - d[0] * t, v[1] - d[1] * t, v[2] - d[2] * t), i });
  }
  hit.sort((a, b) => a.off - b.off);
  let far = 0, w = 0; const n: V3 = [0, 0, 0];
  for (const { off, i } of hit.slice(0, 5)) { const k = 1 / (off + 1e-3), t = (s.pos[i] - from[0]) * d[0] + (s.pos[i + 1] - from[1]) * d[1] + (s.pos[i + 2] - from[2]) * d[2]; far += t * k; w += k; for (let q = 0; q < 3; q++) n[q] += s.nrm[i + q] * k; }
  const m = Math.hypot(...n) || 1;
  return { p: [0, 1, 2].map((q) => from[q] + (d[q] * far) / w) as V3, n: n.map((v) => v / m) as V3 };
}

/** Kachelbare Struktur: R Haarstriche in Längsrichtung, G Schuppen */
export function hideTexture(): THREE.DataTexture {
  const S = 128, fur = new Float32Array(S * S).fill(0.5), d = new Uint8Array(S * S * 4);
  let s = 7;
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 2600; i++) {
    const x = rnd() * S, y = rnd() * S, l = 7 + rnd() * 14, tone = rnd(), lean = (rnd() - 0.5) * 0.5;
    for (let t = 0; t < l; t++) { const j = (((y + t * lean) | 0) & (S - 1)) * S + (((x + t) | 0) & (S - 1)); fur[j] += (tone - fur[j]) * 0.6 * Math.sin((t / l) * Math.PI); }
  }
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const i = y * S + x, row = Math.floor(y / 16), u = (((x + (row % 2) * 8) % 16) - 8) / 8, v = (y % 16) / 16, edge = Math.hypot(u, v * 0.9);
    d[i * 4] = fur[i] * 255; d[i * 4 + 1] = Math.max(0, Math.min(1, edge > 0.98 ? 0.12 : 0.35 + (1 - v) * 0.5 + (1 - Math.abs(u)) * 0.12)) * 255; d[i * 4 + 3] = 255;
  }
  const t = new THREE.DataTexture(d, S, S, THREE.RGBAFormat);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true;
  return t;
}
