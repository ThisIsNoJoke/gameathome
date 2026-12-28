// Kulisse der Strecke "Herbstwald": Gelände, Bäume, Hütten, Laub, Sonnenstrahlen
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { pointAt } from "../track";
import { GRAIN, grain } from "./lite.js";

const CELL = 5;
const TILE = 24; // Felder je Bodenkachel
const smooth = THREE.MathUtils.smoothstep;
const mixv = THREE.MathUtils.lerp;
const hills = (x, z) => Math.sin(x * 0.013 + 1.3) * Math.cos(z * 0.011) * 9 + Math.sin(x * 0.031 + z * 0.024) * 4 + Math.sin(z * 0.057 - x * 0.043) * 1.6;

const FOREST = { drop: 0.55, wild: (base, dist, x, z) => base + hills(x, z) * smooth(dist, 22, 90) + smooth(dist, 60, 230) * 26, blend: [6, 28] };

/** Gelände schmiegt sich an die Straße und geht nach außen in freie Landschaft über */
function terrainHeight(t, x, z, shape) {
  let best = Infinity, near = 0, sum = 0, weight = 0;
  for (let i = 0; i < t.x.length; i += 2) {
    const q = (t.x[i] - x) ** 2 + (t.z[i] - z) ** 2;
    if (q < best) { best = q; near = i; }
    const w = 1 / (q * q + 1);
    sum += t.y[i] * w;
    weight += w;
  }
  const dist = Math.sqrt(best), h = t.h[near];
  const dx = x - t.x[near], dz = z - t.z[near];
  const along = dx * Math.sin(h) + dz * Math.cos(h), side = -dx * Math.cos(h) + dz * Math.sin(h);
  const p = pointAt(t, near * t.step + THREE.MathUtils.clamp(along, -6, 6), THREE.MathUtils.clamp(side, -t.edge - 5, t.edge + 5));
  const verge = p.y - shape.drop - smooth(dist, t.edge + 1, t.edge + 8) * 0.8;
  const wild = shape.wild(sum / weight, dist, x, z);
  return { y: mixv(verge, wild, smooth(dist, t.edge + shape.blend[0], t.edge + shape.blend[1])), dist };
}

export function painted(g, color, shade) {
  if (g.index) g = g.toNonIndexed();
  g.deleteAttribute("uv");
  const c = new THREE.Color(color), p = g.attributes.position, out = [];
  for (let i = 0; i < p.count; i++) { const f = shade ? shade(p.getX(i), p.getY(i), p.getZ(i)) : 1; out.push(c.r * f, c.g * f, c.b * f); }
  g.setAttribute("color", new THREE.Float32BufferAttribute(out, 3));
  return g;
}

/** Laubbaum: Stamm plus zerzauste Kugeln; die Farbe kommt je Instanz dazu */
export function leafTree(seed, far = false) {
  const parts = [painted(new THREE.CylinderGeometry(0.16, 0.36, 5, 6).translate(0, 2.5, 0), "#4a3728")];
  const n = 6;
  for (let i = 0; i < n; i++) {
    const a = i * 2.4 + seed, r = i ? 1.45 : 0, y = 5 + ((i * 1.7 + seed) % 3.1), size = 1.55 + ((i * 0.77 + seed) % 0.75);
    const g = new THREE.IcosahedronGeometry(far ? size * 1.12 : size, far ? 0 : 1), p = g.attributes.position;
    for (let k = 0; k < p.count; k++) {
      const x = p.getX(k), yy = p.getY(k), z = p.getZ(k), w = 1 + Math.sin(x * 5 + seed) * Math.cos(z * 4 + yy * 6) * 0.17;
      p.setXYZ(k, x * w, yy * w * 0.85, z * w);
    }
    parts.push(painted(g.translate(Math.sin(a) * r, y, Math.cos(a) * r), "#ffffff", (_x, yy) => 0.5 + 0.5 * smooth(yy, 3.4, 8.6)));
  }
  const g = mergeGeometries(parts);
  g.computeVertexNormals();
  return g;
}

function firTree(far = false) {
  const parts = [painted(new THREE.CylinderGeometry(0.14, 0.34, 3, 6).translate(0, 1.5, 0), "#4b382b")];
  for (let i = 0; i < 6; i += far ? 2 : 1) {
    const r = 2.35 - i * 0.36, g = new THREE.ConeGeometry(r, far ? 4.2 : 2.6, far ? 6 : 9, 1, far), p = g.attributes.position;
    for (let k = 0; k < p.count; k++) if (p.getY(k) < 0) { // ausgefranste Zweige
      const a = Math.atan2(p.getX(k), p.getZ(k)), w = 0.86 + 0.2 * Math.sin(a * 4.5 + i * 2);
      p.setXYZ(k, p.getX(k) * w, p.getY(k) - 0.3 * w, p.getZ(k) * w);
    }
    parts.push(painted(g.translate(0, 3 + i * 1.5, 0), "#ffffff", (x, _y, z) => 0.45 + 0.55 * Math.min(1, Math.hypot(x, z) / r)));
  }
  const g = mergeGeometries(parts);
  g.computeVertexNormals();
  return g;
}

export function grassTuft() {
  const pos = [], c = [];
  for (let i = 0; i < 6; i++) {
    const a = i * 1.05, r = 0.22, x = Math.sin(a * 3) * r, z = Math.cos(a * 2) * r, dx = Math.cos(a) * 0.07, dz = Math.sin(a) * 0.07, h = 0.55 + (i % 3) * 0.2;
    pos.push(x - dx, 0, z - dz, x + dx, 0, z + dz, x + Math.sin(a) * 0.28, h, z + Math.cos(a) * 0.28);
    c.push(0.45, 0.45, 0.45, 0.45, 0.45, 0.45, 1.15, 1.15, 1.15);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(pos.map((_, i) => (i % 3 === 1 ? 1 : 0)), 3));
  g.setAttribute("color", new THREE.Float32BufferAttribute(c, 3));
  return g;
}

function cabin() {
  const log = [], beam = (w, x, y, z, turn) => log.push(painted(new THREE.CylinderGeometry(0.24, 0.24, w, 7).rotateZ(Math.PI / 2).rotateY(turn ? Math.PI / 2 : 0).translate(x, y, z), "#8a5a3a"));
  for (let i = 0; i < 7; i++) {
    const y = 0.25 + i * 0.45;
    beam(7.4, 0, y, 2.6); beam(7.4, 0, y, -2.6); beam(5.8, 3.4, y + 0.22, 0, 1); beam(5.8, -3.4, y + 0.22, 0, 1);
  }
  const gable = new THREE.CylinderGeometry(3.1, 3.1, 6.7, 3, 1).rotateX(Math.PI / 2).rotateY(Math.PI / 2).scale(1, 0.62, 1).translate(0, 4.15, 0);
  log.push(painted(gable, "#7a4e34"));
  for (const s of [-1, 1]) log.push(painted(new THREE.BoxGeometry(8.6, 0.22, 4.5).rotateX(s * 0.72).translate(0, 4.75, s * 1.65), "#4c5a4a"));
  log.push(painted(new THREE.BoxGeometry(0.9, 3, 0.9).translate(2, 5.9, -0.9), "#77706c"));
  log.push(painted(new THREE.BoxGeometry(1.3, 2.3, 0.2).translate(-1.4, 1.2, 2.85), "#3f2a1e"));
  return mergeGeometries(log);
}

/** Bodennetz mit eigener Färbung (GLSL füllt c); liefert Höhe und Abstand zur Strecke an jeder Stelle */
export function buildLand({ scene, track, bounds, clock, shape, color, roughness = 1 }) {
  const [minX, maxX, minZ, maxZ] = bounds, M = 240;
  const x0 = minX - M, z0 = minZ - M, nx = Math.ceil((maxX - minX + 2 * M) / CELL), nz = Math.ceil((maxZ - minZ + 2 * M) / CELL);
  const height = new Float32Array((nx + 1) * (nz + 1)), away = new Float32Array(height.length);
  const pos = new Float32Array(height.length * 3), idx = [];
  for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
    const k = j * (nx + 1) + i, x = x0 + i * CELL, z = z0 + j * CELL, h = terrainHeight(track, x, z, shape);
    height[k] = h.y; away[k] = h.dist;
    pos.set([x, h.y, z], k * 3);
    if (i < nx && j < nz) idx.push(k, k + nx + 1, k + 1, k + 1, k + nx + 1, k + nx + 2);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  const ground = new THREE.MeshStandardMaterial({ color: "#ffffff", roughness });
  ground.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, { grain, time: clock });
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vW, vUp;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvW = position; vUp = normal;");
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", `#include <common>
      varying vec3 vW, vUp; uniform float time;
      float h2(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
      #ifdef LITE
      ${GRAIN}
      float n2(vec2 p){ return grainAt(p).r; }
      float f2(vec2 p){ return grainAt(p).b; }
      #else
      float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h2(i), h2(i+vec2(1,0)), f.x), mix(h2(i+vec2(0,1)), h2(i+vec2(1,1)), f.x), f.y); }
      float f2(vec2 p){ return n2(p) * .5 + n2(p * 2.1 + 7.) * .3 + n2(p * 4.7 + 3.) * .2; }
      #endif`)
      .replace("#include <color_fragment>", `${color}
        diffuseColor.rgb = c;`);
  };
  // In Kacheln zerlegt (gleiche Ecken, eigene Flächenliste), damit nur der sichtbare Teil gezeichnet wird
  for (let j0 = 0; j0 < nz; j0 += TILE) for (let i0 = 0; i0 < nx; i0 += TILE) {
    const part = new THREE.BufferGeometry(), list = [], box = new THREE.Box3(), v = new THREE.Vector3();
    for (const name of ["position", "normal"]) part.setAttribute(name, g.attributes[name]);
    for (let j = j0; j < Math.min(nz, j0 + TILE); j++) for (let i = i0; i < Math.min(nx, i0 + TILE); i++) {
      const at = (j * nx + i) * 6;
      for (let n = at; n < at + 6; n++) { list.push(idx[n]); box.expandByPoint(v.fromArray(pos, idx[n] * 3)); }
    }
    part.setIndex(list);
    part.boundingSphere = box.getBoundingSphere(new THREE.Sphere());
    const land = new THREE.Mesh(part, ground);
    land.receiveShadow = true;
    land.userData.land = true;
    land.renderOrder = 5;
    scene.add(land);
  }

  const heightAt = (x, z) => {
    const u = (x - x0) / CELL, v = (z - z0) / CELL, i = Math.floor(u), j = Math.floor(v);
    if (i < 0 || j < 0 || i >= nx || j >= nz) return null;
    const k = j * (nx + 1) + i, a = u - i, b = v - j;
    const y = mixv(mixv(height[k], height[k + 1], a), mixv(height[k + nx + 1], height[k + nx + 2], a), b);
    return { y, dist: away[k] };
  };
  return heightAt;
}

export function buildForest({ scene, track, rnd, clock, shadows, scatter, bounds, updates, theme }) {
  const [minX, maxX, minZ, maxZ] = bounds;
  const heightAt = buildLand({ scene, track, bounds, clock, shape: FOREST, color: `
        vec2 q = vW.xz; float patch1 = f2(q * .06), fine = f2(q * 1.3);
        vec3 grass = mix(vec3(.10, .15, .035), vec3(.24, .25, .06), fine);
        vec3 litter = mix(vec3(.26, .10, .025), vec3(.50, .25, .05), f2(q * 2.3 + 5.));
        vec3 c = mix(grass, litter, smoothstep(.42, .62, patch1 + (fine - .5) * .3));
        vec2 cell = floor(q * 3.2); float leaf = step(.86, h2(cell)) * smoothstep(.42, .3, length(fract(q * 3.2) - .5)) * smoothstep(.5, .1, fwidth(q.x) * 3.);
        c = mix(c, mix(vec3(.75, .22, .03), vec3(.85, .55, .08), h2(cell + 3.)), leaf * .85);` });
  const spot = (margin) => [minX - margin + rnd() * (maxX - minX + margin * 2), minZ - margin + rnd() * (maxZ - minZ + margin * 2)];

  // Hütten zuerst, damit Bäume Abstand halten
  const cabins = [], windows = [];
  for (let n = 0; n < 500 && cabins.length < 6; n++) {
    const [x, z] = spot(10), h = heightAt(x, z);
    if (h.dist < track.edge + 13 || h.dist > track.edge + 26 || cabins.some((c) => Math.hypot(c.x - x, c.z - z) < 90)) continue;
    const near = track.x.map((tx, i) => [(tx - x) ** 2 + (track.z[i] - z) ** 2, i]).sort((a, b) => a[0] - b[0])[0][1];
    const r = Math.atan2(track.x[near] - x, track.z[near] - z);
    cabins.push({ x, y: h.y - 0.5, z, r, s: 1.15 });
    windows.push({ x: x + Math.sin(r) * 3.3 + Math.cos(r) * 1.5, y: h.y + 1.7, z: z + Math.cos(r) * 3.3 - Math.sin(r) * 1.5, r });
  }
  const wood = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, flatShading: true });
  scatter(scene, cabin(), wood, cabins, shadows);
  scatter(scene, new THREE.BoxGeometry(1.4, 1, 0.1), new THREE.MeshBasicMaterial({ color: new THREE.Color("#ffc36b").multiplyScalar(1.8) }), windows, false);

  const firs = [], leafA = [], leafB = [], rocks = [], grass = [];
  const autumn = ["#d9541e", "#e8962a", "#c23b1c", "#e6b93a", "#a9842b", "#7f8a35"], greens = ["#2f5a38", "#274c33", "#3d6637"];
  const pick = (list) => list[Math.floor(rnd() * list.length)];
  for (let n = 0; n < 14000 && firs.length + leafA.length + leafB.length < 1500; n++) {
    const [x, z] = spot(170), h = heightAt(x, z);
    if (!h || h.dist < track.edge + 4.5) continue;
    if (h.dist > 48 && rnd() < 0.86) continue; // an der Straße dichter
    if (cabins.some((c) => Math.hypot(c.x - x, c.z - z) < 10)) continue;
    const grove = Math.sin(x * 0.021) + Math.cos(z * 0.027), base = { x, y: h.y - 0.25, z, r: rnd() * 6.28 };
    if (grove + rnd() * 1.4 > 0.95) firs.push({ ...base, s: 1.25 + rnd() * 1.1, c: pick(greens) });
    else (rnd() < 0.5 ? leafA : leafB).push({ ...base, s: 1.05 + rnd() * 0.9, c: pick(autumn) });
  }
  const foliage = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, flatShading: true });
  scatter(scene, firTree(), foliage, firs, shadows, Infinity, firTree(true));
  scatter(scene, leafTree(0.4), foliage, leafA, shadows, Infinity, leafTree(0.4, true));
  scatter(scene, leafTree(2.1), foliage, leafB, shadows, Infinity, leafTree(2.1, true));

  for (let s = 0; s < track.length; s += 0.55) {
    const side = rnd() < 0.5 ? -1 : 1, p = pointAt(track, s, side * (track.edge + 1 + rnd() * rnd() * 13)), h = heightAt(p.x, p.z);
    if (h.dist < track.edge + 0.7) continue;
    grass.push({ x: p.x, y: h.y - 0.05, z: p.z, r: rnd() * 6, s: 0.8 + rnd() * 1.1, c: pick(["#7d8a34", "#a89a3f", "#5f7a35", "#b9873a"]) });
    if (rnd() < 0.035 && h.dist > track.edge + 2.5) rocks.push({ x: p.x, y: h.y, z: p.z, r: rnd() * 6, s: 0.5 + rnd() * 1.2 });
  }
  scatter(scene, grassTuft(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, side: THREE.DoubleSide }), grass, false, 140);
  scatter(scene, new THREE.DodecahedronGeometry(1, 0).scale(1, 0.65, 0.8), new THREE.MeshStandardMaterial({ color: "#7d7f78", roughness: 0.95, flatShading: true }), rocks, shadows, 260);

  sunRays({ scene, track, rnd, clock, theme });
}

/** Schräge Lichtbahnen neben der Strecke */
export function sunRays({ scene, track, rnd, clock, theme }) {
  const rays = [], sun = new THREE.Vector3(...theme.sun).normalize();
  for (let s = 20; s < track.length; s += 34) {
    const side = rnd() < 0.5 ? -1 : 1, p = pointAt(track, s + rnd() * 20, side * (track.edge + 3 + rnd() * 9));
    rays.push({ x: p.x, y: p.y, z: p.z, w: 1.6 + rnd() * 2.4 });
  }
  const shaft = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 30).translate(0, 13, 0), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { time: clock, c: { value: new THREE.Color(theme.sunColor) } },
    vertexShader: `varying vec2 v; varying float d; void main(){ v = uv; vec4 m = modelViewMatrix * instanceMatrix * vec4(position, 1.); d = -m.z; gl_Position = projectionMatrix * m; }`,
    fragmentShader: `varying vec2 v; varying float d; uniform float time; uniform vec3 c;
      void main(){ float x = 1. - abs(v.x * 2. - 1.); gl_FragColor = vec4(c * x * x * smoothstep(0., .3, v.y) * smoothstep(1., .55, v.y) * .16 * (.8 + .2 * sin(time * .7 + v.x * 9.)) * smoothstep(4., 22., d) * smoothstep(150., 60., d), 1.); }`,
  }), rays.length);
  const o = new THREE.Object3D(), up = new THREE.Vector3(0, 1, 0), tilt = new THREE.Quaternion().setFromUnitVectors(up, new THREE.Vector3(sun.x, Math.max(0.9, sun.y), sun.z).normalize());
  const across = new THREE.Quaternion().setFromAxisAngle(up, Math.atan2(sun.x, sun.z) + Math.PI / 2);
  rays.forEach((r, i) => { o.position.set(r.x, r.y - 1, r.z); o.quaternion.copy(tilt).multiply(across); o.scale.set(r.w, 1, 1); o.updateMatrix(); shaft.setMatrixAt(i, o.matrix); });
  scene.add(shaft);
}

/** Fallendes Laub, Schnee, Blasen oder Glut (fall < 0 steigt auf); folgt jeder Kamera, ohne Rechenarbeit im Skript */
export function driftingFlakes(clock, { count, colors, size, fall, sway, round = false }) {
  const seed = new Float32Array(count * 3), c = new Float32Array(count * 3), k = new THREE.Color();
  for (let i = 0; i < count; i++) {
    seed.set([Math.random() * 70, Math.random() * 30, Math.random() * 70], i * 3);
    k.set(colors[i % colors.length]);
    c.set([k.r, k.g, k.b], i * 3);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(seed, 3));
  g.setAttribute("aColor", new THREE.BufferAttribute(c, 3));
  const p = new THREE.Points(g, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: { time: clock, scale: { value: 600 }, size: { value: size }, fall: { value: fall }, sway: { value: sway } },
    vertexShader: `attribute vec3 aColor; varying vec3 vC; varying float vA, vR; uniform float time, scale, size, fall, sway;
      void main(){ vec3 b = vec3(70., 30., 70.), q = position; float k = position.x * 7. + position.z; q.y -= time * fall * (.7 + .3 * sin(k)); q.xz += sway * vec2(sin(time * .9 + k), cos(time * .7 + k * 1.3));
        q = mod(q - cameraPosition + b * .5, b) - b * .5 + cameraPosition; vec4 m = viewMatrix * vec4(q, 1.); vC = aColor; vR = time * 2.5 + k; vA = smoothstep(35., 22., -m.z) * smoothstep(1.5, 4., -m.z);
        gl_Position = projectionMatrix * m; gl_PointSize = size * scale / max(-m.z, 1.); }`,
    fragmentShader: round ? `varying vec3 vC; varying float vA; void main(){ float r = length(gl_PointCoord - .5) * 2.; if (r > 1.) discard; gl_FragColor = vec4(vC, vA * (.25 + .75 * smoothstep(.55, .95, r) + smoothstep(.3, .0, length(gl_PointCoord - vec2(.35)))));  }`
      : `varying vec3 vC; varying float vA, vR; void main(){ vec2 p = gl_PointCoord - .5; p = mat2(cos(vR), -sin(vR), sin(vR), cos(vR)) * p; p.y *= 1.4 + sin(vR * 1.3) * .7; if (length(p) > .42) discard; gl_FragColor = vec4(vC, vA); }`,
  }));
  p.frustumCulled = false;
  return p;
}
