// Zeichnet natürliche Bäume (@dgreenheck/ez-tree, MIT) in einen Bilderbogen: Farbe und Normalen von der Seite, dazu Kronen von oben für den Fernseher.
// Läuft im Browser, siehe trees.mjs.
import * as THREE from "three";
import { Tree, TreePreset } from "@dgreenheck/ez-tree";
const LIST = ["Oak Medium", "Ash Medium", "Aspen Medium", "Oak Large", "Pine Medium", "Pine Large", "Pine Small", "Bush 1"];
const CELL = 512, r = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
r.setSize(CELL * 4, CELL * 2); r.setClearColor(0, 0); r.toneMapping = THREE.NoToneMapping; document.body.append(r.domElement); r.autoClear = false;
window.run = async () => {
  const trees = LIST.map((name, i) => {
    const t = new Tree(); t.loadPreset(name); t.options.seed = 4100 + i * 77;
    if (/Oak|Ash|Aspen/.test(name)) { t.options.leaves.count = Math.round(t.options.leaves.count * 1.35); }
    t.options.leaves.tint = 0xffffff; t.options.bark.tint = 0xffffff;
    t.generate(); return t;
  });
  await new Promise((k) => setTimeout(k, 4000));
  const out = {};
  for (const mode of ["color", "normal", "top"]) {
    r.setScissorTest(true); r.setScissor(0, 0, CELL * 4, CELL * 2); r.setViewport(0, 0, CELL * 4, CELL * 2); r.clear();
    trees.forEach((t, i) => {
      const box = new THREE.Box3().setFromObject(t), c = box.getCenter(new THREE.Vector3()), s = box.getSize(new THREE.Vector3()), scene = new THREE.Scene(); scene.add(t);
      const top = mode === "top", half = (top ? Math.max(s.x, s.z) : Math.max(Math.max(s.x, s.z), s.y)) / 2 * 1.02;
      out[i] = { w: Math.max(s.x, s.z) / s.y };
      t.traverse((m) => {
        if (!m.isMesh) return;
        const map = m.material.map; m.userData.map ??= map;
        if (map) { map.premultiplyAlpha = false; map.needsUpdate = true; }
        m.material = new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { map: { value: m.userData.map }, mid: { value: c }, size: { value: s }, mode: { value: top ? 2 : mode === "normal" ? 1 : 0 }, leaf: { value: m === t.leavesMesh ? 1 : 0 } },
          vertexShader: `varying vec2 vUv; varying vec3 vP, vN; void main(){ vUv = uv; vP = position; vN = normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
          fragmentShader: `uniform sampler2D map; uniform vec3 mid, size; uniform int mode; uniform float leaf; varying vec2 vUv; varying vec3 vP, vN;
            void main(){ vec4 c = texture2D(map, vUv); if (leaf > .5 && c.a < .5) discard;
              vec3 o = (vP - mid) / (size * .5), n = normalize(normalize(vN) * (gl_FrontFacing ? 1. : -1.) * (leaf > .5 ? .45 : 1.) + normalize(o + vec3(0., .25, 0.)) * (leaf > .5 ? 1. : 0.));
              if (mode == 1) { gl_FragColor = vec4(n * .5 + .5, 1.); return; }
              float ao = leaf > .5 ? mix(.28, 1., smoothstep(.15, 1.05, length(o * vec3(1., .9, 1.)))) * mix(.7, 1.05, o.y * .5 + .5) : .55;
              vec3 col = c.rgb * ao; if (mode == 2) col *= .55 + .75 * max(0., dot(n, normalize(vec3(.5, .8, .3))));
              gl_FragColor = vec4(col, 1.);
              #include <colorspace_fragment>
            }` });
      });
      const cam = new THREE.OrthographicCamera(-half, half, half, -half, 0.1, 900);
      if (top) { cam.position.set(c.x, box.max.y + 10, c.z); cam.up.set(0, 0, -1); cam.lookAt(c.x, 0, c.z); }
      else { cam.position.set(c.x, box.min.y + half, c.z + 400); }
      const x = (i % 4) * CELL, y = i < 4 ? CELL : 0;
      r.setViewport(x, y, CELL, CELL); r.setScissor(x, y, CELL, CELL); r.render(scene, cam); scene.remove(t);
      out[i].fill = Math.min(1, s.y / (2 * half));
    });
    out[mode] = r.domElement.toDataURL("image/png");
  }
  return out;
};
