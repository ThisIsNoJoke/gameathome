// client/paint.ts — Pinsel für alles Gezeichnete: Grundformen, fertige Bilder, Rumpf und Segel
import { layer, shade } from "../../../kit/client";

export type G = CanvasRenderingContext2D;
export const disc = (g: G, x: number, y: number, r: number, c: string) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, Math.max(0, r), 0, 7); g.fill(); };
export const box = (g: G, x: number, y: number, w: number, h: number, r: number, c: string) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
export const hash = (x: number, y: number) => { const r = Math.sin(x * 127.1 + y * 311.7) * 43758.5; return r - Math.floor(r); };

// ---------- Fertige Bilder ----------
// Ein Schiff besteht aus Dutzenden Formen, spät in der Partie sind über hundert unterwegs. Was sich nicht ändert, wird einmal gemalt.
const stamps = new Map<string, CanvasImageSource & { width: number; height: number }>();
export let fine = 32;
/** Bildpunkte je Einheit, in groben Stufen, damit Zoomen nicht ständig neu malt */
export function detail(px: number): void { fine = Math.min(108, Math.ceil(14 * 1.5 ** Math.max(0, Math.ceil(Math.log(px / 14) / Math.log(1.5))))); }
/** Als ImageBitmap zeichnet der Browser schneller. Das Canvas gibt seinen Speicher sofort frei: Das iPhone hat dafür eine feste Obergrenze, danach bliebe das Bild stehen. Ältere iPhones können das nicht, dort bleibt es ein Canvas */
function frozen(c: HTMLCanvasElement) {
  try { const o = new OffscreenCanvas(c.width, c.height); o.getContext("2d")!.drawImage(c, 0, 0); const b = o.transferToImageBitmap(); c.width = c.height = 0; return b; } catch { return c; }
}
/** Bild von w mal h Einheiten, Mitte im Ursprung */
export function stamp(g: G, key: string, w: number, h: number, paint: (g: G) => void): void {
  const name = `${key} ${fine}`;
  let c = stamps.get(name);
  if (!c) { if (stamps.size > 300) { for (const s of stamps.values()) (s as Partial<ImageBitmap>).close?.(); stamps.clear(); } stamps.set(name, (c = frozen(layer(Math.ceil(w * fine), Math.ceil(h * fine), (q) => { q.scale(fine, fine); q.translate(w / 2, h / 2); paint(q); })))); }
  g.drawImage(c, -w / 2, -h / 2, c.width / fine, c.height / fine);
}

/** Rumpfumriss von oben: spitzer Bug, volle Mitte, gerades Heck */
export function hullPath(g: G, len: number, wid: number): void {
  const l = len / 2, w = wid / 2;
  g.beginPath(); g.moveTo(l, 0); g.bezierCurveTo(l * 0.82, -w * 0.42, l * 0.5, -w * 0.98, l * 0.02, -w); g.bezierCurveTo(-l * 0.4, -w * 1.02, -l * 0.75, -w * 0.9, -l * 0.94, -w * 0.66); g.quadraticCurveTo(-l * 1.02, 0, -l * 0.94, w * 0.66);
  g.bezierCurveTo(-l * 0.75, w * 0.9, -l * 0.4, w * 1.02, l * 0.02, w); g.bezierCurveTo(l * 0.5, w * 0.98, l * 0.82, w * 0.42, l, 0); g.closePath();
}
/** Rumpf mit Bordwand, Reling und Deck. Licht kommt von links oben auf dem Bild, der Rumpf dreht sich aber, darum nur sanft */
export function body(g: G, l: number, w: number, side: string, band: string, deck: string, trim: string, steel: boolean): void {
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
export function sail(g: G, x: number, half: number, blow: number, c: string, stripe = "#f6ecd2"): void {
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
