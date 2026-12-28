// Baut aus dem CC-BY-Modell "Car Concept" (Khronos glTF-Sample-Assets) drei Detailstufen ohne Logos und ohne Texturen.
//   node car.mjs <CarConcept.gltf> <Zielordner>      (braucht @gltf-transform/core, /extensions, meshoptimizer, sharp)
// Format car.bin: u32 Länge des JSON-Kopfs, JSON, dann die Puffer. Farbe, Rauheit, Metall, Art und Verschattung stecken in den Ecken.
import { NodeIO } from "@gltf-transform/core";
import { ALL_EXTENSIONS } from "@gltf-transform/extensions";
import { MeshoptSimplifier, MeshoptEncoder } from "meshoptimizer";
import sharp from "sharp";
import { writeFileSync } from "node:fs";
await MeshoptSimplifier.ready; await MeshoptEncoder.ready;
const [src, out] = process.argv.slice(2);
const doc = await new NodeIO().registerExtensions(ALL_EXTENSIONS).read(src);
const occ = doc.getRoot().listTextures().find((t) => /Occlusion/.test(t.getURI()));
const ao = await sharp(occ.getImage()).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const aoAt = (u, v) => { const { width: w, height: h, channels: c } = ao.info, x = Math.floor((((u % 1) + 1) % 1) * (w - 1)), y = Math.floor((((v % 1) + 1) % 1) * (h - 1)); return ao.data[(y * w + x) * c]; };
const HIDDEN = /HoodInterior|HoodUnder|RearHatch|^InteriorRearPanels|License|PillarX|Emblem|Pedal|Floormats|InteriorFloor$|SteeringHandle|SteeringCylinder/;
// Art: 0 normal, 1 Lack, 2 Zweitfarbe, 3 Scheinwerfer, 4 Rücklicht, 5 Blinker
const KIND = { "Paint 1 Carmine": 1, "Paint 2 Carmine": 2, Headlight: 3, Brakelight: 4, Signallight: 5 };
const LOOK = { Disc: [[0.32, 0.32, 0.33], 0.4, 1], Tireside: [[0.018, 0.018, 0.019], 0.75, 0], Tiretread: [[0.014, 0.014, 0.015], 0.9, 0], Rim1: [[0.03, 0.03, 0.032], 0.32, 0.8], Rim2: [[0.6, 0.6, 0.62], 0.16, 1], Brake: [[0.6, 0.03, 0.02], 0.35, 0.2], Headlight: [[0.9, 0.95, 1], 0.2, 0], Brakelight: [[0.35, 0.01, 0.01], 0.2, 0], Signallight: [[0.6, 0.25, 0.02], 0.3, 0] };
const parts = { body: [], glass: [], wheel: [] };
const srgb = (v) => Math.round(255 * Math.min(1, v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055));
function walk(node, wheel) {
  const name = node.getName();
  if (/^Wheel(Front|Rear)[LR]$/.test(name)) wheel = name;
  const mesh = node.getMesh(), pad = /BrakePad/.test(name);
  if (mesh && !HIDDEN.test(name)) for (const p of mesh.listPrimitives()) {
    const mat = p.getMaterial(), mn = mat?.getName() ?? "";
    if (mn === "License") continue;
    let to = mn === "Glass" ? "glass" : "body", M = node.getWorldMatrix();
    if (wheel && !pad) { if (wheel !== "WheelRearL") continue; /* die vorderen stehen im Modell eingeschlagen */ to = "wheel"; }
    const pos = p.getAttribute("POSITION"), nor = p.getAttribute("NORMAL"), uv = p.getAttribute("TEXCOORD_1"), idx = p.getIndices().getArray();
    const f = mat?.getBaseColorFactor() ?? [0, 0, 0], look = LOOK[mn] ?? [[f[0], f[1], f[2]].map((v) => Math.max(v, 0.012)), mat?.getRoughnessFactor() ?? 0.8, mat?.getMetallicFactor() ?? 0];
    parts[to].push({ name, pos, nor, uv, idx, M, look, kind: KIND[mn] ?? 0, inner: /^Interior/.test(name) });
  }
  for (const c of node.listChildren()) walk(c, wheel);
}
for (const n of doc.getRoot().listScenes()[0].listChildren()) walk(n, "");
const wheels = Object.fromEntries(doc.getRoot().listNodes().filter((n) => /^Wheel(Front|Rear)[LR]$/.test(n.getName())).map((n) => { const M = n.getWorldMatrix(); return [n.getName(), [M[12], M[13], M[14]]]; }));
console.log(wheels);
const zUp = wheels.WheelFrontL[2] > 0.2 && Math.abs(wheels.WheelFrontL[2] - 0.38) < 0.1; // Hochachse z
const turn = zUp ? ([x, y, z]) => [x, z, -y] : wheels.WheelFrontL[2] < 0 ? ([x, y, z]) => [-x, y, -z] : (v) => v;
function merge(list, center) {
  const V = [], I = [];
  for (const q of list) {
    const base = V.length, p = [], n = [], t = [], M = q.M;
    for (let i = 0; i < q.pos.getCount(); i++) {
      q.pos.getElement(i, p); q.nor.getElement(i, n); q.uv?.getElement(i, t);
      const w = turn([0, 1, 2].map((k) => M[k] * p[0] + M[4 + k] * p[1] + M[8 + k] * p[2] + M[12 + k])).map((v, k) => v - (center?.[k] ?? 0));
      let m = turn([0, 1, 2].map((k) => M[k] * n[0] + M[4 + k] * n[1] + M[8 + k] * n[2])); const l = Math.hypot(...m) || 1; m = m.map((v) => v / l);
      V.push([...w, ...m, ...q.look[0], q.look[1], q.look[2], q.kind, q.uv ? aoAt(t[0], t[1]) / 255 : 1]);
    }
    for (const i of q.idx) I.push(base + i);
  }
  return { V, I };
}
/** Je Bauteil vereinfachen, damit Fugen und Kanten bleiben */
function reduce(list, center, error, innerError, skip) {
  let V = [], I = [];
  for (const q of list) {
    if (skip?.test(q.name)) continue;
    const m = merge([q], center);
    // gleiche Ecken zusammenlegen, sonst findet der Vereinfacher keine Nachbarn
    const seen = new Map(), map = [], W = [];
    m.V.forEach((v, i) => { const k = v.slice(0, 6).map((x) => Math.round(x * 2000)).join(); if (!seen.has(k)) { seen.set(k, W.length); W.push(v); } map[i] = seen.get(k); });
    const pos = new Float32Array(W.flatMap((v) => v.slice(0, 3))), at = new Float32Array(W.flatMap((v) => v.slice(3, 6)));
    const e = q.inner ? innerError : /Wiper/.test(q.name) ? innerError : error;
    const [idx] = e ? MeshoptSimplifier.simplifyWithAttributes(new Uint32Array(m.I.map((i) => map[i])), pos, 3, at, 3, [0.05, 0.05, 0.05], null, 0, e, ["ErrorAbsolute"]) : [new Uint32Array(m.I.map((i) => map[i]))];
    const used = new Map();
    for (const i of idx) { if (!used.has(i)) { used.set(i, V.length); V.push(W[i]); } I.push(used.get(i)); }
  }
  const [remap, n] = MeshoptEncoder.reorderMesh(I = new Uint32Array(I), true, true), R = Array(n);
  V.forEach((v, i) => { if (remap[i] !== 0xffffffff) R[remap[i]] = v; });
  return { V: R, I };
}
const head = { wheels: Object.fromEntries(Object.entries(wheels).map(([k, v]) => [k, turn(v)])), meshes: {} }, buf = []; let off = 0;
const push = (a) => { const b = Buffer.from(a.buffer, a.byteOffset, a.byteLength), pad = (4 - (b.length % 4)) % 4, o = off; buf.push(b, Buffer.alloc(pad)); off += b.length + pad; return o; };
function store(name, { V, I }) {
  const n = V.length, scale = 3;
  const pos = new Int16Array(n * 4), nor = new Int8Array(n * 4), col = new Uint8Array(n * 4), mat = new Uint8Array(n * 4);
  V.forEach((v, i) => { for (let k = 0; k < 3; k++) { pos[i * 4 + k] = Math.round((v[k] / scale) * 32767); nor[i * 4 + k] = Math.round(v[3 + k] * 127); col[i * 4 + k] = srgb(v[6 + k]); } col[i * 4 + 3] = Math.round(v[12] * 255); mat[i * 4] = Math.round(v[9] * 255); mat[i * 4 + 1] = Math.round(v[10] * 255); mat[i * 4 + 2] = v[11] * 40; });
  head.meshes[name] = { n, i: I.length, scale, pos: push(pos), nor: push(nor), col: push(col), mat: push(mat), idx: push(n > 65535 ? new Uint32Array(I) : new Uint16Array(I)) };
  console.log(name, n, "Ecken", I.length / 3, "Dreiecke");
}
const wc = turn(wheels.WheelRearL), INNER = /^Interior|Wiper|Axles|Engine|BrakePad/;
store("body0", reduce(parts.body, null, 0.0005, 0.008));
store("body1", reduce(parts.body, null, 0.004, 0.025, /^InteriorDoor|Wiper|Engine|Axles/));
store("body2", reduce(parts.body, null, 0.022, 0.05, INNER));
store("glass0", reduce(parts.glass, null, 0.0008, 0)); store("glass1", reduce(parts.glass, null, 0.012, 0));
store("wheel0", reduce(parts.wheel, wc, 0.002, 0)); store("wheel1", reduce(parts.wheel, wc, 0.012, 0));
let j = Buffer.from(JSON.stringify(head)); j = Buffer.concat([j, Buffer.alloc((4 - (j.length % 4)) % 4, 32)]);
const len = Buffer.alloc(4); len.writeUInt32LE(j.length);
writeFileSync(`${out}/car.bin`, Buffer.concat([len, j, ...buf]));
