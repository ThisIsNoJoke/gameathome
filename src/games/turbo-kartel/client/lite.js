// Gemeinsame Bausteine der Grafik: Rauschtextur, Farbkurve, Nebel und einfache Materialien.
// Leitgedanke: Was der Grafikchip für jeden Bildpunkt rechnen müsste, steht fertig in einer Textur,
// und nur was wirklich glänzt, bekommt die teure physikalische Beleuchtung.
import * as THREE from "three";

const SIZE = 512, PERIOD = 32; // Bildpunkte je Kante, Rauschzellen je Kante

/** Kachelbares Rauschen: Rot = einfach, Grün = fbm mit vier Stufen, Blau und Alpha = Gefälle von Grün (für Relief) */
function grainTexture() {
  let seed = 4711;
  const lattice = new Float32Array(65536).map(() => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646);
  const layer = (cells, shift) => {
    const out = new Float32Array(SIZE * SIZE), cell = SIZE / cells;
    const at = (a, b) => lattice[((b % cells) * 251 + (a % cells) + shift) & 65535];
    const ease = Float32Array.from({ length: cell }, (_, i) => { const u = i / cell; return u * u * (3 - 2 * u); });
    for (let j = 0; j < cells; j++) for (let i = 0; i < cells; i++) {
      const a = at(i, j), b = at(i + 1, j), c = at(i, j + 1), d = at(i + 1, j + 1);
      for (let y = 0; y < cell; y++) for (let x = 0, o = (j * cell + y) * SIZE + i * cell; x < cell; x++, o++) {
        const top = a + (b - a) * ease[x], low = c + (d - c) * ease[x];
        out[o] = top + (low - top) * ease[y];
      }
    }
    return out;
  };
  const [n0, n1, n2, n3] = [1, 2, 4, 8].map((f, i) => layer(PERIOD * f, i * 7919));
  const fbm = n0.map((v, i) => v * 0.5 + n1[i] * 0.25 + n2[i] * 0.125 + n3[i] * 0.0625 + 0.03);
  const data = new Uint8Array(SIZE * SIZE * 4), slope = SIZE / PERIOD / 2;
  for (let y = 0, o = 0, i = 0; y < SIZE; y++) for (let x = 0; x < SIZE; x++, o += 4, i++) {
    const dx = fbm[y * SIZE + ((x + 1) % SIZE)] - fbm[y * SIZE + ((x + SIZE - 1) % SIZE)];
    const dy = fbm[((y + 1) % SIZE) * SIZE + x] - fbm[((y + SIZE - 1) % SIZE) * SIZE + x];
    data[o] = n0[i] * 255;
    data[o + 1] = fbm[i] * 255;
    data[o + 2] = Math.max(0, Math.min(255, 127.5 + dx * slope * 63));
    data[o + 3] = Math.max(0, Math.min(255, 127.5 + dy * slope * 63));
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

/** Rauschen in GLSL; die Verkleinerungsstufen der Textur verhindern Flimmern in der Ferne */
export const NOISE = /* glsl */ `
  uniform sampler2D grain;
  vec4 grainAt(vec2 p){ return texture2D(grain, p / ${PERIOD}.); }
  float noise(vec2 p){ return grainAt(p).r; }
  float fbm(vec2 p){ return grainAt(p).g; }
  vec3 relief(vec4 g, float power){ return vec3(.5 - g.b, 0., .5 - g.a) * power; }
  float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
`;

/** Schluss jedes eigenen Shaders: Farbkurve und Farbraum wie bei allen anderen Materialien */
export const FINISH = "\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n";

/** Günstiges Spiegelbild: Himmelsverlauf, darunter der Boden. Die Farben gelten je Strecke. */
export const mirror = { skyLow: { value: new THREE.Color() }, skyMid: { value: new THREE.Color() }, skyGround: { value: new THREE.Color() } };
export const MIRROR = /* glsl */ `
  uniform vec3 skyLow, skyMid, skyGround;
  vec3 skyAt(vec3 d){ return mix(skyGround, mix(skyLow, skyMid, smoothstep(.02, .45, d.y)), smoothstep(-.06, .05, d.y)); }
`;

// Filmische Kurve je Farbkanal: kräftigere Farben und weniger Rechnung als ACES mit zwei Matrizen. Für jeden Bildpunkt
// fällig, deshalb steckt auch die Farbraumwandlung darin: Statt der Potenz genügt danach eine Wurzel (Abweichung unter 3 von 255).
THREE.ShaderChunk.colorspace_pars_fragment = THREE.ShaderChunk.colorspace_pars_fragment.replace(/(vec4 sRGBTransferOETF\(.*?\{)[^}]*\}/s, "$1 return vec4(sqrt(max(value.rgb, 0.)), value.a); }");
THREE.ShaderChunk.tonemapping_pars_fragment = THREE.ShaderChunk.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }", /* glsl */ `
  vec3 CustomToneMapping(vec3 c){
    c = max(c, 0.) * toneMappingExposure; float top = max(c.r, max(c.g, c.b));
    c = mix(c, vec3(top), .2 * top * top / (top * top + 9.)); // sehr Helles wird weißlich statt grell
    return clamp(c * (2.514 * c + .0054) / (c * (2.43 * c + .538) + .0922), 0., 1.);
  }`);
// Nebel vor statt nach der Farbkurve, damit er auf allen Stufen zum Himmel passt; zur Sonne hin wird er heller
THREE.ShaderChunk.opaque_fragment += /* glsl */ `
  #ifdef USE_FOG
    vec3 haze = fogColor;
    #ifdef TONE_MAPPING
      haze *= haze * (haze * .305306 + .682171) + .012523; // kommt hier schon als Bildschirmfarbe an
    #endif
    #if (defined(LAMBERT) || defined(PHONG) || defined(STANDARD)) && NUM_DIR_LIGHTS > 0
      float toSun = max(-dot(geometryViewDir, directionalLights[0].direction), 0.);
      haze *= 1. + toSun * toSun * toSun * .55;
    #endif
    gl_FragColor.rgb = mix(gl_FragColor.rgb, haze, 1. - exp(-fogDensity * fogDensity * vFogDepth * vFogDepth));
  #endif`;
THREE.ShaderChunk.fog_fragment = "";

const twins = new WeakMap(); // physikalisches Material -> einfaches
const origin = new WeakMap(); // und zurück

function simple(m) {
  let l = twins.get(m);
  if (l) return l;
  const shine = m.clearcoat > 0 || m.metalness >= 0.6;
  const options = {
    // Metall ohne Spiegelbild wirkt sonst zu hell
    color: m.color.clone().multiplyScalar(1 - m.metalness * 0.45), emissive: m.emissive, emissiveIntensity: m.emissiveIntensity,
    map: m.map, vertexColors: m.vertexColors, flatShading: m.flatShading, side: m.side, transparent: m.transparent, opacity: m.opacity,
    depthWrite: m.depthWrite, blending: m.blending, fog: m.fog,
  };
  l = shine ? new THREE.MeshPhongMaterial({ ...options, specular: "#8a8a8a", shininess: 60 }) : new THREE.MeshLambertMaterial(options);
  if (Object.hasOwn(m, "onBeforeCompile")) {
    l.onBeforeCompile = m.onBeforeCompile;
    l.defines = { LITE: 1 };
  }
  twins.set(m, l);
  origin.set(l, m);
  return l;
}

/** Mattes sieht mit einfacher Beleuchtung gleich aus. userData.simple: eigener Shader, der ohne auskommt */
const matte = (m) => m.userData.simple || (m.roughness >= 0.8 && m.metalness < 0.3);

/** level 0 = alles physikalisch, 1 = nur Glänzendes, 2 = nichts */
export function useLite(root, level) {
  root.traverse((o) => {
    const m = origin.get(o.material) ?? o.material;
    if (m?.isMeshStandardMaterial) o.material = level > 1 || (level && matte(m)) ? simple(m) : m;
  });
}

/** Material samt Gegenstück freigeben */
export function freeMaterial(m) {
  for (const x of [m, twins.get(m), origin.get(m)]) { x?.map?.dispose(); x?.dispose(); }
}
