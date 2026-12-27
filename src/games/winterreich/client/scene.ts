// client/scene.ts — Darstellung: Gelände, Figuren, Nebel des Krieges, Effekte, Kamera
import * as THREE from "three";
import { TEAM_COLORS, type BuildingType, type UnitType, BUILDINGS } from "../defs";
import { noise } from "../map";
import {
  arrowModel, buildingModel, BUILDING_HEIGHT, bushModel, giftModel, mineModel, scaffoldModel, sleighModel, snowballModel, treeModel, unitModel,
} from "./models";

const PARTS = /* glsl */ `
attribute vec2 aMat;
attribute vec4 aPart;
attribute vec3 iTeam;
attribute vec4 iAnim; // Schrittphase, Gehstärke, Aktion (0..1, <0 = keine), Code (Werkzeug + 4*Traglast)
varying vec2 vMat;
varying float vBuild;
varying vec3 vWorld;
uniform float uBuilding;
float partAngle(float k) {
  float s = sin(iAnim.x), w = iAnim.y;
  if (k == 1. || k == 5.) return s * .75 * w;
  if (k == 2. || k == 6.) return -s * .75 * w;
  if (k == 4.) return iAnim.z >= 0. && w < .1 ? .9 : s * .6 * w;
  if (k == 3. || (k > 10.5 && k < 14.5)) return iAnim.z >= 0. ? mix(2.5, .75, iAnim.z) : .35 - s * .5 * w;
  if (k == 7.) return iAnim.z >= 0. ? -1.5 * iAnim.z : 0.;
  return 0.;
}
bool partHidden(float k) {
  if (k < 7.5 || k > 14.5) return false;
  float carry = floor(iAnim.w / 8.), tool = mod(iAnim.w, 8.);
  if (k < 10.5) return carry != k - 7.;
  return tool != k - 10.;
}
vec2 rot2(vec2 v, float a) { float c = cos(a), s = sin(a); return vec2(c * v.x - s * v.y, s * v.x + c * v.y); }
`;
const PART_NORMAL = /* glsl */ `
if (uBuilding < .5) objectNormal.xy = rot2(objectNormal.xy, partAngle(floor(aPart.w + .5)));
`;
const PART_POS = /* glsl */ `
vBuild = 1.;
if (uBuilding < .5) {
  float k = floor(aPart.w + .5);
  if (partHidden(k)) transformed = vec3(0., -99., 0.);
  else {
    transformed.xy = aPart.xy + rot2(transformed.xy - aPart.xy, partAngle(k));
    if (k == 15. && iAnim.z >= 0.) transformed.x += .45 * iAnim.z - .1;
    transformed.y += abs(sin(iAnim.x)) * .05 * iAnim.y;
  }
} else if (iAnim.x < 1.) vBuild = iAnim.x * iAnim.y - transformed.y + .15;
`;

export type Uniforms = { uFog: { value: THREE.Texture | null }; uSize: { value: number }; uFogOn: { value: number }; uTime: { value: number } };

function patch(mat: THREE.Material, u: Uniforms, o: { building?: boolean; plain?: boolean }): void {
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u, { uBuilding: { value: o.building ? 1 : 0 } });
    const isDepth = s.vertexShader.includes("vHighPrecisionZW");
    if (o.plain) {
      s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vWorld;")
        .replace("#include <project_vertex>", "#include <project_vertex>\nvWorld = (modelMatrix * vec4(transformed, 1.)).xyz;");
    } else {
      s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\n" + PARTS)
        .replace("#include <beginnormal_vertex>", "#include <beginnormal_vertex>\n" + (isDepth ? "" : PART_NORMAL))
        .replace("#include <begin_vertex>", "#include <begin_vertex>\n" + PART_POS)
        .replace("#include <color_vertex>", "vColor.rgb = mix(color, iTeam * (.35 + .65 * dot(color, vec3(.333))), aMat.x);\nvMat = aMat;")
        .replace("#include <project_vertex>", "#include <project_vertex>\nvWorld = (modelMatrix * instanceMatrix * vec4(transformed, 1.)).xyz;");
    }
    s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
      varying vec3 vWorld; ${o.plain ? "" : "varying vec2 vMat; varying float vBuild;"}
      uniform sampler2D uFog; uniform float uSize, uFogOn, uTime;`);
    if (isDepth) {
      if (!o.plain) s.fragmentShader = s.fragmentShader.replace("#include <clipping_planes_fragment>", "if (vBuild < 0.) discard;");
      return;
    }
    if (!o.plain) {
      s.fragmentShader = s.fragmentShader.replace("#include <clipping_planes_fragment>", "if (vBuild < 0.) discard;")
        .replace("#include <emissivemap_fragment>", "totalEmissiveRadiance += vColor.rgb * vMat.y;");
    }
    s.fragmentShader = s.fragmentShader.replace("#include <opaque_fragment>", `#include <opaque_fragment>
      if (uFogOn > .5) {
        float f = texture2D(uFog, vWorld.xz / uSize).r;
        float seen = smoothstep(.04, .42, f), lit = smoothstep(.5, .95, f);
        vec3 c = gl_FragColor.rgb;
        vec3 dim = mix(vec3(dot(c, vec3(.3, .55, .15))), c, .55) * vec3(.36, .43, .62);
        c = mix(dim, c, lit);
        vec2 p = vWorld.xz * .16;
        float cloud = sin(p.x * 1.7 + uTime * .22 + sin(p.y * 1.3)) * sin(p.y * 1.9 - uTime * .17 + sin(p.x)) * .5 + .5;
        gl_FragColor.rgb = mix(mix(vec3(.035, .075, .16), vec3(.075, .14, .26), cloud), c, seen);
      }`);
  };
  mat.customProgramCacheKey = () => JSON.stringify(o);
}

/** Viele Kopien eines Modells in einem Zeichenaufruf */
export class Batch {
  mesh: THREE.InstancedMesh;
  n = 0;
  private team: THREE.InstancedBufferAttribute;
  private anim: THREE.InstancedBufferAttribute;
  constructor(geo: THREE.BufferGeometry, private cap: number, mat: THREE.Material, depth: THREE.Material | null) {
    const g = geo.clone();
    this.team = new THREE.InstancedBufferAttribute(new Float32Array(cap * 3), 3);
    this.anim = new THREE.InstancedBufferAttribute(new Float32Array(cap * 4), 4);
    g.setAttribute("iTeam", this.team);
    g.setAttribute("iAnim", this.anim);
    this.mesh = new THREE.InstancedMesh(g, mat, cap);
    this.mesh.frustumCulled = false;
    this.mesh.receiveShadow = true;
    if (depth) { this.mesh.castShadow = true; this.mesh.customDepthMaterial = depth; }
    this.mesh.count = 0;
  }
  begin(): void { this.n = 0; }
  add(x: number, y: number, z: number, ry: number, s: number, team: THREE.Color, a0 = 0, a1 = 0, a2 = -1, a3 = 0, sy = s, tilt = 0): void {
    if (this.n >= this.cap) return;
    const m = this.mesh.instanceMatrix.array as Float32Array, i = this.n * 16;
    const c = Math.cos(ry), n = Math.sin(ry), ct = Math.cos(tilt), st = Math.sin(tilt);
    // Y-Drehung nach Z-Neigung
    m[i] = c * ct * s; m[i + 1] = st * s; m[i + 2] = -n * ct * s; m[i + 3] = 0;
    m[i + 4] = -c * st * sy; m[i + 5] = ct * sy; m[i + 6] = n * st * sy; m[i + 7] = 0;
    m[i + 8] = n * s; m[i + 9] = 0; m[i + 10] = c * s; m[i + 11] = 0;
    m[i + 12] = x; m[i + 13] = y; m[i + 14] = z; m[i + 15] = 1;
    this.team.setXYZ(this.n, team.r, team.g, team.b);
    this.anim.setXYZW(this.n, a0, a1, a2, a3);
    this.n++;
  }
  end(): void {
    this.mesh.count = this.n;
    this.mesh.visible = this.n > 0;
    if (!this.n) return;
    for (const [a, k] of [[this.mesh.instanceMatrix, 16], [this.team, 3], [this.anim, 4]] as [THREE.BufferAttribute, number][]) {
      a.clearUpdateRanges(); a.addUpdateRange(0, this.n * k); a.needsUpdate = true;
    }
  }
}

type Puff = { x: number; y: number; z: number; vx: number; vy: number; vz: number; life: number; max: number; size: number; grow: number; r: number; g: number; b: number; a: number };
type Shot = { x0: number; y0: number; z0: number; x1: number; y1: number; z1: number; t: number; dur: number; kind: number };
export type Overlay = { x: number; y: number; z: number; w: number; frac: number; color: number };

const MAXP = 700;

export class Scene {
  renderer: THREE.WebGLRenderer;
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(32, 1, 1, 220);
  u: Uniforms = { uFog: { value: null }, uSize: { value: 64 }, uFogOn: { value: 1 }, uTime: { value: 0 } };
  units = {} as Record<UnitType, Batch>;
  buildings: Record<string, Batch> = {};
  teams = TEAM_COLORS.map((c) => new THREE.Color(c));
  white = new THREE.Color("#ffffff");
  size = 64;
  target = new THREE.Vector3(32, 0, 32);
  dist = 26;
  time = 0;
  quality = 2;
  private root: THREE.Group | null = null;
  private sun: THREE.DirectionalLight;
  private uMat: THREE.Material; private bMat: THREE.Material; private uDepth: THREE.Material; private bDepth: THREE.Material;
  private trees: Batch[] = []; private bush: Batch; private mine: Batch; private scaf: Batch; private gift: Batch; private arrow: Batch; private ball: Batch; private sleigh: Batch;
  private h = new Float32Array(1);
  private pad = 16;
  private hs = 1;
  private fogTex: THREE.DataTexture | null = null;
  private fogCur = new Float32Array(1);
  nodes = new Map<number, { t: number; x: number; y: number }>();
  private nodesDirty = true;
  private lastCam = new THREE.Vector3(-99, 0, 0);
  private puffs: Puff[] = [];
  private pGeo = new THREE.BufferGeometry();
  private shots: Shot[] = [];
  private snow: THREE.Points;
  private rings: THREE.InstancedMesh; private ringN = 0;
  private bars: THREE.Mesh<THREE.InstancedBufferGeometry, THREE.ShaderMaterial>;
  private beams: THREE.InstancedMesh;
  private pads: THREE.InstancedMesh;
  private flight: { t: number; a: number } | null = null;
  private yaw = Math.PI / 4;
  shake = 0;

  constructor(public canvas: HTMLCanvasElement) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.32;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.scene.background = new THREE.Color(0.035, 0.075, 0.16);
    this.scene.add(new THREE.HemisphereLight("#b4cfff", "#8794c4", 1.6));
    this.sun = new THREE.DirectionalLight("#ffd3a0", 3.1);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048);
    this.sun.shadow.bias = -0.0006;
    this.sun.shadow.normalBias = 0.04;
    this.scene.add(this.sun, this.sun.target);

    this.uMat = new THREE.MeshLambertMaterial({ vertexColors: true });
    this.bMat = new THREE.MeshLambertMaterial({ vertexColors: true });
    this.uDepth = new THREE.MeshDepthMaterial();
    this.bDepth = new THREE.MeshDepthMaterial();
    patch(this.uMat, this.u, {}); patch(this.uDepth, this.u, {});
    patch(this.bMat, this.u, { building: true }); patch(this.bDepth, this.u, { building: true });

    for (const t of ["villager", "scout", "spear", "archer", "knight", "catapult"] as UnitType[]) this.units[t] = this.batch(unitModel(t).build(), 500);
    for (const t of Object.keys(BUILDINGS) as BuildingType[]) for (let l = 1; l <= 3; l++) this.buildings[t + l] = this.batch(buildingModel(t, l).build(), 90, true);
    this.trees = [0, 1, 2].map((v) => this.batch(treeModel(v).build(), 1600));
    this.bush = this.batch(bushModel().build(), 200);
    this.mine = this.batch(mineModel().build(), 200);
    this.scaf = this.batch(scaffoldModel().build(), 60);
    this.gift = this.batch(giftModel().build(), 20);
    this.arrow = this.batch(arrowModel().build(), 300);
    this.ball = this.batch(snowballModel().build(), 60);
    this.sleigh = this.batch(sleighModel().build(), 1);

    // Partikel
    for (const [n, k] of [["position", 3], ["aCol", 4], ["aSize", 1]] as [string, number][]) this.pGeo.setAttribute(n, new THREE.BufferAttribute(new Float32Array(MAXP * k), k).setUsage(THREE.DynamicDrawUsage));
    const pm = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, uniforms: { uScale: { value: 500 } },
      vertexShader: "attribute vec4 aCol; attribute float aSize; varying vec4 vC; uniform float uScale; void main(){ vC=aCol; vec4 p=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*p; gl_PointSize=aSize*uScale/-p.z; }",
      fragmentShader: "varying vec4 vC; void main(){ float d=length(gl_PointCoord-.5)*2.; if(d>1.) discard; gl_FragColor=vec4(vC.rgb, vC.a*smoothstep(1.,.35,d)); }",
    });
    const pts = new THREE.Points(this.pGeo, pm); pts.frustumCulled = false; pts.renderOrder = 3; pts.name = "puffs";
    this.scene.add(pts);

    // Schneefall: feste Punkte, die im Shader um die Kamera herum umlaufen
    const sg = new THREE.BufferGeometry(), sp = new Float32Array(900 * 3);
    for (let i = 0; i < sp.length; i++) sp[i] = Math.random();
    sg.setAttribute("position", new THREE.BufferAttribute(sp, 3));
    const sm = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, uniforms: { uT: this.u.uTime, uC: { value: this.target }, uScale: { value: 500 }, uR: { value: 44 } },
      vertexShader: "uniform float uT,uScale,uR; uniform vec3 uC; varying float vA; void main(){ vec3 q=position; vec3 p=vec3(q.x*uR+sin(uT*.6+q.z*40.)*.8+uT*.5, -uT*(1.+q.z*.8), q.z*uR+cos(uT*.5+q.x*40.)*.8); p.x=mod(p.x-uC.x,uR)-uR*.5+uC.x; p.z=mod(p.z*7.3-uC.z,uR)-uR*.5+uC.z; p.y=mod(p.y+q.y*22.,22.); vec4 v=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v; gl_PointSize=(.07+q.x*.07)*uScale/-v.z; vA=.75; }",
      fragmentShader: "varying float vA; void main(){ float d=length(gl_PointCoord-.5)*2.; if(d>1.) discard; gl_FragColor=vec4(1.,1.,1.,vA*(1.-d*.6)); }",
    });
    this.snow = new THREE.Points(sg, sm); this.snow.frustumCulled = false; this.snow.renderOrder = 4;
    this.scene.add(this.snow);

    // Auswahlringe, Bauflächen, Lichtsäulen
    const flat = (g: THREE.BufferGeometry, op: number, cap: number, add = false) => {
      const im = new THREE.InstancedMesh(g, new THREE.MeshBasicMaterial({ transparent: true, opacity: op, depthWrite: false, toneMapped: false, side: THREE.DoubleSide, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending }), cap);
      im.frustumCulled = false; im.count = 0; im.renderOrder = 1;
      im.setColorAt(0, this.white);
      this.scene.add(im);
      return im;
    };
    this.rings = flat(new THREE.RingGeometry(0.86, 1, 28).rotateX(-Math.PI / 2), 0.95, 200);
    this.pads = flat(new THREE.PlaneGeometry(0.94, 0.94).rotateX(-Math.PI / 2), 0.5, 40);
    this.beams = flat(new THREE.CylinderGeometry(0.28, 0.5, 9, 10, 1, true).translate(0, 4.5, 0), 0.34, 20);

    // Lebensbalken
    const bg = new THREE.InstancedBufferGeometry();
    bg.setAttribute("position", new THREE.Float32BufferAttribute([-0.5, 0, 0, 0.5, 0, 0, 0.5, 1, 0, -0.5, 1, 0], 3));
    bg.setIndex([0, 1, 2, 0, 2, 3]);
    bg.setAttribute("iPos", new THREE.InstancedBufferAttribute(new Float32Array(300 * 4), 4));
    bg.setAttribute("iBar", new THREE.InstancedBufferAttribute(new Float32Array(300 * 2), 2));
    this.bars = new THREE.Mesh(bg, new THREE.ShaderMaterial({
      transparent: true, depthTest: false, uniforms: { uAspect: { value: 1 } },
      vertexShader: "attribute vec4 iPos; attribute vec2 iBar; varying vec2 vU; varying vec2 vB; void main(){ vU=position.xy+vec2(.5,0.); vB=iBar; vec4 p=viewMatrix*vec4(iPos.xyz,1.); p.xy+=position.xy*vec2(iPos.w,.16); gl_Position=projectionMatrix*p; }",
      fragmentShader: "varying vec2 vU; varying vec2 vB; void main(){ vec3 c=vB.y<.5?vec3(.42,.85,.35):vB.y<1.5?vec3(.93,.26,.24):vec3(.98,.77,.25); bool e=vU.x<.04||vU.x>.96||vU.y<.2||vU.y>.8; gl_FragColor=vec4(e||vU.x>vB.x?vec3(.05,.08,.14):c, e?.85:.95); }",
    }));
    this.bars.frustumCulled = false; this.bars.renderOrder = 5;
    this.scene.add(this.bars);
  }

  private batch(g: THREE.BufferGeometry, cap: number, building = false): Batch {
    const b = new Batch(g, cap, building ? this.bMat : this.uMat, building ? this.bDepth : this.uDepth);
    this.scene.add(b.mesh);
    return b;
  }

  // ---------- Karte ----------
  loadMap(size: number, terrain: string, starts: { x: number; y: number }[], nodes: number[][], seed: number): void {
    this.size = size;
    this.u.uSize.value = size;
    if (this.root) { this.scene.remove(this.root); this.root.traverse((o) => { if (o instanceof THREE.Mesh) o.geometry.dispose(); }); }
    this.root = new THREE.Group();
    this.scene.add(this.root);
    this.puffs = []; this.shots = []; this.flight = null;

    const pad = this.pad, n = size + pad * 2 + 1;
    this.hs = n;
    this.h = new Float32Array(n * n);
    const ice = (x: number, y: number) => x >= 0 && y >= 0 && x < size && y < size && terrain[y * size + x] === "1";
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const x = i - pad, y = j - pad;
      let v = noise(x / 11, y / 11, seed + 40) * 1.3 + noise(x / 4.5, y / 4.5, seed + 41) * 0.25;
      for (const s of starts) { const d = Math.hypot(x - s.x, y - s.y); if (d < 9) v = 0.6 + (v - 0.6) * Math.max(0, Math.min(1, (d - 4) / 5)); }
      let lake = 0;
      for (const [a, b] of [[0, 0], [-1, 0], [0, -1], [-1, -1]]) if (ice(x + a, y + b)) lake++;
      if (lake) v = lake === 4 ? 0.05 : 0.22;
      const out = Math.max(0, -x, -y, x - size, y - size);
      this.h[j * n + i] = v + (out > 1 ? Math.min(5, (out - 1) * 0.55) * (0.5 + noise(x / 3, y / 3, seed + 3)) : 0);
    }
    const pos = new Float32Array(n * n * 3), col = new Float32Array(n * n * 3), idx: number[] = [];
    const snow = new THREE.Color("#eaf1fb"), blue = new THREE.Color("#c9d9f0"), grass = new THREE.Color("#93a06e"), earth = new THREE.Color("#a58f74"), water = new THREE.Color("#7fb9d8"), deep = new THREE.Color("#5f9fc6"), k = new THREE.Color();
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const x = i - pad, y = j - pad, p = j * n + i;
      pos[p * 3] = x; pos[p * 3 + 1] = this.h[p]; pos[p * 3 + 2] = y;
      k.copy(snow).lerp(blue, noise(x / 5, y / 5, seed + 21) * 0.75);
      const g = noise(x / 3.2, y / 3.2, seed + 22) * 0.6 + noise(x / 1.4, y / 1.4, seed + 23) * 0.4;
      if (g > 0.6) k.lerp(grass, Math.min(0.75, (g - 0.6) * 4.2));
      for (const s of starts) { const d = Math.hypot(x - s.x, y - s.y) + noise(x, y, seed) * 1.6; if (d < 4.8) k.lerp(earth, Math.min(0.6, (4.8 - d) * 0.45)); }
      let lake = 0;
      for (const [a, b] of [[0, 0], [-1, 0], [0, -1], [-1, -1]]) if (ice(x + a, y + b)) lake++;
      if (lake === 4) k.copy(water).lerp(deep, noise(x / 2.5, y / 2.5, seed + 8));
      else if (lake) k.lerp(water, 0.45);
      col[p * 3] = k.r; col[p * 3 + 1] = k.g; col[p * 3 + 2] = k.b;
      if (i < n - 1 && j < n - 1) idx.push(p, p + n, p + 1, p + 1, p + n, p + n + 1);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("color", new THREE.BufferAttribute(col, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    const mat = new THREE.MeshLambertMaterial({ vertexColors: true });
    patch(mat, this.u, { plain: true });
    const mesh = new THREE.Mesh(g, mat);
    mesh.receiveShadow = true;
    this.root.add(mesh);

    this.nodes.clear();
    for (const [id, t, x, y] of nodes) this.nodes.set(id, { t, x, y });
    this.nodesDirty = true;
    this.fogCur = new Float32Array(size * size);
    this.fogTex?.dispose();
    this.fogTex = new THREE.DataTexture(new Uint8Array(size * size), size, size, THREE.RedFormat);
    this.fogTex.magFilter = this.fogTex.minFilter = THREE.LinearFilter;
    this.fogTex.unpackAlignment = 1;
    this.fogTex.needsUpdate = true;
    this.u.uFog.value = this.fogTex;
  }

  height(x: number, y: number): number {
    const n = this.hs, fx = Math.max(0, Math.min(n - 1.001, x + this.pad)), fy = Math.max(0, Math.min(n - 1.001, y + this.pad));
    const i = fx | 0, j = fy | 0, a = fx - i, b = fy - j, h = this.h;
    return (h[j * n + i] * (1 - a) + h[j * n + i + 1] * a) * (1 - b) + (h[(j + 1) * n + i] * (1 - a) + h[(j + 1) * n + i + 1] * a) * b;
  }

  removeNode(id: number): { t: number; x: number; y: number } | null {
    const n = this.nodes.get(id);
    if (!n) return null;
    this.nodes.delete(id);
    this.nodesDirty = true;
    return n;
  }

  /** vis: 1 sichtbar, explored: 1 bekannt. Blendet weich über. */
  updateFog(vis: Uint8Array, explored: Uint8Array, dt: number, all: boolean): void {
    const c = this.fogCur, d = this.fogTex!.image.data as Uint8Array, k = Math.min(1, dt * 5);
    let grew = false;
    for (let i = 0; i < c.length; i++) {
      const t = all || vis[i] ? 1 : explored[i] ? 0.5 : 0;
      if (c[i] !== t) {
        const was = c[i];
        c[i] += (t - was) * k;
        if (Math.abs(t - c[i]) < 0.01) c[i] = t;
        if (was < 0.02 && c[i] >= 0.02) grew = true;
        d[i] = c[i] * 255;
      }
    }
    this.fogTex!.needsUpdate = true;
    if (grew) this.nodesDirty = true;
  }

  private fillNodes(): void {
    const reach = this.dist * 1.15 + 8;
    if (!this.nodesDirty && Math.hypot(this.lastCam.x - this.target.x, this.lastCam.z - this.target.z) < 2 && Math.abs(this.lastCam.y - this.dist) < 2) return;
    this.lastCam.set(this.target.x, this.dist, this.target.z);
    this.nodesDirty = false;
    for (const b of [...this.trees, this.bush, this.mine]) b.begin();
    const fog = this.u.uFogOn.value > 0.5;
    const tint = this.white;
    for (const [id, n] of this.nodes) {
      const x = n.x + 0.5, z = n.y + 0.5;
      if (Math.abs(x - this.target.x) > reach || Math.abs(z - this.target.z) > reach) continue;
      if (fog && this.fogCur[n.y * this.size + n.x] < 0.02) continue;
      const r = ((id * 9301 + 49297) % 233280) / 233280, r2 = ((id * 7219 + 3331) % 104729) / 104729;
      if (n.t === 0) this.trees[(id * 7) % 3].add(x + (r - 0.5) * 0.4, this.height(x, z) - 0.04, z + (r2 - 0.5) * 0.4, r * 6.28, 1.0 + r2 * 0.5, tint, 0, 0, -1, 0, 1.05 + r * 0.65);
      else if (n.t === 1) this.bush.add(x, this.height(x, z) - 0.03, z, r * 6.28, 1.15, tint);
      else this.mine.add(x, this.height(x, z) - 0.05, z, r * 6.28, 1.15 + r2 * 0.2, tint);
    }
    for (const b of [...this.trees, this.bush, this.mine]) b.end();
  }

  // ---------- Pro Bild ----------
  beginFrame(): void {
    for (const k in this.units) this.units[k as UnitType].begin();
    for (const k in this.buildings) this.buildings[k].begin();
    this.scaf.begin(); this.gift.begin();
    this.ringN = 0; this.padN = 0; this.beamN = 0; this.barN = 0;
  }
  private padN = 0; private beamN = 0; private barN = 0;
  private mat4 = new THREE.Matrix4();

  unit(t: UnitType, x: number, z: number, dir: number, team: number, phase: number, walk: number, act: number, code: number): void {
    this.units[t].add(x, this.height(x, z), z, -dir, t === "catapult" ? 1.15 : 1.12, this.teams[team], phase, walk, act, code);
  }
  building(t: BuildingType, lvl: number, tx: number, ty: number, team: number, prog: number): void {
    const n = BUILDINGS[t].size, x = tx + n / 2, z = ty + n / 2, y = this.height(x, z);
    this.buildings[t + lvl].add(x, y, z, 0, 1, this.teams[team], prog, BUILDING_HEIGHT[t], -1, 0);
    if (prog < 1 && t !== "farm") this.scaf.add(x, y - 0.1, z, 0, n * 0.96, this.white, 0, 0, -1, 0, BUILDING_HEIGHT[t] * 0.75);
  }
  present(x: number, z: number, id: number): void {
    const y = this.height(x, z);
    this.gift.add(x, y + Math.abs(Math.sin(this.time * 2.5 + id)) * 0.22, z, this.time + id, 1, this.white);
    this.flat(this.beams, this.beamN++, x, y, z, 1, 1, "#ffb52e");
  }
  ring(x: number, z: number, r: number, color: string): void { this.flat(this.rings, this.ringN++, x, this.height(x, z) + 0.07, z, r, r, color); }
  tile(x: number, z: number, color: string): void { this.flat(this.pads, this.padN++, x, this.height(x, z) + 0.12, z, 1, 1, color); }
  private flat(im: THREE.InstancedMesh, i: number, x: number, y: number, z: number, sx: number, sz: number, color: string): void {
    if (i >= im.instanceMatrix.count) return;
    this.mat4.makeScale(sx, 1, sz).setPosition(x, y, z);
    im.setMatrixAt(i, this.mat4);
    im.setColorAt(i, new THREE.Color(color));
  }
  bar(x: number, y: number, z: number, w: number, frac: number, kind: number): void {
    if (this.barN >= 300) return;
    const g = this.bars.geometry;
    (g.getAttribute("iPos") as THREE.BufferAttribute).setXYZW(this.barN, x, this.height(x, z) + y, z, w);
    (g.getAttribute("iBar") as THREE.BufferAttribute).setXY(this.barN++, frac, kind);
  }

  // ---------- Effekte ----------
  puff(x: number, y: number, z: number, o: Partial<Puff>): void {
    if (this.puffs.length >= MAXP) return;
    this.puffs.push({ x, y, z, vx: 0, vy: 0, vz: 0, life: 0, max: 1, size: 0.2, grow: 0, r: 1, g: 1, b: 1, a: 0.8, ...o });
  }
  burst(x: number, z: number, n: number, color: [number, number, number], power = 1, y0 = 0.4): void {
    const y = this.height(x, z) + y0;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * 6.28, v = (0.6 + Math.random()) * power;
      this.puff(x, y, z, { vx: Math.cos(a) * v, vz: Math.sin(a) * v, vy: 1.2 * power * (0.5 + Math.random()), max: 0.5 + Math.random() * 0.5, size: 0.1 + Math.random() * 0.14 * power, r: color[0], g: color[1], b: color[2], a: 0.9 });
    }
  }
  smoke(x: number, y: number, z: number, dark = false): void {
    const c = dark ? 0.35 : 0.88;
    this.puff(x, y, z, { vx: 0.25 + Math.random() * 0.12, vz: -0.1, vy: 0.55, max: 2.6, size: 0.24, grow: 0.3, r: c, g: c, b: c + 0.04, a: 0.4 });
  }
  shoot(x0: number, z0: number, x1: number, z1: number, kind: number, dur: number, fromY = 0.7): void {
    if (this.shots.length > 260) return;
    this.shots.push({ x0, y0: this.height(x0, z0) + fromY, z0, x1, y1: this.height(x1, z1) + 0.5, z1, t: 0, dur, kind });
  }
  fly(a: number): void { this.flight = { t: 0, a }; }
  onImpact: (x: number, z: number, kind: number) => void = () => {};

  private effects(dt: number): void {
    this.arrow.begin(); this.ball.begin(); this.sleigh.begin();
    this.shots = this.shots.filter((s) => {
      s.t += dt;
      const p = s.t / s.dur;
      if (p >= 1) {
        if (s.kind) { this.burst(s.x1, s.z1, 22, [0.96, 0.98, 1], 1.9); this.shake = Math.max(this.shake, 0.12); }
        this.onImpact(s.x1, s.z1, s.kind);
        return false;
      }
      const d = Math.hypot(s.x1 - s.x0, s.z1 - s.z0), arc = s.kind ? d * 0.45 : d * 0.12;
      const x = s.x0 + (s.x1 - s.x0) * p, z = s.z0 + (s.z1 - s.z0) * p, y = s.y0 + (s.y1 - s.y0) * p + Math.sin(p * Math.PI) * arc;
      if (s.kind) { this.ball.add(x, y, z, p * 5, 1.2, this.white); if (Math.random() < 0.5) this.puff(x, y, z, { max: 0.5, size: 0.14, a: 0.6 }); }
      else this.arrow.add(x, y, z, -Math.atan2(s.z1 - s.z0, s.x1 - s.x0), 1.1, this.white, 0, 0, -1, 0, 1.1, Math.atan2(Math.cos(p * Math.PI) * arc * Math.PI + s.y1 - s.y0, d));
      return true;
    });
    if (this.flight) {
      const f = this.flight, c = this.size / 2, L = this.size * 0.85;
      f.t += dt / 9;
      const s = (f.t - 0.5) * 2 * L, x = c + Math.cos(f.a) * s, z = c + Math.sin(f.a) * s, y = 6.5 + Math.sin(f.t * 9) * 0.5 + (f.t - 0.5) ** 2 * 12;
      this.sleigh.add(x, y, z, -f.a, 1.35, this.white, 0, 0, -1, 0, 1.35, Math.cos(f.t * 9) * 0.08);
      for (let k = 0; k < 2; k++) this.puff(x - Math.cos(f.a) * 2.4 + Math.random() - 0.5, y + 0.4, z - Math.sin(f.a) * 2.4 + Math.random() - 0.5, { vy: -0.5, max: 1.4, size: 0.13, r: 1, g: 0.85, b: 0.4, a: 1 });
      if (f.t >= 1) this.flight = null;
    }
    this.arrow.end(); this.ball.end(); this.sleigh.end();

    const pos = this.pGeo.getAttribute("position") as THREE.BufferAttribute, col = this.pGeo.getAttribute("aCol") as THREE.BufferAttribute, sz = this.pGeo.getAttribute("aSize") as THREE.BufferAttribute;
    let n = 0;
    this.puffs = this.puffs.filter((p) => (p.life += dt) < p.max);
    for (const p of this.puffs) {
      p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
      if (!p.grow) p.vy -= 3.2 * dt;
      p.size += p.grow * dt;
      const k = p.life / p.max;
      pos.setXYZ(n, p.x, p.y, p.z); col.setXYZW(n, p.r, p.g, p.b, p.a * (1 - k * k)); sz.setX(n++, p.size);
    }
    this.pGeo.setDrawRange(0, n);
    pos.needsUpdate = col.needsUpdate = sz.needsUpdate = true;
  }

  // ---------- Kamera ----------
  clampTarget(): void {
    const m = 3;
    this.target.x = Math.max(m, Math.min(this.size - m, this.target.x));
    this.target.z = Math.max(m, Math.min(this.size - m, this.target.z));
    this.dist = Math.max(11, Math.min(46, this.dist));
  }
  placeCamera(): void {
    this.clampTarget();
    const t = this.target, pitch = 0.86 + Math.min(0.12, (this.dist - 11) * 0.004), d = this.dist;
    const y = this.height(t.x, t.z) * 0.3;
    const sx = (Math.random() - 0.5) * this.shake, sy = (Math.random() - 0.5) * this.shake;
    this.camera.position.set(t.x + Math.sin(this.yaw) * Math.cos(pitch) * d + sx, y + Math.sin(pitch) * d + sy, t.z + Math.cos(this.yaw) * Math.cos(pitch) * d);
    this.camera.lookAt(t.x + sx, y + sy, t.z);
    this.camera.updateMatrixWorld();
    const r = Math.min(34, d * 0.72 + 3), sun = this.sun, sc = sun.shadow.camera;
    // Schattenkamera auf ein Raster rasten lassen, sonst flimmern die Kanten
    const g = (r * 2) / 2048 * 8, gx = Math.round(t.x / g) * g, gz = Math.round(t.z / g) * g;
    sun.target.position.set(gx, 0, gz);
    sun.position.set(gx - 24, 30, gz + 9);
    sc.left = -r; sc.right = r; sc.top = r; sc.bottom = -r; sc.near = 4; sc.far = 80;
    sc.updateProjectionMatrix();
  }
  private ray = new THREE.Raycaster();
  /** Bildschirmpunkt (CSS-Pixel) → Kartenposition */
  ground(px: number, py: number): { x: number; y: number } {
    const w = this.canvas.clientWidth, h = this.canvas.clientHeight;
    this.ray.setFromCamera(new THREE.Vector2((px / w) * 2 - 1, 1 - (py / h) * 2), this.camera);
    const o = this.ray.ray.origin, d = this.ray.ray.direction;
    let y = 0.5, x = 0, z = 0;
    for (let i = 0; i < 4; i++) { const t = (y - o.y) / d.y; x = o.x + d.x * t; z = o.z + d.z * t; y = this.height(x, z); }
    return { x, y: z };
  }
  private v3 = new THREE.Vector3();
  screen(x: number, y: number, z: number): { x: number; y: number } {
    this.v3.set(x, this.height(x, z) + y, z).project(this.camera);
    return { x: ((this.v3.x + 1) / 2) * this.canvas.clientWidth, y: ((1 - this.v3.y) / 2) * this.canvas.clientHeight };
  }
  /** Kamera so verschieben, dass der Finger an derselben Stelle der Karte bleibt */
  pan(fromX: number, fromY: number, toX: number, toY: number): void {
    const a = this.ground(fromX, fromY), b = this.ground(toX, toY);
    this.target.x += a.x - b.x; this.target.z += a.y - b.y;
    this.placeCamera();
  }

  resize(): void {
    const w = this.canvas.clientWidth, h = this.canvas.clientHeight;
    if (!w || !h) return;
    const ratio = Math.min(devicePixelRatio || 1, [1, 1.4, 2][this.quality]);
    this.renderer.setPixelRatio(ratio);
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    // Hochformat: weiter öffnen, damit genug Karte sichtbar bleibt
    this.camera.fov = w < h ? 44 : 32;
    this.camera.updateProjectionMatrix();
    const s = (h * ratio) / (2 * Math.tan((this.camera.fov * Math.PI) / 360));
    for (const o of [this.snow, this.scene.getObjectByName("puffs") as THREE.Points]) (o.material as THREE.ShaderMaterial).uniforms.uScale.value = s;
    this.nodesDirty = true;
  }
  setQuality(q: number): void {
    this.quality = q;
    const on = q > 0;
    if (this.sun.castShadow !== on) this.sun.castShadow = on;
    const s = q > 1 ? 2048 : 1024;
    if (this.sun.shadow.mapSize.x !== s) { this.sun.shadow.mapSize.set(s, s); this.sun.shadow.map?.dispose(); this.sun.shadow.map = null; }
    this.resize();
  }

  render(dt: number): void {
    this.time += dt;
    this.u.uTime.value = this.time;
    this.shake = Math.max(0, this.shake - dt * 0.5);
    this.fillNodes();
    for (const k in this.units) this.units[k as UnitType].end();
    for (const k in this.buildings) this.buildings[k].end();
    this.scaf.end(); this.gift.end();
    for (const [im, n] of [[this.rings, this.ringN], [this.pads, this.padN], [this.beams, this.beamN]] as [THREE.InstancedMesh, number][]) {
      im.count = Math.min(n, im.instanceMatrix.count); im.visible = n > 0;
      if (n) { im.instanceMatrix.needsUpdate = true; im.instanceColor!.needsUpdate = true; }
    }
    const g = this.bars.geometry;
    g.instanceCount = this.barN;
    this.bars.visible = this.barN > 0;
    g.getAttribute("iPos").needsUpdate = true; g.getAttribute("iBar").needsUpdate = true;
    this.effects(dt);
    this.placeCamera();
    this.renderer.render(this.scene, this.camera);
  }

  /** Kleine Bilder der Modelle für Knöpfe und Menüs */
  portraits(team: number): Record<string, string> {
    const out: Record<string, string> = {}, S = 144, old = this.u.uFogOn.value;
    const sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(24, 1, 0.1, 60);
    sc.add(new THREE.HemisphereLight("#dbe8ff", "#9c8f9f", 2));
    const l = new THREE.DirectionalLight("#ffe2ba", 3); l.position.set(1, 4, 5); sc.add(l);
    this.u.uFogOn.value = 0;
    this.renderer.setPixelRatio(1); this.renderer.setSize(S, S, false);
    this.renderer.setClearColor(0, 0);
    const shot = (key: string, geo: THREE.BufferGeometry, mat: THREE.Material, h: number, w: number, ry: number, code = 0) => {
      const b = new Batch(geo, 1, mat, null);
      b.begin(); b.add(0, 0, 0, ry, 1, this.teams[team], mat === this.bMat ? 1 : 0, 0, -1, code); b.end();
      sc.add(b.mesh);
      const r = Math.max(h, w * 1.05) * 0.5;
      cam.position.set(0, h * 0.5 + r * 2.0, r * 4.7); cam.lookAt(0, h * 0.47, 0);
      this.renderer.render(sc, cam);
      out[key] = this.canvas.toDataURL("image/png");
      sc.remove(b.mesh); b.mesh.dispose();
    };
    const heads: Record<UnitType, [number, number]> = { villager: [1.35, 0.9], scout: [1.8, 1.4], spear: [1.35, 1.2], archer: [1.3, 0.9], knight: [1.75, 1.6], catapult: [1.3, 1.7] };
    for (const t in heads) shot(t, unitModel(t as UnitType).build(), this.uMat, heads[t as UnitType][0], heads[t as UnitType][1], -0.75, t === "villager" ? 3 : 0);
    for (const t of Object.keys(BUILDINGS) as BuildingType[]) shot(t, buildingModel(t, 2).build(), this.bMat, BUILDING_HEIGHT[t], BUILDINGS[t].size * 1.1, -0.6);
    shot("gift", giftModel().build(), this.uMat, 0.9, 0.9, 0.5);
    shot("food", bushModel().build(), this.uMat, 0.65, 0.85, 0.4);
    shot("wood", treeModel(0).build(), this.uMat, 2, 1.1, 0);
    shot("gold", mineModel().build(), this.uMat, 0.7, 0.95, 0.3);
    this.u.uFogOn.value = old;
    this.resize();
    return out;
  }
}
