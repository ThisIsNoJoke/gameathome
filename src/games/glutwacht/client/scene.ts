// client/scene.ts — Darstellung am Fernseher: Gelände, Figuren, Tiere, Feuerschein, Tag und Nacht, Nebel über Unentdecktem.
// Entstanden aus der Szene von Winterreich (gleicher Boden, gleiche Wälder), gekürzt und um Licht und Tiere erweitert.
import * as THREE from "three";
import { COLORS, NODE } from "../defs";
import { noise } from "../map";
import type { Assets } from "./assets";
import { FIRE_MAX, liteBlob, groundTones, liteGround, liteModel, liteParts, type LiteUniforms } from "./lite";
import { hideTexture } from "./sculpt";
import { beaconModel, BEAST_MODELS, chestModel, clayModel, fireModel, mudModel, ovenModel, spikesModel } from "./models";

const PARTS = /* glsl */ `
attribute vec2 aMat; // Struktur der Haut, Leuchten
attribute vec4 aPart; // Drehpunkt (z: Kniehöhe oder Seite), Körperteil + Anteil
attribute vec3 iTeam;
attribute vec4 iAnim; // Schrittphase, Gehstärke (Drache: Flug), Zubeißen, Aufblitzen bei Treffern
varying vec2 vMat;
varying vec3 vHide;
varying float vBuild;
varying vec3 vWorld;
vec2 rot2(vec2 v, float a) { float c = cos(a), s = sin(a); return vec2(c * v.x - s * v.y, s * v.x + c * v.y); }
void animate(inout vec3 p, inout vec3 n) {
  float k = floor(aPart.w + .001), wt = min(1., (aPart.w - k) / .98), ph = iAnim.x, w = iAnim.y;
  vec3 q = p, m = n;
  if (k < .5) return;
  if (k < 2.5) { // Läufe: Schwung aus der Schulter, beim Vorsetzen knickt das Knie
    float t = ph + (k > 1.5 ? 3.1416 : 0.), knee = smoothstep(aPart.z * 1.25, aPart.z * .8, p.y), b = -max(0., cos(t)) * .95 * w * knee, a = sin(t) * .55 * w;
    q.xy = vec2(aPart.x, aPart.z) + rot2(q.xy - vec2(aPart.x, aPart.z), b);
    q.xy = aPart.xy + rot2(q.xy - aPart.xy, a); m.xy = rot2(m.xy, a + b);
  } else if (k < 3.5) {
    float a = iAnim.z > 0. ? .42 * sin(iAnim.z * 6.) + .06 : sin(ph * .5) * .05;
    q.xy = aPart.xy + rot2(q.xy - aPart.xy, a); m.xy = rot2(m.xy, a);
  } else if (k < 4.5) {
    float far = aPart.x - p.x, a = sin(ph * .7 - far * 1.1) * .16;
    q.xz = aPart.xz + rot2(q.xz - aPart.xz, a * min(1.6, .4 + far)); m.xz = rot2(m.xz, a);
  } else if (k < 6.5) { // Flügel: biegen sich nach außen durch, am Boden halb angelegt
    float sd = k < 5.5 ? 1. : -1., far = abs(p.z - aPart.z), a = mix(1.0 + sin(ph * .4) * .04 - far * .09, sin(ph) * .5 + sin(ph - 1.1) * .13 * far + .1, w);
    vec2 r = vec2((p.z - aPart.z) * sd * mix(.72, 1., w), p.y - aPart.y);
    r = rot2(r, a); q.z = aPart.z + r.x * sd; q.y = aPart.y + r.y; q.x -= (1. - w) * far * .36;
    vec2 e = rot2(vec2(m.z * sd, m.y), a); m.z = e.x * sd; m.y = e.y;
  } else if (k > 7.5 && k < 8.5) { // Drachenhals: im Flug gestreckt, zum Beißen und Speien gesenkt
    float a = -.55 * w - .8 * sin(min(iAnim.z, 1.) * 3.1416) * step(0., iAnim.z) * (1. - .6 * w) + sin(ph * .5) * .04;
    q.xy = aPart.xy + rot2(q.xy - aPart.xy, a); m.xy = rot2(m.xy, a);
  } else if (k > 8.5) { // Drachenschwanz: am Boden im Bogen, im Flug hebt und streckt er sich
    float far = max(0., aPart.x - p.x), a = sin(ph * .8 - far * .9) * .09 * min(1.5, far);
    q.z *= mix(1., .3, w); q.y += w * far * .32; q.xz = aPart.xz + rot2(q.xz - aPart.xz, a); m.xz = rot2(m.xz, a);
  } else {
    float a = -.85 * w + sin(ph + aPart.x * 2. + sign(p.z) * 1.57) * .22 * (1. - w);
    q.xy = aPart.xy + rot2(q.xy - aPart.xy, a); m.xy = rot2(m.xy, a);
  }
  p = mix(p, q, wt); n = normalize(mix(n, m, wt));
}
vec3 hideUv() { return vec3(position.x * 1.15, (position.y + position.z) * 1.9, aMat.x); }
`;
const PART_NORMAL = "{ vec3 pp = position; animate(pp, objectNormal); }";
const PART_POS = "vBuild = 1.; { vec3 nn = vec3(0., 1., 0.); animate(transformed, nn); } vHide = hideUv();";
/** Fell oder Schuppen aus der gemeinsamen Struktur-Textur */
const HIDE = "{ vec4 hd = texture2D(uHide, vHide.xy); diffuseColor.rgb *= vHide.z >= 0. ? mix(1., .45 + hd.r * 1.1, min(1., vHide.z)) : .5 + hd.g * .85; }";

/** Für alle Oberflächen gleich: ziehende Wolkenschatten, Dunst in der Ferne, Nebel des Krieges */
const MOOD = /* glsl */ `
{
  vec2 cp = vWorld.xz * .045 + vec2(uTime * .012, uTime * .007);
  float cs = sin(cp.x * 2.1 + sin(cp.y * 1.7)) * sin(cp.y * 2.3 + sin(cp.x * 1.3)) + .5 * sin(cp.x * 5.1 + cp.y * 3.7);
  gl_FragColor.rgb *= mix(vec3(.60, .66, .78), vec3(1.08, 1.05, 1.), smoothstep(-.75, .35, cs));
  float hz = smoothstep(26., 95., distance(vWorld, cameraPosition));
  gl_FragColor.rgb = mix(gl_FragColor.rgb, uHaze.rgb, min(1., hz * .6 + uHaze.a));
  if (uFogOn > .5) {
    float f = texture2D(uFog, vWorld.xz / uSize).r;
    float seen = smoothstep(.04, .42, f), lit = smoothstep(.5, .95, f);
    vec3 c = gl_FragColor.rgb;
    c = mix(mix(vec3(dot(c, vec3(.3, .55, .15))), c, .45) * vec3(.42, .48, .62), c, lit);
    vec2 p = vWorld.xz * .16;
    float cloud = sin(p.x * 1.7 + uTime * .22 + sin(p.y * 1.3)) * sin(p.y * 1.9 - uTime * .17 + sin(p.x)) * .5 + .5;
    cloud = mix(cloud, sin(p.x * 5.3 - uTime * .1 + cloud * 3.) * sin(p.y * 4.7 + cloud * 2.) * .5 + .5, .35);
    gl_FragColor.rgb = mix(uHaze.rgb * mix(.05, .16, cloud), c, seen);
  }
}`;

// Relief aus der Helligkeit der Textur: gibt Stein, Stroh und Schnee Tiefe, ohne zusätzliche Bilder zu laden
const RELIEF = /* glsl */ `
vec3 relief(vec3 pos, vec3 n, float h, float k) {
  vec3 sx = dFdx(pos), sy = dFdy(pos), r1 = cross(sy, n), r2 = cross(n, sx);
  float det = dot(sx, r1);
  vec3 g = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2) * k;
  return normalize(abs(det) * n - g);
}`;

type ModelOpt = { ore?: boolean; skin: boolean; snow: number; relief: number; leaf?: boolean; build?: boolean; shine: number };

function modelMaterial(a: Assets, name: string, arr: "big" | "small", u: Uniforms, o: ModelOpt, depth: boolean): THREE.Material {
  const mat = depth ? new THREE.MeshDepthMaterial({ side: THREE.DoubleSide }) : new THREE.MeshPhongMaterial({ color: "#ffffff", specular: new THREE.Color(o.shine, o.shine, o.shine), shininess: 34, side: THREE.DoubleSide });
  const m = a.models[name];
  const own = { uLo: { value: new THREE.Vector3(...m.lo) }, uExt: { value: new THREE.Vector3(m.hi[0] - m.lo[0], m.hi[1] - m.lo[1], m.hi[2] - m.lo[2]) }, uBones: { value: a.bones[name] ?? null }, uArr: { value: a.tex[arr] }, uSnow: { value: o.snow } };
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u, own);
    s.vertexShader = s.vertexShader.replace("#include <common>", /* glsl */ `#include <common>
      attribute vec2 aUv; attribute vec4 aInf; attribute vec3 iTeam; attribute vec4 iAnim;
      uniform vec3 uLo, uExt; uniform highp sampler2D uBones;
      varying vec3 vUvw; varying vec3 vTeam; varying float vFlag; varying vec3 vWorld; varying vec3 vUpN; varying float vBuild;
      mat4 bone(float b, float f) {
        int x = int(b + .5) * 3, y = int(f + .5);
        vec4 r0 = texelFetch(uBones, ivec2(x, y), 0), r1 = texelFetch(uBones, ivec2(x + 1, y), 0), r2 = texelFetch(uBones, ivec2(x + 2, y), 0);
        return mat4(r0.x, r1.x, r2.x, 0., r0.y, r1.y, r2.y, 0., r0.z, r1.z, r2.z, 0., r0.w, r1.w, r2.w, 1.);
      }
      mat4 gM;`)
      .replace("void main() {", o.skin ? `void main() {
        float wt = floor(aInf.w / 4.) / 63.;
        gM = (bone(aInf.x, iAnim.x) * wt + bone(aInf.y, iAnim.x) * (1. - wt)) * (1. - iAnim.z) + (bone(aInf.x, iAnim.y) * wt + bone(aInf.y, iAnim.y) * (1. - wt)) * iAnim.z;` : "void main() { gM = mat4(1.);")
      .replace("#include <beginnormal_vertex>", "vec3 objectNormal = normalize(mat3(gM) * normal.xyz + vec3(0., 1e-5, 0.));")
      .replace("#include <begin_vertex>", `vec3 transformed = (gM * vec4(uLo + position.xyz * uExt, 1.)).xyz;
        vUvw = vec3(aUv, aInf.z); vFlag = mod(aInf.w, 4.); vTeam = iTeam; vBuild = 1.;
        ${o.leaf ? "transformed.xz += sin(iAnim.w * 1.3 + instanceMatrix[3].x * 2. + transformed.y) * .012 * transformed.y;" : ""}
        ${o.build ? "if (iAnim.x < 1.) vBuild = iAnim.x * iAnim.y - transformed.y + .12;" : ""}`)
      .replace("#include <project_vertex>", `#include <project_vertex>
        vWorld = (instanceMatrix * vec4(transformed, 1.)).xyz;
        vUpN = ${depth ? "vec3(0., 1., 0.)" : "mat3(instanceMatrix) * objectNormal"};`);
s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
      precision highp sampler2DArray;
      varying vec3 vUvw; varying vec3 vTeam; varying float vFlag; varying vec3 vWorld; varying vec3 vUpN; varying float vBuild;
      uniform sampler2DArray uArr; uniform sampler2D uFog; uniform float uSize, uFogOn, uTime, uSnow; uniform vec4 uHaze;
      ${depth ? "" : RELIEF}`)
      .replace("#include <clipping_planes_fragment>", `if (vBuild < 0.) discard;
        vec4 tx = texture(uArr, vec3(vUvw.xy, floor(vUvw.z + .5)));
        if (vFlag > 1.5 && vFlag < 2.5 && tx.a < ${o.leaf ? ".34" : ".45"}) discard;`);
    if (depth) return;
    s.fragmentShader = s.fragmentShader
      .replace("#include <color_fragment>", `
        vec3 alb = tx.rgb;
        if (vFlag > .5 && vFlag < 1.5) alb *= mix(vTeam * 1.25, vec3(1.), tx.a);
        else if (vFlag > 2.5) alb *= mix(vec3(.30, .16, .07), vec3(1.), tx.a);
        ${o.ore ? "float vein = smoothstep(.035, .13, tx.r - tx.b); alb = mix(alb * .8, vec3(1.15, .66, .13), vein);" : ""}
        float lum = dot(alb, vec3(.33));
        float up = normalize(vUpN).y * (gl_FrontFacing ? 1. : -1.);
        float drift = smoothstep(.42, .74, up + (lum - .16) * .8) * uSnow;
        alb = mix(alb, vec3(.80, .85, .93) * (.86 + lum * .4), drift);
        ${o.leaf ? "alb = pow(alb, vec3(1.25)) * (.42 + .62 * smoothstep(.3, 3.4, vWorld.y));" : ""}
        diffuseColor.rgb *= alb;`)
      .replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
        ${o.relief ? `normal = relief(-vViewPosition, normal, lum, ${o.relief.toFixed(3)});` : ""}
        ${o.leaf ? "normal = normalize(mix(normal, (viewMatrix * vec4(0., 1., 0., 0.)).xyz, .62));" : ""}`)
      .replace("#include <specularmap_fragment>", "float specularStrength = .25 + lum;")
      .replace("#include <opaque_fragment>", "#include <opaque_fragment>\n" + MOOD);
  };
  mat.customProgramCacheKey = () => "model" + depth + JSON.stringify({ ...o, snow: 0 });
  return mat;
}

/** Viele Kopien eines Modells aus world/, bei Figuren mit Skelett-Animation aus der Bone-Textur */
export class ModelBatch {
  n = 0;
  meshes: THREE.InstancedMesh[] = [];
  private mat4: THREE.InstancedBufferAttribute;
  private team: THREE.InstancedBufferAttribute;
  private anim: THREE.InstancedBufferAttribute;
  private looks: { full: THREE.Material; lite: THREE.Material }[] = [];
  constructor(a: Assets, public name: string, private cap: number, u: Uniforms, o: ModelOpt) {
    this.team = new THREE.InstancedBufferAttribute(new Float32Array(cap * 3), 3);
    this.anim = new THREE.InstancedBufferAttribute(new Float32Array(cap * 4), 4);
    this.mat4 = new THREE.InstancedBufferAttribute(new Float32Array(cap * 16), 16);
    for (const part of a.geo[name]) {
      const g = part.g.clone();
      g.setAttribute("iTeam", this.team);
      g.setAttribute("iAnim", this.anim);
      const look = { full: modelMaterial(a, name, part.arr, u, o, false), lite: liteModel(a, name, part.arr, u, o) };
      this.looks.push(look);
      const im = new THREE.InstancedMesh(g, look.full, 1);
      im.instanceMatrix = this.mat4;
      im.customDepthMaterial = modelMaterial(a, name, part.arr, u, o, true);
      im.frustumCulled = false; im.castShadow = im.receiveShadow = true; im.count = 0;
      this.meshes.push(im);
    }
  }
  setLite(on: boolean): void { this.meshes.forEach((m, i) => { m.material = this.looks[i][on ? "lite" : "full"]; }); }
  begin(): void { this.n = 0; }
  add(x: number, y: number, z: number, ry: number, s: number, team: THREE.Color, a0 = 1, a1 = 1, a2 = 0, a3 = 0, sy = s, sx = s): void {
    if (this.n >= this.cap) return;
    const m = this.mat4.array as Float32Array, i = this.n * 16, c = Math.cos(ry) * s, q = Math.sin(ry) * s;
    m[i] = (c / s) * sx; m[i + 1] = 0; m[i + 2] = (-q / s) * sx; m[i + 3] = 0; m[i + 4] = 0; m[i + 5] = sy; m[i + 6] = 0; m[i + 7] = 0;
    m[i + 8] = q; m[i + 9] = 0; m[i + 10] = c; m[i + 11] = 0; m[i + 12] = x; m[i + 13] = y; m[i + 14] = z; m[i + 15] = 1;
    this.team.setXYZ(this.n, team.r, team.g, team.b);
    this.anim.setXYZW(this.n++, a0, a1, a2, a3);
  }
  /** Freie Lage im Raum, z. B. für Pfeile und Liegende */
  addMatrix(m: THREE.Matrix4, team: THREE.Color, a0 = 1, a1 = 1): void {
    if (this.n >= this.cap) return;
    m.toArray(this.mat4.array as Float32Array, this.n * 16);
    this.team.setXYZ(this.n, team.r, team.g, team.b);
    this.anim.setXYZW(this.n++, a0, a1, 0, 0);
  }
  end(): void {
    for (const im of this.meshes) { im.count = this.n; im.visible = this.n > 0; }
    if (!this.n) return;
    for (const [a, k] of [[this.mat4, 16], [this.team, 3], [this.anim, 4]] as [THREE.BufferAttribute, number][]) { a.clearUpdateRanges(); a.addUpdateRange(0, this.n * k); a.needsUpdate = true; }
  }
}

export type Uniforms = LiteUniforms;

const hide = hideTexture();
function patch(mat: THREE.Material, u: Uniforms, o: { plain?: boolean }): void {
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u, { uHide: { value: hide } });
    const isDepth = s.vertexShader.includes("vHighPrecisionZW");
    if (o.plain) {
      s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vWorld;")
        .replace("#include <project_vertex>", "#include <project_vertex>\nvWorld = (modelMatrix * vec4(transformed, 1.)).xyz;");
    } else {
      s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\n" + PARTS)
        .replace("#include <beginnormal_vertex>", "#include <beginnormal_vertex>\n" + (isDepth ? "" : PART_NORMAL))
        .replace("#include <begin_vertex>", "#include <begin_vertex>\n" + PART_POS)
        .replace("#include <color_vertex>", "vColor.rgb = mix(color * iTeam, vec3(1.), max(iAnim.w, 0.));\nvMat = aMat;")
        .replace("#include <project_vertex>", "#include <project_vertex>\nvWorld = (modelMatrix * instanceMatrix * vec4(transformed, 1.)).xyz;");
    }
    s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
      varying vec3 vWorld; ${o.plain ? "" : "varying vec2 vMat; varying float vBuild; varying vec3 vHide; uniform sampler2D uHide;"}
      uniform sampler2D uFog; uniform float uSize, uFogOn, uTime; uniform vec4 uHaze;`);
    if (isDepth) {
      if (!o.plain) s.fragmentShader = s.fragmentShader.replace("#include <clipping_planes_fragment>", "if (vBuild < 0.) discard;");
      return;
    }
    if (!o.plain) {
      s.fragmentShader = s.fragmentShader.replace("#include <clipping_planes_fragment>", "if (vBuild < 0.) discard;")
        .replace("#include <color_fragment>", "#include <color_fragment>\n" + HIDE)
        .replace("#include <emissivemap_fragment>", "totalEmissiveRadiance += vColor.rgb * vMat.y;");
    }
    s.fragmentShader = s.fragmentShader.replace("#include <opaque_fragment>", "#include <opaque_fragment>\n" + MOOD);
  };
  mat.customProgramCacheKey = () => JSON.stringify(o);
}

/** Viele Kopien eines Modells in einem Zeichenaufruf */
export class Batch {
  mesh: THREE.InstancedMesh;
  n = 0;
  private team: THREE.InstancedBufferAttribute;
  private anim: THREE.InstancedBufferAttribute;
  constructor(geo: THREE.BufferGeometry, private cap: number, mat: THREE.Material, depth: THREE.Material | null) {
    const g = geo.clone();
    this.team = new THREE.InstancedBufferAttribute(new Float32Array(cap * 3), 3);
    this.anim = new THREE.InstancedBufferAttribute(new Float32Array(cap * 4), 4);
    g.setAttribute("iTeam", this.team);
    g.setAttribute("iAnim", this.anim);
    this.mesh = new THREE.InstancedMesh(g, mat, cap);
    this.mesh.frustumCulled = false;
    this.mesh.receiveShadow = true;
    if (depth) { this.mesh.castShadow = true; this.mesh.customDepthMaterial = depth; }
    this.mesh.count = 0;
  }
  begin(): void { this.n = 0; }
  add(x: number, y: number, z: number, ry: number, s: number, team: THREE.Color, a0 = 0, a1 = 0, a2 = -1, a3 = 0, sy = s, tilt = 0): void {
    if (this.n >= this.cap) return;
    const m = this.mesh.instanceMatrix.array as Float32Array, i = this.n * 16;
    const c = Math.cos(ry), n = Math.sin(ry), ct = Math.cos(tilt), st = Math.sin(tilt);
    // Y-Drehung nach Z-Neigung
    m[i] = c * ct * s; m[i + 1] = st * s; m[i + 2] = -n * ct * s; m[i + 3] = 0;
    m[i + 4] = -c * st * sy; m[i + 5] = ct * sy; m[i + 6] = n * st * sy; m[i + 7] = 0;
    m[i + 8] = n * s; m[i + 9] = 0; m[i + 10] = c * s; m[i + 11] = 0;
    m[i + 12] = x; m[i + 13] = y; m[i + 14] = z; m[i + 15] = 1;
    this.team.setXYZ(this.n, team.r, team.g, team.b);
    this.anim.setXYZW(this.n, a0, a1, a2, a3);
    this.n++;
  }
  end(): void {
    this.mesh.count = this.n;
    this.mesh.visible = this.n > 0;
    if (!this.n) return;
    for (const [a, k] of [[this.mesh.instanceMatrix, 16], [this.team, 3], [this.anim, 4]] as [THREE.BufferAttribute, number][]) {
      a.clearUpdateRanges(); a.addUpdateRange(0, this.n * k); a.needsUpdate = true;
    }
  }
}

type Puff = { x: number; y: number; z: number; vx: number; vy: number; vz: number; life: number; max: number; size: number; grow: number; r: number; g: number; b: number; a: number };
type Shot = { x0: number; y0: number; z0: number; x1: number; y1: number; z1: number; t: number; dur: number };

/** Figuren der Mitspieler, der Reihe nach vergeben */
const FOLK = ["villager", "villagerF", "villager2", "villagerF2", "villager3", "villagerF3"];
/** Steht still und wird nur bei Bedarf neu verteilt */
const STILL = /^(tree|bush|mine|rock|arrow)/;
const MAXP = 1100, LIGHTS = 4;

export class Scene {
  renderer: THREE.WebGLRenderer;
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(32, 1, 1, 220);
  u: Uniforms = { uFog: { value: null }, uSize: { value: 64 }, uFogOn: { value: 1 }, uTime: { value: 0 }, uHaze: { value: new THREE.Vector4(0.36, 0.43, 0.55, 0) }, uSunC: { value: new THREE.Color() }, uSkyC: { value: new THREE.Color() }, uGndC: { value: new THREE.Color() }, uFire: { value: FIRE_MAX }, uGlow: { value: new THREE.Vector3() }, uBig: { value: [0, 1, 2, 3].map(() => new THREE.Vector4()) } };
  private bigN = 0;
  private a!: Assets;
  private models: Record<string, ModelBatch> = {};
  private things: Record<string, Batch> = {};
  teams = COLORS.map((c) => new THREE.Color(c));
  white = new THREE.Color("#ffffff");
  size = 64;
  target = new THREE.Vector3(32, 0, 32);
  dist = 26;
  time = 0;
  quality = 2;
  private root: THREE.Group | null = null;
  private sun: THREE.DirectionalLight;
  private sky: THREE.HemisphereLight;
  private lamps: THREE.PointLight[] = [];
  private glow: THREE.PointLight;
  private uMat: THREE.Material; private uDepth: THREE.Material; private liteMat: THREE.Material;
  private grounds: THREE.Mesh[] = []; private groundLook: { full: THREE.Material; lite: THREE.Material } | null = null; private tones: THREE.Color[] = [];
  private shade = new Float32Array(1); private mapDirty = false; private litAt = -1; private near: { x: number; z: number; y: number; power: number }[] = [];
  private blobs: THREE.InstancedMesh; private blobN = 0;
  /** Zeilen im Bild, wenn sparsam gezeichnet wird. Der Browser vergrößert auf den ganzen Schirm. */
  rows = 720;
  get lite(): boolean { return this.quality === 0; }
  private wear = new Uint8Array(1); private wearTex: THREE.DataTexture | null = null; private uWear = { value: null as THREE.Texture | null };
  private stones: { x: number; y: number; r: number; k: number }[] = [];
  private h = new Float32Array(1);
  private pad = 16;
  private hs = 1;
  private fogTex: THREE.DataTexture | null = null;
  private fogCur = new Float32Array(1);
  nodes = new Map<number, { t: number; x: number; y: number }>();
  private nodesDirty = true;
  private lastCam = new THREE.Vector3(-99, 0, 0);
  private puffs: Puff[] = [];
  private pGeo = new THREE.BufferGeometry();
  private shots: Shot[] = [];
  private snow: THREE.Points;
  private rings: THREE.InstancedMesh; private ringN = 0;
  private bars: THREE.Mesh<THREE.InstancedBufferGeometry, THREE.ShaderMaterial>;
  private discs: THREE.InstancedMesh; private warns: THREE.InstancedMesh; private warnN = 0;
  private yaw = Math.PI / 4;
  shake = 0;

  constructor(public canvas: HTMLCanvasElement, light = false) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: !light, alpha: false, powerPreference: "high-performance" });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.02;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.scene.background = new THREE.Color(0.03, 0.04, 0.055);
    this.scene.add((this.sky = new THREE.HemisphereLight("#9fbbe8", "#565a68", 1.35)));
    this.sun = new THREE.DirectionalLight("#ffd9ae", 3.7);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048);
    this.sun.shadow.bias = -0.0006;
    this.sun.shadow.normalBias = 0.04;
    this.scene.add(this.sun, this.sun.target);
    // Feste Zahl an Lichtern: Ändert sie sich, müsste die Grafikkarte alles neu übersetzen
    for (let i = 0; i < LIGHTS; i++) { const l = new THREE.PointLight("#ff9a45", 0, 17, 1.5); this.lamps.push(l); this.scene.add(l); }
    this.scene.add((this.glow = new THREE.PointLight("#ffc48a", 0, 20, 1.2)));

    this.uMat = new THREE.MeshLambertMaterial({ vertexColors: true });
    this.uDepth = new THREE.MeshDepthMaterial();
    patch(this.uMat, this.u, {}); patch(this.uDepth, this.u, {});
    this.liteMat = liteParts(this.u, hide, PARTS, PART_POS, PART_NORMAL);

    for (const [k, m] of Object.entries(BEAST_MODELS)) this.things[k] = this.batch(m().build(), k === "dragon" ? 2 : 60);
    this.things.fire = this.batch(fireModel().build(), 40);
    this.things.beacon = this.batch(beaconModel().build(), 8);
    this.things.chest = this.batch(chestModel(false).build(), 30);
    this.things.chestOpen = this.batch(chestModel(true).build(), 30);
    this.things.oven = this.batch(ovenModel().build(), 20);
    this.things.spikes = this.batch(spikesModel().build(), 90);
    this.things.mud = this.batch(mudModel().build(), 90);
    this.things.clay = this.batch(clayModel().build(), 60);

    // Partikel
    for (const [n, k] of [["position", 3], ["aCol", 4], ["aSize", 1]] as [string, number][]) this.pGeo.setAttribute(n, new THREE.BufferAttribute(new Float32Array(MAXP * k), k).setUsage(THREE.DynamicDrawUsage));
    const pm = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, uniforms: { uScale: { value: 500 } },
      vertexShader: "attribute vec4 aCol; attribute float aSize; varying vec4 vC; uniform float uScale; void main(){ vC=aCol; vec4 p=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*p; gl_PointSize=aSize*uScale/-p.z; }",
      fragmentShader: "varying vec4 vC; void main(){ float d=length(gl_PointCoord-.5)*2.; if(d>1.) discard; gl_FragColor=vec4(vC.rgb, vC.a*smoothstep(1.,.35,d)); }",
    });
    const pts = new THREE.Points(this.pGeo, pm); pts.frustumCulled = false; pts.renderOrder = 3; pts.name = "puffs";
    this.scene.add(pts);

    // Schneefall: feste Punkte, die im Shader um die Kamera herum umlaufen
    const sg = new THREE.BufferGeometry(), sp = new Float32Array(2600 * 3);
    for (let i = 0; i < sp.length; i++) sp[i] = Math.random();
    sg.setAttribute("position", new THREE.BufferAttribute(sp, 3));
    const sm = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, uniforms: { uT: this.u.uTime, uC: { value: this.target }, uScale: { value: 500 }, uR: { value: 44 }, uW: { value: 0 } },
      vertexShader: "uniform float uT,uScale,uR,uW; uniform vec3 uC; varying float vA; void main(){ vec3 q=position; vec3 p=vec3(q.x*uR+sin(uT*.6+q.z*40.)*.8+uT*(.5+uW*9.), -uT*(1.+q.z*.8+uW*4.), q.z*uR+cos(uT*.5+q.x*40.)*.8); p.x=mod(p.x-uC.x,uR)-uR*.5+uC.x; p.z=mod(p.z*7.3-uC.z,uR)-uR*.5+uC.z; p.y=mod(p.y+q.y*22.,22.); vec4 v=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v; gl_PointSize=(.07+q.x*.07)*uScale/-v.z; vA=.75; }",
      fragmentShader: "varying float vA; void main(){ float d=length(gl_PointCoord-.5)*2.; if(d>1.) discard; gl_FragColor=vec4(1.,1.,1.,vA*(1.-d*.6)); }",
    });
    this.snow = new THREE.Points(sg, sm); this.snow.frustumCulled = false; this.snow.renderOrder = 4;
    this.scene.add(this.snow);

    this.snow.geometry.setDrawRange(0, 700);

    // Ringe unter den Figuren, Warnflächen
    const flat = (g: THREE.BufferGeometry, op: number, cap: number, add = false) => {
      const im = new THREE.InstancedMesh(g, new THREE.MeshBasicMaterial({ transparent: true, opacity: op, depthWrite: false, toneMapped: false, side: THREE.DoubleSide, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending }), cap);
      im.frustumCulled = false; im.count = 0; im.renderOrder = 1;
      im.setColorAt(0, this.white);
      this.scene.add(im);
      return im;
    };
    this.rings = flat(new THREE.RingGeometry(0.86, 1, 28).rotateX(-Math.PI / 2), 0.95, 200);
    this.discs = flat(new THREE.CircleGeometry(1, 40).rotateX(-Math.PI / 2), 0.3, 24);
    this.warns = flat(new THREE.RingGeometry(0.93, 1, 44).rotateX(-Math.PI / 2), 0.95, 24);
    // Warnflächen müssen immer ganz zu sehen sein, auch wo das Gelände höher liegt
    for (const m of [this.discs, this.warns]) (m.material as THREE.Material).depthTest = false;
    this.blobs = flat(new THREE.CircleGeometry(1, 14).rotateX(-Math.PI / 2), 0.34, 160); this.blobs.material = liteBlob(); this.blobs.renderOrder = 0;

    // Lebensbalken
    const bg = new THREE.InstancedBufferGeometry();
    bg.setAttribute("position", new THREE.Float32BufferAttribute([-0.5, 0, 0, 0.5, 0, 0, 0.5, 1, 0, -0.5, 1, 0], 3));
    bg.setIndex([0, 1, 2, 0, 2, 3]);
    bg.setAttribute("iPos", new THREE.InstancedBufferAttribute(new Float32Array(300 * 4), 4));
    bg.setAttribute("iBar", new THREE.InstancedBufferAttribute(new Float32Array(300 * 2), 2));
    this.bars = new THREE.Mesh(bg, new THREE.ShaderMaterial({
      transparent: true, depthTest: false, uniforms: { uAspect: { value: 1 } },
      vertexShader: "attribute vec4 iPos; attribute vec2 iBar; varying vec2 vU; varying vec2 vB; void main(){ vU=position.xy+vec2(.5,0.); vB=iBar; vec4 p=viewMatrix*vec4(iPos.xyz,1.); p.xy+=position.xy*vec2(iPos.w,.16); gl_Position=projectionMatrix*p; }",
      fragmentShader: "varying vec2 vU; varying vec2 vB; void main(){ vec3 c=vB.y<.5?vec3(.42,.85,.35):vB.y<1.5?vec3(.93,.26,.24):vec3(.98,.77,.25); bool e=vU.x<.04||vU.x>.96||vU.y<.2||vU.y>.8; gl_FragColor=vec4(e||vU.x>vB.x?vec3(.05,.08,.14):c, e?.85:.95); }",
    }));
    this.bars.frustumCulled = false; this.bars.renderOrder = 5;
    this.scene.add(this.bars);
  }

  setAssets(a: Assets): void {
    this.a = a;
    this.tones = groundTones(a);
    const add = (n: string, cap: number, o: ModelOpt) => { const b = new ModelBatch(a, n, cap, this.u, o); this.models[n] = b; for (const m of b.meshes) this.scene.add(m); };
    const man: ModelOpt = { skin: true, snow: 0, relief: 0, shine: 0.16 };
    for (const n of FOLK) add(n, 8, man);
    const house: ModelOpt = { skin: false, snow: 0.85, relief: 0.05, build: true, shine: 0.04 };
    for (const n of ["a1_house", "a1_house2", "a1_depot", "tower", "w1_post"]) add(n, n === "w1_post" ? 180 : 40, { ...house, snow: n === "w1_post" ? 0.4 : 0.85 });
    add("w1_wall", 180, { ...house, snow: 0.35 });
    const tree: ModelOpt = { skin: false, snow: 0.12, relief: 0, leaf: true, shine: 0 };
    for (const n of ["tree0", "tree1", "tree2"]) add(n, n === "tree2" ? 700 : 1500, tree);
    add("bush", 160, { ...tree, snow: 0.5 });
    const rock: ModelOpt = { skin: false, snow: 0.55, relief: 0.06, shine: 0.12 };
    for (const n of ["mine1", "mine2"]) add(n, 120, { ...rock, snow: 0.3 });
    for (const n of ["rock1", "rock2"]) add(n, 200, rock);
    add("arrow", 60, { ...rock, snow: 0, relief: 0 });
  }

  private batch(g: THREE.BufferGeometry, cap: number): Batch {
    const b = new Batch(g, cap, this.uMat, this.uDepth);
    this.scene.add(b.mesh);
    return b;
  }

  // ---------- Karte ----------
  loadMap(size: number, terrain: string, starts: { x: number; y: number }[], nodes: number[][], seed: number, explored: string): void {
    this.size = size;
    this.u.uSize.value = size;
    if (this.root) { this.scene.remove(this.root); this.root.traverse((o) => { if (o instanceof THREE.Mesh) o.geometry.dispose(); }); }
    this.root = new THREE.Group();
    this.scene.add(this.root);
    this.puffs = []; this.shots = [];

    const pad = this.pad, n = size + pad * 2 + 1;
    this.hs = n;
    this.h = new Float32Array(n * n);
    const ice = (x: number, y: number) => x >= 0 && y >= 0 && x < size && y < size && terrain[y * size + x] === "1";
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const x = i - pad, y = j - pad;
      let v = noise(x / 10, y / 10, seed + 40) * 1.9 + noise(x / 3.5, y / 3.5, seed + 41) * 0.32;
      for (const s of starts) { const d = Math.hypot(x - s.x, y - s.y); if (d < 7) v = 0.95 + (v - 0.95) * Math.max(0, Math.min(1, (d - 3) / 4)); }
      let lake = 0;
      for (const [a, b] of [[0, 0], [-1, 0], [0, -1], [-1, -1]]) if (ice(x + a, y + b)) lake++;
      if (lake) v = lake === 4 ? 0.02 : 0.3;
      const out = Math.max(0, -x, -y, x - size, y - size);
      // Ringsum Berge: hinten hoch, vorne flach, damit sie nie die Sicht verdecken
      const far = Math.max(-x, -y, 0) >= Math.max(x - size, y - size, 0) ? 1.25 : 0.42;
      const crag = 0.35 + noise(x / 4.2, y / 4.2, seed + 3) * 1.1 + Math.abs(noise(x / 1.7, y / 1.7, seed + 4) - 0.5) * 0.7;
      this.h[j * n + i] = v + (out > 1 ? Math.min(9, (out - 1) * 0.8) * crag * far : 0);
    }
    // Acht Bodenarten, gemischt nach Lage. Die Grenzen entstehen im Shader aus der Struktur der Texturen.
    const forest = new Float32Array(size * size);
    for (const [, t, x, y] of nodes) if (t === 0) for (let b = -2; b <= 2; b++) for (let a = -2; a <= 2; a++) if (x + a >= 0 && y + b >= 0 && x + a < size && y + b < size) forest[(y + b) * size + x + a] += 0.16 / (1 + Math.hypot(a, b));
    const pos = new Float32Array(n * n * 3), wa = new Float32Array(n * n * 4), wb = new Float32Array(n * n * 4), other = new Float32Array(n * n * 4);
    const lum = this.tones.map((c) => 0.35 + (c.r + c.g + c.b) / 3);
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const x = i - pad, y = j - pad, p = j * n + i;
      pos[p * 3] = x; pos[p * 3 + 1] = this.h[p]; pos[p * 3 + 2] = y;
      const hx = this.h[j * n + Math.min(n - 1, i + 1)] - this.h[j * n + Math.max(0, i - 1)], hy = this.h[Math.min(n - 1, j + 1) * n + i] - this.h[Math.max(0, j - 1) * n + i];
      const slope = Math.hypot(hx, hy) / 2;
      let lake = 0;
      for (const [a, b] of [[0, 0], [-1, 0], [0, -1], [-1, -1]]) if (ice(x + a, y + b)) lake++;
      const g = noise(x / 5.5, y / 5.5, seed + 22) * 0.65 + noise(x / 2, y / 2, seed + 23) * 0.35;
      const w = [1, 0, 0, 0, 0, 0, 0, 0]; // Schnee, Schnee+Fels, Fels, Kies, Waldboden, Eis, Schneematsch, Pflaster
      w[1] = Math.max(0, Math.min(1.2, (g - 0.56) * 6));
      w[2] = Math.max(0, Math.min(2.5, (slope - 0.42) * 5));
      const inside = x >= 0 && y >= 0 && x < size && y < size;
      if (inside) w[4] = Math.min(1.1, Math.max(0, forest[y * size + x] - 0.42) * 1.5);
      if (lake === 4) { w[0] = 0.12; w[1] = w[4] = 0; w[5] = 1.6; } else if (lake) { w[5] = 0.55; w[6] = 0.35; }
      wa.set(w.slice(0, 4), p * 4); wb.set(w.slice(4), p * 4);
      const k = lum.map((q, l) => Math.pow(w[l] * q, 3.5)), sum = k.reduce((q, v) => q + v, 0) - k[0] || 1e-9;
      for (let l = 1; l < k.length; l++) { const c = this.tones[l]; other[p * 4] += (c.r * k[l]) / sum; other[p * 4 + 1] += (c.g * k[l]) / sum; other[p * 4 + 2] += (c.b * k[l]) / sum; }
      other[p * 4 + 3] = sum / (sum + k[0]);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("wA", new THREE.BufferAttribute(wa, 4));
    g.setAttribute("wB", new THREE.BufferAttribute(wb, 4));
    g.setAttribute("aOther", new THREE.BufferAttribute(other, 4));
    const all: number[] = [];
    for (let j = 0; j < n - 1; j++) for (let i = 0; i < n - 1; i++) { const p = j * n + i; all.push(p, p + n, p + 1, p + 1, p + n, p + n + 1); }
    g.setIndex(all);
    g.computeVertexNormals();
    this.wear = new Uint8Array(size * size);
    for (const st of starts) this.tread(st.x, st.y, 3.6, 200);
    this.wearTex?.dispose();
    this.wearTex = new THREE.DataTexture(this.wear, size, size, THREE.RedFormat);
    this.wearTex.magFilter = this.wearTex.minFilter = THREE.LinearFilter; this.wearTex.unpackAlignment = 1; this.wearTex.needsUpdate = true;
    this.uWear.value = this.wearTex;
    this.groundLook?.full.dispose(); this.groundLook?.lite.dispose();
    this.groundLook = { full: this.groundMaterial(), lite: liteGround(this.a, this.u, this.tones) };
    // In Kacheln, damit nur gezeichnet wird, was im Bild liegt
    this.grounds = [];
    for (let v = 0; v < n - 1; v += 18) for (let u = 0; u < n - 1; u += 18) {
      const idx: number[] = [], i1 = Math.min(n - 1, u + 18), j1 = Math.min(n - 1, v + 18);
      let top = 0;
      for (let j = v; j < j1; j++) for (let i = u; i < i1; i++) { const p = j * n + i; idx.push(p, p + n, p + 1, p + 1, p + n, p + n + 1); top = Math.max(top, this.h[p], this.h[p + n + 1]); }
      const part = new THREE.BufferGeometry();
      for (const k in g.attributes) part.setAttribute(k, g.attributes[k]);
      part.setIndex(idx);
      part.boundingSphere = new THREE.Sphere(new THREE.Vector3((u + i1) / 2 - pad, top / 2, (v + j1) / 2 - pad), Math.hypot(i1 - u, j1 - v, top) / 2 + 0.5);
      const mesh = new THREE.Mesh(part, this.lite ? this.groundLook.lite : this.groundLook.full);
      // Zuletzt, weil Bäume und Häuser viel davon verdecken
      mesh.receiveShadow = true; mesh.renderOrder = 0.5;
      this.grounds.push(mesh); this.root.add(mesh);
    }

    // Einzelne Felsen als Schmuck, nur wo nichts im Weg steht
    this.stones = [];
    const taken = new Set(nodes.map(([, , x, y]) => y * size + x));
    for (let k = 0; k < size * 1.6; k++) {
      const r = (q: number) => noise(k * 13.7 + q * 31.1, q * 7.3 + k * 0.91, seed + 77);
      const x = r(1) * size * 1.3 - size * 0.15, y = r(2) * size * 1.3 - size * 0.15;
      if (taken.has((y | 0) * size + (x | 0)) || ice(x | 0, y | 0) || starts.some((q) => Math.hypot(q.x - x, q.y - y) < 7)) continue;
      this.stones.push({ x, y, r: r(3) * 6.3, k });
    }

    this.nodes.clear();
    this.shade = new Float32Array(size * size);
    for (const [id, t, x, y] of nodes) { this.nodes.set(id, { t, x, y }); if (t === 0) this.cast(x, y, 1); }
    this.nodesDirty = true;
    this.fogCur = new Float32Array(size * size);
    this.fogTex?.dispose();
    this.fogTex = new THREE.DataTexture(new Uint8Array(size * size * 4), size, size, THREE.RGBAFormat);
    for (let i = 0; i < explored.length; i++) if (explored[i] === "1") this.fogCur[i] = 0.5;
    this.mapDirty = true; this.litAt = -1;
    this.fogTex.magFilter = this.fogTex.minFilter = THREE.LinearFilter;
    this.fogTex.unpackAlignment = 1;
    this.fogTex.needsUpdate = true;
    this.u.uFog.value = this.fogTex;
  }

  /** Betretener Boden: Schnee wird zu Matsch und Weg */
  tread(x: number, y: number, r: number, amount: number): void {
    const s = this.size;
    for (let j = Math.max(0, Math.floor(y - r)); j <= Math.min(s - 1, y + r); j++) for (let i = Math.max(0, Math.floor(x - r)); i <= Math.min(s - 1, x + r); i++) {
      const d = Math.hypot(i + 0.5 - x, j + 0.5 - y) / r;
      if (d < 1) { const k = j * s + i; this.wear[k] = Math.min(230, Math.max(this.wear[k], r > 1 ? amount * (1 - d * d) : 0) + (r > 1 ? 0 : amount)); }
    }
  }
  /** Weicher Schatten eines Baums, von der Sonne weg. Nur in der sparsamen Darstellung zu sehen. */
  private cast(x: number, y: number, sign: number): void {
    const s = this.size;
    for (const [a, b, k] of [[0, 0, 0.34], [1, -1, 0.3], [0, -1, 0.24], [1, 0, 0.14], [1, -2, 0.14]]) if (x + a >= 0 && y + b >= 0 && x + a < s && y + b < s) this.shade[(y + b) * s + x + a] += k * sign;
    this.mapDirty = true;
  }
  /** Feuerschein, Pfade und Schatten in die Kartentextur schreiben, zehnmal pro Sekunde */
  private bakeMap(): void {
    if (this.time - this.litAt < 0.1 && this.litAt >= 0) return;
    this.litAt = this.time;
    const d = this.fogTex!.image.data as Uint8Array, s = this.size;
    for (let i = 0, o = 1; i < s * s; i++, o += 4) d[o] = 0;
    if (this.mapDirty) { for (let i = 0; i < s * s; i++) d[i * 4 + 3] = Math.min(0.8, this.shade[i]) * 255; this.mapDirty = false; }
    for (let i = 0; i < s * s; i++) d[i * 4 + 2] = this.wear[i];
    for (const f of this.near.slice(0, 10)) {
      const r = 10, p = f.power * (3 + this.dark * 13);
      for (let y = Math.max(0, Math.floor(f.z - r)); y <= Math.min(s - 1, f.z + r); y++) for (let x = Math.max(0, Math.floor(f.x - r)); x <= Math.min(s - 1, f.x + r); x++) {
        const q = Math.hypot(x + 0.5 - f.x, y + 0.5 - f.z), l = Math.hypot(q, 1.3);
        if (q > r) continue;
        const o = (y * s + x) * 4 + 1, was = d[o] / 255, v = (p * Math.pow(l, -1.5) * (0.1 + 0.9 * (1.3 / l)) * (1 - (q / r) ** 2)) / Math.PI;
        d[o] = Math.min(1, Math.sqrt(was * was + v / FIRE_MAX)) * 255;
      }
    }
    this.fogTex!.needsUpdate = true;
  }
  wearChanged(): void { if (this.wearTex && !this.lite) this.wearTex.needsUpdate = true; }

  private groundMaterial(): THREE.Material {
    const mat = new THREE.MeshPhongMaterial({ specular: new THREE.Color(0.1, 0.11, 0.13), shininess: 26 });
    mat.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, this.u, { uGround: { value: this.a.tex.ground }, uWear: this.uWear });
      sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nattribute vec4 wA, wB; varying vec4 vA, vB; varying vec3 vWorld;")
        .replace("#include <project_vertex>", "#include <project_vertex>\nvA = wA; vB = wB; vWorld = transformed;");
      sh.fragmentShader = sh.fragmentShader.replace("#include <common>", `#include <common>
        precision highp sampler2DArray;
        varying vec4 vA, vB; varying vec3 vWorld;
        uniform sampler2DArray uGround; uniform sampler2D uFog, uWear; uniform float uSize, uFogOn, uTime; uniform vec4 uHaze;
        float gLum, gIce;
        ${RELIEF}
        vec3 sum; float wsum;
        void ground(float l, float w, vec2 uv, vec2 dx, vec2 dy) {
          if (w < .02) return;
          vec3 c = textureGrad(uGround, vec3(uv, l), dx, dy).rgb;
          // Hellere Körner setzen sich durch: natürliche Übergänge statt weicher Verläufe
          float k = pow(max(w * (.35 + dot(c, vec3(.33))), 0.), 3.5);
          sum += c * k; wsum += k;
        }`)
        .replace("#include <color_fragment>", `
        vec2 uv = vWorld.xz * .19; vec2 uv2 = mat2(.8, -.6, .6, .8) * uv;
        vec2 dx = dFdx(uv), dy = dFdy(uv), ex = dFdx(uv2), ey = dFdy(uv2);
        float worn = texture2D(uWear, vWorld.xz / uSize).r;
        if (vWorld.x < 0. || vWorld.z < 0. || vWorld.x > uSize || vWorld.z > uSize) worn = 0.;
        sum = vec3(0.); wsum = 1e-5;
        ground(0., max(vA.x - worn * .85, 0.), uv, dx, dy); ground(1., vA.y * (1. - worn), uv2, ex, ey); ground(2., vA.z, uv2 * vec2(1., 1.), ex, ey);
        ground(3., vA.w + max(worn - .45, 0.) * 2.6, uv * 1.6, dx * 1.6, dy * 1.6); ground(4., vB.x, uv, dx, dy); ground(5., vB.y, uv * .8, dx * .8, dy * .8);
        ground(6., vB.z + smoothstep(.1, .5, worn) * 1.15, uv2, ex, ey);
        vec3 alb = sum / wsum;
        float macro = sin(vWorld.x * .31 + sin(vWorld.z * .23) * 2.) * sin(vWorld.z * .27 + sin(vWorld.x * .19) * 2.);
        alb *= .84 + .1 * macro;
        gLum = dot(alb, vec3(.33)); gIce = clamp(vB.y - .6, 0., 1.);
        diffuseColor.rgb *= alb;`)
        .replace("#include <normal_fragment_maps>", "normal = relief(-vViewPosition, normal, gLum, .03);")
        .replace("#include <specularmap_fragment>", "float specularStrength = .5 + gIce * 7.;")
        .replace("#include <opaque_fragment>", "#include <opaque_fragment>\n" + MOOD);
    };
    mat.customProgramCacheKey = () => "ground";
    return mat;
  }

  height(x: number, y: number): number {
    const n = this.hs, fx = Math.max(0, Math.min(n - 1.001, x + this.pad)), fy = Math.max(0, Math.min(n - 1.001, y + this.pad));
    const i = fx | 0, j = fy | 0, a = fx - i, b = fy - j, h = this.h;
    return (h[j * n + i] * (1 - a) + h[j * n + i + 1] * a) * (1 - b) + (h[(j + 1) * n + i] * (1 - a) + h[(j + 1) * n + i + 1] * a) * b;
  }

  removeNode(id: number): { t: number; x: number; y: number } | null {
    const n = this.nodes.get(id);
    if (!n) return null;
    this.nodes.delete(id);
    if (n.t === 0) this.cast(n.x, n.y, -1);
    this.nodesDirty = true;
    return n;
  }

  /** vis: 1 sichtbar, explored: 1 bekannt. Blendet weich über. */
  updateFog(vis: Uint8Array, explored: Uint8Array, dt: number, all = false): void {
    const c = this.fogCur, d = this.fogTex!.image.data as Uint8Array, k = Math.min(1, dt * 5);
    let grew = false;
    for (let i = 0; i < c.length; i++) {
      const t = all || vis[i] ? 1 : explored[i] ? 0.5 : 0;
      if (c[i] !== t) {
        const was = c[i];
        c[i] += (t - was) * k;
        if (Math.abs(t - c[i]) < 0.01) c[i] = t;
        if (was < 0.02 && c[i] >= 0.02) grew = true;
        d[i * 4] = c[i] * 255;
      }
    }
    this.fogTex!.needsUpdate = true;
    if (grew) this.nodesDirty = true;
  }

  private pits: { x: number; z: number; i: number }[] = [];
  private fillNodes(): void {
    const reach = this.dist * 1.15 + 8;
    if (!this.nodesDirty && Math.hypot(this.lastCam.x - this.target.x, this.lastCam.z - this.target.z) < 2 && Math.abs(this.lastCam.y - this.dist) < 2) return;
    this.lastCam.set(this.target.x, this.dist, this.target.z);
    this.nodesDirty = false;
    const names = ["tree0", "tree1", "tree2", "bush", "mine1", "mine2", "rock1", "rock2"], M = this.models;
    for (const k of names) M[k].begin();
    this.pits = [];
    const fog = this.u.uFogOn.value > 0.5, tint = this.white;
    for (const [id, n] of this.nodes) {
      const x = n.x + 0.5, z = n.y + 0.5;
      if (Math.abs(x - this.target.x) > reach || Math.abs(z - this.target.z) > reach) continue;
      if (fog && this.fogCur[n.y * this.size + n.x] < 0.02) continue;
      const r = ((id * 9301 + 49297) % 233280) / 233280, r2 = ((id * 7219 + 3331) % 104729) / 104729, y = this.height(x, z);
      if (n.t === 0) {
        const k = r2 < 0.68 ? "tree0" : r2 < 0.78 ? "tree1" : "tree2", s = 0.72 + r * 0.42;
        M[k].add(x + (r - 0.5) * 0.5, y - 0.05, z + (r2 - 0.5) * 0.5, r * 6.28, s, tint, 1, 1, 0, id % 7, s * (0.9 + r2 * 0.3));
      } else if (n.t === NODE.clay) this.pits.push({ x, z, i: n.y * this.size + n.x });
      else if (n.t === 1) M.bush.add(x, y - 0.03, z, r * 6.28, 1.05 + r2 * 0.25, tint, 1, 1, 0, 0);
      else M[id % 2 ? "mine1" : "mine2"].add(x, y - 0.04, z, r * 6.28, 0.95 + r2 * 0.25, tint, 1, 1, 0, 0, 1.25);
    }
    for (const q of this.stones) {
      if (Math.abs(q.x - this.target.x) > reach || Math.abs(q.y - this.target.z) > reach) continue;
      const ix = q.x | 0, iy = q.y | 0;
      if (fog && ix >= 0 && iy >= 0 && ix < this.size && iy < this.size && this.fogCur[iy * this.size + ix] < 0.02) continue;
      M[q.k % 3 ? "rock1" : "rock2"].add(q.x, this.height(q.x, q.y) - 0.08, q.y, q.r, 0.4 + (q.k % 7) * 0.07, tint, 1, 1);
    }
    for (const k of names) M[k].end();
  }

  // ---------- Pro Bild ----------
  beginFrame(): void {
    for (const k in this.models) if (!STILL.test(k)) this.models[k].begin();
    for (const k in this.things) this.things[k].begin();
    this.ringN = 0; this.blobN = 0; this.bigN = 0; for (const b of this.u.uBig.value) b.w = 0; this.discN = 0; this.warnN = 0; this.barN = 0;
  }
  private discN = 0; private barN = 0;
  private mat4 = new THREE.Matrix4();

  /** Liegt die Stelle im Bild? Alles andere wird gar nicht erst gezeichnet */
  inView(x: number, z: number, pad = 0): boolean {
    const q = this.v3.set(x, 0.8, z).project(this.camera), m = 1.12 + pad;
    return q.z < 1 && q.x > -m && q.x < m && q.y > -m - 0.12 && q.y < m;
  }
  /** clip läuft von 0 bis 1 durch. lie: liegt am Boden */
  person(id: number, x: number, z: number, dir: number, color: number, clip: string, p: number, lie: boolean): void {
    const name = FOLK[id % FOLK.length], c = this.a.models[name].clips!, [start, n] = c[clip] ?? c.idle, f = (((p % 1) + 1) % 1) * n, i = Math.floor(f);
    const y = this.height(x, z);
    this.blob(x, z, 0.42);
    if (!lie) { this.models[name].add(x, y, z, -dir, 1.3, this.teams[color], start + i, start + ((i + 1) % n), f - i, 0); return; }
    this.qt.setFromEuler(this.eu.set(0, -dir, Math.PI / 2, "YXZ"));
    this.models[name].addMatrix(this.mat4.compose(this.v3.set(x + Math.cos(dir) * 0.6, y + 0.22, z + Math.sin(dir) * 0.6), this.qt, this.big), this.teams[color], start, start);
  }
  beast(kind: string, x: number, z: number, dir: number, phase: number, walk: number, bite: number, flash: number, s = 1, lift = 0): void { 
    const r = (kind === "hare" ? 0.3 : kind === "bear" || kind === "boss" ? 0.95 : kind === "dragon" ? 2.2 : 0.6) * s;
    // Große Tiere: Schatten im Boden selbst, sonst schneidet das Gelände ihn an. In der Luft wandert er von der Sonne weg.
    if (r > 0.9 && this.bigN < 4) this.u.uBig.value[this.bigN++].set(x + lift * 0.6, z - lift * 0.9, r * 1.1, 0.55 / (1 + lift * 0.12)); else this.blob(x, z, r);
     this.things[kind].add(x, this.height(x, z) + lift, z, -dir, s, this.white, phase, walk, bite, flash); }
  thing(kind: string, x: number, z: number, ry: number, s = 1): void { this.things[kind].add(x, this.height(x, z), z, ry, s, this.white, 0, 0, 0, 0); }
  model(name: string, x: number, z: number, ry: number, s = 1, len = s): void { if (name !== "w1_wall") this.blob(x + 0.2, z - 0.2, name === "w1_post" ? 0.5 : name === "tower" ? 1.2 : 1.9); this.models[name].add(x, this.height(x, z) - 0.06, z, ry, s, this.white, 1, 9, 0, 0, s, len); }
  private blob(x: number, z: number, r: number): void { 
    if (!this.lite || this.blobN >= this.blobs.instanceMatrix.count) return;
    // An den Hang gelegt, damit das Gelände ihn nicht anschneidet
    const e = this.mat4.makeScale(r * 1.25, 1, r * 1.25).setPosition(x, this.height(x, z) + 0.1, z).elements;
    e[1] = (this.height(x + r, z) - this.height(x - r, z)) * 0.625; e[9] = (this.height(x, z + r) - this.height(x, z - r)) * 0.625;
    this.blobs.setMatrixAt(this.blobN++, this.mat4);
  }
  /** Lehmgruben im Bild */
  clay(): void { for (const p of this.pits) if (this.nodes.has(p.i) && this.inView(p.x, p.z)) this.thing("clay", p.x, p.z, p.i % 6, 1.1); }
  ring(x: number, z: number, r: number, color: string): void { this.flat(this.rings, this.ringN++, x, this.height(x, z) + 0.07, z, r, r, color); }
  warn(x: number, z: number, r: number, fill: number): void { const c = "#ff3b20"; this.disc(x, z, r * fill, c); this.flat(this.warns, this.warnN++, x, this.height(x, z) + 0.12, z, r, r, c); }
  disc(x: number, z: number, r: number, color: string): void { this.flat(this.discs, this.discN++, x, this.height(x, z) + 0.12, z, r, r, color); }
  private flat(im: THREE.InstancedMesh, i: number, x: number, y: number, z: number, sx: number, sz: number, color: string): void {
    if (i >= im.instanceMatrix.count) return;
    this.mat4.makeScale(sx, 1, sz).setPosition(x, y, z);
    im.setMatrixAt(i, this.mat4);
    im.setColorAt(i, this.paint.set(color));
  }
  private paint = new THREE.Color();
  bar(x: number, y: number, z: number, w: number, frac: number, kind: number): void {
    if (this.barN >= 300) return;
    const g = this.bars.geometry;
    (g.getAttribute("iPos") as THREE.BufferAttribute).setXYZW(this.barN, x, this.height(x, z) + y, z, w);
    (g.getAttribute("iBar") as THREE.BufferAttribute).setXY(this.barN++, frac, kind);
  }

  // ---------- Effekte ----------
  puff(x: number, y: number, z: number, o: Partial<Puff>): void {
    if (this.puffs.length >= MAXP) return;
    this.puffs.push({ x, y, z, vx: 0, vy: 0, vz: 0, life: 0, max: 1, size: 0.2, grow: 0, r: 1, g: 1, b: 1, a: 0.8, ...o });
  }
  burst(x: number, z: number, n: number, color: [number, number, number], power = 1, y0 = 0.4): void {
    const y = this.height(x, z) + y0;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * 6.28, v = (0.6 + Math.random()) * power;
      this.puff(x, y, z, { vx: Math.cos(a) * v, vz: Math.sin(a) * v, vy: 1.2 * power * (0.5 + Math.random()), max: 0.5 + Math.random() * 0.5, size: 0.1 + Math.random() * 0.14 * power, r: color[0], g: color[1], b: color[2], a: 0.9 });
    }
  }
  smoke(x: number, y: number, z: number, dark = false): void {
    const c = dark ? 0.35 : 0.88;
    this.puff(x, y, z, { vx: 0.25 + Math.random() * 0.12, vz: -0.1, vy: 0.55, max: 2.6, size: 0.24, grow: 0.3, r: c, g: c, b: c + 0.04, a: 0.4 });
  }
  shoot(x0: number, z0: number, x1: number, z1: number, dur: number, fromY = 0.9): void {
    if (this.shots.length > 50) return;
    this.shots.push({ x0, y0: this.height(x0, z0) + fromY, z0, x1, y1: this.height(x1, z1) + 0.5, z1, t: 0, dur });
  }

  private effects(dt: number): void {
    const M = this.models; M.arrow.begin();
    this.shots = this.shots.filter((s) => {
      s.t += dt;
      const p = s.t / s.dur;
      if (p >= 1) return false;
      const arc = Math.hypot(s.x1 - s.x0, s.z1 - s.z0) * 0.12;
      const x = s.x0 + (s.x1 - s.x0) * p, z = s.z0 + (s.z1 - s.z0) * p, y = s.y0 + (s.y1 - s.y0) * p + Math.sin(p * Math.PI) * arc;
      this.v3.set(s.x1 - s.x0, Math.cos(p * Math.PI) * arc * Math.PI + s.y1 - s.y0, s.z1 - s.z0).normalize();
      this.qt.setFromUnitVectors(this.upv, this.v3);
      M.arrow.addMatrix(this.mat4.compose(this.v3.set(x, y, z), this.qt, this.one), this.white);
      return true;
    });
    M.arrow.end();

    const pos = this.pGeo.getAttribute("position") as THREE.BufferAttribute, col = this.pGeo.getAttribute("aCol") as THREE.BufferAttribute, sz = this.pGeo.getAttribute("aSize") as THREE.BufferAttribute;
    let n = 0;
    this.puffs = this.puffs.filter((p) => (p.life += dt) < p.max);
    for (const p of this.puffs) {
      p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
      if (!p.grow) p.vy -= 3.2 * dt;
      p.size += p.grow * dt;
      const k = p.life / p.max;
      pos.setXYZ(n, p.x, p.y, p.z); col.setXYZW(n, p.r, p.g, p.b, p.a * (1 - k * k)); sz.setX(n++, p.size);
    }
    this.pGeo.setDrawRange(0, n);
    pos.needsUpdate = col.needsUpdate = sz.needsUpdate = true;
  }

  // ---------- Kamera ----------
  clampTarget(): void {
    const m = 3;
    this.target.x = Math.max(m, Math.min(this.size - m, this.target.x));
    this.target.z = Math.max(m, Math.min(this.size - m, this.target.z));
    this.dist = Math.max(11, Math.min(40, this.dist));
  }
  placeCamera(): void {
    this.clampTarget();
    const t = this.target, pitch = 0.86 + Math.min(0.12, (this.dist - 11) * 0.004), d = this.dist;
    const y = this.height(t.x, t.z) * 0.3;
    const sx = (Math.random() - 0.5) * this.shake, sy = (Math.random() - 0.5) * this.shake;
    this.camera.position.set(t.x + Math.sin(this.yaw) * Math.cos(pitch) * d + sx, y + Math.sin(pitch) * d + sy, t.z + Math.cos(this.yaw) * Math.cos(pitch) * d);
    this.camera.lookAt(t.x + sx, y + sy, t.z);
    this.camera.updateMatrixWorld();
    const r = Math.min(34, d * 0.72 + 3), sun = this.sun, sc = sun.shadow.camera;
    // Schattenkamera auf ein Raster rasten lassen, sonst flimmern die Kanten
    const g = (r * 2) / 2048 * 8, gx = Math.round(t.x / g) * g, gz = Math.round(t.z / g) * g;
    sun.target.position.set(gx, 0, gz);
    sun.position.set(gx - 17, 25, gz + 27);
    sc.left = -r; sc.right = r; sc.top = r; sc.bottom = -r; sc.near = 4; sc.far = 80;
    sc.updateProjectionMatrix();
  }
  private v3 = new THREE.Vector3(); private qt = new THREE.Quaternion(); private upv = new THREE.Vector3(0, 1, 0); private one = new THREE.Vector3(1.6, 1.6, 1.6); private big = new THREE.Vector3(1.3, 1.3, 1.3); private eu = new THREE.Euler();
  screen(x: number, y: number, z: number): { x: number; y: number } {
    this.v3.set(x, this.height(x, z) + y, z).project(this.camera);
    return { x: ((this.v3.x + 1) / 2) * this.canvas.clientWidth, y: ((1 - this.v3.y) / 2) * this.canvas.clientHeight };
  }
  resize(): void {
    const w = this.canvas.clientWidth, h = this.canvas.clientHeight;
    if (!w || !h) return;
    const ratio = this.lite ? Math.min(devicePixelRatio || 1, this.rows / h) : Math.min(devicePixelRatio || 1, this.quality > 1 ? 2 : 1.4);
    this.renderer.setPixelRatio(ratio);
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    // Hochformat: weiter öffnen, damit genug Karte sichtbar bleibt
    this.camera.fov = w < h ? 44 : 32;
    this.camera.updateProjectionMatrix();
    const s = (h * ratio) / (2 * Math.tan((this.camera.fov * Math.PI) / 360));
    for (const o of [this.snow, this.scene.getObjectByName("puffs") as THREE.Points]) (o.material as THREE.ShaderMaterial).uniforms.uScale.value = s;
    this.nodesDirty = true;
  }
  setQuality(q: number): void {
    this.quality = q;
    const on = q > 0;
    for (const k in this.models) this.models[k].setLite(!on);
    for (const k in this.things) this.things[k].mesh.material = on ? this.uMat : this.liteMat;
    if (this.groundLook) for (const m of this.grounds) m.material = on ? this.groundLook.full : this.groundLook.lite;
    this.mapDirty = true; this.litAt = -1;
    if (this.sun.castShadow !== on) this.sun.castShadow = on;
    const s = q > 1 ? 2048 : 1024;
    if (this.sun.shadow.mapSize.x !== s) { this.sun.shadow.mapSize.set(s, s); this.sun.shadow.map?.dispose(); this.sun.shadow.map = null; }
    this.resize();
  }

  /** dark 0 = Tag, 1 = Nacht. dusk = Abendrot. storm 0..1 */
  mood(dark: number, dusk: number, storm: number): void {
    const mix = THREE.MathUtils.lerp;
    this.sun.intensity = mix(mix(3.7, 0.75, dark), 0.7, storm * 0.7);
    this.sun.color.set("#ffd9ae").lerp(this.tint.set("#7f9fe6"), dark).lerp(this.tint.set("#ff8a4c"), dusk * 0.6);
    this.sky.intensity = mix(1.35, 0.42, dark);
    this.sky.color.set("#9fbbe8").lerp(this.tint.set("#5a78c0"), dark);
    const h = this.u.uHaze.value;
    h.set(mix(0.36, 0.06, dark), mix(0.43, 0.09, dark), mix(0.55, 0.17, dark), storm * mix(0.34, 0.22, dark));
    (this.snow.material as THREE.ShaderMaterial).uniforms.uW.value = storm > 0.5 ? 1 : 0;
    this.snow.geometry.setDrawRange(0, Math.round(mix(700, 2600, storm) * (this.lite ? 0.4 : 1)));
    this.glow.intensity = dark * 9;
    this.dark = dark;
    const u = this.u, k = 1 / Math.PI;
    u.uSunC.value.copy(this.sun.color).multiplyScalar(this.sun.intensity * k); u.uSkyC.value.copy(this.sky.color).multiplyScalar(this.sky.intensity * k); u.uGndC.value.copy(this.sky.groundColor).multiplyScalar(this.sky.intensity * k);
  }
  private dark = 0; private tint = new THREE.Color();
  /** Die nächsten Feuer bekommen echtes Licht */
  fires(list: { x: number; z: number; y: number; power: number }[]): void {
    const t = this.target, near = list.filter((f) => f.power > 0).sort((a, b) => Math.hypot(a.x - t.x, a.z - t.z) - Math.hypot(b.x - t.x, b.z - t.z));
    this.near = near;
    if (this.lite) { this.u.uFire.value = FIRE_MAX * (0.92 + Math.sin(this.time * 11) * 0.05 + Math.sin(this.time * 17.3) * 0.04); return; }
    this.lamps.forEach((l, i) => {
      const f = near[i];
      if (!f) { l.intensity = 0; return; }
      l.position.set(f.x, this.height(f.x, f.z) + f.y, f.z);
      l.intensity = f.power * (3 + this.dark * 13) * (0.9 + Math.sin(this.time * 11 + i * 2) * 0.06 + Math.sin(this.time * 17.3 + i) * 0.05);
    });
  }

  render(dt: number): void {
    this.time += dt;
    this.u.uTime.value = this.time;
    this.shake = Math.max(0, this.shake - dt * 0.5);
    this.glow.position.set(this.target.x, this.height(this.target.x, this.target.z) + 4.5, this.target.z);
    this.u.uGlow.value.set(this.target.x, this.target.z, this.glow.intensity);
    if (this.lite && this.fogTex) this.bakeMap();
    this.fillNodes();
    for (const k in this.models) if (!STILL.test(k)) this.models[k].end();
    for (const k in this.things) this.things[k].end();
    for (const [im, n] of [[this.rings, this.ringN], [this.discs, this.discN], [this.warns, this.warnN], [this.blobs, this.blobN]] as [THREE.InstancedMesh, number][]) {
      im.count = Math.min(n, im.instanceMatrix.count); im.visible = n > 0;
      if (n) { im.instanceMatrix.needsUpdate = true; im.instanceColor!.needsUpdate = true; }
    }
    const g = this.bars.geometry;
    g.instanceCount = this.barN;
    this.bars.visible = this.barN > 0;
    g.getAttribute("iPos").needsUpdate = true; g.getAttribute("iBar").needsUpdate = true;
    this.effects(dt);
    this.placeCamera();
    this.renderer.render(this.scene, this.camera);
  }
}
