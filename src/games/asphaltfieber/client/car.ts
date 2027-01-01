// src/games/asphaltfieber/client/car.ts — Das Auto: Netze aus assets/car.bin, Lack mit Klarlack, Glas, Räder, Schatten
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import type { Light } from "./look";
import { LIVERY, livery, stockKit } from "./stock";
import { STOCK } from "../cars";

/** Lack, Zweitfarbe und Muster je Farbe aus COLOR in src/kit/client.ts (0 Streifen, 1 Flanke, 2 Haube) */
export const PAINT: { name: string; a: string; b: string; deco: string; kind: number }[] = [
  { name: "Glutrot", a: "#b3160c", b: "#101012", deco: "#f2efe8", kind: 0 }, { name: "Kobalt", a: "#0b3f9e", b: "#0e1013", deco: "#e8eef6", kind: 1 },
  { name: "Safran", a: "#e3a008", b: "#121212", deco: "#141414", kind: 2 }, { name: "Smaragd", a: "#0b6b3a", b: "#0f1210", deco: "#e9c75a", kind: 0 },
  { name: "Violett", a: "#4b1f8f", b: "#111014", deco: "#cfd3da", kind: 1 }, { name: "Magenta", a: "#c22a78", b: "#131114", deco: "#f5e9ef", kind: 2 },
  { name: "Petrol", a: "#0a7f80", b: "#0e1213", deco: "#ff7a2a", kind: 0 }, { name: "Perlweiß", a: "#d9d6cd", b: "#141518", deco: "#c01f14", kind: 1 },
];
type Mesh = { n: number; i: number; scale: number; pos: number; nor: number; col: number; mat: number; idx: number };
export type CarKit = { geo: Record<string, THREE.BufferGeometry>; wheels: Record<string, [number, number, number]>; blob: THREE.Texture };

export async function loadCar(): Promise<CarKit> {
  const buf = await (await fetch("assets/car.bin")).arrayBuffer(), len = new DataView(buf).getUint32(0, true), base = 4 + len;
  const head = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, len))) as { wheels: CarKit["wheels"]; meshes: Record<string, Mesh> }, geo: CarKit["geo"] = {};
  for (const [name, m] of Object.entries(head.meshes)) {
    const g = new THREE.BufferGeometry(), raw = new Int16Array(buf, base + m.pos, m.n * 4), pos = new Float32Array(m.n * 3);
    for (let i = 0; i < m.n; i++) for (let k = 0; k < 3; k++) pos[i * 3 + k] = (raw[i * 4 + k] / 32767) * m.scale;
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("normal", new THREE.BufferAttribute(new Int8Array(buf, base + m.nor, m.n * 4), 4, true));
    g.setAttribute("aCol", new THREE.BufferAttribute(new Uint8Array(buf, base + m.col, m.n * 4), 4, true));
    g.setAttribute("aMat", new THREE.BufferAttribute(new Uint8Array(buf, base + m.mat, m.n * 4), 4, true));
    g.setIndex(new THREE.BufferAttribute(m.n > 65535 ? new Uint32Array(buf, base + m.idx, m.i) : new Uint16Array(buf, base + m.idx, m.i), 1));
    g.computeBoundingSphere(); geo[name] = g;
  }
  const c = document.createElement("canvas"); c.width = 64; c.height = 128;
  const g = c.getContext("2d")!; g.filter = "blur(5px)"; g.fillStyle = "#000"; g.beginPath(); g.roundRect(12, 13, 40, 102, 9); g.fill(); g.fill();
  // Safari kennt filter auf Canvas nicht: dann weich gestapelt
  if (!("filter" in g) || g.filter === "none") { g.clearRect(0, 0, 64, 128); for (let i = 0; i < 12; i++) { g.fillStyle = "rgba(0,0,0,.14)"; g.beginPath(); g.roundRect(5 + i, 5 + i, 54 - 2 * i, 118 - 2 * i, 12); g.fill(); } }
  return { geo, wheels: head.wheels, blob: new THREE.CanvasTexture(c) };
}

function numberPlate(n: number): THREE.Texture {
  const c = document.createElement("canvas"); c.width = c.height = 128;
  const g = c.getContext("2d")!; g.fillStyle = "#f4f2ec"; g.beginPath(); g.arc(64, 64, 60, 0, 7); g.fill();
  g.fillStyle = "#111"; g.font = "italic 900 78px system-ui, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(String(n), 61, 69);
  const t = new THREE.CanvasTexture(c); t.anisotropy = 8; return t;
}

/** Kennzeichen wie aus dem Prägeautomaten */
function licence(n: number): THREE.Texture {
  const c = document.createElement("canvas"); c.width = 512; c.height = 120; const g = c.getContext("2d")!;
  g.fillStyle = "#dedcd4"; g.beginPath(); g.roundRect(0, 0, 512, 120, 14); g.fill(); g.strokeStyle = "#17181a"; g.lineWidth = 5; g.beginPath(); g.roundRect(7, 7, 498, 106, 10); g.stroke(); g.fillStyle = "#14459c"; g.beginPath(); g.roundRect(10, 10, 46, 100, [8, 0, 0, 8]); g.fill();
  g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#e8e6de"; g.font = "700 34px system-ui, sans-serif"; g.fillText("A", 33, 84); g.font = "600 88px 'Barlow Condensed', 'Arial Narrow', system-ui, sans-serif"; g.fillStyle = "rgba(0,0,0,.3)"; g.fillText(`AF · R ${n}${(n * 37 + 11) % 90 + 10}`, 286, 67); g.fillStyle = "#141518"; g.fillText(`AF · R ${n}${(n * 37 + 11) % 90 + 10}`, 284, 64);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
/** Anbauteile am Heck: Auspuff, Diffusor, Regenlicht. Einmal gebaut, alle Autos teilen sie */
let tail: { pipes: THREE.BufferGeometry; dark: THREE.BufferGeometry; plate: THREE.BufferGeometry; rain: THREE.BufferGeometry } | null = null;
function tailParts(): NonNullable<typeof tail> {
  if (tail) return tail;
  const at = (g: THREE.BufferGeometry, x: number, y: number, z: number) => g.translate(x, y, z), pipes: THREE.BufferGeometry[] = [], dark: THREE.BufferGeometry[] = [];
  for (const sd of [-1, 1]) for (const k of [0.44, 0.6]) {
    const p = new THREE.LatheGeometry([[0.047, 0.16], [0.047, 0.01], [0.051, 0], [0.057, 0], [0.06, 0.012], [0.06, 0.16]].map(([a, b]) => new THREE.Vector2(a, b)), 28); p.rotateX(Math.PI / 2); pipes.push(at(p, sd * k, 0.3, -1.985));
    const hole = new THREE.CircleGeometry(0.048, 20); hole.rotateY(Math.PI); dark.push(at(hole, sd * k, 0.3, -1.93));
  }
  for (let i = -3; i <= 3; i++) dark.push(at(new THREE.BoxGeometry(0.014, 0.13, 0.3), i * 0.095, 0.16, -1.83)); dark.push(at(new THREE.BoxGeometry(1.5, 0.012, 0.3), 0, 0.225, -1.84), at(new THREE.BoxGeometry(0.56, 0.15, 0.02), 0, 0.555, -1.945));
  const plate = new THREE.PlaneGeometry(0.52, 0.12); plate.rotateY(Math.PI); return (tail = { pipes: mergeGeometries(pipes), dark: mergeGeometries(dark.map((g) => g.index ? g.toNonIndexed() : g)), plate: at(plate, 0, 0.555, -1.957), rain: at(new THREE.BoxGeometry(0.16, 0.045, 0.02), 0, 0.33, -1.94) });
}

type U = Record<string, THREE.IUniform>;
function bodyMaterial(u: U, rich: boolean, wheel: boolean, stock: boolean): THREE.MeshPhysicalMaterial | THREE.MeshStandardMaterial {
  const m = rich && !wheel ? new THREE.MeshPhysicalMaterial({ clearcoat: 1, clearcoatRoughness: 0.03 }) : new THREE.MeshStandardMaterial();
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>\nattribute vec4 aCol, aMat; varying vec4 vCol, vMat; varying vec3 vO, vON;`).replace("#include <begin_vertex>", `#include <begin_vertex>\nvCol = aCol; vMat = aMat; vO = position; vON = normal;`);
    s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>\n${stock && !wheel ? LIVERY : ""}\nvarying vec4 vCol, vMat; varying vec3 vO, vON; uniform vec3 uA, uB, uDeco; uniform float uBrake, uBeam, uLit, uKind; uniform sampler2D uNum; uniform samplerCube uRefl; uniform float uReal;\nfloat kindIs(float k){ return step(abs(vMat.z * 6.375 - k), .3); }`)
      .replace("#include <color_fragment>", `
        float decal = 0.; vec3 base = pow(vCol.rgb, vec3(2.2)); float k1 = kindIs(1.), k2 = kindIs(2.), coat = k1 + k2;
        ${wheel ? "" : stock ? `vec4 skin = livery(vO, normalize(vON)); decal = .88; base = mix(base, skin.rgb, k1); base = mix(base, uB, k2);` : `
        vec3 paint = uA; float ax = abs(vO.x), deco = 0.;
        if (uKind < .5) { float w = fwidth(ax) + .001; deco = smoothstep(.1 - w, .1 + w, ax) * smoothstep(.31 + w, .31 - w, ax) + smoothstep(.335 - w, .335 + w, ax) * smoothstep(.355 + w, .355 - w, ax); }
        else if (uKind < 1.5) deco = step(.55, ax) * step(abs(vO.y - .54 - vO.z * .055), .055 + .03 * smoothstep(-2.2, 2.2, -vO.z)) * step(.35, abs(vON.x));
        else deco = max(step(.6, vO.z - ax * .55) * step(.35, vON.y), step(.35, abs(vON.x)) * step(vO.y, .36) * step(.55, ax));
        paint = mix(paint, uDeco, deco); decal = deco;
        vec2 q = vec2(vO.z * -sign(vO.x) + .28 * sign(vO.x), vO.y - .66) / .5 + .5;
        if (abs(vON.x) > .5 && ax > .6 && q.x > 0. && q.x < 1. && q.y > 0. && q.y < 1.) { vec4 n = texture2D(uNum, q); paint = mix(paint, n.rgb * n.rgb, n.a); decal = max(decal, n.a); }
        // Fugen am Heck: Klappe und Stoßfänger
        float back = smoothstep(-1.6, -1.72, vO.z) * step(vON.z, -.35), fy = fwidth(vO.y) + .0015, fx = fwidth(ax) + .0015;
        float seam = max(smoothstep(.004 + fy, .003, abs(vO.y - .665 - .05 * ax * ax)) * step(ax, .78), max(smoothstep(.004 + fx, .003, abs(ax - .78 - .2 * (vO.y - .665))) * step(.665, vO.y), smoothstep(.0035 + fy, .003, abs(vO.y - .47)) * .7)) * back;
        paint *= 1. - .85 * seam; base = mix(base, paint, k1); base = mix(base, uB, k2);`}
        diffuseColor.rgb = base;`)
      .replace("#include <roughnessmap_fragment>", `float roughnessFactor = mix(vMat.x, .36, coat);`)
      .replace("#include <metalnessmap_fragment>", `float metalnessFactor = mix(vMat.y, .72 * (1. - decal), coat);`)
      .replace("#include <emissivemap_fragment>", `totalEmissiveRadiance = vec3(1.,.93,.8) * kindIs(3.) * (.25 + uBeam * 9.) + vec3(1.,.02,.01) * kindIs(4.) * (.12 + uBeam * .7 + uBrake * 7.);`)
      .replace("#include <aomap_fragment>", `float ao = vCol.a * mix(.55, 1., smoothstep(-.25, .5, vO.y)); reflectedLight.indirectDiffuse *= ao; reflectedLight.indirectSpecular *= mix(ao, 1., .35); reflectedLight.directDiffuse *= uLit * mix(.6, 1., vCol.a); reflectedLight.directSpecular *= uLit;
        #ifdef USE_CLEARCOAT
          if (uReal > .5) { // die echte Umgebung statt des festen Himmels
            vec3 rc = inverseTransformDirection(reflect(-geometryViewDir, geometryClearcoatNormal), viewMatrix), rb = inverseTransformDirection(reflect(-geometryViewDir, normal), viewMatrix);
            clearcoatSpecularIndirect = min(textureLod(uRefl, rc, .4).rgb, vec3(10.)) * EnvironmentBRDF(geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness) * 1.25;
            reflectedLight.indirectSpecular = mix(reflectedLight.indirectSpecular, min(textureLod(uRefl, rb, 4.2).rgb, vec3(8.)) * EnvironmentBRDF(normal, geometryViewDir, material.specularColor, material.specularF90, material.roughness) * mix(ao, 1., .35), .75 * coat);
          }
          clearcoatSpecularIndirect *= coat * mix(ao, 1., .3); clearcoatSpecularDirect *= coat * uLit; material.clearcoat *= coat;
        #endif`);
  };
  // Alpha 0 heißt für die Nachbearbeitung: Auto, nicht verwischen
  const base = m.onBeforeCompile; m.onBeforeCompile = (s, r) => { base(s, r); s.fragmentShader = s.fragmentShader.replace("#include <dithering_fragment>", "#include <dithering_fragment>\ngl_FragColor.a = 0.;"); }; m.transparent = false;
  m.customProgramCacheKey = () => `car${rich}${wheel}${stock}`;
  return m;
}

export class CarView {
  readonly root = new THREE.Group(); readonly body = new THREE.Group();
  readonly wheels: THREE.Group[] = [];
  private u: U; private meshes: THREE.Mesh[] = []; private mats: THREE.Material[] = []; private lod = -1; private shadow: THREE.Mesh; private blob: THREE.Mesh; private sunLocal = new THREE.Vector3(); private spin = 0; private rain: THREE.MeshStandardMaterial; private num: THREE.Texture; private sign: THREE.Texture; private extra = new THREE.Group();
  private geo: { body: THREE.Mesh; glass: THREE.Mesh; wheels: THREE.Mesh[] };

  private skin: THREE.Texture | null = null; private kit: CarKit;
  /** model: Nummer in CARS; fine: Folierung in voller Auflösung */
  constructor(base: CarKit, private light: Light, private model: number, private color: number, number: number, rich: boolean, private fine = false) {
    const stock = model < STOCK, kit = this.kit = stock ? stockKit(model, base) : base;
    const p = PAINT[color % PAINT.length], C = (s: string) => new THREE.Color(s);
    this.num = numberPlate(number);
    this.u = { uA: { value: C(p.a) }, uB: { value: C(p.b) }, uDeco: { value: C(p.deco) }, uKind: { value: p.kind }, uNum: { value: this.num }, uBrake: { value: 0 }, uBeam: { value: light.look.lights ? 1 : 0 }, uLit: { value: 1 }, uRefl: { value: null }, uReal: { value: 0 }, uSkin: { value: null } };
    this.paint(color);
    const mat = bodyMaterial(this.u, rich, false, stock), wmat = bodyMaterial(this.u, rich, true, stock);
    const glass = new THREE.MeshStandardMaterial({ color: 0x05070a, roughness: 0.04, metalness: 0, transparent: true, opacity: 0.62, blending: THREE.CustomBlending, blendSrc: THREE.SrcAlphaFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.ZeroFactor });
    glass.onBeforeCompile = (s) => { Object.assign(s.uniforms, { uRefl: this.u.uRefl, uReal: this.u.uReal }); s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>\nuniform samplerCube uRefl; uniform float uReal;`).replace("#include <opaque_fragment>", `if (uReal > .5) { vec3 rg = inverseTransformDirection(reflect(-geometryViewDir, normal), viewMatrix); totalSpecular = reflectedLight.directSpecular + min(textureLod(uRefl, rg, 0.).rgb, vec3(10.)) * EnvironmentBRDF(normal, geometryViewDir, vec3(.045), 1., .04); } outgoingLight = totalSpecular * 1.6 + totalDiffuse; diffuseColor.a = clamp(.5 + dot(totalSpecular, vec3(.4)), 0., 1.);\n#include <opaque_fragment>`); };
    for (const m of [mat, wmat, glass]) { m.envMap = light.env; m.envMapIntensity = 1; this.mats.push(m); }
    const add = (g: THREE.BufferGeometry, m: THREE.Material, to: THREE.Object3D) => { const q = new THREE.Mesh(g, m); this.meshes.push(q); to.add(q); return q; };
    const body = add(kit.geo.body1, mat, this.body), gl = add(kit.geo.glass1, glass, this.body); gl.renderOrder = 8; gl.visible = !stock; // Scheiben der Stock Cars stecken in der Folierung
    this.geo = { body, glass: gl, wheels: [] };
    for (const [name, at] of Object.entries(kit.wheels)) { const w = new THREE.Group(), inner = new THREE.Group(); w.position.set(...at); if (at[0] < 0) inner.rotation.y = Math.PI; w.add(inner); w.name = name; this.geo.wheels.push(add(kit.geo.wheel1, wmat, inner)); this.wheels.push(w); this.root.add(w); }
    const parts = tailParts(), std = (o: THREE.MeshStandardMaterialParameters) => { const m = new THREE.MeshStandardMaterial({ envMap: light.env, ...o }); m.onBeforeCompile = (s) => { s.uniforms.uLit = this.u.uLit; s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nuniform float uLit;").replace("#include <aomap_fragment>", "reflectedLight.directDiffuse *= uLit; reflectedLight.directSpecular *= uLit;").replace("#include <dithering_fragment>", "gl_FragColor.a = 0.;"); }; m.customProgramCacheKey = () => "trim"; this.mats.push(m); return m; };
    this.sign = licence(number); this.rain = std({ color: 0x3a0503, roughness: 0.25, emissive: 0xff1408, emissiveIntensity: 0.3 });
    for (const [g, m] of [[parts.pipes, std({ color: 0xb9b2a8, metalness: 1, roughness: 0.2, side: THREE.DoubleSide })], [parts.dark, std({ color: 0x08090a, roughness: 0.55, side: THREE.DoubleSide })], [parts.plate, std({ map: this.sign, roughness: 0.45 })], [parts.rain, this.rain]] as const) this.extra.add(new THREE.Mesh(g, m));
    if (!stock) this.body.add(this.extra); this.root.add(this.body);
    // Schatten: das Auto entlang der Sonne flach auf die Straße gedrückt; die Schablone verhindert doppeltes Abdunkeln
    const sm = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uL: { value: this.sunLocal }, uK: this.u.uLit }, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4, side: THREE.DoubleSide,
      stencilWrite: true, stencilRef: 1, stencilFunc: THREE.NotEqualStencilFunc, stencilZPass: THREE.ReplaceStencilOp,
      vertexShader: `uniform vec3 uL; void main(){ vec3 p = position; p -= uL * (max(p.y, 0.) / max(.2, uL.y)); p.y = .012; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); }`, fragmentShader: `uniform float uK; void main(){ gl_FragColor = vec4(.012, .016, .03, .62 * uK); }` });
    this.shadow = new THREE.Mesh(kit.geo.body2, sm); this.shadow.renderOrder = 2; this.shadow.frustumCulled = false;
    const bg = new THREE.PlaneGeometry(2.75, 5.7); bg.rotateX(-Math.PI / 2);
    this.blob = new THREE.Mesh(bg, new THREE.MeshBasicMaterial({ map: kit.blob, transparent: true, opacity: 0.85, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 })); this.blob.position.y = 0.01; this.blob.renderOrder = 1;
    this.root.add(this.shadow, this.blob); this.mats.push(sm, this.blob.material as THREE.Material);
    this.setLod(1);
  }
  reflect(map: THREE.Texture | null): void { this.u.uRefl.value = map; this.u.uReal.value = map ? 1 : 0; }
  paint(color: number): void { const p = PAINT[color % PAINT.length]; (this.u.uA.value as THREE.Color).set(p.a); (this.u.uB.value as THREE.Color).set(p.b); (this.u.uDeco.value as THREE.Color).set(p.deco); this.u.uKind.value = p.kind;
    if (this.model < STOCK && (!this.skin || color !== this.color)) { this.skin?.dispose(); this.u.uSkin.value = this.skin = livery(this.model, color, p, this.fine ? 2048 : 1024); } this.color = color; }
  setLod(l: number): void {
    if (l === this.lod) return;
    this.lod = l;
    const g = this.kit.geo; this.extra.visible = l < 2;
    this.geo.body.geometry = g[`body${l}`]; this.geo.glass.geometry = g[`glass${Math.min(1, l)}`];
    for (const w of this.geo.wheels) w.geometry = g[`wheel${Math.min(1, l)}`];
  }
  /** roll/pitch: Neigung des Aufbaus, steer: Einschlag der Vorderräder, travel: gerollter Weg in m */
  update(o: { roll: number; pitch: number; steer: number; travel: number; brake: boolean; lit: number }): void {
    this.body.rotation.set(o.pitch, 0, o.roll, "YXZ");
    this.spin += Math.min(o.travel / 0.36, 1.1);
    for (const w of this.wheels) { const front = w.name.startsWith("WheelFront"), inner = w.children[0]; w.rotation.y = front ? o.steer : 0; inner.children[0].rotation.x = (inner.rotation.y ? -1 : 1) * this.spin; }
    this.u.uBrake.value += ((o.brake ? 1 : 0) - this.u.uBrake.value) * 0.4; this.u.uLit.value = o.lit; this.rain.emissiveIntensity = 0.3 + 6 * this.u.uBrake.value;
    this.sunLocal.copy(this.light.dir).applyQuaternion(this.root.quaternion.clone().invert());
  }
  dispose(): void { for (const m of this.mats) m.dispose(); this.num.dispose(); this.skin?.dispose(); this.sign.dispose(); this.blob.geometry.dispose(); this.root.removeFromParent(); }
}
