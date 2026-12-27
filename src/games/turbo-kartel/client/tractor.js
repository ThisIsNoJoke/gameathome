// Traktor für die Muhwiesen: eigener Entwurf, kein reales Modell. Maße passen zum Roadster (gleiche Kollision, gleiche Kamera).
import * as THREE from "three";

const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const HOOD = (() => { // Haube fällt nach vorn leicht ab
  const g = box(0.92, 0.72, 2.0, 1, 1, 1), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) if (p.getZ(i) > 0) { p.setX(i, p.getX(i) * 0.82); if (p.getY(i) > 0) p.setY(i, 0.24); }
  g.computeVertexNormals();
  return g;
})();
const FENDER = new THREE.CylinderGeometry(1.02, 1.02, 0.52, 14, 1, false, -0.35, Math.PI + 0.1).rotateZ(Math.PI / 2);

/** Rad mit Stollen */
function wheel(r, w, DARK, tyre, hub, mesh, bake) {
  const g = new THREE.Group();
  g.add(mesh(new THREE.CylinderGeometry(r * 0.93, r * 0.93, w, 20).rotateZ(Math.PI / 2), tyre));
  g.add(mesh(new THREE.CylinderGeometry(r * 0.55, r * 0.55, w + 0.04, 14).rotateZ(Math.PI / 2), hub));
  g.add(mesh(new THREE.CylinderGeometry(r * 0.2, r * 0.2, w + 0.1, 8).rotateZ(Math.PI / 2), DARK));
  for (let i = 0; i < 12; i++) for (const s of [-1, 1]) {
    const lug = mesh(box(w * 0.52, 0.09, 0.13), tyre), a = ((i + (s > 0 ? 0.5 : 0)) / 12) * Math.PI * 2;
    lug.position.set(s * w * 0.24, Math.cos(a) * r * 0.95, Math.sin(a) * r * 0.95);
    lug.rotation.x = a;
    g.add(lug);
  }
  bake(g);
  return g;
}

/** Fügt den Traktor in body ein und liefert die Räder */
export function addTractor(body, { paint, DARK, CHROME, lit, std, glow, mesh, bake }) {
  const tyre = std("#1b1a19", { roughness: 0.95 }), hub = std("#f2c230", { roughness: 0.6 });
  body.add(mesh(HOOD, paint, 0, 1.0, 1.1), mesh(box(0.7, 0.4, 3.4), DARK, 0, 0.58, 0.3), mesh(box(1.25, 0.16, 1.3), DARK, 0, 0.82, -0.6));
  body.add(mesh(box(0.62, 0.42, 0.06), DARK, 0, 0.9, 2.1), mesh(box(0.5, 0.05, 1.7), lit, 0, 1.33, 0.75));
  // Sitz, Überrollbügel, Lenkrad
  body.add(mesh(box(0.72, 0.6, 0.14), DARK, 0, 1.25, -0.98), mesh(new THREE.TorusGeometry(0.26, 0.04, 6, 16).rotateX(1.1), DARK, 0, 1.42, 0.12));
  for (const s of [-1, 1]) {
    body.add(mesh(box(0.09, 1.35, 0.09), CHROME, s * 0.62, 1.55, -1.25));
    body.add(mesh(FENDER, paint, s * 1.0, 0.86, -0.95));
    body.add(mesh(new THREE.SphereGeometry(0.12, 10, 8), glow("#fff3d0", 2.6), s * 0.24, 1.02, 2.12));
    body.add(mesh(box(0.16, 0.16, 0.06), glow("#ff2436", 2.2), s * 0.74, 1.12, -2.0));
  }
  body.add(mesh(box(1.33, 0.09, 0.09), CHROME, 0, 2.22, -1.25), mesh(box(1.9, 0.1, 0.12), DARK, 0, 0.5, 1.4));
  // Auspuffrohr, Anhängerkupplung
  body.add(mesh(new THREE.CylinderGeometry(0.07, 0.08, 1.0, 10), CHROME, 0.36, 1.7, 1.2), mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.4, 10), DARK, 0.36, 1.6, 1.2));
  body.add(mesh(box(0.9, 0.3, 0.3), DARK, 0, 0.7, -1.75), mesh(box(0.12, 0.1, 0.5), CHROME, 0, 0.5, -2.05));
  bake(body);
  return [[-1, 1.4], [1, 1.4], [-1, -0.95], [1, -0.95]].map(([s, z]) => {
    const front = z > 0, r = front ? 0.52 : 0.88, steer = new THREE.Group(), spin = wheel(r, front ? 0.32 : 0.5, DARK, tyre, hub, mesh, bake);
    steer.add(spin);
    steer.position.set(s * (front ? 0.88 : 1.02), r, z);
    body.add(steer);
    return { steer, spin, front, r };
  });
}
