// src/kit/burg/client/view.ts — GEMEINSAM (Nashornalarm, Alte Mauern). Setzt die Stände ins 3D-Bild um und macht aus Fingern Befehle: laufen, bauen, auswählen.
import * as THREE from "three";
import { buzz, COLOR, type Ctl, esc, mix, mixAngle, type Result, shade, sound, tag, type Area, type View } from "../../client";
import { joint } from "./castle";
import type { LobbyMsg } from "../../rooms";
import { T, unpack } from "../land";
import { type BuildDef, type Defs, fits, HEARTS, snap, type Snap } from "../world";
import css from "./burg.css" with { type: "text" };
import type { Model } from "./geo";
import { bits, settler } from "./parts";
import { Stage, type Theme } from "./stage";
import { Panel } from "./ui";

export type Intro = { w: number; h: number; tiles: string; zone: string; veins: [number, number][]; sockets: [number, number][]; starts: [number, number][]; doors: [number, number][]; spots: { x: number; y: number; r: number; kind: number; gates: number[] }[]; deco?: string; relics?: [number, number, number, number][] };
export type Map_ = { w: number; h: number; tiles: Uint8Array; zone: Uint8Array; veins: [number, number][]; sockets: [number, number][]; spots: Intro["spots"]; doors: [number, number][]; deco?: Uint8Array; relics?: [number, number, number, number][] };
export type Game<S extends Snap> = {
  defs: Defs; hat: "stroh" | "kapuze"; theme(style: string): Theme; /** shape: wie eine Mauer an ihre Nachbarn anschließt (castle.ts) */ build(id: string, lv: number, shape?: number): Model; mobs: Record<string, () => Model>;
  /** Weitere Modelle unter eigenem Namen, zum Setzen in props() */
  more?: Record<string, () => Model>;
  /** Farben, wenn ein Treffer überspringt: außen und innen, ohne Alpha */
  spark?: [string, string];
  /** Name für Schaden, der nachwirkt */
  burn?: string;
  /** Geschoss je Turm: Modell, Bogenhöhe, Größe. null = Blitz */
  fly: Record<string, [kind: string, arc: number, size: number] | null>;
  /** Farben auf der kleinen Karte je Landschaft */
  map: string[];
  info(s: S, v: BurgView<S>): { title: string; text: string };
  tip(s: S, v: BurgView<S>): string;
  props?(s: S, v: BurgView<S>, dt: number): void;
  overlay?(s: S, v: BurgView<S>, g: CanvasRenderingContext2D): void;
  event(e: (string | number)[], s: S, v: BurgView<S>): void;
  /** Großer Knopf statt der Steuerung, z. B. in Gefangenschaft */
  grab?(s: S, v: BurgView<S>): { text: string; done: number; c: string } | null;
  /** Darf hier gebaut werden? Zusatz zu den gemeinsamen Regeln, für die Vorschau */
  may?(s: S, v: BurgView<S>, k: number, x: number, y: number): boolean;
  result(s: S, v: BurgView<S>): Result;
  /** Forschen und Tauschen offen? */
  lab(s: S, v: BurgView<S>): boolean;
  cost?(s: S, v: BurgView<S>, k: number, lv: number, x: number, y: number): number;
  note?(s: S, v: BurgView<S>, id: number): string;
  /** Hinweis über der Forschung */
  study?(s: S, v: BurgView<S>): string;
  /** Wer außer Gefecht ist, liegt am Boden */
  lies?: boolean;
  /** Gebremst heißt hier voller Schlamm, nicht vereist */
  muddy?: boolean;
  /** Blinkende Stellen auf der kleinen Karte */
  marks?(s: S, v: BurgView<S>): { x: number; y: number; c: string }[];
};
type Body = { x: number; y: number; phase: number; walk: number; hit: number; act: number; hp: number };
type Tower = { aim: number; kick: number; hit: number; hp: number };
type Float = { x: number; y: number; z: number; text: string; color: string; t: number };
const white = new THREE.Color("#ffffff");

export class BurgView<S extends Snap> implements View<S> {
  stage!: Stage; land!: Map_; lobby!: LobbyMsg; s!: S;
  readonly watch = new URLSearchParams(location.search).get("watch") === "1";
  private style = ""; private ready = false;
  private readonly bodies = new Map<string, Body>(); private readonly towers = new Map<string, Tower>();
  private readonly floats: Float[] = []; private readonly bolts: { a: number[]; b: number[]; t: number; seed: number }[] = [];
  taken = new Int32Array(0);
  /** Gewähltes Gebäude zum Setzen (Art) und angetipptes (Nummer) */
  placing = -1; picked = 0;
  private ghost: [number, number] | null = null; private painted = new Set<number>();
  private readonly look = { x: 0, y: 0 }; private zoom = 1; private size = { w: 1, h: 1, lift: 0 };
  private readonly fingers = new Map<number, { x: number; y: number; x0: number; y0: number; moved: boolean }>(); private pinch = 0;
  private seen = 0; private mini: HTMLCanvasElement | null = null; private miniAt = { x: 0, y: 0, s: 0 };
  private readonly director = { i: 0, mob: "", until: 0 };
  colors: THREE.Color[] = [];
  panel!: Panel<S>; private marks: { x: number; y: number; t: number }[] = []; private waves: { x: number; y: number; r: number; t: number }[] = [];
  private me: { x: number; y: number } | null = null;

  constructor(readonly game: Game<S>) { const st = document.createElement("style"); st.textContent = css as unknown as string; document.head.append(st); (window as unknown as { burg: unknown }).burg = this; }
  get you(): number { return this.lobby.you; }
  send(m: object): void { (window as unknown as { kit: { send(m: object): void } }).kit.send({ t: "in", ...m }); }
  name(i: number): string { return this.lobby.seats[i]?.name ?? "?"; }

  // ---------- Beginn ----------
  start(i: Intro, lobby: LobbyMsg): void {
    this.lobby = lobby; this.seen = 0;
    this.land = { ...i, tiles: unpack(i.tiles), zone: unpack(i.zone), deco: i.deco ? unpack(i.deco) : undefined };
    this.taken = new Int32Array(i.w * i.h); this.bodies.clear(); this.towers.clear(); this.floats.length = this.bolts.length = this.marks.length = this.waves.length = 0; this.placing = -1; this.picked = 0; this.me = null;
    const style = lobby.settings.map ?? "";
    if (!this.stage || this.style !== style) {
      if (this.stage) { this.stage.canvas.remove(); this.stage.gl.dispose(); this.stage.gl.forceContextLoss(); }
      this.style = style; this.stage = new Stage(this.game.theme(style), this.watch || innerWidth > 1000);
      document.querySelector("#view")!.before(this.stage.canvas);
      const S = this.stage, { builds, mobs } = this.game.defs;
      for (const [k, f] of Object.entries({ ...bits(), ...this.game.more })) S.model(k, f);
      S.model("hero", () => settler(this.game.hat)); mobs.forEach((m, k) => S.model("m" + k, this.game.mobs[m.id]));
      builds.forEach((b, k) => { if (!b.from) S.model("g" + k, () => this.game.build(b.id, 0), "clear"); });
      this.panel ??= new Panel(this);
      this.icons.clear(); builds.forEach((b, k) => { if (!b.from) this.icon(k, 0); });
    }
    this.stage.build(this.land); this.drawMini();
    this.colors = lobby.seats.map((s) => new THREE.Color(COLOR[s.color]));
    this.stage.eye.x = i.w / 2; this.stage.eye.y = i.h / 2;
    if (!this.ready) { this.ready = true; this.listen(); }
    this.panel.reset();
  }

  /** Bild eines Gebäudes fürs Menü. Entsteht erst, wenn es gebraucht wird: Mit allen Ausbaupfaden sind es über hundert */
  icon(k: number, lv: number): HTMLCanvasElement { const key = `b${k}-${lv}`; let c = this.icons.get(key); if (!c) { this.stage.model(key, () => this.game.build(this.game.defs.builds[k].id, lv), "rise"); this.icons.set(key, (c = this.stage.portrait(key, 128, 1.3, "#ffb52e"))); } return c; }
  private readonly icons = new Map<string, HTMLCanvasElement>();

  // ---------- Stände und Ereignisse ----------
  snap(s: S, lobby: LobbyMsg): void {
    this.lobby = lobby; this.s = s;
    if (lobby.seats.length !== this.colors.length || this.seen === 0) this.colors = lobby.seats.map((q) => new THREE.Color(COLOR[q.color]));
    for (const c in s.gone) if (this.land.tiles[Number(c)] >= T.Water) this.stage.clear(Number(c), this.seen === 0);
    this.seen++;
    this.taken.fill(0);
    for (const id in s.b) { const b = s.b[id], d = this.game.defs.builds[b[0]]; for (let i = 0; i < d.size * d.size; i++) { const c = (b[2] + Math.floor(i / d.size)) * this.land.w + b[1] + (i % d.size); this.taken[c] = Number(id); this.stage.cover(c); } }
    if (this.picked && !s.b[this.picked]) this.picked = 0;
    for (const e of s.ev) this.happen(e, s);
    this.panel.update(s);
  }
  /** Lautstärke nach Entfernung zum eigenen Blickpunkt */
  near(x: number, y: number): number { const d = Math.hypot(x - this.stage.eye.x, y - this.stage.eye.y); return d > 22 ? 0 : 1 / (1 + (d / 7) ** 2); }
  play(x: number, y: number, ...a: [wave: OscillatorType | "noise", from: number, to: number, seconds: number, volume: number]): void { const v = this.near(x, y); if (v > 0.06) sound(a[0], a[1], a[2], a[3], a[4] * v); }
  float(x: number, y: number, text: string, color: string, z = 1.2): void { if (this.floats.length < 40) this.floats.push({ x, y, z, text, color, t: 0 }); }
  private happen(e: (string | number)[], s: S): void {
    const [k, a, b, c, d, f] = e as [string, number, number, number, number, number], S = this.stage, defs = this.game.defs;
    if (k === "shot") {
      const o = s.b[a]; if (!o) return;
      const def = defs.builds[o[0]], x = o[1] + def.size / 2, y = o[2] + def.size / 2, t = this.tower(String(a)), fly = this.game.fly[def.id], h = S.height(x, y) + (def.size > 1 ? 1.3 : 1.25 + o[3] * 0.1);
      t.aim = Math.atan2(c - y, b - x); t.kick = 1;
      if (!fly) { this.bolts.push({ a: [x, h + 0.15, y], b: [b, S.height(b, c) + 0.5, c], t: 0, seed: this.seen }); this.play(x, y, "sawtooth", 1900, 240, 0.16, 0.06); return; }
      const [kind, arc, size] = fly, splash = (def.shot?.[o[3]].splash ?? 0) > 0, last: [number, number, number] = [b, 0.4, c];
      S.flights.push({ kind, x0: x, y0: h, z0: y, arc: arc * Math.min(1, Math.hypot(b - x, c - y) / 5), t: 0, time: Math.max(60, d), size,
        to: () => { const m = this.bodies.get("m" + f); if (m) { last[0] = m.x; last[2] = m.y; last[1] = S.height(m.x, m.y) + 0.45; } return last; },
        end: (ex, ey, ez) => { const col = kind === "frost" ? ["#c8f2ff", "#7fd4ff", "#ffffff"] : kind === "poison" ? ["#8be04a", "#c9ff8a"] : kind === "mud" ? ["#6b4a2b", "#8a6238"] : kind === "fire" ? ["#ff8a2a", "#ffd24a", "#5a3a2a"] : kind === "bees" ? ["#ffd24a", "#2b2118"] : splash ? ["#8b8379", "#c9bda8", "#ffb54a"] : ["#d8cbb2"]; S.burst(ex, ey, ez, splash ? 12 : 3, splash ? 3.2 : 1.6, col, splash ? 0.14 : 0.07, 0.5); if (splash) this.play(ex, ez, "noise", 700, 90, 0.28, 0.16); } });
      if (def.size > 1 || arc > 1) this.play(x, y, "noise", 420, 120, 0.16, 0.1); else this.play(x, y, "triangle", 520, 210, 0.07, 0.05);
    }
    else if (k === "pulse") { const o = s.b[a]; if (!o) return; const x = o[1] + 0.5, y = o[2] + 0.5; this.tower(String(a)).kick = 1; this.waves.push({ x, y, r: b, t: 0 }); S.burst(x, 0.15, y, 10, 3, ["#e0cfa8", "#c9ad7a"], 0.1, 0.45, 1); this.play(x, y, "triangle", 130, 92, 0.7, 0.16); this.play(x, y, "sine", 262, 250, 0.5, 0.06); }
    else if (k === "arc") this.bolts.push({ a: [a, S.height(a, b) + 0.5, b], b: [c, S.height(c, d) + 0.5, d], t: 0, seed: this.seen + a });
    else if (k === "die") { const m = defs.mobs[c], big = m.size; S.burst(a, 0.4, b, Math.round(6 + big * 12), 2 + big * 1.6, ["#e8dcc4", "#b9a888", "#8a7a66"], 0.1 + big * 0.09, 0.7); if (d === this.you) this.float(a, b, `+${m.gold}`, "#ffd75a"); this.play(a, b, "sawtooth", 190 - big * 60, 50, 0.25 + big * 0.2, 0.11); if (big > 1) S.shake = Math.min(1.2, S.shake + 0.7 * this.near(a, b)); }
    else if (k === "ram") { const t = this.towers.get(String(c)); if (t) t.hit = 1; S.burst(a, 0.5, b, 3, 1.8, ["#a98a5c", "#8a8276", "#d8c9a4"], 0.1, 0.5); this.play(a, b, "noise", 320, 70, 0.14, 0.16); }
    else if (k === "raze") { S.burst(a, 0.6, b, 22, 3.6, ["#a98a5c", "#8a8276", "#6b5236", "#d8c9a4"], 0.2, 1); this.play(a, b, "noise", 600, 45, 0.7, 0.3); S.shake = Math.min(1, S.shake + 0.4 * this.near(a, b)); if (d === this.you) { buzz(60); this.float(a, b, `${defs.builds[c].name} zerstört`, "#ff8f7a"); } }
    else if (k === "put") { this.play(a, b, "noise", 900, 300, 0.09, 0.1); this.play(a, b, "square", 170, 120, 0.06, 0.05); }
    else if (k === "up") { S.burst(a, 0.9, b, 10, 2.2, ["#ffe08a", "#ffffff"], 0.08, 0.7, 3); this.play(a, b, "triangle", 440, 880, 0.18, 0.09); }
    else if (k === "fall") { const w = this.land.w; this.play((a % w) + 0.5, Math.floor(a / w) + 0.5, "noise", 500, 60, 0.35, 0.1); }
    else if (k === "no" && a === this.you) { this.float(b + 0.5, c + 0.5, "geht hier nicht", "#ff8f7a", 0.6); sound("square", 150, 110, 0.1, 0.05); }
    else if (k === "gift" && b === this.you) { this.panel.toast(`${d} ${defs.goods[c]}`, `Geschenk von ${this.name(a)}`); sound("triangle", 600, 1200, 0.2, 0.1); }
    else if (k === "tech" && a === this.you) { sound("triangle", 520, 1040, 0.25, 0.1); this.panel.toast(defs.techs[b].name, "erforscht"); }
    else this.game.event(e, s, this);
  }
  private tower(id: string): Tower { let t = this.towers.get(id); if (!t) this.towers.set(id, (t = { aim: 0.6, kick: 0, hit: 0, hp: 100 })); return t; }

  // ---------- Bild ----------
  draw(g: CanvasRenderingContext2D, area: Area, a: S, b: S, t: number, dt: number): void {
    if (!this.stage) return;
    const S = this.stage, w = innerWidth, h = innerHeight, tall = h > w && this.you >= 0, lift = tall ? h - area.h : 0, defs = this.game.defs;
    this.size = { w, h, lift: lift * 0.62 };
    S.begin();
    // Siedler
    b.h.forEach((n, i) => {
      const o = a.h[i] ?? n, jump = Math.hypot(n[0] - o[0], n[1] - o[1]) > 3, x = jump ? n[0] : mix(o[0], n[0], t), y = jump ? n[1] : mix(o[1], n[1], t), q = this.body("h" + i, x, y, n[4], dt, 7.5), act = n[3];
      // Wer endgültig raus ist, schaut auf seine Burg
      if (i === this.you) this.me = n[5] === 2 ? this.castle(b) ?? { x, y } : { x, y };
      const z = this.standing(x, y), swing = act > 1 ? 1 - ((S_time() * (act === 4 ? 2.4 : 1.8)) % 1) : 0;
      if (act > 1 && swing < 0.12 && q.act <= 0) { q.act = 0.3; const fx = x + Math.cos(n[2]) * 0.7, fy = y + Math.sin(n[2]) * 0.7; S.burst(fx, z + 0.5, fy, 2, 1.3, act === 2 ? ["#c99a5c", "#7da044"] : act === 3 ? ["#ffd75a", "#a39a8c"] : ["#ffe9a8", "#d8c9a4"], 0.07, 0.4); this.play(x, y, act === 2 ? "noise" : "triangle", act === 2 ? 800 : 900, act === 2 ? 200 : 500, 0.06, 0.07); }
      q.act -= dt;
      const blink = n[6] && !n[5] && Math.sin(S_time() * 22) > 0.2;
      if (!blink) S.at("hero").add(x, z, y, -mixAngle(o[2], n[2], t), 1, this.colors[i] ?? white, q.phase, q.walk, swing, q.hit, 1, n[5] && this.game.lies ? 1.35 : 0);
      if (n[7] && Math.random() < dt * 30) S.burst(x, 0.1, y, 1, 0.8, ["#e0cfa8"], 0.12, 0.4, 1);
    });
    // Gegner
    const live = new Set<string>();
    for (const id in b.m) {
      const n = b.m[id], o = a.m[id] ?? n, x = mix(o[1], n[1], t), y = mix(o[2], n[2], t), d = defs.mobs[n[0]], q = this.body("m" + id, x, y, n[4], dt, 4.6 / Math.sqrt(d.size + 0.2));
      live.add("m" + id);
      if (n[5] & 16 && q.act <= 0) q.act = 1; if (q.act > 0) q.act = Math.max(0, q.act - dt * 2.6);
      const tint = n[5] & 1 ? (this.game.muddy ? 3 : 1.2) : n[5] & 2 ? 2.2 : Math.min(1, q.hit), z = S.height(x, y) + (d.fly ? 1.25 + Math.sin(S_time() * 2.5 + Number(id)) * 0.12 : 0);
      S.at("m" + n[0]).add(x, z, y, -mixAngle(o[3], n[3], t), 1, white, q.phase, q.walk, q.act, tint, 1, n[5] & 4 ? Math.sin(S_time() * 30) * 0.05 : 0);
      if (n[5] & 8) { if (Math.random() < 0.6) S.burst(x - Math.cos(n[3]), 0.15, y - Math.sin(n[3]), 1, 1.2, ["#d8c29a", "#b89c6e"], 0.25, 0.5, 1); }
      else if (d.size > 0.8 && q.walk > 0.5 && Math.sin(q.phase) > 0.97) { const v = this.near(x, y); if (d.size > 1) S.shake = Math.max(S.shake, 0.3 * v); this.play(x, y, "sine", 62, 34, 0.14, 0.2); }
    }
    for (const k of this.bodies.keys()) if (k[0] === "m" && !live.has(k)) this.bodies.delete(k);
    // Gebäude
    for (const id in b.b) {
      const n = b.b[id], d = defs.builds[n[0]], [shape, quarter] = isWall(d) ? this.joint(n[1], n[2]) : [undefined, 0], key = `b${n[0]}-${n[3]}${shape === undefined ? "" : "-" + shape}`, x = n[1] + d.size / 2, y = n[2] + d.size / 2, q = this.tower(id);
      if (!S.has(key)) S.model(key, () => this.game.build(d.id, n[3], shape), "rise");
      q.kick = Math.max(0, q.kick - dt * 5); q.hit = Math.max(0, q.hit - dt * 5);
      const turn = d.size > 1 && !d.shot ? -1.5708 : quarter * -1.5708;
      S.at(key).add(x, S.height(x, y), y, turn, 1, this.colors[n[5]] ?? white, n[7] ? 1 : n[6] / 100, q.aim, q.kick, q.hit * 0.7);
    }
    for (const id of this.towers.keys()) if (!b.b[id]) this.towers.delete(id);
    // Goldadern unter Minen verschwinden nicht, die Mine ist größer. Geplante Bauten durchsichtig
    const order = b.q[this.you]; if (order) for (let i = 1; i < order.length; i += 3) this.phantom(order[i], order[i + 1], order[i + 2], "#9fd0ff");
    if (this.placing >= 0 && this.ghost) this.phantom(this.placing, ...this.ghost, this.allowed(this.placing, ...this.ghost) ? "#8dff8a" : "#ff6a5a");
    this.game.props?.(b, this, dt);
    this.camera(b, dt);
    S.render(w, h, dt, this.size.lift);
    this.overlay(g, b, dt);
  }
  /** Mitte der eigenen Gebäude */
  private castle(s: S): { x: number; y: number } | null { let n = 0, x = 0, y = 0; for (const id in s.b) { const b = s.b[id]; if (b[5] === this.you) { n++; x += b[1]; y += b[2]; } } return n ? { x: x / n + 0.5, y: y / n + 0.5 } : null; }
  /** Woran eine Mauer anschließt: andere Mauern, Felsen und Ruinen. An einen Turm nur, wenn sie dahinter weitergeht */
  private joint(x: number, y: number): [number, number] {
    const { w, h, tiles } = this.land, at = (i: number, j: number) => { if (i < 0 || j < 0 || i >= w || j >= h) return 2; const id = this.taken[j * w + i], d = id ? this.game.defs.builds[this.s.b[id]?.[0]] : null; return d ? (isWall(d) ? 2 : d.size === 1 ? 1 : 0) : tiles[j * w + i] === T.Wall || tiles[j * w + i] === T.Rock ? 2 : 0; };
    const r = at(x + 1, y), d = at(x, y + 1), l = at(x - 1, y), u = at(x, y - 1); return joint(r + Math.min(l, 1) > 1 && r > 0, d + Math.min(u, 1) > 1 && d > 0, l + Math.min(r, 1) > 1 && l > 0, u + Math.min(d, 1) > 1 && u > 0);
  }
  private phantom(k: number, x: number, y: number, color: string): void { const s = this.game.defs.builds[k].size / 2, wall = isWall(this.game.defs.builds[k]); this.stage.at("g" + k).add(x + s, this.stage.height(x + s, y + s) + 0.02, y + s, s > 0.5 && !this.game.defs.builds[k].shot ? -1.5708 : wall ? this.joint(x, y)[1] * -1.5708 : 0, 1, new THREE.Color(color), 1, 0.6, 0, 0); }
  /** Auf Gebäuden steht man höher: So sieht man, wer gerade über eine Mauer klettert */
  private standing(x: number, y: number): number { const id = this.taken[Math.floor(y) * this.land.w + Math.floor(x)], b = id ? this.s.b[id] : null, ex = Math.min(1, Math.min(x % 1, 1 - (x % 1), y % 1, 1 - (y % 1)) * 4); return this.stage.height(x, y) + (b ? (this.game.defs.builds[b[0]].size > 1 ? 0.5 : 0.95) * ex : 0); }
  private body(k: string, x: number, y: number, hp: number, dt: number, stride: number): Body {
    let q = this.bodies.get(k); if (!q) this.bodies.set(k, (q = { x, y, phase: Math.random() * 6, walk: 0, hit: 0, act: 0, hp }));
    const d = Math.min(0.5, Math.hypot(x - q.x, y - q.y)), v = d / Math.max(dt, 0.001); q.phase += d * stride; q.walk += (Math.min(1, v / 1.2) - q.walk) * Math.min(1, dt * 10); q.x = x; q.y = y;
    q.hit = hp < q.hp ? 1 : Math.max(0, q.hit - dt * 7); q.hp = hp; return q;
  }

  /** Nah am Rand bleibt die Kamera stehen, statt ins Leere zu schauen */
  private keep(v: number, size: number, edge: number): number { const m = Math.min(size / 2, Math.max(0, edge)); return Math.max(m, Math.min(size - m, v)); }
  private camera(s: S, dt: number): void {
    const e = this.stage.eye, soft = (k: number) => 1 - Math.exp(-dt * k);
    if (this.you >= 0 && this.me) {
      const half = (e.span * this.size.w) / Math.min(this.size.w, this.size.h - this.size.lift) / 2, [tx, ty] = [this.keep(this.me.x + this.look.x, this.land.w, half - 5), this.keep(this.me.y + this.look.y, this.land.h, e.span * 0.5 - 4)], far = Math.hypot(tx - e.x, ty - e.y) > 14, k = far ? 1 : soft(this.fingers.size ? 30 : 9);
      e.x += (tx - e.x) * k; e.y += (ty - e.y) * k; e.span += (12.5 * this.zoom - e.span) * soft(12); e.pitch = 0.98; return;
    }
    // Fernseher: dorthin schauen, wo gekämpft wird, sonst reihum zu den Siedlern
    const D = this.director, mobs = this.game.defs.mobs; D.until -= dt;
    if (D.until <= 0 || (D.mob && !s.m[D.mob] && D.until > 1.5)) {
      let top = 1.5; const was = D.mob; D.mob = "";
      for (const id in s.m) {
        const m = s.m[id]; let v = m[5] & 16 ? 1.5 : 0;
        for (const o in s.m) { const q = s.m[o]; if (Math.abs(q[1] - m[1]) < 6 && Math.abs(q[2] - m[2]) < 6) v += mobs[q[0]].size; }
        if (v < 1) continue;
        for (const o in s.b) { const q = s.b[o]; if (Math.abs(q[1] - m[1]) < 4 && Math.abs(q[2] - m[2]) < 4) { v += 2; break; } }
        for (const h of s.h) if (!h[5] && Math.hypot(h[0] - m[1], h[1] - m[2]) < 6) v += 2;
        if (id === was) v += 1; if (v > top) { top = v; D.mob = id; }
      }
      if (!D.mob) { D.i = (D.i + 1) % s.h.length; for (let n = 0; n < s.h.length && s.h[D.i][5]; n++) D.i = (D.i + 1) % s.h.length; }
      D.until = D.mob ? 6 : 9;
    }
    const m = s.m[D.mob], h = [...(s.h[D.i] ?? [])]; if (!m && !h.length) return;
    // Nichts los: die Burg zeigen, nicht den, der gerade davorsteht
    if (!m) { let n = 0, x = 0, y = 0; for (const id in s.b) { const b = s.b[id]; if (b[5] === D.i) { n++; x += b[1]; y += b[2]; } } if (n > 2) { h[0] = x / n + 0.5; h[1] = y / n + 0.5; } }
    const half = (e.span * this.size.w) / this.size.h / 2, x = this.keep(m ? m[1] : h[0], this.land.w, half - 5), y = this.keep(m ? m[2] : h[1], this.land.h, e.span * 0.5 - 4), jump = Math.hypot(x - e.x, y - e.y) > 16;
    if (jump) { e.x = x; e.y = y; } e.x += (x - e.x) * soft(1.6); e.y += (y - e.y) * soft(1.6); e.span += (17 - e.span) * soft(2); e.pitch = 0.94;
  }

  // ---------- Beschriftung über dem 3D-Bild ----------
  at(x: number, y: number, z: number): { x: number; y: number; on: boolean } { return this.stage.screen(x, y, z + this.stage.height(x, y), this.size.w, this.size.h); }
  /** Kreis auf dem Boden */
  ring(g: CanvasRenderingContext2D, x: number, y: number, r: number, color: string, fill = "", width = 2, dash: number[] = []): void { g.beginPath(); for (let i = 0; i <= 44; i++) { const a = (i / 44) * 6.2832, p = this.at(x + Math.cos(a) * r, y + Math.sin(a) * r, 0.04); i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y); } g.setLineDash(dash); if (fill) { g.fillStyle = fill; g.fill(); } g.lineWidth = width; g.strokeStyle = color; g.stroke(); g.setLineDash([]); }
  /** Wegweiser: Schild am Ort, oder Pfeil am Bildrand, wenn er nicht im Bild ist */
  guide(g: CanvasRenderingContext2D, x: number, y: number, text: string, color: string, z = 1.4): void {
    const p = this.at(x, y, z), { w, h, lift } = this.size, top = 96, low = h - lift - 20, side = 26, size = Math.max(13, Math.min(18, w / 30));
    if (p.on && p.x > side && p.x < w - side && p.y > top && p.y < low) { tag(g, text, p.x, p.y - 8 + Math.sin(S_time() * 4) * 3, size, color); g.fillStyle = color; g.beginPath(); g.moveTo(p.x - 6, p.y + 5); g.lineTo(p.x + 6, p.y + 5); g.lineTo(p.x, p.y + 13); g.fill(); return; }
    if (!this.me) return;
    const a = Math.atan2(y - this.me.y, x - this.me.x), cx = w / 2, cy = (top + low) / 2, k = Math.min((w / 2 - side - 14) / Math.max(0.01, Math.abs(Math.cos(a))), ((low - top) / 2 - 14) / Math.max(0.01, Math.abs(Math.sin(a)))), px = cx + Math.cos(a) * k, py = cy + Math.sin(a) * k;
    g.save(); g.translate(px, py); g.rotate(a); g.fillStyle = color; g.strokeStyle = "rgba(0,0,0,.6)"; g.lineWidth = 3; g.beginPath(); g.moveTo(15, 0); g.lineTo(-7, -11); g.lineTo(-2, 0); g.lineTo(-7, 11); g.closePath(); g.stroke(); g.fill(); g.restore();
    const wide = g.measureText(text).width / 2 + 8; tag(g, text, Math.max(wide, Math.min(w - wide, px - Math.cos(a) * 30)), py - Math.sin(a) * 26 + (Math.abs(Math.sin(a)) < 0.5 ? 20 : 0), size * 0.85, color);
  }
  private arrow(g: CanvasRenderingContext2D, x: number, y: number, r: number): void { g.save(); g.globalAlpha = 0.75; g.lineCap = g.lineJoin = "round"; for (const [w, c] of [[r * 1.1, "rgba(20,12,4,.5)"], [r * 0.5, "#ffeec2"]] as [number, string][]) { g.lineWidth = w; g.strokeStyle = c; g.beginPath(); g.moveTo(x - r, y + r * 0.45); g.lineTo(x, y - r * 0.45); g.lineTo(x + r, y + r * 0.45); g.stroke(); } g.restore(); }
  private bar(g: CanvasRenderingContext2D, x: number, y: number, w: number, part: number, color: string, h = 5): void { g.fillStyle = "rgba(10,8,6,.72)"; g.beginPath(); g.roundRect(x - w / 2 - 1, y - 1, w + 2, h + 2, 3); g.fill(); g.fillStyle = color; g.beginPath(); g.roundRect(x - w / 2, y, Math.max(2, w * part), h, 2); g.fill(); }
  private overlay(g: CanvasRenderingContext2D, s: S, dt: number): void {
    const defs = this.game.defs, unit = Math.max(0.7, Math.min(1.5, this.size.w / (this.stage.eye.span * 30)));
    if (this.picked && s.b[this.picked]) { const b = s.b[this.picked], d = defs.builds[b[0]], x = b[1] + d.size / 2, y = b[2] + d.size / 2, sh = d.shot?.[b[3]], r = sh?.range ?? d.take?.reach ?? d.mend?.reach ?? d.aura?.reach ?? d.lure; this.ring(g, x, y, d.size * 0.72, "#ffffff", "", 3); if (r) this.ring(g, x, y, r, "rgba(255,255,255,.75)", "rgba(255,255,255,.07)", 2, [8, 7]); }
    if (this.placing >= 0) {
      const d = defs.builds[this.placing], r = d.shot?.[0].range ?? d.take?.reach ?? d.mend?.reach ?? d.aura?.reach ?? d.lure; this.grid(g, d.size);
      if (this.ghost && r) this.ring(g, this.ghost[0] + d.size / 2, this.ghost[1] + d.size / 2, r, "rgba(255,255,255,.8)", "rgba(255,255,255,.08)", 2, [8, 7]);
      if (d.vein || d.socket) for (const [x, y] of d.vein ? this.land.veins : this.land.sockets) if (!this.taken[y * this.land.w + x]) this.ring(g, x + 1, y + 1, 1.25 + Math.sin(S_time() * 5) * 0.1, "#ffd75a", "rgba(255,215,90,.18)", 3);
    }
    this.game.overlay?.(s, this, g);
    for (let i = this.marks.length - 1; i >= 0; i--) { const m = this.marks[i]; m.t += dt * 2.4; if (m.t > 1) { this.marks.splice(i, 1); continue; } this.ring(g, m.x, m.y, 0.5 * (1 - m.t) + 0.08, `rgba(160,255,140,${1 - m.t})`, "", 3); }
    for (const id in s.b) { const b = s.b[id], d = defs.builds[b[0]]; if (b[4] >= 99 && b[6] >= 100) continue; const p = this.at(b[1] + d.size / 2, b[2] + d.size / 2, d.size > 1 ? 1.9 : 1.5); if (!p.on) continue; const w = (d.size > 1 ? 44 : 28) * unit; if (b[4] < 99) this.bar(g, p.x, p.y, w, b[4] / 100, b[4] > 55 ? "#8fd65c" : b[4] > 25 ? "#ffc640" : "#ff5a3c"); if (b[6] < 100) this.bar(g, p.x, p.y - 8, w, b[6] / 100, "#7fc8ff", 4); }
    // Kleiner blasser Winkel: lässt sich jetzt ausbauen. Nur gleich nebenan und nur eins je Art
    if (!s.over && this.placing < 0 && !this.picked && this.me) for (const id of this.panel.ups) { const b = s.b[id]; if (!b) continue; const d = defs.builds[b[0]], x = b[1] + d.size / 2, y = b[2] + d.size / 2; if (Math.hypot(x - this.me.x, y - this.me.y) > 4.5) continue; const p = this.at(x, y, d.size > 1 ? 1.5 : 1.2); if (p.on) this.arrow(g, p.x, p.y - (b[4] < 99 ? 13 : 0), 4.5 * unit); }
    for (let i = this.waves.length - 1; i >= 0; i--) { const q = this.waves[i]; q.t += dt * 2.2; if (q.t >= 1) { this.waves.splice(i, 1); continue; } this.ring(g, q.x, q.y, q.r * (0.25 + 0.75 * q.t), `rgba(255,214,110,${0.8 * (1 - q.t)})`, `rgba(255,214,110,${0.12 * (1 - q.t)})`, 4 * (1 - q.t) + 1); }
    for (const id in s.m) { const m = s.m[id], q = this.bodies.get("m" + id), d = defs.mobs[m[0]]; if (!q || (m[4] >= 100 && !d.boss)) continue; const p = this.at(q.x, q.y, (d.fly ? 1.6 : 0.5) + d.size * 1.35); if (!p.on) continue; this.bar(g, p.x, p.y, (20 + d.size * 42) * unit, m[4] / 100, d.boss ? "#ff7a2a" : "#ff5a3c", d.size > 0.8 ? 6 : 4); if (d.boss) tag(g, d.name, p.x, p.y - 14, 17 * unit, "#ffb068", "var(--title), system-ui"); }
    s.h.forEach((h, i) => { const q = this.bodies.get("h" + i); if (!q) return; const p = this.at(q.x, q.y, 1.45 + this.standing(q.x, q.y) - this.stage.height(q.x, q.y)); if (!p.on) return; tag(g, this.name(i), p.x, p.y, Math.max(11, 13.5 * unit), shade(COLOR[this.lobby.seats[i]?.color ?? 7], 0.25)); if (!h[5] && h[4] < HEARTS) this.bar(g, p.x, p.y + 10, 34 * unit, h[4] / HEARTS, "#ff6b8a"); });
    for (let i = this.bolts.length - 1; i >= 0; i--) { const b = this.bolts[i]; b.t += dt * 5; if (b.t >= 1) { this.bolts.splice(i, 1); continue; } const p = this.stage.screen(b.a[0], b.a[2], b.a[1], this.size.w, this.size.h), q = this.stage.screen(b.b[0], b.b[2], b.b[1], this.size.w, this.size.h), n = 7, k = Math.hypot(q.x - p.x, q.y - p.y) * 0.1; for (const [lw, c] of [[7 * unit, `rgba(${this.game.spark?.[0] ?? "120,170,255"},${0.35 * (1 - b.t)})`], [2.4 * unit, `rgba(${this.game.spark?.[1] ?? "235,245,255"},${1 - b.t})`]] as [number, string][]) { g.beginPath(); g.moveTo(p.x, p.y); for (let j = 1; j < n; j++) g.lineTo(mix(p.x, q.x, j / n) + Math.sin(b.seed * 7 + j * 12.9 + Math.floor(b.t * 4) * 3) * k, mix(p.y, q.y, j / n) + Math.cos(b.seed * 5 + j * 7.7 + Math.floor(b.t * 4) * 5) * k); g.lineTo(q.x, q.y); g.lineWidth = lw; g.strokeStyle = c; g.lineJoin = "round"; g.stroke(); } }
    for (let i = this.floats.length - 1; i >= 0; i--) { const f = this.floats[i]; f.t += dt * 0.9; if (f.t >= 1) { this.floats.splice(i, 1); continue; } const p = this.at(f.x, f.y, f.z + f.t * 0.9); g.globalAlpha = Math.min(1, (1 - f.t) * 2); tag(g, f.text, p.x, p.y, Math.max(13, 16 * unit), f.color); g.globalAlpha = 1; }
    if (!s.over) this.minimap(g, s);
  }
  /** Freie Felder rund um den Siedler, solange gebaut wird */
  private grid(g: CanvasRenderingContext2D, size: number): void {
    const c = this.ghost ? { x: this.ghost[0] + size / 2, y: this.ghost[1] + size / 2 } : this.me; if (!c) return;
    const R = 4, X = Math.floor(c.x), Y = Math.floor(c.y); g.lineWidth = 1;
    for (let y = Y - R; y <= Y + R; y++) for (let x = X - R; x <= X + R; x++) { const i = y * this.land.w + x, d = Math.hypot(x + 0.5 - c.x, y + 0.5 - c.y); if (d > R + 0.3 || this.land.tiles[i] === undefined || this.land.tiles[i] >= T.Water || this.land.tiles[i] === T.Mud || this.taken[i]) continue; const p = [[x, y], [x + 1, y], [x + 1, y + 1], [x, y + 1]].map(([a, b]) => this.at(a, b, 0.03)); g.strokeStyle = `rgba(255,255,255,${0.42 * (1 - d / (R + 1))})`; g.beginPath(); p.forEach((q, n) => (n ? g.lineTo(q.x, q.y) : g.moveTo(q.x, q.y))); g.closePath(); g.stroke(); }
  }

  // ---------- Kleine Karte ----------
  private drawMini(): void { this.mini = paintLand(this.land, this.game.map); }
  private minimap(g: CanvasRenderingContext2D, s: S): void {
    const tv = this.you < 0, S = tv ? Math.min(330, this.size.h * 0.36) : Math.max(84, Math.min(124, this.size.w * 0.24)), x0 = tv ? 18 : 10, y0 = tv ? this.size.h - S - 18 : 56 + this.panel.inset, k = S / this.land.w; this.miniAt = { x: x0, y: y0, s: S };
    g.save(); g.beginPath(); g.roundRect(x0, y0, S, S, 10); g.globalAlpha = 0.93; g.fillStyle = "#000"; g.fill(); g.clip(); g.imageSmoothingEnabled = false; g.drawImage(this.mini!, x0, y0, S, S); g.globalAlpha = 1;
    for (const id in s.b) { const b = s.b[id], z = this.game.defs.builds[b[0]].size; g.fillStyle = COLOR[this.lobby.seats[b[5]]?.color ?? 7]; g.fillRect(x0 + b[1] * k, y0 + b[2] * k, Math.max(1.6, z * k), Math.max(1.6, z * k)); }
    if (Math.sin(S_time() * 7) > -0.3) for (const q of this.game.marks?.(s, this) ?? []) { g.strokeStyle = q.c; g.lineWidth = tv ? 4 : 2.5; g.beginPath(); g.arc(x0 + q.x * k, y0 + q.y * k, tv ? 11 : 6, 0, 7); g.stroke(); }
    for (const id in s.m) { const m = s.m[id], r = 1.1 + this.game.defs.mobs[m[0]].size * 1.7 * (tv ? 1.5 : 1); g.fillStyle = "#ff2a1e"; g.beginPath(); g.arc(x0 + m[1] * k, y0 + m[2] * k, r, 0, 7); g.fill(); }
    s.h.forEach((h, i) => { g.fillStyle = COLOR[this.lobby.seats[i]?.color ?? 7]; g.strokeStyle = i === this.you ? "#fff" : "#000"; g.lineWidth = 1.5; g.beginPath(); g.arc(x0 + h[0] * k, y0 + h[1] * k, i === this.you ? 4 : tv ? 5 : 3, 0, 7); g.fill(); g.stroke(); });
    g.restore(); g.strokeStyle = "rgba(255,255,255,.35)"; g.lineWidth = 1.5; g.beginPath(); g.roundRect(x0, y0, S, S, 10); g.stroke();
  }

  // ---------- Finger und Maus ----------
  allowed(k: number, x: number, y: number): boolean { const d = this.game.defs.builds[k]; return fits(this.land, (c) => this.taken[c] > 0, d, x, y) && (this.game.may?.(this.s, this, k, x, y) ?? true); }
  private spot(px: number, py: number): [number, number] { return this.stage.pick(px, py, this.size.w, this.size.h); }
  private aim(px: number, py: number): void { const [x, y] = this.spot(px, py), d = this.game.defs.builds[this.placing], n = snap(this.land, d, Math.floor(x - (d.vein || d.socket ? 0 : (d.size - 1) * 0.5) + (d.size > 1 && !d.vein && !d.socket ? 0.5 : 0)), Math.floor(y - (d.vein || d.socket ? 0 : (d.size - 1) * 0.5) + (d.size > 1 && !d.vein && !d.socket ? 0.5 : 0))); this.ghost = n; }
  private place(): void {
    if (this.placing < 0 || !this.ghost) return;
    const [x, y] = this.ghost, c = y * this.land.w + x; if (this.painted.has(c)) return;
    if (!this.allowed(this.placing, x, y)) { if (!this.painted.size) { this.float(x + 0.5, y + 0.5, "geht hier nicht", "#ff8f7a", 0.6); sound("square", 150, 110, 0.1, 0.05); } return; }
    this.painted.add(c); this.send({ c: "build", k: this.placing, x, y }); buzz(10);
  }
  choose(k: number): void { this.placing = k; this.picked = 0; this.ghost = null; this.painted.clear(); this.look.x = this.look.y = 0; }
  private lines(): boolean { const d = this.game.defs.builds[this.placing]; return d.size === 1 && !d.shot && !d.lure; }
  private listen(): void {
    const el = document.querySelector<HTMLCanvasElement>("#view")!, F = this.fingers;
    el.addEventListener("pointerdown", (e) => {
      if (!this.lobby.running || this.you < 0 || e.button > 0) { if (e.button === 2) this.panel.cancel(); return; }
      try { el.setPointerCapture(e.pointerId); } catch { /* schon weg */ }
      F.set(e.pointerId, { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, moved: false }); this.pinch = 0;
      if (F.size === 1 && this.placing >= 0) { this.painted.clear(); this.aim(e.clientX, e.clientY); if (this.lines()) this.place(); }
    });
    el.addEventListener("pointermove", (e) => {
      const f = F.get(e.pointerId);
      if (!f) { if (e.pointerType === "mouse" && this.placing >= 0) this.aim(e.clientX, e.clientY); return; }
      const dx = e.clientX - f.x, dy = e.clientY - f.y; f.x = e.clientX; f.y = e.clientY; if (Math.hypot(f.x - f.x0, f.y - f.y0) > 10) f.moved = true;
      if (F.size === 2) { const [p, q] = [...F.values()], d = Math.hypot(p.x - q.x, p.y - q.y); if (this.pinch) this.zoom = Math.max(0.65, Math.min(2.1, this.zoom * (this.pinch / d))); this.pinch = d; return; }
      if (this.placing >= 0) { this.aim(f.x, f.y); if (this.lines()) this.place(); return; }
      if (f.moved) { const k = (this.stage.eye.span * 1.15) / Math.min(this.size.w, this.size.h - this.size.lift); this.look.x = Math.max(-16, Math.min(16, this.look.x - dx * k)); this.look.y = Math.max(-16, Math.min(16, this.look.y - dy * k * 1.2)); }
    });
    const up = (e: PointerEvent, tap: boolean) => {
      const f = F.get(e.pointerId); F.delete(e.pointerId); const two = this.pinch > 0; if (!f || two) { if (!F.size) this.pinch = 0; return; }
      if (this.placing >= 0) { if (tap && !this.lines()) { this.painted.clear(); const was = this.painted.size; this.place(); if (this.painted.size > was) this.panel.placed(); } if (e.pointerType !== "mouse") this.ghost = null; return; }
      if (tap && !f.moved) this.tap(f.x, f.y);
    };
    el.addEventListener("pointerup", (e) => up(e, true)); el.addEventListener("pointercancel", (e) => up(e, false));
    el.addEventListener("wheel", (e) => { this.zoom = Math.max(0.65, Math.min(2.1, this.zoom * (e.deltaY > 0 ? 1.12 : 0.89))); }, { passive: true });
    window.addEventListener("keydown", (e) => {
      if (!this.lobby?.running || this.you < 0 || e.repeat || document.activeElement instanceof HTMLInputElement) return;
      if (e.code === "Escape") this.panel.cancel(); else if (/^Digit\d$/.test(e.code)) this.panel.key((Number(e.code[5]) + 9) % 10); else if (e.code === "KeyB") this.panel.menu(); else if (e.code === "KeyU" && this.picked) this.send({ c: "up", id: this.picked });
    });
  }
  private tap(px: number, py: number): void {
    const m = this.miniAt; if (px > m.x && px < m.x + m.s && py > m.y && py < m.y + m.s) { const k = this.land.w / m.s; this.go((px - m.x) * k, (py - m.y) * k); return; }
    const [x, y] = this.spot(px, py);
    // Gebäude ragen nach oben: auch eine Kachel weiter vorn nachsehen
    let id = this.taken[Math.floor(y) * this.land.w + Math.floor(x)]; if (!id) { const [, y2] = this.spot(px, py + (this.size.w / this.stage.eye.span) * 0.55); id = this.taken[Math.floor(y2) * this.land.w + Math.floor(x)]; }
    if (id) { this.picked = this.picked === id ? 0 : id; this.panel.show(this.picked ? "pick" : ""); sound("triangle", 700, 760, 0.05, 0.05); return; }
    if (this.picked) { this.picked = 0; this.panel.show(""); return; }
    this.go(x, y);
  }
  private go(x: number, y: number): void { if (this.s.h[this.you]?.[5]) return; this.send({ c: "go", x, y }); this.marks.push({ x: Math.floor(x) + 0.5, y: Math.floor(y) + 0.5, t: 0 }); this.look.x = this.look.y = 0; }
  input(c: Ctl): object {
    if (c.aEdge) this.panel.menu(); if (c.bEdge) this.send({ c: "run" });
    if (Math.hypot(c.x, c.y) > 0.15) { this.look.x *= 0.8; this.look.y *= 0.8; }
    return { x: Math.round(c.x * 20) / 20, y: Math.round(c.y * 20) / 20 };
  }
  result(s: S, lobby: LobbyMsg): Result { this.lobby = lobby; this.s = s; this.panel.hide(); return this.game.result(s, this); }
  zone(x: number, y: number): number { return this.land.zone[Math.floor(y) * this.land.w + Math.floor(x)] ?? 0; }
}
const isWall = (d: BuildDef) => d.id === "wall" || d.from === "wall";
const S_time = () => performance.now() / 1000;
/** Landkarte, 2 Bildpunkte je Kachel: für die kleine Karte und die Auswahl in der Aufstellung */
export function paintLand(l: { w: number; h: number; tiles: Uint8Array; zone: Uint8Array; veins: [number, number][] }, colors: string[], water = "#3b8fa3"): HTMLCanvasElement {
  const { w, h, tiles, zone, veins } = l, c = document.createElement("canvas"), g = c.getContext("2d")!; c.width = w * 2; c.height = h * 2;
  for (let i = 0; i < w * h; i++) { const t = tiles[i], base = colors[zone[i] % colors.length]; g.fillStyle = t === T.Water ? water : t === T.Rock ? shade(base, -0.5) : t === T.Tree ? shade(base, -0.3) : t === T.Wall || t === T.Prop ? "#3b3a3d" : t === T.Mud ? shade(base, -0.4) : t === T.Road ? shade(base, 0.25) : base; g.fillRect((i % w) * 2, Math.floor(i / w) * 2, 2, 2); }
  g.fillStyle = "#ffd75a"; for (const [x, y] of veins) g.fillRect(x * 2, y * 2, 4, 4);
  return c;
}
