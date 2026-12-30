// client/style.ts — Woraus die Figuren gemacht sind: wie aus dem flachen Bild ein Körper wird und wie er im Licht aussieht
import { Vector3, type MeshPhongMaterial } from "three";

export type Style = {
  /** Wölbung: "rund" = aufgeblasen, sonst Platte mit so breiter runder Kante (Punkte auf dem Blatt) */
  shape: "rund" | number;
  /** Dicke im Verhältnis zur vorgesehenen */ thick: number;
  /** Höchste Dicke einer Seite, 0 = egal */ most: number;
  /** Kante von Maschinen: so breit gerundet */ bevel: number;
  /** Bilder je Sekunde der Bewegung, 0 = flüssig. Knetfilme laufen mit 12. */ fps: number;
  /** Weißer Rand wie bei einem Ausschneidebild */ border: number;
  /** Farbe der Seitenflächen statt der Bemalung */ edge?: string;
  /** Oberfläche, siehe finish() */ skin: "ballon" | "spielzeug" | "knete" | "holz" | "papier";
};
export const STYLES = {
  ballon: { shape: "rund", thick: 1, most: 0, bevel: 24, fps: 0, border: 0, skin: "ballon" },
  spielzeug: { shape: "rund", thick: 1, most: 0, bevel: 30, fps: 0, border: 0, skin: "spielzeug" },
  knete: { shape: "rund", thick: 0.95, most: 0, bevel: 46, fps: 0, border: 0, skin: "knete" },
  holz: { shape: 20, thick: 0.5, most: 58, bevel: 20, fps: 0, border: 0, edge: "#d9a566", skin: "holz" },
  papier: { shape: 4, thick: 1, most: 7, bevel: 3, fps: 0, border: 15, edge: "#fffdf7", skin: "papier" },
} satisfies Record<string, Style>;
export type StyleName = keyof typeof STYLES;
export let style: Style = STYLES.ballon;
export const setStyle = (name: StyleName): void => { style = STYLES[name]; };

/** Richtung zum Licht. Die Kamera dreht sich nie, darum gilt sie auch im Shader. */
export const sunlight = { value: new Vector3(-0.35, 0.75, 0.55).normalize() };

const NOISE = `
float ffHash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float ffNoise(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(ffHash(i), ffHash(i + vec3(1,0,0)), f.x), mix(ffHash(i + vec3(0,1,0)), ffHash(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(ffHash(i + vec3(0,0,1)), ffHash(i + vec3(1,0,1)), f.x), mix(ffHash(i + vec3(0,1,1)), ffHash(i + vec3(1,1,1)), f.x), f.y), f.z); }
`;
const BUMP: Partial<Record<Style["skin"], string>> = {
  // Dellen vom Drücken, darüber feine Rillen wie von Fingern
  knete: `float ffBump(vec3 p) { vec3 q = p + 14.0 * vec3(ffNoise(p * 0.02), ffNoise(p * 0.02 + 7.0), 0.0); return 5.0 * ffNoise(p * 0.028) + 2.2 * ffNoise(p * 0.075 + 3.0) + 0.35 * sin(length(q.xy - floor(q.xy / 150.0 + 0.5) * 150.0) * 0.62) * smoothstep(0.45, 0.7, ffNoise(p * 0.018 + 11.0)); }`,
  holz: `float ffBump(vec3 p) { return 0.8 * ffNoise(vec3(p.x * 0.012, p.y * 0.22, p.z * 0.05)); }`,
  papier: `float ffBump(vec3 p) { return 0.55 * ffNoise(p * 0.16) + 0.3 * ffNoise(p * 0.42); }`,
};
const COLOR: Partial<Record<Style["skin"], string>> = {
  holz: `{ float g = ffNoise(vec3(vObj.x * 0.006, vObj.y * 0.085, vObj.z * 0.03) + 4.0), r = 0.5 + 0.5 * sin(vObj.y * 0.16 + 9.0 * g + 2.0 * ffNoise(vObj * 0.01)); diffuseColor.rgb *= mix(vec3(1.0), mix(vec3(0.80, 0.68, 0.54), vec3(1.04, 1.0, 0.94), smoothstep(0.1, 0.75, r)), 0.62 * vK); }`,
  knete: `diffuseColor.rgb *= mix(1.0, 0.93 + 0.12 * ffNoise(vObj * 0.03), vK);`,
};
const LIGHT: Record<Style["skin"], string> = {
  // Matter Ballon: weiches Licht von oben, heller Saum am Rand
  ballon: `{ vec3 v = normalize(vViewPosition), r = reflect(-v, normal); float fres = pow(1.0 - max(0.0, dot(normal, v)), 2.5);
    outgoingLight += vK * (vec3(1.0, 0.98, 0.94) * smoothstep(0.35, 1.0, dot(r, normalize(ffSun + vec3(0.0, 0.0, 0.35)))) * 0.17 + vec3(0.75, 0.87, 1.0) * fres * smoothstep(-0.4, 0.6, normal.y) * 0.2); outgoingLight *= 1.0 + vK * 0.05; }`,
  // Lackierter Kunststoff: Lichtkasten oben, heller Horizont, klarer Rand
  spielzeug: `{ vec3 v = normalize(vViewPosition), r = reflect(-v, normal); float fres = pow(1.0 - max(0.0, dot(normal, v)), 3.0);
    float box = smoothstep(0.52, 0.60, r.y) * smoothstep(0.62, 0.50, abs(r.x - 0.35 * ffSun.x)) * smoothstep(-0.2, 0.05, r.z);
    float sky = smoothstep(-0.15, 0.9, r.y);
    outgoingLight += vK * (vec3(1.0) * box * 0.34 + vec3(0.72, 0.86, 1.0) * sky * (0.05 + 0.34 * fres)); outgoingLight *= 1.0 + vK * 0.05; }`,
  knete: `{ vec3 v = normalize(vViewPosition); float wrapped = 0.5 + 0.5 * dot(normal, normalize(ffSun + vec3(0.0, 0.0, 0.35))); outgoingLight = mix(outgoingLight, diffuseColor.rgb * (0.42 + 0.72 * wrapped) + 0.05 * pow(1.0 - max(0.0, dot(normal, v)), 2.0), 0.75 * vK); }`,
  holz: "", papier: "",
};
/** Sonne und Mond: überall hell, in der Mitte am hellsten */
const GLOW = `outgoingLight = mix(outgoingLight, diffuseColor.rgb * (0.86 + 0.3 * pow(max(0.0, dot(normal, normalize(vViewPosition))), 1.5)) + 0.05, 0.92 * vK);`;
/** Oberfläche in den Shader hängen. Nach dem eigenen onBeforeCompile des Materials aufrufen. */
export function finish(mat: MeshPhongMaterial, k: { value: number }, glow = false): void {
  const s = style, before = mat.onBeforeCompile, gloss = { ballon: [0x303030, 48], spielzeug: [0x606060, 90], knete: [0x0a0a0a, 12], holz: [0x161616, 22], papier: [0x000000, 1] }[s.skin];
  mat.specular.setHex(gloss[0]); mat.shininess = gloss[1];
  mat.onBeforeCompile = (sh, r) => {
    before.call(mat, sh, r);
    sh.uniforms.ffK = k; sh.uniforms.ffSun = sunlight;
    sh.vertexShader = "uniform float ffK;\nvarying vec3 vObj;\nvarying float vK;\n" + sh.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nvObj = position; vK = ffK;");
    const bump = BUMP[s.skin];
    sh.fragmentShader = "uniform vec3 ffSun;\nvarying vec3 vObj;\nvarying float vK;\n" + NOISE + (bump ?? "") + "\n" + sh.fragmentShader
      .replace("#include <color_fragment>", "#include <color_fragment>\n" + (COLOR[s.skin] ?? ""))
      .replace("#include <normal_fragment_maps>", "#include <normal_fragment_maps>\n" + (bump ? `{ vec3 dx = dFdx(-vViewPosition), dy = dFdy(-vViewPosition), r1 = cross(dy, normal), r2 = cross(normal, dx); float h = ffBump(vObj), det = dot(dx, r1), hx = dFdx(h), hy = dFdy(h); normal = normalize(abs(det) * normal - vK * sign(det) * (hx * r1 + hy * r2)); }` : ""))
      .replace("#include <opaque_fragment>", (glow ? GLOW : LIGHT[s.skin]) + "\n#include <opaque_fragment>");
  };
  const key = s.skin + glow + before.toString();
  mat.customProgramCacheKey = () => key;
}
