// Zeichnet jedes Automodell (Zeile, siehe CARS) in acht Farben (Spalte) von oben für den Fernseher (assets/cars-top.webp). Im Browser öffnen, während die Assets daneben liegen; siehe README.
import * as THREE from "three";
import { CarView, loadCar } from "../client/car";
import { CARS } from "../cars";
import { makeLight } from "../client/look";
(window as unknown as { cars: () => Promise<string> }).cars = async () => {
  // Autos schreiben Alpha 0 (siehe car.ts): Farbe ohne Alpha zeichnen, den Umriss danach einzeln als Maske
  const canvas = document.createElement("canvas"), o = { alpha: false, antialias: true, stencil: true, depth: true, preserveDrawingBuffer: true };
  const r = new THREE.WebGLRenderer({ canvas, context: canvas.getContext("webgl2", o) as WebGL2RenderingContext, ...o }); r.setSize(2048, 512 * CARS.length); r.setClearColor(0, 1); r.toneMapping = THREE.CustomToneMapping; r.toneMappingExposure = 1.15; r.autoClear = false;
  const kit = await loadCar(), light = await makeLight(r, "nachmittag"), scene = new THREE.Scene(), cam = new THREE.OrthographicCamera(-1.35, 1.35, 2.7, -2.7, 0.1, 50); cam.position.set(0, 20, 0); cam.up.set(0, 0, 1); cam.lookAt(0, 0, 0);
  const sun = new THREE.DirectionalLight(0xfff2dd, 3); sun.position.set(-4, 9, -5); scene.add(sun); r.clear(); r.setScissorTest(true);
  const white = new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }), shot = () => { const c = document.createElement("canvas"); c.width = canvas.width; c.height = canvas.height; const g = c.getContext("2d", { willReadFrequently: true })!; g.drawImage(canvas, 0, 0); return { c, g, d: g.getImageData(0, 0, c.width, c.height) }; };
  const draw = (mask: boolean) => { r.setScissorTest(false); r.clear(); r.setScissorTest(true); scene.overrideMaterial = mask ? white : null; for (let m = 0; m < CARS.length; m++) for (let i = 0; i < 8; i++) { const c = new CarView(kit, light, m, i, i + 1, true), y = (CARS.length - 1 - m) * 512; c.root.children.slice(-2).forEach((s) => { s.visible = false; }); c.setLod(0); c.root.traverse((o) => { const m = (o as THREE.Mesh).material as THREE.Material | undefined; if (m?.transparent) { m.transparent = false; m.blending = THREE.NoBlending; m.opacity = 1; (m as THREE.MeshStandardMaterial).onBeforeCompile = () => {}; m.needsUpdate = true; } }); c.update({ roll: 0, pitch: 0, steer: 0, travel: 0, brake: false, lit: 1 }); scene.add(c.root); r.setViewport(i * 256, y, 256, 512); r.setScissor(i * 256, y, 256, 512); r.render(scene, cam); c.dispose(); } return shot(); };
  const color = draw(false), mask = draw(true); for (let i = 0; i < color.d.data.length; i += 4) { const a = mask.d.data[i]; for (let k = 0; k < 3; k++) color.d.data[i + k] = a ? Math.min(255, (color.d.data[i + k] * 255) / a) : 0; color.d.data[i + 3] = a; }
  color.g.putImageData(color.d, 0, 0); return color.c.toDataURL("image/png");
};
