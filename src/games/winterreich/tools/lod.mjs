// Vereinfachte Fassungen der Figuren und großen Bauten an models.bin anhängen (gleiche Eckpunkte, weniger Dreiecke).
// Aufruf: node lod.mjs <Eingabe-Ordner> <Ausgabe-Ordner> <Paket>   (braucht npm-Paket meshoptimizer)
import { readFileSync, writeFileSync } from "node:fs";
import { gzipSync } from "node:zlib";
import { MeshoptSimplifier as M } from "meshoptimizer";
await M.ready;
const [, , dir, out, pack] = process.argv, man = JSON.parse(readFileSync(`${dir}/${pack}.json`)), file = readFileSync(`${dir}/${pack}.bin`);
const cutAt = Math.min(...Object.values(man.tex).flatMap((t) => t.files.map((f) => f[0]))), bin = file.subarray(0, cutAt);
if (man.lod) throw new Error("schon vereinfacht");
const st = man.stride, extra = []; let at = Math.ceil(bin.length / 4) * 4, before = 0, after = 0;
const half = (h) => { const s = h & 0x8000 ? -1 : 1, e = (h >> 10) & 31, f = h & 1023; return e ? s * 2 ** (e - 15) * (1 + f / 1024) : s * 2 ** -14 * (f / 1024); };
const V = new DataView(bin.buffer, bin.byteOffset);
for (const [name, m] of Object.entries(man.models)) {
  const total = m.parts.reduce((a, p) => a + p.i[1] / 3, 0);
  if (!m.bones && total < 900) continue;
  const goal = m.bones ? Math.max(260, Math.min(560, total * 0.2)) : total * 0.3;
  let sum = 0;
  for (const p of m.parts) {
    const n = p.v[1], pos = new Float32Array(n * 3), idx = new Uint32Array(p.i[1]);
    for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) pos[i * 3 + k] = m.lo[k] + (V.getUint16((p.v[0] + i) * st + k * 2, true) / 65535) * (m.hi[k] - m.lo[k]);
    if (m.bones) for (let i = 0; i < n; i++) { // Haltung aus der Ruhe-Animation: Ruhekoordinaten einzelner Teile liegen sonst übereinander
      const o = (p.v[0] + i) * st, w = V.getUint8(o + 6) / 255, row = m.a[0] * 2 + man.off[2] + (m.clips.idle?.[0] ?? 0) * m.bones * 24, q = [0, 0, 0];
      for (const [b, f] of [[V.getUint8(o + 7), w], [V.getUint8(o + 11), 1 - w]]) if (f) for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) q[r] += f * half(V.getUint16(row + b * 24 + (r * 4 + c) * 2, true)) * (c < 3 ? pos[i * 3 + c] : 1);
      pos.set(q, i * 3);
    }
    for (let i = 0; i < idx.length; i++) idx[i] = V.getUint16(man.off[1] + (p.i[0] + i) * 2, true);
    const target = Math.max(3, Math.round((goal * p.i[1]) / total / 3) * 3 | 0) * 1;
    let [slim] = M.simplify(idx, pos, 3, Math.floor((goal * (p.i[1] / 3)) / total) * 3, 0.2, []);
    if (slim.length > target * 9) { const [s] = M.simplifySloppy(idx, pos, 3, Math.floor((goal * (p.i[1] / 3)) / total) * 3, null, 0.5); if (s.length > 30) slim = s; }
    p.l = [at, slim.length]; extra.push([at, Uint16Array.from(slim)]); at += Math.ceil(slim.length / 2) * 4; sum += slim.length / 3;
  }
  before += total; after += sum;
}
const buf = Buffer.alloc(at); bin.copy(buf);
for (const [o, a] of extra) Buffer.from(a.buffer).copy(buf, o);
// Geometrie packen, Bilder unverändert dahinter
const gz = gzipSync(buf, { level: 9 });
for (const t of Object.values(man.tex)) for (const f of t.files) f[0] += gz.length - cutAt;
man.geo = [gz.length, at]; man.size = gz.length + file.length - cutAt; man.lod = 1;
writeFileSync(`${out}/${pack}.bin`, Buffer.concat([gz, file.subarray(cutAt)]));
writeFileSync(`${out}/${pack}.json`, JSON.stringify(man));
console.log(pack, "Dreiecke", before, "->", Math.round(after), "MB", (man.size / 1e6).toFixed(1), "Geometrie", (gz.length / 1e6).toFixed(1));
