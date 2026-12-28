// Zeichnet die acht Autos von oben für den Fernseher (assets/cars-top.webp). Im Browser öffnen, während die Assets daneben liegen; siehe README.
import * as THREE from "three";
import { CarView, loadCar } from "../client/car";
import { makeLight } from "../client/look";
(window as unknown as { cars: () => Promise<string> }).cars = async () => {
  const r = new THREE.WebGLRenderer({ alpha: true, antialias: true, stencil: true, preserveDrawingBuffer: true }); r.setSize(2048, 512); r.setClearColor(0, 0); r.toneMapping = THREE.CustomToneMapping; r.toneMappingExposure = 1.15; r.autoClear = false;
  const kit = await loadCar(), light = await makeLight(r, "nachmittag"), scene = new THREE.Scene(), cam = new THREE.OrthographicCamera(-1.35, 1.35, 2.7, -2.7, 0.1, 50); cam.position.set(0, 20, 0); cam.up.set(0, 0, 1); cam.lookAt(0, 0, 0);
  const sun = new THREE.DirectionalLight(0xfff2dd, 3); sun.position.set(-4, 9, -5); scene.add(sun); r.clear(); r.setScissorTest(true);
  for (let i = 0; i < 8; i++) { const c = new CarView(kit, light, i, i + 1, true); c.root.children.slice(-2).forEach((s) => { s.visible = false; }); c.setLod(0); c.root.traverse((o) => { const m = (o as THREE.Mesh).material as THREE.Material | undefined; if (m?.transparent) { m.transparent = false; m.blending = THREE.NoBlending; m.opacity = 1; (m as THREE.MeshStandardMaterial).onBeforeCompile = () => {}; m.needsUpdate = true; } }); c.update({ roll: 0, pitch: 0, steer: 0, travel: 0, brake: false, lit: 1 }); scene.add(c.root); r.setViewport(i * 256, 0, 256, 512); r.setScissor(i * 256, 0, 256, 512); r.render(scene, cam); c.dispose(); }
  return r.domElement.toDataURL("image/png");
};
