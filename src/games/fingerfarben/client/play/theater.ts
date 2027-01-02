// client/play/theater.ts — Die Bühne: Das gemalte Bild klappt auf, füllt den ganzen Schirm und bleibt zum Spielen offen
import { AmbientLight, BufferAttribute, BufferGeometry, CanvasTexture, Color, DataTexture, DirectionalLight, DoubleSide, Float32BufferAttribute, Group, HemisphereLight, LinearFilter, LinearMipmapLinearFilter, Mesh, MeshBasicMaterial, MeshLambertMaterial, MirroredRepeatWrapping, type Object3D, BasicShadowMap, type Material, PerspectiveCamera, Plane, PlaneGeometry, Raycaster, Scene, ShaderChunk, SRGBColorSpace, type Texture, Vector2, Vector3, WebGLRenderer, WebGLRenderTarget } from "three";
import { H, W, type SheetId } from "../../shared";
import { PICTURES } from "../pictures";
import { bounds, card, half, INK, inkSheet, lines, ribbon, SHEET, shape, top, type Box, type P2 } from "./cut";
import { NUDGE, slower } from "./glide";
import type { Act, Piece, Play, Script } from "./script";
import { skin } from "./skin";
import * as sound from "../sound";
import { Thing } from "./thing";
import { Trail } from "./trail";

// Weiche Schatten selbst gerechnet: Der Tiefenvergleich in der Grafikeinheit liefert nicht auf jedem Apple-Chip dasselbe
ShaderChunk.shadowmap_pars_fragment = ShaderChunk.shadowmap_pars_fragment.replace(/float depth = textureLod\( shadowMap, shadowCoord\.xy, 0\.0 \)\.r;[\s\S]*?#endif/, `
  float turn = fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( 0.06711056, 0.00583715 ) ) ) ) * 6.2831853;
  shadow = 0.0;
  for ( int i = 0; i < 10; i ++ ) {
    float at = float( i ) * 2.3999632 + turn;
    shadow += step( shadowCoord.z, textureLod( shadowMap, shadowCoord.xy + vec2( cos( at ), sin( at ) ) * sqrt( ( float( i ) + 0.5 ) * 0.1 ) * shadowRadius / shadowMapSize, 0.0 ).r );
  }
  shadow *= 0.1;`);

/** Höhe des Bodens */
export const GROUND = -505;
/** Von so vielen Blättern bleiben die ausgeschnittenen Formen liegen, je etwa 2,5 MB. Neu schneiden dauert nur wenige Bilder lang. */
const KEEP = 12;
const { sin, PI, min, max, abs } = Math;
export const lim = (v: number, a = 0, b = 1): number => min(b, max(a, v));
export const mix = (a: number, b: number, t: number): number => a + (b - a) * t;
export const ease = (v: number): number => { const u = lim(v); return u * u * (3 - 2 * u); };
/** Erst zittern die Linien, dann geht alles auf einmal auf */
const OPEN = [0.5, 1.35], START = 0.8, SHUT = 0.8;
/** So lange ist Ruhe, bis von selbst etwas Kleines geschieht */
const QUIET = 8;
type Cloth = { box: Box; map: Texture; ink: Texture; layers: { d: string; own: boolean }[]; back: boolean; /** Nummer der Fläche, -1: Hintergrund */ region: number; /** Prüfsumme der Farbe, aus der die Haut geschnitten ist */ sum: number };
type Cut = { face: BufferGeometry; edge: BufferGeometry };
type Made = { sheet: SheetId; script: Script; cloth: Map<string, Cloth>; cuts: Map<string, Cut>; ready: boolean; /** schon einmal gezeichnet */ seen: boolean };
type Skin = Mesh<BufferGeometry, MeshLambertMaterial>;

export class Theater {
  readonly view = document.createElement("canvas");
  private gl: WebGLRenderer | null = null;
  private readonly scene = new Scene();
  private readonly cam = new PerspectiveCamera(26, 1, 200, 14000);
  private readonly world = new Group();
  private readonly flat = new AmbientLight(0xffffff);
  private readonly air = new HemisphereLight("#ffffff", "#ecd3cf", 0);
  private readonly key = new DirectionalLight("#fffaf0", 0);
  /** Was von Himmel und Boden zu sehen ist: erst nur das Blatt, dann alles */
  private readonly paper = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([x, y]) => new Plane(new Vector3(x, y, 0), 800));
  private made: Made | null = null;
  private land: { ridge?: Group; floor?: Skin; lip?: Skin; sky?: Skin } = {};
  readonly things: Thing[] = [];
  private play: Play | null = null;
  private act: Act | null = null;
  private began = 0; private last = 0; private shut = 0; private quiet = 0;
  /** Sekunden seit dem Aufklappen und seit dem letzten Bild */
  t = 0; dt = 0;
  private f = 0; private panX = 0; private shakeBy = 0;
  private wide = 800; private dist = 2500; private tall = 1150;
  private sharp = 2; private slow = 0;
  /** Lage des Blatts auf dem Schirm */
  private desk = { x: 0, y: 0, w: 1, h: 1 };
  private readonly ray = new Raycaster();
  /** true, sobald der Film zu Ende ist und frei gespielt wird */
  open = false;
  /** Nur zum Prüfen: steht still, bis jemand step() ruft */
  halt = false;
  onOpen: (() => void) | null = null;

  constructor(private readonly find: (id: SheetId) => Script | undefined) {
    this.key.position.set(-1000, 2100, 1700);
    this.key.castShadow = true;
    const q = this.key.shadow;
    q.mapSize.set(2048, 2048); q.radius = 5; q.bias = -0.0006; q.normalBias = 5;
    Object.assign(q.camera, { left: -1900, right: 1900, top: 1500, bottom: -1500, near: 300, far: 6000 });
    this.scene.add(this.world, this.flat, this.air, this.key, this.key.target);
    this.view.hidden = true;
  }
  get running(): boolean { return this.began > 0 && !this.shut; }
  get shown(): boolean { return this.began > 0; }

  // ---------- Aufbauen ----------
  private paths(sheet: SheetId, p: Piece): string[] {
    const pic = PICTURES[sheet];
    if (p.dark !== undefined) return [pic.black![p.dark]];
    if (p.line !== undefined) { const all = ribbon(pic.ink![p.line]); return p.bit ? p.bit.map((i) => all[i]) : all; }
    const all = (p.areas ?? []).map((i) => pic.areas[i]);
    if (p.half) return all.map((d) => half(d, p.pivot[0], p.half!));
    return p.part ? all.flatMap((d) => { const q = d.split(/(?=M)/); return p.part === "first" ? q.slice(0, 1) : q.slice(1); }) : all;
  }
  /** Formen und Linien vorab ausschneiden, sobald das Blatt offen ist: dann geht es nach dem Zauberstab sofort los */
  prepare(sheet: SheetId): boolean {
    if (this.made?.sheet === sheet && this.made.ready) return true;
    if (!this.find(sheet)) return false;
    if (!this.plan || this.made?.sheet !== sheet) this.plan = this.planning(sheet);
    for (let n = 0; n < 1000 && !this.plan.next().done; n++);
    this.plan = null;
    return Boolean(this.made?.ready);
  }
  private snip(sheet: SheetId, p: Piece, old?: Cut): { paths: string[]; inky: boolean; box: Box; cut: Cut } | null {
    const paths = this.paths(sheet, p), inky = p.dark !== undefined || p.line !== undefined;
    if (!paths.length) return null;
    const b = bounds(paths, 16), x = Math.floor(b.x), y = Math.floor(b.y), box = { x, y, w: Math.ceil(b.x + b.w) - x, h: Math.ceil(b.y + b.h) - y };
    return { paths, inky, box, cut: old ?? card(paths, { box, pivot: p.pivot, thick: p.thick ?? 40, step: p.step ?? (inky ? 3 : 6), grow: inky ? 0 : 6 }) };
  }
  /** Einmal ausgeschnittene Formen bleiben liegen, sie hängen nicht von der Farbe ab */
  private readonly shapes = new Map<SheetId, Made["cuts"]>();
  /** Nichts mehr zu tun? Dann schon einmal die Formen der anderen Bilder ausschneiden. */
  private cutAll = false;
  ahead(list: Iterable<SheetId>): void {
    if (this.shown || this.cutAll) return;
    for (const sheet of list) {
      if (this.shapes.size >= KEEP && !this.shapes.has(sheet)) break;
      const script = this.find(sheet); if (!script) continue;
      let kept = this.shapes.get(sheet);
      if (!kept) this.shapes.set(sheet, kept = new Map());
      for (const [name, p] of Object.entries(script.pieces)) if (!kept.has(name)) { const c = this.snip(sheet, p); if (c) { kept.set(name, c.cut); return; } }
    }
    this.cutAll = true;
  }
  private plan: Generator<void, void, void> | null = null;
  private *planning(sheet: SheetId): Generator<void, void, void> {
    const script = this.find(sheet)!;
    if (!this.lit()) return;
    this.clear(); this.forget();
    // Das zuletzt benutzte Blatt steht hinten, das am längsten unbenutzte räumt seinen Platz
    const kept: Made["cuts"] = this.shapes.get(sheet) ?? new Map();
    this.shapes.delete(sheet); this.shapes.set(sheet, kept);
    for (const [old, cut] of this.shapes) { if (this.shapes.size <= KEEP) break; for (const c of cut.values()) { c.face.dispose(); c.edge.dispose(); } this.shapes.delete(old); }
    const pic = PICTURES[sheet], cloth = new Map<string, Cloth>(), cuts: Made["cuts"] = new Map(), made: Made = this.made = { sheet, script, cloth, cuts, ready: false, seen: false };
    yield;
    const weave = (name: string, own: number[], paths: string[] | null, p: { ink?: number[]; black?: number[]; pen?: number }, box: Box, back = false) => {
      const from = own.length ? min(...own) : 0, layers = pic.areas.slice(from).map((d, i) => ({ d, own: own.includes(i + from) }));
      if (paths) for (const q of layers) if (q.own) q.d = paths.join("");
      const ink = new CanvasTexture(inkSheet({ pen: p.pen, areas: paths ?? own.map((i) => pic.areas[i]), ink: p.ink?.map((i) => pic.ink![i]), black: p.black?.map((i) => pic.black![i]) }, box));
      ink.flipY = false; ink.anisotropy = 8;
      const map = new DataTexture(new Uint8Array(4), 1, 1);
      map.colorSpace = SRGBColorSpace;
      cloth.set(name, { box, map, ink, layers, back, region: own.length ? from : -1, sum: NaN });
    };
    for (const [name, p] of Object.entries(script.pieces)) {
      const c = this.snip(sheet, p, kept.get(name));
      if (!c) continue;
      if (!c.inky) weave(name, p.areas!, p.part ? c.paths : null, p, c.box);
      kept.set(name, c.cut); cuts.set(name, c.cut);
      yield;
    }
    weave("sky", [], [], {}, SHEET, true);
    if (script.land && script.land.ridge >= 0) {
      const { ridge, floor, marks = [] } = script.land, strip = (i: number): Box => { const y = Math.floor(bounds([pic.areas[i]]).y - 16); return { x: 0, y, w: W, h: H - y }; };
      weave("ridge", [ridge], null, {}, strip(ridge));
      if (floor !== ridge) weave("floor", [floor, ...marks], null, {}, strip(floor));
      const b = cloth.get("ridge")!.box, one = top(pic.areas[ridge])!, long: P2[] = [];
      for (let k = -2; k <= 2; k++) for (const [x, y] of k % 2 ? [...one].reverse() : one) long.push([(k + (k % 2 ? 1 - x / W : x / W)) * W, y]);
      const cut = card([shape([...long, [3 * W, H], [-2 * W, H]])], { box: b, pivot: [800, 600], thick: 60, step: 14 });
      // Wo sich die gespiegelten Hügel treffen, wäre eine Kerbe: auf der Bühne wird sie rund
      const slope = (one[3][1] - one[0][1]) / max(1, one[3][0] - one[0][0]), slopeR = (one[one.length - 4][1] - one[one.length - 1][1]) / max(1, one[one.length - 1][0] - one[one.length - 4][0]);
      for (const g of [cut.face, cut.edge]) {
        const p = g.attributes.position, m = new Float32Array(p.count * 3), R = 260;
        for (let i = 0; i < p.count; i++) { const u = (p.getX(i) + 800) / W, n = Math.round(u), d = abs(u - n) * W; if (d < R) m[i * 3 + 1] = -(n % 2 ? slopeR : slope) * (R - d) ** 2 / (2 * R) * lim((p.getY(i) - GROUND) / 100); }
        g.morphAttributes.position = [new BufferAttribute(m, 3)]; g.morphTargetsRelative = true;
      }
      cuts.set("ridge", cut);
    }
    made.ready = true;
  }
  private lit(): boolean {
    try { if (!this.gl) { this.gl = new WebGLRenderer({ canvas: this.view, antialias: true, alpha: true, powerPreference: "high-performance" }); this.gl.localClippingEnabled = true; this.gl.shadowMap.enabled = true; this.gl.shadowMap.type = BasicShadowMap; } } catch { return false; }
    return true;
  }
  /** Die Grafikeinheit übersetzt ihre Programme beim ersten Gebrauch, das dauert am längsten. Darum gleich nach dem Start einmal alle Sorten von Farbe zeigen, unsichtbar und nebenher. Sie bleiben liegen, dann bleiben auch die Programme. */
  private heat: "cold" | "busy" | "warm" = "cold";
  private samples: Group | null = null;
  warm(): void {
    if (this.heat !== "cold" || this.shown || !this.lit()) return;
    this.heat = "busy";
    const map = new DataTexture(new Uint8Array(4).fill(255), 1, 1), c: Cloth = { box: SHEET, map, ink: map, layers: [], back: false, region: -1, sum: 0 }, all = this.samples = new Group();
    map.colorSpace = SRGBColorSpace; map.needsUpdate = true;
    const show = (m: MeshLambertMaterial, morph = false, sheer = false) => {
      const g = new PlaneGeometry(40, 40);
      if (morph) { g.morphAttributes.position = [new BufferAttribute(new Float32Array(12), 3)]; g.morphTargetsRelative = true; }
      if (sheer) Object.assign(m, { transparent: true, opacity: 0.8, depthWrite: false });
      const o = this.skinned(g, m); o.frustumCulled = false; o.updateMorphTargets(); all.add(o);
    };
    for (const wide of [true, false]) for (const extra of [false, true]) { show(this.tint(c, this.still, wide), wide && extra, !wide && extra); show(this.edge(c, wide), wide && extra, !wide && extra); }
    show(this.plain()); show(this.plain(), false, true);
    for (const o of [new Mesh(new PlaneGeometry(40, 40), this.haze(new Color("#fff"))), ...[true, false].map((flat) => new Trail(flat, 1, new Color("#fff")).mesh)]) { o.frustumCulled = false; all.add(o); }
    this.scene.add(all);
    const gl = this.gl!;
    gl.compileAsync(this.scene, this.cam).catch(() => {}).then(() => { this.heat = "warm"; this.proved = false; });
    all.removeFromParent();
  }
  /** Wurde schon geprüft, ob die Schatten stimmen? */
  private proved = false;
  /** Erstes echtes Zeichnen: legt Schattenbild und Texturen an */
  private first(): void {
    if (this.proved) return;
    this.proved = true;
    this.proof();
    if (this.samples) { this.scene.add(this.samples); this.gl!.render(this.scene, this.cam); this.samples.removeFromParent(); }
  }
  /** Kommen die Schatten auf diesem Gerät richtig heraus? Eine leere Wand muss mit und ohne gleich hell sein, sonst lieber keine. */
  private proof(): void {
    const gl = this.gl!, s = new Scene(), wall = new Mesh(new PlaneGeometry(3000, 2400), new MeshLambertMaterial()), sun = this.key.clone(), to = new WebGLRenderTarget(8, 8), cam = new PerspectiveCamera(26, 1, 200, 14000), px = new Uint8Array(4);
    sun.intensity = 2; sun.castShadow = true; wall.receiveShadow = wall.castShadow = true; wall.position.z = -700; cam.position.z = 2500;
    s.add(wall, sun, sun.target);
    const look = () => { gl.setRenderTarget(to); gl.render(s, cam); gl.readRenderTargetPixels(to, 4, 4, 1, 1, px); gl.setRenderTarget(null); return px[0]; };
    const a = look();
    sun.castShadow = false;
    const b = look();
    if (a < b * 0.92) { this.key.castShadow = false; console.warn("Bühne ohne Schatten", a, b); }
    sun.shadow.map?.dispose(); to.dispose(); wall.geometry.dispose(); wall.material.dispose();
  }
  /** Prüfsumme der Farbe in einem Ausschnitt */
  private sum(px: Uint32Array, { x, y, w, h }: Box): number {
    let v = 7;
    for (let j = max(0, y | 0), e = min(H, y + h); j < e; j += 5) for (let i = max(0, x | 0) + j % 4, q = min(W, x + w); i < q; i += 4) v = Math.imul(v, 31) + px[j * W + i] | 0;
    return v;
  }
  /** Ein Teil neu bemalen, falls sich dort etwas geändert hat */
  private dress(name: string, c: Cloth, paint: Uint8ClampedArray, ms = Infinity): boolean {
    const sum = this.sum(new Uint32Array(paint.buffer, paint.byteOffset, W * H), c.box);
    if (sum === c.sum) return false;
    const under = c.back || c.box.w >= W ? this.veil?.(c.region, ms) : null;
    if (under === undefined && this.veil) return true;
    const img = skin(paint, c.layers, c.box, c.back, under), wide = name === "sky" || name === "ridge" || name === "floor", old = c.map;
    const t = new DataTexture(new Uint8Array(img.data.buffer), img.width, img.height);
    t.colorSpace = SRGBColorSpace; t.generateMipmaps = true; t.minFilter = LinearMipmapLinearFilter; t.magFilter = LinearFilter; t.anisotropy = 8; t.needsUpdate = true;
    if (wide) for (const q of [t, c.ink]) q.wrapS = q.wrapT = MirroredRepeatWrapping;
    c.map = t; c.sum = sum;
    old.dispose();
    return true;
  }
  /** Was hinter den Figuren wirklich gemalt ist (Paper.under) */
  veil: ((region: number, ms: number) => Uint8ClampedArray | null | undefined) | null = null;
  private round: { paint: Uint8ClampedArray; left: string[]; v: number } | null = null;
  private done = -1;
  /** In Ruhe vorarbeiten, immer nur ein kleines Stück: ausschneiden, bemalen, einmal unsichtbar zeichnen. Dann geht es nach dem Zauberstab sofort los. v: Stand des Blatts. */
  idle(sheet: SheetId, v: number, paint: () => Uint8ClampedArray): void {
    if (this.shown || !this.find(sheet)) return;
    if (this.heat === "busy") { if (this.made?.sheet === sheet && this.made.ready) return; } else if (!this.proved && this.lit()) { this.first(); return; }
    if (this.made?.sheet !== sheet || !this.made.ready) {
      if (!this.plan || (this.made && this.made.sheet !== sheet && this.made.ready === false)) this.plan = this.planning(sheet);
      if (this.plan.next().done) { this.plan = null; this.done = -1; }
      this.round = null;
      return;
    }
    if (this.done === v) return;
    if (!this.round || this.round.v !== v) { this.round = { paint: paint(), left: [...this.made.cloth.keys()], v }; return; }
    for (let n; (n = this.round.left.pop());) { const c = this.made.cloth.get(n)!; if (this.dress(n, c, this.round.paint, 7)) { if (c.sum !== this.sum(new Uint32Array(this.round.paint.buffer, this.round.paint.byteOffset, W * H), c.box)) this.round.left.push(n); else this.gl!.initTexture(c.map); return; } }
    if (!this.made.seen) { this.raise(sheet, this.round.paint); this.gl!.render(this.scene, this.cam); this.tidy(); this.clear(); this.made.seen = true; return; }
    this.done = v; this.round = null;
  }
  /** Alles fertig, es kann sofort losgehen */
  ripe(sheet: SheetId, v: number): boolean { return this.made?.sheet === sheet && this.made.seen && this.done === v; }
  private forget(): void {
    this.round = null; this.done = -1;
    const m = this.made;
    if (!m) return;
    for (const c of m.cloth.values()) { c.map.dispose(); c.ink.dispose(); }
    for (const c of m.cuts.values()) { c.face.dispose(); c.edge.dispose(); }
    this.made = null;
  }
  private tint(c: Cloth, wob: { value: Vector3 }, wide: boolean): MeshLambertMaterial {
    const m = new MeshLambertMaterial({ side: DoubleSide, map: c.map, emissive: 0, emissiveMap: wide ? null : c.map, clippingPlanes: wide ? this.paper : null });
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, { ink: { value: c.ink }, wob, inkCol: { value: new Color(INK) } });
      s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nuniform sampler2D ink; uniform vec3 wob, inkCol;")
        .replace("#include <map_fragment>", "#include <map_fragment>\ndiffuseColor.rgb = mix(diffuseColor.rgb, inkCol, dot(texture2D(ink, vMapUv).rgb, wob) * .96);");
    };
    return m;
  }
  private skinned(g: BufferGeometry, m: MeshLambertMaterial): Skin { const o = new Mesh(g, m); o.castShadow = o.receiveShadow = true; return o; }
  private build(name: string, wob: { value: Vector3 }, wide = false): [Skin, Skin] {
    const { cloth, cuts } = this.made!, c = cloth.get(name), k = cuts.get(name)!;
    if (!c) return [this.skinned(k.face, this.plain()), this.skinned(k.edge, this.plain())];
    return [this.skinned(k.face, this.tint(c, wob, wide)), this.skinned(k.edge, this.edge(c, wide))];
  }
  private plain(): MeshLambertMaterial { return new MeshLambertMaterial({ color: INK, side: DoubleSide }); }
  private edge(c: Cloth, wide: boolean): MeshLambertMaterial { return new MeshLambertMaterial({ map: c.map, emissive: 0, emissiveMap: wide ? null : c.map, color: "#cfcac6", side: DoubleSide, clippingPlanes: wide ? this.paper : null }); }
  private still = { value: new Vector3(1, 0, 0) };
  /** Ein Ding aus der Liste. Kopien desselben Teils sind erlaubt. */
  private make(name: string, copy = false, on?: Thing): Thing {
    const p = this.made!.script.pieces[name], parent = on ?? (p.on && !copy ? this.get(p.on) : null), index = p.areas ? max(...p.areas) : 60;
    const t = new Thing(name, p.pivot, p.kind ?? "loose", 1 + index * 0.6, parent, p.deep ?? 0);
    if (!parent) { this.world.add(t.g); t.s = this.made!.script.scale; }
    if (this.made!.cuts.has(name)) { const wob = { value: new Vector3(1, 0, 0) }; t.wob.push(wob); for (const m of this.build(name, wob)) { m.userData.thing = t; t.g.add(m); } const b = bounds(this.paths(this.made!.sheet, p)); t.reach = max(p.pivot[0] - b.x, b.x + b.w - p.pivot[0]); }
    this.things.push(t);
    return t;
  }
  get(name: string): Thing { const t = this.things.find((q) => q.name === name); if (!t) throw new Error(`${name} fehlt`); return t; }
  /** Noch einmal dasselbe Teil. Wächst beim Aufklappen heraus. */
  copy(name: string): Thing { const t = this.make(name, true); t.hidden = true; return t; }
  /** Die ganze Figur noch einmal, mit allen Teilen. get() findet immer das Original. */
  twin(name: string): Record<string, Thing> {
    const all: Record<string, Thing> = { [name]: this.copy(name) };
    for (const [n, p] of Object.entries(this.made!.script.pieces)) if (p.on && all[p.on]) all[n] = this.make(n, true, all[p.on]);
    return all;
  }
  /** Leuchtet in der eigenen Farbe, 0 bis 1 */
  glow(t: Thing, v: number): void { for (const o of t.g.children as Skin[]) if (o.isMesh) { const m = o.material; m.emissive.setScalar(v); } }
  /** Durchscheinend wie eine Seifenblase */
  sheer(t: Thing, v: number): void { for (const o of t.g.children as Skin[]) if (o.isMesh) Object.assign(o.material, { transparent: true, opacity: v, depthWrite: false }); }
  /** Macht aus einer flachen Trommel eine runde, die sich um ihre Achse (a nach b, Blattkoordinaten) dreht. Zurück kommt: wie weit gedreht. */
  drum(t: Thing, a: P2, b: P2, deep = 0.5): (turn: number) => void {
    const box = this.made!.cloth.get(t.name)!.box, outline = lines(this.paths(this.made!.sheet, this.made!.script.pieces[t.name])[0])[0], N = 36, M = 20, len = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / len, uy = (b[1] - a[1]) / len;
    const at = Array.from({ length: N + 1 }, (_, i) => len * (0.006 + 0.988 * (1 - Math.cos(i / N * PI)) / 2)), wide = at.map(() => [0, 0]);
    // Abstand des Umrisses von der Achse, oben und unten
    for (let i = 1; i < outline.length; i++) { const q = (p: P2) => [(p[0] - a[0]) * ux + (p[1] - a[1]) * uy, -(p[0] - a[0]) * uy + (p[1] - a[1]) * ux], [u0, v0] = q(outline[i - 1]), [u1, v1] = q(outline[i]); at.forEach((u, k) => { if (u0 === u1 || (u - u0) * (u - u1) > 0) return; const v = v0 + (v1 - v0) * (u - u0) / (u1 - u0); wide[k][0] = min(wide[k][0], v); wide[k][1] = max(wide[k][1], v); }); }
    const pos: number[] = [], idx: number[] = [], uv = new Float32BufferAttribute(new Float32Array((N + 1) * (M + 1) * 2), 2);
    at.forEach((u, i) => { for (let j = 0; j <= M; j++) { const w = j / M * 2 * PI, mid = (wide[i][0] + wide[i][1]) / 2, r = (wide[i][1] - wide[i][0]) / 2, v = mid + sin(w) * (r - 2); pos.push(a[0] + ux * u - uy * v - t.home[0], t.home[1] - (a[1] + uy * u + ux * v), Math.cos(w) * r * deep); } });
    for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const k = i * (M + 1) + j; idx.push(k, k + 1, k + M + 1, k + 1, k + M + 2, k + M + 1); }
    const g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(pos, 3)); g.setAttribute("uv", uv); g.setIndex(idx); g.computeVertexNormals();
    const m = this.skinned(g, (t.g.children[0] as Skin).material); m.userData.thing = t; t.g.add(m); this.extra.push(m);
    const turn = (by: number) => { at.forEach((u, i) => { for (let j = 0; j <= M; j++) { const mid = (wide[i][0] + wide[i][1]) / 2, v = mid + sin(j / M * 2 * PI + by) * max(0, (wide[i][1] - wide[i][0]) / 2 - 13), k = lim(u, 12, len - 12); uv.setXY(i * (M + 1) + j, (a[0] + ux * k - uy * v - box.x) / box.w, (a[1] + uy * k + ux * v - box.y) / box.h); } }); uv.needsUpdate = true; };
    turn(0);
    return turn;
  }
  /** Macht aus einer Form, die über das ganze Blatt reicht (Wasser), eine biegsame Fläche über die ganze Bühne. Zurück kommt eine Funktion: Sie bekommt für jede Stelle x (Bühne), wie hoch das Wasser dort zusätzlich steht, und gibt die Oberkante zurück. */
  sheet(t: Thing, deep: number): { top: (x: number) => number; shape: (high: (x: number) => number) => void } {
    const box = this.made!.cloth.get(t.name)!.box, edge = top(this.paths(this.made!.sheet, this.made!.script.pieces[t.name])[0])!, N = 150, far = 2400, lip = H - Math.max(...edge.map((p) => p[1])) - 14;
    // Unter dem gemalten Streifen geht das Wasser gespiegelt weiter, ohne die Kante noch einmal zu zeigen
    const rows = [0, 20], from = [0, 20]; while (rows.at(-1)! < deep) { rows.push(rows.at(-1)! + (lip - 20) * 1.5); from.push(from.length % 2 ? 20 : lip); }
    const R = rows.length;
    const fold = (x: number) => { const u = Math.abs(((x + 800) % 3200 + 3200) % 3200); return u > 1600 ? 3200 - u : u; };
    const rest = (x: number) => { const u = fold(x); let i = 1; while (i < edge.length - 1 && edge[i][0] < u) i++; const [x0, y0] = edge[i - 1], [x1, y1] = edge[i]; return mix(y0, y1, lim((u - x0) / (x1 - x0 || 1))); };
    const pos = new Float32BufferAttribute(new Float32Array((N + 1) * R * 3), 3), uv: number[] = [], idx: number[] = [], xs = Array.from({ length: N + 1 }, (_, i) => mix(-far, far, i / N)), base = xs.map((x) => t.home[1] - rest(x));
    xs.forEach((x, i) => rows.forEach((_, j) => { uv.push((lim(fold(x), 4, W - 4) - box.x) / box.w, (rest(x) - 7 + from[j] - box.y) / box.h); pos.setXYZ(i * R + j, x, 0, 0); if (i && j) { const c = i * R + j; idx.push(c - R - 1, c - R, c - 1, c - 1, c - R, c); } }));
    const g = new BufferGeometry(); g.setAttribute("position", pos); g.setAttribute("uv", new Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
    const normal = g.attributes.normal; for (let i = 0; i < normal.count; i++) normal.setXYZ(i, 0, 0.25, 0.97);
    const old = [...t.g.children] as Skin[], m = this.skinned(g, old[0].material); m.frustumCulled = false; m.userData.thing = t; this.extra.push(m);
    // Flach auf dem Blatt ist es noch die ausgeschnittene Form
    t.g.add(m); m.visible = false; this.swap.push({ old, m });
    return { top: (x) => t.y + (t.home[1] - rest(x - t.x)), shape: (high) => { xs.forEach((x, i) => { const y = base[i] + high(x + t.x); rows.forEach((v, j) => pos.setY(i * R + j, y + 7 - v)); }); pos.needsUpdate = true; } };
  }
  /** Ausgeschnittene Form gegen biegsame Fläche, sobald die Bühne aufgeht */
  private readonly swap: { old: Skin[]; m: Skin }[] = [];
  /** Dunkler als gemalt, für das Innere von etwas: 1 = wie gemalt */
  shade(t: Thing, v: number): void { for (const [i, o] of (t.g.children as Skin[]).entries()) if (o.isMesh) o.material.color.setScalar(i % 2 ? v * 0.8 : v); }
  /** Mit dieser Farbe ist das Teil in der Mitte ausgemalt */
  color(name: string): Color {
    const { image: m } = this.made!.cloth.get(name)!.map as unknown as { image: { data: Uint8Array; width: number; height: number } }, c = [0, 0, 0];
    let n = 0;
    for (let j = m.height * 0.3 | 0; j < m.height * 0.7; j += 3) for (let i = m.width * 0.3 | 0; i < m.width * 0.7; i += 3) { const k = (j * m.width + i) * 4; if (m.data[k + 3] < 200) continue; for (let q = 0; q < 3; q++) c[q] += m.data[k + q]; n++; }
    return n ? new Color().setRGB(c[0] / n / 255, c[1] / n / 255, c[2] / n / 255, SRGBColorSpace) : new Color("#fff");
  }
  private soft: DataTexture | null = null;
  /** Ein Lichtschein in der Farbe eines Teils, weich am Rand. r: Halbmesser in Blatteinheiten. Wie hell, sagt beam(). */
  shine(from: string, r: number, on: Thing | null = null): Thing {
    const t = new Thing("schein", [800, 600], "sky", 1, on, 0), c = this.color(from), h = { h: 0, s: 0, l: 0 };
    c.getHSL(h); c.setHSL(h.h, min(1, h.s * 1.25), mix(h.l, 0.72, 0.5));
    const m = new Mesh(new PlaneGeometry(r * 2, r * 2), this.haze(c));
    // Der Schein einer Figur liegt über allem: Der Boden schneidet ihn nicht ab, und er bleibt zu sehen, wenn sie sich umdreht
    m.material.depthTest = !on;
    m.userData.thing = t; t.g.add(m); t.ghost = true; t.reach = r; if (!on) { this.world.add(t.g); t.s = this.made!.script.scale; }
    this.extra.push(m);
    this.things.push(t);
    return t;
  }
  private haze(color: Color): MeshBasicMaterial {
    if (!this.soft) {
      // Aus Zahlen statt von der Zeichenfläche: WebKit verfälscht sonst die Farben der fast durchsichtigen Punkte, und der Schein bekommt bunte Krümel
      const N = 128, px = new Uint8Array(N * N * 4).fill(255), stops = [[0, 1], [0.35, 0.85], [0.6, 0.42], [0.8, 0.13], [1, 0]];
      for (let i = 0; i < N * N; i++) {
        const r = min(1, Math.hypot(i % N - 63.5, (i / N | 0) - 63.5) / 63), k = stops.findIndex(([at]) => r <= at) || 1, [a, u] = stops[k - 1], [b, v] = stops[k];
        px[i * 4 + 3] = Math.round(255 * mix(u, v, (r - a) / (b - a)));
      }
      this.soft = new DataTexture(px, N, N); this.soft.colorSpace = SRGBColorSpace; this.soft.minFilter = this.soft.magFilter = LinearFilter; this.soft.needsUpdate = true;
    }
    return new MeshBasicMaterial({ map: this.soft, color, transparent: true, depthWrite: false, opacity: 0, side: DoubleSide });
  }
  beam(t: Thing, v: number): void { const m = (t.g.children[0] as Mesh).material as MeshBasicMaterial; m.opacity = v; t.g.children[0].visible = v > 0.01; }
  /** Etwas, das eine Geschichte selbst formt (Stiel) */
  grow<T extends { mesh: Object3D; dispose(): void }>(q: T): T { this.world.add(q.mesh); this.grown.push(q); return q; }
  private readonly grown: { mesh: Object3D; dispose(): void }[] = [];
  /** Eine Spur in der Farbe eines Teils. dark: dunkler als gemalt. */
  trail(from: string, flat: boolean, life: number, dark = 1, solid = 0.9): Trail { const q = new Trail(flat, life, this.color(from).multiplyScalar(dark), solid); this.world.add(q.mesh); this.extra.push(q.mesh); return q; }
  /** Was keine ausgeschnittene Form ist und beim Aufräumen ganz weg muss */
  private readonly extra: Mesh<BufferGeometry, Material>[] = [];
  /** Helligkeit der Bühne: 1 = Tag, darunter Nacht */
  day = 1; private sunny = 1;

  private scenery(): void {
    const { cloth, script } = this.made!, sky = new PlaneGeometry(9600, 7200), q = sky.attributes;
    for (let i = 0; i < 4; i++) q.uv.setXY(i, (q.position.getX(i) + 800) / W, (600 - q.position.getY(i)) / H);
    this.land.sky = this.skinned(sky, this.tint(cloth.get("sky")!, this.still, true));
    this.world.add(this.land.sky);
    if (!script.land) return;
    const { band, rows = 9, fold } = script.land, c = cloth.get("floor") ?? cloth.get("ridge") ?? cloth.get("sky")!, b = c.box, u = (x: number) => (x + 800) / W, v = (y: number) => (y - b.y) / b.h;
    this.land.ridge = new Group();
    if (script.land.ridge >= 0) for (const m of this.build("ridge", this.still, true)) { m.updateMorphTargets(); this.land.ridge.add(m); }
    // Der Boden liegt, bemalt mit demselben Stück Blatt
    const pos: number[] = [], uv: number[] = [], idx: number[] = [], [y0, y1] = band;
    for (let i = 0; i <= rows; i++) for (const x of [-4800, 4800]) { pos.push(x, 0, i / rows); uv.push(u(x), v(i % 2 ? y1 : y0)); }
    for (let i = 0; i < rows; i++) { const k = i * 2; idx.push(k, k + 2, k + 1, k + 1, k + 2, k + 3); }
    const g = new BufferGeometry();
    g.setAttribute("position", new Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
    const floor = this.land.floor = this.skinned(g, this.tint(c, this.still, true));
    floor.userData.fold = fold;
    const lip = new PlaneGeometry(9600, 900, 1, 9), l = lip.attributes;
    for (let i = 0; i < 20; i++) l.uv.setXY(i, u(l.position.getX(i)), v((i >> 1) % 2 ? H - 12 : mix(y0, y1, 0.45)));
    this.land.lip = this.skinned(lip, this.tint(c, this.still, true));
    this.world.add(this.land.ridge, floor, this.land.lip);
  }

  /** paint: die Farbe des Blatts ohne Linien. desk: wo das Blatt gerade liegt. */
  start(sheet: SheetId, paint: Uint8ClampedArray, desk: DOMRect): void {
    this.clear();
    if (!this.prepare(sheet)) return;
    this.desk = { x: desk.left + desk.width / 2, y: desk.top + desk.height / 2, w: desk.width, h: desk.height };
    this.raise(sheet, paint);
    this.made!.seen = true;
    this.view.hidden = false;
    // Das erste Bild dauert am längsten (Shader, Texturen), die Uhr läuft erst danach
    this.began = this.last = performance.now();
    this.first(); this.pose(); this.gl!.render(this.scene, this.cam); this.tidy();
    this.began = this.last = performance.now();
  }
  private raise(sheet: SheetId, paint: Uint8ClampedArray): void {
    const { cloth, script } = this.made!;
    for (const [name, c] of cloth) this.dress(name, c, paint);
    this.scenery();
    for (const [name] of Object.entries(script.pieces)) this.make(name);
    this.fit();
    this.play = script.setup(this);
    this.f = 0; this.t = 0; this.quiet = 0; this.open = false; this.act = null; this.panX = 0; this.day = this.sunny = 1; this.finger = this.pull = null; this.held.clear(); this.early.clear();
    this.pose();
  }
  /** Erst wenn die neuen Farben gezeichnet sind, dürfen die alten gehen */
  private tidy(): void { for (const m of this.spare) m.dispose(); this.spare.length = 0; }
  /** Die Farben der letzten Vorstellung bleiben liegen, bis die nächste steht: So muss die Grafikeinheit nichts neu übersetzen */
  private readonly spare: Material[] = [];
  stop(): void {
    if (!this.running) return;
    this.shut = performance.now();
    this.act = null;
    for (const t of this.things) { t.grip = null; t.mode = "rest"; if (t.parent !== t.origin) this.loosen(t); }
  }
  clear(): void {
    for (const t of this.things) t.g.removeFromParent();
    this.world.traverse((o) => { const m = o as Skin; if (m.isMesh) this.spare.push(m.material); });
    for (const t of this.things) t.g.traverse((o) => { const m = o as Skin; if (m.isMesh && !this.spare.includes(m.material)) this.spare.push(m.material); });
    for (const m of [this.land.sky, this.land.floor, this.land.lip]) m?.geometry.dispose();
    for (const m of this.extra) m.geometry.dispose();
    for (const q of this.grown) { q.mesh.removeFromParent(); q.dispose(); }
    this.grown.length = 0;
    this.extra.length = this.swap.length = 0;
    this.world.clear(); this.things.length = 0; this.land = {};
    this.play = this.act = null; this.began = this.shut = 0;
    this.view.hidden = true;
  }

  // ---------- Bild ----------
  private fit(): void {
    const w = this.view.clientWidth || innerWidth, h = this.view.clientHeight || innerHeight, r = min(this.sharp, devicePixelRatio);
    if (this.view.width !== Math.floor(w * r) || this.view.height !== Math.floor(h * r)) { this.gl!.setPixelRatio(r); this.gl!.setSize(w, h, false); }
    this.cam.aspect = w / h;
    this.tall = max(1150, 1180 / this.cam.aspect);
    this.wide = this.tall * this.cam.aspect / 2;
    this.dist = this.tall / 2 / Math.tan(this.cam.fov * PI / 360);
  }
  /** Halbe sichtbare Breite in dieser Tiefe */
  half(z = 0): number { return this.wide * (this.dist - z) / this.dist; }
  /** Oberer Bildrand in dieser Tiefe */
  ceiling(z = 0): number { const k = (this.dist - z) / this.dist; return this.high + this.tall / 2 * (1 - this.shift) * k; }
  private get high(): number { return this.made?.script.land ? 250 : 0; }
  private get shift(): number { return this.made?.script.land ? (this.high - GROUND) / (this.tall / 2) - 0.76 : 0; }
  /** Unterer Rand: der Boden, oder ohne Boden der Bildrand */
  ground(t: Thing): number { return this.play?.floor?.(t) ?? (this.made?.script.land ? GROUND + t.rest * t.s : -this.tall / 2 * (this.dist - t.z) / this.dist + t.rest * t.s + 30); }
  get landed(): boolean { return Boolean(this.made?.script.land); }

  frame(now: number): void {
    if (!this.began || this.halt) return;
    const gap = now - this.last;
    this.last = now;
    if (this.shut && now - this.shut > SHUT * 1000) return this.clear();
    if (gap < 200) { this.slow = max(0, this.slow + (gap > 24 ? 1 : -0.5)); if (this.slow > 45 && this.sharp > 1.2) { this.sharp = max(1.2, this.sharp - 0.4); this.slow = 0; } }
    this.step(min(0.05, gap / 1000), this.shut ? ease((now - this.shut) / 1000 / SHUT) : 0);
  }
  /** Ein Stück Zeit weiter und zeichnen. back: wie weit schon wieder zugeklappt. */
  step(dt: number, back = 0): void {
    this.dt = dt; this.t += dt;
    const opening = ease((this.t - OPEN[0]) / (OPEN[1] - OPEN[0]));
    this.f = opening * (1 - back);
    if (!this.shut) {
      this.hands(dt);
      for (const t of this.things) this.physics(t, dt);
      const p = this.play!, lead = p.lead.root, free = !lead.grip && !this.pull && lead.mode === "rest" && !this.things.some((t) => t.mode === "glide");
      if (this.t >= START && free) {
        if (!this.act && !this.open && this.t < START + 0.2) this.act = p.film();
        if (this.act?.next().done) { this.act = null; this.quiet = 0; }
        if (!this.act) {
          if (!this.open) { this.open = true; this.onOpen?.(); }
          this.quiet = this.pull || this.things.some((t) => t.grip) ? 0 : this.quiet + dt;
          this.act = p.watch?.() ?? (this.quiet > QUIET ? p.idle?.() ?? null : null);
        }
      }
      p.update?.(dt);
    }
    this.fit();
    this.pose();
    this.gl!.render(this.scene, this.cam);
  }
  private pose(): void {
    const { f, t, dt, cam, desk, land } = this, all = t < OPEN[1] && !this.shut, beat = Math.floor(t * 9) % 3;
    for (const { old, m } of this.swap) { m.visible = f > 0.05; for (const o of old) o.visible = !m.visible; }
    for (const q of this.things) { q.show(f, dt, t); q.wobble(all || q.lively > t || q.root.lively > t ? beat : 0); }
    this.still.value.set(+(!all || beat === 0), +(all && beat === 1), +(all && beat === 2));
    const w = this.view.clientWidth || innerWidth, h = this.view.clientHeight || innerHeight;
    // Immer gerade von vorn. Auf der Bühne steht die Kamera etwas höher und füllt den ganzen Schirm.
    const tall = mix(H * h / desk.h, this.tall, f), dist = tall / 2 / Math.tan(cam.fov * PI / 360), reach = f * f * 4200;
    for (const [i, p] of this.paper.entries()) p.constant = (i < 2 ? 802 : 602) + reach;
    if (land.sky) land.sky.position.z = -14 - (this.landed ? 900 : 430) * f;
    if (land.ridge && land.floor && land.lip) {
      const r = land.ridge, z0 = -9 - 720 * f, z1 = -7 + 1500 * f, floor = land.floor;
      r.position.z = z0; r.position.y = -(this.made!.script.land!.sink ?? 0) * f; r.scale.z = max(0.02, f);
      for (const o of r.children as Mesh[]) o.morphTargetInfluences![0] = f;
      floor.visible = Boolean(floor.userData.fold) || f > 0.002; land.lip.visible = f > 0.002;
      if (floor.userData.fold) {
        // Die Straße steht erst wie gemalt und legt sich dann hin
        const y = this.made!.script.land!.band[0];
        floor.rotation.x = PI / 2 * (1 - f); floor.scale.z = mix(H - y, z1 - z0, f); floor.position.set(0, mix(600 - y, GROUND, f), mix(-5, z0, f));
      } else { floor.position.set(0, GROUND, z0); floor.scale.z = max(1, z1 - z0); }
      land.lip.position.set(0, GROUND - 450, z1);
    }
    this.flat.intensity = PI * (1 - f); this.sunny += (this.day - this.sunny) * min(1, dt * 3); this.air.intensity = 1.95 * f * max(0.12, mix(0.5, 1, this.sunny)); this.key.intensity = 2.25 * f * max(0, this.sunny); this.key.shadow.intensity = 0.95 * f;
    // Die Kamera geht ein wenig mit, daran sieht man die Tiefe
    const lead = this.play?.lead.root;
    this.panX += ((lead ? lim(lead.x * 0.16, -130, 130) : 0) - this.panX) * min(1, dt * 4);
    this.shakeBy = max(0, this.shakeBy - dt * 2.2);
    const jog = this.shakeBy ** 2 * 26;
    cam.position.set((this.panX + sin(t * 61) * jog) * f, (this.high + sin(t * 47) * jog) * f, dist);
    cam.updateProjectionMatrix();
    const e = cam.projectionMatrix.elements;
    e[8] = -mix(desk.x / w * 2 - 1, 0, f); e[9] = -mix(1 - desk.y / h * 2, this.shift, f);
    cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
    cam.updateMatrixWorld();
  }
  shake(v = 1): void { this.shakeBy = v; }
  /** Sonne wandert, Schatten auch */
  light(x: number): void { this.key.position.x = lim(-1000 + x, -2200, 2200); }
  /** Ausschnitt fürs Video: erst das Blatt, dann die volle Bühne im gleichen Seitenverhältnis */
  crop(): [number, number, number, number] {
    const { width: w, height: h } = this.view, r = w / (this.view.clientWidth || innerWidth), d = this.desk, cw = min(w, h * W / H), ch = cw * H / W, f = this.f;
    return [mix((d.x - d.w / 2) * r, (w - cw) / 2, f), mix((d.y - d.h / 2) * r, (h - ch) / 2, f), mix(d.w * r, cw, f), mix(d.h * r, ch, f)];
  }

  // ---------- Bewegung ----------
  private physics(t: Thing, dt: number): void {
    t.sqv += (-t.sq * 260 - t.sqv * 13) * dt; t.sq = lim(t.sq + t.sqv * dt, -0.3, 0.4);
    t.walk += (0 - t.walk) * min(1, dt * 7);
    if (t.grip) return;
    if (t.upright) { t.rv += (-t.r * 81 - t.rv * 3.2) * dt; t.r += t.rv * dt; if (t.mode === "fall") this.level(t, this.ground(t)); }
    if (t.parent || t.mode === "rest") return;
    const edge = this.half(t.z) - min(t.reach * t.s, this.half(t.z) * 0.7), floor = this.ground(t);
    if (t.mode === "coast") {
      // Gleitet aus und stößt sanft an den Rändern ab
      t.x += t.vx * dt; t.y += t.vy * dt;
      const top = this.ceiling(t.z) - 120, k = 1 - min(1, dt * 1.1);
      if (abs(t.x) > edge) { t.x = edge * sgn(t.x); t.vx *= -0.7; }
      if (t.y > top || t.y < floor) { t.y = lim(t.y, floor, top); t.vy *= -0.7; }
      t.vx *= k; t.vy *= k;
      if (Math.hypot(t.vx, t.vy) < 30) { t.mode = "rest"; t.vx = t.vy = 0; }
      return;
    }
    if (t.mode === "glide") {
      t.vx = slower(t.vx, dt, t.rolls); t.x += t.vx * dt; t.y = floor;
      if (!t.upright) t.r *= 1 - min(1, dt * 8);
      // Eine halbe Wendung aus der Hand noch zu Ende drehen
      if (sin(t.ry) > 0.01) t.ry += ((Math.cos(t.ry) < 0 ? PI : 0) - t.ry) * min(1, dt * 9);
      // Am Rand prallt es sanft zurück. Wer es halb hinausgeschoben hat, sieht es wieder hereinrollen.
      if (abs(t.x) > edge && t.x * t.vx < 0) t.vx = -sgn(t.x) * max(abs(t.vx), 220);
      else if (abs(t.x) > edge) { const hit = abs(t.vx); t.vx = -sgn(t.x) * max(hit * 0.42, 220); if (hit > 150) { t.plop(min(4, hit / 300)); t.sway(-sgn(t.vx) * min(2, hit / 500)); this.shake(min(0.35, hit / 3500)); sound.blip("thud"); } }
      if (abs(t.vx) < 10) { t.vx = 0; t.mode = "rest"; this.quiet = 0; }
      return;
    }
    if (t.round) t.r -= t.vx * dt / (t.round * t.s);
    if (t.mode === "roll") {
      t.x += t.vx * dt; t.vx *= 1 - min(1, dt * 0.9);
      if (abs(t.x) > edge) { t.x = edge * sgn(t.x); t.vx *= -0.6; }
      if (t.y > floor + 2) t.mode = "fall"; else if (abs(t.vx) < 14) { t.mode = "rest"; t.vx = 0; }
      return;
    }
    if (t.mode === "float") { t.y -= 190 * dt; t.x = lim(t.x + t.vx * dt, -edge, edge); t.vx *= 1 - min(1, dt); t.r = sin(this.t * 2.4) * 0.05; }
    else if (t.mode === "drift") {
      const k = this.t * 3.1 + t.flat * 9;
      t.y -= (120 + abs(Math.cos(k)) * 90) * dt; t.x = lim(t.x + (Math.cos(k) * 190 + t.vx) * dt, -edge, edge); t.vx *= 1 - min(1, dt * 1.2); t.r = sin(k) * 0.5;
    } else {
      const room = t.rolls && t.vx ? max(edge, abs(t.x)) : edge;
      t.vy -= 3400 * dt; t.y += t.vy * dt; t.x = lim(t.x + t.vx * dt, -room, room); t.vx *= 1 - min(1, dt * 1.5);
    }
    if (t.y > floor) return;
    t.y = floor;
    const hit = -t.vy;
    t.plop(min(4.5, hit / 420));
    if (t.mode === "fall" && hit > 700 && t.bounce) { t.vy = hit * t.bounce; return; }
    t.mode = t.round && abs(t.vx) > 20 ? "roll" : t.rolls && abs(t.vx) > NUDGE / 2 ? "glide" : "rest"; t.vy = 0;
    if (t.mode === "rest") t.vx = 0;
    this.play?.landed?.(t);
  }
  private at(px: number, py: number, z: number): Vector3 {
    const w = this.view.clientWidth || innerWidth, h = this.view.clientHeight || innerHeight, r = this.ray;
    r.setFromCamera(new Vector2(px / w * 2 - 1, 1 - py / h * 2), this.cam);
    return r.ray.at((z - r.ray.origin.z) / r.ray.direction.z, new Vector3());
  }
  /** Ein Finger, der ruhig auf einer leeren Stelle liegt */
  finger: { id: number | string; px: number; py: number; since: number } | null = null;
  /** Wo der ruhige Finger in dieser Tiefe wäre */
  touch(z = 0): Vector3 | null { return this.finger && this.finger.since > 0.35 ? this.at(this.finger.px, this.finger.py, z) : null; }
  /** Wo der Finger auf der leeren Stelle gerade ist, auch wenn er sich bewegt */
  where(z = 0): Vector3 | null { return this.finger && this.at(this.finger.px, this.finger.py, z); }
  /** Ein Finger zieht an einem Griff (Baggerschaufel): Das Ding löst sich nicht, die Geschichte biegt es zum Finger hin */
  pull: { id: number | string; px: number; py: number; t: Thing } | null = null;
  /** Wohin der Finger am Griff zeigt */
  aim(z = 0): Vector3 | null { return this.pull && this.at(this.pull.px, this.pull.py, z); }
  /** Dicht über dem Boden kippt ein Auto nicht, sonst stecken die Räder in der Wiese */
  private level(t: Thing, low: number): void {
    if (t.kind !== "walk") return;
    const m = max(0, t.y - low) / max(60, t.reach * t.s * 0.75);
    if (abs(t.r) > m) { t.r = m * sgn(t.r); t.rv *= 0.5; }
  }
  private hands(dt: number): void {
    if (this.early.size && this.f >= 0.9) { const list = [...this.early]; this.early.clear(); for (const [id, { x, y, t }] of list) this.down(id, x, y, t); }
    if (this.finger) this.finger.since += dt;
    for (const t of this.things) {
      const g = t.grip;
      if (!g) continue;
      g.since += dt;
      const c = Math.cos(t.r), s = sin(t.r);
      let p = this.at(g.px, g.py, t.z), x = p.x - (g.gx * c - g.gy * s), y = p.y - (g.gx * s + g.gy * c);
      const low = this.ground(t);
      if (t.kind === "plant" && g.root) {
        // Angewachsen: biegt und streckt sich, bis sie sich löst
        const dx = p.x - t.x, dy = max(50, p.y - t.y), far = Math.hypot(p.x - t.x - g.gx, p.y - t.y - g.gy);
        const want = lim(Math.atan2(g.gx, max(50, g.gy)) - Math.atan2(dx, dy), -0.9, 0.9);
        t.r += (want - t.r) * min(1, dt * 18); t.rv = 0;
        t.stretch = -lim(Math.hypot(dx, dy) / max(50, Math.hypot(g.gx, g.gy)) - 1, -0.2, 0.3);
        if (far > 150) { g.root = false; t.stretch = 0; t.plop(-3); }
        g.x = t.x; g.y = t.y;
        continue;
      }
      if (t.kind === "plant" && this.landed) {
        // Über den Boden geschoben: höher am Schirm heißt weiter hinten
        const o = this.cam.position, k = (o.y - low) / max(1, o.y - y), z = y < o.y - 5 ? o.z + (t.z - o.z) * k : -9999, far = lim(z, -600, 330);
        x = o.x + (x - o.x) * (o.z - far) / (o.z - t.z);
        y = z < -600 ? max(low, o.y + (y - o.y) * (o.z - far) / (o.z - t.z)) : low + 26;
        t.z += (far - t.z) * min(1, dt * 20);
      } else if (y < low && this.landed && t.kind !== "sky") {
        const o = this.cam.position, k = (o.y - low) / max(1, o.y - y);
        t.z += (lim(o.z + (t.z - o.z) * k, -600, 330) - t.z) * min(1, dt * 14);
        y = low;
      }
      const edge = this.half(t.z) + this.cam.position.x * sgn(x) - min(t.reach * t.s * 0.5, 160);
      x = lim(x, -edge, edge); y = lim(y, low, this.ceiling(t.z) - (t.kind === "sky" ? t.reach * t.s * 0.7 : 90));
      const q = min(1, dt * 26), vx = (x - t.x) * q / dt, vy = (y - t.y) * q / dt;
      t.x += (x - t.x) * q; t.y += (y - t.y) * q;
      g.vx += (vx - g.vx) * 0.35; g.vy += (vy - g.vy) * 0.35;
      // Baumelt am Finger
      if (t.upright) { t.rv += ((lim(-g.vx * 0.00055, -0.6, 0.6) - t.r) * 70 - t.rv * 5) * dt; t.r += t.rv * dt; this.level(t, low); }
      g.x = x; g.y = y;
    }
  }

  // ---------- Finger ----------
  /** Was liegt unter diesem Punkt? Kleine Finger treffen nicht genau, darum zählt auch knapp daneben. */
  private hit(px: number, py: number, not?: Thing, loose = true): Thing | null {
    this.at(px, py, 0);
    const list: Object3D[] = this.things.filter((t) => !t.parent && t !== not && !t.hidden && (!t.ghost || t.grab)).map((t) => t.g);
    for (const h of this.ray.intersectObjects(list, true)) { let t: Thing | null = h.object.userData.thing ?? null; if (!t || t === not || (t.ghost && !t.grab)) continue; while (t && !t.grab) t = t.parent; if (t) return t; }
    if (!loose) return null;
    let best: Thing | null = null, near = 85;
    for (const t of this.things) if (t.grab && !t.hidden && !t.grip && t !== not) { const [x, y] = this.on(t); const d = Math.hypot(x - px, y - py); if (d < near) { near = d; best = t; } }
    return best;
  }
  private on(t: Thing): [number, number] { const v = this.middle(t).project(this.cam); return [(v.x + 1) / 2 * (this.view.clientWidth || innerWidth), (1 - v.y) / 2 * (this.view.clientHeight || innerHeight)]; }
  private middle(t: Thing): Vector3 { const m = t.g.children.find((o) => (o as Mesh).isMesh) as Skin | undefined; if (!m) return t.g.getWorldPosition(new Vector3()); if (!m.geometry.boundingSphere) m.geometry.computeBoundingSphere(); return m.localToWorld(m.geometry.boundingSphere!.center.clone()); }
  private readonly held = new Map<number | string, Thing>();
  /** Welches Teil der Finger zuletzt genau getroffen hat, auch wenn er die ganze Figur hält */
  touched: Thing | null = null;
  /** Gegriffen, während die Bühne noch aufgeht: Gemeint ist, was in diesem Moment unter dem Finger lag */
  private readonly early = new Map<number | string, { x: number; y: number; t: Thing | null }>();
  down(id: number | string, px: number, py: number, meant?: Thing | null): void {
    if (!this.running) return;
    // Zu früh zugegriffen, die Bühne geht noch auf: gleich nachholen
    if (this.f < 0.9) { this.early.set(id, { x: px, y: py, t: this.hit(px, py) }); return; }
    this.quiet = 0;
    const t = meant === undefined ? this.hit(px, py) : meant;
    this.touched = t;
    if (!t) { this.finger = { id, px, py, since: 0 }; return; }
    if (t.handle) { if (!this.pull && !t.root.grip) { this.pull = { id, px, py, t }; this.play!.taken?.(t); } return; }
    if (t.grip) return;
    if (t.parent && t.peel) this.loosen(t);
    const m = t.parent ? t.root : t;
    if (m.grip) return;
    // Stand es in der Geschichte gerade in der Luft, geht es von dort weiter
    m.y += m.lift; m.lift = 0; m.stretch = 0; m.mode = "rest"; m.vx = m.vy = 0;
    const p = meant ? this.middle(t) : this.at(px, py, m.z), dx = p.x - m.x, dy = p.y - m.y, c = Math.cos(m.r), s = sin(m.r);
    m.grip = { px, py, gx: dx * c + dy * s, gy: -dx * s + dy * c, x: m.x, y: m.y, vx: 0, vy: 0, since: 0, moved: 0, root: m.y <= this.ground(m) + 5 };
    m.plop(-1.5);
    this.held.set(id, m);
    this.play!.taken?.(m);
  }
  move(id: number | string, px: number, py: number): void { const q = this.early.get(id); if (q) { q.x = px; q.y = py; return; } if (this.pull?.id === id) { this.pull.px = px; this.pull.py = py; return; } const e = this.finger; if (e?.id === id && Math.hypot(px - e.px, py - e.py) > 26) Object.assign(e, { px, py, since: 0 }); const g = this.held.get(id)?.grip; if (g) { g.moved += Math.hypot(px - g.px, py - g.py); g.px = px; g.py = py; } }
  up(id: number | string): void {
    if (this.early.delete(id)) return;
    if (this.finger?.id === id) this.finger = null;
    if (this.pull?.id === id) { const { t } = this.pull; this.pull = null; this.quiet = 0; if (this.running) this.play!.drop?.(t); return; }
    const t = this.held.get(id), g = t?.grip;
    this.held.delete(id);
    if (!t || !g || !this.running) return;
    t.grip = null; t.stretch = 0; this.quiet = 0;
    if (g.since < 0.3 && g.moved < 14) { t.mode = t.kind === "sky" ? "rest" : "fall"; t.sway(t.kind === "plant" ? 4 : 2); const a = this.play!.tap?.(t); if (a) this.act = a; return; }
    t.push = lim(g.vx, -2000, 2000);
    if (this.play!.drop?.(t)) return;
    // Ein Schubs: Was Räder hat, rollt damit weiter
    if (t.rolls && abs(t.push) > NUDGE && g.vy < 500 && t.y < this.ground(t) + 45) return this.shove(t);
    if (t.kind === "sky" || (t.kind === "plant" && g.root)) return;
    t.vx = t.rolls ? t.push * 0.8 : lim(g.vx, -700, 700) * 0.5; t.vy = lim(g.vy, -900, 700); t.mode = "fall";
  }
  /** Losrollen mit dem Schwung des Fingers */
  shove(t: Thing): void { t.y = this.ground(t); t.vy = 0; t.vx = t.push; t.mode = "glide"; t.plop(1.5); sound.blip("whoosh"); }
  /** Befreit sich selbst aus der Hand */
  slip(t: Thing): void { for (const [id, q] of this.held) if (q === t) { this.held.delete(id); t.grip = null; t.stretch = 0; } }
  touches(ids: Set<number | string>): void { if (this.finger && typeof this.finger.id === "string" && !ids.has(this.finger.id)) this.finger = null; if (this.pull && typeof this.pull.id === "string" && !ids.has(this.pull.id)) this.up(this.pull.id); for (const id of [...this.held.keys()]) if (typeof id === "string" && !ids.has(id)) this.up(id); }
  /** In eine andere Tiefe schieben, ohne dass es auf dem Schirm wandert */
  slide(t: Thing, z: number): void { const o = this.cam.position, k = (o.z - z) / (o.z - t.z); t.x = o.x + (t.x - o.x) * k; t.y = o.y + (t.y + t.lift - o.y) * k; t.z = z; t.lift = 0; }
  /** Worauf liegt das Ding gerade, vom Betrachter aus? */
  under(t: Thing): Thing | null { const [x, y] = this.on(t); return this.hit(x, y, t, false); }

  // ---------- Werkzeug für Geschichten ----------
  /** Vom Elternteil lösen, ohne zu springen */
  loosen(t: Thing): void {
    if (!t.parent) return;
    const p = new Vector3(), s = new Vector3();
    t.g.updateWorldMatrix(true, false);
    t.g.getWorldPosition(p); t.g.getWorldScale(s);
    let r = t.r, turn = 0;
    for (let q: Thing | null = t.parent; q; q = q.parent) { r += q.parent ? q.r : q.r * Math.cos(q.ry); turn += q.ry; }
    t.parent = null; this.world.add(t.g);
    t.x = p.x; t.y = p.y; t.z = p.z; t.s = abs(s.y); t.r = r; t.ry = turn; t.lift = 0;
  }
  /** Festkleben, wo es gerade ist */
  stick(t: Thing, to: Thing): void {
    const p = to.g.worldToLocal(new Vector3(t.x, t.y + t.lift, t.z)), s = to.g.getWorldScale(new Vector3());
    t.join(to);
    t.x = p.x; t.y = p.y; t.z = 0; t.s = this.made!.script.scale / abs(s.y); t.r = 0; t.ry = 0; t.lift = 0; t.rv = 0;
  }
  /** Punkt am Ding (Blattkoordinaten) auf der Bühne */
  point(t: Thing, [x, y]: P2): Vector3 { t.g.updateWorldMatrix(true, false); return t.g.localToWorld(new Vector3(x - t.home[0], t.home[1] - y, 0)); }
  /** Jetzt das, egal was gerade lief */
  begin(a: Act): void { this.act = a; this.quiet = 0; }
  *wait(s: number): Act { for (let a = 0; a < s; a += this.dt) yield; }
  *tween(s: number, fn: (k: number, raw: number) => void): Act { for (let a = 0; a < s;) { a += this.dt; fn(ease(a / s), min(1, a / s)); yield; } }
  *all(...list: Act[]): Act { let left = list; while (left.length) { left = left.filter((a) => !a.next().done); if (left.length) yield; } }
  *after(s: number, a: Act): Act { yield* this.wait(s); yield* a; }
  *do(fn: () => void): Act { fn(); }
  /** Über den Boden gehen, bis es da ist. Das Ziel darf wandern. turn: schaut in Laufrichtung. */
  *go(t: Thing, to: () => [number, number], speed: number, turn = true): Act {
    let v = 0;
    for (let n = 0; n < 9; n += this.dt) {
      const [x, z] = to(), dx = x - t.x, dz = z - t.z, d = Math.hypot(dx, dz);
      if (d < 5) break;
      v = min(speed * lim(d / 130, 0.3, 1), v + speed * 4 * this.dt);
      const q = min(1, v * this.dt / d);
      t.x += dx * q; t.z += dz * q; t.way += d * q; t.walk += (1 - t.walk) * min(1, this.dt * 14);
      if (turn && abs(dx) > 12) this.look(t, dx);
      yield;
    }
  }
  /** Ein Stück in Blickrichtung drehen: dx < 0 nach links */
  look(t: Thing, dx: number): void { t.ry += ((dx * t.faces < 0 ? PI : 0) - t.ry) * min(1, this.dt * 9); }
  *face(t: Thing, dx: () => number): Act { for (let a = 0; a < 0.45; a += this.dt) { this.look(t, dx()); yield; } }
  *hop(t: Thing, h: number, s = 0.45): Act {
    yield* this.tween(0.1, (k) => { t.stretch = 0.14 * k; });
    yield* this.tween(s, (_, a) => { t.lift = sin(a * PI) * h; t.stretch = 0.14 - 0.2 * min(1, a * 5) + 0.06 * a; });
    t.lift = 0; t.stretch = 0; t.plop(2.6);
  }
  /** Im Bogen zu einem Ziel, das wandern darf. false in done: unterwegs festgehalten. */
  *fly(t: Thing, to: () => { x: number; y: number; z: number }, s: number, h: number, spin = 0): Act {
    const x = t.x, y = t.y, z = t.z, r = t.r;
    t.mode = "rest"; t.rv = 0;
    for (let a = 0; a < s;) {
      a += this.dt;
      if (t.grip) return;
      const k = ease(a / s), p = to();
      t.x = mix(x, p.x, k); t.y = mix(y, p.y, k) + sin(min(1, a / s) * PI) * h; t.z = mix(z, p.z, k); t.r = mix(r, 0, k) + spin * sin(k * PI);
      yield;
    }
  }
}
const sgn = (v: number) => v < 0 ? -1 : 1;
