// client/art.ts — alles Gezeichnete: Meer, Inseln, Festungen, Schiffe. Schiffe zeigen nach rechts, 1 Einheit = 1 Weltmaß
import { layer, shade } from "../../../kit/client";
import { GEAR, HULLS, MAX_LEVEL } from "../defs";
import type { Land, SeaMap } from "../maps";
import { waves } from "./foam";
import { GEAR_COLOR } from "./icons";
import { MODELS } from "./models";
import { body, box, detail, disc, fine, hash, hullPath, sail, stamp, type G } from "./paint";
export { box, detail, disc, type G } from "./paint";

type Look = { water: string; dark: string; light: string; lane: string; shallow: string[]; surf: string; bank: string; bank2: string; ground: string; ground2: string };
const LOOK: Record<Land, Look> = {
  insel: { water: "#17728c", dark: "rgba(10,70,96,.16)", light: "rgba(70,170,180,.10)", lane: "rgba(190,240,235,.13)", shallow: ["#2f8f9b", "#54b3ab"], surf: "#e9f7ee", bank: "#ecd59a", bank2: "#d9bd7c", ground: "#6fae58", ground2: "#83c066" },
  kueste: { water: "#1c6390", dark: "rgba(8,44,84,.17)", light: "rgba(90,170,210,.10)", lane: "rgba(200,230,250,.13)", shallow: ["#2f7fa6", "#4f9fb9"], surf: "#eef7f7", bank: "#d8ccae", bank2: "#a99a7b", ground: "#7f9f55", ground2: "#93b163" },
  moor: { water: "#41584f", dark: "rgba(26,40,34,.22)", light: "rgba(120,140,90,.12)", lane: "rgba(205,220,180,.12)", shallow: ["#4f6750", "#5f7650"], surf: "#7d8a55", bank: "#5d4c33", bank2: "#4e4029", ground: "#5f7440", ground2: "#718549" },
  fjord: { water: "#26576f", dark: "rgba(8,30,48,.2)", light: "rgba(140,190,210,.09)", lane: "rgba(210,235,245,.12)", shallow: ["#33697f", "#487f92"], surf: "#d5e6ec", bank: "#7c858c", bank2: "#666f77", ground: "#dfe8ec", ground2: "#f3f8fa" },
  eis: { water: "#2b7391", dark: "rgba(10,48,78,.18)", light: "rgba(190,235,245,.13)", lane: "rgba(225,245,252,.15)", shallow: ["#4b93ab", "#7fbccb"], surf: "#eefafd", bank: "#a7cfdd", bank2: "#8bb9ca", ground: "#e3f1f6", ground2: "#fafdfe" },
  vulkan: { water: "#1f5468", dark: "rgba(10,26,36,.24)", light: "rgba(240,150,90,.07)", lane: "rgba(215,230,230,.12)", shallow: ["#35606a", "#4b6e70"], surf: "#c9d3cd", bank: "#4b4443", bank2: "#3a3333", ground: "#5b504b", ground2: "#473d3a" },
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
    if (m.craters.some((q) => Math.hypot(q.x - x, q.y - y) < q.r + 0.9)) continue;
    const snowy = m.land === "fjord" || m.land === "eis";
    if (d > 0 && d < 0.6 && n > 0.72) { rock(g, x, y, 0.22 + s * 0.12, snowy ? "#6d777f" : m.land === "vulkan" ? "#2c2626" : undefined, snowy ? "#eef4f6" : m.land === "vulkan" ? "#6b5f5a" : undefined); continue; }
    if (d < 1) continue;
    if (m.land === "insel") { if (n > 0.55) palm(g, x, y, s); }
    else if (m.land === "eis") {
      // Eistürme mit Schattenseite
      if (n > 0.66) { const h = s * (0.7 + n * 0.5); g.fillStyle = "rgba(40,90,115,.25)"; g.beginPath(); g.ellipse(x + 0.25, y + 0.25, h * 0.8, h * 0.55, 0.4, 0, 7); g.fill(); g.fillStyle = "#8fc4d8"; g.beginPath(); g.moveTo(x, y - h); g.lineTo(x + h * 0.6, y + h * 0.3); g.lineTo(x, y + h * 0.5); g.fill(); g.fillStyle = "#fff"; g.beginPath(); g.moveTo(x, y - h); g.lineTo(x - h * 0.6, y + h * 0.3); g.lineTo(x, y + h * 0.5); g.fill(); }
      else if (n < 0.1) { g.strokeStyle = "rgba(110,170,195,.6)"; g.lineWidth = 0.07; g.beginPath(); g.moveTo(x - 0.7, y); g.lineTo(x, y + 0.25); g.lineTo(x + 0.6, y - 0.1); g.stroke(); }
    }
    else if (m.land === "vulkan") {
      if (n > 0.9) snag(g, x, y, s); else if (n > 0.6) rock(g, x, y, 0.3 + s * 0.25, "#332c2b", "#64574f");
      else if (n < 0.13) { g.strokeStyle = "#7c2a12"; g.lineWidth = 0.2; g.lineCap = "round"; const a = hash(n, x) * 6.3, u = x + Math.cos(a) * 0.9, v = y + Math.sin(a) * 0.9; g.beginPath(); g.moveTo(x, y); g.lineTo((x + u) / 2 + 0.15, (y + v) / 2 - 0.1); g.lineTo(u, v); g.stroke(); g.strokeStyle = "#ff7a2a"; g.lineWidth = 0.08; g.stroke(); }
    }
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

export function tower(g: G, x: number, y: number, c: string, hp: number, aim: number, kick: number, level = 1): void {
  g.save(); g.translate(x, y);
  if (!hp) { for (let k = 0; k < 9; k++) disc(g, Math.cos(k * 2.4) * (0.3 + (k % 3) * 0.35), Math.sin(k * 2.4) * (0.3 + (k % 3) * 0.35), 0.24 + (k % 2) * 0.12, k % 2 ? "#6d6f6c" : "#8c8f8a"); g.restore(); return; }
  g.scale(1 + (level - 1) * 0.1, 1 + (level - 1) * 0.1);
  stamp(g, `turm ${c} ${level}`, 3.4, 3.4, (g) => {
  disc(g, 0.18, 0.22, 1.2, "rgba(0,0,0,.28)");
  disc(g, 0, 0, 1.18, "#77766e");
  for (let k = 0; k < 10; k++) { g.save(); g.rotate((k / 10) * Math.PI * 2); box(g, 0.86, -0.2, 0.36, 0.4, 0.05, "#a9a79b"); g.restore(); }
  disc(g, 0, 0, 0.92, "#c2bfb0"); disc(g, 0, 0, 0.72, shade(c, -0.25)); disc(g, 0, 0, 0.6, c);
  // Ausgebaut: eiserner Ring, auf der höchsten Stufe golden mit Zinnen
  if (level > 1) { g.strokeStyle = "#2c3338"; g.lineWidth = 0.24; g.beginPath(); g.arc(0, 0, 1.06, 0, 7); g.stroke(); g.strokeStyle = level > 2 ? "#f2b632" : "#aeb9bf"; g.lineWidth = 0.13; g.stroke(); }
  if (level > 2) for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI * 2; disc(g, Math.cos(a) * 1.06, Math.sin(a) * 1.06, 0.17, "#8a5a10"); disc(g, Math.cos(a) * 1.06, Math.sin(a) * 1.06, 0.12, "#ffe08a"); }
  });
  g.rotate(aim);
  for (let k = 0; k < level; k++) { const v = (k - (level - 1) / 2) * 0.36, w = level > 1 ? 0.28 : 0.34; box(g, 0.05 - kick * 0.2, v - w / 2, 1.15 + level * 0.06, w, 0.08, "#24292d"); box(g, 0.05 - kick * 0.2, v - w / 2, 1.12 + level * 0.06, w * 0.42, 0.06, "#59636a"); }
  disc(g, 0, 0, 0.32, "#30373c");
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

/** Platz k von n an Deck */
export function mount(hull: number, k: number): { x: number; y: number } {
  const at = MODELS[hull]?.mounts[k];
  if (at) { const z = MODELS[hull].scale; return { x: at[0] * z, y: at[1] * z }; }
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
export type HeroLook = { hull: number; sl: number[]; color: string; own: string; dir: number; aims: number[]; kicks: number[]; speed: number; iron: boolean; frozen: boolean; /** Läuft mit der Fahrt weiter und treibt Ruder, Schaufeln und Flossen */ phase: number };
/** Die Segler: Schaluppe und die vier Grundschiffe */
function classic(g: G, o: HeroLook, planks: boolean, big: number, puff: number, blow: number): void {
  const h = HULLS[o.hull], steel = !!h.steel, l = h.len, w = h.wid;
  const trim = steel ? "#aeb9be" : "#e6cd9a";
  stamp(g, `rumpf ${o.hull} ${o.color} ${planks}`, l * 1.4, w * 1.3, (g) => {
    // Bugspriet mit Takelage
    g.lineCap = "round"; g.strokeStyle = "#3a2413"; g.lineWidth = 0.12; g.beginPath(); g.moveTo(l * 0.4, 0); g.lineTo(l * 0.62, 0); g.stroke(); g.strokeStyle = "#8c5f36"; g.lineWidth = 0.055; g.beginPath(); g.moveTo(l * 0.4, -0.01); g.lineTo(l * 0.62, -0.01); g.stroke();
    body(g, l, w, steel ? "#48545c" : "#5d3a20", o.color, steel ? "#8b979e" : "#c99a62", trim, steel);
    // Stückpforten auf dem Farbband
    const ports = Math.round(l * 2.1);
    for (let k = 0; k < ports; k++) for (const q of [-1, 1]) { const x = -l * 0.32 + (k / (ports - 1)) * l * 0.56, y = q * w * (x > l * 0.12 ? 0.385 - (x / l - 0.12) * 0.3 : 0.395); box(g, x - 0.055, y - 0.04, 0.11, 0.08, 0.015, trim); g.fillStyle = "#1d1712"; g.fillRect(x - 0.035, y - 0.025, 0.07, 0.05); }
    if (steel) for (const x of [-0.26, 0.02, 0.26]) { g.fillStyle = "rgba(30,40,46,.35)"; g.fillRect(x * l, -w * 0.33, 0.03, w * 0.66); for (const q of [-0.27, -0.09, 0.09, 0.27]) disc(g, x * l + 0.09, q * w, 0.028, "#c6d0d5"); }
    // Achterdeck mit Steuerrad und Laterne
    box(g, -l * 0.455, -w * 0.29, l * 0.165, w * 0.58, 0.09, "rgba(20,12,6,.35)"); box(g, -l * 0.46, -w * 0.28, l * 0.155, w * 0.56, 0.08, steel ? "#5f6c74" : "#8d5a30"); box(g, -l * 0.445, -w * 0.24, l * 0.125, w * 0.48, 0.05, steel ? "#73828a" : "#a9713f");
    g.fillStyle = trim; g.fillRect(-l * 0.312, -w * 0.28, 0.045, w * 0.56);
    g.strokeStyle = "#f3dfb2"; g.lineWidth = 0.035; g.beginPath(); for (let k = 0; k < 4; k++) { const a = k * 0.785; g.moveTo(-l * 0.36 - Math.cos(a) * 0.12, -Math.sin(a) * 0.12); g.lineTo(-l * 0.36 + Math.cos(a) * 0.12, Math.sin(a) * 0.12); } g.stroke(); g.beginPath(); g.arc(-l * 0.36, 0, 0.085, 0, 7); g.stroke();
    disc(g, -l * 0.485, 0, 0.09, "#4a3010"); disc(g, -l * 0.485, 0, 0.06, "#ffe08a");
    // Luke in der Mitte
    box(g, l * 0.02, -0.15, 0.32, 0.3, 0.03, "#3c2615"); g.strokeStyle = steel ? "#a9b5bb" : "#b98450"; g.lineWidth = 0.03; g.beginPath(); for (const k of [0.08, 0.16, 0.24]) { g.moveTo(l * 0.02 + k, -0.13); g.lineTo(l * 0.02 + k, 0.13); g.moveTo(l * 0.02 + 0.02, k - 0.16); g.lineTo(l * 0.02 + 0.3, k - 0.16); } g.stroke();
    if (h.path === 3) { disc(g, l * 0.3, 0, 0.21, "#2b6f45"); disc(g, l * 0.3, 0, 0.18, "#eef8f5"); g.fillStyle = "#2f9e55"; g.fillRect(l * 0.3 - 0.045, -0.13, 0.09, 0.26); g.fillRect(l * 0.3 - 0.13, -0.045, 0.26, 0.09); }
    // Eichenplanken sieht man am Rumpf
    if (planks) for (const q of [-1, 1]) for (let k = 0; k < 5; k++) box(g, -l * 0.36 + k * l * 0.105, q * w * 0.475 - 0.055, l * 0.095, 0.11, 0.02, k % 2 ? "#d8a566" : "#c08d4f");
  });
  stamp(g, `segel ${o.hull} ${o.color} ${big} ${puff}`, l * 1.4, w * 2, (g) => {
    const at = (k: number) => l * (h.masts === 1 ? 0.02 : 0.24 - (k / (h.masts - 1)) * 0.46), half = w * 0.62 * big;
    // Wanten von den Masten zur Bordwand, dazu das Klüversegel am Bug
    g.strokeStyle = "rgba(38,24,12,.55)"; g.lineWidth = 0.022; g.beginPath(); for (let k = 0; k < h.masts; k++) for (const q of [-1, 1]) for (const d of [-0.2, -0.32]) { g.moveTo(at(k), 0); g.lineTo(at(k) + d, q * w * 0.44); } g.moveTo(at(0), 0); g.lineTo(l * 0.62, 0); g.stroke();
    const c = shade(o.color, 0.1);
    if (h.masts > 1) { g.fillStyle = shade(o.color, 0.3); g.beginPath(); g.moveTo(l * 0.6, 0); g.quadraticCurveTo(l * 0.45, w * 0.17, l * 0.33, w * 0.16); g.quadraticCurveTo(l * 0.42, w * 0.04, l * 0.6, 0); g.fill(); g.strokeStyle = shade(o.color, -0.4); g.lineWidth = 0.02; g.stroke(); }
    for (let k = h.masts - 1; k >= 0; k--) sail(g, at(k), half, blow, c);
  });
}
export function hero(g: G, o: HeroLook, clock: number): void {
  const h = HULLS[o.hull], l = h.len, w = h.wid, m = MODELS[o.hull], planks = o.sl.some((s) => Math.floor(s / 10) === 6);
  /** Umriss für Schatten, Frost und Eisenmantel */
  const outline = (g: G, k: number) => { if (m) { g.save(); g.scale(m.scale * k, m.scale * k); m.shape(g); g.restore(); } else hullPath(g, l * k, w * (k > 1 ? k * 1.08 : 1)); };
  const [bw, bh] = m ? [m.box[0] * m.scale, m.box[1] * m.scale] : [l + 0.2, w + 0.2];
  g.save(); g.translate(0.14, 0.2); g.rotate(o.dir); stamp(g, `schatten ${o.hull}`, bw, bh, (g) => { outline(g, 1); g.fillStyle = "rgba(4,34,48,.38)"; g.fill(); }); g.restore();
  g.save(); g.rotate(o.dir);
  // Bugwelle: Breite, Form und Zahl hängen am Rumpf
  if (o.speed > 1 && waves.power) {
    const z = m?.scale ?? 1, power = waves.power;
    g.strokeStyle = "#e9fbf7"; g.lineCap = "round";
    const bows = m?.bow ?? [[l / 2, 0, w * 0.58]], long = l * (m ? 0.4 : 0.48);
    for (let k = 0; k < (power > 1 ? 3 : 2); k++) {
      g.globalAlpha = Math.min(0.75, o.speed * 0.13) * [1, 0.5, 0.35][k] * Math.min(1.2, 0.4 + power * 0.6); g.lineWidth = (0.1 - k * 0.025) * (0.7 + power * 0.3); g.beginPath();
      for (const [x, y, wide] of bows) for (const q of [-1, 1]) { g.moveTo(x * z - k * 0.2, y * z + q * (0.07 + k * 0.1)); g.quadraticCurveTo(x * z - long * 0.4, y * z + q * wide * z * (0.86 + k * 0.24), x * z - long - k * 0.35 + Math.sin(clock * 9 + q + k) * 0.06, y * z + q * wide * z * (1 + k * 0.31)); }
      g.stroke();
    }
    g.globalAlpha = 1;
  }
  const puff = Math.round(Math.min(0.3, o.speed * 0.06) / 0.05), blow = 0.26 + puff * 0.055, big = o.sl.some((s) => Math.floor(s / 10) === 7) ? 1.15 : 1;
  if (m) {
    g.save(); g.scale(m.scale, m.scale); m.under?.(g, o.color, o.phase); if (m.flex) g.scale(1, m.flex(o.phase));
    // Eichenplanken laufen als Gürtel um den Rumpf
    stamp(g, `rumpf ${o.hull} ${o.color} ${planks}`, ...m.box, (g) => { m.hull(g, o.color); if (planks) { if (m.belt) m.belt(g); else m.shape(g); g.setLineDash([0.26, 0.05]); g.lineCap = "butt"; g.strokeStyle = "#5d3a20"; g.lineWidth = 0.16; g.stroke(); g.strokeStyle = "#d8a566"; g.lineWidth = 0.1; g.stroke(); g.setLineDash([]); } });
    m.over?.(g, o.color, o.phase, clock);
    if (m.sails) stamp(g, `segel ${o.hull} ${o.color} ${big} ${puff}`, ...m.box, (g) => m.sails!(g, o.color, blow, big));
    g.restore();
  } else classic(g, o, planks, big, puff, blow);
  o.sl.forEach((s, k) => {
    const n = Math.floor(s / 10), p = mount(o.hull, k), lv = s % 10;
    g.save(); g.translate(p.x, p.y); const big = (0.72 + Math.min(4, lv) * 0.08) * Math.min(1.15, 0.55 + w * 0.42); g.scale(big, big);
    if (GEAR[n].gun) { if (lv > MAX_LEVEL) disc(g, 0, 0, 0.29, "#e8b83a"); disc(g, 0, 0, lv > MAX_LEVEL ? 0.24 : 0.27, lv > MAX_LEVEL ? "#2a2018" : "rgba(20,16,12,.55)"); g.rotate((o.aims[k] ?? o.dir) - o.dir); const kick = o.kicks[k] ?? 0; if (kick) gunShape(g, n, kick); else stamp(g, `waffe ${n}`, 1.4, 0.7, (g) => gunShape(g, n, 0)); }
    else if (n > 7) { box(g, -0.15, -0.15, 0.3, 0.3, 0.05, "#3b2a1c"); box(g, -0.11, -0.11, 0.22, 0.22, 0.04, GEAR_COLOR[n]); }
    g.restore();
  });
  // Wimpel in der eigenen Farbe
  const tail = m ? m.flag * m.scale : -l * 0.5; g.fillStyle = o.own; g.beginPath(); g.moveTo(tail, -0.11); g.quadraticCurveTo(tail - 0.3, -0.16 + Math.sin(clock * 6) * 0.08, tail - 0.62, Math.sin(clock * 6 + 1) * 0.12); g.quadraticCurveTo(tail - 0.3, 0.12 + Math.sin(clock * 6) * 0.08, tail, 0.11); g.fill();
  if (o.frozen) { outline(g, 1.04); g.fillStyle = "rgba(150,225,255,.42)"; g.fill(); }
  if (o.iron) { outline(g, 1.12); g.strokeStyle = "#e8f1f5"; g.lineWidth = 0.13; g.stroke(); g.fillStyle = "rgba(210,225,235,.3)"; g.fill(); }
  g.restore();
}
const portraits: string[] = [];
/** Bild für die Werft, ohne Waffen */
export function portrait(hull: number): string {
  return (portraits[hull] ??= layer(248, 140, (g) => { const was = fine; detail(44); g.translate(124, 70); g.scale(44, 44); hero(g, { hull, sl: [], color: "#ff8a2b", own: "#ffc94d", dir: 0, aims: [], kicks: [], speed: 0, iron: false, frozen: false, phase: 1 }, 0.4); detail(was); }).toDataURL());
}
/** Kutter, Mörserboot, Galeone, Pirat, gegen die See auch Brander, Bombenschiff, Flickboot, Goldschiff */
export function troop(g: G, kind: number, c: string, dir: number): void {
  const [l, w] = [[1.35, 0.6], [1.3, 0.75], [2.1, 1], [1.7, 0.75], [1, 1], [1.35, 0.55], [2.2, 1.05], [1.6, 0.9], [2.5, 1.25]][kind];
  g.save(); g.translate(0.09, 0.13); g.rotate(dir); stamp(g, `bootsschatten ${kind}`, l + 0.2, w + 0.2, (g) => { hullPath(g, l, w); g.fillStyle = "rgba(4,34,48,.35)"; g.fill(); }); g.restore();
  g.save(); g.rotate(dir);
  stamp(g, `boot ${kind} ${c}`, l * 1.25 + 0.4, 2, (g) => {
  g.strokeStyle = "#5b3a20"; g.lineWidth = 0.07; g.lineCap = "round"; g.beginPath(); g.moveTo(l * 0.4, 0); g.lineTo(l * 0.6, 0); g.stroke();
  body(g, l, w, "#54341d", kind === 3 ? "#3b3247" : kind === 8 ? "#d9a520" : c, kind === 7 ? "#dfe9e4" : "#b98a56", kind === 8 ? "#ffe08a" : "#dcc08a", false);
  if (kind === 1) { box(g, -l * 0.42, -w * 0.3, l * 0.27, w * 0.6, 0.05, shade(c, -0.3)); box(g, -l * 0.4, -w * 0.26, l * 0.23, w * 0.52, 0.04, c); disc(g, 0.14, 0, 0.25, "#6b4527"); disc(g, 0.14, 0, 0.21, "#2b3237"); disc(g, 0.17, 0, 0.14, "#59656c"); disc(g, 0.18, 0, 0.1, "#0f1214"); }
  else if (kind === 5) { for (const [x, y] of [[-0.35, -0.1], [-0.3, 0.13], [0, -0.12], [0.05, 0.11]]) { disc(g, x, y, 0.13, "#3a2216"); disc(g, x, y, 0.095, "#a5331f"); } disc(g, 0.33, 0, 0.1, "#ffb52e"); }
  else if (kind === 6) { for (const x of [-0.5, 0.28]) { disc(g, x, 0, 0.37, "#3a2413"); disc(g, x, 0, 0.32, "#2b3237"); disc(g, x + 0.04, 0, 0.22, "#6d7a80"); disc(g, x + 0.06, 0, 0.16, "#0f1214"); } for (const q of [-1, 1]) box(g, -0.75, q * 0.36 - 0.05, 1.4, 0.1, 0.02, c); }
  else if (kind === 7) { sail(g, -0.3, 0.42, 0.26, c); disc(g, 0.28, 0, 0.27, "#2b6f45"); disc(g, 0.28, 0, 0.22, "#fff"); g.fillStyle = "#2f9e55"; g.fillRect(0.22, -0.16, 0.12, 0.32); g.fillRect(0.12, -0.06, 0.32, 0.12); }
  else if (kind === 8) { sail(g, -0.55, 0.66, 0.36, "#c8901a"); sail(g, 0.5, 0.56, 0.32, "#c8901a"); for (const [x, y] of [[-0.1, -0.2], [0.1, 0.05], [-0.15, 0.18], [0.2, -0.22], [0.02, -0.05]]) { disc(g, x, y, 0.13, "#8a5a10"); disc(g, x, y, 0.1, "#ffd34d"); } }
  else if (kind === 0) sail(g, 0.02, 0.42, 0.32, c);
  else if (kind === 3) { sail(g, 0.05, 0.55, 0.36, "#2f2838", "#8c2f35"); disc(g, 0.32, 0, 0.12, "#f4efe4"); disc(g, 0.35, -0.045, 0.028, "#2f2838"); disc(g, 0.35, 0.045, 0.028, "#2f2838"); }
  else { for (const q of [-1, 1]) for (const k of [-0.5, -0.1, 0.3]) box(g, k, q * w * 0.42 - 0.05, 0.13, 0.1, 0.02, "#20262a"); disc(g, -l * 0.47, 0, 0.07, "#ffe08a"); sail(g, -0.32, 0.6, 0.34, c); sail(g, 0.4, 0.5, 0.32, c); }
  });
  g.restore();
}
