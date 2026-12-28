// Partikel, Schockwellen, Haken-Strahlen, Leuchtspuren
import * as THREE from "three";

const MAX = 3500;
const BAND = 26, SLOTS = 12; // Glieder je Leuchtband, Fahrzeuge

export class Effects {
  constructor(scene) {
    this.pos = new Float32Array(MAX * 3);
    this.colr = new Float32Array(MAX * 4);
    this.size = new Float32Array(MAX);
    this.vel = new Float32Array(MAX * 3);
    this.meta = new Float32Array(MAX * 4); // Restzeit, Lebenszeit, Schwerkraft, Größe
    this.next = 0;
    this.limit = MAX; // auf Fernsehern weniger, siehe setLimit
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute("aColor", new THREE.BufferAttribute(this.colr, 4).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute("aSize", new THREE.BufferAttribute(this.size, 1).setUsage(THREE.DynamicDrawUsage));
    this.points = new THREE.Points(g, new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { scale: { value: 600 } },
      vertexShader: `attribute vec4 aColor; attribute float aSize; varying vec4 c; uniform float scale;
        void main(){ c = aColor; vec4 m = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * m; gl_PointSize = min(aSize * scale / max(-m.z, .5), 160.); }`,
      fragmentShader: `varying vec4 c; void main(){ float d = length(gl_PointCoord - .5) * 2.; float a = smoothstep(1., 0., d); gl_FragColor = vec4(c.rgb * (a * a + smoothstep(.35, 0., d)) * c.a, 1.); }`,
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
    this.next = 0;
    this.meta.fill(0);
    const g = this.points.geometry;
    g.setDrawRange(0, this.limit);
    for (const a of ["position", "aColor", "aSize"].map((x) => g.attributes[x])) { a.clearUpdateRanges(); if (this.limit < MAX) a.addUpdateRange(0, this.limit * a.itemSize); }
  }

  emit(x, y, z, vx, vy, vz, color, life, size, gravity = 0) {
    const i = this.next;
    this.next = (i + 1) % this.limit;
    this.pos.set([x, y, z], i * 3);
    this.vel.set([vx, vy, vz], i * 3);
    this.tmp.set(color);
    this.colr.set([this.tmp.r * 1.6, this.tmp.g * 1.6, this.tmp.b * 1.6, 1], i * 4);
    this.meta.set([life, life, gravity, size], i * 4);
  }

  burst(p, color, count, speed, { life = 0.7, size = 0.5, gravity = 9, up = 0.6 } = {}) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * 6.283, u = Math.random() * 2 - 1, r = Math.sqrt(1 - u * u), s = speed * (0.4 + Math.random() * 0.6);
      this.emit(p.x, p.y + 0.6, p.z, Math.cos(a) * r * s, (u * 0.5 + up) * s, Math.sin(a) * r * s, color, life * (0.5 + Math.random() * 0.5), size, gravity);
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

  /** Leuchtband hinter dem Schlitten; strength 0 lässt es ausklingen. Alle Bänder teilen sich ein Netz. */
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
        const e = h[Math.min(i, h.length - 1)], v = ((t.slot * 2 + s) * BAND + i) * 2, w = t.live ? 0.11 * (1 - i / BAND) : 0, f = i < h.length ? e.a * (1 - i / BAND) ** 2 : 0;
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
    const { pos, vel, meta, colr, size } = this;
    for (let i = 0; i < this.limit; i++) {
      const m = i * 4, p = i * 3;
      if (meta[m] <= 0) { size[i] = 0; continue; }
      meta[m] -= dt;
      const f = Math.max(0, meta[m] / meta[m + 1]);
      vel[p + 1] -= meta[m + 2] * dt;
      pos[p] += vel[p] * dt; pos[p + 1] += vel[p + 1] * dt; pos[p + 2] += vel[p + 2] * dt;
      colr[m + 3] = f;
      size[i] = meta[m + 3] * (0.4 + 0.6 * f);
    }
    for (const n of ["position", "aColor", "aSize"]) this.points.geometry.attributes[n].needsUpdate = true;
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
