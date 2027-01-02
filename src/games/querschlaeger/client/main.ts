// src/games/querschlaeger/client/main.ts — Darstellung: Panzer von oben, alles gezeichnet
import { Bits, buzz, COLOR, layer, mix, mixAngle, runGame, shade, sound, tag, TEAM, type Area, type Ctl, type View } from "../../../kit/client";
import type { LobbyMsg } from "../../../kit/rooms";
import { MAPS } from "../maps";

type Snap = { g?: string; tm: number; sc: number[]; over: boolean; win: number; p: number[][]; b: number[][]; i: number[]; ev: (string | number)[][] };
type Intro = { w: number; h: number; g: string; tint: string; name: string; goal: number; mode: string };
type G = CanvasRenderingContext2D;
const FONT = '"Saira Stencil One", system-ui, sans-serif';
const PICK = ["", "Flummi", "Fächer", "Brocken", "Rakete", "Lenkrakete", "Mine", "Schild", "Turbo", "Repariert"];
const PICK_COLOR = ["", "#6df07a", "#ffd02e", "#ff6a4a", "#ff9a3c", "#c9a2ff", "#ff5470", "#7cc4ff", "#ff9df0", "#ffffff"];
/** Boden, Bodenmuster, Wand oben, Wandseite */
const TINT: Record<string, string[]> = {
  werk: ["#6c7378", "#626a6f", "#c9c4b6", "#837d70"], gras: ["#6f9457", "#668b4f", "#d9cfb4", "#8c8064"], nacht: ["#4a5378", "#434c70", "#aab6e0", "#5a6592"],
  sand: ["#d3b27a", "#caa86e", "#9b5f43", "#6b3d2b"], neon: ["#2c3040", "#282c3a", "#5de0c8", "#23806f"],
};
/** Abpraller in der Zielhilfe je Geschoss; -1 = keine */
const GUIDE = [2, 2, 1, 1, 0, 0, -1];
/** Steuerung am Handy, merkt sich jedes Gerät selbst */
const AIMS = [
  { id: "ziehen", label: "weit ziehen feuert", hint: "Zielen, weit ziehen feuert" },
  { id: "loslassen", label: "Loslassen feuert", hint: "Ziehen zielt, loslassen feuert" },
  { id: "selbst", label: "zielt von selbst", hint: "Tippen oder halten feuert" },
];
const aims = {
  i: (() => { try { return Math.max(0, AIMS.findIndex((a) => a.id === localStorage.getItem("qs-steuerung"))); } catch { return 0; } })(),
  get now() { return AIMS[this.i]; },
  show() { const el = document.querySelector("#right span"); if (el) el.textContent = this.now.hint; },
  next() { this.i = (this.i + 1) % AIMS.length; try { localStorage.setItem("qs-steuerung", this.now.id); } catch { /* privater Modus */ } this.show(); },
};
const disc = (g: G, x: number, y: number, r: number, c: string) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
const box = (g: G, x: number, y: number, w: number, h: number, r: number, c: string) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
const hash = (x: number, y: number) => { const r = Math.sin(x * 127.1 + y * 311.7) * 43758.5; return r - Math.floor(r); };

/** Boden, Wasser, Wände, Holz; auch für die kleinen Kartenbilder in der Aufstellung */
function terrain(g: G, grid: string, w: number, h: number, tint: string): void {
  const [floor, line, top, side] = TINT[tint] ?? TINT.werk, at = (x: number, y: number) => grid[y * w + x] ?? "#", solid = (x: number, y: number) => at(x, y) === "#";
  g.fillStyle = floor; g.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const q = hash(x, y);
    if (tint === "werk" || tint === "neon") { g.strokeStyle = line; g.lineWidth = 0.05; g.strokeRect(x, y, 1, 1); if (q > 0.9) { g.fillStyle = line; g.fillRect(x + 0.2, y + 0.2, 0.6, 0.6); } }
    else { g.fillStyle = line; for (let k = 0; k < 3; k++) { const u = hash(x + k * 7, y), v = hash(x, y + k * 5); tint === "nacht" ? g.fillRect(x + u * 0.8, y + v * 0.8, 0.2, 0.2) : g.fillRect(x + u * 0.8, y + v, 0.22, 0.05); } }
  }
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (at(x, y) === "~") { g.fillStyle = shade(tint === "sand" ? "#c9b07a" : "#55634a", -0.2); g.fillRect(x - 0.08, y - 0.08, 1.16, 1.16); }
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (at(x, y) === "~") { g.fillStyle = "#3a8fb5"; g.fillRect(x, y, 1.01, 1.01); g.fillStyle = "rgba(255,255,255,.22)"; g.fillRect(x + hash(x, y) * 0.5, y + 0.3 + hash(y, x) * 0.4, 0.4, 0.06); }
  g.fillStyle = "rgba(0,0,0,.28)";
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (solid(x, y) || at(x, y) === "x") g.fillRect(x + 0.12, y + 0.18, 1, 1);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    if (at(x, y) === "x") {
      box(g, x + 0.03, y + 0.03, 0.94, 0.94, 0.06, "#7b4e27"); box(g, x + 0.03, y + 0.03, 0.94, 0.8, 0.06, "#c08a4c");
      g.fillStyle = "#8d5f30"; for (const k of [0.26, 0.5]) g.fillRect(x + 0.05, y + k, 0.9, 0.04); g.fillRect(x + 0.16, y + 0.05, 0.09, 0.76); g.fillRect(x + 0.75, y + 0.05, 0.09, 0.76);
    } else if (solid(x, y)) { g.fillStyle = side; g.fillRect(x, y, 1.01, 1.01); }
  }
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (solid(x, y)) {
    g.fillStyle = top; g.fillRect(x, y, 1.01, solid(x, y + 1) ? 1.01 : 0.78);
    g.fillStyle = "rgba(255,255,255,.28)"; if (!solid(x, y - 1)) g.fillRect(x, y, 1.01, 0.07); if (!solid(x - 1, y)) g.fillRect(x, y, 0.07, 0.78);
    if (hash(x + 3, y) > 0.7) { g.fillStyle = "rgba(0,0,0,.09)"; g.fillRect(x + 0.25, y + 0.25, 0.4, 0.3); }
  }
}
function bushes(g: G, grid: string, w: number): void {
  for (let i = 0; i < grid.length; i++) if (grid[i] === ",") for (let k = 0; k < 6; k++) { const x = (i % w) + 0.15 + hash(i, k) * 0.7, y = Math.floor(i / w) + 0.15 + hash(k, i) * 0.7; disc(g, x, y, 0.3, k % 2 ? "#3e7a3a" : "#56994a"); disc(g, x - 0.06, y - 0.08, 0.14, "#75b85f"); }
}

class PanzerView implements View<Snap> {
  private m!: Intro; private grid = ""; private lobby!: LobbyMsg;
  private ground: HTMLCanvasElement | null = null; private cover: HTMLCanvasElement | null = null; private tracks: HTMLCanvasElement | null = null; private size = 0;
  private bits = new Bits(); private smoke = new Bits(); private shake = 0; private clock = 0; private last: number[][] = [];
  private pops: { x: number; y: number; text: string; left: number; color: string }[] = [];
  private rings: { x: number; y: number; left: number; r: number }[] = [];
  private kick: number[] = [];
  private me = { x: 0, y: 0 }; private aimNow = NaN; private keyAim = NaN; private at = { ox: 0, oy: 0, s: 1 };
  /** Loslassen feuert: bis wann der Schuss gemeldet wird, und wie weit dieser Daumen schon gezogen hat */
  private fireTill = 0; private held = false; private pulled = 0; private pull = 0; private now: Snap | null = null;

  start(m: Intro, l: LobbyMsg): void { this.m = m; this.grid = m.g; this.lobby = l; this.ground = this.cover = this.tracks = null; this.bits.list = []; this.smoke.list = []; this.pops = []; this.rings = []; this.last = []; this.kick = []; this.keyAim = NaN; this.fireTill = 0; this.held = false; this.now = null; aims.show(); }
  private color(i: number): string { return TEAM[this.lobby.seats[i]?.team ?? 0].color; }

  snap(s: Snap, l: LobbyMsg): void {
    this.lobby = l; this.now = s;
    if (s.g) { this.grid = s.g; this.ground = null; }
    for (const e of s.ev) {
      const [k, n, m] = e as [string, number, number], p = s.p[n];
      if ((k === "shot" || k === "mine") && n === l.you) this.fireTill = 0;
      if (k === "shot") { this.kick[n] = 1; const x = p[0] + Math.cos(p[3]) * 0.75, y = p[1] + Math.sin(p[3]) * 0.75; this.bits.burst(x, y, 6, 4, ["#fff2b0", "#ffb52e"], 0.14, 0.2); this.smoke.burst(x, y, 3, 1, ["rgba(230,230,225,.7)"], 0.3, 0.5); sound("noise", m === 3 ? 900 : 1600, 120, m === 3 ? 0.3 : 0.16, 0.22); sound("triangle", m === 1 ? 420 : 200, 60, 0.12, 0.25); }
      else if (k === "mine") sound("square", 160, 90, 0.12, 0.12);
      else if (k === "boom") {
        const r = Number(e[3]);
        this.shake = Math.min(1, this.shake + 0.45); this.rings.push({ x: n, y: m, left: 0.35, r });
        this.bits.burst(n, m, 24, 7, ["#fff2b0", "#ffb52e", "#ff6a2e"], 0.24, 0.5); this.smoke.burst(n, m, 9, 1.8, ["rgba(60,58,56,.7)", "rgba(120,116,110,.55)"], 0.6, 1.1);
        sound("noise", 1000, 60, 0.5, 0.4); sound("triangle", 140, 35, 0.35, 0.3);
      } else if (k === "wall") { this.bits.burst(n, m, 5, 5, ["#fff", "#ffe28a"], 0.1, 0.25); sound("sine", 900 + Math.random() * 500, 1500, 0.06, 0.05); }
      else if (k === "clash") { this.bits.burst(n, m, 10, 6, ["#fff", "#ffd76a"], 0.13, 0.3); sound("square", 1200, 300, 0.1, 0.08); }
      else if (k === "wood") { this.bits.burst((n % this.m.w) + 0.5, Math.floor(n / this.m.w) + 0.5, 14, 5, ["#c08a4c", "#7b4e27", "#e0b070"], 0.22, 0.6); sound("noise", 1400, 200, 0.25, 0.3); }
      else if (k === "hit") { this.bits.burst(p[0], p[1], 10, 5, ["#ffb52e", "#fff", "#555"], 0.15, 0.4); sound("square", 220, 90, 0.14, 0.18); if (n === l.you) { buzz(50); this.shake = Math.max(this.shake, 0.5); } }
      else if (k === "shield") { this.rings.push({ x: p[0], y: p[1], left: 0.35, r: 1 }); sound("sine", 600, 1100, 0.2, 0.2); }
      else if (k === "die") {
        this.shake = Math.min(1, this.shake + 0.6); this.rings.push({ x: p[0], y: p[1], left: 0.35, r: 1.7 });
        this.bits.burst(p[0], p[1], 26, 8, ["#ffd76a", "#ff7a2e", this.color(n), "#3a3a3a"], 0.24, 0.8); this.smoke.burst(p[0], p[1], 10, 1.6, ["rgba(50,50,52,.75)", "rgba(110,108,104,.6)"], 0.8, 1.4);
        sound("noise", 1200, 50, 0.7, 0.5); sound("triangle", 120, 30, 0.5, 0.4);
        this.pops.push({ x: p[0], y: p[1] - 0.7, text: m === n ? "Eigentor!" : `von ${l.seats[m]?.name ?? ""}`, left: 1.5, color: m === n ? "#ffd76a" : "#fff" });
        if (n === l.you) buzz([80, 40, 160]); else if (m === l.you) buzz(30);
        this.stamp((g) => { for (let i = 0; i < 7; i++) disc(g, p[0] + (Math.random() - 0.5) * 0.9, p[1] + (Math.random() - 0.5) * 0.9, 0.2 + Math.random() * 0.3, "rgba(20,18,16,.28)"); });
      } else if (k === "item") { this.pops.push({ x: p[0], y: p[1] - 0.7, text: PICK[m], left: 1.1, color: PICK_COLOR[m] }); sound("square", 500, 1000, 0.12, 0.08); if (n === l.you) buzz(15); }
      else if (k === "spawn") this.last[n] = [];
      else if (k === "win") [392, 523, 659, 784].forEach((f, i) => sound("square", f, f, 0.2, 0.08, i * 0.12));
    }
    for (const q of s.b) if (q[3] === 4 || q[3] === 5) this.smoke.burst(q[1] - Math.cos(q[5]) * 0.3, q[2] - Math.sin(q[5]) * 0.3, 1, 0.3, ["rgba(225,222,215,.55)"], 0.26, 0.6);
    // Kettenspuren
    s.p.forEach((p, i) => {
      const o = this.last[i];
      if (p[4] && o?.length && Math.hypot(p[0] - o[0], p[1] - o[1]) < 0.22) return;
      this.last[i] = p[4] ? [p[0], p[1]] : [];
      if (p[4] && o?.length) this.stamp((g) => { g.save(); g.translate(p[0], p[1]); g.rotate(p[2]); g.fillStyle = "rgba(0,0,0,.09)"; g.fillRect(-0.12, -0.42, 0.14, 0.2); g.fillRect(-0.12, 0.22, 0.14, 0.2); g.restore(); });
    });
  }
  private stamp(f: (g: G) => void): void { const g = this.tracks?.getContext("2d"); if (g) f(g); }

  private tank(g: G, i: number, p: number[], x: number, y: number, dir: number, aim: number): void {
    const c = this.color(i), own = COLOR[this.lobby.seats[i]?.color ?? 0], roll = (x * Math.cos(dir) + y * Math.sin(dir)) * 1;
    g.save(); g.translate(x, y);
    if (p[5]) g.globalAlpha = 0.55 + 0.35 * Math.sin(this.clock * 16);
    if (p[8]) g.globalAlpha = 0.45;
    g.save(); g.translate(0.07, 0.1); g.rotate(dir); box(g, -0.46, -0.44, 0.92, 0.88, 0.1, "rgba(0,0,0,.3)"); g.restore();
    g.save(); g.rotate(dir);
    for (const q of [-0.46, 0.22]) {
      box(g, -0.48, q, 0.96, 0.24, 0.07, "#25282c"); g.fillStyle = "#4a4f55";
      for (let k = 0; k < 6; k++) { const u = ((((k / 6) * 0.96 - roll) % 0.96) + 0.96) % 0.96; if (u < 0.88) g.fillRect(-0.46 + u, q + 0.02, 0.06, 0.2); }
    }
    box(g, -0.42, -0.29, 0.84, 0.58, 0.09, shade(c, -0.3)); box(g, -0.4, -0.27, 0.78, 0.52, 0.08, c);
    g.fillStyle = shade(c, 0.35); g.beginPath(); g.moveTo(0.38, -0.2); g.lineTo(0.24, -0.24); g.lineTo(0.24, 0.22); g.lineTo(0.38, 0.18); g.fill();
    g.fillStyle = shade(c, -0.45); for (const k of [-0.34, -0.28, -0.22]) g.fillRect(k, -0.16, 0.03, 0.32);
    g.restore();
    const back = (this.kick[i] ?? 0) * 0.13;
    g.rotate(aim);
    const fat = p[9] >= 3 && p[9] < 6 ? 0.13 : 0.085;
    box(g, 0.05 - back, -fat, 0.62, fat * 2, 0.03, "#2c3036"); box(g, 0.05 - back, -fat, 0.6, fat * 1.1, 0.03, "#6b727a"); box(g, 0.58 - back, -fat - 0.03, 0.12, fat * 2 + 0.06, 0.03, p[9] ? PICK_COLOR[p[9]] : "#2c3036");
    disc(g, -0.02, 0.02, 0.255, shade(c, -0.4)); disc(g, -0.02, 0, 0.24, shade(c, 0.12)); disc(g, -0.04, 0, 0.13, "#22262b"); disc(g, -0.04, 0, 0.1, own);
    g.restore();
    if (p[6]) { g.strokeStyle = "#9fdcff"; g.lineWidth = 0.06; g.globalAlpha = 0.65 + 0.25 * Math.sin(this.clock * 6); g.beginPath(); g.arc(x, y, 0.66, 0, 7); g.stroke(); g.globalAlpha = 1; }
  }

  /** Patrone: Messinghülse mit Rand, Kupferspitze und einem Ring in Teamfarbe. Spitze zeigt nach rechts */
  private round(g: G, c: string): void {
    g.fillStyle = "#191b1e"; g.beginPath(); g.roundRect(-0.33, -0.16, 0.42, 0.32, 0.04); g.fill(); g.beginPath(); g.moveTo(0.05, -0.16); g.quadraticCurveTo(0.32, -0.13, 0.42, 0); g.quadraticCurveTo(0.32, 0.13, 0.05, 0.16); g.fill();
    g.fillStyle = "#8f6a22"; g.fillRect(-0.29, -0.125, 0.05, 0.25);
    g.fillStyle = "#d9a93f"; g.fillRect(-0.22, -0.11, 0.28, 0.22); g.fillStyle = "#f8e09a"; g.fillRect(-0.22, -0.075, 0.28, 0.05);
    g.fillStyle = c; g.fillRect(-0.05, -0.11, 0.09, 0.22);
    g.fillStyle = "#b8683a"; g.beginPath(); g.moveTo(0.07, -0.11); g.quadraticCurveTo(0.27, -0.09, 0.36, 0); g.quadraticCurveTo(0.27, 0.09, 0.07, 0.11); g.fill();
    g.fillStyle = "#eaa67c"; g.beginPath(); g.moveTo(0.08, -0.08); g.quadraticCurveTo(0.22, -0.065, 0.28, -0.02); g.lineTo(0.08, -0.03); g.fill();
  }
  private rocket(g: G, c: string, z: number): void {
    g.save(); g.scale(z, z);
    g.fillStyle = "#191b1e"; g.beginPath(); g.moveTo(-0.24, -0.17); g.lineTo(-0.06, -0.07); g.lineTo(-0.06, 0.07); g.lineTo(-0.24, 0.17); g.fill();
    box(g, -0.22, -0.085, 0.34, 0.17, 0.03, "#eef0ea"); g.fillStyle = c; g.fillRect(-0.12, -0.085, 0.09, 0.17);
    g.beginPath(); g.moveTo(0.11, -0.085); g.lineTo(0.27, 0); g.lineTo(0.11, 0.085); g.fill();
    g.restore();
  }
  private mine(g: G, c: string, lit: boolean): void {
    g.fillStyle = "#191b1e"; for (let k = 0; k < 8; k++) { g.save(); g.rotate((k * Math.PI) / 4); g.fillRect(-0.035, -0.29, 0.07, 0.58); g.restore(); }
    disc(g, 0, 0, 0.21, "#3a4047"); disc(g, 0, 0, 0.15, c); disc(g, 0, 0, 0.07, lit ? "#fff" : "#191b1e");
  }

  /** Flugbahn mit Abprallern als Punkte: zeigt, wohin der eigene Schuss geht */
  private preview(g: G, x: number, y: number, a: number, most: number): void {
    const wall = (u: number, v: number) => { const c = this.grid[Math.floor(v) * this.m.w + Math.floor(u)] ?? "#"; return c === "#" || c === "x"; };
    let px = x + Math.cos(a) * 0.6, py = y + Math.sin(a) * 0.6, dx = Math.cos(a) * 0.1, dy = Math.sin(a) * 0.1, bounces = 0;
    if (most < 0 || wall(px, py)) return;
    for (let i = 0; i < 150 && bounces <= most - (most === 2 ? 1 : 0); i++) {
      const nx = px + dx, ny = py + dy;
      if (wall(nx, ny)) { const hx = wall(nx, py), hy = wall(px, ny); if (hx || !hy) dx = -dx; if (hy || !hx) dy = -dy; bounces++; continue; }
      px = nx; py = ny;
      if (i % 5 === 2) { g.globalAlpha = Math.max(0.1, 0.75 - i / 170) * (bounces ? 0.7 : 1); disc(g, px, py, 0.055, "#fff"); }
    }
    g.globalAlpha = 1;
  }

  draw(g: G, area: Area, a: Snap, b: Snap, t: number, dt: number): void {
    this.clock += dt;
    const { w, h } = this.m, l = this.lobby, bar = 44, s = Math.floor(Math.min(area.w / w, (area.h - bar) / h) * 4) / 4, tall = area.h > area.w * 0.9;
    const ox = area.x + (area.w - w * s) / 2, oy = area.y + bar + (area.h - bar - h * s) / (tall ? 3 : 1), px = s * Math.min(2, devicePixelRatio || 1);
    this.at = { ox, oy, s };
    if (this.size !== px) { this.ground = this.cover = this.tracks = null; this.size = px; }
    this.ground ??= layer(w * px, h * px, (q) => { q.scale(px, px); terrain(q, this.grid, w, h, this.m.tint); });
    this.cover ??= layer(w * px, h * px, (q) => { q.scale(px, px); bushes(q, this.grid, w); });
    this.tracks ??= layer(w * px, h * px, (q) => q.scale(px, px));
    this.shake = Math.max(0, this.shake - dt * 2.4);
    const k = this.shake * this.shake * 0.14;
    g.save(); g.translate(ox, oy); g.beginPath(); g.rect(0, 0, w * s, h * s); g.clip(); g.scale(s, s); g.translate(Math.sin(this.clock * 73) * k, Math.cos(this.clock * 89) * k);
    g.drawImage(this.ground, 0, 0, w, h); g.drawImage(this.tracks, 0, 0, w, h);
    for (let i = 0; i < b.i.length; i += 2) {
      const x = (b.i[i] % w) + 0.5, y = Math.floor(b.i[i] / w) + 0.5, n = b.i[i + 1], c = PICK_COLOR[n], z = 0.36 + Math.sin(this.clock * 4 + x) * 0.02;
      box(g, x - z, y - z, z * 2, z * 2, 0.1, "#23272d"); g.strokeStyle = c; g.lineWidth = 0.07; g.stroke(); g.save(); g.translate(x, y); g.lineCap = "round";
      if (n === 1) { disc(g, 0, 0.05, 0.13, c); g.lineWidth = 0.05; g.beginPath(); g.arc(0, -0.05, 0.22, 3.6, 5.8); g.stroke(); }
      else if (n === 2) { g.lineWidth = 0.08; g.beginPath(); for (const q of [-0.6, 0, 0.6]) { g.moveTo(0, 0.18); g.lineTo(Math.sin(q) * 0.36, 0.18 - Math.cos(q) * 0.36); } g.stroke(); }
      else if (n === 3) disc(g, 0, 0, 0.21, c);
      else if (n === 4 || n === 5) { g.rotate(-Math.PI / 4); this.rocket(g, c, 1); if (n === 5) { g.lineWidth = 0.04; g.beginPath(); g.arc(0, 0, 0.27, 0, 7); g.stroke(); } }
      else if (n === 6) this.mine(g, c, true);
      else if (n === 7) { g.fillStyle = c; g.beginPath(); g.moveTo(0, -0.24); g.lineTo(0.2, -0.14); g.quadraticCurveTo(0.18, 0.14, 0, 0.24); g.quadraticCurveTo(-0.18, 0.14, -0.2, -0.14); g.fill(); }
      else if (n === 8) { g.lineWidth = 0.08; g.lineJoin = "round"; g.beginPath(); for (const q of [-0.16, 0.04]) { g.moveTo(q, -0.16); g.lineTo(q + 0.15, 0); g.lineTo(q, 0.16); } g.stroke(); }
      else { g.fillStyle = "#e8413c"; g.fillRect(-0.07, -0.21, 0.14, 0.42); g.fillRect(-0.21, -0.07, 0.42, 0.14); }
      g.restore();
    }
    const pos = b.p.map((p, i) => { const o = a.p[i] ?? p, far = Math.hypot(o[0] - p[0], o[1] - p[1]) > 1; return far ? [p[0], p[1], p[2], p[3]] : [mix(o[0], p[0], t), mix(o[1], p[1], t), mixAngle(o[2], p[2], t), mixAngle(o[3], p[3], t)]; });
    const you = b.p[l.you];
    if (you?.[4]) {
      const q = pos[l.you];
      this.me = { x: q[0], y: q[1] };
      if (!Number.isNaN(this.aimNow)) q[3] = this.aimNow; // eigenes Rohr sofort, ohne Umweg über den Server
      g.strokeStyle = "#fff"; g.globalAlpha = 0.7; g.lineWidth = 0.05; g.setLineDash([0.22, 0.16]); g.lineDashOffset = -this.clock * 0.4; g.beginPath(); g.arc(q[0], q[1], 0.72, 0, 7); g.stroke(); g.setLineDash([]); g.globalAlpha = 1;
      if (!b.over) this.preview(g, q[0], q[1], q[3], GUIDE[you[9]] ?? 2);
    }
    this.kick = this.kick.map((v) => Math.max(0, v - dt * 7));
    b.p.forEach((p, i) => { if (p[4] && !(p[8] && l.you >= 0 && l.seats[i]?.team !== l.seats[l.you]?.team)) this.tank(g, i, p, pos[i][0], pos[i][1], pos[i][2], pos[i][3]); });
    for (const q of b.b) {
      const o = a.b.find((v) => v[0] === q[0]), x = o ? mix(o[1], q[1], t) : q[1], y = o ? mix(o[2], q[2], t) : q[2], c = TEAM[q[4]].color, r = q[3] === 3 ? 0.2 : 0.13;
      if (q[3] >= 4) {
        g.save(); g.translate(x, y);
        if (q[3] === 6) this.mine(g, c, this.clock % 0.8 < 0.4);
        else { g.rotate(o ? mixAngle(o[5], q[5], t) : q[5]); g.fillStyle = "#ffd76a"; g.beginPath(); g.moveTo(-0.24, -0.08); g.lineTo(-0.45 - Math.random() * 0.2, 0); g.lineTo(-0.24, 0.08); g.fill(); this.rocket(g, c, 1.25); }
        g.restore();
        continue;
      }
      if (q[3] === 0) {
        // Nur ein dünner Luftzug, keine Leuchtspur
        const u = q[5], dx = Math.cos(u), dy = Math.sin(u);
        g.strokeStyle = "#fff"; g.globalAlpha = 0.28; g.lineWidth = 0.05; g.lineCap = "round"; g.beginPath(); g.moveTo(x - dx * 0.4, y - dy * 0.4); g.lineTo(x - dx * 0.8, y - dy * 0.8); g.stroke(); g.globalAlpha = 1;
        g.save(); g.translate(x, y); g.rotate(u); this.round(g, c); g.restore();
        continue;
      }
      if (o) { g.strokeStyle = c; g.globalAlpha = 0.45; g.lineWidth = r * 1.5; g.lineCap = "round"; g.beginPath(); g.moveTo(x - (q[1] - o[1]) * 1.6, y - (q[2] - o[2]) * 1.6); g.lineTo(x, y); g.stroke(); g.globalAlpha = 1; }
      disc(g, x, y, r + 0.05, "#191b1e"); disc(g, x, y, r, c); disc(g, x, y, r * 0.5, "#fff");
    }
    g.drawImage(this.cover, 0, 0, w, h);
    this.smoke.draw(g, dt); this.bits.draw(g, dt);
    for (const r of this.rings) { r.left -= dt; const q = 1 - r.left / 0.35; g.strokeStyle = "#fff2c0"; g.globalAlpha = Math.max(0, 1 - q); g.lineWidth = 0.14 * (1 - q) + 0.02; g.beginPath(); g.arc(r.x, r.y, r.r * q, 0, 7); g.stroke(); }
    g.globalAlpha = 1; this.rings = this.rings.filter((r) => r.left > 0);
    g.restore();
    const sx = (x: number) => ox + x * s, sy = (y: number) => oy + y * s;
    b.p.forEach((p, i) => {
      if (!p[4] || (p[8] && l.you >= 0 && l.seats[i]?.team !== l.seats[l.you]?.team)) return;
      const x = sx(pos[i][0]), y = sy(pos[i][1]), c = this.color(i), z = Math.max(5, s * 0.17);
      tag(g, i === l.you ? "Du" : l.seats[i]?.name ?? "", x, y - s * 0.86 - 4, Math.max(10, s * 0.26), i === l.you ? "#fff" : shade(c, 0.45));
      for (let q = 0; q < 3; q++) { g.fillStyle = "#14161a"; g.fillRect(x + (q - 1.5) * (z + 2) - 1, y + s * 0.62, z + 2, 6); g.fillStyle = q < p[4] ? (p[4] === 1 ? "#ff5a4a" : "#7be06a") : "#444b52"; g.fillRect(x + (q - 1.5) * (z + 2), y + s * 0.62 + 1, z, 4); }
    });
    for (const o of this.pops) { o.left -= dt; o.y -= dt * 0.6; g.globalAlpha = Math.max(0, Math.min(1, o.left * 2)); tag(g, o.text, sx(o.x), sy(o.y), Math.max(12, s * 0.34), o.color); }
    g.globalAlpha = 1; this.pops = this.pops.filter((o) => o.left > 0);
    // Punktestand
    const mid = area.x + area.w / 2, secs = Math.ceil(b.tm), mine = you ? `${you[11]} Treffer${you[9] ? `, ${PICK[you[9]]} ×${you[10]}` : ""}` : "";
    for (const q of [0, 1]) { const x = q ? mid + 38 : mid - 38 - 58; box(g, x, 6, 58, 32, 3, TEAM[q].color); g.font = `24px ${FONT}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#15171a"; g.fillText(String(b.sc[q]), x + 29, 23); }
    tag(g, b.tm < 0 ? "0:00" : `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, "0")}`, mid, 22, 18, b.tm >= 0 && b.tm < 20 ? "#ff7a5a" : "#eef0ea", FONT);
    g.font = "600 13px system-ui, sans-serif"; g.fillStyle = "#c4ccd2"; g.textAlign = "left";
    if (area.w > 560) { g.fillText(this.m.mode === "leben" ? `${this.m.name}, übrige Leben` : `${this.m.name}, bis ${this.m.goal}`, 28, 22); g.textAlign = "right"; g.fillText(mine, area.w - 58, 22); }
    const cy = oy + (h * s) / 2, big = Math.max(34, s * 1.9);
    if (b.tm < 0) { tag(g, String(Math.max(1, Math.ceil(-b.tm))), mid, cy, big * (1 + ((-b.tm) % 1) * 0.4), "#e6e04a", FONT); if (you) tag(g, `Du fährst für ${TEAM[l.seats[l.you].team].name}`, mid, cy - big, Math.max(15, s * 0.6), this.color(l.you), FONT); }
    else if (you && !you[4] && !b.over) tag(g, you[14] ? "Du bist raus" : `Zurück in ${Math.max(1, Math.ceil(you[13]))}`, mid, cy, big * 0.6, "#fff", FONT);
  }

  /** Richtung zum nächsten Gegner, den man sieht und ohne Abpraller trifft */
  private nearest(): number {
    const p = this.now?.p, l = this.lobby, team = l?.seats[l.you]?.team;
    if (!p) return NaN;
    const wall = (u: number, v: number) => { const c = this.grid[Math.floor(v) * this.m.w + Math.floor(u)] ?? "#"; return c === "#" || c === "x"; };
    let best = Infinity, to = NaN;
    p.forEach((o, i) => {
      const dx = o[0] - this.me.x, dy = o[1] - this.me.y, d = Math.hypot(dx, dy), n = Math.ceil(d / 0.2);
      if (i === l.you || !o[4] || o[5] || o[8] || l.seats[i]?.team === team || d >= best) return;
      for (let k = 1; k < n; k++) if (wall(this.me.x + (dx * k) / n, this.me.y + (dy * k) / n)) return;
      best = d; to = Math.atan2(dy, dx);
    });
    return to;
  }
  /** Die beiden anderen Steuerungen. Rückgabe: gefeuert? Die Richtung steht danach in keyAim */
  private thumb(c: Ctl): boolean {
    const now = performance.now(), drive = () => { if (Math.hypot(c.x, c.y) > 0.3) this.keyAim = Math.atan2(c.y, c.x); };
    if (aims.now.id === "selbst") { const to = this.nearest(); if (Number.isNaN(to)) drive(); else this.keyAim = to; return c.aiming || c.a; }
    if (c.aiming) {
      if (!this.held) { this.held = true; this.pulled = 0; }
      this.pull = Math.hypot(c.ax, c.ay); this.pulled = Math.max(this.pulled, this.pull);
      if (this.pull > 0.3) this.keyAim = Math.atan2(c.ay, c.ax);
    } else if (this.held) {
      // Zurück zur Mitte bricht ab, ein kurzer Tipp feuert geradeaus. Lädt das Rohr noch, wartet der Schuss kurz
      this.held = false;
      if (this.pulled <= 0.3 || this.pull > 0.3) this.fireTill = now + 700;
    } else if (now > this.fireTill) drive();
    return now < this.fireTill || c.a;
  }

  input(c: Ctl): object {
    let ax = c.ax, ay = c.ay, fire = Math.hypot(c.ax, c.ay) > 0.62;
    if (aims.i && !c.mouse) { fire = this.thumb(c); ax = ay = 0; if (!Number.isNaN(this.keyAim)) { ax = Math.cos(this.keyAim); ay = Math.sin(this.keyAim); } }
    else if (!c.aiming && c.mouse) { ax = (c.mouse.x - this.at.ox) / this.at.s - this.me.x; ay = (c.mouse.y - this.at.oy) / this.at.s - this.me.y; const l = Math.hypot(ax, ay) || 1; ax /= l; ay /= l; fire = c.mouse.down || c.a; }
    else if (!c.aiming) { // nur Tastatur oder nur linker Daumen: Rohr folgt der Fahrtrichtung
      if (Math.hypot(c.x, c.y) > 0.3) this.keyAim = Math.atan2(c.y, c.x);
      if (!Number.isNaN(this.keyAim)) { ax = Math.cos(this.keyAim); ay = Math.sin(this.keyAim); }
      fire = c.a;
    }
    if (Math.hypot(ax, ay) > 0.25) { this.aimNow = Math.atan2(ay, ax); this.keyAim = this.aimNow; }
    const r = (v: number) => Math.round(v * 100) / 100;
    return { x: r(c.x), y: r(c.y), ax: r(ax), ay: r(ay), f: fire ? 1 : 0 };
  }
  result(s: Snap, l: LobbyMsg) {
    const me = l.seats[l.you];
    return {
      title: s.win < 0 ? "Unentschieden!" : me ? (me.team === s.win ? "Ihr habt gewonnen!" : "Ihr habt verloren") : `${TEAM[s.win].name} gewinnt!`, text: `${TEAM[0].name} ${s.sc[0]} : ${s.sc[1]} ${TEAM[1].name}`,
      rows: s.p.map((p, i) => ({ i, k: p[11], d: p[12] })).sort((x, y) => y.k - x.k || x.d - y.d).map((r) => ({ name: l.seats[r.i]?.name ?? "", color: this.color(r.i), value: `${r.k} Treffer, ${r.d}× raus` })),
    };
  }
}

const previews = new Map<string, HTMLCanvasElement>();
runGame<Snap>({
  id: "querschlaeger", title: "Querschläger", right: "stick", view: new PanzerView(),
  option: { label: () => `Steuerung: ${aims.now.label}`, next: () => aims.next() },
  how: [
    "Links fahren, rechts zielen. Ziehst du rechts weit nach außen, feuert der Panzer.",
    "Im Menü gibt es zwei andere Steuerungen: <b>Loslassen feuert</b> oder <b>zielt von selbst</b>.",
    "Am PC: WASD fährt, die Maus zielt, Klick feuert.",
    "Granaten prallen zweimal ab und treffen <b>auch dich selbst</b>. Die weißen Punkte zeigen die Bahn.",
    "Ein Panzer hält drei Treffer aus. Holz zerbricht, über Wasser kann man schießen, Gebüsch versteckt dich, solange du nicht feuerst.",
    "Kisten: <b>Flummi</b> prallt sechsmal ab, <b>Fächer</b> schießt drei auf einmal, <b>Brocken</b> trifft doppelt, dazu Schild, Turbo und Reparatur.",
    "<b>Rakete</b> explodiert beim Aufprall, <b>Lenkrakete</b> folgt sichtbaren Gegnern, <b>Mine</b> wartet auf den Nächsten. Raketen und Minen kann man abschießen.",
  ],
  preview(option, value) {
    const m = option === "map" ? MAPS.find((q) => q.id === value) : undefined;
    if (!m) return null;
    let c = previews.get(value);
    if (!c) { const w = m.rows[0].length, h = m.rows.length, grid = m.rows.join("").replace(/[AB+]/g, "."); previews.set(value, (c = layer(w * 8, h * 8, (g) => { g.scale(8, 8); terrain(g, grid, w, h, m.tint); bushes(g, grid, w); }))); }
    return c;
  },
});
