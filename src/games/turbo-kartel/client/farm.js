// Kulisse der Strecke "Muhwiesen": Felder, Höfe, Kühe, Schafe, Schweine, arbeitende Traktoren
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { pointAt } from "../track";
import { buildLand, grassTuft, leafTree, painted } from "./forest.js";

const TAU = Math.PI * 2, smooth = THREE.MathUtils.smoothstep;
const FARM = {
  drop: 0.45, blend: [8, 34],
  wild: (base, dist, x, z) => base + (Math.sin(x * 0.016 + 0.6) * Math.cos(z * 0.014) * 5 + Math.sin(x * 0.034 - z * 0.027) * 1.6) * smooth(dist, 20, 90) + smooth(dist, 110, 240) * 24,
};

// Ackerflächen: dieselbe Einteilung im Shader (Farbe) und hier (was darauf steht)
const PLOT = [58, 74], COS = Math.cos(0.32), SIN = Math.sin(0.32);
const MEADOW = 0, STUBBLE = 1, CORN = 2, SUNFLOWER = 4; // 3 = Wiese, 5 = gepflügt
function plot(x, z) {
  const u = Math.floor((x * COS + z * SIN) / PLOT[0]), v = Math.floor((z * COS - x * SIN) / PLOT[1]);
  const kind = (((u * 2 + v * 3) % 6) + 6) % 6;
  return kind === 3 ? MEADOW : kind;
}

/** Zweifarbig je Fläche, für Fellflecken */
function patched(g, a, b, isB) {
  if (g.index) g = g.toNonIndexed();
  g.deleteAttribute("uv");
  const p = g.attributes.position, out = [], ca = new THREE.Color(a), cb = new THREE.Color(b);
  for (let i = 0; i < p.count; i += 3) {
    const [x, y, z] = [p.getX, p.getY, p.getZ].map((f) => (f.call(p, i) + f.call(p, i + 1) + f.call(p, i + 2)) / 3);
    const c = isB(x, y, z) ? cb : ca;
    for (let n = 0; n < 3; n++) out.push(c.r, c.g, c.b);
  }
  g.setAttribute("color", new THREE.Float32BufferAttribute(out, 3));
  return g;
}
const box = (w, h, d, x, y, z, c) => painted(new THREE.BoxGeometry(w, h, d).translate(x, y, z), c);
const ball = (r, detail, sx, sy, sz, x, y, z) => new THREE.IcosahedronGeometry(r, detail).scale(sx, sy, sz).translate(x, y, z);
const done = (parts) => { const g = mergeGeometries(parts); g.computeVertexNormals(); return g; };

/** Kuh, Blick nach +z. grazing = Kopf im Gras */
function cow(fur, spots, grazing, far = false) {
  const spot = (x, y, z) => Math.sin(x * 2.6 + 1.1) * Math.cos(z * 2.3 + (x > 0 ? 0.6 : 2.4)) + Math.sin(y * 3 + z * 1.7) * 0.45 > 0.02;
  const hy = grazing ? 0.62 : 2.0, hz = grazing ? 1.95 : 1.8;
  const parts = [
    patched(ball(1, far ? 1 : 2, 0.66, 0.66, 1.3, 0, 1.45, 0), fur, spots, spot),
    patched(new THREE.CylinderGeometry(0.27, 0.42, 1.0, far ? 5 : 8).rotateX(grazing ? 2.25 : 0.85).translate(0, grazing ? 1.1 : 1.78, 1.32), fur, spots, () => true),
    painted(ball(0.36, far ? 0 : 1, 0.85, 0.9, 1.25, 0, hy, hz), spots),
    painted(ball(0.25, far ? 0 : 1, 1, 0.8, 0.9, 0, hy - 0.12, hz + 0.4), "#e8a99a"),
  ];
  for (const s of [-1, 1]) for (const z of [-0.8, 0.8]) parts.push(box(0.24, 1.3, 0.26, s * 0.36, 0.67, z, fur), box(0.26, 0.16, 0.28, s * 0.36, 0.08, z, "#2b2522"));
  if (!far) {
    parts.push(painted(ball(0.3, 1, 1, 0.8, 1.1, 0, 0.85, -0.55), "#eeb0a4"), box(0.07, 1.0, 0.07, 0, 1.15, -1.24, fur), box(0.15, 0.28, 0.15, 0, 0.6, -1.24, spots));
    for (const s of [-1, 1]) {
      parts.push(painted(ball(0.17, 0, 1.5, 0.55, 0.8, s * 0.44, hy + 0.14, hz - 0.12), spots));
      parts.push(painted(new THREE.ConeGeometry(0.07, 0.34, 5).rotateZ(-s * 0.5).translate(s * 0.22, hy + 0.42, hz - 0.1), "#efe6cf"));
      parts.push(box(0.08, 0.11, 0.08, s * 0.24, hy + 0.12, hz + 0.3, "#ffffff"), box(0.06, 0.07, 0.05, s * 0.255, hy + 0.12, hz + 0.35, "#0b0908"));
    }
    parts.push(painted(new THREE.CylinderGeometry(0.09, 0.15, 0.22, 6).translate(0, grazing ? 0.72 : 1.55, grazing ? 1.62 : 1.56), "#e0a92e")); // Glocke
  }
  return done(parts);
}

function sheep(far = false) {
  const parts = [painted(ball(0.62, far ? 0 : 1, 1, 0.9, 1.3, 0, 0.95, 0), "#f1ebdd"), painted(ball(0.27, far ? 0 : 1, 0.8, 1, 1.2, 0, 1.2, 0.9), "#2c2626")];
  if (!far) {
    for (let i = 0; i < 9; i++) { const a = i * 2.4; parts.push(painted(ball(0.3, 0, 1, 1, 1, Math.sin(a) * 0.42, 1.1 + Math.cos(i * 1.7) * 0.28, -0.6 + i * 0.15), i % 2 ? "#fffaf0" : "#e4dccb")); }
    parts.push(painted(ball(0.24, 0, 1, 0.7, 1, 0, 1.46, 0.78), "#fffaf0"));
    for (const s of [-1, 1]) parts.push(painted(ball(0.12, 0, 1.7, 0.5, 0.8, s * 0.32, 1.26, 0.8), "#2c2626"));
  }
  for (const s of [-1, 1]) for (const z of [-0.45, 0.45]) parts.push(box(0.13, 0.75, 0.13, s * 0.3, 0.375, z, "#2c2626"));
  return done(parts);
}

function pig() {
  const parts = [painted(ball(0.6, 1, 0.85, 0.8, 1.35, 0, 0.78, 0), "#eea1a0"), painted(ball(0.38, 1, 1, 0.95, 1, 0, 0.92, 0.85), "#f1aaa8"),
    painted(new THREE.CylinderGeometry(0.17, 0.19, 0.2, 8).rotateX(Math.PI / 2).translate(0, 0.86, 1.25), "#d97c80"), painted(new THREE.TorusGeometry(0.1, 0.03, 4, 8).translate(0, 0.95, -0.84), "#e58f90")];
  for (const s of [-1, 1]) {
    parts.push(painted(new THREE.ConeGeometry(0.14, 0.26, 4).rotateX(0.5).translate(s * 0.22, 1.3, 0.85), "#e08a8c"), box(0.06, 0.08, 0.05, s * 0.17, 1.03, 1.19, "#1a1010"));
    for (const z of [-0.45, 0.45]) parts.push(box(0.17, 0.66, 0.17, s * 0.26, 0.33, z, "#d98888"));
  }
  return done(parts);
}

/** Rote Scheune, Tor nach +z, mit Silo daneben */
function barn() {
  const red = "#a8321f", white = "#f2ece0", roof = "#59463f", parts = [box(9, 5, 12, 0, 2.5, 0, red)];
  const gable = new THREE.Shape([[-4.5, 0], [4.5, 0], [3.3, 2.4], [0, 4.1], [-3.3, 2.4]].map(([x, y]) => new THREE.Vector2(x, y)));
  parts.push(painted(new THREE.ExtrudeGeometry(gable, { depth: 12, bevelEnabled: false }).translate(0, 5, -6), red));
  for (const s of [-1, 1]) {
    parts.push(painted(new THREE.BoxGeometry(2.95, 0.25, 13).rotateZ(-s * 1.1).translate(s * 4.05, 6.2, 0), roof));
    parts.push(painted(new THREE.BoxGeometry(4.0, 0.25, 13).rotateZ(-s * 0.475).translate(s * 1.72, 8.35, 0), roof));
    parts.push(box(0.3, 3.9, 0.12, s * 2.0, 1.95, 6.08, white), box(0.3, 5, 0.12, s * 4.4, 2.5, 6.06, white));
    parts.push(painted(new THREE.BoxGeometry(0.26, 5.3, 0.1).rotateZ(s * 0.8).translate(0, 1.95, 6.07), white));
  }
  parts.push(box(4.3, 0.3, 0.12, 0, 3.9, 6.08, white), box(1.7, 1.7, 0.14, 0, 6.4, 6.06, white), box(1.3, 1.3, 0.16, 0, 6.4, 6.08, "#3a2016"));
  parts.push(painted(new THREE.CylinderGeometry(2, 2, 11, 14).translate(7.6, 5.5, -2), "#c4c9cc", (_x, y) => (Math.floor(y / 1.1) % 2 ? 1 : 0.86)), painted(new THREE.SphereGeometry(2.05, 14, 6, 0, TAU, 0, Math.PI / 2).translate(7.6, 11, -2), "#8f989e"));
  return done(parts);
}

/** Traktor mit Heuwagen für die Felder, aus einem Stück */
function fieldTractor() {
  const parts = [box(0.9, 0.75, 2, 0, 1.25, 1.1, "#3f8f3a"), box(1.2, 0.5, 1.5, 0, 1.0, -0.6, "#3f8f3a"), box(1.35, 0.12, 1.4, 0, 2.75, -0.5, "#f2ece0"), box(1.15, 1.1, 1.2, 0, 2.1, -0.5, "#9fc6cf"), box(0.12, 0.9, 0.12, 0.3, 2.0, 1.3, "#333333")];
  const wheel = (r, w, x, z) => parts.push(painted(new THREE.CylinderGeometry(r, r, w, 12).rotateZ(Math.PI / 2).translate(x, r, z), "#1d1b1a"), painted(new THREE.CylinderGeometry(r * 0.5, r * 0.5, w + 0.06, 8).rotateZ(Math.PI / 2).translate(x, r, z), "#f2c230"));
  for (const s of [-1, 1]) { wheel(0.95, 0.45, s * 0.95, -0.8); wheel(0.55, 0.3, s * 0.75, 1.5); for (const z of [-3.6, -6]) wheel(0.5, 0.25, s * 1.1, z); }
  parts.push(box(2.3, 0.2, 4.6, 0, 1.05, -4.8, "#7a5534"), box(0.12, 0.12, 1.4, 0, 0.85, -2, "#333333"), painted(ball(1, 1, 1.25, 0.95, 2.3, 0, 1.9, -4.8), "#d9b34a"));
  return done(parts);
}

function sunflower() {
  const parts = [painted(new THREE.CylinderGeometry(0.05, 0.07, 2.1, 4, 1, true).translate(0, 1.05, 0), "#4d7a2c"), painted(new THREE.CircleGeometry(0.2, 6).translate(0, 2.2, 0.13), "#4a2a12"), painted(new THREE.CircleGeometry(0.52, 9).translate(0, 2.2, 0.08), "#f5b81a")];
  for (const s of [-1, 1]) parts.push(painted(new THREE.CircleGeometry(0.34, 4).scale(1.4, 0.6, 1).rotateX(-1).translate(s * 0.4, 0.9 + s * 0.2, 0), "#5b8f34"));
  return done(parts);
}
const corn = () => done([0, 1.05, 2.1].map((a) => painted(new THREE.PlaneGeometry(1.0, 2.4, 1, 1).translate(0, 1.2, 0).rotateY(a), "#ffffff", (_x, y) => 0.4 + y * 0.32)).concat(painted(new THREE.ConeGeometry(0.12, 0.7, 4).translate(0, 2.4, 0), "#e8cf7a")));

/** Kopf nickt, Körper wiegt leicht: rechnet der Grafikchip, nicht das Skript */
function alive(clock, from) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, flatShading: true });
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, { time: clock, headFrom: { value: from } });
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nuniform float time, headFrom;").replace("#include <begin_vertex>", `#include <begin_vertex>
      float ph = instanceMatrix[3].x * 1.7 + instanceMatrix[3].z, nod = smoothstep(headFrom, headFrom + .5, position.z);
      transformed.y += nod * (sin(time * 1.3 + ph) * .1 + max(0., sin(time * .37 + ph)) * .16); transformed.x += nod * sin(time * .6 + ph * 1.3) * .14;
      if (position.z < -1.1) transformed.x += sin(time * 3. + ph) * .22 * (1. - smoothstep(.6, 1.35, position.y));`);
  };
  return m;
}

export function buildFarm({ scene, track, rnd, clock, shade, shadows, scatter, bounds, updates }) {
  const heightAt = buildLand({ scene, track, bounds, clock, shade, shape: FARM, color: `
        vec2 q = vW.xz, r = vec2(q.x * ${COS.toFixed(6)} + q.y * ${SIN.toFixed(6)}, q.y * ${COS.toFixed(6)} - q.x * ${SIN.toFixed(6)}) / vec2(${PLOT[0]}., ${PLOT[1]}.);
        vec2 id = floor(r), f = fract(r); float kind = mod(id.x * 2. + id.y * 3., 6.), fine = clod.g, wide = fbm(q * .07);
        vec3 meadow = mix(vec3(.10, .23, .03), vec3(.23, .37, .06), fine * .6 + wide * .4), c = meadow;
        float row = f.x * ${PLOT[0]}., soft = 1. - smoothstep(.15, .5, fwidth(row) / 1.6), furrow = .5 + .5 * sin(row * 3.927) * soft;
        if (kind == 1.) c = mix(vec3(.50, .33, .09), vec3(.72, .53, .19), furrow * .6 + fine * .4);
        else if (kind == 2.) c = mix(vec3(.09, .10, .03), vec3(.16, .27, .04), furrow * .6 + fine * .4);
        else if (kind == 4.) c = mix(vec3(.13, .15, .03), vec3(.42, .34, .04), furrow * .5 + fine * .4);
        else if (kind == 5.) c = mix(vec3(.15, .075, .035), vec3(.30, .165, .085), furrow * .7 + fine * .3);
        vec2 e = min(f, 1. - f) * vec2(${PLOT[0]}., ${PLOT[1]}.); c = mix(meadow * .8, c, smoothstep(1., 2.4, min(e.x, e.y) + fine));` });
  const plain = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, flatShading: true });
  const E = track.edge, away = (list, x, z, d) => list.every((o) => Math.hypot(o.x - x, o.z - z) > d);
  const beside = (s, from, span) => { const p = pointAt(track, s, (rnd() < 0.5 ? -1 : 1) * (E + from + rnd() * span)), h = heightAt(p.x, p.z); return h && h.dist > E + from - 1 ? { x: p.x, y: h.y, z: p.z, dist: h.dist, h: p.h } : null; };

  // Höfe, Tor zur Straße
  const barns = [], pigs = [];
  for (let n = 0; n < 300 && barns.length < 6; n++) {
    const p = beside(rnd() * track.length, 17, 8);
    if (!p || p.dist < E + 16 || !away(barns, p.x, p.z, 120)) continue;
    const near = track.x.map((x, i) => [(x - p.x) ** 2 + (track.z[i] - p.z) ** 2, i]).sort((a, b) => a[0] - b[0])[0][1];
    const r = Math.atan2(track.x[near] - p.x, track.z[near] - p.z);
    barns.push({ x: p.x, y: p.y - 0.6, z: p.z, r });
    for (let i = 0; i < 5; i++) {
      const a = r + 1.5 + rnd() * 0.5, q = 9 + rnd() * 5, x = p.x - Math.sin(a) * q, z = p.z - Math.cos(a) * q, h = heightAt(x, z);
      if (h.dist > E + 4) pigs.push({ x, y: h.y - 0.05, z, r: rnd() * TAU, s: 0.95 + rnd() * 0.4 });
    }
  }
  scatter(scene, barn(), plain, barns, shadows);
  scatter(scene, pig(), alive(clock, 0.6), pigs, shadows, 200);

  // Herden auf den Wiesen, nah genug zum Sehen
  const cows = [[], [], []], flock = [], herds = [];
  for (let n = 0; n < 900 && herds.length < 26; n++) {
    const c = beside(rnd() * track.length, 7, 24);
    if (!c || plot(c.x, c.z) !== MEADOW || !away(herds, c.x, c.z, 34) || !away(barns, c.x, c.z, 26)) continue;
    herds.push(c);
    const woolly = herds.length % 4 === 0;
    const own = [];
    for (let i = 0; i < 24 && own.length < (woolly ? 8 : 5); i++) {
      const x = c.x + (rnd() - 0.5) * 24, z = c.z + (rnd() - 0.5) * 24, h = heightAt(x, z);
      if (!h || h.dist < E + 4 || plot(x, z) !== MEADOW || !away(own, x, z, woolly ? 2.6 : 4.5)) continue;
      const e = { x, y: h.y - 0.06, z, r: rnd() * TAU, s: woolly ? 1 + rnd() * 0.3 : 1.05 + rnd() * 0.3 };
      own.push(e);
      if (woolly) flock.push(e); else cows[Math.floor(rnd() * 3)].push(e);
    }
  }
  const hide = alive(clock, 1.0);
  [["#f4f0e8", "#1d1a1a", true], ["#f3e6d0", "#9a4d22", true], ["#f4f0e8", "#1d1a1a", false]].forEach(([fur, spots, grazing], i) => scatter(scene, cow(fur, spots, grazing), hide, cows[i], shadows, 260, cow(fur, spots, grazing, true)));
  scatter(scene, sheep(), alive(clock, 0.7), flock, shadows, 220, sheep(true));

  // Was auf den Feldern wächst oder liegt
  const suns = [], maize = [], bales = [], grass = [], trees = [[], []];
  for (let n = 0; n < 5200; n++) {
    const p = beside(rnd() * track.length, 3, 30);
    if (!p || !away(barns, p.x, p.z, 15)) continue;
    const kind = plot(p.x, p.z), e = { x: p.x, y: p.y - 0.05, z: p.z };
    if (kind === SUNFLOWER && suns.length < 420) suns.push({ ...e, r: 0.6 + (rnd() - 0.5) * 0.7, s: 0.9 + rnd() * 0.4 });
    else if (kind === CORN && maize.length < 620) maize.push({ ...e, r: rnd() * 3, s: 0.85 + rnd() * 0.35, c: rnd() < 0.5 ? "#7fae3c" : "#94bd48" });
    else if (kind === STUBBLE && bales.length < 70 && p.dist > E + 5 && away(bales, p.x, p.z, 7)) bales.push({ ...e, y: e.y + 1.15, r: rnd() * TAU });
  }
  for (let s = 0; s < track.length; s += 1.1) { const p = beside(s, 1, 5); if (p) grass.push({ x: p.x, y: p.y - 0.05, z: p.z, r: rnd() * 6, s: 0.8 + rnd(), c: ["#8fb54a", "#a8bd55", "#6f9a3a"][Math.floor(rnd() * 3)] }); }
  const [minX, maxX, minZ, maxZ] = bounds;
  for (let n = 0; n < 3000 && trees[0].length + trees[1].length < 260; n++) {
    const x = minX - 150 + rnd() * (maxX - minX + 300), z = minZ - 150 + rnd() * (maxZ - minZ + 300), h = heightAt(x, z);
    const u = (x * COS + z * SIN) / PLOT[0], v = (z * COS - x * SIN) / PLOT[1], rim = Math.min(Math.abs(u - Math.round(u)) * PLOT[0], Math.abs(v - Math.round(v)) * PLOT[1]);
    if (!h || h.dist < E + 7 || (rim > 3 && h.dist < 120) || !away(barns, x, z, 17)) continue; // Baumreihen an den Feldrändern
    trees[n % 2].push({ x, y: h.y - 0.25, z, r: rnd() * TAU, s: 0.95 + rnd() * 0.7, c: ["#5f9a3a", "#77ad44", "#4b8437", "#8fb84c"][Math.floor(rnd() * 4)] });
  }
  const both = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, side: THREE.DoubleSide });
  scatter(scene, sunflower(), both, suns, false, 170);
  scatter(scene, corn(), both, maize, false, 170);
  scatter(scene, grassTuft(), both, grass, false, 110);
  scatter(scene, patched(new THREE.CylinderGeometry(1.2, 1.2, 1.7, 16).rotateZ(Math.PI / 2), "#d8ae48", "#b98a30", (x) => Math.abs(x) > 0.84), plain, bales, shadows, 320);
  trees.forEach((list, i) => scatter(scene, leafTree(0.4 + i * 1.7), plain, list, shadows, Infinity, leafTree(0.4 + i * 1.7, true)));

  // Traktoren ziehen auf den Feldern ihre Kreise
  const crew = [];
  for (let n = 0; n < 400 && crew.length < 5; n++) {
    const p = beside(rnd() * track.length, 21, 14);
    if (p && p.dist > E + 20 && away(barns, p.x, p.z, 34) && away(crew, p.x, p.z, 130)) crew.push({ x: p.x, z: p.z, o: rnd() * TAU, r: 13 });
  }
  const machines = new THREE.InstancedMesh(fieldTractor(), plain, crew.length), o = new THREE.Object3D();
  machines.frustumCulled = false;
  machines.castShadow = shadows;
  o.rotation.order = "YXZ";
  updates.push((time) => {
    crew.forEach((c, i) => {
      const at = (a) => { const x = c.x + Math.sin(a) * c.r, z = c.z + Math.cos(a) * c.r; return [x, heightAt(x, z).y, z]; };
      const a = c.o + time * 0.24, [x, y, z] = at(a), ahead = at(a + 0.15)[1];
      o.position.set(x, y, z);
      o.rotation.set(-Math.atan2(ahead - y, c.r * 0.15), a + Math.PI / 2, 0);
      o.scale.setScalar(1.15);
      o.updateMatrix();
      machines.setMatrixAt(i, o.matrix);
    });
    machines.instanceMatrix.needsUpdate = true;
  });

  // Heißluftballon im Kuhfell
  const balloon = new THREE.Mesh(done([
    patched(new THREE.IcosahedronGeometry(9, 3).scale(1, 1.12, 1).translate(0, 16, 0), "#f6f1e8", "#211d1d", (x, y, z) => Math.sin(x * 0.42 + 1) * Math.cos(z * 0.38 + y * 0.12) + Math.sin(y * 0.4 + x * 0.2) * 0.5 > 0.35),
    box(2.4, 1.8, 2.4, 0, 0.9, 0, "#8a5a32"), ...[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, z]) => box(0.09, 6.5, 0.09, x * 1.1, 4.6, z * 1.1, "#5b4632")),
    painted(new THREE.CylinderGeometry(2.7, 1.5, 1.6, 10, 1, true).translate(0, 6.6, 0), "#d8574a"),
  ]), plain);
  balloon.userData.moves = true;
  const over = pointAt(track, track.length * 0.16, -62);
  updates.push((time) => { balloon.position.set(over.x + Math.sin(time * 0.05) * 18, over.y + 34 + Math.sin(time * 0.3) * 2, over.z + Math.cos(time * 0.04) * 18); balloon.rotation.y = time * 0.05; });
  scene.add(machines, balloon);
}
