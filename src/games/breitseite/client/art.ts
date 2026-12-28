// client/art.ts — alles Gezeichnete: Meer, Inseln, Festungen, Schiffe. Schiffe zeigen nach rechts, 1 Einheit = 1 Weltmaß
import { layer, shade } from "../../../kit/client";
import { GEAR, HULLS } from "../defs";
import type { Land, SeaMap } from "../maps";
import { GEAR_COLOR } from "./icons";

export type G = CanvasRenderingContext2D;
export const disc = (g: G, x: number, y: number, r: number, c: string) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, Math.max(0, r), 0, 7); g.fill(); };
export const box = (g: G, x: number, y: number, w: number, h: number, r: number, c: string) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
const hash = (x: number, y: number) => { const r = Math.sin(x * 127.1 + y * 311.7) * 43758.5; return r - Math.floor(r); };

// ---------- Fertige Bilder ----------
// Ein Schiff besteht aus Dutzenden Formen, spät in der Partie sind über hundert unterwegs. Was sich nicht ändert, wird einmal gemalt.
const stamps = new Map<string, CanvasImageSource & { width: number; height: number }>();
let fine = 32;
/** Bildpunkte je Einheit, in groben Stufen, damit Zoomen nicht ständig neu malt */
export function detail(px: number): void { fine = Math.min(108, Math.ceil(14 * 1.5 ** Math.max(0, Math.ceil(Math.log(px / 14) / Math.log(1.5))))); }
/** Als ImageBitmap zeichnet der Browser schneller. Ältere iPhones können das nicht, dort bleibt es ein Canvas */
function frozen(c: HTMLCanvasElement) {
  try { const o = new OffscreenCanvas(c.width, c.height); o.getContext("2d")!.drawImage(c, 0, 0); return o.transferToImageBitmap(); } catch { return c; }
}
/** Bild von w mal h Einheiten, Mitte im Ursprung */
function stamp(g: G, key: string, w: number, h: number, paint: (g: G) => void): void {
  const name = `${key} ${fine}`;
  let c = stamps.get(name);
  if (!c) { if (stamps.size > 300) stamps.clear(); stamps.set(name, (c = frozen(layer(Math.ceil(w * fine), Math.ceil(h * fine), (q) => { q.scale(fine, fine); q.translate(w / 2, h / 2); paint(q); })))); }
  g.drawImage(c, -w / 2, -h / 2, c.width / fine, c.height / fine);
}

type Look = { water: string; dark: string; light: string; lane: string; shallow: string[]; surf: string; bank: string; bank2: string; ground: string; ground2: string };
const LOOK: Record<Land, Look> = {
  insel: { water: "#17728c", dark: "rgba(10,70,96,.16)", light: "rgba(70,170,180,.10)", lane: "rgba(190,240,235,.13)", shallow: ["#2f8f9b", "#54b3ab"], surf: "#e9f7ee", bank: "#ecd59a", bank2: "#d9bd7c", ground: "#6fae58", ground2: "#83c066" },
  kueste: { water: "#1c6390", dark: "rgba(8,44,84,.17)", light: "rgba(90,170,210,.10)", lane: "rgba(200,230,250,.13)", shallow: ["#2f7fa6", "#4f9fb9"], surf: "#eef7f7", bank: "#d8ccae", bank2: "#a99a7b", ground: "#7f9f55", ground2: "#93b163" },
  moor: { water: "#41584f", dark: "rgba(26,40,34,.22)", light: "rgba(120,140,90,.12)", lane: "rgba(205,220,180,.12)", shallow: ["#4f6750", "#5f7650"], surf: "#7d8a55", bank: "#5d4c33", bank2: "#4e4029", ground: "#5f7440", ground2: "#718549" },
  fjord: { water: "#26576f", dark: "rgba(8,30,48,.2)", light: "rgba(140,190,210,.09)", lane: "rgba(210,235,245,.12)", shallow: ["#33697f", "#487f92"], surf: "#d5e6ec", bank: "#7c858c", bank2: "#666f77", ground: "#dfe8ec", ground2: "#f3f8fa" },
};
type Round = { x: number; y: number; r: number };
/** Viele runde Stücke als eine Fläche: überlappende Teile ergeben eine durchgehende Küste */
function land(g: G, list: Round[], size: (q: Round) => number, wobble: number, color: string): void {
  g.fillStyle = color; g.beginPath();
  for (const q of list) for (let k = 0; k <= 32; k++) {
    const a = (k / 32) * Math.PI * 2, r = size(q) * (1 + wobble * (Math.sin(a * 3 + q.x) * 0.6 + Math.sin(a * 5 + q.y * 2) * 0.4)), x = q.x + Math.cos(a) * r, y = q.y + Math.sin(a) * r;
    if (k) g.lineTo(x, y); else g.moveTo(x, y);
  }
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
/** Nadelbaum von oben: Sterne übereinander, im Fjord mit Schnee */
function pine(g: G, x: number, y: number, s: number, snow: boolean): void {
  disc(g, x + 0.22 * s, y + 0.28 * s, 0.7 * s, "rgba(16,34,30,.28)");
  for (const [r, c] of [[0.8, "#244f3a"], [0.56, snow ? "#a9c6c6" : "#2f6847"], [0.3, snow ? "#eef6f7" : "#438257"]] as const) {
    g.fillStyle = c; g.beginPath();
    for (let k = 0; k < 16; k++) { const a = (k / 16) * 6.283 + x, q = r * s * (k % 2 ? 0.68 : 1); g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); }
    g.fill();
  }
}
function leafy(g: G, x: number, y: number, s: number): void {
  disc(g, x + 0.2 * s, y + 0.26 * s, 0.7 * s, "rgba(20,40,20,.26)");
  for (let k = 0; k < 5; k++) disc(g, x + Math.cos(k * 1.26 + x) * 0.34 * s, y + Math.sin(k * 1.26 + x) * 0.34 * s, 0.42 * s, k % 2 ? "#4d8040" : "#5a914a");
  disc(g, x - 0.1 * s, y - 0.12 * s, 0.34 * s, "#70a659");
}
/** Kahler Moorbaum */
function snag(g: G, x: number, y: number, s: number): void {
  for (const [dx, c] of [[0.16, "rgba(18,24,18,.35)"], [0, "#8b7f68"]] as const) {
    g.strokeStyle = c; g.lineCap = "round";
    for (let k = 0; k < 6; k++) { const a = k * 1.05 + x, u = x + dx + Math.cos(a) * 0.55 * s, v = y + dx + Math.sin(a) * 0.55 * s; g.lineWidth = 0.11 * s; g.beginPath(); g.moveTo(x + dx, y + dx); g.lineTo(u, v); g.stroke(); g.lineWidth = 0.05 * s; for (const f of [-0.5, 0.5]) { g.beginPath(); g.moveTo(u, v); g.lineTo(u + Math.cos(a + f) * 0.38 * s, v + Math.sin(a + f) * 0.38 * s); g.stroke(); } }
  }
}
function reeds(g: G, x: number, y: number, n: number): void {
  g.lineCap = "round";
  for (let k = 0; k < n; k++) { const u = x + (hash(k, x) - 0.5) * 1.3, v = y + (hash(y, k) - 0.5) * 0.9, l = 0.4 + hash(u, v) * 0.35; g.strokeStyle = k % 3 ? "#93a05a" : "#b0ab66"; g.lineWidth = 0.07; g.beginPath(); g.moveTo(u, v); g.lineTo(u + 0.12, v - l); g.stroke(); if (k % 3 === 0) { g.strokeStyle = "#6a4526"; g.lineWidth = 0.13; g.beginPath(); g.moveTo(u + 0.1, v - l + 0.05); g.lineTo(u + 0.13, v - l - 0.16); g.stroke(); } }
}
function lily(g: G, x: number, y: number, r: number): void {
  g.fillStyle = "#7f9c52"; g.beginPath(); g.moveTo(x, y); g.arc(x, y, r, x, x + 5.7); g.fill();
  if (hash(x, y) > 0.72) for (let k = 0; k < 5; k++) disc(g, x + Math.cos(k * 1.26) * 0.09, y + Math.sin(k * 1.26) * 0.09, 0.075, "#f2dbe6");
}
function rock(g: G, x: number, y: number, r: number, a = "#9aa3a0", b = "#bcc5c0"): void { disc(g, x + 0.08, y + 0.1, r * 1.13, "rgba(40,50,50,.3)"); disc(g, x, y, r, a); disc(g, x - r * 0.23, y - r * 0.27, r * 0.57, b); }
function cottage(g: G, x: number, y: number, roof: string): void {
  g.save(); g.translate(x, y); g.rotate((hash(x, y) - 0.5) * 0.8); g.fillStyle = "rgba(20,30,20,.28)"; g.fillRect(-0.62, -0.4, 1.5, 1.05);
  g.fillStyle = shade(roof, 0.12); g.fillRect(-0.75, -0.5, 1.5, 0.5); g.fillStyle = shade(roof, -0.2); g.fillRect(-0.75, 0, 1.5, 0.5); g.fillStyle = "#e7ddc8"; g.fillRect(0.3, -0.36, 0.22, 0.22); g.restore();
}

/** Unbewegter Hintergrund */
export function sea(g: G, m: SeaMap): void {
  const c = LOOK[m.land], M = 6;
  g.fillStyle = c.water; g.fillRect(-9, -9, m.w + 18, m.h + 18);
  for (let k = 0; k < m.w * 1.2; k++) land(g, [{ x: hash(k, 1) * m.w, y: hash(2, k) * m.h, r: 2 + hash(k, k) * 5 }], (q) => q.r, 0.3, k % 2 ? c.dark : c.light);
  g.strokeStyle = c.lane; g.lineWidth = 3.4; g.lineCap = g.lineJoin = "round"; for (const l of m.lanes) { g.beginPath(); for (const p of l.pts) g.lineTo(p.x, p.y); g.stroke(); }
  // Morast
  if (m.mud.length) { land(g, m.mud, (q) => q.r + 0.4, 0.14, "#5b5a3c"); land(g, m.mud, (q) => q.r, 0.16, "#6a5f3c"); for (const q of m.mud) for (let k = 0; k < q.r * 5; k++) { const a = hash(k, q.x) * 6.3, d = q.r * Math.sqrt(hash(q.y, k)) * 0.95; disc(g, q.x + Math.cos(a) * d, q.y + Math.sin(a) * d, 0.1 + hash(k, k) * 0.2, k % 3 ? "rgba(48,44,28,.5)" : "rgba(160,150,100,.35)"); } }
  const small = [...m.towers.map((t) => ({ x: t.x, y: t.y, r: 1.55 })), ...m.harbors.map((h) => ({ x: h.x, y: h.y, r: 4.1 }))], all = [...m.isles, ...small];
  land(g, all, (q) => q.r + 1.9, 0.07, c.shallow[0]); land(g, all, (q) => q.r + 1.1, 0.07, c.shallow[1]); land(g, all, (q) => q.r + 0.35, 0.07, c.surf); land(g, all, (q) => q.r + 0.1, 0.07, c.bank);
  land(g, m.isles, (q) => q.r - Math.min(0.75, q.r * 0.14), 0.07, c.bank2); land(g, m.isles, (q) => q.r - Math.min(1.2, q.r * 0.25), 0.1, c.ground); land(g, m.isles, (q) => q.r - Math.min(2.6, q.r * 0.5), 0.14, c.ground2);
  // Bewuchs: gleichmäßig über das Land gestreut, egal aus wie vielen Stücken es besteht
  const inland = (x: number, y: number) => { let d = -9; for (const q of m.isles) d = Math.max(d, q.r - Math.hypot(q.x - x, q.y - y)); return d; };
  const spots: { x: number; y: number; d: number; n: number }[] = [], step = 1.5;
  for (let v = -M; v < m.h + M; v += step) for (let u = -M; u < m.w + M; u += step) { const x = u + hash(u, v) * step, y = v + hash(v, u) * step, d = inland(x, y); if (d > -1.6) spots.push({ x, y, d, n: hash(x, y) }); }
  for (const { x, y, d, n } of spots) {
    const s = 0.7 + hash(y, x) * 0.45;
    if (m.land === "moor") {
      if (d < -0.5) { if (n > 0.55) lily(g, x, y, 0.2 + n * 0.16); }
      else if (d < 0.7) { if (n > 0.35) reeds(g, x, y, 7); }
      else if (n > 0.86) snag(g, x, y, s * 1.2); else if (n > 0.62) leafy(g, x, y, s * 0.75); else if (n < 0.3) reeds(g, x, y, 5); else if (n < 0.36) disc(g, x, y, 0.5, "#3f5a55");
      continue;
    }
    if (d > 0 && d < 0.6 && n > 0.72) { rock(g, x, y, 0.22 + s * 0.12, m.land === "fjord" ? "#6d777f" : undefined, m.land === "fjord" ? "#eef4f6" : undefined); continue; }
    if (d < 1) continue;
    if (m.land === "insel") { if (n > 0.55) palm(g, x, y, s); }
    else if (m.land === "fjord") { if (d > 2.6 && n > 0.9) { rock(g, x, y, 0.75, "#8b959c", "#fff"); } else if (n > 0.6) pine(g, x, y, s, true); }
    else if (d > 1.6 && n > 0.965) cottage(g, x, y, hash(x, 3) > 0.5 ? "#b5533c" : "#8a6a4a");
    else if (n > 0.72) pine(g, x, y, s, false); else if (n > 0.5) leafy(g, x, y, s);
    else if (n < 0.06 && d > 1.8) { g.save(); g.translate(x, y); g.rotate(n * 40); for (let k = 0; k < 4; k++) { g.fillStyle = k % 2 ? "#c9b765" : "#b8a552"; g.fillRect(-0.9, -0.7 + k * 0.35, 1.8, 0.35); } g.restore(); }
  }
}
/** Ziehende Nebelschwaden im Moor, über den Schiffen, aber dünn genug, um alles zu erkennen */
export function mist(g: G, m: SeaMap, clock: number): void {
  if (m.land !== "moor") return;
  for (let k = 0; k < 16; k++) {
    const x = ((k * 29.3 + clock * (0.5 + (k % 3) * 0.2)) % (m.w + 30)) - 15, y = (k * 17.9) % m.h + Math.sin(clock * 0.2 + k) * 1.5, r = 7 + (k % 4) * 2;
    g.save(); g.translate(x, y); g.scale(1, 0.42); const f = g.createRadialGradient(0, 0, 0, 0, 0, r); f.addColorStop(0, "rgba(215,225,205,.2)"); f.addColorStop(1, "rgba(215,225,205,0)"); g.fillStyle = f; g.fillRect(-r, -r, r * 2, r * 2); g.restore();
  }
}

export const QUEST_COLOR = ["#ffd34d", "#ff7d6b", "#e9b27a", "#ffa04a", "#c79bff"];
/** Zeichen eines Nebenauftrags, etwa 1 Einheit groß: Truhe, Säbel, Paket, Flamme, Fangarm */
export function questIcon(g: G, kind: number, c = "#fff"): void {
  g.save(); g.fillStyle = g.strokeStyle = c; g.lineWidth = 0.13; g.lineCap = g.lineJoin = "round"; g.beginPath();
  if (kind === 0) { g.roundRect(-0.42, -0.08, 0.84, 0.42, 0.05); g.fill(); g.beginPath(); g.arc(0, -0.14, 0.42, Math.PI, 0); g.fill(); g.fillStyle = "#4b2f1b"; g.fillRect(-0.09, -0.2, 0.18, 0.24); }
  else if (kind === 1) { for (const q of [-1, 1]) { g.moveTo(-0.36 * q, 0.36); g.quadraticCurveTo(0.3 * q, 0.1, 0.34 * q, -0.4); g.moveTo(-0.4 * q, 0.12); g.lineTo(-0.12 * q, 0.4); } g.stroke(); }
  else if (kind === 2) { g.roundRect(-0.38, -0.34, 0.76, 0.7, 0.05); g.fill(); g.strokeStyle = "#4b2f1b"; g.lineWidth = 0.08; g.beginPath(); g.moveTo(0, -0.34); g.lineTo(0, 0.36); g.moveTo(-0.38, -0.05); g.lineTo(0.38, -0.05); g.stroke(); }
  else if (kind === 3) { g.moveTo(0, -0.48); g.bezierCurveTo(0.1, -0.2, 0.38, -0.1, 0.34, 0.16); g.bezierCurveTo(0.3, 0.5, -0.3, 0.5, -0.34, 0.16); g.bezierCurveTo(-0.34, -0.05, -0.16, -0.08, -0.16, -0.24); g.bezierCurveTo(0, -0.16, 0.02, -0.3, 0, -0.48); g.fill(); }
  else { g.lineWidth = 0.17; g.moveTo(-0.3, 0.42); g.bezierCurveTo(-0.42, -0.1, 0.05, 0.1, 0.02, -0.18); g.bezierCurveTo(0, -0.44, 0.42, -0.44, 0.38, -0.12); g.stroke(); disc(g, -0.05, 0.2, 0.05, "#2b1f3a"); }
  g.restore();
}
/** Was in der Bucht zu sehen ist, bevor jemand kommt */
export function questSpot(g: G, kind: number, clock: number): void {
  if (kind === 0) { g.save(); g.rotate(0.5); hullPath(g, 2.6, 1.05); g.fillStyle = "#3f2a1a"; g.fill(); g.save(); g.scale(0.84, 0.7); hullPath(g, 2.6, 1.05); g.fillStyle = "#6b4c30"; g.fill(); g.restore(); disc(g, 0.35, 0.05, 0.34, "#1d3b47"); g.strokeStyle = "#4b2f1b"; g.lineWidth = 0.12; g.beginPath(); g.moveTo(-0.5, 0); g.lineTo(0.1, -1.2); g.stroke(); g.restore(); for (let k = 0; k < 3; k++) disc(g, 0.2 + Math.cos(clock + k * 2) * 0.9, Math.sin(clock * 1.2 + k * 2) * 0.6, 0.09, "#ffd34d"); }
  else if (kind === 2) for (const [x, y] of [[-0.6, 0], [0.45, -0.35], [0.3, 0.6]]) { const u = y + Math.sin(clock * 2 + x * 5) * 0.08; box(g, x - 0.42, u - 0.38, 0.84, 0.78, 0.06, "#5b3a20"); box(g, x - 0.38, u - 0.35, 0.76, 0.64, 0.05, "#c08d57"); g.fillStyle = "#e8523f"; g.fillRect(x - 0.38, u - 0.09, 0.76, 0.12); }
  else if (kind === 3) { disc(g, 0, 0, 0.95, "#5b4a38"); disc(g, 0, 0, 0.78, "#8d8a80"); for (let k = 0; k < 6; k++) { g.save(); g.rotate(k * 1.05); box(g, -0.55, -0.09, 1.1, 0.18, 0.05, k % 2 ? "#6b4527" : "#7d5432"); g.restore(); } const f = 0.3 + Math.sin(clock * 9) * 0.05; disc(g, 0, 0, f, "#ff8a3c"); disc(g, 0, 0, f * 0.55, "#ffe08a"); }
}
export function kraken(g: G, clock: number): void {
  g.lineCap = "round";
  for (let k = 0; k < 8; k++) { const a = k * 0.785 + Math.sin(clock * 0.8 + k) * 0.25; for (const [w, c] of [[0.52, "#3d2560"], [0.36, "#8553b8"]] as const) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(Math.cos(a) * 0.7, Math.sin(a) * 0.7); g.quadraticCurveTo(Math.cos(a + 0.35) * 1.7, Math.sin(a + 0.35) * 1.7, Math.cos(a + Math.sin(clock * 1.7 + k * 2) * 0.35) * 2.5, Math.sin(a + Math.sin(clock * 1.7 + k * 2) * 0.35) * 2.5); g.stroke(); } }
  disc(g, 0.12, 0.16, 1.25, "rgba(4,34,48,.35)"); disc(g, 0, 0, 1.2, "#4d2f78"); disc(g, -0.05, -0.08, 1.05, "#9660c9"); disc(g, -0.25, -0.35, 0.45, "#ae7bdc");
  for (const q of [-1, 1]) { disc(g, q * 0.42, 0.38, 0.27, "#ffe9a0"); disc(g, q * 0.42, 0.43, 0.13, "#1b1026"); }
}

export function tower(g: G, x: number, y: number, c: string, hp: number, aim: number, kick: number): void {
  g.save(); g.translate(x, y);
  if (!hp) { for (let k = 0; k < 9; k++) disc(g, Math.cos(k * 2.4) * (0.3 + (k % 3) * 0.35), Math.sin(k * 2.4) * (0.3 + (k % 3) * 0.35), 0.24 + (k % 2) * 0.12, k % 2 ? "#6d6f6c" : "#8c8f8a"); g.restore(); return; }
  stamp(g, `turm ${c}`, 3, 3, (g) => {
  disc(g, 0.18, 0.22, 1.2, "rgba(0,0,0,.28)");
  disc(g, 0, 0, 1.18, "#77766e");
  for (let k = 0; k < 10; k++) { g.save(); g.rotate((k / 10) * Math.PI * 2); box(g, 0.86, -0.2, 0.36, 0.4, 0.05, "#a9a79b"); g.restore(); }
  disc(g, 0, 0, 0.92, "#c2bfb0"); disc(g, 0, 0, 0.72, shade(c, -0.25)); disc(g, 0, 0, 0.6, c);
  });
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
  g.save(); g.translate(0.14, 0.2); g.rotate(o.dir); stamp(g, `schatten ${o.hull}`, l + 0.2, w + 0.2, (g) => { hullPath(g, l, w); g.fillStyle = "rgba(4,34,48,.38)"; g.fill(); }); g.restore();
  g.save(); g.rotate(o.dir);
  const planks = o.sl.some((s) => Math.floor(s / 10) === 6);
  stamp(g, `rumpf ${o.hull} ${o.color} ${planks}`, l * 1.3, w * 1.2, (g) => {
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
  if (planks) { g.strokeStyle = "#d8a566"; g.lineWidth = 0.1; g.setLineDash([0.3, 0.1]); for (const q of [-1, 1]) { g.beginPath(); g.moveTo(-l * 0.38, q * w * 0.45); g.lineTo(l * 0.05, q * w * 0.5); g.stroke(); } g.setLineDash([]); }
  });
  const puff = Math.round(Math.min(0.3, o.speed * 0.06) / 0.05), blow = 0.22 + puff * 0.05, big = o.sl.some((s) => Math.floor(s / 10) === 7) ? 1.15 : 1;
  stamp(g, `segel ${o.hull} ${o.color} ${big} ${puff}`, l * 1.4, w * 2, (g) => { for (let k = 0; k < h.masts; k++) sail(g, l * (h.masts === 1 ? 0.02 : 0.2 - (k / (h.masts - 1)) * 0.42), w * (h.masts === 3 && k === 1 ? 0.74 : 0.62) * big, blow, shade(o.color, 0.22)); });
  o.sl.forEach((s, k) => {
    const n = Math.floor(s / 10), p = mount(o.hull, k), lv = s % 10;
    g.save(); g.translate(p.x, p.y); g.scale(0.9 + lv * 0.14, 0.9 + lv * 0.14);
    if (GEAR[n].gun) { disc(g, 0, 0, 0.27, "rgba(20,16,12,.55)"); g.rotate((o.aims[k] ?? o.dir) - o.dir); const kick = o.kicks[k] ?? 0; if (kick) gunShape(g, n, kick); else stamp(g, `waffe ${n}`, 1.4, 0.7, (g) => gunShape(g, n, 0)); }
    else if (n > 7) { box(g, -0.15, -0.15, 0.3, 0.3, 0.05, "#3b2a1c"); box(g, -0.11, -0.11, 0.22, 0.22, 0.04, GEAR_COLOR[n]); }
    g.restore();
  });
  // Wimpel in der eigenen Farbe
  g.fillStyle = o.own; g.beginPath(); g.moveTo(-l * 0.5, -0.11); g.quadraticCurveTo(-l * 0.5 - 0.3, -0.16 + Math.sin(clock * 6) * 0.08, -l * 0.5 - 0.62, Math.sin(clock * 6 + 1) * 0.12); g.quadraticCurveTo(-l * 0.5 - 0.3, 0.12 + Math.sin(clock * 6) * 0.08, -l * 0.5, 0.11); g.fill();
  if (o.frozen) { hullPath(g, l * 1.05, w * 1.1); g.fillStyle = "rgba(150,225,255,.42)"; g.fill(); }
  if (o.iron) { hullPath(g, l * 1.12, w * 1.25); g.strokeStyle = "#e8f1f5"; g.lineWidth = 0.13; g.stroke(); g.fillStyle = "rgba(210,225,235,.3)"; g.fill(); }
  g.restore();
}
/** Kutter, Mörserboot, Galeone, Pirat */
export function troop(g: G, kind: number, c: string, dir: number): void {
  const [l, w] = [[1.35, 0.6], [1.3, 0.75], [2.1, 1], [1.7, 0.75]][kind];
  g.save(); g.translate(0.09, 0.13); g.rotate(dir); stamp(g, `bootsschatten ${kind}`, l + 0.2, w + 0.2, (g) => { hullPath(g, l, w); g.fillStyle = "rgba(4,34,48,.35)"; g.fill(); }); g.restore();
  g.save(); g.rotate(dir);
  stamp(g, `boot ${kind} ${c}`, l + 0.8, 2, (g) => {
  hullPath(g, l, w); g.fillStyle = "#4b2f1b"; g.fill();
  g.save(); g.scale(0.84, 0.72); hullPath(g, l, w); g.fillStyle = "#a9794a"; g.fill(); g.restore();
  if (kind === 1) { box(g, -l * 0.42, -w * 0.38, l * 0.3, w * 0.76, 0.05, c); disc(g, 0.12, 0, 0.22, "#23292d"); disc(g, 0.16, 0, 0.13, "#0f1214"); }
  else if (kind === 0) sail(g, 0.02, 0.4, 0.34, c);
  else if (kind === 3) { sail(g, 0.05, 0.55, 0.4, c); disc(g, 0.2, 0, 0.12, "#f4efe4"); }
  else { sail(g, 0.42, 0.5, 0.34, c); sail(g, -0.25, 0.62, 0.38, c); for (const q of [-1, 1]) for (const k of [-0.5, 0, 0.35]) box(g, k, q * w * 0.4 - 0.05, 0.12, 0.1, 0.02, "#20262a"); }
  });
  g.restore();
}
