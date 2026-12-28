// client/art.ts — alles Gezeichnete: Meer, Inseln, Festungen, Schiffe. Schiffe zeigen nach rechts, 1 Einheit = 1 Weltmaß
import { layer, shade } from "../../../kit/client";
import { GEAR, HULLS, MAX_LEVEL } from "../defs";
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

/** Rumpfumriss von oben: spitzer Bug, volle Mitte, gerades Heck */
function hullPath(g: G, len: number, wid: number): void {
  const l = len / 2, w = wid / 2;
  g.beginPath(); g.moveTo(l, 0); g.bezierCurveTo(l * 0.82, -w * 0.42, l * 0.5, -w * 0.98, l * 0.02, -w); g.bezierCurveTo(-l * 0.4, -w * 1.02, -l * 0.75, -w * 0.9, -l * 0.94, -w * 0.66); g.quadraticCurveTo(-l * 1.02, 0, -l * 0.94, w * 0.66);
  g.bezierCurveTo(-l * 0.75, w * 0.9, -l * 0.4, w * 1.02, l * 0.02, w); g.bezierCurveTo(l * 0.5, w * 0.98, l * 0.82, w * 0.42, l, 0); g.closePath();
}
/** Rumpf mit Bordwand, Reling und Deck. Licht kommt von links oben auf dem Bild, der Rumpf dreht sich aber, darum nur sanft */
function body(g: G, l: number, w: number, side: string, band: string, deck: string, trim: string, steel: boolean): void {
  const fill = (k: number, q: number, c: string | CanvasGradient) => { g.save(); g.scale(k, q); hullPath(g, l, w); g.restore(); g.fillStyle = c; g.fill(); };
  const across = (a: string, b: string) => { const f = g.createLinearGradient(0, -w / 2, 0, w / 2); f.addColorStop(0, a); f.addColorStop(0.5, b); f.addColorStop(1, a); return f; };
  fill(1, 1, shade(side, -0.35)); fill(0.985, 0.95, side); fill(0.96, 0.87, across(shade(band, -0.22), shade(band, 0.12))); fill(0.915, 0.735, trim); fill(0.895, 0.69, across(shade(deck, -0.24), shade(deck, 0.1)));
  g.save(); g.scale(0.895, 0.69); hullPath(g, l, w); g.restore(); g.save(); g.clip();
  // Planken, jede etwas anders, mit versetzten Stößen
  const n = Math.max(5, Math.round(w * 7)), h = (w * 0.72) / n;
  for (let k = 0; k < n; k++) {
    const y = -w * 0.36 + k * h;
    if (!steel) { g.fillStyle = hash(k, l) > 0.5 ? "rgba(255,226,170,.13)" : "rgba(70,34,10,.1)"; g.fillRect(-l / 2, y, l, h); }
    g.fillStyle = steel ? "rgba(26,34,40,.4)" : "rgba(74,40,16,.55)"; g.fillRect(-l / 2, y, l, 0.022);
    for (let x = -l / 2 + hash(l, k) * 0.7; x < l / 2; x += 0.75) g.fillRect(x, y, 0.022, h);
  }
  g.restore();
}
/** Segel quer zum Schiff, bläht sich mit der Fahrt nach vorn: Tuch mit Streifen, Nähten und Rah */
function sail(g: G, x: number, half: number, blow: number, c: string, stripe = "#f6ecd2"): void {
  const cloth = (dx: number, dy: number) => { g.beginPath(); g.moveTo(x + dx, -half + dy); g.bezierCurveTo(x + blow * 1.55 + dx, -half * 0.62 + dy, x + blow * 1.55 + dx, half * 0.62 + dy, x + dx, half + dy); g.quadraticCurveTo(x + blow * 0.28 + dx, dy, x + dx, -half + dy); g.closePath(); };
  cloth(-0.1, 0.09); g.fillStyle = "rgba(10,16,20,.28)"; g.fill();
  const f = g.createLinearGradient(x, 0, x + blow * 1.2, 0); f.addColorStop(0, shade(c, -0.22)); f.addColorStop(0.55, c); f.addColorStop(1, shade(c, 0.32));
  cloth(0, 0); g.fillStyle = f; g.fill(); g.save(); g.clip();
  g.globalAlpha = 0.88; g.fillStyle = stripe; for (const q of [-0.5, 0.5]) g.fillRect(x - 0.1, q * half - half * 0.13, blow * 1.8 + 0.2, half * 0.26); g.globalAlpha = 1;
  g.fillStyle = "rgba(40,24,12,.18)"; for (const q of [-0.75, -0.25, 0.25, 0.75]) g.fillRect(x - 0.1, q * half - 0.012, blow * 1.8 + 0.2, 0.024);
  g.restore();
  cloth(0, 0); g.strokeStyle = shade(c, -0.45); g.lineWidth = 0.03; g.stroke();
  // Rah und Mast
  g.lineCap = "round"; g.strokeStyle = "#3a2413"; g.lineWidth = 0.1; g.beginPath(); g.moveTo(x, -half - 0.05); g.lineTo(x, half + 0.05); g.stroke(); g.strokeStyle = "#8c5f36"; g.lineWidth = 0.045; g.beginPath(); g.moveTo(x - 0.015, -half); g.lineTo(x - 0.015, half); g.stroke();
  disc(g, x, 0, 0.125, "#3a2413"); disc(g, x - 0.02, -0.02, 0.085, "#b98450");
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
  const h = HULLS[o.hull], steel = !!h.steel, l = h.len, w = h.wid;
  g.save(); g.translate(0.14, 0.2); g.rotate(o.dir); stamp(g, `schatten ${o.hull}`, l + 0.2, w + 0.2, (g) => { hullPath(g, l, w); g.fillStyle = "rgba(4,34,48,.38)"; g.fill(); }); g.restore();
  g.save(); g.rotate(o.dir);
  const planks = o.sl.some((s) => Math.floor(s / 10) === 6);
  // Bugwelle
  if (o.speed > 1) { g.strokeStyle = "#e9fbf7"; g.lineCap = "round"; for (const q of [-1, 1]) for (const k of [0, 1]) { g.globalAlpha = Math.min(0.75, o.speed * 0.13) * (k ? 0.5 : 1); g.lineWidth = 0.1 - k * 0.03; g.beginPath(); g.moveTo(l * (0.5 - k * 0.06), q * (0.07 + k * 0.1)); g.quadraticCurveTo(l * 0.3, q * w * (0.5 + k * 0.14), l * (0.02 - k * 0.1) + Math.sin(clock * 9 + q + k) * 0.06, q * w * (0.58 + k * 0.18)); g.stroke(); } g.globalAlpha = 1; }
  const grand = h.from > 0, gold = "#e9c266", trim = grand ? gold : steel ? "#aeb9be" : "#e6cd9a";
  stamp(g, `rumpf ${o.hull} ${o.color} ${planks}`, l * 1.4, w * 1.3, (g) => {
    // Bugspriet mit Takelage
    g.lineCap = "round"; g.strokeStyle = "#3a2413"; g.lineWidth = 0.12; g.beginPath(); g.moveTo(l * 0.4, 0); g.lineTo(l * 0.62, 0); g.stroke(); g.strokeStyle = "#8c5f36"; g.lineWidth = 0.055; g.beginPath(); g.moveTo(l * 0.4, -0.01); g.lineTo(l * 0.62, -0.01); g.stroke();
    if (h.ability === "ramme") { g.fillStyle = "#56626a"; g.beginPath(); g.moveTo(l * 0.68, 0); g.lineTo(l * 0.36, -w * 0.3); g.lineTo(l * 0.36, w * 0.3); g.fill(); g.fillStyle = "#dbe4e8"; g.beginPath(); g.moveTo(l * 0.67, 0); g.lineTo(l * 0.38, -w * 0.24); g.lineTo(l * 0.4, 0); g.fill(); g.fillStyle = "#9babb3"; g.beginPath(); g.moveTo(l * 0.67, 0); g.lineTo(l * 0.38, w * 0.24); g.lineTo(l * 0.4, 0); g.fill(); }
    body(g, l, w, steel ? "#48545c" : "#5d3a20", o.color, steel ? "#8b979e" : "#c99a62", trim, steel);
    // Stückpforten auf dem Farbband
    const ports = Math.round(l * 2.1);
    for (let k = 0; k < ports; k++) for (const q of [-1, 1]) { const x = -l * 0.32 + (k / (ports - 1)) * l * 0.56, y = q * w * (x > l * 0.12 ? 0.385 - (x / l - 0.12) * 0.3 : 0.395); box(g, x - 0.055, y - 0.04, 0.11, 0.08, 0.015, trim); g.fillStyle = "#1d1712"; g.fillRect(x - 0.035, y - 0.025, 0.07, 0.05); }
    if (steel) for (const x of [-0.26, 0.02, 0.26]) { g.fillStyle = "rgba(30,40,46,.35)"; g.fillRect(x * l, -w * 0.33, 0.03, w * 0.66); for (const q of [-0.27, -0.09, 0.09, 0.27]) disc(g, x * l + 0.09, q * w, 0.028, "#c6d0d5"); }
    // Achterdeck mit Steuerrad und Laterne
    box(g, -l * 0.455, -w * 0.29, l * 0.165, w * 0.58, 0.09, "rgba(20,12,6,.35)"); box(g, -l * 0.46, -w * 0.28, l * 0.155, w * 0.56, 0.08, steel ? "#5f6c74" : "#8d5a30"); box(g, -l * 0.445, -w * 0.24, l * 0.125, w * 0.48, 0.05, steel ? "#73828a" : "#a9713f");
    g.fillStyle = trim; g.fillRect(-l * 0.312, -w * 0.28, 0.045, w * 0.56);
    g.strokeStyle = "#f3dfb2"; g.lineWidth = 0.035; g.beginPath(); for (let k = 0; k < 4; k++) { const a = k * 0.785; g.moveTo(-l * 0.36 - Math.cos(a) * 0.12, -Math.sin(a) * 0.12); g.lineTo(-l * 0.36 + Math.cos(a) * 0.12, Math.sin(a) * 0.12); } g.stroke(); g.beginPath(); g.arc(-l * 0.36, 0, 0.085, 0, 7); g.stroke();
    for (const q of grand ? [-1, 0, 1] : [0]) { disc(g, -l * 0.485, q * w * 0.22, 0.09, "#4a3010"); disc(g, -l * 0.485, q * w * 0.22, 0.06, "#ffe08a"); }
    // Luke in der Mitte
    box(g, l * 0.02, -0.15, 0.32, 0.3, 0.03, "#3c2615"); g.strokeStyle = steel ? "#a9b5bb" : "#b98450"; g.lineWidth = 0.03; g.beginPath(); for (const k of [0.08, 0.16, 0.24]) { g.moveTo(l * 0.02 + k, -0.13); g.lineTo(l * 0.02 + k, 0.13); g.moveTo(l * 0.02 + 0.02, k - 0.16); g.lineTo(l * 0.02 + 0.3, k - 0.16); } g.stroke();
    if (grand) { g.strokeStyle = gold; g.lineWidth = 0.05; for (const q of [-1, 1]) { g.beginPath(); g.moveTo(l * 0.47, q * 0.03); g.quadraticCurveTo(l * 0.41, q * w * 0.06, l * 0.4, q * w * 0.15); g.stroke(); } disc(g, l * 0.475, 0, 0.06, gold); }
    if (h.path === 3) { disc(g, l * 0.3, 0, 0.21, "#2b6f45"); disc(g, l * 0.3, 0, 0.18, "#eef8f5"); g.fillStyle = "#2f9e55"; g.fillRect(l * 0.3 - 0.045, -0.13, 0.09, 0.26); g.fillRect(l * 0.3 - 0.13, -0.045, 0.26, 0.09); }
    // Eichenplanken sieht man am Rumpf
    if (planks) for (const q of [-1, 1]) for (let k = 0; k < 5; k++) box(g, -l * 0.36 + k * l * 0.105, q * w * 0.475 - 0.055, l * 0.095, 0.11, 0.02, k % 2 ? "#d8a566" : "#c08d4f");
  });
  const puff = Math.round(Math.min(0.3, o.speed * 0.06) / 0.05), blow = 0.26 + puff * 0.055, big = o.sl.some((s) => Math.floor(s / 10) === 7) ? 1.15 : 1;
  stamp(g, `segel ${o.hull} ${o.color} ${big} ${puff}`, l * 1.4, w * 2, (g) => {
    const at = (k: number) => l * (h.masts === 1 ? 0.02 : 0.24 - (k / (h.masts - 1)) * 0.46), half = (k: number) => w * (h.masts === 3 && k === 1 ? 0.74 : 0.62) * big;
    // Wanten von den Masten zur Bordwand, dazu das Klüversegel am Bug
    g.strokeStyle = "rgba(38,24,12,.55)"; g.lineWidth = 0.022; g.beginPath(); for (let k = 0; k < h.masts; k++) for (const q of [-1, 1]) for (const d of [-0.2, -0.32]) { g.moveTo(at(k), 0); g.lineTo(at(k) + d, q * w * 0.44); } g.moveTo(at(0), 0); g.lineTo(l * 0.62, 0); g.stroke();
    const c = shade(o.color, 0.1), dark = h.ability === "salve" && h.path === 0;
    if (h.masts > 1) { g.fillStyle = shade(o.color, 0.3); g.beginPath(); g.moveTo(l * 0.6, 0); g.quadraticCurveTo(l * 0.45, w * 0.17, l * 0.33, w * 0.16); g.quadraticCurveTo(l * 0.42, w * 0.04, l * 0.6, 0); g.fill(); g.strokeStyle = shade(o.color, -0.4); g.lineWidth = 0.02; g.stroke(); }
    for (let k = h.masts - 1; k >= 0; k--) sail(g, at(k), half(k), blow, dark ? shade(o.color, -0.38) : c, dark ? shade(o.color, 0.1) : undefined);
  });
  o.sl.forEach((s, k) => {
    const n = Math.floor(s / 10), p = mount(o.hull, k), lv = s % 10;
    g.save(); g.translate(p.x, p.y); const big = (0.72 + Math.min(4, lv) * 0.08) * Math.min(1.15, 0.55 + w * 0.42); g.scale(big, big);
    if (GEAR[n].gun) { if (lv > MAX_LEVEL) disc(g, 0, 0, 0.29, "#e8b83a"); disc(g, 0, 0, lv > MAX_LEVEL ? 0.24 : 0.27, lv > MAX_LEVEL ? "#2a2018" : "rgba(20,16,12,.55)"); g.rotate((o.aims[k] ?? o.dir) - o.dir); const kick = o.kicks[k] ?? 0; if (kick) gunShape(g, n, kick); else stamp(g, `waffe ${n}`, 1.4, 0.7, (g) => gunShape(g, n, 0)); }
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
  stamp(g, `boot ${kind} ${c}`, l * 1.25 + 0.4, 2, (g) => {
  g.strokeStyle = "#5b3a20"; g.lineWidth = 0.07; g.lineCap = "round"; g.beginPath(); g.moveTo(l * 0.4, 0); g.lineTo(l * 0.6, 0); g.stroke();
  body(g, l, w, "#54341d", kind === 3 ? "#3b3247" : c, "#b98a56", "#dcc08a", false);
  if (kind === 1) { box(g, -l * 0.42, -w * 0.3, l * 0.27, w * 0.6, 0.05, shade(c, -0.3)); box(g, -l * 0.4, -w * 0.26, l * 0.23, w * 0.52, 0.04, c); disc(g, 0.14, 0, 0.25, "#6b4527"); disc(g, 0.14, 0, 0.21, "#2b3237"); disc(g, 0.17, 0, 0.14, "#59656c"); disc(g, 0.18, 0, 0.1, "#0f1214"); }
  else if (kind === 0) sail(g, 0.02, 0.42, 0.32, c);
  else if (kind === 3) { sail(g, 0.05, 0.55, 0.36, "#2f2838", "#8c2f35"); disc(g, 0.32, 0, 0.12, "#f4efe4"); disc(g, 0.35, -0.045, 0.028, "#2f2838"); disc(g, 0.35, 0.045, 0.028, "#2f2838"); }
  else { for (const q of [-1, 1]) for (const k of [-0.5, -0.1, 0.3]) box(g, k, q * w * 0.42 - 0.05, 0.13, 0.1, 0.02, "#20262a"); disc(g, -l * 0.47, 0, 0.07, "#ffe08a"); sail(g, -0.32, 0.6, 0.34, c); sail(g, 0.4, 0.5, 0.32, c); }
  });
  g.restore();
}
