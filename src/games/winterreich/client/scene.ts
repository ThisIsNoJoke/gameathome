// client/scene.ts — Darstellung: Gelände, Figuren, Nebel des Krieges, Effekte, Kamera
import * as THREE from "three";
import { TEAM_COLORS, type BuildingType, type UnitType, BUILDINGS, CLASS, UNITS, heroesOf } from "../defs";
import { noise } from "../map";
import type { Assets, Pack } from "./assets";
import { Fire } from "./fire";
import { Rave } from "./rave";
import { Doves } from "./doves";
import type { Model } from "./geo";
import { bannerModel, brazierModel, foodModel, goldModel, woodModel, giftModel, ornamentsModel, scaffoldModel, sleighModel } from "./models";

/** Weiche Verläufe reichen je Ecke statt je Bildpunkt: Wolkenschatten und wie weit Feuerschein nach oben reicht */
const MOOD_VARY = "varying vec3 vWorld; varying vec4 vMood; uniform vec4 uAir;";
const PARTS = /* glsl */ `
attribute vec2 aMat;
attribute vec4 aPart;
attribute vec3 iTeam;
attribute vec4 iAnim; // Schrittphase, Gehstärke, Aktion (0..1, <0 = keine), Code (Werkzeug + 4*Traglast)
varying vec2 vMat;
varying float vBuild;
${MOOD_VARY}
uniform float uBuilding;
float partAngle(float k) {
  float s = sin(iAnim.x), w = iAnim.y;
  if (k == 1. || k == 5.) return s * .75 * w;
  if (k == 2. || k == 6.) return -s * .75 * w;
  if (k == 4.) return iAnim.z >= 0. && w < .1 ? .9 : s * .6 * w;
  if (k == 3. || (k > 10.5 && k < 14.5)) return iAnim.z >= 0. ? mix(2.5, .75, iAnim.z) : .35 - s * .5 * w;
  if (k == 7.) return iAnim.z >= 0. ? -1.5 * iAnim.z : 0.;
  return 0.;
}
bool partHidden(float k) {
  if (k < 7.5 || k > 14.5) return false;
  float carry = floor(iAnim.w / 8.), tool = mod(iAnim.w, 8.);
  if (k < 10.5) return carry != k - 7.;
  return tool != k - 10.;
}
vec2 rot2(vec2 v, float a) { float c = cos(a), s = sin(a); return vec2(c * v.x - s * v.y, s * v.x + c * v.y); }
`;
const PART_NORMAL = /* glsl */ `
if (uBuilding < .5) objectNormal.xy = rot2(objectNormal.xy, partAngle(floor(aPart.w + .5)));
`;
const PART_POS = /* glsl */ `
vBuild = 1.;
if (uBuilding < .5) {
  float k = floor(aPart.w + .5);
  if (partHidden(k)) transformed = vec3(0., -99., 0.);
  else {
    transformed.xy = aPart.xy + rot2(transformed.xy - aPart.xy, partAngle(k));
    if (k == 15. && iAnim.z >= 0.) transformed.x += .45 * iAnim.z - .1;
    transformed.y += abs(sin(iAnim.x)) * .05 * iAnim.y;
  }
} else if (iAnim.x < 1.) vBuild = iAnim.x * iAnim.y - transformed.y + .15;
`;

/** Für alle Oberflächen gleich: Feuerschein, ziehende Wolkenschatten, Dunst, Nebel des Krieges, Farbstimmung.
 *  uGlow ist eine kleine Lichtkarte (ein Punkt je Kachel): so kosten beliebig viele Feuer nur einen Texturzugriff */
/** Je Ecke gerechnet, siehe MOOD_VARY */
const MOOD_V = /* glsl */ `
{
  vec2 cp = vWorld.xz * .045 + uAir.xy;
  float cs = sin(cp.x * 2.1 + sin(cp.y * 1.7)) * sin(cp.y * 2.3 + sin(cp.x * 1.3)) + .5 * sin(cp.x * 5.1 + cp.y * 3.7);
  vMood = vec4(mix(mix(vec3(.60, .66, .78), vec3(1.08, 1.05, 1.), smoothstep(-.75, .35, cs)), vec3(1.), uAir.z), mix(1.1, 2.5, uAir.z) * exp(-max(vWorld.y - .4, 0.) * .5));
}`;
const MOOD = /* glsl */ `
{
  gl_FragColor.rgb *= vMood.rgb;
  gl_FragColor.rgb += diffuseColor.rgb * texture2D(uGlow, vWorld.xz / uSize).rgb * vMood.a;
  float hz = smoothstep(26., 95., distance(vWorld, cameraPosition));
  gl_FragColor.rgb = mix(gl_FragColor.rgb, uHaze, hz * .6);
  float gl = dot(gl_FragColor.rgb, vec3(.3, .59, .11));
  gl_FragColor.rgb = max(mix(vec3(gl), gl_FragColor.rgb, 1.1), 0.);
  if (uFogOn > .5) {
    float f = texture2D(uFog, vWorld.xz / uSize).r;
    float seen = smoothstep(.04, .42, f), lit = smoothstep(.5, .95, f);
    vec3 c = gl_FragColor.rgb;
    c = mix(mix(vec3(dot(c, vec3(.3, .55, .15))), c, .45) * vec3(.33, .39, .52), c, lit);
    if (seen < .999) {
    vec2 p = vWorld.xz * .16;
    float cloud = sin(p.x * 1.7 + uTime * .22 + sin(p.y * 1.3)) * sin(p.y * 1.9 - uTime * .17 + sin(p.x)) * .5 + .5;
    cloud = mix(cloud, sin(p.x * 5.3 - uTime * .1 + cloud * 3.) * sin(p.y * 4.7 + cloud * 2.) * .5 + .5, .35);
    c = mix(mix(vec3(.018, .024, .036), vec3(.055, .068, .09), cloud), c, seen);
    }
    gl_FragColor.rgb = c;
  }
  vec2 vg = gl_FragCoord.xy / uRes - .5;
  gl_FragColor.rgb *= 1. - dot(vg, vg) * .62;
}`;
const MOOD_IN = "uniform sampler2D uFog, uGlow; uniform vec3 uHaze; uniform vec2 uRes; uniform float uSize, uFogOn, uTime, uNight;";

// Relief aus der Helligkeit der Textur: gibt Stein, Stroh und Schnee Tiefe, ohne zusätzliche Bilder zu laden
const RELIEF = /* glsl */ `
vec3 relief(vec3 pos, vec3 n, float h, float k) {
  vec3 sx = dFdx(pos), sy = dFdy(pos), r1 = cross(sy, n), r2 = cross(n, sx);
  float det = dot(sx, r1);
  vec3 g = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2) * k;
  // Ganz nah zeigt die Textur einzelne Körner: dort schwächer, sonst rauscht es
  g *= clamp(length(sx) * 42., .2, 1.);
  return normalize(abs(det) * n - g);
}`;

type ModelOpt = { ore?: boolean; skin: boolean; snow: number; relief: number; leaf?: boolean; build?: boolean; shine: number };

function modelMaterial(a: Pick<Assets, "models" | "bones">, name: string, tex: THREE.Texture, u: Uniforms, o: ModelOpt, depth: boolean): THREE.Material {
  const mat = depth ? new THREE.MeshDepthMaterial({ side: THREE.DoubleSide }) : new THREE.MeshPhongMaterial({ color: "#ffffff", specular: new THREE.Color(o.shine, o.shine, o.shine), shininess: 34, side: THREE.DoubleSide });
  const m = a.models[name];
  const own = { uLo: { value: new THREE.Vector3(...m.lo) }, uExt: { value: new THREE.Vector3(m.hi[0] - m.lo[0], m.hi[1] - m.lo[1], m.hi[2] - m.lo[2]) }, uBones: { value: a.bones[name] ?? null }, uArr: { value: tex }, uSnow: { value: o.snow } };
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u, own);
    s.vertexShader = s.vertexShader.replace("#include <common>", /* glsl */ `#include <common>
      attribute vec3 aUv; attribute vec4 aInf; attribute vec3 iTeam; attribute vec4 iAnim;
      uniform vec3 uLo, uExt; uniform highp sampler2D uBones;
      varying vec3 vUvw; varying vec3 vTeam; varying float vFlag; ${MOOD_VARY} varying vec3 vUpN; varying float vBuild; varying float vAo;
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
        vUvw = vec3(aUv.xy, aInf.z); vAo = aUv.z; vFlag = mod(aInf.w, 4.); vTeam = iTeam; vBuild = 1.;
        ${o.leaf ? "transformed.xz += sin(iAnim.w * 1.3 + instanceMatrix[3].x * 2. + transformed.y) * .012 * transformed.y;" : ""}
        ${o.build ? "if (iAnim.x < 1.) vBuild = iAnim.x * iAnim.y - transformed.y + .12;" : ""}`)
      .replace("#include <project_vertex>", `#include <project_vertex>
        vWorld = (instanceMatrix * vec4(transformed, 1.)).xyz; ${MOOD_V}
        vUpN = ${depth ? "vec3(0., 1., 0.)" : "mat3(instanceMatrix) * objectNormal"};`);
s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
      precision highp sampler2DArray;
      varying vec3 vUvw; varying vec3 vTeam; varying float vFlag; ${MOOD_VARY} varying vec3 vUpN; varying float vBuild; varying float vAo;
      uniform sampler2DArray uArr; uniform float uSnow, uClear; ${MOOD_IN}
      ${depth ? "" : RELIEF}`)
      .replace("#include <clipping_planes_fragment>", `if (vBuild < 0.) discard;
        ${o.skin && !depth ? "if (distance(vWorld, cameraPosition) < uClear) discard;" : ""}
        vec4 tx = texture(uArr, vec3(vUvw.xy, floor(vUvw.z + .5)));
        if (vFlag > 1.5 && vFlag < 2.5 && tx.a < ${o.leaf ? ".34" : ".45"}) discard;`);
    if (depth) return;
    s.fragmentShader = s.fragmentShader
      .replace("#include <color_fragment>", `
        vec3 alb = tx.rgb;
        ${o.skin ? `bool neon = vTeam.r > 1.5; vec3 lamp = vTeam - vec3(2., 0., 0.);
        if (neon) {
          // Partygast: schwarze Kleidung, Haut bleibt Haut, Teamstoff leuchtet
          float g0 = dot(alb, vec3(.33));
          bool bare = vFlag < .5 && alb.r > alb.g * 1.22 && alb.g > alb.b * 1.12 && g0 > .09 && g0 < .62;
          if (!bare) alb = vec3(g0 * .16) + (vFlag > .5 && vFlag < 1.5 ? lamp * (1. - tx.a) * .9 : vec3(0.));
        } else` : ""}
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
      // Eingerechnete Verdeckung: Nischen dunkel, Kanten im Himmelslicht hell
      .replace("#include <aomap_fragment>", `
        float ao = vAo * vAo * .82 + .18;
        reflectedLight.indirectDiffuse *= ${o.leaf ? "mix(.75, 1.12, vAo)" : "ao * 1.18"};
        reflectedLight.directDiffuse *= ${o.leaf ? "1." : "mix(.62, 1.04, vAo)"};
        float rim = pow(1. - clamp(dot(normal, normalize(vViewPosition)), 0., 1.), 3.) * (.35 + .65 * clamp(up, 0., 1.));
        reflectedLight.indirectDiffuse += diffuseColor.rgb * uHaze * rim * ${o.skin ? "1.5" : ".5"};
        ${o.skin ? "if (neon) reflectedLight.indirectDiffuse += lamp * (rim * 1.5 + (vFlag > .5 && vFlag < 1.5 ? .35 * (1. - tx.a) : 0.));" : ""}`)
      .replace("#include <opaque_fragment>", "#include <opaque_fragment>\n" + MOOD);
  };
  mat.customProgramCacheKey = () => "model" + depth + JSON.stringify({ ...o, snow: 0 });
  return mat;
}

const HOUSE: ModelOpt = { skin: false, snow: 0.86, relief: 0.05, build: true, shine: 0.05 };
const HERO_SIZE: Partial<Record<UnitType, number>> = { heroFoot: 1.36, heroBow: 1.3, heroHorse: 1.24, heroBeast: 1.12, heroGiant: 3 };
/** Name im Paket der Fraktion. Ab der Römerzeit tragen alle bessere Rüstung */
function soldierModel(t: UnitType, age: number, id = 1): string {
  const rank = age >= 3 ? 2 : 1;
  if (t === "villager") return id % 2 ? "villager" : "villagerF";
  return t === "spear" || t === "sword" || t === "archer" || t === "knight" ? t + rank : t;
}
/** Rathäuser wachsen in drei Schritten, Türme, Burgen und Mauern mit ihrer Forschung */
function buildingModel(t: BuildingType, age: number, id: number, lvl = 0): string {
  if (t === "wall" || t === "gate") return `w${lvl + 1}_${t}`;
  if (t === "tower" || t === "castle") return t + (lvl + 1);
  if (t === "tc") return age <= 1 ? "tc1" : age <= 3 ? "tc2" : "tc3";
  return t === "house" && id % 3 === 0 ? "house2" : t;
}

/** Knochen und Ruhelage des Kopfs. In allen Modellen aus world/ hat der Kopf 107 Punkte (Frauen 190), sonst zählt der Helm */
const heads = new Map<string, { bone: number; at: number[] }>();
function headAt(a: Assets, name: string, frame: number): number[] {
  const tex = a.bones[name].image as { data: Uint16Array; width: number };
  const move = (bone: number, q: number[], f: number) => [0, 1, 2].map((r) => {
    const o = (f * tex.width + bone * 3 + r) * 4, v = (k: number) => THREE.DataUtils.fromHalfFloat(tex.data[o + k]);
    return v(0) * q[0] + v(1) * q[1] + v(2) * q[2] + v(3);
  });
  let h = heads.get(name);
  if (!h) {
    const { lo, hi } = a.models[name], sum = new Map<number, number[]>();
    for (const { g } of a.geo[name]) {
      const p = g.getAttribute("position"), inf = g.getAttribute("aInf").array;
      for (let i = 0; i < p.count; i++) {
        const b = inf[i * 4], s = sum.get(b) ?? [0, 0, 0, 0];
        for (let k = 0; k < 3; k++) s[k] += lo[k] + p.getComponent(i, k) * (hi[k] - lo[k]);
        s[3]++; sum.set(b, s);
      }
    }
    let best = -Infinity;
    for (const [bone, s] of sum) {
      const at = [s[0] / s[3], s[1] / s[3], s[2] / s[3]], [x, y, z] = move(bone, at, a.models[name].clips!.idle[0]), face = s[3] === 107 || s[3] === 190;
      if (!face && (s[3] < 20 || Math.abs(x) > 0.2 || Math.abs(z) > 0.12)) continue;
      const score = y + (face ? 10 : s[3] === 65 && y > 0.9 ? 5 : s[3] >= 90 ? 0.1 : 0);
      if (score > best) { best = score; h = { bone, at }; }
    }
    heads.set(name, h ??= { bone: 0, at: [0, 1.1, 0] });
  }
  return move(h.bone, h.at, frame);
}

/** Viele Kopien eines Modells aus world/, bei Figuren mit Skelett-Animation aus der Bone-Textur */
export class ModelBatch {
  n = 0;
  meshes: THREE.InstancedMesh[] = [];
  private index: { full: THREE.BufferAttribute; low: THREE.BufferAttribute | null }[] = [];
  private isLow = false;
  private mat4: THREE.InstancedBufferAttribute;
  private team: THREE.InstancedBufferAttribute;
  private anim: THREE.InstancedBufferAttribute;
  constructor(a: Assets, public name: string, private cap: number, u: Uniforms, o: ModelOpt) {
    this.team = new THREE.InstancedBufferAttribute(new Float32Array(cap * 3), 3);
    this.anim = new THREE.InstancedBufferAttribute(new Float32Array(cap * 4), 4);
    this.mat4 = new THREE.InstancedBufferAttribute(new Float32Array(cap * 16), 16);
    for (const part of a.geo[name]) {
      const g = part.g.clone();
      g.setAttribute("iTeam", this.team);
      g.setAttribute("iAnim", this.anim);
      const im = new THREE.InstancedMesh(g, modelMaterial(a, name, part.tex, u, o, false), 1);
      im.instanceMatrix = this.mat4;
      im.customDepthMaterial = modelMaterial(a, name, part.tex, u, o, true);
      im.frustumCulled = false; im.castShadow = im.receiveShadow = true; im.count = 0;
      this.meshes.push(im);
      this.index.push({ full: g.index!, low: part.low });
    }
  }
  /** Zwischen voller und einfacher Fassung wechseln */
  detail(low: boolean): void {
    if (low === this.isLow) return;
    this.isLow = low;
    this.meshes.forEach((im, i) => { const q = this.index[i]; im.geometry.setIndex(low && q.low ? q.low : q.full); });
  }
  begin(): void { this.n = 0; }
  add(x: number, y: number, z: number, ry: number, s: number, team: THREE.Color, a0 = 1, a1 = 1, a2 = 0, a3 = 0, sy = s, sx = s): void {
    if (this.n >= this.cap) return;
    const m = this.mat4.array as Float32Array, i = this.n * 16, c = Math.cos(ry) * s, q = Math.sin(ry) * s;
    m[i] = (c / s) * sx; m[i + 1] = 0; m[i + 2] = (-q / s) * sx; m[i + 3] = 0; m[i + 4] = 0; m[i + 5] = sy; m[i + 6] = 0; m[i + 7] = 0;
    m[i + 8] = q; m[i + 9] = 0; m[i + 10] = c; m[i + 11] = 0; m[i + 12] = x; m[i + 13] = y; m[i + 14] = z; m[i + 15] = 1;
    this.team.setXYZ(this.n, team.r, team.g, team.b);
    this.anim.setXYZW(this.n++, a0, a1, a2, a3);
  }
  /** Freie Lage im Raum, z. B. für Pfeile und Gefallene */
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
  shadows(on: boolean): void { for (const im of this.meshes) im.castShadow = on; }
}

export type Uniforms = { uFog: { value: THREE.Texture | null }; uSize: { value: number }; uFogOn: { value: number }; uTime: { value: number }; /** So nah an der Kamera wird nichts gezeichnet: der eigene Kopf samt Helm */ uClear: { value: number };
  /** Lichtkarte der Feuer */ uGlow: { value: THREE.Texture | null }; /** Farbe der Ferne */ uHaze: { value: THREE.Color }; /** 0 Tag, 1 Nacht */ uNight: { value: number }; uRes: { value: THREE.Vector2 }; /** Wolkenzug x und y, Nacht */ uAir: { value: THREE.Vector4 } };

function patch(mat: THREE.Material, u: Uniforms, o: { building?: boolean; plain?: boolean }): void {
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u, { uBuilding: { value: o.building ? 1 : 0 } });
    const isDepth = s.vertexShader.includes("vHighPrecisionZW");
    if (o.plain) {
      s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>\n${MOOD_VARY}`)
        .replace("#include <project_vertex>", "#include <project_vertex>\nvWorld = (modelMatrix * vec4(transformed, 1.)).xyz;" + MOOD_V);
    } else {
      s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nuniform float uTime;\n" + PARTS)
        .replace("#include <beginnormal_vertex>", "#include <beginnormal_vertex>\n" + (isDepth ? "" : PART_NORMAL))
        .replace("#include <begin_vertex>", "#include <begin_vertex>\n" + PART_POS)
        .replace("#include <begin_vertex>\n" + PART_POS, "#include <begin_vertex>\n" + PART_POS + "\n// Fahnen wehen\nif (aMat.x > .5) transformed.x += sin(uTime * 3.2 + transformed.y * 3.5 + instanceMatrix[3].x) * .07 * clamp(abs(transformed.z) * 3. + .4, 0., 1.);")
        .replace("#include <color_vertex>", "vColor.rgb = mix(color, iTeam * (.35 + .65 * dot(color, vec3(.333))), aMat.x);\nvMat = aMat;")
        .replace("#include <project_vertex>", "#include <project_vertex>\nvWorld = (modelMatrix * instanceMatrix * vec4(transformed, 1.)).xyz;" + MOOD_V);
    }
    s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
      ${MOOD_VARY} ${o.plain ? "" : "varying vec2 vMat; varying float vBuild;"}
      ${MOOD_IN}`);
    if (isDepth) {
      if (!o.plain) s.fragmentShader = s.fragmentShader.replace("#include <clipping_planes_fragment>", "if (vBuild < 0.) discard;");
      return;
    }
    if (!o.plain) {
      s.fragmentShader = s.fragmentShader.replace("#include <clipping_planes_fragment>", "if (vBuild < 0.) discard;")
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

type Puff = { x: number; y: number; z: number; vx: number; vy: number; vz: number; life: number; max: number; size: number; grow: number; r: number; g: number; b: number; a: number; /** leuchtet: wird addiert */ lit?: boolean };
type Shot = { x0: number; y0: number; z0: number; x1: number; y1: number; z1: number; t: number; dur: number; kind: number };
export type Overlay = { x: number; y: number; z: number; w: number; frac: number; color: number };

const MAXP = 1100;
/** Ein Durchlauf von Tag, Dämmerung, Nacht und Morgen in Sekunden */
const DAY = 660;
const SKY = ([
  // Zeit, Sonne bzw. Mond, Stärke, Himmel, Boden, Stärke, Ferne, Nacht
  [0, "#ffd9ae", 3.7, "#9fbbe8", "#565a68", 1.35, "#a2b0c4", 0],
  [0.42, "#ffd9ae", 3.7, "#9fbbe8", "#565a68", 1.35, "#a2b0c4", 0],
  [0.52, "#ff9d62", 3.3, "#96a3dc", "#5c4f5e", 1.25, "#bd9a9a", 0.35],
  [0.6, "#a9c0ff", 1.9, "#6f8ed6", "#38415f", 1.35, "#5a6b92", 1],
  [0.84, "#a9c0ff", 1.9, "#6f8ed6", "#38415f", 1.35, "#5a6b92", 1],
  [0.93, "#ffb68c", 3.0, "#98a8dc", "#57505f", 1.3, "#b89fa6", 0.3],
  [1, "#ffd9ae", 3.7, "#9fbbe8", "#565a68", 1.35, "#a2b0c4", 0],
] as [number, string, number, string, string, number, string, number][]).map(([t, sun, si, sky, low, hi, haze, night]) => ({ t, sun: new THREE.Color(sun), si, sky: new THREE.Color(sky), low: new THREE.Color(low), hi, haze: new THREE.Color(haze), night }));

/** Nummer des kleinen Zusatzpakets world/sparta */
export const SPARTA = 90;
/** Heldenpakete world/h0 bis h5, dahinter die Familie in world/hx */
export const HEROIC = 100;

export class Scene {
  renderer: THREE.WebGLRenderer;
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(32, 1, 1, 220);
  u: Uniforms = { uFog: { value: null }, uSize: { value: 64 }, uFogOn: { value: 1 }, uTime: { value: 0 }, uClear: { value: 0 }, uGlow: { value: null }, uHaze: { value: new THREE.Color(0.36, 0.43, 0.55) }, uNight: { value: 0 }, uRes: { value: new THREE.Vector2(1, 1) }, uAir: { value: new THREE.Vector4() } };
  private a!: Assets;
  private packs: number[] = [];
  private models: Record<string, ModelBatch> = {};
  private banner: Batch; private ornaments: Batch;
  teams = TEAM_COLORS.map((c) => new THREE.Color(c));
  white = new THREE.Color("#ffffff");
  size = 64;
  /** Woran sich die geladene Karte erkennen lässt */ seed = 0;
  target = new THREE.Vector3(32, 0, 32);
  dist = 26;
  time = 0;
  quality = 2;
  private root: THREE.Group | null = null;
  private sun: THREE.DirectionalLight;
  private uMat: THREE.Material; private bMat: THREE.Material; private uDepth: THREE.Material; private bDepth: THREE.Material;
  private scaf: Batch; private gift: Batch; private sleigh: Batch;
  private wear = new Uint8Array(1); private wearTex: THREE.DataTexture | null = null; private uWear = { value: null as THREE.Texture | null };
  private stones: { x: number; y: number; r: number; k: number; until?: number }[] = [];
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
  private beams: THREE.InstancedMesh;
  private pads: THREE.InstancedMesh;
  private flight: { t: number; a: number } | null = null;
  private yaw = Math.PI / 4;
  /** Uhr der Partie in Sekunden, bestimmt die Tageszeit */
  clock = 0;
  private hemi: THREE.HemisphereLight;
  private fire: Fire;
  private brazier: Batch;
  private glow = new Uint8Array(4); private glowTex: THREE.DataTexture | null = null; private glowAt = 0;
  private lights: number[] = [];
  /** Nur da, wenn ein Dorf feiert */ rave: Rave | null = null;
  /** Gesetzt, während ein Partygast gezeichnet wird: Farbe, Hüpfhöhe, tanzt er? */ guest: { c: THREE.Color; hop: number; dancing: boolean; id: number; trip: number } | null = null;
  /** Gesetzt, während ein Spartaner gezeichnet wird: 1 mit Helm, 2 ohne */ spartan = 0;
  /** Gesetzt, während ein Held gezeichnet wird: sein Modell */ hero = "";
  /** Licht herunterdrehen, 1 = normal */ dim = 1;
  private glowsUp = new THREE.Color();
  private blazes: { x: number; z: number; r: number; until: number }[] = [];
  private dead: { s: number; m: string; x: number; z: number; dir: number; team: number; t: number; f: number; side: number }[] = [];
  private falling: { m: string; x: number; z: number; ry: number; team: number; t: number; h: number; size: number }[] = [];
  private shadeMap = new Uint8Array(1);
  shake = 0;
  /** Blick aus den Augen einer Figur statt von oben. Winkel in Bogenmaß, yaw wie Unit.dir, h = Augenhöhe über dem Boden */
  eye: { x: number; z: number; h: number; yaw: number; pitch: number; roll: number } | null = null;
  private sky: THREE.Mesh;

  constructor(public canvas: HTMLCanvasElement) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.02;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.scene.background = new THREE.Color(0.03, 0.04, 0.055);
    this.hemi = new THREE.HemisphereLight("#9fbbe8", "#565a68", 1.35);
    this.scene.add(this.hemi);
    this.sun = new THREE.DirectionalLight("#ffd9ae", 3.7);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048);
    this.sun.shadow.bias = -0.0006;
    this.sun.shadow.normalBias = 0.04;
    this.scene.add(this.sun, this.sun.target);

    this.uMat = new THREE.MeshLambertMaterial({ vertexColors: true });
    this.bMat = new THREE.MeshLambertMaterial({ vertexColors: true });
    this.uDepth = new THREE.MeshDepthMaterial();
    this.bDepth = new THREE.MeshDepthMaterial();
    patch(this.uMat, this.u, {}); patch(this.uDepth, this.u, {});
    patch(this.bMat, this.u, { building: true }); patch(this.bDepth, this.u, { building: true });

    this.scaf = this.batch(scaffoldModel().build(), 60);
    this.gift = this.batch(giftModel().build(), 20);
    this.sleigh = this.batch(sleighModel().build(), 1);
    this.banner = this.batch(bannerModel().build(), 200);
    this.brazier = this.batch(brazierModel().build(), 160);
    this.fire = new Fire(this.u);
    this.scene.add(this.fire.mesh);
    this.ornaments = this.batch(ornamentsModel(8).build(), 6);

    // Partikel
    for (const [n, k] of [["position", 3], ["aCol", 4], ["aSize", 1]] as [string, number][]) this.pGeo.setAttribute(n, new THREE.BufferAttribute(new Float32Array(MAXP * k), k).setUsage(THREE.DynamicDrawUsage));
    // Leuchtende Teilchen haben negative Deckkraft: sie werden addiert statt gemischt, im selben Zeichenaufruf
    const pm = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, uniforms: { uScale: { value: 500 } },
      vertexShader: "attribute vec4 aCol; attribute float aSize; varying vec4 vC; uniform float uScale; void main(){ vC=aCol; vec4 p=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*p; gl_PointSize=aSize*uScale/-p.z; }",
      fragmentShader: "varying vec4 vC; void main(){ float d=length(gl_PointCoord-.5)*2.; if(d>1.) discard; float a=abs(vC.a)*smoothstep(1.,vC.a<0.?0.:.2,d); gl_FragColor=vec4(vC.rgb*a, vC.a<0.?0.:a); }",
    });
    const pts = new THREE.Points(this.pGeo, pm); pts.frustumCulled = false; pts.renderOrder = 3; pts.name = "puffs";
    this.scene.add(pts);

    // Schneefall: feste Punkte, die im Shader um die Kamera herum umlaufen
    const sg = new THREE.BufferGeometry(), sp = new Float32Array(900 * 3);
    for (let i = 0; i < sp.length; i++) sp[i] = Math.random();
    sg.setAttribute("position", new THREE.BufferAttribute(sp, 3));
    const sm = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, uniforms: { uT: this.u.uTime, uC: { value: this.target }, uScale: { value: 500 }, uR: { value: 44 } },
      vertexShader: "uniform float uT,uScale,uR; uniform vec3 uC; varying float vA; void main(){ vec3 q=position; vec3 p=vec3(q.x*uR+sin(uT*.6+q.z*40.)*.8+uT*.5, -uT*(1.+q.z*.8), q.z*uR+cos(uT*.5+q.x*40.)*.8); p.x=mod(p.x-uC.x,uR)-uR*.5+uC.x; p.z=mod(p.z*7.3-uC.z,uR)-uR*.5+uC.z; p.y=mod(p.y+q.y*22.,22.); vec4 v=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v; gl_PointSize=(.07+q.x*.07)*uScale/-v.z; vA=.75; }",
      fragmentShader: "varying float vA; void main(){ float d=length(gl_PointCoord-.5)*2.; if(d>1.) discard; gl_FragColor=vec4(1.,1.,1.,vA*(1.-d*.6)); }",
    });
    this.snow = new THREE.Points(sg, sm); this.snow.frustumCulled = false; this.snow.renderOrder = 4;
    this.scene.add(this.snow);

    // Abendhimmel, nur aus der Ich-Perspektive zu sehen. Unten dieselbe Farbe wie der Dunst in MOOD
    this.sky = new THREE.Mesh(new THREE.SphereGeometry(150, 24, 12), new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false,
      vertexShader: "varying float vY; void main(){ vY=normalize(position).y; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",
      uniforms: { uHaze: this.u.uHaze, uNight: this.u.uNight },
      fragmentShader: "uniform vec3 uHaze; uniform float uNight; varying float vY; void main(){ vec3 c=mix(mix(vec3(.62,.50,.46),uHaze*.8,uNight),uHaze,smoothstep(0.,.16,vY)); c=mix(c,mix(vec3(.09,.14,.27),vec3(.02,.03,.08),uNight),smoothstep(.12,.75,vY)); gl_FragColor=vec4(c,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}",
    }));
    this.sky.visible = false; this.sky.renderOrder = -1; this.sky.frustumCulled = false;
    this.scene.add(this.sky);

    // Auswahlringe, Bauflächen, Lichtsäulen
    const flat = (g: THREE.BufferGeometry, op: number, cap: number, add = false) => {
      const im = new THREE.InstancedMesh(g, new THREE.MeshBasicMaterial({ transparent: true, opacity: op, depthWrite: false, toneMapped: false, side: THREE.DoubleSide, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending }), cap);
      im.frustumCulled = false; im.count = 0; im.renderOrder = 1;
      im.setColorAt(0, this.white);
      this.scene.add(im);
      return im;
    };
    this.rings = flat(new THREE.RingGeometry(0.86, 1, 28).rotateX(-Math.PI / 2), 0.95, 200);
    this.pads = flat(new THREE.PlaneGeometry(0.94, 0.94).rotateX(-Math.PI / 2), 0.5, 40);
    this.beams = flat(new THREE.CylinderGeometry(0.28, 0.5, 9, 10, 1, true).translate(0, 4.5, 0), 0.34, 20);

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

  /** Grundpaket: Natur, Palisade, Belagerung und was allen gehört */
  setAssets(p: Pack): void {
    this.a = { models: { ...p.models }, geo: { ...p.geo }, bones: { ...p.bones }, ground: p.tex.ground };
    const add = (n: string, cap: number, o: ModelOpt) => this.add(n, cap, o);
    const man: ModelOpt = { skin: true, snow: 0, relief: 0, shine: 0.16 };
    add("crossbow", 600, man); add("horsearcher", 260, man); add("healer", 200, man);
    add("elephant", 90, man); add("trader", 90, man); add("ram", 80, { ...man, shine: 0.05 }); add("catapult", 80, { ...man, shine: 0.05 });
    for (const [n, cap] of [["wall", 1200], ["post", 500], ["gate", 40], ["gate_open", 40]] as [string, number][]) add("w1_" + n, cap, { ...HOUSE, snow: 0.35 });
    add("farm", 120, { ...HOUSE, snow: 0.25, relief: 0 });
    const tree: ModelOpt = { skin: false, snow: 0.12, relief: 0, leaf: true, shine: 0 };
    for (const n of ["tree0", "tree1", "tree2"]) add(n, n === "tree2" ? 700 : 1500, tree);
    add("bush", 160, { ...tree, snow: 0.5 });
    const rock: ModelOpt = { skin: false, snow: 0.55, relief: 0.06, shine: 0.12 };
    for (const n of ["mine1", "mine2"]) add(n, 120, { ...rock, snow: 0.05, ore: true });
    for (const n of ["rock1", "rock2"]) add(n, 200, rock);
    add("arrow", 400, { ...rock, snow: 0, relief: 0 }); add("stone", 40, { ...rock, snow: 0.2 });
  }
  /** Paket einer Fraktion dazunehmen, auch mitten in der Partie */
  addPack(f: number, p: Pack): void {
    if (this.packs.includes(f)) return;
    for (const n in p.models) {
      const id = `f${f}_${n}`;
      this.a.models[id] = p.models[n]; this.a.geo[id] = p.geo[n];
      if (p.bones[n]) this.a.bones[id] = p.bones[n];
      if (p.models[n].clips) this.add(id, /^(spear|sword|archer|skirm)/.test(n) ? 420 : 200, { skin: true, snow: 0, relief: 0, shine: 0.16 });
      else this.add(id, /_wall/.test(n) ? 900 : /_post/.test(n) ? 400 : 60, { ...HOUSE, snow: /^w/.test(n) ? 0.7 : 0.86 });
    }
    this.packs.push(f);
  }
  hasPack(f: number): boolean { return this.packs.includes(f); }
  private add(n: string, cap: number, o: ModelOpt): void { const b = new ModelBatch(this.a, n, cap, this.u, o); this.models[n] = b; for (const m of b.meshes) this.scene.add(m); }
  /** Modell der Fraktion. Ist ihr Paket noch unterwegs, springt ein anderes Volk ein */
  /** Modell eines Helden (Platz in heroesOf). Solange das Paket lädt, springt ein Kämpfer des Volks ein */
  heroModel(f: number, n: number): string {
    const id = n < 3 ? `f${HEROIC + f}_hero${n + 1}` : `f${HEROIC + 6}_hero${n - 2}`;
    return this.a.models[id] ? id : this.name(f, "sword2");
  }
  private name(f: number, n: string): string {
    if (this.a.models[`f${f}_${n}`]) return `f${f}_${n}`;
    for (const p of this.packs) if (this.a.models[`f${p}_${n}`]) return `f${p}_${n}`;
    return this.a.models[n] ? n : /^spartan/.test(n) ? this.name(1, "spear1") : "w1_post";
  }

  private batch(g: THREE.BufferGeometry, cap: number, building = false): Batch {
    const b = new Batch(g, cap, building ? this.bMat : this.uMat, building ? this.bDepth : this.uDepth);
    this.scene.add(b.mesh);
    return b;
  }

  // ---------- Karte ----------
  loadMap(size: number, terrain: string, starts: { x: number; y: number }[], nodes: number[][], seed: number): void {
    this.size = size; this.seed = seed;
    this.u.uSize.value = size;
    if (this.root) { this.scene.remove(this.root); this.root.traverse((o) => { if (o instanceof THREE.Mesh) o.geometry.dispose(); }); }
    this.root = new THREE.Group();
    this.scene.add(this.root);
    this.puffs = []; this.shots = []; this.flight = null; this.blazes = []; this.dead = []; this.falling = [];

    const pad = this.pad, n = size + pad * 2 + 1;
    this.hs = n;
    this.h = new Float32Array(n * n);
    const ice = (x: number, y: number) => x >= 0 && y >= 0 && x < size && y < size && terrain[y * size + x] === "1";
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const x = i - pad, y = j - pad;
      let v = noise(x / 10, y / 10, seed + 40) * 1.9 + noise(x / 3.5, y / 3.5, seed + 41) * 0.32;
      for (const s of starts) { const d = Math.hypot(x - s.x, y - s.y); if (d < 9) v = 0.95 + (v - 0.95) * Math.max(0, Math.min(1, (d - 4) / 5)); }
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
    const pos = new Float32Array(n * n * 3), wa = new Float32Array(n * n * 4), wb = new Float32Array(n * n * 4), idx: number[] = [];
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
      if (i < n - 1 && j < n - 1) idx.push(p, p + n, p + 1, p + 1, p + n, p + n + 1);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("wA", new THREE.BufferAttribute(wa, 4));
    g.setAttribute("wB", new THREE.BufferAttribute(wb, 4));
    g.setIndex(idx);
    g.computeVertexNormals();
    this.wear = new Uint8Array(size * size);
    for (const st of starts) this.tread(st.x, st.y, 4.6, 230);
    this.wearTex?.dispose();
    this.shadeMap = new Uint8Array(size * size);
    this.wearTex = new THREE.DataTexture(new Uint8Array(size * size * 2), size, size, THREE.RGFormat);
    this.wearTex.magFilter = this.wearTex.minFilter = THREE.LinearFilter; this.wearTex.unpackAlignment = 1; this.wearTex.needsUpdate = true;
    this.uWear.value = this.wearTex;
    this.glow = new Uint8Array(size * size * 4);
    this.glowTex?.dispose();
    this.glowTex = new THREE.DataTexture(this.glow, size, size, THREE.RGBAFormat);
    this.glowTex.magFilter = this.glowTex.minFilter = THREE.LinearFilter; this.glowTex.needsUpdate = true;
    this.u.uGlow.value = this.glowTex;
    const mesh = new THREE.Mesh(g, this.groundMaterial());
    mesh.receiveShadow = true;
    this.root.add(mesh);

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
    for (const [id, t, x, y] of nodes) this.nodes.set(id, { t, x, y });
    this.nodesDirty = true;
    this.shade([]);
    this.fogCur = new Float32Array(size * size);
    this.fogTex?.dispose();
    this.fogTex = new THREE.DataTexture(new Uint8Array(size * size), size, size, THREE.RedFormat);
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
      if (d < 1) { const k = j * s + i; this.wear[k] = Math.min(255, Math.max(this.wear[k], r > 1 ? amount * (1 - d * d) : 0) + (r > 1 ? 0 : amount)); }
    }
  }
  wearChanged(): void {
    if (!this.wearTex) return;
    const d = this.wearTex.image.data as Uint8Array, w = this.wear, q = this.shadeMap;
    for (let i = 0; i < w.length; i++) { d[i * 2] = w[i]; d[i * 2 + 1] = q[i]; }
    this.wearTex.needsUpdate = true;
  }
  /** Weicher Schatten am Fuß von Gebäuden und unter Bäumen */
  shade(list: Iterable<{ tx: number; ty: number; size: number; t: BuildingType }>): void {
    const s = this.size, a = new Float32Array(s * s), out = this.shadeMap;
    for (const n of this.nodes.values()) a[n.y * s + n.x] = n.t === 0 ? 0.62 : 0.4;
    for (const b of list) if (b.t !== "farm") for (let y = b.ty; y < b.ty + b.size; y++) for (let x = b.tx; x < b.tx + b.size; x++) if (x >= 0 && y >= 0 && x < s && y < s) a[y * s + x] = 1;
    for (let y = 0; y < s; y++) for (let x = 0; x < s; x++) {
      let v = a[y * s + x] * 0.4;
      for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) if ((i || j) && x + i >= 0 && y + j >= 0 && x + i < s && y + j < s) v += a[(y + j) * s + x + i] * (i && j ? 0.06 : 0.09);
      out[y * s + x] = Math.min(255, v * 255);
    }
    this.wearChanged();
  }

  private groundMaterial(): THREE.Material {
    const mat = new THREE.MeshPhongMaterial({ specular: new THREE.Color(0.1, 0.11, 0.13), shininess: 26 });
    mat.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, this.u, { uGround: { value: this.a.ground }, uWear: this.uWear });
      sh.vertexShader = sh.vertexShader.replace("#include <common>", `#include <common>\nattribute vec4 wA, wB; varying vec4 vA, vB; ${MOOD_VARY}`)
        .replace("#include <project_vertex>", "#include <project_vertex>\nvA = wA; vB = wB; vWorld = transformed;" + MOOD_V);
      sh.fragmentShader = sh.fragmentShader.replace("#include <common>", `#include <common>
        precision highp sampler2DArray;
        varying vec4 vA, vB; ${MOOD_VARY}
        uniform sampler2DArray uGround; uniform sampler2D uWear; ${MOOD_IN}
        float gLum, gIce, gOcc;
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
        vec2 wo = texture2D(uWear, vWorld.xz / uSize).rg;
        if (vWorld.x < 0. || vWorld.z < 0. || vWorld.x > uSize || vWorld.z > uSize) wo = vec2(0.);
        float worn = wo.x; gOcc = wo.y;
        sum = vec3(0.); wsum = 1e-5;
        ground(0., max(vA.x - worn * .85, 0.), uv, dx, dy); ground(1., vA.y * (1. - worn), uv2, ex, ey); ground(2., vA.z, uv2 * vec2(1., 1.), ex, ey);
        ground(3., vA.w + max(worn - .45, 0.) * 2.6, uv * 1.6, dx * 1.6, dy * 1.6); ground(4., vB.x, uv, dx, dy); ground(5., vB.y, uv * .8, dx * .8, dy * .8);
        ground(6., vB.z + smoothstep(.1, .5, worn) * 1.15, uv2, ex, ey);
        vec3 alb = sum / wsum;
        float macro = sin(vWorld.x * .31 + sin(vWorld.z * .23) * 2.) * sin(vWorld.z * .27 + sin(vWorld.x * .19) * 2.);
        alb *= .84 + .1 * macro;
        gLum = dot(alb, vec3(.33)); gIce = clamp(vB.y - .6, 0., 1.);
        diffuseColor.rgb *= alb;`)
        .replace("#include <normal_fragment_maps>", "normal = relief(-vViewPosition, normal, gLum, .075);")
        .replace("#include <specularmap_fragment>", "float specularStrength = .5 + gIce * 7.;")
        .replace("#include <aomap_fragment>", "reflectedLight.indirectDiffuse *= 1.1 - .72 * gOcc; reflectedLight.directDiffuse *= 1. - .22 * gOcc;")
        .replace("#include <opaque_fragment>", `#include <opaque_fragment>
        // Eis spiegelt den Himmel, Schnee glitzert, wenn man nah genug ist
        vec3 vd = normalize(vViewPosition);
        gl_FragColor.rgb = mix(gl_FragColor.rgb, uHaze * 1.25 + vec3(.05, .07, .1), gIce * (.14 + .5 * pow(1. - clamp(dot(normal, vd), 0., 1.), 2.)));
        float gd = length(vViewPosition);
        if (gd < 34. && gLum > .45) {
          vec2 gq = floor(vWorld.xz * 19.); float gh = fract(sin(dot(gq, vec2(12.9898, 78.233))) * 43758.5453);
          gl_FragColor.rgb += step(.985, gh) * smoothstep(.86, 1., fract(gh * 91. + dot(vd, vec3(9., 5., 7.)))) * (1. - gd / 34.) * (1. - gOcc) * vec3(1.1, 1.15, 1.3);
        }` + MOOD);
    };
    mat.customProgramCacheKey = () => "ground";
    return mat;
  }

  height(x: number, y: number): number {
    const n = this.hs, fx = Math.max(0, Math.min(n - 1.001, x + this.pad)), fy = Math.max(0, Math.min(n - 1.001, y + this.pad));
    const i = fx | 0, j = fy | 0, a = fx - i, b = fy - j, h = this.h;
    return (h[j * n + i] * (1 - a) + h[j * n + i + 1] * a) * (1 - b) + (h[(j + 1) * n + i] * (1 - a) + h[(j + 1) * n + i + 1] * a) * b;
  }

  /** Neuer Bewuchs auf demselben Gelände, viel billiger als loadMap */
  plant(nodes: number[][]): void {
    this.nodes.clear(); this.shots = []; this.puffs = []; this.dead = []; this.falling = []; this.blazes = [];
    for (const [id, t, x, y] of nodes) this.nodes.set(id, { t, x, y });
    this.nodesDirty = true;
  }
  removeNode(id: number): { t: number; x: number; y: number } | null {
    const n = this.nodes.get(id);
    if (!n) return null;
    this.nodes.delete(id);
    this.nodesDirty = true;
    return n;
  }

  /** vis: 1 sichtbar, explored: 1 bekannt. Blendet weich über. */
  updateFog(vis: Uint8Array, explored: Uint8Array, dt: number, all: boolean): void {
    const c = this.fogCur, d = this.fogTex!.image.data as Uint8Array, k = Math.min(1, dt * 5);
    let grew = false;
    for (let i = 0; i < c.length; i++) {
      const t = all || vis[i] ? 1 : explored[i] ? 0.5 : 0;
      if (c[i] !== t) {
        const was = c[i];
        c[i] += (t - was) * k;
        if (Math.abs(t - c[i]) < 0.01) c[i] = t;
        if (was < 0.02 && c[i] >= 0.02) grew = true;
        d[i] = c[i] * 255;
      }
    }
    this.fogTex!.needsUpdate = true;
    if (grew) this.nodesDirty = true;
  }

  private fillNodes(): void {
    const reach = this.dist * 1.15 + 8;
    if (!this.nodesDirty && Math.hypot(this.lastCam.x - this.target.x, this.lastCam.z - this.target.z) < 2 && Math.abs(this.lastCam.y - this.dist) < 2) return;
    this.lastCam.set(this.target.x, this.dist, this.target.z);
    this.nodesDirty = false;
    const names = ["tree0", "tree1", "tree2", "bush", "mine1", "mine2", "rock1", "rock2"], M = this.models;
    for (const k of names) M[k].begin();
    const fog = this.u.uFogOn.value > 0.5, tint = this.white;
    for (const [id, n] of this.nodes) {
      const x = n.x + 0.5, z = n.y + 0.5;
      if (Math.abs(x - this.target.x) > reach || Math.abs(z - this.target.z) > reach) continue;
      if (fog && this.fogCur[n.y * this.size + n.x] < 0.02) continue;
      const r = ((id * 9301 + 49297) % 233280) / 233280, r2 = ((id * 7219 + 3331) % 104729) / 104729, y = this.height(x, z);
      if (n.t === 0) {
        const k = r2 < 0.68 ? "tree0" : r2 < 0.78 ? "tree1" : "tree2", s = 0.72 + r * 0.42;
        M[k].add(x + (r - 0.5) * 0.5, y - 0.05, z + (r2 - 0.5) * 0.5, r * 6.28, s, tint, 1, 1, 0, id % 7, s * (0.9 + r2 * 0.3));
      } else if (n.t === 1) M.bush.add(x, y - 0.03, z, r * 6.28, 1.05 + r2 * 0.25, tint, 1, 1, 0, 0);
      else M[id % 2 ? "mine1" : "mine2"].add(x, y - 0.04, z, r * 6.28, 0.95 + r2 * 0.25, tint, 1, 1, 0, 0, 1.25);
    }
    this.stones = this.stones.filter((q) => !q.until || q.until > this.time);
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
    for (const k in this.models) if (!/^(tree|bush|mine|rock|arrow|stone)/.test(k)) this.models[k].begin();
    this.banner.begin(); this.ornaments.begin(); this.brazier.begin(); this.fire.begin(); this.lights.length = 0;
    this.scaf.begin(); this.gift.begin(); this.big.length = 0;
    this.ringN = 0; this.padN = 0; this.beamN = 0; this.barN = 0;
  }
  private padN = 0; private beamN = 0; private barN = 0;
  private mat4 = new THREE.Matrix4();

  /** clip läuft von 0 bis 1 durch, men = sichtbare Kämpfer eines Trupps */
  /** Liegt die Stelle im Bild? Alles andere wird gar nicht erst gezeichnet */
  inView(x: number, z: number, pad = 0): boolean {
    if (this.eye && Math.hypot(x - this.eye.x, z - this.eye.z) < 8) return true;
    const q = this.v3.set(x, 0.8, z).project(this.camera), m = 1.12 + pad;
    return q.z < 1 && q.x > -m && q.x < m && q.y > -m - 0.12 && q.y < m;
  }
  /** Stufe der Massenszene: 0 volle Trupps, 1 einfache Figuren, 2 kleinere Trupps, 3 je eine Figur */
  crowd = 0;
  private troops = 0;
  private sortCrowd(): void {
    const n = this.troops, limit = [[0, 30, 70], [34, 80, 150], [70, 140, 240]][this.quality], down = 0.8;
    const want = n > limit[2] ? 3 : n > limit[1] ? 2 : n > limit[0] || this.dist > 34 ? 1 : 0;
    // Erst wieder feiner zeichnen, wenn deutlich weniger los ist, sonst flackert es an der Grenze
    if (want > this.crowd || (want < this.crowd && n < limit[this.crowd - 1] * down)) this.crowd = want;
    else if (this.crowd === 1 && want === 0 && this.dist < 31 && n <= limit[0]) this.crowd = 0;
    const far = this.dist > 33 || this.quality === 0 || !!this.eye; // Wald ist aus der Ich-Perspektive nur Kulisse
    for (const k in this.models) {
      const skin = !!this.a.models[k].clips, m = this.models[k];
      m.detail(skin ? this.crowd > (this.eye ? 1 : 0) || this.quality === 0 : far);
      if (skin) m.shadows(this.crowd < (this.quality > 1 ? 3 : 2));
    }
    this.troops = 0;
  }

  unit(t: UnitType, age: number, id: number, x: number, z: number, dir: number, team: number, clip: string, p: number, men: number, f = 0): void {
    const put = (model: string, px: number, pz: number, off: number, s: number, d: number) => {
      const c = this.a.models[model].clips!, [start, n] = c[clip] ?? c.idle, q = ((((p + off) % 1) + 1) % 1) * n, i = Math.floor(q);
      const G = this.guest, y = this.height(px, pz) + (G ? G.hop : 0);
      this.models[model].add(px, y, pz, -d, s, G ? this.glowsUp.setRGB(G.c.r + 2, G.c.g, G.c.b) : this.teams[team], start + i, start + ((i + 1) % n), q - i, 0);
      if (!G || !this.rave || UNITS[t].siege || this.crowd > 1) return;
      const h = headAt(this.a, model, start + i), a = h[0] * s, b = h[2] * s, x1 = px + Math.cos(d) * a - Math.sin(d) * b, z1 = pz + Math.sin(d) * a + Math.cos(d) * b;
      this.rave.dress(x1, y + h[1] * s, z1, d, G.id + ((off * 10) | 0), G.dancing);
      if (G.trip >= 0) this.rave.trip(x1, y + h[1] * s, z1, G.id, G.trip);
    };
    const jit = (id * 0.618) % 1;
    this.troops++;
    if (this.crowd > 1) men = Math.min(men, this.crowd > 2 ? 1 : 2);
    if (this.hero) put(this.hero, x, z, 0, HERO_SIZE[t] ?? 1.3, dir);
    else if (this.spartan && t === "spear") put(this.name(SPARTA, this.spartan > 1 ? "spartanB" : "spartan"), x, z, /^(front|back|cheer)$/.test(clip) ? jit * 0.08 : jit, 1.24 + jit * 0.08, dir);
    else if (t === "villager") put(this.name(f, soldierModel(t, age, id)), x, z, jit, 1.16 + jit * 0.06, dir);
    else if (CLASS[t] === "foot" || CLASS[t] === "shot") {
      const c = Math.cos(dir), q = Math.sin(dir);
      const spots = CLASS[t] === "foot" ? [[0.24, 0], [-0.19, 0.31], [-0.19, -0.31]] : [[0.12, 0.24], [0.12, -0.24], [-0.24, 0]];
      const one = this.quality === 0 || this.crowd > 2;
      for (let k = 0; k < Math.min(men, one ? 1 : 3); k++) {
        const [a, b] = one ? [0, 0] : spots[k], j = ((id * 7 + k * 13) % 10) * 0.006;
        put(this.name(f, soldierModel(t, age)), x + c * (a + j) - q * b, z + q * (a + j) + c * b, jit + k * (clip === "attack" ? 0.12 : 0.31), 1.08 + j, dir + (j - 0.03) * 3);
      }
    } else put(this.name(f, soldierModel(t, age)), x, z, t === "catapult" || t === "ram" ? 0 : jit, 1.1, dir);
  }
  /** Die Figur, in deren Kopf die Kamera steckt: dasselbe Modell wie sonst, aber allein und genau an der Stelle.
   *  Liefert, wo ihr Kopf gerade ist: nach vorn, zur Seite und über dem Boden */
  self(t: UnitType, age: number, x: number, z: number, dir: number, team: number, clip: string, p: number, fc = 0): { ahead: number; side: number; up: number } {
    const s = this.hero ? HERO_SIZE[t] ?? 1.3 : 1.12, name = this.hero ? this.hero : this.spartan && t === "spear" ? this.name(SPARTA, "spartan") : this.name(fc, soldierModel(t, age));
    const c = this.a.models[name].clips!, [start, n] = c[clip] ?? c.idle, f = (((p % 1) + 1) % 1) * n, i = Math.floor(f);
    this.models[name].add(x, this.height(x, z), z, -dir, s, this.teams[team], start + i, start + ((i + 1) % n), f - i, 0);
    if (UNITS[t].siege) return t === "ram" ? { ahead: -1.1, side: 0, up: 2.5 } : { ahead: -1.7, side: 0.25, up: 1.7 };
    const a = headAt(this.a, name, start + i), b = headAt(this.a, name, start + ((i + 1) % n)), k = f - i;
    return { ahead: (a[0] + (b[0] - a[0]) * k) * s, side: (a[2] + (b[2] - a[2]) * k) * s, up: (a[1] + (b[1] - a[1]) * k) * s };
  }
  building(t: BuildingType, lvl: number, tx: number, ty: number, team: number, prog: number, id = 0, fort = 0, f = 0): void {
    const n = BUILDINGS[t].size, x = tx + n / 2, z = ty + n / 2, y = this.height(x, z), col = this.teams[team];
    if (t === "wonder") {
      const s = 2.55 * Math.max(0.12, prog);
      this.big.push({ x, y, z, s });
      if (prog >= 1) { this.ornaments.add(x, y, z, 0, 1, col); this.light(x, z, 8, 0.7); }
      else this.scaf.add(x, y - 0.1, z, 0, n * 0.8, this.white, 0, 0, -1, 0, 5);
    } else {
      const m = this.name(f, buildingModel(t, lvl, id, fort)), h = this.a.models[m].hi[1];
      this.models[m].add(x, y, z, t === "house" && id % 2 ? Math.PI / 2 : 0, 1, col, prog, h);
      if (prog < 1 && t !== "farm") this.scaf.add(x, y - 0.1, z, 0, n * 0.96, this.white, 0, 0, -1, 0, Math.min(3, h) * 0.8);
    }
    if (t === "farm" || prog < 1) return;
    const k = n / 2 - 0.12, big = n >= 3 ? 0.92 : 0.6, night = this.u.uNight.value;
    this.banner.add(x + k, this.height(x + k, z + k), z + k, -Math.PI / 4, big, col);
    if (t === "tc" || t === "wonder" || t === "castle") for (const [a, b] of [[k, -k], [-k, k]]) this.banner.add(x + a, this.height(x + a, z + b), z + b, -Math.PI / 4, big, col);
    // Feuerschalen vor wichtigen Bauten, nachts Licht aus Türen und Fenstern
    if (t === "tc" || t === "barracks" || t === "castle" || t === "temple") { this.torch(x + k * 0.45, z + k + 0.18, id); this.torch(x + k + 0.18, z + k * 0.45, id + 3); }
    else if (t === "smithy") { this.light(x, z + 0.8, 3.4, 0.35 + night * 0.4); }
    else if (t !== "tower" && night > 0.05) this.light(x + k * 0.6, z + k * 0.6, n * 0.8 + 1, night * 0.42);
  }
  /** Feuerschale mit Flamme, Schein und Licht */
  torch(x: number, z: number, seed: number, s = 1): void {
    const y = this.height(x, z);
    this.brazier.add(x, y, z, seed, s, this.white);
    this.flame(x, y + 0.42 * s, z, 0.42 * s, seed);
  }
  flame(x: number, y: number, z: number, size: number, seed: number, lit = true): void {
    const night = this.u.uNight.value;
    this.fire.add(x, y, z, size, seed, 0);
    if (!lit) return;
    this.fire.add(x, y + size * 0.4, z, size * (2.4 + night * 1.2), seed, 1);
    this.light(x, z, 2.2 + size * 2.4, (0.22 + 0.55 * night) * Math.min(1.4, 0.7 + size * 0.6) * (0.88 + 0.12 * Math.sin(this.time * 11 + seed * 7)));
  }
  private birds: Doves | null = null; private birdK = 0;
  /** Tauben über dem Bild, solange Weltfrieden herrscht */
  doves(on: boolean, dt: number): void {
    this.birdK += ((on ? 1 : 0) - this.birdK) * Math.min(1, dt * 0.9);
    if (!on && this.birdK < 0.01 && !this.birds) return;
    (this.birds ??= new Doves(this.scene)).draw(dt, this.birdK, this.target.x, this.target.z, this.dist * 0.75);
  }
  party(): Rave { return (this.rave ??= new Rave(this)); }
  /** Licht auf Boden, Mauern und Figuren in der Nähe */
  light(x: number, z: number, r: number, power: number, c?: THREE.Color): void { if (this.lights.length < 7 * 160) this.lights.push(x, z, r, power, c?.r ?? 1, c?.g ?? 0.46, c?.b ?? 0.13); }
  private paintLights(): void {
    if (this.time - this.glowAt < 0.07 || !this.glowTex) return;
    this.glowAt = this.time;
    const g = this.glow, s = this.size, L = this.lights;
    g.fill(0);
    for (let q = 0; q < L.length; q += 7) {
      const x = L[q], z = L[q + 1], r = L[q + 2], p = L[q + 3] * 255;
      for (let j = Math.max(0, Math.floor(z - r)); j <= Math.min(s - 1, z + r); j++) for (let i = Math.max(0, Math.floor(x - r)); i <= Math.min(s - 1, x + r); i++) {
        const d = ((i + 0.5 - x) ** 2 + (j + 0.5 - z) ** 2) / (r * r);
        if (d >= 1) continue;
        const v = p * (1 - d) ** 2, k = (j * s + i) * 4;
        const w = 1 - Math.max(g[k], g[k + 1], g[k + 2]) / 255; // viele Feuer nebeneinander sättigen weich
        for (let c = 0; c < 3; c++) g[k + c] = Math.min(255, g[k + c] + v * w * L[q + 4 + c]);
      }
    }
    this.glowTex.needsUpdate = true;
  }
  /** Brennendes Gebäude: Flammen verteilt über die Grundfläche */
  burning(x: number, z: number, size: number, h: number, id: number, power: number, lit = true): void {
    const n = Math.max(1, Math.round(Math.min(7, size * 1.7) * power)), y = this.height(x, z);
    for (let k = 0; k < n; k++) {
      const a = id * 1.7 + k * 2.4, q = size * 0.36 * Math.sqrt((k + 0.6) / n), up = h * (0.35 + 0.5 * ((k * 0.618 + id * 0.37) % 1));
      this.flame(x + Math.cos(a) * q, y + up, z + Math.sin(a) * q, 0.55 + 0.5 * ((k * 0.41 + id * 0.13) % 1), id + k, lit && k % 2 === 0);
    }
    if (Math.random() < 0.1 * n) this.puff(x + (Math.random() - 0.5) * size * 0.6, y + h, z + (Math.random() - 0.5) * size * 0.6, { vx: 0.3, vy: 1.1, max: 2.4, size: 0.4, grow: 0.55, r: 0.13, g: 0.12, b: 0.12, a: 0.5 });
    if (Math.random() < 0.2 * n) this.ember(x + (Math.random() - 0.5) * size * 0.7, y + h * 0.6, z + (Math.random() - 0.5) * size * 0.7);
  }
  ember(x: number, y: number, z: number): void { this.puff(x, y, z, { vx: (Math.random() - 0.3) * 0.8, vy: 2.2 + Math.random(), vz: (Math.random() - 0.5) * 0.8, max: 0.9 + Math.random() * 0.6, size: 0.05 + Math.random() * 0.04, r: 1, g: 0.55, b: 0.15, a: 1, lit: true }); }
  /** Brennender Boden nach einem Brandgeschoss */
  blaze(x: number, z: number, r: number, sec: number): void { if (this.blazes.length < 40) this.blazes.push({ x, z, r, until: this.time + sec }); }

  /** Gefallene kippen um und bleiben kurz im Schnee liegen */
  fell(t: UnitType, age: number, f: number, x: number, z: number, dir: number, team: number, id: number): void {
    if (this.dead.length > 60 || UNITS[t].siege || t === "trader") return;
    const m = this.hero ? this.hero : this.spartan && t === "spear" ? this.name(SPARTA, "spartan") : this.name(f, soldierModel(t, age, id)), c = this.a.models[m].clips!, [start, n] = c.attack ?? c.idle;
    this.dead.push({ s: this.hero ? HERO_SIZE[t] ?? 1.3 : 1.12, m, x, z, dir, team, t: 0, f: start + (id % n), side: id % 2 ? 1 : -1 });
  }
  /** Gebäude stürzt ein: absacken, kippen, Staub, danach liegen Trümmer */
  collapse(t: BuildingType, lvl: number, id: number, fort: number, f: number, x: number, z: number, team: number): void {
    if (t === "farm" || t === "wonder" || this.falling.length > 24) return;
    const m = this.name(f, buildingModel(t, lvl, id, fort)), size = BUILDINGS[t].size;
    if (t !== "wall" && t !== "gate") this.falling.push({ m, x, z, ry: t === "house" && id % 2 ? Math.PI / 2 : 0, team, t: 0, h: this.a.models[m].hi[1], size });
    for (let k = 0; k < size * 3 && this.stones.length < 900; k++) this.stones.push({ x: x + (Math.random() - 0.5) * size, y: z + (Math.random() - 0.5) * size, r: Math.random() * 6, k: k * 7 + 3, until: this.time + 40 });
    this.nodesDirty = true;
  }
  private fallen(dt: number): void {
    const life = this.crowd > 1 ? 4 : 9;
    this.dead = this.dead.filter((d) => {
      d.t += dt;
      if (d.t > life || !this.inView(d.x, d.z)) return d.t <= life;
      const k = Math.min(1, d.t / 0.55), y = this.height(d.x, d.z) + 0.06 - Math.max(0, d.t - life + 1.5) * 0.35;
      this.eul.set(d.side * k * k * 1.5, -d.dir, 0, "YXZ");
      this.models[d.m].addMatrix(this.mat4.compose(this.v3.set(d.x, y, d.z), this.qt.setFromEuler(this.eul), this.s3.setScalar(d.s)), this.teams[d.team], d.f, d.f);
      return true;
    });
    this.falling = this.falling.filter((b) => {
      b.t += dt;
      const k = b.t / 1.5, y = this.height(b.x, b.z);
      if (k >= 1) return false;
      this.eul.set(k * k * 0.16, b.ry, k * k * 0.12, "YXZ");
      this.models[b.m].addMatrix(this.mat4.compose(this.v3.set(b.x + Math.sin(b.t * 40) * 0.03, y - k * k * b.h * 1.05, b.z), this.qt.setFromEuler(this.eul), this.s3.setScalar(1)), this.teams[b.team], 1, 1);
      for (let q = 0; q < 2; q++) this.puff(b.x + (Math.random() - 0.5) * b.size, y + 0.2, b.z + (Math.random() - 0.5) * b.size, { vx: (Math.random() - 0.5) * 1.6, vz: (Math.random() - 0.5) * 1.6, vy: 0.5, max: 1.6, size: 0.5, grow: 0.9, r: 0.62, g: 0.6, b: 0.6, a: 0.45 });
      return true;
    });
    this.blazes = this.blazes.filter((b) => {
      const left = b.until - this.time;
      if (left <= 0) return false;
      const n = Math.round(4 + b.r * 4), k = Math.min(1, left * 0.8);
      for (let q = 0; q < n; q++) { const a = q * 2.4 + b.x, d = b.r * Math.sqrt((q + 0.5) / n), x = b.x + Math.cos(a) * d, z = b.z + Math.sin(a) * d; this.flame(x, this.height(x, z), z, (0.45 + 0.3 * ((q * 0.37) % 1)) * k, q + b.x, q % 4 === 0); }
      if (Math.random() < 0.25) this.ember(b.x, this.height(b.x, b.z) + 0.3, b.z);
      return true;
    });
  }
  private eul = new THREE.Euler(); private s3 = new THREE.Vector3();
  /** Mauerteil: Stück zwischen zwei Kacheln, Pfosten oder Tor */
  rampart(model: string, x: number, z: number, ry: number, len: number, team: number, prog: number, f = 0): void {
    const m = this.name(f, model), h = this.a.models[m].hi[1], y = this.height(x, z);
    this.models[m].add(x, y - 0.08, z, ry, 1, this.teams[team], prog, h, 0, 0, 1, len);
    // Auf Festungsmauern brennen Feuer
    if (prog >= 1 && model === "w3_post") this.flame(x, y + h - 0.12, z, 0.4, x + z);
  }
  private big: { x: number; y: number; z: number; s: number }[] = [];
  present(x: number, z: number, id: number): void {
    const y = this.height(x, z);
    this.gift.add(x, y + Math.abs(Math.sin(this.time * 2.5 + id)) * 0.22, z, this.time + id, 1, this.white);
    this.flat(this.beams, this.beamN++, x, y, z, 1, 1, "#ffb52e");
  }
  ring(x: number, z: number, r: number, color: string): void { this.flat(this.rings, this.ringN++, x, this.height(x, z) + 0.07, z, r, r, color); }
  tile(x: number, z: number, color: string): void { this.flat(this.pads, this.padN++, x, this.height(x, z) + 0.12, z, 1, 1, color); }
  private flat(im: THREE.InstancedMesh, i: number, x: number, y: number, z: number, sx: number, sz: number, color: string): void {
    if (i >= im.instanceMatrix.count) return;
    this.mat4.makeScale(sx, 1, sz).setPosition(x, y, z);
    im.setMatrixAt(i, this.mat4);
    im.setColorAt(i, new THREE.Color(color));
  }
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
  shoot(x0: number, z0: number, x1: number, z1: number, kind: number, dur: number, fromY = 0.7): void {
    if (this.shots.length > 260) return;
    this.shots.push({ x0, y0: this.height(x0, z0) + fromY, z0, x1, y1: this.height(x1, z1) + 0.5, z1, t: 0, dur, kind });
  }
  fly(a: number): void { this.flight = { t: 0, a }; }

  private effects(dt: number): void {
    const M = this.models; M.arrow.begin(); M.stone.begin(); this.sleigh.begin();
    this.shots = this.shots.filter((s) => {
      s.t += dt;
      const p = s.t / s.dur;
      if (p >= 1) {
        if (s.kind & 1) { this.burst(s.x1, s.z1, 14, [0.86, 0.88, 0.92], 1.9); this.burst(s.x1, s.z1, 14, [0.32, 0.26, 0.2], 1.6); this.shake = Math.max(this.shake, 0.12); }
        if (s.kind & 2) for (let q = 0; q < (s.kind & 1 ? 14 : 3); q++) this.ember(s.x1 + (Math.random() - 0.5) * 0.5, s.y1 - 0.1, s.z1 + (Math.random() - 0.5) * 0.5);
        return false;
      }
      const d = Math.hypot(s.x1 - s.x0, s.z1 - s.z0), arc = s.kind & 1 ? d * 0.45 : d * 0.12;
      const x = s.x0 + (s.x1 - s.x0) * p, z = s.z0 + (s.z1 - s.z0) * p, y = s.y0 + (s.y1 - s.y0) * p + Math.sin(p * Math.PI) * arc;
      if (s.kind & 2) {
        this.flame(x, y - 0.12, z, s.kind & 1 ? 0.95 : 0.34, s.x0 + s.t, s.kind > 2 || this.shots.length < 40);
        if (Math.random() < 0.7) this.puff(x, y, z, { grow: -0.15, max: 0.4, size: s.kind & 1 ? 0.42 : 0.13, r: 1, g: 0.42, b: 0.1, a: 0.7, lit: true });
      }
      if (s.kind & 1) { M.stone.add(x, y, z, p * 5, 1.1, this.white); if (Math.random() < 0.6) this.puff(x, y, z, { max: 0.6, size: 0.16, r: 0.6, g: 0.6, b: 0.62, a: 0.5 }); }
      else {
        this.v3.set(s.x1 - s.x0, Math.cos(p * Math.PI) * arc * Math.PI + s.y1 - s.y0, s.z1 - s.z0).normalize();
        this.qt.setFromUnitVectors(this.upv, this.v3);
        M.arrow.addMatrix(this.mat4.compose(this.v3.set(x, y, z), this.qt, this.one), this.white);
      }
      return true;
    });
    if (this.flight) {
      const f = this.flight, c = this.size / 2, L = this.size * 0.85;
      f.t += dt / 9;
      const s = (f.t - 0.5) * 2 * L, x = c + Math.cos(f.a) * s, z = c + Math.sin(f.a) * s, y = 6.5 + Math.sin(f.t * 9) * 0.5 + (f.t - 0.5) ** 2 * 12;
      this.sleigh.add(x, y, z, -f.a, 1.35, this.white, 0, 0, -1, 0, 1.35, Math.cos(f.t * 9) * 0.08);
      for (let k = 0; k < 2; k++) this.puff(x - Math.cos(f.a) * 2.4 + Math.random() - 0.5, y + 0.4, z - Math.sin(f.a) * 2.4 + Math.random() - 0.5, { vy: -0.5, max: 1.4, size: 0.13, r: 1, g: 0.85, b: 0.4, a: 1, lit: true });
      if (f.t >= 1) this.flight = null;
    }
    M.arrow.end(); M.stone.end(); this.sleigh.end();

    const pos = this.pGeo.getAttribute("position") as THREE.BufferAttribute, col = this.pGeo.getAttribute("aCol") as THREE.BufferAttribute, sz = this.pGeo.getAttribute("aSize") as THREE.BufferAttribute;
    let n = 0;
    this.puffs = this.puffs.filter((p) => (p.life += dt) < p.max);
    for (const p of this.puffs) {
      p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
      if (!p.grow) p.vy -= 3.2 * dt;
      p.size += p.grow * dt;
      const k = p.life / p.max;
      pos.setXYZ(n, p.x, p.y, p.z); col.setXYZW(n, p.r, p.g, p.b, p.a * (1 - k * k) * (p.lit ? -1 : 1)); sz.setX(n++, p.size);
    }
    this.pGeo.setDrawRange(0, n);
    pos.needsUpdate = col.needsUpdate = sz.needsUpdate = true;
  }

  /** Tageszeit: Sonne, Himmelslicht und Ferne laufen mit der Uhr der Partie mit */
  private daylight(): void {
    const p = (this.clock / DAY) % 1, i = SKY.findIndex((q) => q.t > p), a = SKY[i - 1], b = SKY[i], k = (p - a.t) / (b.t - a.t);
    this.sun.color.lerpColors(a.sun, b.sun, k); this.sun.intensity = a.si + (b.si - a.si) * k;
    this.hemi.color.lerpColors(a.sky, b.sky, k); this.hemi.groundColor.lerpColors(a.low, b.low, k); this.hemi.intensity = a.hi + (b.hi - a.hi) * k;
    this.u.uHaze.value.lerpColors(a.haze, b.haze, k); this.u.uNight.value = a.night + (b.night - a.night) * k;
    if (this.dim < 1) { this.sun.intensity *= this.dim; this.hemi.intensity *= this.dim; }
  }

  // ---------- Kamera ----------
  clampTarget(): void {
    const m = 3;
    this.target.x = Math.max(m, Math.min(this.size - m, this.target.x));
    this.target.z = Math.max(m, Math.min(this.size - m, this.target.z));
    this.dist = Math.max(11, Math.min(46, this.dist));
  }
  /** Zwischen Blick von oben und Ich-Perspektive wechseln */
  look(eye: Scene["eye"]): void {
    const was = !!this.eye;
    this.eye = eye;
    if (was === !!eye) return;
    this.sky.visible = !!eye;
    this.camera.near = eye ? 0.06 : 1;
    this.u.uClear.value = eye ? 0.24 : 0;
    this.camera.up.set(0, 1, 0);
    this.resize();
  }
  placeCamera(): void {
    if (this.eye) { this.target.set(this.eye.x, 0, this.eye.z); this.dist = 24; }
    this.clampTarget();
    const t = this.target, pitch = 0.86 + Math.min(0.12, (this.dist - 11) * 0.004), d = this.dist;
    const y = this.height(t.x, t.z) * 0.3;
    const sx = (Math.random() - 0.5) * this.shake, sy = (Math.random() - 0.5) * this.shake;
    if (this.eye) {
      const e = this.eye;
      this.camera.position.set(e.x + sx * 0.3, this.height(e.x, e.z) + e.h + sy * 0.3, e.z);
      this.camera.rotation.set(e.pitch, -e.yaw - Math.PI / 2, e.roll, "YXZ");
      this.sky.position.copy(this.camera.position);
    } else this.camera.position.set(t.x + Math.sin(this.yaw) * Math.cos(pitch) * d + sx, y + Math.sin(pitch) * d + sy, t.z + Math.cos(this.yaw) * Math.cos(pitch) * d);
    if (!this.eye) this.camera.lookAt(t.x + sx, y + sy, t.z);
    this.camera.updateMatrixWorld();
    const r = Math.min(34, d * 0.72 + 3), sun = this.sun, sc = sun.shadow.camera;
    // Schattenkamera auf ein Raster rasten lassen, sonst flimmern die Kanten
    const g = (r * 2) / 2048 * 8, gx = Math.round(t.x / g) * g, gz = Math.round(t.z / g) * g;
    sun.target.position.set(gx, 0, gz);
    sun.position.set(gx - 17, 25, gz + 27);
    sc.left = -r; sc.right = r; sc.top = r; sc.bottom = -r; sc.near = 4; sc.far = 80;
    sc.updateProjectionMatrix();
  }
  private ray = new THREE.Raycaster();
  /** Bildschirmpunkt (CSS-Pixel) → Kartenposition */
  ground(px: number, py: number): { x: number; y: number } {
    const w = this.canvas.clientWidth, h = this.canvas.clientHeight;
    this.ray.setFromCamera(new THREE.Vector2((px / w) * 2 - 1, 1 - (py / h) * 2), this.camera);
    const o = this.ray.ray.origin, d = this.ray.ray.direction;
    let y = 0.5, x = 0, z = 0;
    for (let i = 0; i < 4; i++) { const t = (y - o.y) / d.y; x = o.x + d.x * t; z = o.z + d.z * t; y = this.height(x, z); }
    return { x, y: z };
  }
  /** Punkt, an dem der Blick durch den Bildschirmpunkt die Höhe y über dem Boden kreuzt */
  above(px: number, py: number, up: number): { x: number; y: number } {
    const g = this.ground(px, py), d = this.ray.ray.direction, k = up / -d.y;
    return { x: g.x - d.x * k, y: g.y - d.z * k };
  }
  private v3 = new THREE.Vector3(); private qt = new THREE.Quaternion(); private upv = new THREE.Vector3(0, 1, 0); private one = new THREE.Vector3(1.25, 1.25, 1.25);
  screen(x: number, y: number, z: number): { x: number; y: number } {
    this.v3.set(x, this.height(x, z) + y, z).project(this.camera);
    return { x: ((this.v3.x + 1) / 2) * this.canvas.clientWidth, y: ((1 - this.v3.y) / 2) * this.canvas.clientHeight };
  }
  /** Kamera so verschieben, dass der Finger an derselben Stelle der Karte bleibt */
  pan(fromX: number, fromY: number, toX: number, toY: number): void {
    const a = this.ground(fromX, fromY), b = this.ground(toX, toY);
    this.target.x += a.x - b.x; this.target.z += a.y - b.y;
    this.placeCamera();
  }

  resize(): void {
    const w = this.canvas.clientWidth, h = this.canvas.clientHeight;
    if (!w || !h) return;
    const ratio = Math.min(devicePixelRatio || 1, [1, 1.4, 2][this.quality]);
    this.renderer.setPixelRatio(ratio);
    this.renderer.setSize(w, h, false);
    this.u.uRes.value.set(this.canvas.width, this.canvas.height);
    this.camera.aspect = w / h;
    // Hochformat: weiter öffnen, damit genug Karte sichtbar bleibt
    this.camera.fov = this.eye ? 64 : w < h ? 44 : 32;
    this.camera.updateProjectionMatrix();
    const s = (h * ratio) / (2 * Math.tan((this.camera.fov * Math.PI) / 360));
    for (const o of [this.snow, this.scene.getObjectByName("puffs") as THREE.Points]) (o.material as THREE.ShaderMaterial).uniforms.uScale.value = s;
    this.nodesDirty = true;
  }
  setQuality(q: number): void {
    this.quality = q;
    const on = q > 0;
    if (this.sun.castShadow !== on) this.sun.castShadow = on;
    const s = q > 1 ? 2048 : 1024;
    if (this.sun.shadow.mapSize.x !== s) { this.sun.shadow.mapSize.set(s, s); this.sun.shadow.map?.dispose(); this.sun.shadow.map = null; }
    this.resize();
  }

  render(dt: number): void {
    this.time += dt;
    this.u.uTime.value = this.time;
    this.daylight();
    this.u.uAir.value.set(this.time * 0.012, this.time * 0.007, this.u.uNight.value, 0);
    this.fallen(dt);
    this.shake = Math.max(0, this.shake - dt * 0.5);
    if (this.big.length) this.nodesDirty = true;
    this.fillNodes();
    if (this.big.length) { const t = this.models.tree2; for (const b of this.big) t.add(b.x, b.y, b.z, 0.4, b.s, this.white, 1, 1, 0, 0); t.end(); }
    for (const k in this.models) if (!/^(tree|bush|mine|rock|arrow|stone)/.test(k)) this.models[k].end();
    this.banner.end(); this.ornaments.end(); this.brazier.end();
    this.scaf.end(); this.gift.end();
    for (const [im, n] of [[this.rings, this.ringN], [this.pads, this.padN], [this.beams, this.beamN]] as [THREE.InstancedMesh, number][]) {
      im.count = Math.min(n, im.instanceMatrix.count); im.visible = n > 0;
      if (n) { im.instanceMatrix.needsUpdate = true; im.instanceColor!.needsUpdate = true; }
    }
    const g = this.bars.geometry;
    g.instanceCount = this.barN;
    this.bars.visible = this.barN > 0;
    g.getAttribute("iPos").needsUpdate = true; g.getAttribute("iBar").needsUpdate = true;
    this.sortCrowd();
    this.effects(dt);
    this.rave?.end(dt);
    this.fire.end();
    this.paintLights();
    this.placeCamera();
    this.renderer.render(this.scene, this.camera);
  }

  /** Kleine Bilder der Modelle für Knöpfe und Menüs. Jeder Auftrag zeichnet eines, so lassen sie sich über mehrere Bilder verteilen */
  portraits(team: number, age: number, f: number, lvl: { walls: number; towers: number; castles: number }, out: Record<string, string>): (() => void)[] {
    const S = 144, jobs: (() => void)[] = [];
    const sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(24, 1, 0.1, 60);
    sc.add(new THREE.HemisphereLight("#dbe8ff", "#9c8f9f", 2));
    const l = new THREE.DirectionalLight("#ffe2ba", 3); l.position.set(1, 4, 5); sc.add(l);
    const paper = document.createElement("canvas"), pen = paper.getContext("2d")!;
    paper.width = paper.height = S;
    const snap = (key: string, meshes: THREE.Object3D[], h: number, w: number) => {
      sc.add(...meshes);
      const r = Math.max(h, w * 1.05) * 0.5;
      cam.position.set(0, h * 0.5 + r * 1.7, r * 4.7); cam.lookAt(0, h * 0.47, 0);
      // In die Ecke der Spielfläche zeichnen und gleich abholen. Das nächste Bild übermalt sie wieder
      const R = this.renderer, k = R.getPixelRatio(), old = this.u.uFogOn.value, night = this.u.uNight.value, haze = this.u.uHaze.value.clone(), side = Math.min(S, this.canvas.width, this.canvas.height);
      this.u.uFogOn.value = 0; this.u.uNight.value = 0; this.u.uAir.value.set(0, 0, 0, 0); this.u.uHaze.value.setRGB(0.36, 0.43, 0.55); this.u.uRes.value.set(side, side);
      R.setViewport(0, 0, side / k, side / k); R.setScissor(0, 0, side / k, side / k); R.setScissorTest(true); R.setClearColor(0, 0);
      R.render(sc, cam);
      pen.clearRect(0, 0, S, S); pen.drawImage(this.canvas, 0, this.canvas.height - side, side, side, 0, 0, S, S);
      out[key] = paper.toDataURL("image/png");
      R.setScissorTest(false); R.setViewport(0, 0, this.canvas.width / k, this.canvas.height / k);
      this.u.uFogOn.value = old; this.u.uNight.value = night; this.u.uHaze.value.copy(haze); this.u.uRes.value.set(this.canvas.width, this.canvas.height);
      sc.remove(...meshes);
    };
    const model = (key: string, want: string, h: number, w: number, ry: number, clip?: string, at = 0) => { jobs.push(() => {
      const name = this.name(f, want);
      const b = new ModelBatch(this.a, name, 1, this.u, { skin: !!clip, snow: 0.15, relief: 0, shine: 0.2, leaf: name.startsWith("tree") || name === "bush", ore: name === "mine1", build: !clip && (key === "age" || key === "walls" || key === "towers" || key === "castles" || !!BUILDINGS[key as BuildingType]) && key !== "wonder" });
      const c = clip ? this.a.models[name].clips![clip][0] + at : 1;
      b.begin(); b.add(0, 0, 0, ry, 1, this.teams[team], c, clip ? c : 9); b.end();
      snap(key, b.meshes, h, w);
      for (const m of b.meshes) { m.geometry.dispose(); m.dispose(); }
    }); };
    const tall = (n: string) => this.a.models[this.name(f, n)].hi[1], sol = (t: UnitType) => soldierModel(t, age);
    model("villager", "villager", 1.25, 0.8, -0.9, "walk", 3);
    model("spear", sol("spear"), 1.4, 0.9, -0.9, "idle"); model("archer", sol("archer"), 1.25, 1, -0.9, "attack", 6);
    model("knight", sol("knight"), 1.9, 1.7, -0.7, "idle"); model("scout", sol("scout"), 1.75, 1.6, -0.7, "idle"); model("catapult", "catapult", 1.3, 2.1, -0.7, "idle");
    model("sword", sol("sword"), 1.4, 1, -0.9, "attack", 4); model("skirm", sol("skirm"), 1.4, 1.1, -0.9, "attack", 5); model("crossbow", "crossbow", 1.35, 1.1, -0.9, "attack", 4); model("healer", "healer", 1.35, 0.9, -0.9, "attack", 5);
    model("horsearcher", "horsearcher", 1.9, 1.7, -0.7, "idle"); model("elephant", "elephant", 2.7, 2.4, -0.7, "idle"); model("ram", "ram", 1.7, 2.2, -0.7, "idle"); model("trader", "trader", 1.3, 1.5, -0.7, "idle");
    heroesOf(f).forEach((h, k) => { const n = this.heroModel(f, k), horse = h.t === "heroHorse", beast = h.t === "heroBeast"; model(`hero${k + 1}`, n, beast ? 2.8 : horse ? 2 : 1.5, beast ? 2.4 : horse ? 1.7 : 0.9, horse || beast ? -0.7 : -0.9, "idle"); });
    for (const t of Object.keys(BUILDINGS) as BuildingType[]) {
      if (t === "wonder") continue;
      const n = buildingModel(t, t === "tc" ? age : Math.max(age, BUILDINGS[t].age), 1, t === "tower" ? lvl.towers : t === "castle" ? lvl.castles : lvl.walls);
      model(t, n, Math.max(0.4, tall(n)), BUILDINGS[t].size * 1.08, t === "farm" ? 0.4 : t === "wall" || t === "gate" ? 0.35 : 0);
    }
    for (const [k, n, w] of [["walls", `w${Math.min(3, lvl.walls + 2)}_gate`, 2.8], ["towers", `tower${Math.min(3, lvl.towers + 2)}`, 1.6], ["castles", `castle${Math.min(3, lvl.castles + 2)}`, 4.4]] as [string, string, number][]) model(k, n, tall(n), w, k === "castles" ? 0 : 0.35);
    const next = buildingModel("tc", Math.min(5, age + 1), 1);
    model("age", next, tall(next), 4.4, 0);
    model("wonder", "tree2", 3.2, 1.6, 0);
    // Flammen für Feuerpfeile, Pfeilhagel und Brandgeschosse
    for (const [k, n] of [["fire", 1], ["volley", 0], ["blaze", 2]] as [string, number][]) jobs.push(() => {
      const m = new ModelBatch(this.a, n === 2 ? "stone" : "arrow", 3, this.u, { skin: false, snow: 0, relief: 0, shine: 0.1 }), fl = new Fire(this.u);
      m.begin(); fl.begin();
      if (n === 2) { m.add(0, 0.2, 0, 0.4, 1.7, this.white); fl.add(0, 0.05, 0.3, 1.1, 1, 0); fl.add(-0.2, 0.1, 0.35, 0.8, 4, 0); }
      else for (let q = -1; q <= 1; q++) if (n === 0 || !q) { this.eul.set(0, 0, 0.7 + q * 0.3); m.addMatrix(this.mat4.compose(this.v3.set(q * 0.22, 0.45, 0), this.qt.setFromEuler(this.eul), this.s3.setScalar(n ? 2 : 1.6)), this.white); if (n) fl.add(-0.22, 0.6, 0.2, 0.7, 2, 0); }
      m.end(); fl.end();
      snap(k, [...m.meshes, fl.mesh], 0.95, 0.95);
      for (const q of m.meshes) { q.geometry.dispose(); q.dispose(); }
    });
    for (const [k, g] of [["food", foodModel()], ["wood", woodModel()], ["gold", goldModel()]] as [string, Model][]) jobs.push(() => {
      const b = new Batch(g.build(), 1, this.uMat, null);
      b.begin(); b.add(0, 0, 0, 0.5, 1, this.white); b.end();
      snap(k, [b.mesh], 0.62, 0.8);
    });
    return jobs;
  }
}
