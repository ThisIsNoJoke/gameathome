// Rennwagen, Traktoren und Pilot:innen, komplett prozedural modelliert.
// Alle Fahrzeuge zusammen brauchen nur eine Handvoll Zeichenaufrufe: Jedes Teil gibt es einmal, der Grafikchip
// zeichnet es für jeden Fahrer an seiner Stelle. Farbe, Glanz und Leuchten stehen an den Ecken der Formen.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { FINISH, MIRROR, mirror } from "./lite.js";
import { addRoadster } from "./roadster.js";
import { addTractor } from "./tractor.js";

/** Beschreibt eine Oberfläche. tint = 1 nimmt die Farbe des Fahrers an, glow = 1 leuchtet selbst, coat = Klarlack */
const look = (color, o = {}) => ({ color: new THREE.Color(color), rough: 0.5, metal: 0, coat: 0, glow: 0, tint: 0, alpha: 1, flat: false, ...o });
const std = (color, { roughness = 0.5, metalness = 0, flatShading = false, vertexColors = false } = {}) => look(color, { rough: roughness, metal: metalness, flat: flatShading, vertexColors });
const lamp = (color, power = 2, o = {}) => { const l = look(color, { glow: 1, ...o }); l.color.multiplyScalar(power); return l; };
const glow = (color, power) => lamp(color, power);
const PAINT = look("#ffffff", { rough: 0.38, metal: 0.05, coat: 1, tint: 1 });
const LIT = lamp("#ffffff", 1.7, { tint: 1 });
const DARK = std("#1b1e2b", { metalness: 0.6, roughness: 0.38 });
const CHROME = std("#c9d3e6", { metalness: 1, roughness: 0.18 });
const GLASS = look("#cfe8f2", { rough: 0.05, coat: 1, alpha: 0.3 });
const mesh = (g, m, x = 0, y = 0, z = 0) => {
  const o = new THREE.Mesh(g, m);
  o.position.set(x, y, z);
  return o;
};
const KIT = { paint: PAINT, lit: LIT, glass: GLASS, DARK, CHROME, std, glow, mesh };

/** Verschmilzt eine Gruppe zu einer Form; glass wählt die durchsichtigen Teile */
function fuse(group, glass = false) {
  const parts = [];
  group.updateMatrixWorld(true);
  const inverse = group.matrixWorld.clone().invert();
  group.traverse((o) => {
    const m = o.material;
    if (!o.isMesh || (m.alpha < 1) !== glass) return;
    let g = o.geometry.clone().applyMatrix4(new THREE.Matrix4().multiplyMatrices(inverse, o.matrixWorld));
    if (m.flat) { if (g.index) g = g.toNonIndexed(); g.computeVertexNormals(); }
    const n = g.attributes.position.count, own = m.vertexColors && g.attributes.color, out = new THREE.BufferGeometry();
    const color = new Float32Array(n * 4), skin = new Float32Array(n * 4), role = new Float32Array(n * 2);
    for (let i = 0; i < n; i++) {
      color.set([m.color.r * (own ? own.getX(i) : 1), m.color.g * (own ? own.getY(i) : 1), m.color.b * (own ? own.getZ(i) : 1), m.alpha], i * 4);
      skin.set([m.rough, m.metal, m.coat, m.glow], i * 4);
      role.set([m.tint, o.userData.wing ?? 0], i * 2);
    }
    out.setAttribute("position", g.attributes.position);
    out.setAttribute("normal", g.attributes.normal);
    out.setAttribute("color", new THREE.BufferAttribute(color, 4));
    out.setAttribute("aSkin", new THREE.BufferAttribute(skin, 4));
    out.setAttribute("aRole", new THREE.BufferAttribute(role, 2));
    out.setIndex(g.index ?? Array.from({ length: n }, (_, i) => i));
    parts.push(out);
  });
  return parts.length ? mergeGeometries(parts) : null;
}

/** Ein Material für alles am Fahrzeug, physikalisch oder (über lite.js) einfach mit gerechnetem Himmelsspiegel */
function coachwork({ clock, shade, env }, glass) {
  const m = new THREE.MeshPhysicalMaterial({ vertexColors: true, clearcoat: 1, clearcoatRoughness: 0.06, envMap: env, envMapIntensity: 0.55, transparent: glass, depthWrite: !glass });
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, mirror, shade, { time: clock });
    sh.vertexShader = sh.vertexShader.replace("#include <common>", `#include <common>
        attribute vec4 aSkin; attribute vec2 aRole; varying vec4 vSkin; varying float vDim; uniform float time; uniform sampler2D shadeMap; uniform vec4 shadeBox;`)
      .replace("#include <color_vertex>", `vColor = color; vSkin = aSkin;
        #ifdef USE_INSTANCING_COLOR
          vColor.rgb *= mix(vec3(1.), instanceColor, aRole.x);
        #endif
        vDim = 1.;
        #ifdef USE_INSTANCING
          vDim = 1. - .55 * textureLod(shadeMap, (instanceMatrix[3].xz - shadeBox.xy) * shadeBox.zw, 2.).r; // unter Bäumen dunkler
        #endif`)
      .replace("#include <begin_vertex>", `#include <begin_vertex>
        if (aRole.y != 0.) { float a = aRole.y * sin(time * 22.) * .35; vec2 o = vec2(aRole.y * .55, -.32), q = position.xz - o; transformed.xz = o + vec2(q.x * cos(a) + q.y * sin(a), q.y * cos(a) - q.x * sin(a)); }`);
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", `#include <common>\nvarying vec4 vSkin; varying float vDim; ${MIRROR}`)
      .replace("#include <color_fragment>", "#include <color_fragment>\ndiffuseColor.rgb *= (1. - vSkin.w) * vDim;")
      .replace("#include <roughnessmap_fragment>", "float roughnessFactor = vSkin.x;")
      .replace("#include <metalnessmap_fragment>", "float metalnessFactor = vSkin.y;")
      .replace("#include <specularmap_fragment>", "float specularStrength = max(vSkin.y, vSkin.z) * vDim;")
      .replace("#include <lights_physical_fragment>", "#include <lights_physical_fragment>\nmaterial.clearcoat = vSkin.z * vDim;")
      .replace("#include <emissivemap_fragment>", "totalEmissiveRadiance += vColor.rgb * vSkin.w;")
      .replace("#include <opaque_fragment>", `
        #ifdef LITE
          vec3 back = (vec4(reflect(-geometryViewDir, normal), 0.) * viewMatrix).xyz; float edge = 1. - max(dot(geometryViewDir, normal), 0.); edge *= edge;
          outgoingLight = mix(outgoingLight, skyAt(back) * mix(vec3(1.), vColor.rgb, vSkin.y), max(vSkin.y * .7, vSkin.z * (.07 + .55 * edge * edge)) * vDim * (1. - vSkin.w));
        #endif
        #include <opaque_fragment>`);
  };
  return m;
}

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
  function pixel() { // Würfelkopf-Roboter mit Bildschirmgesicht
    const g = new THREE.Group();
    g.add(mesh(new RoundedBoxGeometry(0.62, 0.4, 0.42, 3, 0.1), CHROME, 0, 0.1, 0));
    g.add(mesh(new RoundedBoxGeometry(0.86, 0.68, 0.66, 4, 0.14), std("#eef2ff", { roughness: 0.3 }), 0, 0.66, 0));
    g.add(mesh(new RoundedBoxGeometry(0.68, 0.48, 0.1, 3, 0.05), std("#070a16", { roughness: 0.08 }), 0, 0.66, 0.32));
    const lit = lamp("#ffffff", 2.2, { tint: 1 });
    for (const x of [-0.17, 0.17]) g.add(mesh(new THREE.BoxGeometry(0.1, 0.17, 0.02), lit, x, 0.71, 0.38));
    g.add(mesh(new THREE.BoxGeometry(0.22, 0.045, 0.02), lit, 0, 0.53, 0.38));
    g.add(mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.35), DARK, 0.2, 1.15, 0), mesh(new THREE.SphereGeometry(0.075, 12, 8), lit, 0.2, 1.35, 0));
    return g;
  },
  function knolle() { // Rübenwesen mit Blattschopf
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
    g.add(mesh(new THREE.TorusGeometry(0.42, 0.075, 8, 22).rotateX(Math.PI / 2), look("#ffffff", { tint: 1 }), 0, 0.2, 0));
    return g;
  },
  function qualle() { // Leuchtqualle unter Glas
    const g = new THREE.Group();
    const skin = look("#ffffff", { tint: 1, rough: 0.15, coat: 1, glow: 0.35, alpha: 0.8 });
    g.add(mesh(new THREE.SphereGeometry(0.5, 24, 14, 0, 6.3, 0, 1.75), skin, 0, 0.6, 0));
    g.add(mesh(new THREE.SphereGeometry(0.2, 14, 10), glow("#fff3c4", 1.3), 0, 0.72, -0.08));
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * 6.28;
      g.add(mesh(new THREE.CapsuleGeometry(0.05, 0.42, 3, 6), skin, Math.sin(a) * 0.32, 0.28, Math.cos(a) * 0.32));
    }
    eyes(g, 0.62, 0.45, 0.17, 1.1);
    const dome = look("#dff6ff", { rough: 0.05, coat: 1, alpha: 0.16 });
    g.add(mesh(new THREE.SphereGeometry(0.74, 24, 16), dome, 0, 0.58, 0));
    return g;
  },
  function motte() { // flauschige Motte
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
      const w = mesh(wing, look("#ffffff", { rough: 0.6, tint: 1 }), s * 0.55, 0.5, -0.32);
      w.rotation.set(0.2, s * 0.5, -s * 0.7);
      w.userData.wing = s;
      const ant = mesh(new THREE.ConeGeometry(0.075, 0.6, 5).translate(0, 0.3, 0), std("#8a5f49"), s * 0.15, 1.08, 0.05);
      ant.rotation.set(0.35, 0, -s * 0.5);
      g.add(w, ant);
    }
    return g;
  },
  function brocken() { // Felsgolem mit Glutadern
    const g = new THREE.Group();
    const rock = std("#6e7389", { roughness: 0.9, flatShading: true });
    g.add(mesh(new THREE.DodecahedronGeometry(0.46), rock, 0, 0.12, 0));
    const head = mesh(new THREE.DodecahedronGeometry(0.44), rock, 0, 0.76, 0.04);
    head.scale.set(1.15, 0.9, 1);
    g.add(head, mesh(new THREE.BoxGeometry(0.78, 0.15, 0.26), std("#52566b", { flatShading: true }), 0, 0.93, 0.32));
    const lit = lamp("#ffffff", 2.6, { tint: 1 });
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
  return s;
}

/** Schatten unter dem Fahrzeug und, auf dunklen Strecken, Unterbodenlicht: alle in einem Zeichenaufruf */
const FLOOR = (neon) => new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, premultipliedAlpha: true, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3,
  vertexShader: `varying vec2 v; varying vec3 c; void main(){ v = position.xz; c = instanceColor; 
    vec4 m = modelViewMatrix * instanceMatrix * vec4(position, 1.); m.xyz *= .975; gl_Position = projectionMatrix * m; }`, // etwas näher ans Auge: verschwindet nicht in Kuppen
  fragmentShader: `varying vec2 v; varying vec3 c;
    void main(){ float d = length(max(abs(v) - vec2(.62, 1.7), 0.)), dark = .64 * smoothstep(.85, .05, d), halo = ${neon.toFixed(2)} * smoothstep(1.7, .1, d);
      gl_FragColor = vec4((c + .06) * halo * halo, 1.);${FINISH} gl_FragColor.a = dark; }`,
});
/** Weiche Flamme: zum Rand und zur Spitze hin durchsichtig, innen heller */
const FIRE = () => new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
  vertexShader: `varying vec3 n, e, c; varying float t; void main(){ mat4 k = modelViewMatrix * instanceMatrix; vec4 m = k * vec4(position, 1.); t = -position.z; c = instanceColor; e = normalize(-m.xyz); n = normalize(mat3(k) * vec3(normal.xy, 0.)); gl_Position = projectionMatrix * m; }`,
  fragmentShader: `varying vec3 n, e, c; varying float t;
    void main(){ float core = abs(dot(normalize(n), normalize(e))), fade = 1. - t; fade *= fade; core *= core;
      gl_FragColor = vec4(mix(c, vec3(1.), core * core * fade * .8) * core * fade * 2.4, 1.);${FINISH} }`,
});
const PLUME = new THREE.ConeGeometry(0.25, 1, 12, 5, true).rotateX(-Math.PI / 2).translate(0, 0, -0.5);
const SHIELD = () => new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { time: { value: 0 } },
  vertexShader: `varying vec3 n, e, p, c; void main(){ vec4 m = modelViewMatrix * instanceMatrix * vec4(position, 1.); p = position; c = instanceColor; n = normalize(normalMatrix * mat3(instanceMatrix) * normal); e = normalize(-m.xyz); gl_Position = projectionMatrix * m; }`,
  fragmentShader: `varying vec3 n, e, p, c; uniform float time;
    void main(){ float f = pow(1. - abs(dot(normalize(n), normalize(e))), 2.2); float b = smoothstep(.9, 1., sin(p.y * 7. - time * 6.)); gl_FragColor = vec4(c * (f * 1.6 + b * .22 + .05), 1.);${FINISH} }`,
});

/** Viele gleiche Dinge in einem Zeichenaufruf, jedes mit eigener Lage und Farbe */
function pool(geometry, material, count) {
  const m = new THREE.InstancedMesh(geometry, material, count);
  m.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(count * 3).fill(1), 3);
  m.frustumCulled = m.visible = false;
  m.count = 0;
  return m;
}
const WHITE = new THREE.Color("#ffffff");
function put(m, matrix, color = WHITE) {
  if (m.count >= m.instanceMatrix.count) return;
  matrix.toArray(m.instanceMatrix.array, m.count * 16);
  color.toArray(m.instanceColor.array, m.count++ * 3);
}
function flush(m) {
  m.visible = m.count > 0;
  if (m.visible) m.instanceMatrix.needsUpdate = m.instanceColor.needsUpdate = true;
}

const SEATS = 12; // so viele Fahrer passen höchstens ins Bild
const part = new THREE.Object3D(), spot = new THREE.Matrix4();
part.rotation.order = "YXZ";

/** Alle Fahrzeuge eines Rennens. kind: "car" oder "tractor", night: Unterbodenlicht und leuchtende Felgen */
export class Fleet {
  constructor(kind, world, { night = false }) {
    this.tractor = kind === "tractor";
    this.group = new THREE.Group();
    const solid = coachwork(world, false), clear = coachwork(world, true);
    const add = (model) => [[fuse(model), solid], [fuse(model, true), clear]].filter(([g]) => g).map(([g, m]) => { const p = pool(g, m, SEATS); p.castShadow = m === solid; this.group.add(p); return p; });
    const body = new THREE.Group();
    this.wheels = (this.tractor ? addTractor : addRoadster)(body, { ...KIT, night });
    this.body = add(body);
    const tyres = new Map(); // gleiche Räder teilen sich eine Form
    for (const w of this.wheels) {
      if (!tyres.has(w.model)) { const p = pool(fuse(w.model), solid, SEATS * this.wheels.length); p.castShadow = true; this.group.add(p); tyres.set(w.model, [p]); }
      w.pools = tyres.get(w.model);
    }
    this.pilots = PILOTS.map((make) => add(make()));
    this.floor = pool(new THREE.PlaneGeometry(5.6, 7.6).rotateX(-Math.PI / 2).translate(0, 0.04, 0), FLOOR(night ? 0.62 : 0), SEATS);
    this.fire = pool(PLUME, FIRE(), SEATS * 2);
    this.shields = pool(new THREE.SphereGeometry(2.35, 32, 20), SHIELD(), SEATS);
    this.group.add(this.floor, this.fire, this.shields);
    this.all = this.group.children.slice(); // Namensschilder kommen erst später dazu
    this.exhaust = this.tractor ? [[0.36, 2.2, 1.2, 1]] : [[-0.3, 0.4, -2.28, 0], [0.3, 0.4, -2.28, 0]];
  }

  rider(k) {
    const root = new THREE.Object3D(), body = new THREE.Object3D(), label = labelSprite(k.name, k.color);
    root.rotation.order = body.rotation.order = "YXZ"; // root: Ort, Fahrtrichtung, Fahrbahnneigung; body: Querstehen, Rolle, Schleudern
    this.group.add(label);
    return {
      key: riderKey(k), root, body, label, tint: new THREE.Color(k.color), under: new THREE.Object3D(), at: new THREE.Matrix4(), seat: new THREE.Matrix4(), hubs: this.wheels.map(() => new THREE.Matrix4()),
      turn: 0, lean: 0, dive: 0, yaw: 0, pitch: 0, roll: 0, flame: 0, trickAt: -9, phase: Math.random() * 6,
      dispose() { label.material.map.dispose(); label.material.dispose(); label.removeFromParent(); },
    };
  }

  /** Lage aller Teile aus root, body, lean und dive berechnen; einmal je Bild und Fahrer */
  pose(r, k, time) {
    const seat = this.tractor ? [0, 1.08, -0.55] : [0, 0.72, -0.36];
    r.root.updateMatrix();
    r.body.updateMatrix();
    spot.multiplyMatrices(r.root.matrix, r.body.matrix);
    this.wheels.forEach((w, i) => {
      part.position.set(w.x, w.r, w.z);
      part.rotation.set(r.turn / w.r, w.front ? -k.steer * 0.4 + k.drift * 0.3 : 0, 0);
      part.scale.setScalar(1);
      part.updateMatrix();
      r.hubs[i].multiplyMatrices(spot, part.matrix);
    });
    // Der Aufbau federt über den Rädern
    part.position.set(0, 0, 0);
    part.rotation.set(r.dive, 0, r.lean);
    part.updateMatrix();
    r.at.multiplyMatrices(spot, part.matrix);
    part.position.set(...seat);
    part.rotation.set(Math.sin(time * 9 + r.phase) * 0.025, -k.steer * 0.35, k.steer * 0.12);
    part.scale.setScalar(0.8);
    part.updateMatrix();
    r.seat.multiplyMatrices(r.at, part.matrix);
    r.label.position.set(r.root.position.x, r.root.position.y + (this.tractor ? 3.6 : 3.1), r.root.position.z);
  }

  /** Fahrzeuge samt Schatten, Auspuffflammen und Schild eintragen; hidden = Fahrer, die dieser Ansicht zu nah vor der Linse sind */
  fill(riders, hidden, time) {
    for (const m of this.all) m.count = 0;
    this.shields.material.uniforms.time.value = time;
    for (const [id, r] of riders) {
      if (hidden.has(id)) continue;
      put(this.floor, r.under.matrix, r.tint);
      if (r.shield) { part.position.set(0, 0.7, 0); part.rotation.set(0, 0, 0); part.scale.setScalar(1); part.updateMatrix(); put(this.shields, spot.multiplyMatrices(r.at, part.matrix), r.tint); }
      if (r.blink) continue;
      for (const m of this.body) put(m, r.at, r.tint);
      for (const m of this.pilots[r.k.pilot]) put(m, r.seat, r.tint);
      this.wheels.forEach((w, i) => { for (const m of w.pools) put(m, r.hubs[i], r.tint); });
      if (r.flame > 0.03) for (const [x, y, z, up] of this.exhaust) {
        part.position.set(x, y, z);
        part.rotation.set(up ? Math.PI / 2 - 0.5 : 0, 0, 0);
        part.scale.set(0.62, 0.62, r.flame * (0.8 + Math.random() * 0.4));
        part.updateMatrix();
        put(this.fire, spot.multiplyMatrices(r.at, part.matrix), r.fire);
      }
    }
    for (const m of this.all) flush(m);
  }
}
export const riderKey = (k) => `${k.color}|${k.pilot}|${k.name}`;

/** Ölflecken: dunkel, mit schillerndem Rand, damit man sie auf dunkler Straße sieht */
const makeOil = (count) => pool(new THREE.PlaneGeometry(7.4, 7.4).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({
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
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,
}), count);

/** Bolzen, Ölflecken und Magnetfallen: je ein bis zwei Zeichenaufrufe für alle */
export class Weapons {
  constructor(world) {
    this.group = new THREE.Group();
    this.bolts = pool(new THREE.IcosahedronGeometry(0.36, 2).scale(1, 1, 1.5), new THREE.MeshBasicMaterial(), 24);
    this.tails = pool(PLUME, FIRE(), 24);
    this.oil = makeOil(24);
    const core = new THREE.Group(), ring = new THREE.Group();
    core.add(mesh(new THREE.SphereGeometry(0.62, 18, 12), DARK), mesh(new THREE.SphereGeometry(0.3, 12, 8), glow("#ff3d6e", 2.4), 0, 0.45, 0));
    for (let i = 0; i < 3; i++) {
      const t = mesh(new THREE.TorusGeometry(1.05, 0.07, 8, 26, 4.6), glow(i === 1 ? "#ffb020" : "#ff3d6e", 2.4));
      t.rotation.set(i * 1.05, i * 2.1, 0);
      ring.add(t);
    }
    const skin = coachwork(world, false);
    this.cores = pool(fuse(core), skin, 24);
    this.rings = pool(fuse(ring), skin, 24);
    this.all = [this.bolts, this.tails, this.oil, this.cores, this.rings];
    this.group.add(...this.all);
    this.hot = new THREE.Color();
  }

  /** onOil liefert die Neigung der Fahrbahn unter einem Ölfleck */
  draw(bolts, traps, time, slopeAt) {
    for (const m of this.all) m.count = 0;
    const lay = (m, color) => { part.updateMatrix(); put(m, part.matrix, color); };
    for (const o of bolts.values()) {
      part.position.set(o.x, o.y, o.z);
      part.rotation.set(0, o.h, 0);
      part.scale.setScalar(1);
      lay(this.bolts, this.hot.set(o.c ?? "#ffd166").lerp(WHITE, 0.55).multiplyScalar(2.2));
      part.scale.set(2.6, 2.6, 5.4 + Math.sin(time * 50 + o.id) * 0.6);
      lay(this.tails, this.hot.set(o.c ?? "#ffd166"));
    }
    for (const o of traps) {
      part.scale.setScalar(1);
      if (o.s === undefined) {
        part.position.set(o.x, o.y + 0.8, o.z);
        part.rotation.set(0, 0, 0);
        lay(this.cores);
        part.rotation.set(time * 1.7, time * 2.3, 0);
        lay(this.rings);
      } else {
        const g = slopeAt(o.s);
        part.position.set(o.x, o.y + 0.07, o.z);
        part.rotation.set(-Math.atan(g.slope), g.h, -Math.atan(g.bank));
        lay(this.oil);
      }
    }
    for (const m of this.all) flush(m);
  }
}
