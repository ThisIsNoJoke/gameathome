// src/games/kistenkracher/client/main.ts — Darstellung: Lagerhalle von schräg oben, alles gezeichnet
import { Bits, buzz, COLOR, esc, layer, mix, runGame, shade, sound, tag, type Area, type Ctl, type View } from "../../../kit/client";
import type { LobbyMsg } from "../../../kit/rooms";

type Snap = {
  w?: number; h?: number; g?: string; ph: "ready" | "play" | "end"; tm: number; rd: number; win: number; over: boolean;
  p: number[][]; b: number[][]; f: number[][]; i: number[]; x: number[]; ev: (string | number)[][];
};
const BOMB = [
  { name: "Knaller", band: "#e9e2d0" }, { name: "Stern", band: "#ffd02e" }, { name: "Frost", band: "#7fe3ff" },
  { name: "Roller", band: "#ff7ac0" }, { name: "Bohrer", band: "#ff6a2e" }, { name: "Zünder", band: "#6df07a" },
];
const ITEM = ["", "Sternbombe", "Frostbombe", "Rollbombe", "Bohrbombe", "Fernzünder", "+1 Bombe", "+1 Reichweite", "Schneller", "Trittstiefel", "Schild"];
const FONT = '"Lilita One", system-ui, sans-serif';
type G = CanvasRenderingContext2D;

const disc = (g: G, x: number, y: number, r: number, c: string) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
const box = (g: G, x: number, y: number, w: number, h: number, r: number, c: string) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };

/** Bombe in Feldgröße 1, Mittelpunkt 0,0 */
function bomb(g: G, kind: number, spark: number, swell = 1): void {
  g.save(); g.scale(swell, swell);
  const band = BOMB[kind].band;
  if (kind === 1) { g.fillStyle = "#2b2f3a"; g.beginPath(); for (let k = 0; k < 16; k++) { const a = (k / 16) * Math.PI * 2, r = k % 2 ? 0.31 : 0.44; g.lineTo(Math.cos(a) * r, Math.sin(a) * r + 0.03); } g.fill(); disc(g, 0, 0.03, 0.27, "#3b4150"); }
  else if (kind === 4) { box(g, -0.3, -0.26, 0.6, 0.5, 0.12, "#2b2f3a"); g.fillStyle = band; g.beginPath(); g.moveTo(-0.2, 0.22); g.lineTo(0.2, 0.22); g.lineTo(0, 0.46); g.fill(); }
  else if (kind === 5) box(g, -0.34, -0.26, 0.68, 0.6, 0.1, "#2b2f3a");
  else disc(g, 0, 0.03, 0.36, kind === 2 ? "#2c5f86" : "#2b2f3a");
  box(g, -0.33, -0.02, 0.66, 0.12, 0.05, band);
  if (kind === 5) disc(g, 0, 0.2, 0.07, spark > 0.5 ? "#6df07a" : "#1d5a2c");
  disc(g, -0.13, -0.13, 0.08, "rgba(255,255,255,.55)");
  g.strokeStyle = "#d9c49a"; g.lineWidth = 0.06; g.beginPath(); g.moveTo(0.1, -0.28); g.quadraticCurveTo(0.17, -0.45, 0.3, -0.42); g.stroke();
  if (kind !== 5) { disc(g, 0.3, -0.42, 0.07 + spark * 0.06, "#ffb52e"); disc(g, 0.3, -0.42, 0.04, "#fff6d8"); }
  g.restore();
}

function icon(g: G, item: number): void {
  if (item <= 5) return bomb(g, item, 0, 0.8);
  g.lineCap = "round"; g.lineJoin = "round";
  if (item === 6) { bomb(g, 0, 0, 0.75); g.strokeStyle = "#6df07a"; g.lineWidth = 0.1; g.beginPath(); g.moveTo(0.16, 0.22); g.lineTo(0.4, 0.22); g.moveTo(0.28, 0.1); g.lineTo(0.28, 0.34); g.stroke(); }
  else if (item === 7) { g.fillStyle = "#ff6a2e"; g.beginPath(); g.moveTo(0, -0.38); g.bezierCurveTo(0.4, 0, 0.3, 0.34, 0, 0.34); g.bezierCurveTo(-0.3, 0.34, -0.4, 0, 0, -0.38); g.fill(); g.fillStyle = "#ffd76a"; g.beginPath(); g.ellipse(0, 0.16, 0.12, 0.17, 0, 0, 7); g.fill(); }
  else if (item === 8) { g.fillStyle = "#ffd02e"; g.beginPath(); for (const [x, y] of [[0.08, -0.38], [-0.24, 0.06], [-0.02, 0.06], [-0.08, 0.38], [0.24, -0.08], [0.02, -0.08]]) g.lineTo(x, y); g.fill(); }
  else if (item === 9) { g.fillStyle = "#c0563a"; g.beginPath(); for (const [x, y] of [[-0.2, -0.34], [0.06, -0.34], [0.06, 0.04], [0.32, 0.12], [0.32, 0.28], [-0.2, 0.28]]) g.lineTo(x, y); g.fill(); box(g, -0.22, 0.26, 0.56, 0.08, 0.02, "#2b2f3a"); }
  else { g.fillStyle = "#58b7ff"; g.beginPath(); g.moveTo(0, -0.36); g.lineTo(0.3, -0.24); g.quadraticCurveTo(0.3, 0.2, 0, 0.38); g.quadraticCurveTo(-0.3, 0.2, -0.3, -0.24); g.fill(); g.fillStyle = "#c8e8ff"; g.fillRect(-0.04, -0.24, 0.08, 0.46); }
}

class LagerView implements View<Snap> {
  private w = 15; private h = 11; private grid = ""; private lobby!: LobbyMsg;
  private ground: HTMLCanvasElement | null = null; private size = 0;
  private bits = new Bits(); private shake = 0; private clock = 0;
  private pops: { x: number; y: number; text: string; left: number; color: string }[] = [];
  private slides = new Map<number, { from: number; left: number }>();
  private ghosts: { x: number; y: number; color: string; left: number }[] = [];

  start(m: { w: number; h: number; g: string }, l: LobbyMsg): void { this.w = m.w; this.h = m.h; this.grid = m.g; this.lobby = l; this.ground = null; this.bits.list = []; this.pops = []; this.ghosts = []; this.slides.clear(); }

  snap(s: Snap, l: LobbyMsg): void {
    this.lobby = l;
    if (s.g) { if (s.w! !== this.w || s.h! !== this.h) this.ground = null; this.w = s.w!; this.h = s.h!; if (s.g.replace(/[^#]/g, " ") !== this.grid.replace(/[^#]/g, " ")) this.ground = null; this.grid = s.g; }
    const xy = (c: number) => [c % this.w, Math.floor(c / this.w)] as const;
    for (const e of s.ev) {
      const [k, n, m] = e as [string, number, number];
      if (k === "boom") { const ice = n === 2, [x, y] = xy(m); this.shake = Math.min(1, this.shake + 0.5); this.bits.burst(x, y, 16, 7, ice ? ["#bff1ff", "#7fe3ff", "#fff"] : ["#ffd76a", "#ff8a2e", "#5b4a44"], 0.22, 0.7); sound("noise", ice ? 3000 : 900, ice ? 600 : 60, ice ? 0.35 : 0.5, 0.45); sound(ice ? "sine" : "triangle", ice ? 1500 : 140, ice ? 500 : 35, 0.35, 0.3); }
      else if (k === "crate") { const [x, y] = xy(n); this.bits.burst(x, y, 9, 4, ["#c98a45", "#8a5a2b", "#e0ab68"], 0.2, 0.6); }
      else if (k === "wall") { const [x, y] = xy(n); this.shake = Math.min(1, this.shake + 0.15); this.bits.burst(x, y, 5, 2, ["#d8cdb4", "#8f866f"], 0.18, 0.4); sound("square", 90, 45, 0.12, 0.12); }
      else if (k === "push") { this.slides.set(m, { from: n, left: 0.13 }); sound("noise", 700, 250, 0.16, 0.16); }
      else if (k === "drop") sound("sine", 240, 120, 0.1, 0.25);
      else if (k === "kick") sound("triangle", 180, 420, 0.1, 0.25);
      else if (k === "freeze") sound("sine", 1300, 1900, 0.3, 0.2);
      else if (k === "shield") sound("sine", 500, 900, 0.25, 0.25);
      else if (k === "item") { const p = s.p[n]; this.pops.push({ x: p[0], y: p[1] - 0.6, text: ITEM[m], left: 1.1, color: "#fff" }); if (n === l.you) buzz(15); sound("square", 520, 1040, 0.12, 0.08); }
      else if (k === "die") {
        const p = s.p[n], c = COLOR[l.seats[n]?.color ?? 0], by = l.seats[m];
        this.ghosts.push({ x: p[0], y: p[1], color: c, left: 1.4 });
        this.bits.burst(p[0], p[1], 18, 5, [c, shade(c, 0.5), "#fff"], 0.2, 0.9);
        this.pops.push({ x: p[0], y: p[1] - 0.8, text: m === n ? "Eigene Bombe!" : by ? `von ${by.name}` : "Zerquetscht!", left: 1.6, color: "#ffd76a" });
        sound("sawtooth", 500, 70, 0.45, 0.18);
        if (n === l.you) buzz([60, 40, 120]);
      } else if (k === "win") [523, 659, 784, 1046].forEach((f, i) => sound("square", f, f, 0.18, 0.08, i * 0.11));
    }
  }

  // ---------- Boden und Mauern: einmal gemalt ----------
  private paint(s: number): HTMLCanvasElement {
    return layer(this.w * s, (this.h + 0.4) * s, (g) => {
      g.scale(s, s);
      const at = (x: number, y: number) => this.grid[y * this.w + x];
      for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++) {
        g.fillStyle = (x + y) % 2 ? "#3f7d7f" : "#468788"; g.fillRect(x, y, 1.01, 1.01);
        const r = Math.sin(x * 91.7 + y * 47.3) * 43758.5, q = r - Math.floor(r);
        if (q < 0.25) { g.fillStyle = "rgba(0,30,35,.13)"; g.fillRect(x + q * 2, y + 0.3 + q, 0.3, 0.05); }
        if (q > 0.93) { g.strokeStyle = "rgba(255,214,90,.35)"; g.lineWidth = 0.07; g.strokeRect(x + 0.12, y + 0.12, 0.76, 0.76); }
      }
      for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++) {
        if (at(x, y) !== "#") continue;
        g.fillStyle = "rgba(0,20,25,.32)"; g.fillRect(x + 0.1, y + 0.2, 1.05, 1.0);
      }
      for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++) {
        if (at(x, y) !== "#") continue;
        const edge = !x || !y || x === this.w - 1 || y === this.h - 1;
        box(g, x, y + 0.02, 1, 0.98, 0.06, edge ? "#7a6a55" : "#8f8066"); // Vorderseite
        g.fillStyle = "rgba(0,0,0,.18)"; g.fillRect(x, y + 0.84, 1, 0.035); g.fillRect(x + 0.48, y + 0.7, 0.04, 0.15);
        box(g, x, y - 0.24, 1, 0.94, 0.08, edge ? "#cdbb98" : "#e6d6b2"); // Oberseite
        box(g, x + 0.09, y - 0.15, 0.82, 0.74, 0.06, edge ? "#d8c7a4" : "#f0e2c1");
      }
    });
  }
  private crate(g: G, kind: string, x: number, y: number): void {
    g.save(); g.translate(x, y);
    g.fillStyle = "rgba(0,20,25,.3)"; g.fillRect(-0.36, -0.2, 0.96, 0.72);
    if (kind === "x") {
      box(g, -0.46, -0.3, 0.92, 0.78, 0.06, "#8a5526"); g.fillStyle = "rgba(0,0,0,.2)"; g.fillRect(-0.46, 0.36, 0.92, 0.03);
      box(g, -0.46, -0.52, 0.92, 0.76, 0.06, "#d5964f"); g.strokeStyle = "#a86c31"; g.lineWidth = 0.09; g.strokeRect(-0.37, -0.43, 0.74, 0.58);
      g.beginPath(); g.moveTo(-0.35, 0.12); g.lineTo(0.35, -0.4); g.stroke();
    } else { // Rollkiste: Blech auf Rädern
      for (const q of [-0.3, 0.3]) disc(g, q, 0.42, 0.1, "#22262e");
      box(g, -0.42, -0.26, 0.84, 0.66, 0.1, "#3567a8"); box(g, -0.42, -0.5, 0.84, 0.72, 0.12, "#5b9be0"); box(g, -0.33, -0.41, 0.66, 0.54, 0.08, "#79b4f2");
      g.strokeStyle = "#f7f1df"; g.lineWidth = 0.07; g.lineCap = "round"; g.lineJoin = "round"; g.beginPath();
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = dx * 0.24, Y = dy * 0.2 - 0.14; g.moveTo(X - dx * 0.08 - dy * 0.07, Y - dy * 0.08 - dx * 0.07); g.lineTo(X, Y); g.lineTo(X - dx * 0.08 + dy * 0.07, Y - dy * 0.08 + dx * 0.07); }
      g.stroke();
      if (kind === "c") { g.strokeStyle = "#1c2c44"; g.lineWidth = 0.05; g.beginPath(); for (const [a, b] of [[-0.4, -0.3], [-0.16, -0.2], [-0.22, 0], [0.08, -0.06], [0.04, 0.12], [0.4, 0.1]]) g.lineTo(a, b); g.stroke(); }
    }
    g.restore();
  }
  private hero(g: G, i: number, p: number[], x: number, y: number): void {
    const [, , dir, moving, , frozen, safe, shield] = p, seat = this.lobby.seats[i], c = COLOR[seat?.color ?? 0], t = this.clock, dx = [1, 0, -1, 0][dir], dy = [0, 1, 0, -1][dir];
    g.save(); g.translate(x, y);
    if (safe) g.globalAlpha = 0.55 + 0.45 * Math.sin(t * 22);
    g.fillStyle = "rgba(0,20,25,.35)"; g.beginPath(); g.ellipse(0.03, 0.36, 0.32, 0.13, 0, 0, 7); g.fill();
    const step = moving ? Math.sin(t * 17) : 0, hop = moving ? Math.abs(Math.cos(t * 17)) * 0.05 : Math.sin(t * 3 + i) * 0.012;
    disc(g, -0.14 + dx * step * 0.09, 0.31 - Math.max(0, step) * 0.08, 0.1, "#2b2f3a"); disc(g, 0.14 - dx * step * 0.09, 0.31 - Math.max(0, -step) * 0.08, 0.1, "#2b2f3a");
    g.translate(0, -hop);
    box(g, -0.27, -0.16, 0.54, 0.48, 0.17, shade(c, -0.25)); box(g, -0.27, -0.19, 0.54, 0.42, 0.17, c); // Overall
    disc(g, -0.29, 0.06 + step * 0.05, 0.08, "#f3c79b"); disc(g, 0.29, 0.06 - step * 0.05, 0.08, "#f3c79b");
    disc(g, 0, -0.3, 0.29, "#f3c79b"); // Kopf
    if (dir !== 3) for (const q of [-1, 1]) { const ex = q * 0.11 + dx * 0.12; if (dir === 1 || q === dx || Math.abs(ex) < 0.2) { box(g, ex - 0.045, -0.34, 0.09, 0.14, 0.045, "#1c2230"); } }
    g.fillStyle = shade(c, -0.12); g.beginPath(); g.ellipse(dx * 0.05, -0.39 + dy * 0.02, 0.36, 0.1, 0, 0, 7); g.fill(); // Helm
    g.fillStyle = c; g.beginPath(); g.arc(0, -0.4, 0.29, Math.PI, 0); g.fill();
    g.fillStyle = shade(c, 0.45); g.beginPath(); g.ellipse(-0.1, -0.56, 0.08, 0.05, -0.5, 0, 7); g.fill();
    disc(g, dx * 0.2, -0.5, 0.06, "#fff6d8"); // Stirnlampe
    if (frozen) { g.globalAlpha = 0.72; box(g, -0.4, -0.76, 0.8, 1.18, 0.12, "#a9ecff"); g.globalAlpha = 1; g.fillStyle = "#fff"; g.fillRect(-0.3, -0.66, 0.08, 0.5); g.fillRect(-0.18, -0.66, 0.05, 0.25); }
    if (shield) { g.globalAlpha = 0.8; g.strokeStyle = "#8fd0ff"; g.lineWidth = 0.06; g.beginPath(); g.ellipse(0, -0.14, 0.48, 0.6, 0, 0, 7); g.stroke(); }
    g.restore();
  }

  draw(g: G, area: Area, a: Snap, b: Snap, t: number, dt: number): void {
    this.clock += dt;
    const l = this.lobby, n = b.p.length, tall = area.h > area.w * 0.9, bar = 46, s0 = Math.min(area.w / this.w, (area.h - bar) / (this.h + 0.3)), s = Math.floor(s0 * 4) / 4;
    const ox = area.x + (area.w - this.w * s) / 2, oy = area.y + bar + 0.24 * s + Math.max(0, (area.h - bar - (this.h + 0.3) * s) / (tall ? 3 : 2)), px = s * Math.min(2, devicePixelRatio || 1);
    if (!this.ground || this.size !== px) { this.ground = this.paint(px); this.size = px; }
    this.shake = Math.max(0, this.shake - dt * 2.6);
    const k = this.shake * this.shake * 0.12;
    g.save(); g.translate(ox, oy); g.scale(s, s); g.translate(Math.sin(this.clock * 71) * k, Math.cos(this.clock * 83) * k);
    // Mauern der obersten Reihe ragen über das Feld hinaus
    g.drawImage(this.ground, 0, 0, this.w, this.h + 0.4);
    const cell = (c: number) => [(c % this.w) + 0.5, Math.floor(c / this.w) + 0.5] as const;
    for (const c of b.x) { const [x, y] = cell(c); g.fillStyle = `rgba(255,90,46,${0.35 + 0.3 * Math.sin(this.clock * 14)})`; g.fillRect(x - 0.5, y - 0.5, 1, 1); }
    for (let i = 0; i < b.i.length; i += 2) { const [x, y] = cell(b.i[i]); g.save(); g.translate(x, y + Math.sin(this.clock * 4 + x) * 0.04); box(g, -0.4, -0.4, 0.8, 0.8, 0.2, "rgba(16,34,40,.75)"); g.strokeStyle = b.i[i + 1] <= 5 ? "#ffb52e" : "#7fd6c9"; g.lineWidth = 0.05; g.stroke(); g.scale(0.8, 0.8); icon(g, b.i[i + 1]); g.restore(); }
    // Feuer
    for (const [c, ice, left] of b.f) {
      const [x, y] = cell(c), r = Math.min(1, left * 1.7) * (0.92 + 0.08 * Math.sin(this.clock * 40 + c));
      const cols = ice ? ["#3aa6d8", "#8fe6ff", "#f2fdff"] : ["#e2431e", "#ff9a2e", "#fff0b0"];
      cols.forEach((col, q) => { g.globalAlpha = 0.9; const z = r * (1.04 - q * 0.3); box(g, x - z / 2, y - z / 2, z, z, 0.3 * z, col); });
      g.globalAlpha = 1;
    }
    // Alles Stehende von hinten nach vorne
    const things: { y: number; f: () => void }[] = [];
    for (const [id, sl] of this.slides) { sl.left -= dt; if (sl.left <= 0) this.slides.delete(id); }
    for (let i = 0; i < this.grid.length; i++) {
      const kind = this.grid[i];
      if (kind !== "x" && kind !== "o" && kind !== "c") continue;
      let [x, y] = cell(i) as [number, number];
      const sl = this.slides.get(i);
      if (sl) { const [fx, fy] = cell(sl.from), q = sl.left / 0.13; x = mix(x, fx, q); y = mix(y, fy, q); }
      things.push({ y, f: () => this.crate(g, kind, x, y) });
    }
    for (const q of b.b) {
      const old = a.b.find((o) => o[0] === q[0]) ?? q, x = mix(old[1], q[1], t) + 0.5, y = mix(old[2], q[2], t) + 0.5, hot = q[3] === 5 ? 0 : Math.max(0, 1 - q[4] / 1.2);
      things.push({ y, f: () => { g.save(); g.translate(x, y); g.fillStyle = "rgba(0,20,25,.35)"; g.beginPath(); g.ellipse(0.04, 0.34, 0.34, 0.12, 0, 0, 7); g.fill(); bomb(g, q[3], 0.5 + 0.5 * Math.sin(this.clock * 30), 1 + Math.sin(this.clock * (9 + hot * 16)) * (0.04 + hot * 0.07)); g.restore(); } });
    }
    const pos = b.p.map((p, i) => { const o = a.p[i] ?? p, jump = Math.abs(o[0] - p[0]) + Math.abs(o[1] - p[1]) > 1.5; return [jump ? p[0] + 0.5 : mix(o[0], p[0], t) + 0.5, jump ? p[1] + 0.5 : mix(o[1], p[1], t) + 0.5]; });
    b.p.forEach((p, i) => { if (p[4]) things.push({ y: pos[i][1] + 0.05, f: () => this.hero(g, i, p, pos[i][0], pos[i][1]) }); });
    things.sort((u, v) => u.y - v.y).forEach((o) => o.f());
    g.save(); g.translate(0.5, 0.5); this.bits.draw(g, dt);
    for (const o of this.ghosts) { o.left -= dt; o.y -= dt * 1.2; g.globalAlpha = Math.max(0, Math.min(0.8, o.left)); disc(g, o.x + Math.sin(o.left * 6) * 0.1, o.y - 0.2, 0.28, "#fff"); g.fillStyle = "#fff"; g.fillRect(o.x - 0.28 + Math.sin(o.left * 6) * 0.1, o.y - 0.2, 0.56, 0.32); disc(g, o.x - 0.1 + Math.sin(o.left * 6) * 0.1, o.y - 0.22, 0.05, "#1c2230"); disc(g, o.x + 0.1 + Math.sin(o.left * 6) * 0.1, o.y - 0.22, 0.05, "#1c2230"); }
    g.globalAlpha = 1; this.ghosts = this.ghosts.filter((o) => o.left > 0);
    g.restore(); g.restore();
    // Beschriftung in Bildschirmpunkten, damit sie auf dem Handy lesbar bleibt
    const sx = (x: number) => ox + x * s, sy = (y: number) => oy + y * s;
    b.p.forEach((p, i) => { if (p[4]) tag(g, i === l.you ? "Du" : l.seats[i]?.name ?? "", sx(pos[i][0]), sy(pos[i][1] - 0.92), Math.max(11, s * 0.27), i === l.you ? "#fff" : shade(COLOR[l.seats[i]?.color ?? 0], 0.35)); });
    for (const o of this.pops) { o.left -= dt; o.y -= dt * 0.5; g.globalAlpha = Math.max(0, Math.min(1, o.left * 2)); tag(g, o.text, sx(o.x + 0.5), sy(o.y), Math.max(12, s * 0.33), o.color); }
    g.globalAlpha = 1; this.pops = this.pops.filter((o) => o.left > 0);
    // Kopfzeile
    const left = 24, room = area.w - left - 56 - 64, each = Math.min(150, room / n), start = left + 64;
    const secs = Math.max(0, Math.ceil(b.tm));
    if (b.ph === "play") tag(g, b.tm > 0 ? `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, "0")}` : "Eng!", left + 26, 23, 20, b.tm < 10 ? "#ff7a4a" : "#f7f1df", FONT);
    b.p.forEach((p, i) => {
      const x = start + i * each, c = COLOR[l.seats[i]?.color ?? 0], wide = each > 92;
      g.globalAlpha = p[4] ? 1 : 0.4;
      box(g, x, 7, each - 5, 32, 9, i === l.you ? "rgba(247,241,223,.28)" : "rgba(10,28,34,.6)");
      disc(g, x + 14, 23, 7, c); g.textBaseline = "middle"; g.textAlign = "left"; g.fillStyle = "#f7f1df";
      if (wide) { g.font = "700 13px system-ui, sans-serif"; g.save(); g.beginPath(); g.rect(x, 7, each - 27, 32); g.clip(); g.fillText(l.seats[i]?.name ?? "", x + 26, 24); g.restore(); }
      g.font = `18px ${FONT}`; g.textAlign = "right"; g.fillText(String(p[10]), x + each - 13, 24);
      g.globalAlpha = 1;
    });
    const cx = ox + (this.w * s) / 2, cy = oy + (this.h * s) / 2, big = Math.max(30, s * 1.5);
    if (b.ph === "ready") { tag(g, `Runde ${b.rd}`, cx, cy - big * 0.9, big * 0.55, "#f7f1df", FONT); tag(g, String(Math.max(1, Math.ceil(b.tm))), cx, cy + big * 0.2, big * (1 + (b.tm % 1) * 0.5), "#ffb52e", FONT); }
    if (b.ph === "end" && !b.over) tag(g, b.win < 0 ? "Unentschieden!" : `${b.win === l.you ? "Du gewinnst" : `${l.seats[b.win]?.name} gewinnt`} die Runde!`, cx, cy, Math.min(big * 0.8, (this.w * s) / 13), "#ffb52e", FONT);
  }

  input(c: Ctl): object { return { x: Math.round(c.x * 20) / 20, y: Math.round(c.y * 20) / 20, ...(c.aEdge ? { a: 1 } : {}), ...(c.bEdge ? { b: 1 } : {}) }; }
  buttons(s: Snap): { a: string; b: string; bOn: boolean } {
    const p = s.p[this.lobby.you];
    if (!p) return { a: "", b: "", bOn: false };
    const armed = p[8] === 5 && s.b.some((q) => q[3] === 5 && q[5] === this.lobby.you);
    return { a: "Bombe", b: armed ? "Zünden!" : p[8] && p[9] ? `${BOMB[p[8]].name} ×${p[9]}` : "leer", bOn: armed || (!!p[8] && p[9] > 0) };
  }
  result(s: Snap, l: LobbyMsg) {
    const rows = s.p.map((p, i) => ({ i, wins: p[10], kills: p[11] })).sort((x, y) => y.wins - x.wins || y.kills - x.kills);
    return {
      title: s.win === l.you ? "Du hast gewonnen!" : `${l.seats[s.win]?.name ?? "Niemand"} gewinnt!`, text: `Nach ${s.rd} ${s.rd === 1 ? "Runde" : "Runden"}`,
      rows: rows.map((r) => ({ name: l.seats[r.i]?.name ?? "", color: COLOR[l.seats[r.i]?.color ?? 0], value: `${r.wins} ${r.wins === 1 ? "Sieg" : "Siege"}, ${r.kills} Treffer` })),
    };
  }
}

const legend = (item: number, text: string) => { const c = layer(56, 56, (g) => { g.translate(28, 28); g.scale(54, 54); icon(g, item); }); return `<img alt="" width="28" height="28" style="vertical-align:middle;margin-right:8px" src="${c.toDataURL()}"><b>${esc(ITEM[item])}</b>: ${text}`; };
runGame<Snap>({
  id: "kistenkracher", title: "Kistenkracher", right: "buttons", view: new LagerView(),
  how: [
    "Laufen mit dem linken Daumen (Tastatur: Pfeile oder WASD). Letzter Überlebender gewinnt die Runde.",
    "<b>Bombe</b> (Leertaste) sprengt Holzkisten. Darin stecken Extras und Spezialbomben.",
    "Blaue Rollkisten kannst du <b>verschieben</b>, wenn dahinter Platz ist. Sie halten eine Explosion aus, die zweite nicht mehr.",
    "Der kleine Knopf (E) legt deine Spezialbombe:",
    legend(1, "trifft auch schräg"), legend(2, "friert ein, tötet nicht"), legend(3, "rollt in Laufrichtung los"), legend(4, "geht durch alle Kisten"), legend(5, "zweiter Druck zündet"),
    legend(9, "gegen Bomben laufen tritt sie weg"), "Nach knapp zwei Minuten rücken die Mauern zusammen.",
  ],
});
