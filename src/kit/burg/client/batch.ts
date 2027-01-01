// src/kit/burg/client/batch.ts — GEMEINSAM (Nashornalarm, Alte Mauern). Viele Kopien eines Modells in einem Zug, Bewegung im Shader.
import * as THREE from "three";

export const shared = { uTime: { value: 0 } };
const MOVE = /* glsl */ `
attribute vec2 aMat; attribute vec4 aPart; attribute vec3 iTeam;
attribute vec4 iAnim; // Wesen: Schrittphase, Gehstärke, Stoß 0..1, Treffer. Gebäude: Baufortschritt, Zielrichtung, Rückstoß, Treffer
uniform float uTime; varying vec2 vMat; varying vec3 vTeam; varying float vHit; varying float vRise;
vec2 rot2(vec2 v, float a) { float c = cos(a), s = sin(a); return vec2(c * v.x - s * v.y, s * v.x + c * v.y); }
void animate(inout vec3 p, inout vec3 n) {
  float k = floor(aPart.w + .001), wt = min(1., (aPart.w - k) / .98), ph = iAnim.x, w = iAnim.y, t = uTime + instanceMatrix[3].x * 3.;
  vec3 q = p, m = n;
  if (k < .5) return;
  if (k < 2.5) { float a = sin(ph + (k > 1.5 ? 3.1416 : 0.)) * .6 * w; q.xy = aPart.xy + rot2(q.xy - aPart.xy, a); m.xy = rot2(m.xy, a); q.y += max(0., cos(ph + (k > 1.5 ? 3.1416 : 0.))) * .07 * w; }
  else if (k < 3.5) { float a = iAnim.z > 0. ? sin(iAnim.z * 3.1416) * .62 - .25 * (1. - iAnim.z) : sin(t * 1.4) * .04 + sin(ph * 2.) * .05 * w; q.xy = aPart.xy + rot2(q.xy - aPart.xy, a); m.xy = rot2(m.xy, a); }
  else if (k < 4.5) { float a = sin(t * 3.1 + p.y * 2.) * .35; q.yz = aPart.yz + rot2(q.yz - aPart.yz, a); }
  else if (k < 6.5) { float s = k < 5.5 ? 1. : -1., a = (sin(t * 9.) * .75 + .15) * s; q.zy = aPart.zy + rot2(q.zy - aPart.zy, a * s * sign(p.z - aPart.z) * 1.); m.zy = rot2(m.zy, a); }
  else if (k < 7.5) { float a = iAnim.z > 0. ? 1.9 - iAnim.z * 2.3 : sin(ph) * .5 * w; q.xy = aPart.xy + rot2(q.xy - aPart.xy, a); m.xy = rot2(m.xy, a); }
  else if (k < 8.5) { float a = -sin(ph) * .5 * w; q.xy = aPart.xy + rot2(q.xy - aPart.xy, a); m.xy = rot2(m.xy, a); }
  else if (k < 20.5) { q.x -= iAnim.z * .14; q.xz = aPart.xz + rot2(q.xz - aPart.xz, iAnim.y); m.xz = rot2(m.xz, iAnim.y); }
  else if (k < 21.5) { float a = t * 1.3; q.xz = aPart.xz + rot2(q.xz - aPart.xz, a); m.xz = rot2(m.xz, a); }
  else if (k < 22.5) { float a = -t * 5.; q.xy = aPart.xy + rot2(q.xy - aPart.xy, a); m.xy = rot2(m.xy, a); }
  else if (k < 23.5) { float a = t * .8; q.y += sin(t * 1.9) * .05 + .03; q.xz = aPart.xz + rot2(q.xz - aPart.xz, a); m.xz = rot2(m.xz, a); }
  else { float h = max(0., p.y - aPart.y); q.xz += vec2(sin(t * 9. + p.y * 7.), cos(t * 7.3 + p.y * 9.)) * h * .22; q.y = aPart.y + h * (1. + sin(t * 11.) * .14); }
  p = mix(p, q, wt); n = normalize(mix(n, m, wt));
}`;
/** rise: Gebäude wachsen beim Bauen von unten nach oben; sway: Blätter wiegen sich */
export function look(o: { rise?: boolean; sway?: boolean; depth?: boolean; clear?: number }): THREE.Material {
  const mat = o.depth ? new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }) : new THREE.MeshLambertMaterial({ vertexColors: true, transparent: !!o.clear, opacity: o.clear ?? 1, depthWrite: !o.clear });
  mat.onBeforeCompile = (s) => {
    s.uniforms.uTime = shared.uTime;
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\n" + MOVE)
      .replace("#include <beginnormal_vertex>", "vec3 objectNormal = normal; { vec3 pp = position; animate(pp, objectNormal); }")
      .replace("#include <begin_vertex>", `vec3 transformed = position; { vec3 nn = vec3(0., 1., 0.); animate(transformed, nn); }
        vMat = aMat; vTeam = iTeam; vHit = iAnim.w; vRise = ${o.rise ? "iAnim.x < 1. ? iAnim.x * 2.3 + .12 - transformed.y : 1." : "1."};
        ${o.sway ? "transformed.xz += sin(uTime * 1.3 + instanceMatrix[3].x * 2. + transformed.y) * .018 * transformed.y;" : ""}`);
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec2 vMat; varying vec3 vTeam; varying float vHit; varying float vRise;")
      .replace("#include <clipping_planes_fragment>", "if (vRise < 0.) discard;");
    if (!o.depth) s.fragmentShader = s.fragmentShader.replace("#include <color_fragment>", `#include <color_fragment>
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vTeam, vMat.x);
        if (vRise < .12) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1., .8, .4), .7);
        // Treffer blitzen weiß, über 1: vereist, über 2: vergiftet
        if (vHit > 2.5) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.2, .11, .05), .5); else if (vHit > 1.5) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.35, .9, .2), .5); else if (vHit > 1.) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.5, .8, 1.), .55); else diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.), vHit * .7);`)
      .replace("#include <opaque_fragment>", "outgoingLight += diffuseColor.rgb * vMat.y;\n#include <opaque_fragment>");
  };
  mat.customProgramCacheKey = () => "burg" + JSON.stringify(o);
  return mat;
}
const white = new THREE.Color("#ffffff");

/** Wird jedes Bild neu gefüllt: begin, add …, end */
export class Batch {
  readonly mesh: THREE.InstancedMesh;
  private n = 0; private cap = 0;
  private mats!: THREE.InstancedBufferAttribute; private team!: THREE.InstancedBufferAttribute; private anim!: THREE.InstancedBufferAttribute;
  constructor(private readonly geo: THREE.BufferGeometry, private readonly scene: THREE.Object3D, mat: THREE.Material, depth: THREE.Material | null) {
    this.mesh = new THREE.InstancedMesh(geo, mat, 1);
    this.mesh.frustumCulled = false; this.mesh.receiveShadow = true;
    if (depth) { this.mesh.castShadow = true; this.mesh.customDepthMaterial = depth; }
    this.grow(8); scene.add(this.mesh);
  }
  private grow(cap: number): void {
    const more = (a: THREE.InstancedBufferAttribute | undefined, n: number) => { const f = new Float32Array(cap * n); if (a) f.set(a.array as Float32Array); const b = new THREE.InstancedBufferAttribute(f, n); b.setUsage(THREE.DynamicDrawUsage); return b; };
    this.cap = cap; this.mats = more(this.mats, 16); this.team = more(this.team, 3); this.anim = more(this.anim, 4);
    // Neue Puffer brauchen eine neue Geometrie-Hülle, sonst behält WebGL die alten
    const g = new THREE.BufferGeometry(); for (const k in this.geo.attributes) g.setAttribute(k, this.geo.attributes[k]); g.setIndex(this.geo.index);
    g.setAttribute("iTeam", this.team); g.setAttribute("iAnim", this.anim);
    this.mesh.geometry.dispose(); this.mesh.geometry = g; this.mesh.instanceMatrix = this.mats;
  }
  begin(): void { this.n = 0; }
  add(x: number, y: number, z: number, turn: number, s: number, team: THREE.Color = white, a0 = 0, a1 = 0, a2 = 0, a3 = 0, sy = s, pitch = 0): void {
    if (this.n >= this.cap) this.grow(this.cap * 2);
    const m = this.mats.array as Float32Array, i = this.n * 16, c = Math.cos(turn), q = Math.sin(turn), cp = Math.cos(pitch), sp = Math.sin(pitch);
    m[i] = c * cp * s; m[i + 1] = sp * s; m[i + 2] = -q * cp * s; m[i + 3] = 0; m[i + 4] = -c * sp * sy; m[i + 5] = cp * sy; m[i + 6] = q * sp * sy; m[i + 7] = 0;
    m[i + 8] = q * s; m[i + 9] = 0; m[i + 10] = c * s; m[i + 11] = 0; m[i + 12] = x; m[i + 13] = y; m[i + 14] = z; m[i + 15] = 1;
    this.team.setXYZ(this.n, team.r, team.g, team.b); this.anim.setXYZW(this.n++, a0, a1, a2, a3);
  }
  end(): void {
    this.mesh.count = this.n; this.mesh.visible = this.n > 0;
    if (this.n) for (const a of [this.mats, this.team, this.anim]) { a.clearUpdateRanges(); a.addUpdateRange(0, this.n * a.itemSize); a.needsUpdate = true; }
  }
}

/** Was sich selten ändert (Bäume, Felsen, Ruinen): in Blöcke geteilt, damit nur Sichtbares gezeichnet wird */
export class Scenery {
  private readonly list: { geo: THREE.BufferGeometry; mat: THREE.Material; depth: THREE.Material | null; chunks: Map<string, { key: number; m: THREE.Matrix4 }[]> }[] = [];
  private readonly where = new Map<number, { mesh: THREE.InstancedMesh; i: number; m: THREE.Matrix4 }>();
  private readonly falling: { mesh: THREE.InstancedMesh; i: number; m: THREE.Matrix4; t: number; dir: number }[] = [];
  readonly group = new THREE.Group();
  constructor(private readonly size = 12) {}
  kind(geo: THREE.BufferGeometry, mat: THREE.Material, depth: THREE.Material | null): number { return this.list.push({ geo, mat, depth, chunks: new Map() }) - 1; }
  /** key: Kachel, um es später wegzunehmen, -1 = bleibt für immer */
  put(kind: number, key: number, x: number, y: number, z: number, turn: number, s: number, sy = s): void {
    const k = `${Math.floor(x / this.size)},${Math.floor(z / this.size)}`, c = this.list[kind].chunks, m = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), turn), new THREE.Vector3(s, sy, s));
    let l = c.get(k); if (!l) c.set(k, (l = [])); l.push({ key, m });
  }
  finish(): THREE.Group {
    for (const k of this.list) for (const items of k.chunks.values()) {
      const g = new THREE.BufferGeometry(); for (const a in k.geo.attributes) g.setAttribute(a, k.geo.attributes[a]); g.setIndex(k.geo.index);
      g.setAttribute("iTeam", new THREE.InstancedBufferAttribute(new Float32Array(items.length * 3).fill(1), 3)); g.setAttribute("iAnim", new THREE.InstancedBufferAttribute(new Float32Array(items.length * 4), 4));
      const mesh = new THREE.InstancedMesh(g, k.mat, items.length);
      items.forEach((o, i) => { mesh.setMatrixAt(i, o.m); if (o.key >= 0) this.where.set(o.key, { mesh, i, m: o.m }); });
      mesh.receiveShadow = true; if (k.depth) { mesh.castShadow = true; mesh.customDepthMaterial = k.depth; }
      mesh.computeBoundingSphere(); this.group.add(mesh);
    }
    return this.group;
  }
  drop(key: number, now = false): void { const w = this.where.get(key); if (!w) return; this.where.delete(key); this.falling.push({ ...w, t: now ? 1 : 0, dir: key * 2.4 }); }
  tick(dt: number): void {
    for (const f of this.falling) {
      f.t += dt * 1.1;
      const p = new THREE.Vector3(), q = new THREE.Quaternion(), s = new THREE.Vector3(); f.m.decompose(p, q, s);
      if (f.t >= 1) s.setScalar(0); else { const a = f.t * f.t * 1.5; q.premultiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(Math.cos(f.dir), 0, Math.sin(f.dir)), a)); if (f.t > 0.8) s.multiplyScalar((1 - f.t) * 5); }
      f.mesh.setMatrixAt(f.i, new THREE.Matrix4().compose(p, q, s)); f.mesh.instanceMatrix.needsUpdate = true;
    }
    for (let i = this.falling.length - 1; i >= 0; i--) if (this.falling[i].t >= 1) this.falling.splice(i, 1);
  }
}
