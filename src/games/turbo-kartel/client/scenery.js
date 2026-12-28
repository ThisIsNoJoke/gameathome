// Kulissen von Glutschlucht (Wüste), Perlengrund (unter Wasser) und Aschekrater (Lava)
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { pointAt } from "../track";
import { buildLand, painted, sunRays } from "./forest.js";
import { FINISH } from "./lite.js";

const smooth = THREE.MathUtils.smoothstep;
const TAU = Math.PI * 2;
const vertexColors = (extra = {}) => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, flatShading: true, ...extra });
const spotIn = ([minX, maxX, minZ, maxZ], rnd, margin) => [minX - margin + rnd() * (maxX - minX + margin * 2), minZ - margin + rnd() * (maxZ - minZ + margin * 2)];

/** Ecken verschieben, damit nichts nach Grundkörper aussieht */
function rough(g, amount, seed = 1) {
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), n = Math.sin(x * 2.3 + seed) * Math.cos(z * 2.7 + y * 1.9) + Math.sin(y * 3.1 + x * 1.3 + seed * 2) * 0.6;
    p.setXYZ(i, x * (1 + n * amount), y, z * (1 + n * amount));
  }
  return g;
}

// ---------- Glutschlucht ----------
const terrace = (h) => { const k = Math.floor(h / 9), f = h / 9 - k; return (k + smooth(f, 0.45, 0.95)) * 9; };
const CANYON = {
  drop: 0.5, blend: [5, 22],
  wild: (base, dist, x, z) => base + terrace(smooth(dist + Math.sin(x * 0.05) * 9 + Math.cos(z * 0.043) * 9, 24, 105) * 58) + Math.sin(x * 0.09) * Math.cos(z * 0.08) * 1.2,
};
function cactus() {
  const tube = (r, h, x, y, z) => painted(new THREE.CapsuleGeometry(r, h, 3, 9).translate(x, y, z), "#4f7a3d", (px, _y, pz) => 0.75 + 0.35 * Math.abs(Math.sin(Math.atan2(px - x, pz - z) * 4.5)));
  const arm = (s, y, h) => [painted(new THREE.CapsuleGeometry(0.27, 0.9, 3, 8).rotateZ(Math.PI / 2).translate(s * 0.75, y, 0), "#456c36"), tube(0.28, h, s * 1.3, y + h / 2, 0)];
  return mergeGeometries([tube(0.45, 4.6, 0, 2.5, 0), ...arm(1, 2.2, 1.7), ...arm(-1, 2.9, 1.2)]);
}

/** Felsnadel aus gestapelten, verwitterten Schichten */
function hoodoo(seed) {
  const parts = [];
  let y = 0;
  for (let i = 0; i < 6; i++) {
    const r = (i === 5 ? 1.5 : 1.35 - i * 0.13 + ((i * 7 + seed) % 3) * 0.16), h = 1.1 + ((i * 5 + seed) % 4) * 0.35;
    parts.push(painted(rough(new THREE.CylinderGeometry(r * 0.9, r, h, 9, 1).toNonIndexed(), 0.1, seed + i).translate(0, y + h / 2, 0), ["#a5482a", "#c9703f", "#8c3420"][i % 3]));
    y += h;
  }
  return mergeGeometries(parts);
}

function mesa() {
  const parts = [];
  let y = 0;
  for (const [r, h, c] of [[1.25, 0.28, "#b5623a"], [1.02, 0.16, "#8f3a22"], [0.96, 0.2, "#c27a4b"], [0.9, 0.13, "#9b4326"], [0.86, 0.22, "#c9824f"]]) {
    parts.push(painted(rough(new THREE.CylinderGeometry(r * 0.94, r, h, 20, 1).toNonIndexed(), 0.09, y * 9), c).translate(0, y + h / 2, 0));
    y += h;
  }
  return mergeGeometries(parts);
}

export function buildCanyon({ scene, track, rnd, clock, shade, shadows, scatter, nearest, bounds }) {
  const heightAt = buildLand({
    scene, track, bounds, clock, shade, bumpy: 1.3, shape: CANYON, color: `
        vec2 q = vW.xz; float fine = fbm(q * 1.1), wide = fbm(q * .05); float flatness = smoothstep(.72, .93, normalize(vUp).y);
        float b = fract(vW.y * .16 + wide * .5), t = fract(vW.y * .055 + wide * .3);
        vec3 rock = mix(vec3(.50, .16, .06), vec3(.72, .34, .15), smoothstep(.15, .5, b)); rock = mix(rock, vec3(.34, .09, .05), smoothstep(.7, .8, b)); rock = mix(rock, vec3(.80, .54, .33), smoothstep(.8, .9, t) * .7);
        rock *= .7 + .5 * fbm(vec2(q.x + q.y, vW.y * .7) * .8);
        vec3 sand = mix(vec3(.62, .30, .13), vec3(.80, .48, .24), wide * .7 + fine * .4); sand *= .92 + .08 * sin(q.x * 1.7 + q.y * .9 + fine * 5.);
        vec3 c = mix(rock, sand, flatness);`,
  });
  const rock = vertexColors();

  const mesas = [];
  for (let n = 0; n < 400 && mesas.length < 26; n++) {
    const [x, z] = spotIn(bounds, rnd, 225), near = nearest(track, x, z), r = 14 + rnd() * 26;
    if (near.dist < r * 1.4 + 40 || mesas.some((m) => Math.hypot(m.x - x, m.z - z) < (m.s[0] + r) * 1.2)) continue;
    mesas.push({ x, y: (heightAt(x, z)?.y ?? near.y + 40) - 8, z, r: rnd() * TAU, s: [r, 34 + rnd() * 44, r * (0.7 + rnd() * 0.5)] });
  }
  scatter(scene, mesa(), rock, mesas, shadows);

  // Felsbögen, durch die man hindurchfährt
  const arch = rough(new THREE.TorusGeometry(track.edge + 7, 4.2, 9, 26, Math.PI).toNonIndexed(), 0.06, 3).scale(1, 0.95, 1.5);
  painted(arch, "#ffffff");
  const archColors = [], c = new THREE.Color(), pos = arch.attributes.position;
  for (let i = 0; i < pos.count; i += 3) { c.set(["#a5482a", "#c9703f", "#8c3420", "#d18a55"][Math.floor((pos.getY(i) + 40) / 2.2) % 4]); for (let k = 0; k < 3; k++) archColors.push(c.r, c.g, c.b); }
  arch.setAttribute("color", new THREE.Float32BufferAttribute(archColors, 3));
  arch.computeVertexNormals();
  scatter(scene, arch, rock, [0.13, 0.5, 0.78].map((f) => { const p = pointAt(track, f * track.length); return { x: p.x, y: p.y - 3, z: p.z, r: p.h }; }), shadows);

  const cacti = [], spires = [[], []], stones = [], scrub = [];
  for (let s = 6; s < track.length; s += 2.2) {
    const side = rnd() < 0.5 ? -1 : 1, p = pointAt(track, s, side * (track.edge + 3.5 + rnd() * rnd() * 34)), h = heightAt(p.x, p.z);
    if (!h || h.dist < track.edge + 3) continue;
    const e = { x: p.x, y: h.y - 0.2, z: p.z, r: rnd() * TAU }, k = rnd();
    if (Math.abs((heightAt(p.x + 3, p.z + 3)?.y ?? h.y) - h.y) > 2.4) continue; // Steilwand
    if (k < 0.2) cacti.push({ ...e, s: 0.8 + rnd() * 0.8 });
    else if (k < 0.29 && h.dist > track.edge + 9) spires[stones.length % 2].push({ ...e, y: e.y - 0.6, s: 1.1 + rnd() * 1.5 });
    else if (k < 0.5) stones.push({ ...e, s: 0.5 + rnd() * 1.6, c: rnd() < 0.5 ? "#a9593a" : "#c47d52" });
    else scrub.push({ ...e, s: 0.6 + rnd() * 0.9, c: ["#9a8a4a", "#7f7f45", "#b59a58"][Math.floor(rnd() * 3)] });
  }
  scatter(scene, cactus(), vertexColors({ flatShading: false }), cacti, shadows);
  spires.forEach((list, i) => scatter(scene, hoodoo(i * 2 + 1), rock, list, shadows));
  scatter(scene, new THREE.DodecahedronGeometry(1, 0).scale(1.1, 0.75, 0.9), new THREE.MeshStandardMaterial({ roughness: 0.95, flatShading: true }), stones, shadows, 300);
  const twigs = mergeGeometries(Array.from({ length: 9 }, (_, i) => new THREE.ConeGeometry(0.07, 1.3, 3).translate(0, 0.6, 0).rotateZ(0.35 + (i % 3) * 0.3).rotateY(i * 0.7)));
  scatter(scene, twigs, new THREE.MeshStandardMaterial({ roughness: 1 }), scrub, false, 200);
}

// ---------- Perlengrund ----------
const REEF = { drop: 7, blend: [8, 34], wild: (base, dist, x, z) => base - 9 + Math.sin(x * 0.03) * Math.cos(z * 0.026) * 5 + smooth(dist, 45, 200) * 30 };

function branchCoral(seed) {
  const parts = [], grow = (x, y, z, dx, dz, len, r, depth) => {
    const dir = new THREE.Vector3(dx, 1, dz).normalize(), end = new THREE.Vector3(x, y, z).addScaledVector(dir, len);
    const g = new THREE.CylinderGeometry(r * 0.7, r, len, 6).translate(0, len / 2, 0).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir)).translate(x, y, z);
    parts.push(painted(g, "#ffffff", (_x, py) => 0.55 + py * 0.13));
    if (depth) for (let i = 0; i < 3; i++) { const a = i * 2.1 + seed + depth; grow(end.x, end.y, end.z, dx + Math.sin(a) * 0.75, dz + Math.cos(a) * 0.75, len * 0.72, r * 0.68, depth - 1); }
  };
  grow(0, 0, 0, 0.1, 0, 1.3, 0.3, 2);
  return mergeGeometries(parts);
}
const tubeSponge = () => mergeGeometries([[0, 0, 2.6, 0.5], [0.8, 0.3, 1.8, 0.4], [-0.6, 0.6, 2.1, 0.42], [0.1, -0.8, 1.4, 0.36]].map(([x, z, h, r]) =>
  painted(new THREE.CylinderGeometry(r * 1.25, r * 0.75, h, 9, 1, true).translate(x, h / 2, z), "#ffffff", (_x, y) => 0.45 + (y / h) * 0.7)));
const brainCoral = (detail = 4) => { const g = new THREE.IcosahedronGeometry(1, detail).scale(1, 0.7, 1); return painted(g, "#ffffff", (x, y, z) => 0.62 + 0.4 * Math.abs(Math.sin(x * 9 + Math.sin(z * 8) * 1.6 + y * 5))); };

/** Halbe Muschelschale mit Rippen, Öffnung nach +z */
function shell(lift) {
  const g = new THREE.SphereGeometry(1, 40, 8, 0, Math.PI, 0, Math.PI / 2), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), rim = Math.hypot(x, z), w = 1 + Math.cos(Math.atan2(x, z) * 11) * 0.07 * rim;
    p.setXYZ(i, x * w * 1.15, y * 0.42, z * w);
  }
  g.computeVertexNormals();
  return lift > 0 ? g.rotateX(-lift) : g.scale(1, -1, 1);
}

export function buildReef(kit) {
  const { scene, track, rnd, clock, shade, shadows, scatter, bounds, updates } = kit;
  const heightAt = buildLand({
    scene, track, bounds, clock, shade, shape: REEF, color: `
        vec2 q = vW.xz; float fine = fbm(q * .8), wide = fbm(q * .045);
        vec3 c = mix(vec3(.30, .30, .22), vec3(.50, .46, .32), wide); c *= .86 + .14 * sin(q.x * 1.9 + q.y * 1.1 + fine * 6.);
        c = mix(c, vec3(.07, .20, .17), smoothstep(.55, .75, fbm(q * .09 + 9.)) * .75);
        vec2 w = q * .22; float k = abs(sin(w.x * 1.3 + noise(w + time * .35) * 4.) + sin(w.y * 1.5 + noise(w * 1.3 - time * .3) * 4.));
        c += vec3(.22, .50, .44) * pow(1. - clamp(k * .9, 0., 1.), 4.) * .8;`,
  });
  const palette = ["#ff7a6b", "#ff9ec7", "#ffc24d", "#b48cff", "#5fe0c0", "#ff5f8f"], pick = () => palette[Math.floor(rnd() * palette.length)];
  const kinds = [[], [], [], []], kelp = [], stones = [];
  for (let n = 0; n < 9000 && kinds.flat().length < 900; n++) {
    const [x, z] = spotIn(bounds, rnd, 60), h = heightAt(x, z);
    if (!h || h.dist < 3 || (h.dist > 55 && rnd() < 0.8)) continue;
    // Riffe bilden Haufen, dazwischen bleibt Sand frei
    if (Math.sin(x * 0.055) + Math.cos(z * 0.049) + rnd() * 1.3 < 0.7) continue;
    // Unter der Strecke niedrig bleiben, daneben darf es hoch hinaus
    const s = (0.8 + rnd() * 1.3) * (h.dist > track.edge + 4 ? 1.7 : 0.8), e = { x, y: h.y - 0.2, z, r: rnd() * TAU, c: pick() }, k = Math.floor(rnd() * 5);
    if (k < 4) kinds[k].push({ ...e, s }); else stones.push({ ...e, s: s * 1.3, c: "#4d7476" });
  }
  const coral = vertexColors({ roughness: 0.65, side: THREE.DoubleSide, flatShading: false });
  [branchCoral(0.3), branchCoral(1.7), tubeSponge(), brainCoral()].forEach((g, i) => scatter(scene, g, coral, kinds[i], shadows, Infinity, i === 3 ? brainCoral(1) : null));
  scatter(scene, new THREE.DodecahedronGeometry(1.3, 1), new THREE.MeshStandardMaterial({ roughness: 1, flatShading: true }), stones, shadows);

  // Seetang wiegt sich im Grafikchip
  for (let s = 0; s < track.length; s += 1.5) {
    const side = rnd() < 0.5 ? -1 : 1, p = pointAt(track, s, side * (track.edge + 5 + rnd() * 26)), h = heightAt(p.x, p.z);
    if (!h || h.dist < track.edge + 4 || Math.sin(s * 0.045) < -0.1) continue;
    kelp.push({ x: p.x, y: h.y - 0.3, z: p.z, r: rnd() * TAU, s: [1 + rnd() * 0.8, 9 + rnd() * 15, 1], c: rnd() < 0.5 ? "#3f8f4a" : "#6d9a3a" });
  }
  const blade = mergeGeometries([0, 1.1, 2.2].map((a) => new THREE.PlaneGeometry(0.75, 1, 1, 10).translate(0, 0.5, 0.25).rotateY(a)));
  const bp = blade.attributes.position;
  for (let i = 0; i < bp.count; i++) { const y = bp.getY(i), w = Math.sin(Math.min(1, y * 1.15 + 0.1) * Math.PI) * 0.8 + 0.2; bp.setX(i, bp.getX(i) * w); bp.setZ(i, bp.getZ(i) * w); }
  const leaf = new THREE.MeshStandardMaterial({ roughness: 0.7, side: THREE.DoubleSide });
  leaf.onBeforeCompile = (sh) => {
    sh.uniforms.time = clock;
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nuniform float time;").replace("#include <begin_vertex>", `#include <begin_vertex>
      float ph = instanceMatrix[3].x * .3 + instanceMatrix[3].z * .2; transformed.x += sin(time * 1.1 + ph + position.y * 3.5) * position.y * 1.1; transformed.z += cos(time * .8 + ph + position.y * 2.5) * position.y * .8;`);
  };
  scatter(scene, blade, leaf, kelp, false);

  // Riesenmuscheln mit Perle
  const under = shell(0), over = shell(0.75), shellMat = new THREE.MeshPhysicalMaterial({ color: "#f7c9d6", roughness: 0.35, clearcoat: 0.6, side: THREE.DoubleSide });
  const shells = [0.03, 0.19, 0.4, 0.58, 0.7, 0.88].map((f, i) => { const side = i % 2 ? -1 : 1, p = pointAt(track, f * track.length, side * (track.edge + 8)); return { x: p.x, y: p.y - 1.4, z: p.z, r: p.h + (side * Math.PI) / 2, s: 4.6 }; });
  scatter(scene, under, shellMat, shells, shadows);
  scatter(scene, over, shellMat, shells, shadows);
  scatter(scene, new THREE.SphereGeometry(0.3, 20, 14), new THREE.MeshBasicMaterial({ color: new THREE.Color("#fff3df").multiplyScalar(1.5) }), shells.map((s) => ({ ...s, x: s.x + Math.sin(s.r) * 2.2, y: s.y + 0.9, z: s.z + Math.cos(s.r) * 2.2 })), false);
  scatter(scene, rough(new THREE.CylinderGeometry(1, 1.5, 12, 9, 4), 0.12), new THREE.MeshStandardMaterial({ color: "#4d7476", roughness: 1, flatShading: true }), shells.map((s) => ({ ...s, x: s.x + Math.sin(s.r) * 1.5, z: s.z + Math.cos(s.r) * 1.5, y: s.y - 7.7, s: [3, 1, 3] })), shadows);

  // Fischschwärme und Quallen
  const body = new THREE.SphereGeometry(0.5, 10, 7).scale(0.34, 0.62, 1.25), tail = new THREE.ConeGeometry(0.42, 0.7, 4).scale(0.3, 1, 1).rotateX(Math.PI / 2).translate(0, 0, -0.85);
  const fishGeo = mergeGeometries([body, tail]), schools = 9, each = 16;
  const fish = new THREE.InstancedMesh(fishGeo, new THREE.MeshStandardMaterial({ roughness: 0.35, metalness: 0.25 }), schools * each);
  const swim = Array.from({ length: schools }, (_, i) => { const p = pointAt(track, ((i + 0.5) / schools) * track.length, (i % 2 ? 1 : -1) * 16); return { p, r: 15 + rnd() * 12, v: (0.22 + rnd() * 0.12) * (i % 2 ? 1 : -1), y: 7 + rnd() * 6, c: ["#ffb12e", "#ff6b5b", "#f4f7ff", "#ffe14d"][i % 4] }; });
  const offsets = Array.from({ length: each }, () => [rnd() * 0.42, (rnd() - 0.5) * 3.5, (rnd() - 0.5) * 6, rnd() * 6]);
  swim.forEach((q, i) => offsets.forEach((_, k) => fish.setColorAt(i * each + k, new THREE.Color(q.c))));
  fish.frustumCulled = false;
  const jellyMat = new THREE.MeshBasicMaterial({ color: new THREE.Color("#ff9ee6").multiplyScalar(0.8), transparent: true, opacity: 0.5, depthWrite: false, side: THREE.DoubleSide });
  const jellyGeo = mergeGeometries([new THREE.SphereGeometry(1, 14, 7, 0, TAU, 0, Math.PI / 2), ...Array.from({ length: 6 }, (_, i) => new THREE.CylinderGeometry(0.05, 0.02, 2.6, 4, 1).translate(Math.sin(i * 1.05) * 0.55, -1.2, Math.cos(i * 1.05) * 0.55))].map((g) => g.toNonIndexed()));
  const jellies = Array.from({ length: 34 }, (_, i) => { const p = pointAt(track, (i / 34) * track.length + rnd() * 20, (rnd() < 0.5 ? -1 : 1) * (track.edge + 5 + rnd() * 20)); return { x: p.x, y: p.y + 4 + rnd() * 11, z: p.z, s: 0.9 + rnd() * 1.3, o: rnd() * TAU }; });
  const jelly = new THREE.InstancedMesh(jellyGeo, jellyMat, jellies.length);
  jelly.frustumCulled = false;
  scene.add(fish, jelly);
  const o = new THREE.Object3D();
  updates.push((time) => {
    swim.forEach((q, i) => offsets.forEach(([lag, dy, dr, w], k) => {
      const a = (time * Math.abs(q.v) - lag) * Math.sign(q.v) + i, r = q.r + dr;
      o.position.set(q.p.x + Math.cos(a) * r, q.p.y + q.y + dy + Math.sin(time * 1.3 + w) * 0.4, q.p.z + Math.sin(a) * r);
      o.rotation.set(0, Math.atan2(-Math.sin(a) * q.v, Math.cos(a) * q.v) + Math.sin(time * 9 + w) * 0.16, 0);
      o.scale.setScalar(1.15); o.updateMatrix(); fish.setMatrixAt(i * each + k, o.matrix);
    }));
    jellies.forEach((j, i) => {
      const beat = Math.sin(time * 1.6 + j.o);
      o.position.set(j.x, j.y + Math.sin(time * 0.4 + j.o) * 1.6, j.z); o.rotation.set(0, j.o, 0);
      o.scale.set(j.s * (1 + beat * 0.13), j.s * (1 - beat * 0.16), j.s * (1 + beat * 0.13)); o.updateMatrix(); jelly.setMatrixAt(i, o.matrix);
    });
    fish.instanceMatrix.needsUpdate = jelly.instanceMatrix.needsUpdate = true;
  });
  sunRays(kit);
}

// ---------- Aschekrater ----------
export function buildCrater({ scene, track, rnd, clock, shadows, scatter, nearest, bounds, updates, theme }) {
  const floor = theme.seaY, columns = [], caps = [];
  // Basalt wächst in Gruppen sechseckiger Säulen aus der Lava
  const cluster = (x, z, top, count, spread) => {
    for (let i = 0; i < count; i++) {
      const a = i * 2.4, q = Math.sqrt(i / count) * spread, px = x + Math.cos(a) * q, pz = z + Math.sin(a) * q, near = nearest(track, px, pz), r = 1.5 + rnd() * 1.1;
      let y = top - q * 0.9 - rnd() * 5;
      if (near.dist < track.edge + r + 2.5) y = Math.min(y, near.y - 4 - rnd() * 3); // Fahrbahn frei halten
      if (y < floor + 1) continue;
      const shade = 0.75 + rnd() * 0.5;
      columns.push({ x: px, y: floor - 1, z: pz, r: 0.3, s: [r, y - floor + 1, r], c: new THREE.Color("#5a5054").multiplyScalar(shade) });
      if (rnd() < 0.06) caps.push({ x: px, y: y + 0.03, z: pz, r: 0.3, s: [r * 0.8, 0.12, r * 0.8] });
    }
  };
  for (let s = 0; s < track.length; s += 26) { // Stützen unter der Strecke
    const p = pointAt(track, s);
    if (!track.gaps.some(([a, b]) => s > a - 8 && s < b + 8)) cluster(p.x, p.z, p.y - 3, 13, 6);
  }
  for (let s = 12; s < track.length; s += 21) {
    const side = rnd() < 0.5 ? -1 : 1, d = track.edge + 13 + rnd() * 20, p = pointAt(track, s, side * d);
    if (nearest(track, p.x, p.z).dist > track.edge + 9) cluster(p.x, p.z, p.y + 5 + rnd() * 17, 30, 10);
  }
  for (let n = 0; n < 200 && columns.length < 2300; n++) {
    const [x, z] = spotIn(bounds, rnd, 150), near = nearest(track, x, z);
    if (near.dist > 50) cluster(x, z, 4 + rnd() * 46, 34, 12);
  }
  const hex = painted(new THREE.CylinderGeometry(1, 1.04, 1, 6).translate(0, 0.5, 0), "#ffffff", (_x, y) => 0.45 + 0.65 * y);
  scatter(scene, hex, vertexColors({ roughness: 0.75, metalness: 0.15 }), columns, shadows);
  scatter(scene, new THREE.CylinderGeometry(1, 1, 1, 6), new THREE.MeshBasicMaterial({ color: new THREE.Color("#ff6a1c").multiplyScalar(1.7) }), caps, false);

  // Vulkan mit Lavaströmen
  const vx = 10, vz = bounds[3] + 250, H = 210;
  const cone = new THREE.CylinderGeometry(34, 235, H, 72, 26, true), p = cone.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = Math.atan2(x, z), t = y / H + 0.5, k = (1 - 0.32 * Math.sin(t * Math.PI)) * (1 + Math.sin(a * 13 + t * 3) * 0.035 + Math.sin(a * 5 + 1) * 0.06);
    p.setXYZ(i, x * k, y + Math.sin(a * 7) * 5 * t, z * k);
  }
  cone.computeVertexNormals();
  const lava = new THREE.ShaderMaterial({
    fog: false, side: THREE.DoubleSide, uniforms: { time: clock, fogC: { value: new THREE.Color(theme.fog) } },
    vertexShader: `varying vec2 v; varying vec3 n; void main(){ v = uv; n = normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
    fragmentShader: `varying vec2 v; varying vec3 n; uniform float time; uniform vec3 fogC;
      float h(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
      float ns(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
      void main(){ float x = v.x * 26. + (ns(v * vec2(18., 9.)) - .5) * 2.4 * (1.2 - v.y); float lane = step(.6, h(vec2(floor(x), 4.)));
        float w = (.10 + .16 * v.y) * lane; float s = smoothstep(w, w * .25, abs(fract(x) - .5)) * smoothstep(h(vec2(floor(x), 9.)) * .55, h(vec2(floor(x), 9.)) * .55 + .12, v.y);
        float flow = .65 + .5 * ns(vec2(x * 3., v.y * 26. + time * 1.1));
        vec3 c = mix(vec3(.09, .05, .055), vec3(.19, .10, .09), ns(v * vec2(70., 30.))) * (.6 + .5 * max(dot(normalize(n), normalize(vec3(-.5, .5, -.7))), 0.));
        c = mix(fogC * .75, c, .35 + .55 * v.y); c += vec3(1.25, .26, .03) * s * flow + vec3(1.1, .22, .03) * smoothstep(.93, 1., v.y) * .9; gl_FragColor = vec4(c, 1.);${FINISH} }`,
  });
  const volcano = new THREE.Mesh(cone, lava);
  volcano.position.set(vx, floor + H / 2 - 12, vz);
  scene.add(volcano);

  // Ausbruch: Glutbrocken im Wurf, darüber eine Rauchsäule
  const n = 70, bombs = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(2.2, 0), new THREE.MeshBasicMaterial({ color: new THREE.Color("#ff7a20").multiplyScalar(2.2) }), n);
  const throwing = Array.from({ length: n }, () => ({ a: rnd() * TAU, v: 5 + rnd() * 17, up: 46 + rnd() * 34, o: rnd() * 9, s: 0.5 + rnd() }));
  const m = 26, smoke = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 2), new THREE.MeshStandardMaterial({ color: "#4a3436", roughness: 1, flatShading: true, emissive: "#7a2208", emissiveIntensity: 0.35, fog: false }), m);
  bombs.frustumCulled = smoke.frustumCulled = false;
  scene.add(bombs, smoke);
  const o = new THREE.Object3D(), crown = floor + H - 16;
  updates.push((time) => {
    throwing.forEach((b, i) => {
      const t = ((time + b.o) % 9) / 1.1;
      o.position.set(vx + Math.cos(b.a) * b.v * t, crown + b.up * t - 9 * t * t, vz + Math.sin(b.a) * b.v * t);
      o.rotation.set(t, t * 2, 0); o.scale.setScalar(t < 8.2 && o.position.y > floor ? b.s : 0.001); o.updateMatrix(); bombs.setMatrixAt(i, o.matrix);
    });
    for (let i = 0; i < m; i++) {
      const t = (i / m + time * 0.012) % 1, r = 20 + t * 62;
      o.position.set(vx + t * t * 150 + Math.sin(i * 2.4) * r * 0.45, crown + 8 + t * 190, vz + Math.cos(i * 2.4) * r * 0.45);
      o.rotation.set(i, i * 2 + time * 0.05, 0); o.scale.setScalar(r * Math.min(1, t * 8) * (1 - smooth(t, 0.82, 1))); o.updateMatrix(); smoke.setMatrixAt(i, o.matrix);
    }
    bombs.instanceMatrix.needsUpdate = smoke.instanceMatrix.needsUpdate = true;
  });
}
