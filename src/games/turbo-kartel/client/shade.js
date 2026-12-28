// Schatten der festen Kulisse, einmal beim Laden von oben in ein Bild gezeichnet. Boden und Straße lesen es mit
// einem einzigen Zugriff: lange, weiche Baumschatten auf jeder Grafikstufe, ohne Schattenberechnung im Rennen.
import * as THREE from "three";

const SIZE = 2048;
const EMPTY = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1);
EMPTY.needsUpdate = true;

export const makeShade = () => ({ shadeMap: { value: EMPTY }, shadeBox: { value: new THREE.Vector4() }, shadeFrom: { value: -99 } });

/** shadeAt(Ort, Rauschen, Abstand): 0 = Sonne, 1 = Schatten; das Rauschen franst die Ränder aus wie Laub.
 *  Bis shadeFrom übernimmt auf der höchsten Stufe der echte Schatten. */
export const SHADE = /* glsl */ `
  uniform sampler2D shadeMap; uniform vec4 shadeBox; uniform float shadeFrom;
  float shadeAt(vec2 p, float n, float away){ float s = texture2D(shadeMap, (p - shadeBox.xy) * shadeBox.zw, .7).r; return smoothstep(.22, .78, s + (n - .5) * .9 * step(.02, s)) * smoothstep(shadeFrom, shadeFrom + 12., away); }
  const vec3 SHADOW = vec3(.36, .41, .54);
`;

/** Wirft Kopien (Höhe über ihrem Fußpunkt) oder Bänder mit Attribut aLift entlang der Sonne auf den Boden */
export function bakeShade(renderer, shade, scene, sun, [minX, maxX, minZ, maxZ]) {
  const M = 70, box = shade.shadeBox.value.set(minX - M, minZ - M, 1 / (maxX - minX + 2 * M), 1 / (maxZ - minZ + 2 * M));
  const target = new THREE.WebGLRenderTarget(SIZE, SIZE, { format: THREE.RedFormat, depthBuffer: false, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
  const material = (body) => new THREE.ShaderMaterial({
    side: THREE.DoubleSide, depthTest: false, depthWrite: false, uniforms: { box: { value: box }, lean: { value: new THREE.Vector2(sun.x, sun.z).divideScalar(-sun.y) } },
    vertexShader: `uniform vec4 box; uniform vec2 lean; ${body} gl_Position = vec4((w.xz + lean * up - box.xy) * box.zw * 2. - 1., 0., 1.); }`,
    fragmentShader: "void main(){ gl_FragColor = vec4(1.); }",
  });
  const many = material("void main(){ vec4 w = instanceMatrix * vec4(position, 1.); float up = max(w.y - instanceMatrix[3].y, 0.);"), band = material("attribute float aLift; void main(){ vec3 w = position; float up = aLift;");
  const stage = new THREE.Scene(), copies = [];
  for (const m of scene.children) {
    if (m.isInstancedMesh && m.castShadow && m.userData.far) {
      const c = new THREE.InstancedMesh(m.userData.lite ?? m.geometry, many, 1);
      c.instanceMatrix = m.instanceMatrix;
      c.count = m.count;
      copies.push(c);
    } else if (m.geometry?.attributes.aLift) copies.push(new THREE.Mesh(m.geometry, band));
  }
  for (const c of copies) c.frustumCulled = false;
  if (copies.length) stage.add(...copies);
  const color = renderer.getClearColor(new THREE.Color()), alpha = renderer.getClearAlpha();
  renderer.setClearColor(0, 1);
  renderer.setRenderTarget(target);
  renderer.render(stage, new THREE.Camera());
  renderer.setRenderTarget(null);
  renderer.setClearColor(color, alpha);
  many.dispose();
  band.dispose();
  shade.shadeMap.value = target.texture;
  return target;
}
