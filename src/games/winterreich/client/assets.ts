// client/assets.ts — lädt Modelle, Animationen und Texturen (erzeugt mit tools/, Quelle siehe world/LIZENZ.txt)
import * as THREE from "three";

type Part = { arr: "big" | "small"; v: [number, number]; i: [number, number]; /** Vereinfachte Fassung: Byte-Adresse und Anzahl */ l?: [number, number] };
export type ModelInfo = { lo: number[]; hi: number[]; parts: Part[]; bones?: number; clips?: Record<string, [number, number]>; a?: [number, number] };
type Manifest = { stride: number; size: number; off: [number, number, number]; tex: Record<"big" | "small" | "ground", { size: number; files: [number, number][] }>; models: Record<string, ModelInfo> };

export type Assets = {
  models: Record<string, ModelInfo>;
  geo: Record<string, { g: THREE.BufferGeometry; low: THREE.BufferAttribute | null; arr: "big" | "small" }[]>;
  bones: Record<string, THREE.DataTexture>;
  tex: Record<"big" | "small" | "ground", THREE.DataArrayTexture>;
};

async function layer(img: Blob, size: number, split: boolean, out: Uint8Array, at: number): Promise<void> {
  const bmp = await createImageBitmap(img);
  const cv = document.createElement("canvas");
  cv.width = split ? size * 2 : size; cv.height = size;
  const c = cv.getContext("2d", { willReadFrequently: true })!;
  c.imageSmoothingQuality = "high";
  c.drawImage(bmp, 0, 0, cv.width, cv.height);
  bmp.close();
  const d = c.getImageData(0, 0, cv.width, size).data;
  // Links Farbe, rechts Deckkraft/Teamfarben-Maske. Getrennt, weil Bilder mit Alpha sonst Farbe verlieren.
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const s = (y * cv.width + x) * 4, t = at + (y * size + x) * 4;
    out[t] = d[s]; out[t + 1] = d[s + 1]; out[t + 2] = d[s + 2];
    out[t + 3] = split ? d[s + size * 4] : 255;
  }
}

export async function loadAssets(base: string, small: boolean, aniso: number, progress: (f: number) => void): Promise<Assets> {
  const man = (await (await fetch(base + "models.json")).json()) as Manifest;
  // Eine große Datei, stückweise gelesen, damit der Ladebalken stimmt
  const res = await fetch(base + "models.bin");
  if (!res.ok || !res.body) throw new Error("models.bin fehlt");
  const bytes = new Uint8Array(man.size), reader = res.body.getReader();
  let got = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    if (got + value.length > man.size) throw new Error("models.bin passt nicht zu models.json");
    bytes.set(value, got);
    got += value.length;
    progress((got / man.size) * 0.7);
  }
  if (got !== man.size) throw new Error("models.bin ist unvollständig");
  const buf = bytes.buffer, total = man.tex.big.files.length + man.tex.small.files.length + man.tex.ground.files.length;
  let ready = 0;
  const tick = () => progress(0.7 + (++ready / total) * 0.3);
  const tex = {} as Assets["tex"];
  const jobs: (() => Promise<void>)[] = [];
  for (const k of ["ground", "big", "small"] as const) {
    const t = man.tex[k], size = k === "big" && small ? t.size / 2 : t.size;
    const data = new Uint8Array(size * size * 4 * t.files.length);
    const a = new THREE.DataArrayTexture(data, size, size, t.files.length);
    a.colorSpace = THREE.SRGBColorSpace;
    a.wrapS = a.wrapT = THREE.RepeatWrapping;
    a.magFilter = THREE.LinearFilter; a.minFilter = THREE.LinearMipmapLinearFilter;
    a.generateMipmaps = true; a.anisotropy = aniso;
    tex[k] = a;
    t.files.forEach((f, i) => jobs.push(() => layer(new Blob([bytes.subarray(f[0], f[0] + f[1])], { type: "image/webp" }), size, k !== "ground", data, size * size * 4 * i).then(tick)));
  }
  // Höchstens sechs Bilder gleichzeitig, schont den Speicher auf Handys
  await Promise.all(Array.from({ length: 6 }, async () => { for (let j = jobs.shift(); j; j = jobs.shift()) await j(); }));
  for (const k of ["ground", "big", "small"] as const) tex[k].needsUpdate = true;

  const geo: Assets["geo"] = {}, bones: Assets["bones"] = {}, V = new DataView(buf), st = man.stride;
  for (const [name, m] of Object.entries(man.models)) {
    geo[name] = m.parts.map((p) => {
      const n = p.v[1], pos = new Uint16Array(n * 4), nrm = new Int8Array(n * 4), uv = new Float32Array(n * 2), inf = new Uint8Array(n * 4);
      for (let i = 0; i < n; i++) {
        const o = (p.v[0] + i) * st;
        for (let k = 0; k < 3; k++) { pos[i * 4 + k] = V.getUint16(o + k * 2, true); nrm[i * 4 + k] = V.getInt8(o + 8 + k); }
        uv[i * 2] = THREE.DataUtils.fromHalfFloat(V.getUint16(o + 12, true)); uv[i * 2 + 1] = THREE.DataUtils.fromHalfFloat(V.getUint16(o + 14, true));
        inf[i * 4] = V.getUint8(o + 7); inf[i * 4 + 1] = V.getUint8(o + 11); inf[i * 4 + 2] = V.getUint8(o + 16); 
        // Art (0..3) und Knochengewicht (0..63) teilen sich ein Byte
        inf[i * 4 + 3] = V.getUint8(o + 17) + 4 * Math.round((V.getUint8(o + 6) / 255) * 63);
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.BufferAttribute(pos, 4, true));
      g.setAttribute("normal", new THREE.BufferAttribute(nrm, 4, true));
      g.setAttribute("aUv", new THREE.BufferAttribute(uv, 2));
      g.setAttribute("aInf", new THREE.BufferAttribute(inf, 4));
      g.setIndex(new THREE.BufferAttribute(new Uint16Array(buf, man.off[1] + p.i[0] * 2, p.i[1]).slice(), 1));
      return { g, low: p.l ? new THREE.BufferAttribute(new Uint16Array(buf, p.l[0], p.l[1]).slice(), 1) : null, arr: p.arr };
    });
    if (m.a && m.bones) {
      const frames = m.a[1], w = m.bones * 3;
      const t = new THREE.DataTexture(new Uint16Array(buf, man.off[2] + m.a[0] * 2, w * frames * 4).slice(), w, frames, THREE.RGBAFormat, THREE.HalfFloatType);
      t.needsUpdate = true;
      bones[name] = t;
    }
  }
  return { models: man.models, geo, bones, tex };
}
