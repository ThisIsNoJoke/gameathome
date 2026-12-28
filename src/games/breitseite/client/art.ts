// client/art.ts — alles Gezeichnete: Meer, Inseln, Festungen, Schiffe. Schiffe zeigen nach rechts, 1 Einheit = 1 Weltmaß
import { shade } from "../../../kit/client";
import { GEAR, HULLS } from "../defs";
import type { SeaMap } from "../maps";
import { GEAR_COLOR } from "./icons";

export type G = CanvasRenderingContext2D;
export const disc = (g: G, x: number, y: number, r: number, c: string) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, Math.max(0, r), 0, 7); g.fill(); };
export const box = (g: G, x: number, y: number, w: number, h: number, r: number, c: string) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
const hash = (x: number, y: number) => { const r = Math.sin(x * 127.1 + y * 311.7) * 43758.5; return r - Math.floor(r); };

function blob(g: G, x: number, y: number, r: number, wobble = 0.09): void {
  g.beginPath();
  for (let k = 0; k <= 40; k++) { const a = (k / 40) * Math.PI * 2, q = r * (1 + wobble * (Math.sin(a * 3 + x) * 0.6 + Math.sin(a * 5 + y * 2) * 0.4)); g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); }
  g.fill();
}
function palm(g: G, x: number, y: number, s: number): void {
  disc(g, x + 0.25 * s, y + 0.3 * s, 0.75 * s, "rgba(20,50,30,.28)");
  for (let k = 0; k < 7; k++) {
    g.save(); g.translate(x, y); g.rotate(k * 0.9 + x); g.fillStyle = k % 2 ? "#2f8a4a" : "#44a656";
    g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(0.5 * s, -0.32 * s, s, 0.05 * s); g.quadraticCurveTo(0.5 * s, 0.12 * s, 0, 0); g.fill(); g.restore();
  }
  disc(g, x, y, 0.13 * s, "#7a5230");
}

/** Unbewegter Hintergrund */
export function sea(g: G, m: SeaMap, lanes = true): void {
  g.fillStyle = "#17728c"; g.fillRect(-9, -9, m.w + 18, m.h + 18);
  for (let k = 0; k < m.w * 1.2; k++) { g.fillStyle = k % 2 ? "rgba(10,70,96,.16)" : "rgba(70,170,180,.10)"; blob(g, hash(k, 1) * m.w, hash(2, k) * m.h, 2 + hash(k, k) * 5, 0.3); }
  if (lanes) { g.strokeStyle = "rgba(190,240,235,.13)"; g.lineWidth = 3.4; g.lineCap = g.lineJoin = "round"; for (const l of m.lanes) { g.beginPath(); for (const p of l.pts) g.lineTo(p.x, p.y); g.stroke(); } }
  const isles = [...m.isles, ...m.towers.map((t) => ({ x: t.x, y: t.y, r: 1.55 })), ...m.harbors.map((h) => ({ x: h.x, y: h.y, r: 4.1 }))];
  for (const [grow, c] of [[1.9, "rgba(60,170,170,.35)"], [1.1, "rgba(110,205,190,.5)"], [0.35, "#e9f7ee"], [0.12, "#ecd59a"]] as const) { g.fillStyle = c; for (const q of isles) blob(g, q.x, q.y, q.r + grow); }
  for (const q of m.isles) { g.fillStyle = "#d9bd7c"; blob(g, q.x, q.y, q.r * 0.86); }
  for (const q of m.isles) { g.fillStyle = "#6fae58"; blob(g, q.x, q.y, q.r * 0.74, 0.14); }
  for (const q of m.isles) { g.fillStyle = "#83c066"; blob(g, q.x - q.r * 0.08, q.y - q.r * 0.1, q.r * 0.52, 0.18); }
  for (const q of m.isles) {
    for (let k = 0; k < q.r * 1.6; k++) { const a = hash(k, q.x) * 6.3, d = q.r * (0.15 + hash(q.y, k) * 0.55); palm(g, q.x + Math.cos(a) * d, q.y + Math.sin(a) * d, 0.7 + hash(k, q.r) * 0.5); }
    for (let k = 0; k < 3; k++) { const a = hash(q.y, k + 9) * 6.3; disc(g, q.x + Math.cos(a) * q.r * 0.93 + 0.08, q.y + Math.sin(a) * q.r * 0.93 + 0.1, 0.34, "rgba(40,50,50,.3)"); disc(g, q.x + Math.cos(a) * q.r * 0.93, q.y + Math.sin(a) * q.r * 0.93, 0.3, "#9aa3a0"); disc(g, q.x + Math.cos(a) * q.r * 0.93 - 0.07, q.y + Math.sin(a) * q.r * 0.93 - 0.08, 0.17, "#bcc5c0"); }
  }
}

export function tower(g: G, x: number, y: number, c: string, hp: number, aim: number, kick: number): void {
  g.save(); g.translate(x, y);
  if (!hp) { for (let k = 0; k < 9; k++) disc(g, Math.cos(k * 2.4) * (0.3 + (k % 3) * 0.35), Math.sin(k * 2.4) * (0.3 + (k % 3) * 0.35), 0.24 + (k % 2) * 0.12, k % 2 ? "#6d6f6c" : "#8c8f8a"); g.restore(); return; }
  disc(g, 0.18, 0.22, 1.2, "rgba(0,0,0,.28)");
  disc(g, 0, 0, 1.18, "#77766e");
  for (let k = 0; k < 10; k++) { g.save(); g.rotate((k / 10) * Math.PI * 2); box(g, 0.86, -0.2, 0.36, 0.4, 0.05, "#a9a79b"); g.restore(); }
  disc(g, 0, 0, 0.92, "#c2bfb0"); disc(g, 0, 0, 0.72, shade(c, -0.25)); disc(g, 0, 0, 0.6, c);
  g.rotate(aim); box(g, 0.05 - kick * 0.2, -0.17, 1.15, 0.34, 0.08, "#24292d"); box(g, 0.05 - kick * 0.2, -0.17, 1.12, 0.14, 0.06, "#59636a"); disc(g, 0, 0, 0.32, "#30373c");
  g.restore();
}
export function harbor(g: G, x: number, y: number, team: number, c: string, open: boolean, clock: number): void {
  g.save(); g.translate(x, y); if (team) g.scale(-1, 1);
  // Stege
  for (const q of [-2.2, 0, 2.2]) { box(g, 2.9, q - 0.28, 3.1, 0.56, 0.08, "#6f4a2b"); box(g, 2.9, q - 0.28, 3.1, 0.44, 0.08, "#a87443"); g.fillStyle = "#7f5632"; for (let k = 0; k < 7; k++) g.fillRect(3.2 + k * 0.42, q - 0.28, 0.05, 0.44); }
  g.fillStyle = "rgba(0,0,0,.25)"; g.beginPath(); g.roundRect(-2.6, -2.85, 5.8, 6.1, 0.5); g.fill();
  box(g, -2.8, -3, 5.8, 6, 0.4, "#8b897e"); box(g, -2.8, -3, 5.8, 5.75, 0.4, "#b9b6a8"); box(g, -2.1, -2.3, 4.4, 4.4, 0.2, "#8f8c80");
  for (const [u, v] of [[-2.5, -2.7], [2.6, -2.7], [-2.5, 2.5], [2.6, 2.5]]) { disc(g, u, v, 0.95, "#8b897e"); disc(g, u, v - 0.08, 0.85, "#cfccbd"); disc(g, u, v - 0.08, 0.58, shade(c, -0.2)); disc(g, u, v - 0.08, 0.46, c); }
  // Hauptturm mit Dach in Teamfarbe
  g.translate(0.1, -0.1);
  g.fillStyle = shade(c, -0.35); g.fillRect(-1.3, -1.3, 2.6, 2.6);
  for (const [k, f] of [[0, 0.22], [1, -0.05], [2, -0.3], [3, -0.12]] as const) { g.save(); g.rotate((k * Math.PI) / 2); g.fillStyle = shade(c, f); g.beginPath(); g.moveTo(0, 0); g.lineTo(-1.25, -1.25); g.lineTo(1.25, -1.25); g.fill(); g.restore(); }
  disc(g, 0, 0, 0.16, "#ffe9a8");
  g.restore();
  if (!open) { g.save(); g.strokeStyle = "rgba(200,240,255,.75)"; g.lineWidth = 0.13; g.setLineDash([0.9, 0.5]); g.lineDashOffset = clock * 0.5; g.beginPath(); g.arc(x, y, 5.3, 0, 7); g.stroke(); g.restore(); }
}

/** Rumpfumriss von oben */
function hullPath(g: G, len: number, wid: number): void {
  const l = len / 2, w = wid / 2;
  g.beginPath(); g.moveTo(l, 0); g.bezierCurveTo(l * 0.75, -w * 0.75, l * 0.35, -w, -l * 0.1, -w); g.lineTo(-l * 0.8, -w * 0.82); g.quadraticCurveTo(-l, -w * 0.7, -l, -w * 0.4); g.lineTo(-l, w * 0.4); g.quadraticCurveTo(-l, w * 0.7, -l * 0.8, w * 0.82); g.lineTo(-l * 0.1, w); g.bezierCurveTo(l * 0.35, w, l * 0.75, w * 0.75, l, 0); g.closePath();
}
/** Segel quer zum Schiff, bläht sich mit der Fahrt nach vorn */
function sail(g: G, x: number, half: number, blow: number, c: string): void {
  g.fillStyle = "rgba(0,0,0,.22)"; g.beginPath(); g.moveTo(x - 0.02, -half); g.quadraticCurveTo(x + blow + 0.2, 0, x - 0.02, half); g.quadraticCurveTo(x + blow * 0.3, 0, x - 0.02, -half); g.fill();
  g.fillStyle = c; g.beginPath(); g.moveTo(x - 0.05, -half); g.quadraticCurveTo(x + blow * 1.5, 0, x - 0.05, half); g.quadraticCurveTo(x - 0.05, 0, x - 0.05, -half); g.fill();
  g.strokeStyle = "rgba(255,255,255,.5)"; g.lineWidth = 0.05; g.beginPath(); g.moveTo(x + blow * 0.35, -half * 0.55); g.quadraticCurveTo(x + blow * 0.72, 0, x + blow * 0.35, half * 0.55); g.stroke();
  g.strokeStyle = "#4b301c"; g.lineWidth = 0.09; g.beginPath(); g.moveTo(x - 0.05, -half - 0.05); g.lineTo(x - 0.05, half + 0.05); g.stroke();
  disc(g, x - 0.05, 0, 0.11, "#6b4527");
}
/** Platz k von n an Deck */
export function mount(hull: number, k: number): { x: number; y: number } {
  const h = HULLS[hull], n = h.slots, row = Math.floor(k / 2), rows = Math.ceil(n / 2);
  return { x: h.len * (0.24 - (rows > 1 ? row / (rows - 1) : 0) * 0.56), y: (n % 2 && k === n - 1 ? 0 : k % 2 ? 1 : -1) * h.wid * 0.25 };
}
function gunShape(g: G, w: number, kick: number): void {
  const c = GEAR_COLOR[w], b = -kick * 0.12;
  if (w === 1) { box(g, -0.12, -0.035, 0.6, 0.07, 0.02, "#6b4527"); g.strokeStyle = c; g.lineWidth = 0.06; g.beginPath(); g.moveTo(0.18, -0.24); g.quadraticCurveTo(0.34, 0, 0.18, 0.24); g.stroke(); g.fillStyle = c; g.beginPath(); g.moveTo(0.6, 0); g.lineTo(0.42, -0.09); g.lineTo(0.42, 0.09); g.fill(); return; }
  if (w === 4) { disc(g, 0, 0, 0.23, "#2a2622"); disc(g, 0.04 + b, 0, 0.17, c); disc(g, 0.07 + b, 0, 0.1, "#1c1a18"); return; }
  if (w === 5) { for (const r of [0.22, 0.15]) { g.strokeStyle = c; g.lineWidth = 0.05; g.beginPath(); g.arc(0, 0, r, 0, 7); g.stroke(); } disc(g, 0, 0, 0.09, "#fff"); return; }
  if (w === 2) { disc(g, 0, 0, 0.21, "#3a2a22"); disc(g, 0.02 + b, 0, 0.15, c); disc(g, 0.04 + b, 0, 0.07, "#ffe08a"); return; }
  box(g, -0.12 + b, -0.09, 0.58, 0.18, 0.05, "#20262a"); box(g, -0.1 + b, -0.08, 0.54, 0.08, 0.03, "#6f7a80"); box(g, 0.36 + b, -0.11, 0.1, 0.22, 0.03, c); disc(g, 0, 0, 0.13, "#343c41");
}
export type HeroLook = { hull: number; sl: number[]; color: string; own: string; dir: number; aims: number[]; kicks: number[]; speed: number; iron: boolean; frozen: boolean };
export function hero(g: G, o: HeroLook, clock: number): void {
  const h = HULLS[o.hull], steel = o.hull === 2, l = h.len, w = h.wid;
  g.save(); g.translate(0.14, 0.2); g.rotate(o.dir); hullPath(g, l, w); g.fillStyle = "rgba(4,34,48,.38)"; g.fill(); g.restore();
  g.save(); g.rotate(o.dir);
  hullPath(g, l, w); g.fillStyle = steel ? "#3d464c" : "#4b2f1b"; g.fill();
  g.save(); g.scale(0.94, 0.86); hullPath(g, l, w); g.fillStyle = o.color; g.fill(); g.restore();
  g.save(); g.scale(0.87, 0.7); hullPath(g, l, w); g.fillStyle = steel ? "#8d989e" : "#c08d57"; g.fill(); g.clip();
  g.strokeStyle = steel ? "rgba(40,50,56,.45)" : "rgba(90,52,24,.45)"; g.lineWidth = 0.03;
  for (let k = -4; k <= 4; k++) { g.beginPath(); g.moveTo(-l / 2, k * w * 0.13); g.lineTo(l / 2, k * w * 0.13); g.stroke(); }
  if (steel) for (let k = 0; k < 9; k++) for (const q of [-1, 1]) disc(g, -l * 0.45 + k * l * 0.11, q * w * 0.42, 0.035, "#5c676d");
  g.restore();
  // Achterdeck
  box(g, -l * 0.47, -w * 0.27, l * 0.13, w * 0.54, 0.06, steel ? "#59646a" : "#8a5a31"); g.strokeStyle = "#f1dcae"; g.lineWidth = 0.05; g.beginPath(); g.arc(-l * 0.36, 0, 0.1, 0, 7); g.stroke();
  // Bugspriet
  g.strokeStyle = "#5b3a20"; g.lineWidth = 0.08; g.beginPath(); g.moveTo(l * 0.42, 0); g.lineTo(l * 0.6, 0); g.stroke();
  // Eichenplanken sieht man am Rumpf
  if (o.sl.some((s) => Math.floor(s / 10) === 6)) { g.strokeStyle = "#d8a566"; g.lineWidth = 0.1; g.setLineDash([0.3, 0.1]); for (const q of [-1, 1]) { g.beginPath(); g.moveTo(-l * 0.38, q * w * 0.45); g.lineTo(l * 0.05, q * w * 0.5); g.stroke(); } g.setLineDash([]); }
  const blow = 0.22 + Math.min(0.3, o.speed * 0.06), big = o.sl.some((s) => Math.floor(s / 10) === 7) ? 1.15 : 1;
  for (let k = 0; k < h.masts; k++) sail(g, l * (h.masts === 1 ? 0.02 : 0.2 - (k / (h.masts - 1)) * 0.42), w * (h.masts === 3 && k === 1 ? 0.74 : 0.62) * big, blow, shade(o.color, 0.22));
  o.sl.forEach((s, k) => {
    const n = Math.floor(s / 10), p = mount(o.hull, k), lv = s % 10;
    g.save(); g.translate(p.x, p.y); g.scale(0.9 + lv * 0.14, 0.9 + lv * 0.14);
    if (GEAR[n].gun) { disc(g, 0, 0, 0.27, "rgba(20,16,12,.55)"); g.rotate((o.aims[k] ?? o.dir) - o.dir); gunShape(g, n, o.kicks[k] ?? 0); }
    else if (n > 7) { box(g, -0.15, -0.15, 0.3, 0.3, 0.05, "#3b2a1c"); box(g, -0.11, -0.11, 0.22, 0.22, 0.04, GEAR_COLOR[n]); }
    g.restore();
  });
  // Wimpel in der eigenen Farbe
  g.fillStyle = o.own; g.beginPath(); g.moveTo(-l * 0.5, -0.11); g.quadraticCurveTo(-l * 0.5 - 0.3, -0.16 + Math.sin(clock * 6) * 0.08, -l * 0.5 - 0.62, Math.sin(clock * 6 + 1) * 0.12); g.quadraticCurveTo(-l * 0.5 - 0.3, 0.12 + Math.sin(clock * 6) * 0.08, -l * 0.5, 0.11); g.fill();
  if (o.frozen) { hullPath(g, l * 1.05, w * 1.1); g.fillStyle = "rgba(150,225,255,.42)"; g.fill(); }
  if (o.iron) { hullPath(g, l * 1.12, w * 1.25); g.strokeStyle = "#e8f1f5"; g.lineWidth = 0.13; g.stroke(); g.fillStyle = "rgba(210,225,235,.3)"; g.fill(); }
  g.restore();
}
/** Kutter, Mörserboot, Galeone */
export function troop(g: G, kind: number, c: string, dir: number): void {
  const [l, w] = [[1.35, 0.6], [1.3, 0.75], [2.1, 1]][kind];
  g.save(); g.translate(0.09, 0.13); g.rotate(dir); hullPath(g, l, w); g.fillStyle = "rgba(4,34,48,.35)"; g.fill(); g.restore();
  g.save(); g.rotate(dir);
  hullPath(g, l, w); g.fillStyle = "#4b2f1b"; g.fill();
  g.save(); g.scale(0.84, 0.72); hullPath(g, l, w); g.fillStyle = "#a9794a"; g.fill(); g.restore();
  if (kind === 1) { box(g, -l * 0.42, -w * 0.38, l * 0.3, w * 0.76, 0.05, c); disc(g, 0.12, 0, 0.22, "#23292d"); disc(g, 0.16, 0, 0.13, "#0f1214"); }
  else if (kind === 0) sail(g, 0.02, 0.4, 0.34, c);
  else { sail(g, 0.42, 0.5, 0.34, c); sail(g, -0.25, 0.62, 0.38, c); for (const q of [-1, 1]) for (const k of [-0.5, 0, 0.35]) box(g, k, q * w * 0.4 - 0.05, 0.12, 0.1, 0.02, "#20262a"); }
  g.restore();
}
