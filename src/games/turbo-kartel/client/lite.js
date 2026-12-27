// Sparsames Rendering für Fernseher: einfache Beleuchtung statt physikalischer, Rauschmuster aus einer
// fertigen Textur statt pro Bildpunkt gerechnet. Die Formen und Farben bleiben dieselben.
import * as THREE from "three";

const SIZE = 512, PERIOD = 32; // Bildpunkte je Kante, Rauschzellen je Kante

/** Kachelbares Rauschen: Rot = einfach, Grün = fbm mit vier Stufen, Blau = fbm mit drei Stufen (Gelände) */
function grainTexture() {
  let seed = 4711;
  const lattice = new Float32Array(65536).map(() => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646);
  const value = (x, y, cells, shift) => {
    const i = Math.floor(x), j = Math.floor(y);
    let u = x - i, v = y - j;
    u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v);
    const at = (a, b) => lattice[((b % cells) * 251 + (a % cells) + shift) & 65535];
    const top = at(i, j) + (at(i + 1, j) - at(i, j)) * u, low = at(i, j + 1) + (at(i + 1, j + 1) - at(i, j + 1)) * u;
    return top + (low - top) * v;
  };
  const data = new Uint8Array(SIZE * SIZE * 4);
  for (let y = 0, o = 0; y < SIZE; y++) for (let x = 0; x < SIZE; x++, o += 4) {
    const px = (x / SIZE) * PERIOD, py = (y / SIZE) * PERIOD;
    const n = [1, 2, 4, 8].map((f, i) => value(px * f, py * f, PERIOD * f, i * 7919));
    data[o] = n[0] * 255;
    data[o + 1] = (n[0] * 0.5 + n[1] * 0.25 + n[2] * 0.125 + n[3] * 0.0625 + 0.03) * 255;
    data[o + 2] = (n[0] * 0.5 + n[1] * 0.3 + n[2] * 0.2) * 255;
    data[o + 3] = 255;
  }
  const t = new THREE.DataTexture(data, SIZE, SIZE, THREE.RGBAFormat);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.magFilter = THREE.LinearFilter;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  t.needsUpdate = true;
  return t;
}
export const grain = { value: grainTexture() };

/** Zugriff in GLSL; gilt nur in Shadern mit #define LITE */
export const GRAIN = `uniform sampler2D grain; vec3 grainAt(vec2 p){ return texture2D(grain, p / ${PERIOD}.).rgb; }`;

const twins = new WeakMap(); // physikalisches Material -> einfaches
const origin = new WeakMap(); // und zurück

function simple(m) {
  const shine = m.clearcoat > 0 || m.metalness >= 0.6;
  const options = {
    // Metall ohne Spiegelbild wirkt sonst zu hell
    color: m.color.clone().multiplyScalar(1 - m.metalness * 0.45), emissive: m.emissive, emissiveIntensity: m.emissiveIntensity,
    map: m.map, vertexColors: m.vertexColors, flatShading: m.flatShading, side: m.side, transparent: m.transparent, opacity: m.opacity,
    depthWrite: m.depthWrite, blending: m.blending, fog: m.fog,
  };
  const l = shine ? new THREE.MeshPhongMaterial({ ...options, specular: "#8a8a8a", shininess: 60 }) : new THREE.MeshLambertMaterial(options);
  if (Object.hasOwn(m, "onBeforeCompile")) {
    l.onBeforeCompile = m.onBeforeCompile;
    l.defines = { LITE: 1 };
  }
  return l;
}

/** Tauscht alle Materialien unter root gegen die einfachen (on) oder zurück */
export function useLite(root, on) {
  root.traverse((o) => {
    const m = o.material;
    if (!m) return;
    if (on && m.isMeshStandardMaterial) {
      let l = twins.get(m);
      if (!l) { twins.set(m, (l = simple(m))); origin.set(l, m); }
      o.material = l;
    } else if (!on && origin.has(m)) o.material = origin.get(m);
    else if (m.isShaderMaterial && m.uniforms.grain && Boolean(m.defines.LITE) !== on) {
      if (on) m.defines.LITE = 1; else delete m.defines.LITE;
      m.needsUpdate = true;
    }
  });
}

/** Material samt Gegenstück freigeben */
export function freeMaterial(m) {
  for (const x of [m, twins.get(m), origin.get(m)]) { x?.map?.dispose(); x?.dispose(); }
}
