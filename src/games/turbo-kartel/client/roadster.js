// Offener Roadster für die Waldstrecke: eigener Entwurf, kein reales Modell.
// Eigenheiten: Doppelhöcker hinter dem Sitz, geteilter Frontflügel, senkrechte Lichtstäbe.
import * as THREE from "three";

/** Karosserie aus Querschnitten [z, halbe Breite, unten, oben] */
function loft(sections, exponent = 3.4, around = 26) {
  const pos = [], idx = [];
  for (const [z, w, lo, hi] of sections) for (let i = 0; i < around; i++) {
    const a = (i / around) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), f = (v) => Math.sign(v) * Math.abs(v) ** (2 / exponent);
    pos.push(f(c) * w, (lo + hi) / 2 + (f(s) * (hi - lo)) / 2, z);
  }
  for (let j = 0; j < sections.length - 1; j++) for (let i = 0; i < around; i++) {
    const a = j * around + i, b = j * around + ((i + 1) % around);
    idx.push(a, b, a + around, b, b + around, a + around);
  }
  for (const [j, flip] of [[0, true], [sections.length - 1, false]]) {
    const [z, , lo, hi] = sections[j], m = pos.length / 3;
    pos.push(0, (lo + hi) / 2, z);
    for (let i = 0; i < around; i++) { const a = j * around + i, b = j * around + ((i + 1) % around); idx.push(...(flip ? [m, b, a] : [m, a, b])); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

const BODY = loft([
  [-2.2, 0.72, 0.42, 0.8], [-2.08, 0.9, 0.3, 0.93], [-1.4, 1.0, 0.24, 0.96], [-0.6, 0.93, 0.2, 0.84], [0.3, 0.9, 0.2, 0.8],
  [1.0, 0.97, 0.21, 0.83], [1.6, 0.95, 0.23, 0.72], [2.1, 0.8, 0.27, 0.56], [2.34, 0.55, 0.32, 0.46],
]);
const HUMP = loft([[-1.95, 0.08, 0.8, 0.86], [-1.5, 0.22, 0.78, 1.06], [-1.05, 0.27, 0.76, 1.22], [-0.92, 0.22, 0.78, 1.16]], 2.2, 14);
const FENDER = new THREE.SphereGeometry(1, 18, 12).scale(0.24, 0.42, 0.66);
const TYRE = new THREE.CylinderGeometry(0.4, 0.4, 0.3, 26).rotateZ(Math.PI / 2);
const RIM = new THREE.CylinderGeometry(0.27, 0.24, 0.32, 20).rotateZ(Math.PI / 2);
const SPOKE = new THREE.BoxGeometry(0.34, 0.5, 0.055);
const GLASS = new THREE.CylinderGeometry(0.98, 1.08, 0.46, 24, 1, true, -0.72, 1.44).translate(0, 0, -0.86);

/** Fügt die Karosserie in body ein und liefert die Räder (drehen sich, vorn gelenkt) */
export function addRoadster(body, { paint, DARK, CHROME, lit, std, glow, mesh, bake }) {
  const tyre = std("#15161a", { roughness: 0.9 });
  body.add(mesh(BODY, paint), mesh(HUMP, paint, -0.42), mesh(HUMP, paint, 0.42));
  body.add(mesh(new THREE.CylinderGeometry(0.68, 0.6, 0.16, 24).scale(1, 1, 0.92), DARK, 0, 0.8, -0.28));
  for (const s of [-1, 1]) {
    for (const z of [1.38, -1.4]) body.add(mesh(FENDER, paint, s * 0.88, 0.52, z));
    body.add(mesh(new THREE.BoxGeometry(0.07, 0.24, 0.1), glow("#fff3d0", 2.6), s * 0.68, 0.5, 2.18));
    body.add(mesh(new THREE.BoxGeometry(0.62, 0.035, 0.42), DARK, s * 0.55, 0.2, 2.2));
    body.add(mesh(new THREE.BoxGeometry(0.07, 0.3, 0.08), glow("#ff2436", 2.2), s * 0.74, 0.66, -2.16));
    body.add(mesh(new THREE.BoxGeometry(0.05, 0.3, 0.3), DARK, s * 0.6, 1.02, -1.98), mesh(new THREE.BoxGeometry(0.1, 0.12, 0.16), paint, s * 1.05, 0.98, 0.42));
    body.add(mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.2, 14).rotateX(Math.PI / 2), CHROME, s * 0.3, 0.4, -2.2));
    body.add(mesh(new THREE.BoxGeometry(0.05, 0.05, 1.5), lit, s * 0.93, 0.32, 0));
  }
  body.add(mesh(new THREE.BoxGeometry(1.72, 0.045, 0.36), DARK, 0, 1.18, -2.02), mesh(new THREE.BoxGeometry(0.9, 0.16, 0.05), DARK, 0, 0.37, 2.33));
  body.add(mesh(new THREE.BoxGeometry(1.2, 0.2, 0.08), DARK, 0, 0.42, -2.18));
  bake(body);

  const glass = mesh(GLASS, new THREE.MeshPhysicalMaterial({ color: "#cfe8f2", roughness: 0.05, transparent: true, opacity: 0.3, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false }), 0, 1.0, 0.42);
  glass.rotation.x = -0.42;
  body.add(glass);

  return [[-1, 1.38], [1, 1.38], [-1, -1.4], [1, -1.4]].map(([s, z]) => {
    const steer = new THREE.Group(), spin = new THREE.Group();
    spin.add(mesh(TYRE, tyre), mesh(RIM, DARK));
    for (let i = 0; i < 3; i++) { const b = mesh(SPOKE, CHROME); b.rotation.x = (i * Math.PI) / 3; spin.add(b); }
    bake(spin);
    steer.add(spin);
    steer.position.set(s * 0.95, 0.4, z);
    body.add(steer);
    return { steer, spin, front: z > 0 };
  });
}
