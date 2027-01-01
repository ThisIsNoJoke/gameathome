// client/lite.ts — sparsame Darstellung für Smart-TVs. Gleiche Welt, aber viel weniger Arbeit pro Bildpunkt:
// Licht entsteht an den Eckpunkten, Feuerschein, Trampelpfade und Baumschatten stehen fertig in der Kartentextur.
import * as THREE from "three";
import type { Assets } from "./assets";

/** Kartentextur, ein Bildpunkt pro Feld: R Nebel, G Feuerschein, B Trampelpfad, A Baumschatten */
export type LiteUniforms = { uFog: { value: THREE.Texture | null }; uSize: { value: number }; uFogOn: { value: number }; uTime: { value: number }; uHaze: { value: THREE.Vector4 }; uSunC: { value: THREE.Color }; uSkyC: { value: THREE.Color }; uGndC: { value: THREE.Color }; uFire: { value: number }; uGlow: { value: THREE.Vector3 }; /** Große Schatten: x, z, Radius, Stärke */ uBig: { value: THREE.Vector4[] } };
export const FIRE_MAX = 12;

const LIGHT = /* glsl */ `
uniform mediump sampler2D uFog; uniform highp float uSize, uFogOn, uTime; uniform mediump float uFire; uniform mediump vec4 uHaze; uniform vec3 uSunC, uSkyC, uGndC, uGlow;
varying mediump vec3 vMul; varying mediump vec3 vAdd;
const vec3 SUN = vec3(-.4196, .6171, .6665);
vec3 daylight(vec3 p, vec3 n, float shade) {
  vec2 c = p.xz * .045 + vec2(uTime * .012, uTime * .007);
  float cs = sin(c.x * 2.1 + sin(c.y * 1.7)) * sin(c.y * 2.3 + sin(c.x * 1.3));
  float g = distance(p.xz, uGlow.xy) / 20.;
  return (mix(uGndC, uSkyC, n.y * .5 + .5) + uSunC * max(dot(n, SUN), 0.) * (1. - shade) + vec3(1., .57, .26) * uGlow.z * pow(max(0., 1. - g * g), 3.) * .045) * mix(vec3(.62, .68, .8), vec3(1.06, 1.04, 1.), smoothstep(-.7, .35, cs));
}
vec3 firelight(float g) { return vec3(1., .33, .06) * (g * g * uFire); }
/** Nebel des Krieges und Dunst als Faktor und Aufschlag, damit im Bildpunkt nur noch eine Rechnung bleibt */
void mist(vec3 p, float f) {
  float hz = min(1., smoothstep(26., 95., distance(p, cameraPosition)) * .6 + uHaze.a);
  vAdd = uHaze.rgb * hz; vMul *= 1. - hz;
  if (uFogOn > .5) {
    float seen = smoothstep(.04, .42, f), k = seen * mix(.5, 1., smoothstep(.5, .95, f));
    vMul *= k; vAdd = vAdd * k + uHaze.rgb * .1 * (1. - seen);
  }
}`;
const TONE = /* glsl */ `
mediump vec3 tone(mediump vec3 x) { return sqrt(clamp((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), 0., 1.)); }`;

export function liteModel(a: Assets, name: string, arr: "big" | "small", u: LiteUniforms, o: { skin: boolean; snow: number; leaf?: boolean; build?: boolean; ore?: boolean }): THREE.Material {
  const m = a.models[name];
  return new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    uniforms: { ...u, uLo: { value: new THREE.Vector3(...m.lo) }, uExt: { value: new THREE.Vector3(m.hi[0] - m.lo[0], m.hi[1] - m.lo[1], m.hi[2] - m.lo[2]) }, uBones: { value: a.bones[name] ?? null }, uArr: { value: a.tex[arr] } },
    vertexShader: /* glsl */ `${LIGHT}
      attribute vec2 aUv; attribute vec4 aInf; attribute vec3 iTeam; attribute vec4 iAnim;
      uniform vec3 uLo, uExt; uniform highp sampler2D uBones;
      varying highp vec3 vUvw; varying mediump vec4 vTeam; varying mediump float vSnow; ${o.build ? "varying mediump float vBuild;" : ""}
      ${o.skin ? `vec3 bone(float b, float f, vec4 p) {
        int x = int(b + .5) * 3, y = int(f + .5);
        return vec3(dot(texelFetch(uBones, ivec2(x, y), 0), p), dot(texelFetch(uBones, ivec2(x + 1, y), 0), p), dot(texelFetch(uBones, ivec2(x + 2, y), 0), p));
      }
      vec3 pose(vec4 p) { float w = floor(aInf.w / 4.) / 63.; return mix(mix(bone(aInf.y, iAnim.x, p), bone(aInf.x, iAnim.x, p), w), mix(bone(aInf.y, iAnim.y, p), bone(aInf.x, iAnim.y, p), w), iAnim.z); }` : ""}
      void main() {
        vec3 q = uLo + position.xyz * uExt, n = normal.xyz;
        ${o.skin ? "q = pose(vec4(q, 1.)); n = pose(vec4(n, 0.));" : ""}
        ${o.leaf ? "q.xz += sin(iAnim.w * 1.3 + instanceMatrix[3].x * 2. + q.y) * .012 * q.y;" : ""}
        ${o.build ? "vBuild = iAnim.x < 1. ? iAnim.x * iAnim.y - q.y + .12 : 1.;" : ""}
        vec3 p = (instanceMatrix * vec4(q, 1.)).xyz;
        n = normalize(mat3(instanceMatrix) * n + vec3(0., 1e-5, 0.));
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
        // Blattflächen: von beiden Seiten gleich hell
        if (dot(n, cameraPosition - p) < 0.) n = -n;
        vSnow = smoothstep(.3, .75, n.y) * ${o.snow.toFixed(2)};
        ${o.leaf ? "n = normalize(mix(n, vec3(0., 1., 0.), .62));" : ""}
        vec4 t = textureLod(uFog, instanceMatrix[3].xz / uSize, 0.);
        vMul = daylight(p, n, 0.) + firelight(t.g) * 1.3;
        ${o.leaf ? "vMul *= .3 + .44 * smoothstep(.3, 3.4, p.y);" : ""}
        mist(p, t.r);
        vUvw = vec3(aUv, floor(aInf.z + .5)); vTeam = vec4(iTeam, mod(aInf.w, 4.));
      }`,
    fragmentShader: /* glsl */ `precision highp sampler2DArray;
      uniform mediump sampler2DArray uArr; varying highp vec3 vUvw; varying mediump vec4 vTeam; varying mediump float vSnow; varying mediump vec3 vMul; varying mediump vec3 vAdd; ${o.build ? "varying mediump float vBuild;" : ""}
      ${TONE}
      void main() {
        mediump vec4 t = texture(uArr, vUvw);
        ${o.build ? "if (vBuild < 0.) discard;" : ""}
        if (vTeam.a > 1.5 && vTeam.a < 2.5 && t.a < ${o.leaf ? ".34" : ".45"}) discard;
        mediump vec3 c = t.rgb;
        ${o.leaf ? "c *= .45 + c;" : "if (vTeam.a > .5 && vTeam.a < 1.5) c *= mix(vTeam.rgb * 1.25, vec3(1.), t.a); else if (vTeam.a > 2.5) c *= mix(vec3(.30, .16, .07), vec3(1.), t.a);"}
        c = mix(c, vec3(.80, .85, .93) * (.62 + t.g * .7), vSnow);
        gl_FragColor = vec4(tone(c * vMul + vAdd), 1.);
      }`,
  });
}

/** Tiere, Feuerstellen, Kisten: bunte Flächen ohne Textur */
export function liteParts(u: LiteUniforms, hide: THREE.Texture, parts: string, pos: string, normal: string): THREE.Material {
  return new THREE.ShaderMaterial({
    vertexColors: true, uniforms: { ...u, uHide: { value: hide } },
    vertexShader: /* glsl */ `${LIGHT}\n${parts}
      void main() {
        vec3 transformed = position, objectNormal = normal;
        ${normal}
        ${pos}
        vec3 p = (instanceMatrix * vec4(transformed, 1.)).xyz, n = normalize(mat3(instanceMatrix) * objectNormal);
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
        vec4 t = textureLod(uFog, instanceMatrix[3].xz / uSize, 0.);
        vec3 c = mix(color.rgb * iTeam, vec3(1.), max(iAnim.w, 0.));
        vMul = c * (daylight(p, n, 0.) + firelight(t.g) * 1.3 + aMat.y);
        mist(p, t.r);
      }`,
    fragmentShader: `varying mediump vec3 vMul; varying mediump vec3 vAdd; varying highp vec3 vHide; uniform mediump sampler2D uHide; ${TONE}\nvoid main() { mediump vec4 h = texture2D(uHide, vHide.xy); mediump float k = vHide.z >= 0. ? mix(1., .45 + h.r * 1.1, min(1., vHide.z)) : .5 + h.g * .85; gl_FragColor = vec4(tone(vMul * k + vAdd), 1.); }`,
  });
}

/** Weicher Fleck unter Figuren und Häusern anstelle eines echten Schattens */
export function liteBlob(): THREE.Material {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -60,
    vertexShader: "varying mediump vec2 vP; void main() { vP = position.xz; gl_Position = projectionMatrix * viewMatrix * instanceMatrix * vec4(position, 1.); }",
    fragmentShader: "varying mediump vec2 vP; void main() { gl_FragColor = vec4(.02, .035, .07, .55 * smoothstep(1., .25, length(vP))); }",
  });
}

/** Mittlere Farbe jeder Bodenart, linear */
export function groundTones(a: Assets): THREE.Color[] {
  const { data, width, height, depth } = a.tex.ground.image as { data: Uint8Array; width: number; height: number; depth: number }, n = width * height;
  return Array.from({ length: depth }, (_, l) => {
    let r = 0, g = 0, b = 0, k = 0;
    for (let i = 0; i < n; i += 37, k++) { const o = (l * n + i) * 4; r += data[o]; g += data[o + 1]; b += data[o + 2]; }
    return new THREE.Color().setRGB(r / k / 255, g / k / 255, b / k / 255, THREE.SRGBColorSpace);
  });
}

/** Boden: nur noch drei Texturzugriffe statt bis zu neun. aOther ist die Mischfarbe aller Bodenarten außer Schnee, w ihr Anteil. */
export function liteGround(a: Assets, u: LiteUniforms, tones: THREE.Color[]): THREE.Material {
  const lum = (c: THREE.Color) => (c.r + c.g + c.b) / 3;
  return new THREE.ShaderMaterial({
    uniforms: { ...u, uGround: { value: a.tex.ground }, uSlush: { value: tones[6] ?? tones[0] }, uLum: { value: new THREE.Vector2(lum(tones[0]), lum(tones[4])) } },
    vertexShader: /* glsl */ `${LIGHT}
      attribute vec4 aOther; uniform vec4 uBig[4]; varying mediump vec4 vOther; varying highp vec4 vUv4; varying highp vec2 vMap; varying mediump vec3 vSun;
      void main() {
        gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.);
        vMap = position.xz / uSize; vUv4 = vec4(position.xz * .19, mat2(.8, -.6, .6, .8) * position.xz * .19); vOther = aOther;
        vMul = daylight(position, normal, 1.); vSun = daylight(position, normal, 0.) - vMul;
        float big = 1.;
        for (int i = 0; i < 4; i++) big *= 1. - uBig[i].w * smoothstep(1.35, .3, distance(position.xz, uBig[i].xy) / max(uBig[i].z, .01));
        vMul *= big; vSun *= big * big;
        float hz = min(1., smoothstep(26., 95., distance(position, cameraPosition)) * .6 + uHaze.a);
        vAdd = uHaze.rgb * hz; vMul *= 1. - hz; vSun *= 1. - hz;
      }`,
    fragmentShader: /* glsl */ `precision highp sampler2DArray;
      uniform mediump sampler2DArray uGround; uniform mediump sampler2D uFog; uniform mediump vec4 uHaze; uniform mediump vec3 uSlush; uniform mediump vec2 uLum; uniform mediump float uFire; uniform highp float uFogOn;
      varying mediump vec4 vOther; varying highp vec4 vUv4; varying highp vec2 vMap; varying mediump vec3 vMul, vAdd, vSun;
      ${TONE}
      void main() {
        mediump vec4 m = texture2D(uFog, vMap);
        mediump vec3 s = texture(uGround, vec3(vUv4.xy, 0.)).rgb;
        mediump float d = texture(uGround, vec3(vUv4.zw, 4.)).g / uLum.y, worn = m.b;
        mediump float k = smoothstep(.3, .7, max(vOther.a, worn * 1.2) + (min(d, 1.25) - 1.) * .3);
        mediump vec3 c = mix(s, mix(vOther.rgb, uSlush, smoothstep(.1, .5, worn)) * (.5 + .5 * d), k);
        c = c * (vMul + vSun * (1. - m.a) + vec3(1., .33, .06) * (m.g * m.g * uFire)) + vAdd;
        if (uFogOn > .5) {
          mediump float seen = smoothstep(.04, .42, m.r);
          c = mix(uHaze.rgb * .1, c * mix(vec3(.42, .48, .62), vec3(1.), smoothstep(.5, .95, m.r)), seen);
        }
        gl_FragColor = vec4(tone(c), 1.);
      }`,
  });
}

/** iPads geben sich als Mac aus. Ihr Schirm hat sehr viele Bildpunkte und oft 120 Hz, in voller Pracht ruckelt es */
export const tablet = (): boolean => /iPad/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
/** Fernseher, Sticks und Boxen haben Handy-Grafikchips. Sie starten gleich sparsam, statt erst einmal zu ruckeln. */
export function weakScreen(): boolean {
  if (/SMART-?TV|SmartTV|Tizen|Web0S|webOS|NetCast|HbbTV|VIDAA|BRAVIA|Android ?TV|GoogleTV|Google TV|AFT[A-Z]|CrKey|Roku|Viera|Philips|\bTV\b/i.test(navigator.userAgent) || tablet()) return true;
  try {
    const gl = document.createElement("canvas").getContext("webgl2");
    if (!gl) return true;
    const x = gl.getExtension("WEBGL_debug_renderer_info"), gpu = String(gl.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return /mali|powervr|adreno|videocore|vivante|immortalis|swiftshader|llvmpipe|software/i.test(gpu);
  } catch { return true; }
}
