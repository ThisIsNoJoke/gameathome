// Baut die 3D-Welt einer Strecke: Himmel, Wolkenmeer, Fahrbahn, Kulisse.
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { inRange, pointAt } from "../track";
import { buildFarm } from "./farm.js";
import { buildForest, driftingFlakes } from "./forest.js";
import { FINISH, freeMaterial, grain, MIRROR, mirror, NOISE, useLite } from "./lite.js";
import { buildCanyon, buildCrater, buildReef } from "./scenery.js";
import { bakeShade, makeShade, SHADE } from "./shade.js";

/** Horizontaler Abstand und Höhe des nächsten Streckenpunkts */
function nearest(t, x, z) {
  let best = Infinity, y = 0;
  for (let i = 0; i < t.x.length; i += 2) {
    const q = (t.x[i] - x) ** 2 + (t.z[i] - z) ** 2;
    if (q < best) { best = q; y = t.y[i]; }
  }
  return { dist: Math.sqrt(best), y };
}

/** Fester Zufall: die Kulisse sieht auf jedem Bildschirm gleich aus */
function seeded(seed) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
}

export const THEMES = {
  daemmerung: {
    top: "#28245e", mid: "#a8486f", low: "#ff9d5c", fog: "#d67f78", fogDensity: 0.0021,
    sun: [-0.55, 0.2, 0.8], sunColor: "#ffd9a0", sunPower: 3.2, ambient: ["#b79cf0", "#6b3a4c", 1.5],
    stars: 0.35, aurora: 0, clouds: 1, sea: 0, seaA: "#7a3f72", seaB: "#ffb98a",
    road: "#3a3150", roadAlt: "#463a60", neonL: "#ff7a3d", neonR: "#ffd166", rail: "#ff9d5c", slab: "#2a2138",
    bloom: 0.42, exposure: 1.0,
  },
  neon: {
    top: "#04030d", mid: "#1c0f45", low: "#7a1f7e", fog: "#2a1350", fogDensity: 0.003,
    sun: [0.4, 0.55, -0.6], sunColor: "#9db4ff", sunPower: 1.5, ambient: ["#5a4bd0", "#1a0f30", 1.7],
    stars: 0.8, aurora: 0, clouds: 0.35, sea: 1, seaA: "#070a1e", seaB: "#c026d3",
    road: "#141627", roadAlt: "#1b1e36", neonL: "#22d3ee", neonR: "#f0359c", rail: "#22d3ee", slab: "#10111f",
    bloom: 0.42, exposure: 1.05,
  },
  polar: {
    top: "#030f24", mid: "#0f3350", low: "#5fa5b5", fog: "#6fa9bb", fogDensity: 0.0023,
    sun: [0.65, 0.35, 0.5], sunColor: "#e3f1ff", sunPower: 2.3, ambient: ["#a5dcff", "#41607c", 1.5],
    stars: 1, aurora: 1, clouds: 0.3, sea: 2, seaA: "#0a3148", seaB: "#cfeef5",
    road: "#33506b", roadAlt: "#3d5e7c", neonL: "#5eead4", neonR: "#a78bfa", rail: "#5eead4", slab: "#25394f",
    bloom: 0.42, exposure: 1.0,
  },
  // country: Landstraße mit Leitplanken statt Leuchtpiste; dust: was die Räder aufwirbeln
  wald: {
    country: true, leaves: true, dust: ["#a8400f", "#a86a10"],
    top: "#2c6bb0", mid: "#94bccb", low: "#ffdf9e", fog: "#dcc592", fogDensity: 0.0042,
    sun: [-0.6, 0.34, 0.62], sunColor: "#ffdca0", sunPower: 4, ambient: ["#cfdcf0", "#6b5a30", 1.35],
    stars: 0, aurora: 0, clouds: 0.8, sea: null, seaA: "#000", seaB: "#000",
    road: "#45474a", roadAlt: "#4b4c4e", neonL: "#e9e6da", neonR: "#e9e6da", rail: "#b9bfc4", slab: "#5b5348",
    bloom: 0.26, exposure: 0.95,
  },
  schlucht: {
    country: true, dust: ["#c98a55", "#a5623a"],
    top: "#1565a6", mid: "#5caac6", low: "#ffd9a8", fog: "#e8b98c", fogDensity: 0.0029,
    sun: [0.62, 0.42, 0.5], sunColor: "#ffe0b0", sunPower: 4.4, ambient: ["#bcd9f0", "#9a5230", 1.35],
    stars: 0, aurora: 0, clouds: 0.35, sea: null, seaA: "#000", seaB: "#000",
    road: "#54474a", roadAlt: "#5a4c4d", neonL: "#f3e6cf", neonR: "#f3e6cf", rail: "#a87b5e", slab: "#7b4630",
    bloom: 0.22, exposure: 0.92,
  },
  // tractor: alle fahren Traktor; fence: Holzzaun statt Leitplanke
  hof: {
    country: true, tractor: true, fence: true, dust: ["#8a6a2c", "#6f4a24"],
    top: "#1a66c0", mid: "#68ade0", low: "#dcecea", fog: "#cfe3d8", fogDensity: 0.0031,
    sun: [-0.5, 0.55, 0.6], sunColor: "#fff0c8", sunPower: 3.7, ambient: ["#cfe6fa", "#6f7a35", 1.45],
    stars: 0, aurora: 0, clouds: 0.95, sea: null, seaA: "#000", seaB: "#000",
    road: "#4a4a4a", roadAlt: "#505050", neonL: "#f1ede0", neonR: "#f1ede0", rail: "#a87f52", slab: "#6b4d30",
    bloom: 0.2, exposure: 0.95,
  },
  riff: {
    top: "#8fe8ee", mid: "#1f8fae", low: "#0a4a6e", fog: "#0e5c7c", fogDensity: 0.0062,
    sun: [0.25, 0.9, 0.35], sunColor: "#d9fff2", sunPower: 1.9, ambient: ["#7fd6e6", "#1d5a63", 1.25],
    stars: 0, aurora: 0, clouds: 0, sea: null, seaA: "#000", seaB: "#000",
    road: "#1d4a5c", roadAlt: "#245a6b", neonL: "#6ff7dc", neonR: "#ff9ec7", rail: "#6ff7dc", slab: "#173a49",
    bloom: 0.5, exposure: 1.0,
  },
  krater: {
    top: "#0c0709", mid: "#2f1216", low: "#a5330f", fog: "#4a1a14", fogDensity: 0.0032,
    sun: [0.6, 0.45, -0.6], sunColor: "#ffb27a", sunPower: 2.4, ambient: ["#8a5a5e", "#c2410c", 1.5],
    stars: 0.25, aurora: 0, clouds: 0.7, sea: 3, seaY: -11, seaA: "#1a0b09", seaB: "#ff5a12",
    road: "#2b2629", roadAlt: "#343034", neonL: "#ffb020", neonR: "#ff4a1c", rail: "#ff7a1c", slab: "#1d191b",
    bloom: 0.55, exposure: 1.05,
  },
};

const col = (c) => new THREE.Color(c);
/** Leuchtfarbe über 1.0, damit der Bloom greift */
export const glow = (c, power = 2) => new THREE.MeshBasicMaterial({ color: col(c).multiplyScalar(power) });

function makeSky(th) {
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: {
      grain, time: { value: 0 }, top: { value: col(th.top) }, mid: { value: col(th.mid) }, low: { value: col(th.low) },
      sun: { value: new THREE.Vector3(...th.sun).normalize() }, sunColor: { value: col(th.sunColor) },
      stars: { value: th.stars }, aurora: { value: th.aurora }, clouds: { value: th.clouds },
    },
    vertexShader: `varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); gl_Position.z = gl_Position.w * .999999; }`,
    fragmentShader: NOISE + /* glsl */ `
      varying vec3 vDir; uniform float time, stars, aurora, clouds; uniform vec3 top, mid, low, sun, sunColor;
      void main(){
        vec3 d = normalize(vDir); float y = max(d.y, 0.);
        vec3 c = mix(low, mid, smoothstep(0., .22, y)); c = mix(c, top, smoothstep(.15, .7, y));
        float sd = max(dot(d, sun), 0.);
        c += sunColor * (pow(sd, 6.) * .16 + pow(sd, 60.) * .4 + smoothstep(.9985, .9992, sd) * 1.6);
        vec2 suv = vec2(atan(d.x, d.z) * 60., d.y * 95.); vec2 cell = floor(suv);
        float r = hash(cell); float tw = .6 + .4 * sin(time * 2. + r * 90.);
        c += stars * tw * step(.965, r) * smoothstep(.32, .0, length(fract(suv) - .5)) * smoothstep(.12, .5, y) * 1.4;
        if (clouds > 0.) { vec2 cuv = d.xz / (d.y + .16) * .9 + time * .006;
          float n = smoothstep(.48, .85, fbm(cuv * 1.7)); float lit = fbm(cuv * 1.7 + sun.xz * .25);
          c = mix(c, mix(low * 1.05, sunColor, clamp((n - lit) * 1.2 + .3, 0., 1.)), n * clouds * smoothstep(.02, .2, y) * .7); }
        if (aurora > 0.) { vec2 ring = normalize(d.xz + 1e-5); // im Kreis gelesen, sonst reißt das Band an einer Stelle
          for (int i = 0; i < 3; i++) { float f = float(i);
            float wave = fbm(ring * 2.1 + vec2(f * 5., time * .05 + f)) * .5 + .12 + f * .1;
            float band = smoothstep(wave - .015, wave, y) * exp(-(y - wave) * 7.);
            float rays = .45 + .55 * noise(ring * 40. + vec2(f * 9., time * .35));
            c += mix(vec3(.12, 1., .62), vec3(.6, .25, 1.), clamp((y - wave) * 4. + f * .2, 0., 1.)) * band * rays * .75; } }
        gl_FragColor = vec4(c, 1.);${FINISH}
        gl_FragColor.rgb += (hash(gl_FragCoord.xy * .37) - .5) / 255.;
      }`,
  });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(1000, 48, 24), mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = 10; // zuletzt und ganz hinten: nur rechnen, wo wirklich Himmel zu sehen ist
  return mesh;
}

function makeSea(th, cx, cz) {
  const mat = new THREE.ShaderMaterial({
    fog: false,
    uniforms: {
      grain, time: { value: 0 }, a: { value: col(th.seaA) }, b: { value: col(th.seaB) }, fogC: { value: col(th.fog) },
      dens: { value: th.fogDensity }, sun: { value: new THREE.Vector3(...th.sun).normalize() }, sunColor: { value: col(th.sunColor) },
    },
    vertexShader: `varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `#define MODE ${th.sea ?? 0}\n` + NOISE + /* glsl */ `
      varying vec3 vW; uniform float time, dens; uniform vec3 a, b, fogC, sun, sunColor;
      void main(){
        vec2 p = vW.xz; vec3 c; vec3 view = normalize(cameraPosition - vW);
        #if MODE == 0
          vec2 q = p * .011 + vec2(time * .012, time * .004);
          float w = fbm(q + fbm(q * 1.6 + time * .01)); float w2 = fbm(q + sun.xz * .12 + fbm(q * 1.6 + time * .01));
          c = mix(a, b, smoothstep(.25, .75, w)); c += sunColor * clamp((w - w2) * 2.2, 0., 1.) * .8;
        #elif MODE == 1
          float e = .8; vec2 q = p * .09;
          float h0 = fbm(q + time * .25), hx = fbm(q + vec2(e, 0) * .3 + time * .25), hz = fbm(q + vec2(0, e) * .3 + time * .25);
          vec3 n = normalize(vec3((h0 - hx) * 1.1, 1., (h0 - hz) * 1.1)); vec3 r = reflect(-view, n);
          float f = pow(1. - max(dot(view, n), 0.), 3.);
          c = a + b * f * .5; float streak = pow(noise(vec2(r.x * 14., r.z * 3.)), 5.);
          c += mix(vec3(.05, .8, 1.), vec3(1., .15, .7), noise(p * .012)) * streak * f * 1.6;
          c += sunColor * pow(max(dot(r, sun), 0.), 90.) * .8;
        #elif MODE == 3
          vec2 q = p * .03 + vec2(time * .012, time * .02); float w = fbm(q + fbm(q * 1.5 - time * .015));
          float vein = 1. - smoothstep(.0, .09, abs(w - .47)); float pool = smoothstep(.56, .72, w);
          c = a * (.6 + fbm(p * .3)) + b * .10; c += b * (vein * 2.6 + pool * 2.) * (.8 + .2 * sin(time + p.x * .05)); c += vec3(1., .75, .25) * pow(vein, 5.) * .9;
        #else
          vec2 q = p * .035; float w = fbm(q * .8 + time * .008); float crack = abs(fbm(q * 1.9) - .5);
          float ice = smoothstep(.44, .5, w);
          c = mix(a + vec3(0., .12, .1) * fbm(q * 3. + time * .1), b * (.72 + .3 * fbm(q * 5.)), ice);
          c = mix(c, a * 1.7, ice * (1. - smoothstep(.0, .018, crack)) * .7);
        #endif
        float dist = length(cameraPosition - vW); float fg = 1. - exp(-dens * dens * dist * dist * .8);
        gl_FragColor = vec4(mix(c, fogC, clamp(fg, 0., 1.) * ${th.sea === 3 ? "0.7" : "1."}), 1.);${FINISH}
      }`,
  });
  const mesh = new THREE.Mesh(new THREE.CircleGeometry(1500, 48), mat);
  mesh.rotation.x = -Math.PI / 2;
  mesh.renderOrder = 5;
  mesh.position.set(cx, th.seaY ?? -36, cz);
  return mesh;
}

/** Zieht ein Querprofil [[d, y], ...] an der Strecke entlang; Attribut aTrack = (d, s).
 *  lift: Höhe über der Fahrbahn für den Schattenwurf, rails: Querrichtung und ob hier eine Leuchtschiene steht */
function ribbon(t, profile, { skip = () => false, from = 0, to = t.length, sub = 1, lift = false, rails = null } = {}) {
  const pos = [], tr = [], idx = [], up = [], side = [];
  const step = t.step / sub;
  const count = Math.max(1, Math.round((to - from) / step));
  const len = (to - from) / count;
  for (let i = 0; i < count; i++) {
    const s0 = from + i * len, s1 = s0 + len;
    if (skip((s0 + s1) / 2)) continue;
    for (let j = 0; j < profile.length - 1; j++) {
      const base = pos.length / 3;
      for (const [s, p] of [[s0, profile[j]], [s0, profile[j + 1]], [s1, profile[j]], [s1, profile[j + 1]]]) {
        const w = pointAt(t, s, p[0]);
        pos.push(w.x, w.y + p[1], w.z);
        tr.push(p[0], s);
        if (lift) up.push(p[1]);
        if (rails) side.push(-Math.cos(w.h), Math.sin(w.h), rails((s0 + s1) / 2) ? 1 : 0);
      }
      idx.push(base, base + 1, base + 2, base + 1, base + 3, base + 2);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("aTrack", new THREE.Float32BufferAttribute(tr, 2));
  if (lift) g.setAttribute("aLift", new THREE.Float32BufferAttribute(up, 1));
  if (rails) g.setAttribute("aSide", new THREE.Float32BufferAttribute(side, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/** Fahrbahn: Landstraße aus Asphalt oder polierte Leuchtpiste, in der sich die Schienen spiegeln */
function roadMaterial(th, t, clock, country, shade) {
  const mat = new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.55, metalness: 0.25 });
  mat.userData.simple = true;
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, mirror, shade, {
      grain, time: clock, cA: { value: col(th.road) }, cB: { value: col(th.roadAlt) },
      nL: { value: col(th.neonL) }, nR: { value: col(th.neonR) }, hw: { value: t.halfWidth }, edge: { value: t.edge },
    });
    sh.vertexShader = sh.vertexShader
      .replace("#include <common>", `#include <common>\nattribute vec2 aTrack; attribute vec3 aSide; varying vec2 vT; varying vec3 vW, vSide;`)
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvT = aTrack; vW = position; vSide = aSide;");
    sh.fragmentShader = sh.fragmentShader
      .replace("#include <common>", `#include <common>
        #define COUNTRY ${Number(country)}
        #define LEAVES ${th.leaves ? "1." : "0."}
        varying vec2 vT; varying vec3 vW, vSide; uniform float time, hw, edge; uniform vec3 cA, cB, nL, nR; vec3 roadGlow, bump; float wear, gloss; ${NOISE} ${MIRROR} ${SHADE}
        float band(float x, float c, float w){ float f = fwidth(x) + .001; return smoothstep(w + f, w - f, abs(x - c)); }`)
      .replace("#include <color_fragment>", `
        float d = vT.x, s = vT.y, ad = abs(d); vec4 fine = grainAt(vW.xz * 3.7); bump = relief(fine, .5); vec3 c;
        #if COUNTRY
          vec4 coarse = grainAt(vT * vec2(.35, .09)); float grit = fine.g * 1.5 - .25, patches = coarse.g; // jeder Texturzugriff liefert mehrere Muster
          c = cA * (.62 + .22 * grit + .5 * patches); wear = .8;
          float tyres = band(d, 2.7, .75) + band(d, -2.7, .75), polish = tyres * (.3 + .5 * coarse.r); c *= 1. - .22 * polish; // Fahrspuren
          float crack = smoothstep(.035, .0, abs(fbm(vT * vec2(.55, .3) + 9.) - .5)) * smoothstep(.45, .6, patches); c *= 1. - .35 * crack; // geflickte Risse
          float worn = .55 + .45 * smoothstep(.3, .55, fine.g);
          c = mix(c, vec3(.82, .80, .74), (band(ad, hw - .35, .1) + step(fract(s / 9.), .5) * band(d, 0., .09)) * worn);
          float dirt = smoothstep(hw - .1, hw + .35, ad + (fine.r - .5) * .4);
          vec3 gravel = mix(vec3(.24, .19, .12), vec3(.46, .38, .26), grit); float lf = hash(floor(vT * 2.6));
          gravel = mix(gravel, mix(vec3(.62, .2, .04), vec3(.75, .48, .1), fract(lf * 91.)), step(.72, lf) * LEAVES);
          c = mix(c, gravel, dirt); bump *= 1. + dirt * 1.8;
          roadGlow = vec3(0.); gloss = (.3 + .5 * polish) * (1. - dirt);
          if (s < 3.2) { vec2 q = floor(vec2(d, s) / 1.05); c = mix(vec3(.05), vec3(.9), mod(q.x + q.y, 2.)); }
          float dim = shadeAt(vW.xz, fine.g, length(vViewPosition)); c *= mix(vec3(1.), SHADOW, dim); gloss *= 1. - .6 * dim;
        #else
          vec3 side = d < 0. ? nL : nR;
          vec2 tile = vec2(d / 3., s / 6.); tile.x += .5 * mod(floor(tile.y), 2.); vec2 id = floor(tile), tf = fract(tile);
          vec2 fw = fwidth(tile) + .001; float seam = max(1. - smoothstep(.0, .012 + fw.x, min(tf.x, 1. - tf.x)), 1. - smoothstep(0., .006 + fw.y, min(tf.y, 1. - tf.y)));
          wear = hash(id); c = mix(cA, cB, wear) * (.8 + .4 * fine.g); c *= 1. - .45 * seam * smoothstep(.6, .1, max(fw.x, fw.y));
          float sh = smoothstep(hw - .05, hw + .05, ad);
          float st = fract((s + ad * 1.4) / 4.); float sf = fwidth((s + ad * 1.4) / 4.) + .001;
          float stripe = smoothstep(.5 - sf, .5 + sf, st) * (1. - smoothstep(1. - sf, 1., st));
          c = mix(c, mix(vec3(.05), side * .55, stripe), sh);
          float spill = edge - ad; spill = 1. / (1. + spill * spill * .16); // die Schienen leuchten auf die Fahrbahn
          roadGlow = side * (band(ad, hw, .13) * 1.9 + band(ad, edge - .15, .1) * 1.5) + c * side * spill * 1.2;
          float run = exp(-fract(s / 60. - time * .55) * 7.); roadGlow += side * band(ad, hw, .22) * run * 2.6;
          float dash = step(fract(s / 9.), .45) * band(ad, hw / 3., .09); c = mix(c, vec3(.85), dash * .75);
          if (s < 3.2) { vec2 q = floor(vec2(d, s) / 1.05); float ch = mod(q.x + q.y, 2.); c = mix(vec3(.03), vec3(.95), ch); roadGlow *= .3; }
          bump *= .35; gloss = .9 - .5 * wear - .5 * seam;
        #endif
        diffuseColor.rgb = c;`)
      .replace("#include <normal_fragment_maps>", "#include <normal_fragment_maps>\nnormal = normalize(normal + mat3(viewMatrix) * bump);")
      .replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\nroughnessFactor = .28 + .4 * wear;")
      .replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
        #if !COUNTRY || defined(LITE)
          vec3 eye = normalize(vViewPosition), back = reflect(-eye, normal), flat3 = (vec4(back, 0.) * viewMatrix).xyz; // Spiegelrichtung, einmal für alles
          float graze = 1. - max(dot(eye, normal), 0.);
        #endif
        #if !COUNTRY
          float across = dot(flat3.xz, vSide.xy), reach = (across > 0. ? edge - d : edge + d) / max(abs(across), .02) * dot(back, normal);
          roadGlow += (across > 0. ? nR : nL) * (exp(-(reach - 1.25) * (reach - 1.25) * 5.) + .12 * step(reach, 1.2)) * graze * graze * graze * gloss * vSide.z * .9;
        #endif
        totalEmissiveRadiance += roadGlow;`)
      .replace("#include <opaque_fragment>", `
        #ifdef LITE
          float slant = graze * graze; slant *= slant;
          outgoingLight += mix(skyLow, skyMid, min(abs(flat3.y) * 2.4, 1.)) * slant * gloss * .55;
          #if NUM_DIR_LIGHTS > 0
            float glint = max(dot(back, directionalLights[0].direction), 0.); glint *= glint; glint *= glint; glint *= glint; glint *= glint;
            outgoingLight += directionalLights[0].color * glint * gloss * .06;
          #endif
        #endif
        #include <opaque_fragment>`);
  };
  return mat;
}

function fieldMaterial(color, clock) {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
    uniforms: { time: clock, c: { value: col(color) } },
    vertexShader: `attribute vec2 aTrack; varying vec2 vT; varying float vUp; varying float vZ;
      void main(){ vT = aTrack; vUp = float(gl_VertexID % 2); vec4 m = modelViewMatrix * vec4(position, 1.); vZ = -m.z; gl_Position = projectionMatrix * m; }`,
    fragmentShader: `varying vec2 vT; varying float vUp, vZ; uniform float time; uniform vec3 c;
      void main(){ float l = smoothstep(.42, .5, abs(fract(vT.y / 2.2 + vUp * .5 - time * .8) - .5)) * smoothstep(120., 20., vZ);
        gl_FragColor = vec4(c * (.10 + l * .4) * exp(-vZ * .006), 1.);${FINISH} }`,
  });
}

function padMaterial(color, clock) {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
    uniforms: { time: clock, c: { value: col(color) } },
    vertexShader: `attribute vec2 aTrack; attribute float aSide; varying vec2 vT; varying float vS; void main(){ vT = aTrack; vS = aSide; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
    fragmentShader: `varying vec2 vT; varying float vS; uniform float time; uniform vec3 c;
      void main(){ float a = abs(vS); float f = fract(vT.y / 1.7 + a * .8 - time * 2.6);
        float ch = smoothstep(.0, .5, f) * smoothstep(.55, .5, f); float rim = smoothstep(.93, .96, a);
        gl_FragColor = vec4(c * (.3 + ch * 2.2 + rim * 1.5), .25 + .65 * max(ch, rim));${FINISH} }`,
  });
}

function noise3(x, y, z) {
  return Math.sin(x * 1.7 + y * 2.3) * 0.5 + Math.sin(y * 3.1 + z * 1.9) * 0.3 + Math.sin(z * 4.3 + x * 3.7) * 0.2;
}

/** Schwebende Insel: flache Oberseite bei y = 0, zerklüftete Spitze nach unten. Radius 1. */
function islandGeometry(seed, detail, topColor, rockA, rockB) {
  let g = new THREE.IcosahedronGeometry(1, detail);
  const p = g.attributes.position, colors = [];
  const [a, b, c] = [col(topColor), col(rockA), col(rockB)];
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const r = 1 + noise3(x * 2 + seed, y * 2, z * 2 + seed) * 0.22;
    x *= r; z *= r;
    if (y > 0) y = Math.min(y * 0.35, 0.05) + noise3(x * 3, seed, z * 3) * 0.02;
    else {
      const pinch = 1 - 0.55 * Math.pow(-y, 1.3);
      x *= pinch; z *= pinch;
      y = y * 1.5 + noise3(x * 6, y * 5 + seed, z * 6) * 0.16;
    }
    p.setXYZ(i, x, y, z);
  }
  if (g.index) g = g.toNonIndexed();
  g.computeVertexNormals();
  const q = g.attributes.position, nn = g.attributes.normal;
  for (let i = 0; i < q.count; i += 3) {
    const my = (q.getY(i) + q.getY(i + 1) + q.getY(i + 2)) / 3;
    const top = my > -0.06 && nn.getY(i) > 0.3;
    const k = top ? a.clone().multiplyScalar(0.85 + Math.abs(noise3(q.getX(i) * 5, 1, q.getZ(i) * 5)) * 0.4)
      : b.clone().lerp(c, (Math.sin(my * 16 + seed) + 1) / 2);
    for (let j = 0; j < 3; j++) colors.push(k.r, k.g, k.b);
  }
  g.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  return g;
}

function painted(g, c, fn) {
  if (g.index) g = g.toNonIndexed();
  g.deleteAttribute("uv");
  const k = col(c), arr = [];
  for (let i = 0; i < g.attributes.position.count; i++) {
    const f = fn ? fn(g.attributes.position.getY(i)) : 1;
    arr.push(k.r * f, k.g * f, k.b * f);
  }
  g.setAttribute("color", new THREE.Float32BufferAttribute(arr, 3));
  return g;
}

const TREES = {
  daemmerung: (far) => {
    const blob = (x, y, z, r, c) => painted(new THREE.IcosahedronGeometry(far ? r * 1.12 : r, far ? 0 : 1).translate(x, y, z), c);
    return mergeGeometries([
      painted(new THREE.CylinderGeometry(0.16, 0.3, 2.6, 6).translate(0, 1.3, 0), "#5b3a4a"),
      blob(0, 3.4, 0, 1.4, "#ff7f6b"), blob(0.9, 2.8, 0.3, 0.9, "#ffa36c"), blob(-0.7, 2.9, -0.5, 1, "#e85d75"),
    ]);
  },
  polar: () => mergeGeometries([
    painted(new THREE.CylinderGeometry(0.16, 0.24, 1, 6).translate(0, 0.5, 0), "#3d3340"),
    ...[0, 1, 2].map((i) => painted(new THREE.ConeGeometry(1.5 - i * 0.4, 1.9, 7).translate(0, 1.6 + i * 1.05, 0), "#24606a",
      (y) => (y > 1.2 + i * 1.05 ? 2.6 : 0.8))),
  ]),
};

function crystalGeometry() {
  return mergeGeometries([[0, 0, 1, 0], [0.7, 0.2, 0.6, 0.35], [-0.6, -0.3, 0.7, -0.3]].map(([x, z, s, tilt]) =>
    new THREE.ConeGeometry(0.42 * s, 3.4 * s, 6).translate(0, 1.4 * s, 0).rotateZ(-tilt).translate(x, 0, z).toNonIndexed()));
}

const CHUNK = 150;
/** Streut Kopien, nach Gegend gebündelt: Was hinter der Kamera oder weiter als far liegt, wird nicht gezeichnet.
 *  lite = einfachere Form für die Ferne */
function scatter(group, geo, mat, list, shadows, far = Infinity, lite = null) {
  const parts = new Map();
  for (const e of list) {
    const key = list.length < 40 ? "" : `${Math.floor(e.x / CHUNK)},${Math.floor(e.z / CHUNK)}`;
    if (!parts.has(key)) parts.set(key, []);
    parts.get(key).push(e);
  }
  for (const part of parts.values()) scatterChunk(group, geo, mat, part, shadows, far, lite);
}
function scatterChunk(group, geo, mat, list, shadows, far, lite) {
  const m = new THREE.InstancedMesh(geo, mat, list.length);
  const o = new THREE.Object3D();
  list.forEach((e, i) => {
    o.position.set(e.x, e.y, e.z);
    o.rotation.set(0, e.r ?? 0, 0);
    if (Array.isArray(e.s)) o.scale.set(...e.s); else o.scale.setScalar(e.s ?? 1);
    o.updateMatrix();
    m.setMatrixAt(i, o.matrix);
    if (e.c) m.setColorAt(i, col(e.c));
  });
  m.castShadow = m.receiveShadow = shadows;
  m.computeBoundingSphere();
  Object.assign(m.userData, { far, full: geo, lite });
  group.add(m);
}

function bannerTexture(text, a, b) {
  const c = document.createElement("canvas");
  c.width = 1024; c.height = 160;
  const g = c.getContext("2d");
  g.fillStyle = "#0a0818"; g.fillRect(0, 0, 1024, 160);
  for (let i = 0; i < 64; i++) for (let j = 0; j < 2; j++) if ((i + j) % 2) {
    g.fillStyle = "#ffffff"; g.fillRect(i * 16, j * 12, 16, 12); g.fillRect(i * 16, 136 + j * 12, 16, 12);
  }
  const grad = g.createLinearGradient(200, 0, 824, 0);
  grad.addColorStop(0, a); grad.addColorStop(1, b);
  g.fillStyle = grad; g.font = "italic 900 88px system-ui, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
  g.fillText(text, 512, 84, 980);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

function towerMaterial(clock) {
  const m = new THREE.MeshStandardMaterial({ color: "#12132a", roughness: 0.35, metalness: 0.6 });
  m.userData.simple = true;
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, { grain, time: clock });
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vP; varying vec3 vN; varying float vSeed;")
      .replace("#include <begin_vertex>", `#include <begin_vertex>
        vec4 wp = instanceMatrix * vec4(position, 1.); vP = wp.xyz; vN = normal; vSeed = instanceMatrix[3].x * .37 + instanceMatrix[3].z;`);
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", `#include <common>\nvarying vec3 vP; varying vec3 vN; varying float vSeed; uniform float time; ${NOISE}`)
      .replace("#include <emissivemap_fragment>", `
        if (abs(vN.y) < .5) { vec2 uv = vec2((abs(vN.x) > .5 ? vP.z : vP.x) / 2.6, vP.y / 3.2); vec2 id = floor(uv), f = fract(uv);
          float h = hash(id + floor(vSeed)); float on = step(.6, h); float win = smoothstep(.14, .2, f.x) * smoothstep(.86, .8, f.x) * smoothstep(.25, .3, f.y) * smoothstep(.8, .74, f.y);
          float hue = hash(vec2(floor(vSeed), 3.)); vec3 wc = hue < .4 ? vec3(.2, .8, 1.) : hue < .7 ? vec3(1., .25, .7) : vec3(1., .7, .3);
          float flick = .75 + .25 * step(.02, fract(h * 37. + time * .07));
          float far = smoothstep(.9, .3, max(fwidth(uv.x), fwidth(uv.y)));
          totalEmissiveRadiance += wc * mix(.16, on * win * (.35 + h) * flick, far) * 1.1; }`);
  };
  return m;
}

export function buildWorld(track) {
  const shadows = true; // was Schatten wirft; ob welche berechnet werden, regelt setShadows
  const th = THEMES[track.theme];
  const clock = { value: 0 }, shade = makeShade();
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(th.fog, th.fogDensity);
  const rnd = seeded(track.name.length * 7919 + 13);
  const updates = [];
  const minX = Math.min(...track.x), maxX = Math.max(...track.x), minZ = Math.min(...track.z), maxZ = Math.max(...track.z);
  const cx = (minX + maxX) / 2, cz = (minZ + maxZ) / 2;

  const sky = makeSky(th), sea = makeSea(th, cx, cz);
  scene.add(sky);
  const country = Boolean(th.country);
  if (th.sea === null) { sea.geometry.dispose(); sea.material.dispose(); } else scene.add(sea);

  // Licht
  const [skyC, groundC, power] = th.ambient;
  const ambient = new THREE.HemisphereLight(skyC, groundC, power);
  scene.add(ambient);
  const sun = new THREE.DirectionalLight(th.sunColor, th.sunPower);
  const sunDir = new THREE.Vector3(...th.sun).normalize();
  sunDir.y = Math.max(sunDir.y, 0.55); // Schatten nicht endlos lang
  sunDir.normalize();
  sun.castShadow = shadows;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -48, right: 48, top: 48, bottom: -48, near: 1, far: 260 });
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.05;
  scene.add(sun, sun.target);

  // --- Strecke ---
  const inGap = (s) => inRange(track.gaps, s);
  const noRail = (s) => inGap(s) || inRange(track.open, s);
  const E = track.edge;
  const cols = [-E, -track.halfWidth, -track.halfWidth / 3, track.halfWidth / 3, track.halfWidth, E].map((d) => [d, 0]);
  const road = new THREE.Mesh(ribbon(track, cols, { skip: inGap, rails: country ? null : (s) => !noRail(s) }), roadMaterial(th, track, clock, country, shade));
  road.receiveShadow = true;
  road.renderOrder = 2; // nach den Fahrzeugen, vor Boden und Meer
  scene.add(road);
  const slab = new THREE.Mesh(
    ribbon(track, [[E, 0], [E + 0.5, -0.5], [E - 1.5, -1.7], [-E + 1.5, -1.7], [-E - 0.5, -0.5], [-E, 0]], { skip: inGap }),
    new THREE.MeshStandardMaterial({ color: th.slab, roughness: 0.6, metalness: 0.4, side: THREE.DoubleSide, flatShading: true })
  );
  slab.material.userData.simple = true;
  slab.castShadow = shadows;
  scene.add(slab);

  if (th.fence) { // zwei Holzlatten je Seite
    const wood = new THREE.MeshStandardMaterial({ color: th.rail, roughness: 0.9, side: THREE.DoubleSide });
    const rail = new THREE.Mesh(mergeGeometries([-1, 1].flatMap((side) => [0.42, 0.88].map((y) => ribbon(track, [[side * (E + 0.05), y], [side * (E + 0.05), y + 0.24]], { skip: noRail, lift: true })))), wood);
    rail.castShadow = shadows;
    scene.add(rail);
  } else if (country) { // Leitplanken aus Blech
    const steel = new THREE.MeshStandardMaterial({ color: th.rail, metalness: 0.75, roughness: 0.42, side: THREE.DoubleSide });
    const rail = new THREE.Mesh(mergeGeometries([-1, 1].map((side) => {
      const o = side * (E + 0.15), i = side * (E + 0.02);
      return ribbon(track, [[o, 0.5], [i, 0.58], [i, 0.68], [o, 0.76], [i, 0.84], [i, 0.94], [o, 1.02]], { skip: noRail, lift: true });
    })), steel);
    rail.castShadow = shadows;
    scene.add(rail);
  } else for (const side of [-1, 1]) {
    const c = side < 0 ? th.neonL : th.neonR;
    const o = side * (E + 0.15);
    scene.add(new THREE.Mesh(ribbon(track, [[o - 0.13, 1.15], [o, 1.3], [o + 0.13, 1.15], [o - 0.13, 1.15]], { skip: noRail }), glow(c, 1.5)));
    scene.add(new THREE.Mesh(ribbon(track, [[o, 0.1], [o, 1.15]], { skip: noRail }), fieldMaterial(c, clock)));
  }
  const posts = [];
  for (let s = 0; s < track.length; s += country ? 6 : 12) if (!noRail(s)) for (const side of [-1, 1]) {
    const p = pointAt(track, s, side * (E + 0.15));
    posts.push({ x: p.x, y: p.y + 0.6, z: p.z, r: p.h });
  }
  scatter(scene, country ? new THREE.BoxGeometry(0.16, 1.1, 0.16).translate(0, -0.2, 0) : new THREE.BoxGeometry(0.35, 1.5, 0.6), new THREE.MeshStandardMaterial({ color: th.slab, metalness: th.fence ? 0 : 0.7, roughness: th.fence ? 0.9 : 0.3 }), posts, shadows);

  // Boost-/Sprungfelder
  for (const pad of track.pads) {
    const jump = pad.kind === "jump";
    const w = jump ? track.halfWidth : pad.w;
    const lift = jump ? 0.05 : 0.04;
    const g = ribbon(track, [[pad.d - w, lift], [pad.d, lift], [pad.d + w, lift]], { from: pad.s - 3, to: pad.s + (jump ? 5 : 3), sub: 3 });
    const at = g.attributes.aTrack;
    g.setAttribute("aSide", new THREE.Float32BufferAttribute(Array.from({ length: at.count }, (_, i) => (at.getX(i) - pad.d) / w), 1));
    scene.add(new THREE.Mesh(g, padMaterial(jump ? "#ffb020" : "#35f0a0", clock)));
  }

  // Tore über der Strecke
  const arch = new THREE.TorusGeometry(E + 1.6, 0.35, 8, 40, Math.PI);
  const archIn = new THREE.TorusGeometry(E + 1.15, 0.1, 6, 40, Math.PI);
  const metal = new THREE.MeshStandardMaterial({ color: th.slab, metalness: 0.8, roughness: 0.25 });
  const gates = [0.0, ...track.pads.filter((p) => p.kind === "jump").map((p) => (p.s + 3) / track.length), 0.16, 0.42, 0.6, 0.84];
  gates.slice(0, country ? 1 : gates.length).forEach((f, i) => {
    const p = pointAt(track, f * track.length + (i ? 0 : 1.6));
    const g = new THREE.Group();
    const a = new THREE.Mesh(arch, metal);
    a.castShadow = shadows;
    g.add(a, new THREE.Mesh(archIn, glow(i % 2 ? th.neonL : th.neonR, country ? 0.8 : 2.2)));
    if (i === 0) {
      const tex = bannerTexture("TURBO KARTEL", country ? "#ffb13d" : th.neonR, country ? "#e8542a" : th.neonL);
      const banner = new THREE.Mesh(new THREE.PlaneGeometry(20, 3.1), new THREE.MeshBasicMaterial({ map: tex, color: "#a8a8b4" }));
      const back = banner.clone();
      banner.position.set(0, 8.6, -0.25);
      banner.rotation.y = Math.PI;
      back.position.set(0, 8.6, 0.25);
      g.add(banner, back);
    }
    g.position.set(p.x, p.y - 0.6, p.z);
    g.rotation.set(0, p.h, 0);
    scene.add(g);
  });

  // --- Kulisse ---
  const spot = (margin) => ({ x: minX - margin + rnd() * (maxX - minX + margin * 2), z: minZ - margin + rnd() * (maxZ - minZ + margin * 2) });
  let flakes = null;
  if (track.theme === "polar") flakes = driftingFlakes(clock, { count: 900, colors: ["#ffffff"], size: 0.1, fall: 2.2, sway: 1.2 });
  const kit = { scene, track, rnd, clock, shadows, scatter, nearest, bounds: [minX, maxX, minZ, maxZ], updates, theme: th, shade };
  if (track.theme === "schlucht") {
    flakes = driftingFlakes(clock, { count: 160, colors: ["#e0a878", "#c98a5a"], size: 0.09, fall: 0.3, sway: 3 });
    buildCanyon(kit);
  } else if (track.theme === "riff") {
    flakes = driftingFlakes(clock, { count: 420, colors: ["#d8fff8", "#a8f0ff"], size: 0.2, fall: -1.7, sway: 0.5, round: true });
    buildReef(kit);
  } else if (track.theme === "krater") {
    flakes = driftingFlakes(clock, { count: 420, colors: ["#ff9a3c", "#ff5a1c", "#ffd27a"], size: 0.1, fall: -1.5, sway: 1.4 });
    buildCrater(kit);
  } else if (track.theme === "hof") {
    flakes = driftingFlakes(clock, { count: 140, colors: ["#fffbe8", "#f3e2a0"], size: 0.09, fall: 0.25, sway: 2.2 });
    buildFarm(kit);
  } else if (track.theme === "wald") {
    flakes = driftingFlakes(clock, { count: 260, colors: ["#d9541e", "#e8a02a", "#c23b1c", "#b98a2e"], size: 0.26, fall: 1.3, sway: 1.6 });
    buildForest(kit);
  } else if (track.theme === "neon") {
    const towers = [], roofs = [];
    for (let i = 0; i < 900 && towers.length < 230; i++) {
      const p = spot(260), w = 9 + rnd() * 15, d = 9 + rnd() * 15;
      const near = nearest(track, p.x, p.z);
      if (near.dist < E + Math.max(w, d) * 0.75 + 3) continue;
      const height = (near.dist < 60 ? 38 + rnd() * 45 : 50 + rnd() * 120);
      towers.push({ x: p.x, y: -36 + height / 2, z: p.z, s: [w, height, d] });
      roofs.push({ x: p.x, y: -36 + height + 0.2, z: p.z, s: [w * 1.03, 0.5, d * 1.03], c: ["#22d3ee", "#f0359c", "#ffb020", "#8b5cf6"][i % 4] });
    }
    scatter(scene, new THREE.BoxGeometry(1, 1, 1), towerMaterial(clock), towers, false);
    scatter(scene, new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.5, 1.5, 1.5) }), roofs, false);
    // Flugverkehr
    const n = 90, traffic = new THREE.InstancedMesh(new THREE.BoxGeometry(0.9, 0.5, 3.4), new THREE.MeshBasicMaterial(), n);
    const cars = Array.from({ length: n }, (_, i) => {
      traffic.setColorAt(i, col(i % 2 ? "#ff4d6d" : "#d9f2ff").multiplyScalar(2));
      return { axis: i % 2, lane: rnd() * 700 - 350, y: 34 + (i % 4) * 9 + rnd() * 2, o: rnd() * 1000, v: 22 + rnd() * 18 };
    });
    traffic.frustumCulled = false;
    scene.add(traffic);
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), one = new THREE.Vector3(1, 1, 1), v = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
    updates.push((time) => {
      cars.forEach((c, i) => {
        const a = ((c.o + time * c.v) % 1000) - 500;
        v.set(cx + (c.axis ? a : c.lane), c.y, cz + (c.axis ? c.lane : a));
        traffic.setMatrixAt(i, m.compose(v, q.setFromAxisAngle(up, c.axis ? Math.PI / 2 : 0), one));
      });
      traffic.instanceMatrix.needsUpdate = true;
    });
  } else {
    const polar = track.theme === "polar";
    const shapes = (detail) => [1, 2, 3].map((i) => polar ? islandGeometry(i * 3.3, detail, "#e6f6ff", "#4b6f8f", "#8fc1d8") : islandGeometry(i * 3.3, detail, "#4fae8d", "#6b4257", "#a8606a"));
    const geos = shapes(7), plain = shapes(4);
    const lists = [[], [], []], trees = [], crystals = [], mills = [];
    for (let i = 0; i < 900 && lists.flat().length < 95; i++) {
      const p = spot(230), r = 9 + rnd() * rnd() * 46;
      const near = nearest(track, p.x, p.z);
      let y;
      if (near.dist > r * 1.25 + E + 3) y = near.dist > 140 ? -20 + rnd() * 60 : near.y - 7 + rnd() * 9;
      else if (r < 30) y = near.y - 13 - rnd() * 5; // unter der Strecke
      else continue;
      if (lists.flat().some((o) => Math.hypot(o.x - p.x, o.z - p.z) < (o.r0 + r) * 1.05)) continue;
      lists[i % 3].push({ ...p, y, r0: r, off: near.dist - r, r: rnd() * 6.28, s: [r, r * (0.7 + rnd() * 0.4), r] });
      const under = near.dist < r * 1.25 + E + 3;
      for (let k = 0; k < r * 0.75; k++) {
        const a = rnd() * 6.28, q = Math.sqrt(rnd()) * r * 0.72;
        const e = { x: p.x + Math.sin(a) * q, y: y + r * 0.02, z: p.z + Math.cos(a) * q, r: rnd() * 6 };
        if (rnd() < (polar ? 0.35 : 0.16)) crystals.push({ ...e, s: (0.7 + rnd() * 1.5) * (polar && !under ? 1.9 : 1), c: polar ? "#9fe8ff" : ["#ff9df0", "#ffd166"][k % 2] });
        else trees.push({ ...e, s: 1 + rnd() * 1.1 });
      }
      if (!polar && r > 20 && !under && mills.length < 7) mills.push({ x: p.x, y, z: p.z });
    }
    const rock = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92, flatShading: true });
    // Wer nie nah an die Kamera kommt, braucht keine feine Form
    [1, 0].forEach((far) => lists.forEach((l, i) => { const some = l.filter((e) => Number(e.off > 45) === far); if (some.length) scatter(scene, (far ? plain : geos)[i], rock, some, shadows); }));
    scatter(scene, TREES[track.theme](), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, flatShading: true }), trees, shadows, Infinity, polar ? null : TREES[track.theme](true));
    scatter(scene, crystalGeometry(), new THREE.MeshPhysicalMaterial({ color: "#ffffff", emissive: polar ? "#2a86a8" : "#7a2f6a", emissiveIntensity: 0.7, roughness: 0.12, metalness: 0.1, clearcoat: 1, flatShading: true }), crystals, shadows);
    if (polar) {
      const spires = [];
      for (let i = 0; i < 300 && spires.length < 46; i++) {
        const p = spot(170), r = 5 + rnd() * 11;
        if (nearest(track, p.x, p.z).dist > r + E + 8) spires.push({ ...p, y: 4 + rnd() * 10, r: rnd() * 6, s: [r, 50 + rnd() * 50, r] });
      }
      scatter(scene, new THREE.CylinderGeometry(0.12, 1, 1, 6, 5).toNonIndexed(), new THREE.MeshPhysicalMaterial({ color: "#a9e0f2", emissive: "#114b66", roughness: 0.18, metalness: 0.15, clearcoat: 1, flatShading: true }), spires, shadows);
    }
    const sail = new THREE.MeshStandardMaterial({ color: "#fff1dc", roughness: 0.7, side: THREE.DoubleSide });
    const wall = new THREE.MeshStandardMaterial({ color: "#f3d9c0", roughness: 0.8, flatShading: true });
    const roof = new THREE.MeshStandardMaterial({ color: "#c4475d", roughness: 0.7, flatShading: true });
    for (const p of mills) {
      const g = new THREE.Group(), blades = new THREE.Group();
      const body = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 2.7, 9, 8).translate(0, 4.5, 0), wall);
      const cap = new THREE.Mesh(new THREE.ConeGeometry(2.3, 3, 8).translate(0, 10.4, 0), roof);
      for (let i = 0; i < 4; i++) blades.add(new THREE.Mesh(new THREE.BoxGeometry(1.3, 7, 0.12).translate(0.5, 4, 0).rotateZ((i * Math.PI) / 2), sail));
      blades.position.set(0, 9, 2.5);
      g.add(body, cap, blades);
      g.traverse((o) => (o.castShadow = shadows));
      g.position.set(p.x, p.y, p.z);
      g.rotation.y = rnd() * 6;
      g.scale.setScalar(1.5);
      scene.add(g);
      updates.push((time) => (blades.rotation.z = time * 0.7 + p.x));
    }
  }

  if (flakes) scene.add(flakes);

  // Funken
  const sparkGeo = new THREE.OctahedronGeometry(0.62).scale(0.75, 1.25, 0.75);
  const sparks = new THREE.InstancedMesh(sparkGeo, new THREE.MeshStandardMaterial({ color: "#ffd34d", emissive: "#ffab1a", emissiveIntensity: 1.7, roughness: 0.2, metalness: 0.3, flatShading: true }), track.sparks.length);
  sparks.frustumCulled = false;
  const sparkPos = track.sparks.map((s) => pointAt(track, s.s, s.d)).map((p) => ({ ...p, y: p.y + 1.25 }));
  const sparkScale = track.sparks.map(() => 1);
  scene.add(sparks);
  const o = new THREE.Object3D();
  const chunks = scene.children.filter((m) => m.userData.far);
  // Unbewegtes nicht in jedem Bild neu berechnen
  for (const m of scene.children) if (m.userData.far || (m.isMesh && m !== sky && !m.userData.moves && !m.isInstancedMesh)) { m.updateMatrix(); m.matrixAutoUpdate = false; }
  const lands = scene.children.filter((m) => m.userData.land);
  let reach = 1000, near = 120, small = 1, horizon = Infinity;
  scene.matrixWorldAutoUpdate = false; // einmal je Bild (settle), nicht einmal je Ansicht

  return {
    scene, theme: th, sparkPos, shade, clock,
    /** Lage aller Dinge für dieses Bild festschreiben, vor der ersten Ansicht aufrufen */
    settle() { scene.updateMatrixWorld(); },
    focusSun(p) {
      sun.target.position.copy(p);
      sun.position.copy(p).addScaledVector(sunDir, 120);
      sun.target.updateMatrixWorld();
      sun.updateMatrixWorld();
    },
    setPointScale(v) { if (flakes) flakes.material.uniforms.scale.value = v; },
    /** Echte Schatten rund um das Fahrzeug; dahinter und auf den anderen Stufen gelten die gebackenen */
    setShadows(on) { sun.castShadow = on; shade.shadeFrom.value = on ? 34 : -99; },
    /** Sichtweite (1 = bis der Nebel alles schluckt) und Spiegelungen.
     *  thin 0 bis 3: im Splitscreen und auf schwachen Geräten rückt der Nebel näher, dahinter wird nichts gezeichnet */
    setDetail({ view, reflections, lite }, thin) {
      const density = th.fogDensity * [1, 1.25, 1.6, 2][thin];
      scene.fog.density = density;
      if (sea.material.uniforms) sea.material.uniforms.dens.value = density;
      reach = (2.1 / density) * (thin ? Math.min(view, 0.8) : view);
      horizon = thin ? 2.1 / density : Infinity;
      near = thin > 1 ? -Infinity : thin || lite > 1 ? 50 : 120;
      small = [1, 0.7, 0.5, 0.35][thin];
      scene.environment = reflections ? this.envTarget.texture : null;
      ambient.intensity = power * (reflections ? 1 : 1.3);
    },
    /** Einfache Materialien (siehe useLite); nur beim Wechsel der Stufe aufrufen */
    setLite(level) { useLite(scene, level); },
    followCamera(p) {
      sky.position.copy(p);
      sky.updateMatrixWorld();
      for (const m of lands) m.visible = m.geometry.boundingSphere.center.distanceTo(p) - m.geometry.boundingSphere.radius < horizon;
      for (const m of chunks) {
        const gap = m.boundingSphere.center.distanceTo(p) - m.boundingSphere.radius;
        m.visible = gap < Math.min(reach, m.userData.far * small);
        if (m.userData.lite) m.geometry = gap > near ? m.userData.lite : m.userData.full;
      }
    },
    update(time, dt, taken) {
      clock.value = time;
      sky.material.uniforms.time.value = time;
      sea.material.uniforms.time.value = time;
      for (const u of updates) u(time);
      sparkPos.forEach((p, i) => {
        sparkScale[i] += ((taken.has(i) ? 0 : 1) - sparkScale[i]) * Math.min(1, dt * (taken.has(i) ? 30 : 6));
        o.position.set(p.x, p.y + Math.sin(time * 2.6 + i) * 0.18, p.z);
        o.rotation.y = time * 2.2 + i * 0.5;
        o.scale.setScalar(Math.max(0.0001, sparkScale[i]));
        o.updateMatrix();
        sparks.setMatrixAt(i, o.matrix);
      });
      sparks.instanceMatrix.needsUpdate = true;
    },
    /** Spiegelbild aus Himmel und dunklem Boden, dazu die Schatten der Kulisse */
    environment(renderer) {
      const pm = new THREE.PMREMGenerator(renderer), s = new THREE.Scene();
      const floor = new THREE.Mesh(new THREE.CircleGeometry(900, 24).rotateX(-Math.PI / 2).translate(0, -12, 0), new THREE.MeshBasicMaterial({ color: col(th.road).multiplyScalar(0.8), fog: false }));
      s.add(sky, floor);
      const rt = pm.fromScene(s, 0, 0.1, 2000);
      scene.add(sky);
      scene.environment = rt.texture;
      scene.environmentIntensity = 0.4;
      pm.dispose();
      floor.geometry.dispose();
      floor.material.dispose();
      mirror.skyLow.value.set(th.low);
      mirror.skyMid.value.set(th.mid);
      mirror.skyGround.value.set(th.road).multiplyScalar(0.8);
      if (country) this.shadeTarget = bakeShade(renderer, shade, scene, sunDir, [minX, maxX, minZ, maxZ]);
      this.envTarget = rt;
      // Glänzendes spiegelt immer; auf matten Flächen fällt es kaum auf, kostet aber viel (siehe setDetail)
      scene.traverse((m) => { if (m.material?.isMeshPhysicalMaterial || m.material?.metalness >= 0.3) Object.assign(m.material, { envMap: rt.texture, envMapIntensity: 0.4 }); });
    },
    dispose() {
      this.envTarget?.dispose();
      this.shadeTarget?.dispose();
      scene.traverse((m) => {
        m.geometry?.dispose();
        m.userData.full?.dispose();
        m.userData.lite?.dispose();
        for (const x of [m.material].flat()) if (x) freeMaterial(x);
        if (m.isInstancedMesh || m.isLight) m.dispose?.();
      });
    },
  };
}
