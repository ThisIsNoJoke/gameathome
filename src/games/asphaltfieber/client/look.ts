// src/games/asphaltfieber/client/look.ts — Licht, Himmel, Farbkurve und die Shader-Bausteine, die sich alles teilt
import * as THREE from "three";
import type { Theme } from "../track";

/** Fotografierte Himmel (assets/sky-*.webp): Farbe = vierte Wurzel aus Licht / 16, von 6 Grad unter dem Horizont bis zum Zenit */
export type Look = {
  sky: string; /** Spalte der Sonne im Bild, 0 bis 1 */ sunU: number; /** Richtung der Sonne auf der Karte und Höhe, Grad */ sunAz: number; sunEl: number;
  sun: [number, number, number]; amb: [number, number, number]; ground: [number, number, number]; fog: number; exposure: number; haze: number;
  grass: [number, number, number]; dry: number; trees: number[]; tint: [number, number, number]; sea: boolean; lights: boolean;
};
export const LOOKS: Record<Theme, Look> = {
  morgen: { sky: "morgen", sunU: 0.606, sunAz: 62, sunEl: 21, sun: [5.2, 3.7, 2.1], amb: [0.42, 0.52, 0.74], ground: [0.16, 0.17, 0.1], fog: 0.0036, exposure: 0.92, haze: 0.9, grass: [1.05, 1.12, 0.62], dry: 0.18, trees: [0, 1, 3, 0, 1, 2, 5, 7], tint: [1.05, 1, 0.8], sea: false, lights: true },
  nachmittag: { sky: "nachmittag", sunU: 0.6, sunAz: 118, sunEl: 34, sun: [6, 5.2, 3.9], amb: [0.5, 0.66, 0.86], ground: [0.3, 0.26, 0.18], fog: 0.0009, exposure: 0.74, haze: 0.75, grass: [1.35, 1.18, 0.66], dry: 0.55, trees: [4, 5, 6, 4, 5, 6, 5, 7], tint: [1.1, 1, 0.82], sea: false, lights: false },
  kueste: { sky: "kueste", sunU: 0.056, sunAz: 215, sunEl: 25, sun: [4.6, 3.6, 2.5], amb: [0.62, 0.7, 0.86], ground: [0.24, 0.23, 0.18], fog: 0.0012, exposure: 0.74, haze: 0.7, grass: [1.15, 1.12, 0.72], dry: 0.4, trees: [4, 5, 6, 7, 7, 0, 5, 7], tint: [1, 1, 0.92], sea: true, lights: false },
};

// Farbkurve wie Film (ACES-Näherung von S. Hill), für alle Materialien gleich
(THREE.ShaderChunk as Record<string, string>).tonemapping_pars_fragment = THREE.ShaderChunk.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }", `
vec3 CustomToneMapping( vec3 color ) {
  color *= toneMappingExposure;
  color = mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777) * color;
  color = (color * (color + .0245786) - .000090537) / (color * (.983729 * color + .4329510) + .238081);
  return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602) * color, 0., 1.);
}`);

export const PARS = /* glsl */ `
uniform sampler2D uSky, uShade, uNoise; uniform vec4 uShadeBox; uniform vec3 uSunDir, uSun, uAmb, uGround; uniform float uSkyRot, uFog, uHaze;
vec3 skyTex(vec3 d, float lod){ vec2 q = vec2(fract((atan(d.z, d.x) - uSkyRot) / 6.2831853 + .5), clamp((asin(clamp(d.y, -1., 1.)) * 57.29578 + 6.) / 96., .004, .996)); vec3 c = textureLod(uSky, q, lod).rgb; c *= c; return c * c * 16.; }
float shadeAt(vec2 p){ return texture2D(uShade, (p - uShadeBox.xy) * uShadeBox.zw).r; }
vec3 airColor(vec3 d){ d = normalize(vec3(d.x, .035, d.z)); return skyTex(d, 5.) * uHaze; }
float airAmount(float dist, float y){ return 1. - exp(-uFog * dist * exp(-max(0., y) * .012)); }
`;
export const FINISH = `\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n`;

export const loadImage = (url: string): Promise<HTMLImageElement> => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error(url)); i.src = url; });
const loaded = new Map<string, Promise<HTMLImageElement>>();
export const image = (name: string) => { let p = loaded.get(name); if (!p) loaded.set(name, (p = loadImage(`assets/${name}`))); return p; };
export async function texture(name: string, srgb = false, repeat = true, aniso = 8): Promise<THREE.Texture> {
  // Nicht vormultipliziert laden: Durchsichtige Punkte behalten so ihre Farbe, sonst bekommen Blätter Säume
  const blob = await (await fetch(`assets/${name}`)).blob(), t = new THREE.Texture(await createImageBitmap(blob, { premultiplyAlpha: "none", imageOrientation: "flipY", colorSpaceConversion: "none" }));
  t.flipY = false; if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = aniso; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.needsUpdate = true;
  return t;
}

export type Light = { look: Look; uniforms: Record<string, THREE.IUniform>; sky: THREE.Texture; env: THREE.Texture; dir: THREE.Vector3; dispose(): void };
const white = () => { const t = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); t.needsUpdate = true; return t; };

const SKY_VERT = `varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.); gl_Position = p.xyww; }`;
export async function makeLight(renderer: THREE.WebGLRenderer, theme: Theme): Promise<Light> {
  const look = LOOKS[theme], sky = await texture(`sky-${look.sky}.webp`, false, false, 1), noise = await texture("noise.webp");
  sky.wrapS = THREE.RepeatWrapping;
  const az = look.sunAz * Math.PI / 180, el = look.sunEl * Math.PI / 180, dir = new THREE.Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el));
  const V = (a: number[]) => new THREE.Vector3(...(a as [number, number, number]));
  const uniforms: Light["uniforms"] = {
    uSky: { value: sky }, uNoise: { value: noise }, uShade: { value: white() }, uShadeBox: { value: new THREE.Vector4(0, 0, 1, 1) }, uSunDir: { value: dir }, uSun: { value: V(look.sun) }, uAmb: { value: V(look.amb) }, uGround: { value: V(look.ground) },
    uSkyRot: { value: Math.atan2(dir.z, dir.x) - (look.sunU - 0.5) * Math.PI * 2 }, uFog: { value: look.fog }, uHaze: { value: look.haze },
  };
  // Spiegelungen: derselbe Himmel, darunter Asphalt und eine dunkle Baumreihe
  const box = new THREE.Mesh(new THREE.SphereGeometry(10, 48, 32), new THREE.ShaderMaterial({ side: THREE.BackSide, uniforms, vertexShader: `varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`, fragmentShader: `${PARS} varying vec3 vD;
    void main(){ vec3 d = normalize(vD); float a = atan(d.z, d.x), t = .05 + .11 * texture2D(uNoise, vec2(a * .9, .3)).r + .05 * texture2D(uNoise, vec2(a * 4., .7)).g;
      vec3 c = min(skyTex(d, 1.), vec3(9.)); c = mix(uGround * .5 + uAmb * .05, c, smoothstep(t - .015, t + .02, d.y)); vec3 g = uAmb * .22 + uSun * .035; c = mix(g * (1. + d.y * .4), c, smoothstep(-.02, .015, d.y));
      gl_FragColor = vec4(c, 1.); }` }));
  const scene = new THREE.Scene(), pm = new THREE.PMREMGenerator(renderer); scene.add(box);
  const tm = renderer.toneMapping; renderer.toneMapping = THREE.NoToneMapping;
  const rt = pm.fromScene(scene, 0, 0.1, 100); renderer.toneMapping = tm; pm.dispose(); box.geometry.dispose(); box.material.dispose();
  return { look, uniforms, sky, env: rt.texture, dir, dispose() { sky.dispose(); noise.dispose(); (uniforms.uShade.value as THREE.Texture).dispose(); rt.dispose(); } };
}
export function skyMesh(l: Light): THREE.Mesh {
  const m = new THREE.Mesh(new THREE.SphereGeometry(50, 32, 24), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: l.uniforms, vertexShader: SKY_VERT, fragmentShader: `${PARS} varying vec3 vD;
    void main(){ vec3 d = normalize(vD); vec3 c = skyTex(d, 0.); c = mix(airColor(d), c, smoothstep(-.02, .07, d.y)); float s = max(0., dot(d, uSunDir)); c += uSun * (.05 * pow(s, 8.) + .12 * pow(s, 90.)); gl_FragColor = vec4(c, 1.); ${FINISH} }` }));
  m.frustumCulled = false; m.renderOrder = 5; // nach allem Undurchsichtigen: nur sichtbare Himmelspunkte rechnen
  return m;
}
