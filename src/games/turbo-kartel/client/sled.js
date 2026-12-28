// Schwebeschlitten und Pilot:innen, komplett prozedural modelliert
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { addRoadster } from "./roadster.js";
import { addTractor } from "./tractor.js";
import { glow as makeGlow } from "./world.js";

// Materialien teilen, damit gleiche Teile zu einem Zeichenaufruf verschmelzen
const cache = new Map();
const shared = (key, make) => cache.get(key) ?? cache.set(key, make()).get(key);
const glow = (c, power) => shared(`glow${c}${power}`, () => makeGlow(c, power));
const std = (color, o = {}) => shared(`std${color}${JSON.stringify(o)}`, () => new THREE.MeshStandardMaterial({ color, roughness: 0.5, ...o }));

let env = null;
const shiny = (m) => Object.assign(m, { envMap: env, envMapIntensity: 0.4 });
/** Spiegelungen der aktuellen Welt; vor dem Bau der Fahrzeuge aufrufen */
export function setReflections(texture) {
  env = texture;
  for (const m of cache.values()) if (m.isMeshStandardMaterial) shiny(m);
}

/** Alles Undurchsichtige als ein einziges Netz mit Farben je Ecke: für Fahrzeuge in der Ferne */
const FAR = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5 });
function farCopy(body) {
  const parts = [];
  body.updateMatrixWorld(true);
  const inverse = body.matrixWorld.clone().invert();
  body.traverse((o) => {
    if (!o.isMesh || o.material.transparent) return;
    let g = o.geometry.clone().applyMatrix4(new THREE.Matrix4().multiplyMatrices(inverse, o.matrixWorld));
    if (g.index) g = g.toNonIndexed();
    for (const name of Object.keys(g.attributes)) if (!["position", "normal"].includes(name) && !(name === "color" && o.material.vertexColors)) g.deleteAttribute(name);
    const { r, g: gr, b } = o.material.color, old = g.attributes.color, c = new Float32Array(g.attributes.position.count * 3);
    for (let i = 0; i < c.length; i += 3) c.set([r * (old?.getX(i / 3) ?? 1), gr * (old?.getY(i / 3) ?? 1), b * (old?.getZ(i / 3) ?? 1)], i);
    g.setAttribute("color", new THREE.BufferAttribute(c, 3));
    parts.push(g);
  });
  return new THREE.Mesh(mergeGeometries(parts), FAR);
}

/** Verschmilzt alle unbeweglichen Teile einer Gruppe je Material */
function bake(group) {
  const parts = new Map();
  for (const o of [...group.children]) {
    if (!o.isMesh || o.userData.wing) continue;
    o.updateMatrix();
    let g = o.geometry.clone().applyMatrix4(o.matrix);
    if (g.index) g = g.toNonIndexed();
    for (const name of Object.keys(g.attributes)) if (name !== "position" && name !== "normal" && !(name === "color" && o.material.vertexColors)) g.deleteAttribute(name);
    parts.set(o.material, [...(parts.get(o.material) ?? []), g]);
    group.remove(o);
  }
  for (const [material, list] of parts) group.add(new THREE.Mesh(mergeGeometries(list), material));
}
const DARK = std("#1b1e2b", { metalness: 0.75, roughness: 0.32 });
const CHROME = std("#c9d3e6", { metalness: 1, roughness: 0.16 });
const mesh = (g, m, x = 0, y = 0, z = 0) => {
  const o = new THREE.Mesh(g, m);
  o.position.set(x, y, z);
  return o;
};

function hullGeometry() {
  // Draufsicht (x quer, y längs), nach oben extrudiert
  const s = new THREE.Shape();
  s.moveTo(0, 2.1);
  s.bezierCurveTo(0.45, 2.0, 0.6, 1.2, 0.72, 0.5);
  s.bezierCurveTo(0.85, -0.2, 0.95, -0.7, 0.8, -1.5);
  s.lineTo(-0.8, -1.5);
  s.bezierCurveTo(-0.95, -0.7, -0.85, -0.2, -0.72, 0.5);
  s.bezierCurveTo(-0.6, 1.2, -0.45, 2.0, 0, 2.1);
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.3, bevelEnabled: true, bevelThickness: 0.14, bevelSize: 0.12, bevelSegments: 4, curveSegments: 14 });
  g.rotateX(Math.PI / 2).translate(0, 0.62, 0);
  // Nase flacher, Heck höher
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const z = p.getZ(i), y = p.getY(i);
    p.setY(i, 0.32 + (y - 0.32) * (1.15 - Math.max(0, z) * 0.3) + Math.max(0, z) * 0.02);
  }
  g.computeVertexNormals();
  return g;
}
const HULL = hullGeometry();
const POD = new THREE.CapsuleGeometry(0.24, 2.3, 6, 14).rotateX(Math.PI / 2);
const STRUT = new THREE.BoxGeometry(0.75, 0.08, 0.36);
const ENGINE = new THREE.CylinderGeometry(0.3, 0.38, 0.9, 18).rotateX(Math.PI / 2);
const NOZZLE = new THREE.TorusGeometry(0.29, 0.065, 8, 24);
const DISC = new THREE.CircleGeometry(0.27, 20).rotateY(Math.PI);
const FLAME = new THREE.ConeGeometry(0.25, 1, 14, 1, true).rotateX(-Math.PI / 2).translate(0, 0, -0.5);
const SEAT = new THREE.SphereGeometry(0.52, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2);
const FIN = (() => {
  const s = new THREE.Shape();
  s.moveTo(0, 0); s.lineTo(0.85, 0); s.lineTo(0.15, 0.8); s.lineTo(-0.22, 0.85); s.closePath();
  return new THREE.ExtrudeGeometry(s, { depth: 0.05, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 1 }).rotateY(-Math.PI / 2);
})();
const EYE = new THREE.SphereGeometry(0.1, 12, 10);

function eyes(g, y, z, gap, r = 1, white = "#ffffff") {
  for (const x of [-gap, gap]) {
    const w = mesh(EYE, std(white, { roughness: 0.15 }), x, y, z);
    w.scale.setScalar(r);
    const p = mesh(EYE, std("#0c0a18", { roughness: 0.05 }), x * 0.96, y, z + 0.055 * r);
    p.scale.setScalar(0.62 * r);
    const s = mesh(EYE, glow("#ffffff", 1.2), x * 0.96 + 0.025, y + 0.035 * r, z + 0.105 * r);
    s.scale.setScalar(0.2 * r);
    g.add(w, p, s);
  }
}

const PILOTS = [
  function pixel(color) { // Würfelkopf-Roboter mit Bildschirmgesicht
    const g = new THREE.Group();
    g.add(mesh(new RoundedBoxGeometry(0.62, 0.4, 0.42, 3, 0.1), CHROME, 0, 0.1, 0));
    g.add(mesh(new RoundedBoxGeometry(0.86, 0.68, 0.66, 4, 0.14), std("#eef2ff", { roughness: 0.3 }), 0, 0.66, 0));
    g.add(mesh(new RoundedBoxGeometry(0.68, 0.48, 0.1, 3, 0.05), std("#070a16", { roughness: 0.08 }), 0, 0.66, 0.32));
    const lit = glow(color, 2.2);
    for (const x of [-0.17, 0.17]) g.add(mesh(new THREE.BoxGeometry(0.1, 0.17, 0.02), lit, x, 0.71, 0.38));
    g.add(mesh(new THREE.BoxGeometry(0.22, 0.045, 0.02), lit, 0, 0.53, 0.38));
    g.add(mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.35), DARK, 0.2, 1.15, 0), mesh(new THREE.SphereGeometry(0.075, 12, 8), lit, 0.2, 1.35, 0));
    return g;
  },
  function knolle(color) { // Rübenwesen mit Blattschopf
    const g = new THREE.Group();
    const body = new THREE.LatheGeometry([[0, -0.25], [0.12, -0.2], [0.42, 0.15], [0.52, 0.5], [0.42, 0.85], [0.16, 1.02], [0, 1.04]].map(([x, y]) => new THREE.Vector2(x, y)), 22);
    const p = body.attributes.position, c = [];
    const lo = new THREE.Color("#fdf3e3"), hi = new THREE.Color("#a64fb8"), k = new THREE.Color();
    for (let i = 0; i < p.count; i++) { k.copy(lo).lerp(hi, THREE.MathUtils.smoothstep(p.getY(i), 0.35, 0.85)); c.push(k.r, k.g, k.b); }
    body.setAttribute("color", new THREE.Float32BufferAttribute(c, 3));
    g.add(mesh(body, std("#fff", { vertexColors: true })));
    const leaf = new THREE.SphereGeometry(0.5, 10, 8).scale(0.26, 1, 0.08).translate(0, 0.45, 0);
    for (let i = 0; i < 5; i++) {
      const l = mesh(leaf, std(i % 2 ? "#5cc46a" : "#3e9d5b"), 0, 0.98, 0);
      l.rotation.set(-0.35 - (i % 2) * 0.25, 0, (i - 2) * 0.42, "YXZ");
      g.add(l);
    }
    eyes(g, 0.58, 0.44, 0.17, 1.25);
    g.add(mesh(new THREE.TorusGeometry(0.42, 0.075, 8, 22).rotateX(Math.PI / 2), std(color), 0, 0.2, 0));
    return g;
  },
  function qualle(color) { // Leuchtqualle unter Glas
    const g = new THREE.Group();
    const skin = new THREE.MeshPhysicalMaterial({ color, emissive: color, emissiveIntensity: 0.45, roughness: 0.15, transparent: true, opacity: 0.78, clearcoat: 1 });
    g.add(mesh(new THREE.SphereGeometry(0.5, 24, 14, 0, 6.3, 0, 1.75), skin, 0, 0.6, 0));
    g.add(mesh(new THREE.SphereGeometry(0.2, 14, 10), glow("#fff3c4", 1.3), 0, 0.72, -0.08));
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * 6.28;
      g.add(mesh(new THREE.CapsuleGeometry(0.05, 0.42, 3, 6), skin, Math.sin(a) * 0.32, 0.28, Math.cos(a) * 0.32));
    }
    eyes(g, 0.62, 0.45, 0.17, 1.1);
    const dome = new THREE.MeshPhysicalMaterial({ color: "#dff6ff", roughness: 0.03, transparent: true, opacity: 0.16, clearcoat: 1, depthWrite: false });
    g.add(mesh(new THREE.SphereGeometry(0.74, 24, 16), dome, 0, 0.58, 0));
    return g;
  },
  function motte(color) { // flauschige Motte
    const g = new THREE.Group();
    const fur = std("#f1dfc8", { roughness: 1, flatShading: true });
    g.add(mesh(new THREE.IcosahedronGeometry(0.42, 2), std("#c79f7a", { roughness: 1, flatShading: true }), 0, 0.12, 0));
    g.add(mesh(new THREE.IcosahedronGeometry(0.43, 2), fur, 0, 0.72, 0));
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * 6.28;
      g.add(mesh(new THREE.IcosahedronGeometry(0.17, 0), fur, Math.sin(a) * 0.36, 0.38, Math.cos(a) * 0.34));
    }
    eyes(g, 0.75, 0.34, 0.2, 1.6, "#2a1c33");
    const wing = new THREE.SphereGeometry(0.5, 14, 8).scale(0.9, 1.1, 0.06);
    for (const s of [-1, 1]) {
      const w = mesh(wing, std(color, { roughness: 0.6 }), s * 0.55, 0.5, -0.32);
      w.rotation.set(0.2, s * 0.5, -s * 0.7);
      w.userData.wing = s;
      const ant = mesh(new THREE.ConeGeometry(0.075, 0.6, 5).translate(0, 0.3, 0), std("#8a5f49"), s * 0.15, 1.08, 0.05);
      ant.rotation.set(0.35, 0, -s * 0.5);
      g.add(w, ant);
    }
    return g;
  },
  function brocken(color) { // Felsgolem mit Glutadern
    const g = new THREE.Group();
    const rock = std("#6e7389", { roughness: 0.9, flatShading: true });
    g.add(mesh(new THREE.DodecahedronGeometry(0.46), rock, 0, 0.12, 0));
    const head = mesh(new THREE.DodecahedronGeometry(0.44), rock, 0, 0.76, 0.04);
    head.scale.set(1.15, 0.9, 1);
    g.add(head, mesh(new THREE.BoxGeometry(0.78, 0.15, 0.26), std("#52566b", { flatShading: true }), 0, 0.93, 0.32));
    const lit = glow(color, 2.6);
    for (const x of [-0.19, 0.19]) g.add(mesh(new THREE.BoxGeometry(0.17, 0.09, 0.05), lit, x, 0.79, 0.45));
    g.add(mesh(new THREE.OctahedronGeometry(0.14), lit, 0, 0.22, 0.43));
    for (const s of [-1, 1]) g.add(mesh(new THREE.DodecahedronGeometry(0.23), rock, s * 0.55, 0.28, 0.1));
    return g;
  },
];

function labelSprite(name, color) {
  const c = document.createElement("canvas");
  c.width = 512; c.height = 96;
  const g = c.getContext("2d");
  g.font = "800 50px system-ui, sans-serif";
  g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round";
  g.lineWidth = 12; g.strokeStyle = "#0a0818dd"; g.strokeText(name, 256, 48, 480);
  g.fillStyle = color; g.fillText(name, 256, 48, 480);
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map, transparent: true, depthWrite: false, fog: false }));
  s.scale.set(4.6, 0.86, 1);
  s.position.y = 3.3;
  return s;
}

/** Schatten aller Fahrzeuge in einem Zeichenaufruf */
export function makeShadows(count) {
  const m = new THREE.InstancedMesh(new THREE.PlaneGeometry(4, 5.2).rotateX(-Math.PI / 2).translate(0, 0.04, 0), SHADOW, count);
  m.frustumCulled = false;
  m.count = 0;
  return m;
}
const SHADOW = new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3,
  vertexShader: `varying vec2 v; void main(){ v = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.); }`,
  fragmentShader: `varying vec2 v; void main(){ gl_FragColor = vec4(0., 0., .02, .55 * smoothstep(1., .25, length(v))); }`,
});
const SHIELD = (color) => new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  uniforms: { c: { value: new THREE.Color(color) }, time: { value: 0 } },
  vertexShader: `varying vec3 n, e, p; void main(){ vec4 m = modelViewMatrix * vec4(position, 1.); p = position; n = normalize(normalMatrix * normal); e = normalize(-m.xyz); gl_Position = projectionMatrix * m; }`,
  fragmentShader: `varying vec3 n, e, p; uniform vec3 c; uniform float time;
    void main(){ float f = pow(1. - abs(dot(n, e)), 2.2); float b = smoothstep(.9, 1., sin(p.y * 7. - time * 6.)); gl_FragColor = vec4(c * (f * 1.6 + b * .22 + .05), 1.); }`,
});

function buildSled(body, paint, lit) {
  body.add(mesh(HULL, paint));
  body.add(mesh(new THREE.BoxGeometry(0.22, 0.03, 2.5), std("#f7f7ff", { roughness: 0.3 }), 0, 0.79, 0.2));
  const rim = mesh(new THREE.TorusGeometry(0.55, 0.075, 8, 28).rotateX(Math.PI / 2), DARK, 0, 0.8, -0.35);
  body.add(rim, mesh(SEAT, DARK, 0, 0.55, -0.35));
  for (const s of [-1, 1]) {
    body.add(mesh(POD, paint, s * 1.18, 0.3, 0.05));
    body.add(mesh(new THREE.BoxGeometry(0.06, 0.05, 2.2), lit, s * 1.41, 0.3, 0.05));
    for (const z of [0.6, -0.7]) body.add(mesh(STRUT, DARK, s * 0.82, 0.38, z));
    body.add(mesh(new THREE.SphereGeometry(0.1, 10, 8), glow("#fff6d8", 2.5), s * 0.3, 0.45, 2.0));
    const fin = mesh(FIN, paint, s * 0.86 + 0.02, 0.62, -1.35);
    fin.rotation.z = -s * 0.28;
    body.add(fin);
  }
  for (const s of [-1, 1]) body.add(mesh(ENGINE, DARK, s * 0.46, 0.5, -1.6), mesh(NOZZLE, CHROME, s * 0.46, 0.5, -2.06), mesh(DISC, lit, s * 0.46, 0.5, -2.05));
  bake(body);
}

/** kind: "sled", "car" oder "tractor" */
export function makeSled(k, shadows, kind = "sled") {
  const car = kind !== "sled", tractor = kind === "tractor";
  const root = new THREE.Group(); // Position + Fahrtrichtung + Fahrbahnneigung
  root.rotation.order = "YXZ";
  const body = new THREE.Group(); // Lehnen, Driften, Schleudern
  body.rotation.order = "YXZ";
  root.add(body);
  const paint = shiny(new THREE.MeshPhysicalMaterial({ color: k.color, roughness: 0.4, metalness: 0.1, clearcoat: 0.8, clearcoatRoughness: 0.08 }));
  const lit = glow(k.color, 1.7);

  let wheels = [];
  if (car) wheels = (tractor ? addTractor : addRoadster)(body, { paint, DARK, CHROME, lit, std, glow, mesh, bake });
  else buildSled(body, paint, lit);
  const flames = [];
  const flameMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(k.color).lerp(new THREE.Color("#fff"), 0.25).multiplyScalar(1.7), transparent: true, opacity: 0.75, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
  for (const s of [-1, 1]) {
    const f = car ? mesh(FLAME, flameMat, s * 0.3, tractor ? 0.7 : 0.4, tractor ? -1.95 : -2.28) : mesh(FLAME, flameMat, s * 0.46, 0.5, -2.06);
    flames.push(f);
    body.add(f);
  }
  const pilot = PILOTS[k.pilot](k.color);
  bake(pilot);
  pilot.position.set(0, tractor ? 1.08 : car ? 0.72 : 0.86, tractor ? -0.55 : car ? -0.36 : -0.35);
  pilot.scale.setScalar(car ? 0.8 : 1.05);
  body.add(pilot);
  // Drei Fassungen: near mit allen Materialien, mid = Rumpf aus einem Stück plus drehende Räder, far = alles aus einem Stück
  for (const w of wheels) { const one = farCopy(w.spin); w.spin.clear(); w.spin.add(one); }
  const axles = wheels.map((w) => w.steer), near = body.children.filter((o) => !flames.includes(o) && !axles.includes(o)), far = farCopy(body);
  for (const a of axles) body.remove(a);
  const mid = axles.length ? farCopy(body) : far;
  if (axles.length) body.add(...axles);
  far.visible = mid.visible = false;
  body.add(far);
  if (mid !== far) body.add(mid);
  let detail = "near";
  body.traverse((o) => (o.castShadow = shadows && !o.material?.transparent));

  const shield = mesh(new THREE.SphereGeometry(2.35, 32, 20), SHIELD(k.color), 0, 0.7, 0);
  shield.visible = false;
  body.add(shield);
  const under = new THREE.Object3D();
  under.rotation.order = "YXZ";
  const label = labelSprite(k.name, k.color);
  root.add(label);

  return {
    root, body, pilot, wheels, car, flames, shield, under, label,
    key: sledKey(k),
    /** "near", "mid" oder "far" */
    setDetail(want) {
      if (want === detail) return;
      detail = want;
      for (const o of near) o.visible = want === "near";
      for (const o of axles) o.visible = want !== "far";
      mid.visible = want === "mid";
      far.visible = want === "far" || (mid === far && want === "mid");
    },
    dispose() {
      root.traverse((o) => { if (o.isMesh) o.geometry.dispose(); if (o.isSprite) { o.material.map.dispose(); o.material.dispose(); } });
      root.removeFromParent();
    },
  };
}
export const sledKey = (k) => `${k.color}|${k.pilot}|${k.name}`;

const pool = (geometry, material, count) => {
  const m = new THREE.InstancedMesh(geometry, material, count);
  m.frustumCulled = false;
  m.count = 0;
  return m;
};
/** Alle Bolzen in einem Zeichenaufruf, Farbe je Fahrzeug */
export function makeShots(count) {
  const m = pool(mergeGeometries([
    [new THREE.IcosahedronGeometry(0.42, 1).translate(0, 0, 0.3), 1.7], // heller Kern (überstrahlt), dahinter farbiger Schweif
    [new THREE.ConeGeometry(0.72, 4.4, 8).rotateX(-Math.PI / 2).translate(0, 0, -2), 1],
    [new THREE.IcosahedronGeometry(0.3, 1).translate(0, 0.62, 0), 1.7],
    [new THREE.IcosahedronGeometry(0.3, 1).translate(0, -0.62, 0), 1.7],
  ].map(([g, power]) => {
    const o = g.index ? g.toNonIndexed() : g;
    return o.setAttribute("color", new THREE.BufferAttribute(new Float32Array(o.attributes.position.count * 3).fill(power), 3));
  })), new THREE.MeshBasicMaterial({ vertexColors: true }), count);
  m.setColorAt(0, new THREE.Color("#ffffff"));
  return m;
}
/** Ölflecken: dunkel, mit schillerndem Rand, damit man sie auf dunkler Straße sieht */
export const makeOil = (count) => pool(new THREE.PlaneGeometry(7.4, 7.4).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
  vertexShader: "varying vec2 v; varying float n; void main() { v = uv * 2. - 1.; n = float(gl_InstanceID); gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.); }",
  fragmentShader: `varying vec2 v; varying float n;
    void main() {
      float a = atan(v.y, v.x), r = length(v) / (.84 + .09 * sin(a * 3. + n) + .06 * sin(a * 7. - n * 2.));
      if (r > 1.) discard;
      vec3 film = .5 + .5 * cos(6.283 * (r * 1.7 + .12 * sin(a * 2.) + vec3(0., .33, .67)));
      vec3 c = mix(vec3(.02, .015, .035), film * .5, smoothstep(.55, .85, r) * smoothstep(1., .9, r) * .75);
      c += smoothstep(.2, .0, length(v - vec2(-.25, .3))) * .45;
      gl_FragColor = vec4(c, .94 * smoothstep(1., .93, r));
      #include <colorspace_fragment>
    }`,
}), count);

export function makeTrap() {
  const g = new THREE.Group();
  g.add(mesh(new THREE.SphereGeometry(0.62, 18, 12), DARK, 0, 0.8, 0));
  const ring = new THREE.Group();
  for (let i = 0; i < 3; i++) {
    const t = mesh(new THREE.TorusGeometry(1.05, 0.07, 8, 26, 4.6), glow(i === 1 ? "#ffb020" : "#ff3d6e", 2.4));
    t.rotation.set(i * 1.05, i * 2.1, 0);
    ring.add(t);
  }
  ring.position.y = 0.8;
  g.add(ring, mesh(new THREE.SphereGeometry(0.3, 12, 8), glow("#ff3d6e", 2.4), 0, 1.25, 0));
  g.userData.ring = ring;
  return g;
}
