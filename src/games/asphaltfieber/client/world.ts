// src/games/asphaltfieber/client/world.ts — Straße, Gelände, Leitplanken, Bäume und Bauten einer Strecke, alles aus track.ts abgeleitet
import * as THREE from "three";
import { PIT, at, clamp, CURB, lerp, place, type Track } from "../track";
import { FINISH, image, type Light, PARS, texture } from "./look";

type Detail = 0 | 1 | 2 | 3;
const rng = (a: number) => () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const smooth = (a: number, b: number, v: number) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

/** Sammelt Ecken für ein Netz mit beliebigen Attributen */
class Build {
  data: Record<string, number[]> = {}; idx: number[] = []; n = 0;
  constructor(private sizes: Record<string, number>) { for (const k in sizes) this.data[k] = []; }
  v(q: Record<string, number[]>): number { for (const k in this.sizes) this.data[k].push(...q[k]); return this.n++; }
  quad(a: number, b: number, c: number, d: number): void { this.idx.push(a, b, c, a, c, d); }
  geometry(from = 0, to = this.idx.length): THREE.BufferGeometry { const g = new THREE.BufferGeometry(); for (const k in this.sizes) g.setAttribute(k, new THREE.Float32BufferAttribute(this.data[k], this.sizes[k])); g.setIndex(this.idx.slice(from, to)); g.computeBoundingSphere(); return g; }
}

const VERT = /* glsl */ `
varying vec3 vW, vN, vAir; varying float vFog;
void air(vec3 w){ vec3 d = w - cameraPosition; float l = length(d); vFog = airAmount(l, w.y); vAir = airColor(d / max(l, .01)); }`;

/** Farbe der Wiese an einer Stelle. Boden und Halme rechnen gleich, damit sie ineinander übergehen */
const TURF = /* glsl */ `uniform vec3 uTint; uniform float uDry;
vec3 turf(vec3 g, vec2 p, float lod){ vec3 n1 = textureLod(uNoise, p / 47., lod).rgb, n2 = textureLod(uNoise, p.yx / 13., lod).rgb, n3 = textureLod(uNoise, p / 230., lod).rgb; float l = dot(g, vec3(.3, .6, .1)); vec3 col = mix(vec3(l), g, .78) * uTint * (.62 + .75 * n1.r) * (.8 + .4 * n3.g);
  return mix(col, l * vec3(1.6, 1.38, .86), clamp(uDry * 1.25 * smoothstep(.3, .75, n1.g * .6 + n3.r * .55) + .22 * smoothstep(.55, .8, n2.b), 0., .85)); }`;

export type World = { group: THREE.Group; lamps: { value: number }; height(x: number, z: number): number; shadeAt(x: number, z: number): number; update(cam: THREE.Vector3, speed: number, dir: THREE.Vector3, time: number): void; dispose(): void };

export async function makeWorld(t: Track, light: Light, detail: Detail): Promise<World> {
  const group = new THREE.Group(), R = rng(t.id.length * 977 + t.n), look = light.look, trash: { dispose(): void }[] = [];
  const keep = <T extends { dispose(): void }>(x: T): T => { trash.push(x); return x; };
  const [asphalt, grass, gravel, forest, treeTex, treeN, tuftTex] = await Promise.all([texture("asphalt.webp"), texture("grass.webp", true), texture("gravel.webp", true), texture("forest.webp", true), texture(detail > 1 ? "trees-hd.webp" : "trees.webp", true, false, 4), texture("trees-n.webp", false, false, 2), texture("tufts.webp", true, false, 2)]);
  [asphalt, grass, gravel, forest, treeTex, treeN, tuftTex].forEach(keep);
  const U = light.uniforms, n = t.n, idx = (i: number) => ((i % n) + n) % n;
  const mat = (o: THREE.ShaderMaterialParameters & { uniforms?: Record<string, THREE.IUniform> }) => keep(new THREE.ShaderMaterial({ ...o, uniforms: { ...U, ...o.uniforms } }));
  const add = (g: THREE.BufferGeometry, m: THREE.Material, order = 0) => { const q = new THREE.Mesh(keep(g), m); q.renderOrder = order; q.matrixAutoUpdate = false; group.add(q); return q; };

  // ---------- Höhe des Geländes ----------
  const near = (x: number, z: number) => { let b = 1e9, i = 0; for (let j = 0; j < n; j++) { const q = (t.x[j] - x) ** 2 + (t.z[j] - z) ** 2; if (q < b) { b = q; i = j; } } const c = Math.cos(t.h[i]), s = Math.sin(t.h[i]), d = -(x - t.x[i]) * c + (z - t.z[i]) * s; return { i, dist: Math.sqrt(b), d, edge: d > 0 ? t.right[i] : t.left[i] }; };
  const box = { x0: Math.min(...t.x), x1: Math.max(...t.x), z0: Math.min(...t.z), z1: Math.max(...t.z) };
  const wave = (x: number, z: number) => Math.sin(x * 0.011 + 1.3) * Math.cos(z * 0.0093 - 0.4) * 0.5 + Math.sin(x * 0.027 + z * 0.021) * 0.25 + Math.sin(z * 0.041 - x * 0.013) * 0.14;
  const shape = (x: number, z: number, q: ReturnType<typeof near>): number => {
    let h = 0, w = 0;
    for (let j = 0; j < n; j += 6) { const g = 1 / ((t.x[j] - x) ** 2 + (t.z[j] - z) ** 2 + 60) ** 1.6; h += t.y[j] * g; w += g; }
    const far = smooth(q.edge + 4, q.edge + 150, q.dist);
    h = lerp(t.y[q.i], h / w, smooth(q.edge, q.edge + 50, q.dist));
    let y = h + far * (wave(x, z) * 16 + 7);
    if (look.sea) y = lerp(y, -16, smooth(26, 120, q.dist) * smooth(20, 90, x - 60 - 18 * wave(z, x)));
    return y;
  };

  // ---------- Straße ----------
  const curbAt = (s: number, side: number) => { // Randsteine innen am Scheitel und außen am Ausgang
    let v = 0; for (const c of t.corners) { const L = t.length, a = (((s - c.from) % L) + L) % L, len = (((c.to - c.from) % L) + L) % L; if (side === -c.dir ? a > len * 0.55 && a < len + 30 : a < len) v = 1; } return v; };
  const road = new Build({ position: 3, normal: 3, aR: 4, aC: 2 }), cols = [-1, -0.999, -0.5, 0, 0.5, 0.999, 1];
  for (let i = 0; i <= n; i++) {
    const s = i * t.step, k = idx(i), up = new THREE.Vector3(Math.cos(t.h[k]) * t.bank[k], 1, -Math.sin(t.h[k]) * t.bank[k]).normalize(), cl = curbAt(s, -1), cr = curbAt(s, 1);
    const slow = clamp((t.speed[idx(i - 3)] - t.speed[idx(i + 3)]) / 3, 0, 1);
    cols.forEach((c, j) => { const out = j === 0 || j === 6, d = Math.sign(c) * (out ? t.half + CURB : t.half * Math.abs(c)), p = place(t, s, d); road.v({ position: [p.x, p.y + 0.02 + (out ? 0.03 * (c < 0 ? cl : cr) : 0), p.z], normal: up.toArray(), aR: [d, s, t.line[k], slow], aC: [cl, cr] }); });
  }
  const W = cols.length, roadMat = mat({ uniforms: { uMap: { value: asphalt }, uHalf: { value: t.half }, uLen: { value: t.length }, uBlur: { value: new THREE.Vector2() } },
    vertexShader: `${PARS}${VERT} attribute vec4 aR; attribute vec2 aC; varying vec4 vR; varying vec2 vC; void main(){ vW = position; vN = normal; vR = aR; vC = aC; air(vW); gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`,
    fragmentShader: `${PARS} varying vec3 vW, vN, vAir; varying float vFog; varying vec4 vR; varying vec2 vC; uniform sampler2D uMap; uniform float uHalf, uLen; uniform vec2 uBlur;
      float band(float x, float a, float b, float w){ return smoothstep(a - w, a + w, x) * (1. - smoothstep(b - w, b + w, x)); }
      void main(){
        float d = vR.x, s = vR.y, e = abs(d); vec2 uv = vW.xz / 3.4, gx = dFdx(uv), gy = dFdy(uv);
        // Bewegungsunschärfe: entlang der Fahrt über mehr Textur mitteln (kostet nichts, das macht der Texturfilter)
        vec2 mb = uBlur / 3.4; gy += mb * sign(dot(gy, mb) + 1e-5);
        vec3 a = textureGrad(uMap, uv, gx, gy).xyz, big = texture2D(uNoise, vW.xz / 61.).rgb, mid = texture2D(uNoise, vec2(d / 9., s / 34.)).rgb;
        float w = max(fwidth(d), .004), ws = fwidth(s) + length(uBlur) * .5;
        float dist = length(vW - cameraPosition), sharp = 1. - smoothstep(12., 70., dist);
        float tone = mix(.052, .098, a.z) * (.78 + .5 * big.r); tone *= .82 + .32 * mid.g;
        // Gummi auf der Ideallinie, zwei Spuren, beim Bremsen dunkler
        float q = d - vR.z, q2 = abs(q) - .82, lane = exp(-q * q / 2.2), two = exp(-q2 * q2 / .09); float rub = lane * .34 + two * (.16 + .4 * vR.w) * (.6 + .8 * mid.b);
        tone *= 1. - clamp(rub, 0., .72);
        // Fugen und Flicken
        float seam = band(abs(d + .4), -.01, .018, w); tone *= 1. - .45 * seam;
        float patchy = step(.77, texture2D(uNoise, vec2(floor(d / 3.2) * .37, floor(s / 23.) * .13)).b); tone *= 1. - .16 * patchy;
        vec3 col = vec3(tone, tone * .985, tone * .96); float rough = mix(.62, .5, clamp(rub, 0., 1.)), gloss = .5 + .5 * rub;
        // Linien, Startfeld, Randsteine
        float line = band(e, uHalf - .34, uHalf - .18, w), wear = .72 + .28 * smoothstep(.3, .6, a.z + big.g * .3);
        float ss = mod(s + 60., uLen) - 60.;
        if (ss > -1.6 && ss < 1.6 && e < uHalf - .34) { float ch = step(.5, fract((d + 20.) / 1.1)) == step(.5, fract((ss + 20.) / 1.1 + .25)) ? 1. : 0.; line = max(line, mix(.5, ch, smoothstep(.8, .1, w)) * step(abs(ss), 1.1)); }
        float gs = mod(-ss - 6.6, 8.), gi = floor((-ss - 6.6) / 8.); // Startplätze, abwechselnd links und rechts
        if (ss < -6. && gi < 8. && gi >= 0.) { float gd = d - (mod(gi, 2.) > .5 ? 2.7 : -2.7); line = max(line, max(band(gs, .0, .16, ws * .5) * step(abs(gd), 1.25), band(abs(gd), 1.13, 1.27, w) * step(gs, 1.6))); }
        col = mix(col, vec3(.62, .61, .58) * wear, line * .92);
        float curb = (d < 0. ? vC.x : vC.y), out1 = smoothstep(uHalf - w, uHalf + w, e);
        float stripe = smoothstep(.5 - ws * .35, .5 + ws * .35, abs(fract(s / 3.) * 2. - 1.)); vec3 kerb = mix(vec3(.5, .022, .016), vec3(.6, .59, .56), mix(stripe, .5, smoothstep(.6, 2., ws))) * (.62 + .6 * a.z) * (1. - .35 * mid.r);
        col = mix(col, mix(vec3(.085, .083, .075) * (.7 + a.z), kerb, smoothstep(.45, .55, curb)), out1); gloss = mix(gloss, .8 * curb, out1);
        vec3 V = normalize(cameraPosition - vW), N = normalize(vN + vec3((a.x - .5), 0., (a.y - .5)) * 1.1 * sharp * (1. - out1 * .6));
        float sh = shadeAt(vW.xz), nl = max(0., dot(N, uSunDir));
        vec3 H = normalize(V + uSunDir); float nh = max(0., dot(N, H)), r2 = rough * rough, dd = nh * nh * (r2 * r2 - 1.) + 1., spec = r2 * r2 / (3.1416 * dd * dd);
        float fr = .035 + .55 * pow(1. - clamp(dot(normalize(vN), V), 0., 1.), 5.);
        vec3 lit = col * (uSun * nl * sh * .3183 * 1.7 + uAmb * mix(.62, 1., sh));
        lit += uSun * spec * fr * nl * sh * .32 * gloss; vec3 rd = reflect(-V, normalize(mix(vN, N, .35))); rd.y = abs(rd.y) + .04; lit += skyTex(normalize(rd), 5.) * fr * .42 * gloss * mix(.45, 1., sh);
        gl_FragColor = vec4(mix(lit, vAir, vFog), 1.); ${FINISH} }` });
  for (let i = 0; i < n; i++) for (let j = 0; j < W - 1; j++) road.quad(i * W + j, i * W + j + 1, (i + 1) * W + j + 1, (i + 1) * W + j);
  // In Stücke teilen, damit nur Sichtbares gezeichnet wird
  const PART = 40, parts = (b: Build, per: number, m: THREE.Material, order = 0) => { for (let i = 0; i < n; i += PART) { const g = b.geometry(i * per * 6, Math.min(n, i + PART) * per * 6); const q = compact(g); g.dispose(); add(q, m, order); } };

  // ---------- Boden neben der Straße und Gelände ----------
  const ground = new Build({ position: 3, normal: 3, aG: 2 }), steps = [0, 0.12, 0.5, 1, 1.5];
  for (let i = 0; i <= n; i++) {
    const k = idx(i), s = i * t.step;
    for (const sd of [-1, 1]) {
      const from = t.half + CURB - 0.02, to = (sd > 0 ? t.right[k] : t.left[k]), wide = to - from, trap = smooth(8, 12, wide), up = new THREE.Vector3(Math.cos(t.h[k]) * t.bank[k], 1, -Math.sin(t.h[k]) * t.bank[k]).normalize();
      steps.forEach((q, j) => { const e = j === 4 ? to + 7 : from + wide * q, p = place(t, s, sd * e), inner = 0.72 / Math.max(1e-4, -sd * t.k[k]); let y = p.y; if (j === 4) { const g = near(p.x, p.z); y = Math.min(p.y, shape(p.x, p.z, g)) - 0.05; } ground.v({ position: [p.x, y - (j === 0 ? 0.0 : 0.03), p.z], normal: up.toArray(), aG: [j > 0 && j < 3 && inner > e ? trap : 0, j === 4 ? 1 : 0] }); });
    }
  }
  const G = steps.length, groundMat = mat({ uniforms: { uMap: { value: grass }, uStone: { value: gravel }, uWood: { value: forest }, uTint: { value: new THREE.Vector3(...look.grass) }, uDry: { value: look.dry } },
    vertexShader: `${PARS}${VERT} attribute vec2 aG; varying vec2 vG; void main(){ vW = position; vN = normal; vG = aG; air(vW); gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`,
    fragmentShader: `${PARS} varying vec3 vW, vN, vAir; varying float vFog; varying vec2 vG; uniform sampler2D uMap, uStone, uWood; ${TURF}
      void main(){
        vec3 V = cameraPosition - vW; float dist = length(V); V /= dist; vec2 p = vW.xz;
        vec3 n2 = texture2D(uNoise, p.yx / 13.).rgb, g = texture2D(uMap, p / 3.1).rgb, gf = texture2D(uMap, p.yx / 17.).rgb; g = mix(g, gf, smoothstep(10., 70., dist) * .7) * 1.35;
        vec3 col = turf(g, p, 0.);
        // Waldboden hinter der Leitplanke: Nadeln und Laub, dazwischen Gras
        float wood = smoothstep(.42, .74, vG.y * .75 + (n2.g - .5) * .5 + (texture2D(uNoise, p / 61.).b - .5) * .6); vec3 wd = mix(texture2D(uWood, p / 3.7).rgb, texture2D(uWood, p.yx / 11.).rgb, .35); col = mix(col, wd * vec3(.44, .43, .33) * (.7 + .6 * n2.r), wood * .85);
        // Kiesbett
        vec3 st = mix(texture2D(uStone, p / 1.9).rgb, texture2D(uStone, p.yx / 7.3).rgb, .3 + .4 * smoothstep(15., 60., dist)); float gr = smoothstep(.42, .58, vG.x * 1.15 + (n2.r - .5) * .35); vec3 kies = st * vec3(1.02, .9, .72) * (.72 + .4 * n2.g); col = mix(col, kies, gr);
        float sh = shadeAt(p); vec3 N = normalize(vN + (vec3(n2.r, .5, n2.g) - .5) * .35 * (1. - gr) );
        float nl = max(0., dot(N, uSunDir)), back = pow(max(0., dot(-V, normalize(uSunDir * vec3(1., .3, 1.)))), 3.) * (1. - gr);
        vec3 lit = col * (uSun * (nl * .8 + .13 + back * .55) * sh * .3183 * 1.7 + uAmb * mix(.55, 1., sh));
        gl_FragColor = vec4(mix(lit, vAir, vFog), 1.); ${FINISH} }` });
  for (let i = 0; i < n; i++) for (let q = 0; q < 2; q++) for (let j = 0; j < G - 1; j++) { const a = (i * 2 + q) * G + j, b = ((i + 1) * 2 + q) * G + j; if (q) ground.quad(a, a + 1, b + 1, b); else ground.quad(a + 1, a, b, b + 1); }

  const cell = 14, M = 330, nx = Math.ceil((box.x1 - box.x0 + 2 * M) / cell), nz = Math.ceil((box.z1 - box.z0 + 2 * M) / cell), land = new Build({ position: 3, aG: 2 }), info: ReturnType<typeof near>[] = [];
  for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
    const x = box.x0 - M + i * cell, z = box.z0 - M + j * cell, q = near(x, z); info.push(q);
    let y = shape(x, z, q); y -= 1.4 * (1 - smooth(q.edge + 3, q.edge + 17, q.dist)) + 0.1;
    land.v({ position: [x, y, z], aG: [0, look.sea && x > 60 ? 0.2 : 1] });
  }
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, inside = [a, a + 1, a + nx + 1, a + nx + 2].every((k) => info[k].dist < info[k].edge - 6); if (!inside) land.quad(a, a + nx + 1, a + nx + 2, a + 1); }
  const landG = land.geometry(); landG.computeVertexNormals(); const landY = (x: number, z: number) => { const fx = clamp((x - box.x0 + M) / cell, 0, nx - 0.001), fz = clamp((z - box.z0 + M) / cell, 0, nz - 0.001), i = Math.floor(fx), j = Math.floor(fz), P = land.data.position, Y = (a: number, b: number) => P[(b * (nx + 1) + a) * 3 + 1]; return lerp(lerp(Y(i, j), Y(i + 1, j), fx - i), lerp(Y(i, j + 1), Y(i + 1, j + 1), fx - i), fz - j); };
  parts(road, W - 1, roadMat, -3); parts(ground, 2 * (G - 1), groundMat, -2); add(landG, groundMat, -1);

  // Ferne Hügel und Meer
  const ring = new Build({ position: 3, normal: 3, aG: 2 }), cx = (box.x0 + box.x1) / 2, cz = (box.z0 + box.z1) / 2, rad = Math.max(box.x1 - box.x0, box.z1 - box.z0) / 2 + M;
  for (let i = 0; i <= 96; i++) { const a = (i / 96) * Math.PI * 2, sea = look.sea ? smooth(0.1, 0.45, Math.cos(a)) : 0; [[0.86, -4], [1.25, 14 + 26 * Math.abs(wave(Math.cos(a) * 700, Math.sin(a) * 700)) * 1.6], [1.9, 40 + 60 * Math.abs(wave(Math.cos(a) * 1300 + 90, Math.sin(a) * 1300))], [2, -20]].forEach(([r, y]) => ring.v({ position: [cx + Math.cos(a) * rad * r, lerp(y, -30, sea), cz + Math.sin(a) * rad * r], normal: [-Math.cos(a) * 0.5, 0.85, -Math.sin(a) * 0.5], aG: [0, 0] })); }
  for (let i = 0; i < 96; i++) for (let j = 0; j < 3; j++) ring.quad(i * 4 + j, i * 4 + j + 4, i * 4 + j + 5, i * 4 + j + 1);
  const ringMat = groundMat.clone(); keep(ringMat); ringMat.uniforms = { ...groundMat.uniforms, uTint: { value: new THREE.Vector3(0.42, 0.55, 0.36) } }; ringMat.side = THREE.DoubleSide; add(ring.geometry(), ringMat, -1);
  const clock = { value: 0 };
  if (look.sea) {
    const g = new THREE.PlaneGeometry(5200, 5200); g.rotateX(-Math.PI / 2); g.translate(1500, -7, cz);
    add(g, mat({ uniforms: { uT: clock }, vertexShader: `${PARS} varying vec3 vW; void main(){ vW = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`, fragmentShader: `${PARS} varying vec3 vW; uniform float uT;
      void main(){ vec3 V = cameraPosition - vW; float dist = length(V); V /= dist; vec2 p = vW.xz; vec3 a = texture2D(uNoise, p / 38. + uT * .012).rgb, b = texture2D(uNoise, p.yx / 17. - uT * .02).rgb; vec2 w = (a.rg + b.rg - 1.) * .16 / (1. + dist * .0015);
        vec3 N = normalize(vec3(w.x, 1., w.y)); float f = .02 + .98 * pow(1. - clamp(dot(N, V), 0., 1.), 5.); vec3 r = reflect(-V, N); r.y = abs(r.y);
        vec3 c = mix(vec3(.012, .05, .06), skyTex(r, 3.), min(f, .85)); c += uSun * pow(max(0., dot(normalize(V + uSunDir), N)), 420.) * 2.5; c += vec3(.5) * smoothstep(.71, .8, a.b * .55 + b.g * .5) * .35;
        gl_FragColor = vec4(mix(c, airColor(-V), 1. - exp(-dist * uFog * .8)), 1.); ${FINISH} }` }), -1);
  }

  // ---------- Festes: Leitplanken, Tafeln, Startbrücke, Tribüne ----------
  const solid = new Build({ position: 3, normal: 3, aCol: 3, aS: 3 }); // aS: u, v im Schilderbogen (u < 0: ohne), Glanz
  const P3 = (a: number[], nn: number[], c: number[], g: number, uv = [-1, 0]) => solid.v({ position: a, normal: nn, aCol: c, aS: [uv[0], uv[1], g] });
  const STEEL = [0.24, 0.245, 0.25], prof = [[0.42, 0], [0.47, 0.07], [0.55, 0.075], [0.585, 0], [0.62, 0], [0.655, 0.075], [0.735, 0.07], [0.78, 0]];
  const solidParts: [number, number][] = []; let cut = 0;
  const flush = () => { if (solid.idx.length > cut) { solidParts.push([cut, solid.idx.length]); cut = solid.idx.length; } };
  for (let p0 = 0; p0 < n; p0 += PART) {
    for (const sd of [-1, 1]) {
      let last = -1;
      for (let i = p0; i <= Math.min(n, p0 + PART); i++) {
        const k = idx(i), e = (sd > 0 ? t.right[k] : t.left[k]) + 0.12, h = t.h[k], ox = -Math.cos(h) * sd, oz = Math.sin(h) * sd, p = place(t, i * t.step, sd * e), first = solid.n;
        prof.forEach(([y, q], j) => { const a = prof[Math.max(0, j - 1)], b = prof[Math.min(7, j + 1)], dy = b[0] - a[0], dq = b[1] - a[1], l = Math.hypot(dy, dq); P3([p.x - ox * q, p.y + y, p.z - oz * q], [(-ox * dy) / l, -dq / l, (-oz * dy) / l], STEEL, 1); });
        if (last >= 0) for (let j = 0; j < 7; j++) sd > 0 ? solid.quad(last + j, last + j + 1, first + j + 1, first + j) : solid.quad(last + j + 1, last + j, first + j, first + j + 1);
        last = first;
        // Pfosten
        const b = solid.n, tx = Math.sin(h) * 0.05, tz = Math.cos(h) * 0.05;
        for (const y of [-0.4, 0.8]) for (const q of [-1, 1]) P3([p.x + tx * q + ox * 0.05, p.y + y, p.z + tz * q + oz * 0.05], [-ox, 0, -oz], [0.2, 0.2, 0.2], 0.3);
        sd > 0 ? solid.quad(b, b + 1, b + 3, b + 2) : solid.quad(b + 1, b, b + 2, b + 3); solid.quad(b, b + 2, b + 3, b + 1);
      }
    }
    flush();
  }
  const boxAt = (c: number[], half: number[], yaw: number, color: number[], gloss = 0.2, front?: number[]) => { // front: Ausschnitt [u0, v0, u1, v1] für die Seite -z
    const s = Math.sin(yaw), k = Math.cos(yaw), T = (x: number, y: number, z: number, w: number) => [c[0] * w + x * k + z * s, c[1] * w + y, c[2] * w - x * s + z * k];
    for (const [ax, sg] of [[0, 1], [0, -1], [1, 1], [1, -1], [2, 1], [2, -1]] as const) {
      const nn = [0, 0, 0]; nn[ax] = sg; const u = (ax + 1) % 3, v = (ax + 2) % 3, q: number[] = [];
      for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const p = [0, 0, 0]; p[ax] = sg * half[ax]; p[u] = a * half[u]; p[v] = b * half[v]; const uv = front && ax === 2 && sg === -1 ? [p[0] > 0 ? front[0] : front[2], p[1] > 0 ? front[3] : front[1]] : [-1, 0]; q.push(P3(T(p[0], p[1], p[2], 1), T(nn[0], nn[1], nn[2], 0), color, gloss, uv)); }
      sg > 0 ? solid.quad(q[0], q[1], q[2], q[3]) : solid.quad(q[3], q[2], q[1], q[0]);
    }
  };
  // Schilderbogen: erfundene Marken, Entfernungstafeln, Pfeile, Publikum
  const sheet = document.createElement("canvas"); sheet.width = 1024; sheet.height = 1024;
  const g2 = sheet.getContext("2d")!; g2.fillStyle = "#fff"; g2.fillRect(0, 0, 1024, 1024); g2.textAlign = "center"; g2.textBaseline = "middle";
  const BRANDS = [["ASPHALTFIEBER", "#c2170c", "#fff"], ["Kolbenrad", "#101418", "#ffc81e"], ["NORDÖL", "#0c3f8f", "#fff"], ["Hagebutt Reifen", "#e9b30b", "#141414"], ["VELANTO", "#fff", "#b0121c"], ["Zündwerk", "#0f6b45", "#fff"], ["Brummel & Co", "#1b1b1f", "#f2efe8"], ["TAKTIL", "#e8e6df", "#123a7a"]];
  BRANDS.forEach(([txt, bg, fg], i) => { const x = (i % 2) * 512, y = Math.floor(i / 2) * 64; g2.fillStyle = bg; g2.fillRect(x, y, 512, 64); g2.fillStyle = fg; g2.font = `italic 900 ${txt.length > 12 ? 44 : 50}px system-ui, sans-serif`; g2.fillText(txt, x + 256, y + 35, 480); });
  ["150", "100", "50"].forEach((q, i) => { g2.fillStyle = "#f4f2ec"; g2.fillRect(i * 128, 256, 128, 128); g2.fillStyle = "#111"; g2.font = "900 66px system-ui, sans-serif"; g2.fillText(q, i * 128 + 64, 324, 116); });
  for (const dir of [0, 1]) { g2.save(); g2.translate(384 + dir * 128 + (dir ? 128 : 0), 256); if (dir) g2.scale(-1, 1); g2.fillStyle = "#f4f2ec"; g2.fillRect(0, 0, 128, 128); g2.fillStyle = "#c2170c"; g2.beginPath(); for (const [x, y] of [[24, 0], [84, 64], [24, 128], [64, 128], [124, 64], [64, 0]]) g2.lineTo(x, y); g2.fill(); g2.restore(); }
  g2.fillStyle = "#23262b"; g2.fillRect(0, 384, 1024, 384);
  for (let row = 0; row < 12; row++) for (let i = 0; i < 90; i++) { if (R() < 0.14) continue; const x = i * 11.4 + R() * 3, y = 388 + row * 32, h = [["#c9a58a", "#8d6248", "#e0b89a", "#5a3d2e"][Math.floor(R() * 4)]][0]; g2.fillStyle = `hsl(${Math.floor(R() * 360)} ${Math.floor(R() * 55)}% ${20 + Math.floor(R() * 55)}%)`; g2.beginPath(); g2.roundRect(x, y + 11, 9.5, 17, 3); g2.fill(); g2.fillStyle = h; g2.beginPath(); g2.arc(x + 4.7, y + 7, 3.9, 0, 7); g2.fill(); }
  const brand = (i: number) => { const q = i % 8; return [(q % 2) * 0.5 + 0.004, 1 - (Math.floor(q / 2) * 64 + 62) / 1024, (q % 2) * 0.5 + 0.496, 1 - (Math.floor(q / 2) * 64 + 2) / 1024]; };
  const sign = (i: number) => [i / 8 + 0.002, 1 - 383 / 1024, (i + 1) / 8 - 0.002, 1 - 257 / 1024];
  const board = (s: number, d: number, half: number[], uv: number[], y = 0, twist = 0) => { const p = place(t, s, d); boxAt([p.x, p.y + y + half[1], p.z], half, p.h + twist, [0.3, 0.3, 0.3], 0.3, uv); };
  // Werbebanden am Start und außen in Kurven, Pfeile, Bremstafeln
  for (let i = 0; i < 22; i++) { const s = -120 + i * 9; if (s > 15 && s < 40) continue; board(s, at(t.right, t, s) + 0.75, [4.3, 0.5, 0.06], brand(i), 0.72, -Math.PI / 2); if (i < 6) board(s, -(at(t.left, t, s) + 0.75), [4.3, 0.5, 0.06], brand(i + 3), 0.72, Math.PI / 2); }
  t.corners.forEach((c, i) => {
    const len = (((c.to - c.from) % t.length) + t.length) % t.length, outside = c.dir; // Linkskurve: außen ist rechts
    for (let k = 0; k < Math.min(7, Math.floor(len / 13)); k++) { const s = c.from + 12 + k * 13, e = at(outside > 0 ? t.right : t.left, t, s) + 0.8; board(s, outside * e, [k % 2 ? 4.2 : 1.1, k % 2 ? 0.5 : 0.75, 0.06], k % 2 ? brand(i + k) : sign(outside > 0 ? 4 : 3), k % 2 ? 0.72 : 0.6, outside > 0 ? -Math.PI / 2 + 0.5 : Math.PI / 2 - 0.5); }
    const before = at(t.speed, t, c.from - 160), slow = at(t.speed, t, c.apex);
    if (before - slow > 14) [150, 100, 50].forEach((m, q) => { const s = c.from - m, e = at(outside > 0 ? t.right : t.left, t, s) - 0.9; board(s, outside * e, [0.5, 0.5, 0.04], sign(q), 0.5); const p = place(t, s, outside * e); boxAt([p.x, p.y + 0.3, p.z], [0.05, 0.5, 0.03], p.h, [0.15, 0.15, 0.15]); });
  });
  flush();
  // Startbrücke mit Ampel
  const start = place(t, 5, 0), reach = Math.max(t.left[1], t.right[1]) + 1.6;
  for (const sd of [-1, 1]) { const p = place(t, 5, sd * reach); boxAt([p.x, p.y + 3.4, p.z], [0.28, 3.6, 0.28], start.h, [0.1, 0.1, 0.11], 0.6); }
  boxAt([start.x, start.y + 6.4, start.z], [reach + 0.3, 0.75, 0.35], start.h, [0.08, 0.08, 0.09], 0.5, brand(0)); boxAt([start.x, start.y + 7.3, start.z], [reach + 0.3, 0.08, 0.5], start.h, [0.3, 0.3, 0.3], 0.6);
  for (let i = 0; i < 5; i++) { const p = place(t, 4.5, (i - 2) * 1.05); boxAt([p.x, p.y + 5.35, p.z], [0.42, 0.42, 0.14], start.h, [0.02, 0.02, 0.02], 0.4); }
  // Tribüne und Boxengebäude
  const stand = -1; for (let q = 0; q < 3; q++) {
    const s = -95 + q * 34; for (let r = 0; r < 6; r++) { const e = at(t.left, t, s) + 5 + r * 1.7, p = place(t, s, stand * e); boxAt([p.x, t.y[0] + 0.7 + r * 0.95, p.z], [15.5, 0.75, 0.85], p.h + Math.PI / 2, [0.33, 0.33, 0.34], 0.1, [0, 1 - (768 - r * 64) / 1024, 1, 1 - (768 - r * 64 - 60) / 1024]); }
    const p = place(t, s, stand * (at(t.left, t, s) + 11)); boxAt([p.x, t.y[0] + 10.6, p.z], [16, 0.14, 7], p.h + Math.PI / 2, [0.55, 0.56, 0.58], 0.5); for (const o of [-14, 0, 14]) { const b = place(t, s + o, stand * (at(t.left, t, s) + 16)); boxAt([b.x, t.y[0] + 5, b.z], [0.15, 5.6, 0.15], p.h, [0.25, 0.25, 0.27], 0.4); }
  }
  { const e = at(t.right, t, PIT.s), p = place(t, PIT.s, e + PIT.off); boxAt([p.x, t.y[0] + 3, p.z], [52, 3.4, 5], p.h + Math.PI * 1.5, [0.5, 0.5, 0.49], 0.3); boxAt([p.x, t.y[0] + 6.8, p.z], [PIT.long, 0.35, PIT.deep], p.h + Math.PI * 1.5, [0.12, 0.13, 0.15], 0.5); for (let i = -5; i <= 5; i++) { const b = place(t, PIT.s + i * 9, e + PIT.off - 5.1); boxAt([b.x, t.y[0] + 1.7, b.z], [3.3, 1.6, 0.12], p.h + Math.PI * 1.5, [0.03, 0.035, 0.04], 1); boxAt([b.x, t.y[0] + 5.1, b.z], [3.6, 0.8, 0.12], p.h + Math.PI * 1.5, [0.05, 0.08, 0.11], 1); } }
  flush();
  const tex = keep(new THREE.CanvasTexture(sheet)); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const solidMat = mat({ side: THREE.DoubleSide, uniforms: { uMap: { value: tex } }, vertexShader: `${PARS}${VERT} attribute vec3 aCol, aS; varying vec3 vC, vS; void main(){ vW = position; vN = normal; vC = aCol; vS = aS; air(vW); gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`,
    fragmentShader: `${PARS} varying vec3 vW, vN, vAir, vC, vS; varying float vFog; uniform sampler2D uMap;
      void main(){ vec3 V = normalize(cameraPosition - vW), N = normalize(vN); if (dot(N, V) < 0.) N = -N; vec3 c = vC; if (vS.x >= 0.) c = texture2D(uMap, vS.xy).rgb * .82;
        float no = texture2D(uNoise, vec2(vW.x + vW.z, vW.y * 3.) / 9.).r; c *= .8 + .4 * no; float sh = mix(shadeAt(vW.xz), 1., clamp((vW.y - 6.) * .1, 0., 1.)), nl = max(0., dot(N, uSunDir)), f = (.05 + .6 * pow(1. - clamp(dot(N, V), 0., 1.), 5.)) * vS.z + .22 * vS.z * step(vS.x, -.5);
        vec3 l = c * (uSun * nl * sh * .54 + mix(uGround * 1.4, uAmb, N.y * .5 + .5)) + skyTex(reflect(-V, N) * vec3(1., 1., 1.) + vec3(0., .12, 0.), 5.) * f * .5; gl_FragColor = vec4(mix(l, vAir, vFog), 1.); ${FINISH} }` });
  for (const [a, b] of solidParts) { const g = solid.geometry(a, b), q = compact(g); g.dispose(); add(q, solidMat); }
  // Lampen: leuchtende Scheiben, gesteuert über lamps
  const lamps = { value: 0 }, lamp = new Build({ position: 3, aL: 3 });
  for (let i = 0; i < 5; i++) { const p = place(t, 4.3, (i - 2) * 1.05), rx = -Math.cos(p.h), rz = Math.sin(p.h), q = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => lamp.v({ position: [p.x + rx * a * 0.55, p.y + 5.35 + b * 0.55, p.z + rz * a * 0.55], aL: [a, b, i] })); lamp.quad(q[0], q[1], q[2], q[3]); }
  add(lamp.geometry(), mat({ side: THREE.DoubleSide, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uOn: lamps }, vertexShader: `attribute vec3 aL; varying vec3 vL; void main(){ vL = aL; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`, fragmentShader: `varying vec3 vL; uniform float uOn; void main(){ float r = length(vL.xy), on = uOn > 5.5 ? 1. : step(vL.z + .5, uOn); vec3 c = uOn > 5.5 ? vec3(.1, 6., .8) : vec3(8., .15, .05); gl_FragColor = vec4(c * on * (smoothstep(.55, .42, r) + .25 * pow(max(0., 1. - r), 2.)), 1.); ${FINISH} }` }), 7);

  // ---------- Bäume ----------
  type T3 = { x: number; y: number; z: number; c: number; h: number; f: number; w: number; wide?: number };
  const trees: T3[] = [], tall = [11, 11, 19, 12, 21, 22, 17, 2.6], crown = [0.3, 0.45, 0.5, 0.45, 0.16, 0.18, 0.22, 0.2];
  const tryTree = (x: number, z: number, c: number, scale = 1) => {
    const q = near(x, z), bush = c === 7; if (q.dist < q.edge + (bush ? 1.6 : 2 + tall[c] * crown[c]) || (Math.abs(q.d) < 60 && (q.i * t.step > t.length - 150 || q.i * t.step < (q.d > 0 ? PIT.s + PIT.long + 10 : 40)) && q.dist < q.edge + 26)) return;
    const y = q.dist < q.edge + 7 ? t.y[q.i] - 0.1 : landY(x, z); if (look.sea && (y < -5.5 || (x > 62 + 18 * wave(z, x) && q.d < 0 === Math.abs(t.h[q.i]) < 1.6 && !bush && R() < 0.94))) return; // freier Blick aufs Meer
    trees.push({ x, y: y - 0.25, z, c, h: tall[c] * (0.72 + R() * 0.55) * scale, f: R() < 0.5 ? -1 : 1, w: R() });
  };
  // Unterholz am Waldrand
  const pick = () => look.trees[Math.floor(R() * look.trees.length)], wood = look.sea ? 0.5 : t.theme === "nachmittag" ? 0.72 : 1;
  for (let i = 0; i < n; i++) for (const sd of [-1, 1]) {
    const clear = Math.sin(i * 0.05 + sd * 2) + Math.sin(i * 0.021 + 1 + sd), dens = wood * (clear > 1.1 ? 0.18 : 1), e = sd > 0 ? t.right[i] : t.left[i];
    for (const [a, b, p] of [[4.5, 9, 0.5], [9, 18, 0.62], [18, 34, 0.7], [34, 60, 0.6]]) if (R() < p * dens) { const q = place(t, (i + R()) * t.step, sd * (e + a + R() * (b - a))); tryTree(q.x, q.z, pick()); }
    for (let k = 0; k < 2; k++) if (R() < 0.42) { const q = place(t, (i + R()) * t.step, sd * (e + 1.7 + R() * R() * 16)); tryTree(q.x, q.z, 7, 0.6 + R() * 0.7); }
  }
  for (let i = 0; i < 900 * wood; i++) tryTree(box.x0 - M * 0.9 + R() * (box.x1 - box.x0 + M * 1.8), box.z0 - M * 0.9 + R() * (box.z1 - box.z0 + M * 1.8), pick() === 7 ? 0 : pick(), 1.1);

  const SPRITE = (cells: string) => `${PARS}${VERT} attribute vec4 iA, iB; varying vec2 vUv; varying vec3 vRight, vBase; varying float vTone, vLow, vFlip;
    void main(){ vec3 to = cameraPosition - iA.xyz; to.y = 0.; to = normalize(to); vRight = vec3(to.z, 0., -to.x); vec3 p = iA.xyz + vRight * position.x * iA.w * iB.z ${cells === "tree" ? "" : "* 1.45"} + vec3(0., position.y * iA.w ${cells === "tree" ? "" : "* .85"}, 0.);
      vW = p; vN = to; vBase = iA.xyz; vTone = iB.w; vFlip = iB.y; vLow = position.y; air(p); vUv = ${cells === "tree" ? "vec2((mod(iB.x, 4.) + .5 + position.x * iB.y * .995) / 4., (iB.x < 3.5 ? .5 : 0.) + position.y * .4975 + .001)" : "vec2((iB.x + .5 + position.x * iB.y * .97) / 4., position.y)"}; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`;
  const quad = (list: T3[]): THREE.InstancedBufferGeometry => {
    const g = new THREE.InstancedBufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute([-0.5, 0, 0, 0.5, 0, 0, 0.5, 1, 0, -0.5, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
    g.setAttribute("iA", new THREE.InstancedBufferAttribute(new Float32Array(list.flatMap((q) => [q.x, q.y, q.z, q.h])), 4)); g.setAttribute("iB", new THREE.InstancedBufferAttribute(new Float32Array(list.flatMap((q) => [q.c, q.f, q.wide ?? 1, q.w])), 4)); g.instanceCount = list.length;
    const b = new THREE.Box3(); for (const q of list) { b.expandByPoint(new THREE.Vector3(q.x - q.h / 2, q.y, q.z - q.h / 2)); b.expandByPoint(new THREE.Vector3(q.x + q.h / 2, q.y + q.h, q.z + q.h / 2)); } g.boundingBox = b; g.boundingSphere = b.getBoundingSphere(new THREE.Sphere()); return g;
  };
  const tile = <Q extends { x: number; z: number }>(list: Q[], size: number) => { const m = new Map<string, Q[]>(); for (const q of list) { const k = `${Math.floor(q.x / size)},${Math.floor(q.z / size)}`; let l = m.get(k); if (!l) m.set(k, (l = [])); l.push(q); } return [...m.values()]; };
  const treeMat = mat({ side: THREE.DoubleSide, alphaToCoverage: true, uniforms: { uMap: { value: treeTex }, uNor: { value: treeN }, uTint: { value: new THREE.Vector3(...look.tint) } }, vertexShader: SPRITE("tree"),
    fragmentShader: `${PARS} varying vec3 vW, vN, vAir, vRight, vBase; varying float vFog, vTone, vLow, vFlip; varying vec2 vUv; uniform sampler2D uMap, uNor; uniform vec3 uTint;
      void main(){ vec4 c = texture2D(uMap, vUv); vec2 q = vUv * vec2(textureSize(uMap, 0)), dx = dFdx(q), dy = dFdy(q); float lod = max(0., .5 * log2(max(dot(dx, dx), dot(dy, dy)))); float a = c.a * (1. + lod * .28);
        a = clamp((a - .42) / max(fwidth(a), .001) + .5, 0., 1.); if (a < .1) discard;
        vec3 nt = texture2D(uNor, vUv).xyz, m = vec3(nt.xy * 2. - 1., 0.); m.z = sqrt(max(0., 1. - dot(m.xy, m.xy))); float ao = nt.z, open = smoothstep(.12, .62, ao); vec3 N = normalize(vRight * m.x * vFlip + vec3(0., m.y, 0.) + vN * max(m.z, .1));
        vec3 V = normalize(cameraPosition - vW); float nl = dot(N, uSunDir), back = pow(max(0., dot(-V, uSunDir)), 4.), low = smoothstep(0., .45, vLow);
        vec3 col = c.rgb * uTint * mix(vec3(.82, .9, .85), vec3(1.25, 1.15, .95), vTone); float sh = mix(.35, 1., low);
        vec3 l = col * (uSun * ((max(0., nl) * .9 + max(0., -nl) * .22 + .04) * open + back * .9 * open) * sh * .62 + mix(uGround, uAmb, N.y * .5 + .5) * 1.5 * mix(.12, 1., ao) * mix(.6, 1., low));
        gl_FragColor = vec4(mix(l, vAir, vFog), a); ${FINISH} }` });
  for (const l of tile(trees, 130)) add(quad(l), treeMat);

  // Grasbüschel nur in der Nähe
  const tuftReach = [0, 40, 55, 75][detail];
  const tuftTiles: { m: THREE.Mesh; x: number; z: number }[] = [];
  if (detail > 0) {
    // Dichte Wiese auf den ersten Metern neben Straße und Leitplanke, dazu hohe Büschel am Pfosten, wo keiner mäht
    const tufts: T3[] = [], per = [0, 1.3, 3, 8][detail];
    for (let i = 0; i < n; i++) for (const sd of [-1, 1]) {
      const e0 = t.half + CURB + 0.12, e = sd > 0 ? t.right[i] : t.left[i], wide = e - e0, trap = smooth(8, 12, wide), inner = 0.72 / Math.max(1e-4, -sd * t.k[i]), k1 = (i + 1) % n;
      const put = (d: number, h: number, wide = 1) => { if (d > inner) return; const f = R(), p = place(t, (i + f) * t.step, sd * d); let y = p.y - 0.05; if (d > e) { const w = (d - e) / 7, q = place(t, (i + f) * t.step, sd * (e + 7)), o = { i: f < 0.5 ? i : k1, dist: e + 7, d: sd * (e + 7), edge: e }; y = lerp(p.y, Math.min(q.y, shape(q.x, q.z, o)) - 0.05, w) - 0.05; } tufts.push({ x: p.x, y, z: p.z, c: R() < look.dry * 0.8 ? 3 : Math.floor(R() * 3), h, f: R() < 0.5 ? -1 : 1, w: R(), wide }); };
      const lawn = Math.round(per * t.step * Math.min(wide, 11) * (1 - trap));
      for (let q = 0; q < lawn; q++) { const u = R(); put(e0 + u * wide, 0.2 + R() * R() * 0.22 + 0.12 * u, 2.3); }
      for (let q = 0; q < per * t.step * 1.6; q++) put(e - 0.5 + R() * 1.6, 0.4 + R() * R() * 0.9);
      for (let q = 0; q < per * t.step * 2.2; q++) put(e + 1 + R() * R() * 5.9, 0.35 + R() * 0.55);
      if (trap > 0.5) for (let q = 0; q < per * t.step * 0.8; q++) put(e0 + R() * 0.9, 0.18 + R() * 0.24);
    }
    const tm = mat({ side: THREE.DoubleSide, alphaToCoverage: true, uniforms: { uMap: { value: tuftTex }, uGrass: { value: grass }, uTint: groundMat.uniforms.uTint, uDry: groundMat.uniforms.uDry, uT: clock },
      vertexShader: SPRITE("tuft").replace("void main(){", `uniform sampler2D uGrass; uniform float uT; ${TURF} varying vec3 vCol; void main(){`).replace("vW = p;", "float sway = sin(uT * 1.7 + iA.x * .7 + iA.z * .4) * .06 * position.y; p += vec3(sway, 0., sway * .6) * iA.w; vW = p;").replace(/\}\s*$/, "vec3 gc = textureLod(uGrass, iA.xz / 3.1, 5.).rgb * 1.35; vCol = turf(gc, iA.xz, 2.) * mix(vec3(.85, .9, .85), vec3(1.2, 1.12, 1.), iB.w); }"),
      fragmentShader: `${PARS} varying vec3 vW, vN, vAir, vBase, vCol; varying float vFog, vTone, vLow; varying vec2 vUv; uniform sampler2D uMap;
      void main(){ vec4 c = texture2D(uMap, vUv); float dist = length(vW - cameraPosition), a = clamp((c.a - .36) / max(fwidth(c.a), .001) + .5, 0., 1.) * (1. - smoothstep(${(tuftReach * 0.6).toFixed(1)}, ${tuftReach.toFixed(1)}, dist)); if (a < .1) discard; vec3 V = normalize(cameraPosition - vW); float sh = shadeAt(vBase.xz), back = pow(max(0., dot(-V, normalize(uSunDir * vec3(1., .3, 1.)))), 3.);
        float l = dot(c.rgb, vec3(.3, .6, .1)) / .1; vec3 col = vCol * mix(1., l, .3) * mix(vec3(1.), c.rgb / max(.001, dot(c.rgb, vec3(.3, .6, .1))), .35) * mix(.85, 1.12, vLow);
        gl_FragColor = vec4(mix(col * (uSun * (.8 * max(.15, uSunDir.y) + .16 + back * .7) * sh * .54 + uAmb * mix(.55, 1., sh)), vAir, vFog), a); ${FINISH} }` });
    for (const l of tile(tufts, 45)) { const g = quad(l), m = add(g, tm); m.visible = false; tuftTiles.push({ m, x: g.boundingSphere!.center.x, z: g.boundingSphere!.center.z }); }
  }

  // ---------- Schatten der Bäume und Bauten, einmal in eine Karte gezeichnet ----------
  const SZ = [1024, 2048, 2048, 4096][detail], sx = box.x0 - 45, sz = box.z0 - 45, ex = Math.max(box.x1 - box.x0, box.z1 - box.z0) + 90, sc = SZ / ex, can = document.createElement("canvas"); can.width = can.height = SZ;
  const c2 = can.getContext("2d", { willReadFrequently: true })!, atlas = await image("trees.webp"), dark = document.createElement("canvas"); dark.width = 1024; dark.height = 512; const dg = dark.getContext("2d")!; dg.drawImage(atlas, 0, 0, 1024, 512); dg.globalCompositeOperation = "source-in"; dg.fillStyle = "rgba(0,0,0,.86)"; dg.fillRect(0, 0, 1024, 512);
  c2.fillStyle = "#fff"; c2.fillRect(0, 0, SZ, SZ);
  const L = light.dir, long = Math.min(2.4, Math.hypot(L.x, L.z) / L.y); // Baumkrone zeigt von der Sonne weg
  for (const q of trees) { const px = (q.x - sx) * sc, pz = (q.z - sz) * sc, w = q.h * sc; if (px < -w * 3 || pz < -w * 3 || px > SZ + w * 3 || pz > SZ + w * 3) continue; c2.save(); c2.translate(px, pz); c2.rotate(Math.atan2(-L.z, -L.x) + Math.PI / 2); c2.drawImage(dark, (q.c % 4) * 256, Math.floor(q.c / 4) * 256, 256, 256, -w / 2, -w * long, w, w * long); c2.restore(); }
  c2.strokeStyle = "rgba(0,0,0,.75)"; c2.lineWidth = 1.4 * sc; c2.beginPath(); for (const sd of [-1, 1]) { const p = place(t, 5, sd * reach); c2.lineTo((p.x - L.x / L.y * 6.4 - sx) * sc, (p.z - L.z / L.y * 6.4 - sz) * sc); } c2.stroke();
  for (let q = 0; q < 3; q++) { const s = -95 + q * 34; c2.fillStyle = "rgba(0,0,0,.72)"; c2.beginPath(); for (const [a, b] of [[-16, 4], [16, 4], [16, 18], [-16, 18]]) { const p = place(t, s + a, -(at(t.left, t, s) + b)); c2.lineTo((p.x - L.x / L.y * 10.6 - sx) * sc, (p.z - L.z / L.y * 10.6 - sz) * sc); } c2.fill(); }
  const shade = keep(new THREE.CanvasTexture(can)); shade.flipY = false; shade.anisotropy = 4;
  (U.uShade.value as THREE.Texture).dispose(); U.uShade.value = shade; (U.uShadeBox.value as THREE.Vector4).set(sx, sz, 1 / ex, 1 / ex);
  // Kleine Fassung für die Autos
  const mini = document.createElement("canvas"); mini.width = mini.height = 512; const mg = mini.getContext("2d")!; mg.drawImage(can, 0, 0, 512, 512); const px = mg.getImageData(0, 0, 512, 512).data;

  const blurSet = roadMat.uniforms.uBlur.value as THREE.Vector2;
  return {
    group, lamps, height: landY,
    shadeAt: (x, z) => { const i = clamp(Math.floor(((x - sx) / ex) * 512), 0, 511), j = clamp(Math.floor(((z - sz) / ex) * 512), 0, 511); return px[(j * 512 + i) * 4] / 255; },
    update(cam, speed, dir, time) { blurSet.set(dir.x, dir.z).multiplyScalar(Math.min(0.9, speed / 95)); clock.value = time; for (const q of tuftTiles) q.m.visible = (q.x - cam.x) ** 2 + (q.z - cam.z) ** 2 < (tuftReach + 34) ** 2; },
    dispose() { for (const x of trash) x.dispose(); group.removeFromParent(); },
  };
}

/** Nur die benutzten Ecken behalten */
function compact(g: THREE.BufferGeometry): THREE.BufferGeometry {
  const src = g.getIndex()!.array, map = new Map<number, number>(), idx: number[] = [], o = new THREE.BufferGeometry();
  for (const i of src) { let k = map.get(i); if (k === undefined) map.set(i, (k = map.size)); idx.push(k); }
  for (const [name, a] of Object.entries(g.attributes)) { const out = new Float32Array(map.size * a.itemSize); for (const [from, to] of map) for (let q = 0; q < a.itemSize; q++) out[to * a.itemSize + q] = a.array[from * a.itemSize + q]; o.setAttribute(name, new THREE.BufferAttribute(out, a.itemSize)); }
  o.setIndex(idx); o.computeBoundingSphere(); return o;
}
