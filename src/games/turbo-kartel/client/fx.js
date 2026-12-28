// Teilchen, Schockwellen, Haken-Strahlen, Leuchtspuren
import * as THREE from "three";
import { FINISH, grain, mirror } from "./lite.js";

const MAX = 3500, FIELDS = 14; // je Teilchen: Ort, Geschwindigkeit, Farbe und Deckkraft, Startzeit, Dauer, Schwerkraft, Größe
const BAND = 26, SLOTS = 12; // Glieder je Leuchtband, Fahrzeuge

export class Effects {
  constructor(scene) {
    // Das Skript schreibt jedes Teilchen einmal beim Entstehen, die Flugbahn rechnet der Grafikchip
    this.data = new THREE.InterleavedBuffer(new Float32Array(MAX * FIELDS), FIELDS).setUsage(THREE.DynamicDrawUsage);
    this.next = this.fresh = 0;
    this.limit = MAX; // auf Fernsehern weniger, siehe setLimit
    this.time = 0;
    const g = new THREE.BufferGeometry();
    [["position", 3], ["aVel", 3], ["aColor", 4], ["aLife", 4]].reduce((at, [name, n]) => (g.setAttribute(name, new THREE.InterleavedBufferAttribute(this.data, n, at)), at + n), 0);
    this.points = new THREE.Points(g, new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, premultipliedAlpha: true, uniforms: { scale: { value: 600 }, time: { value: 0 }, grain, skyLow: mirror.skyLow },
      vertexShader: `attribute vec3 aVel; attribute vec4 aColor, aLife; varying vec4 c; varying float fade; varying vec2 cell; uniform float scale, time; uniform vec3 skyLow;
        void main(){
          float t = time - aLife.x; fade = 1. - t / aLife.y; c = aColor;
          if (fade <= 0. || t < 0.) { gl_Position = vec4(2., 2., 2., 1.); gl_PointSize = 0.; return; }
          float slow = aColor.a > 0. ? (1. - exp(-2.2 * t)) / 2.2 : t; // Staub und Rauch bremst die Luft
          vec4 m = modelViewMatrix * vec4(position + aVel * slow - vec3(0., .5 * aLife.z * t * t, 0.), 1.);
          float size = aLife.w * (aColor.a > 0. ? 1. + 2.2 * (1. - fade) : .4 + .6 * fade);
          fade *= aColor.a > 0. ? smoothstep(2., 7.5, -m.z) : smoothstep(1., 3.5, -m.z);
          if (aColor.a > 0.) c.rgb *= min(.22 + skyLow * .85, vec3(1.)); // Staub hat die Farbe des Himmelslichts
          cell = fract(aLife.x * vec2(7.31, 3.17));
          gl_Position = projectionMatrix * m; gl_PointSize = min(size * scale / max(-m.z, .5), 160.); }`,
      // solid = 0 leuchtet und addiert sich, darüber deckt es wie Staub
      fragmentShader: `varying vec4 c; varying float fade; varying vec2 cell; uniform sampler2D grain;
        void main(){ float d = length(gl_PointCoord - .5) * 2., a = smoothstep(1., 0., d), solid = step(.001, c.a);
          gl_FragColor = vec4(c.rgb * mix((a * a + smoothstep(.35, 0., d)) * fade, 1., solid), 1.);${FINISH}
          a *= c.a * min(1., fade * 1.4) * smoothstep(.12, .62, texture2D(grain, cell + gl_PointCoord * .16).g + a * .25); gl_FragColor = vec4(gl_FragColor.rgb * mix(1., a, solid), a); }`,
    }));
    this.points.frustumCulled = false;
    this.scene = scene;
    scene.add(this.points);
    this.rings = [];
    this.beams = new Map();
    this.trails = new Map();
    this.tmp = new THREE.Color();
    // Haken-Strahl schon jetzt anlegen, damit sein Shader nicht erst mitten im Rennen übersetzt wird
    this.beam("warm", new THREE.Vector3(), new THREE.Vector3(0, 0, 1), -1);
    this.beams.get("warm").visible = false;
  }

  setLimit(n) {
    this.limit = Math.min(MAX, n);
    this.next = this.fresh = 0;
    this.data.array.fill(0);
    this.data.needsUpdate = true;
    this.points.geometry.setDrawRange(0, this.limit);
  }

  /** solid: 0 = Leuchten, sonst Deckkraft (Staub, Rauch) */
  emit(x, y, z, vx, vy, vz, color, life, size, gravity = 0, solid = 0) {
    const a = this.data.array, k = this.tmp.set(color), power = solid ? 1 : 1.6;
    let i = this.next * FIELDS;
    a[i++] = x; a[i++] = y; a[i++] = z; a[i++] = vx; a[i++] = vy; a[i++] = vz;
    a[i++] = k.r * power; a[i++] = k.g * power; a[i++] = k.b * power; a[i++] = solid;
    a[i++] = this.time; a[i++] = life; a[i++] = gravity; a[i] = size;
    this.next = (this.next + 1) % this.limit;
    this.fresh++;
  }

  burst(p, color, count, speed, { life = 0.7, size = 0.5, gravity = 9, up = 0.6, solid = 0 } = {}) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * 6.283, u = Math.random() * 2 - 1, r = Math.sqrt(1 - u * u), s = speed * (0.4 + Math.random() * 0.6);
      this.emit(p.x, p.y + 0.6, p.z, Math.cos(a) * r * s, (u * 0.5 + up) * s, Math.sin(a) * r * s, color, life * (0.5 + Math.random() * 0.5), size, gravity, solid);
    }
  }

  shockwave(p, color, radius = 22) {
    const m = new THREE.Mesh(new THREE.RingGeometry(0.82, 1, 64).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({
      color: new THREE.Color(color).multiplyScalar(2.5), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
    m.position.set(p.x, p.y + 0.8, p.z);
    this.scene.add(m);
    this.rings.push({ m, t: 0, radius });
  }

  beam(id, a, b, time) {
    let l = this.beams.get(id);
    if (!l) {
      const g = new THREE.CylinderGeometry(1, 1, 1, 6, 1, true).rotateX(Math.PI / 2);
      l = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: new THREE.Color("#7df9ff").multiplyScalar(2.6), transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false }));
      this.beams.set(id, l);
      this.scene.add(l);
    }
    l.position.copy(a).add(b).multiplyScalar(0.5);
    l.lookAt(b);
    const w = 0.08 + Math.sin(time * 40) * 0.03;
    l.scale.set(w, w, a.distanceTo(b));
    l.userData.seen = time;
  }

  /** Leuchtband hinter dem Fahrzeug; strength 0 lässt es ausklingen. Alle Bänder teilen sich ein Netz. */
  trail(id, points, color, strength) {
    if (!this.ribbon) {
      const g = new THREE.BufferGeometry(), idx = [];
      for (const n of ["position", "color"]) g.setAttribute(n, new THREE.BufferAttribute(new Float32Array(SLOTS * BAND * 4 * 3), 3).setUsage(THREE.DynamicDrawUsage));
      for (let s = 0; s < SLOTS * 2; s++) for (let i = 0; i < BAND - 1; i++) { const a = (s * BAND + i) * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
      g.setIndex(idx);
      this.ribbon = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
      this.ribbon.frustumCulled = false;
      this.scene.add(this.ribbon);
      this.free = Array.from({ length: SLOTS }, (_, i) => i);
    }
    let t = this.trails.get(id);
    if (!t) {
      if (!this.free.length) return;
      t = { slot: this.free.shift(), hist: [[], []], live: false };
      this.trails.set(id, t);
    }
    const was = t.live, p = this.ribbon.geometry.attributes.position, c = this.ribbon.geometry.attributes.color, k = this.tmp.set(color);
    points.forEach((pt, s) => {
      const h = t.hist[s];
      if (h[0] && Math.hypot(h[0].x - pt.x, h[0].z - pt.z) > 12) h.length = 0;
      const e = h.length >= BAND ? h.pop() : {};
      e.x = pt.x; e.y = pt.y; e.z = pt.z; e.a = strength;
      h.unshift(e);
    });
    t.live = t.hist.some((h) => h.some((e) => e.a > 0));
    if (!t.live && !was) return;
    t.hist.forEach((h, s) => {
      for (let i = 0; i < BAND; i++) {
        const e = h[Math.min(i, h.length - 1)], v = ((t.slot * 2 + s) * BAND + i) * 2, w = t.live ? 0.065 * (1 - i / BAND) : 0, f = i < h.length ? e.a * (1 - i / BAND) ** 2 : 0;
        p.setXYZ(v, e.x, e.y + w, e.z);
        p.setXYZ(v + 1, e.x, e.y - w, e.z);
        c.setXYZ(v, k.r * f, k.g * f, k.b * f);
        c.setXYZ(v + 1, k.r * f, k.g * f, k.b * f);
      }
    });
    p.needsUpdate = c.needsUpdate = true;
  }

  dropTrail(id) {
    const t = this.trails.get(id);
    if (!t) return;
    const n = BAND * 4 * 3, { position, color } = this.ribbon.geometry.attributes;
    for (const a of [position, color]) { a.array.fill(0, t.slot * n, (t.slot + 1) * n); a.needsUpdate = true; }
    this.free.push(t.slot);
    this.trails.delete(id);
  }

  update(dt, time) {
    this.time += dt;
    this.points.material.uniforms.time.value = this.time;
    if (this.fresh) { // nur die neuen Teilchen hochladen
      const n = Math.min(this.fresh, this.limit), from = (this.next - n + this.limit) % this.limit, tail = Math.min(n, this.limit - from);
      this.data.addUpdateRange(from * FIELDS, tail * FIELDS);
      if (tail < n) this.data.addUpdateRange(0, (n - tail) * FIELDS);
      this.data.needsUpdate = true;
      this.fresh = 0;
    }
    this.rings = this.rings.filter((r) => {
      r.t += dt / 0.55;
      if (r.t >= 1) { this.scene.remove(r.m); r.m.geometry.dispose(); r.m.material.dispose(); return false; }
      r.m.scale.setScalar(1 + r.radius * (1 - (1 - r.t) ** 2));
      r.m.material.opacity = 1 - r.t;
      return true;
    });
    if (this.ribbon) this.ribbon.visible = [...this.trails.values()].some((t) => t.live);
    for (const b of this.beams.values()) b.visible = b.userData.seen === time;
  }
}
