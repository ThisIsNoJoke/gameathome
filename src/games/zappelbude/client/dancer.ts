// client/dancer.ts — Zeichnet eine Tanzfigur aus einer Haltung. Eine Einheit ist etwa ein halber Mensch, 0/0 ist der Boden unter der Figur.
import type { DancerId } from "../dancers";
import type { Point, Pose } from "../moves";

export type Hat = "watte" | "helm" | "tiroler" | "locken" | "muetze" | "hase" | "fledermaus" | "panda";
export type Look = { skin: string; top: string; topDark: string; legs: string; legsDark: string; shoes: string; glove: string; hair: string; accent: string; hat: Hat; flare: number; /** Tierchen: kurze Beine, großer Kopf */ critter?: { belly: string; inner: string; cheek: string } };
export type Theme = { sky: string; ray: string; floor: string; floorEdge: string; stripe: string; bulb: string; dancer: Exclude<DancerId, "auto"> };

export const THEMES: Record<string, Theme> = {
  zuckerwatte: { sky: "#e8638c", ray: "#ef7a9d", floor: "#7c1f45", floorEdge: "#5b1331", stripe: "#d42a4f", bulb: "#fff0a8", dancer: "wattilda" },
  autoscooter: { sky: "#1e6bcb", ray: "#2a7cdf", floor: "#14294f", floorEdge: "#0c1a36", stripe: "#e2342b", bulb: "#fff6c9", dancer: "rudi" },
  karussell: { sky: "#e39a1f", ray: "#ecab39", floor: "#6e3512", floorEdge: "#4c220a", stripe: "#b8261f", bulb: "#fff3bf", dancer: "sepp" },
  geisterbahn: { sky: "#3d2c68", ray: "#4a377c", floor: "#1a1030", floorEdge: "#100920", stripe: "#5f8f2c", bulb: "#c9ff8a", dancer: "flatter" },
  datei: { sky: "#c8472c", ray: "#d5573a", floor: "#4f1610", floorEdge: "#360d09", stripe: "#16706d", bulb: "#ffe9a6", dancer: "locke" },
  youtube: { sky: "#b0304a", ray: "#bf3f58", floor: "#3d0f1c", floorEdge: "#290912", stripe: "#23304f", bulb: "#ffeeb0", dancer: "rosti" },
  extern: { sky: "#138a80", ray: "#1f9c91", floor: "#0b3d3c", floorEdge: "#062928", stripe: "#e8702a", bulb: "#fff0b8", dancer: "juna" },
};
export const LOOKS: Record<Exclude<DancerId, "auto">, Look> = {
  wattilda: { skin: "#ffe9d6", top: "#ffd34d", topDark: "#e0a92c", legs: "#2ba7a0", legsDark: "#1f837e", shoes: "#fff6e4", glove: "#ff3b2f", hair: "#ffc4dc", accent: "#fff6e4", hat: "watte", flare: 1.7 },
  rudi: { skin: "#a9683f", top: "#f03a2e", topDark: "#bd241c", legs: "#f7f0de", legsDark: "#d3c9ae", shoes: "#ffd02e", glove: "#ffe14a", hair: "#ffd02e", accent: "#14294f", hat: "helm", flare: 1 },
  sepp: { skin: "#ffdcc0", top: "#fff6e4", topDark: "#dccfae", legs: "#2f7d46", legsDark: "#225d34", shoes: "#4c220a", glove: "#e4312b", hair: "#2f7d46", accent: "#e4312b", hat: "tiroler", flare: 0.9 },
  flatter: { skin: "#a98be0", top: "#a98be0", topDark: "#8d6ec9", legs: "#a98be0", legsDark: "#8d6ec9", shoes: "#6d4fae", glove: "#c8ff5e", hair: "#8d6ec9", accent: "#ffb84d", hat: "fledermaus", flare: 1, critter: { belly: "#e4d6ff", inner: "#ffb3d1", cheek: "#ff9cc4" } },
  locke: { skin: "#7a4a2e", top: "#22a39b", topDark: "#187a74", legs: "#f4c542", legsDark: "#cf9f22", shoes: "#fff6e4", glove: "#ffe14a", hair: "#2a1410", accent: "#fff6e4", hat: "locken", flare: 1.6 },
  juna: { skin: "#ffd9b8", top: "#e8702a", topDark: "#b9521a", legs: "#23304f", legsDark: "#172038", shoes: "#fff6e4", glove: "#ffdc3d", hair: "#e33b5a", accent: "#fff6e4", hat: "muetze", flare: 1.1 },
  hops: { skin: "#bfdcf2", top: "#bfdcf2", topDark: "#9cc3e0", legs: "#bfdcf2", legsDark: "#9cc3e0", shoes: "#f4b8c4", glove: "#ff4b3e", hair: "#bfdcf2", accent: "#2f9e8f", hat: "hase", flare: 1, critter: { belly: "#f3faff", inner: "#ffb3c1", cheek: "#ffb3c1" } },
  rosti: { skin: "#d9682e", top: "#d9682e", topDark: "#b5501f", legs: "#6b2f1a", legsDark: "#55230f", shoes: "#4a1d0d", glove: "#ffe14a", hair: "#d9682e", accent: "#2f8fd0", hat: "panda", flare: 1, critter: { belly: "#7d3a20", inner: "#fff1e0", cheek: "#fff1e0" } },
};
export const lookFor = (dancer: DancerId, theme: Theme): Look => LOOKS[dancer === "auto" ? theme.dancer : dancer];
const INK = "#2b1620";

const lerp = (a: Point, b: Point, t: number): Point => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/** Ellbogen oder Knie. bend 1 = zur einen, -1 = zur anderen Seite, 0 = zeigt nach vorn */
function joint(a: Point, b: Point, l1: number, l2: number, bend: number): { mid: Point; end: Point } {
  const dx = b[0] - a[0], dy = b[1] - a[1], raw = Math.hypot(dx, dy) || 0.001, d = Math.min(raw, (l1 + l2) * 0.995), ux = dx / raw, uy = dy / raw;
  const along = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - along * along)) * bend;
  return { mid: [a[0] + ux * along + uy * h, a[1] + uy * along - ux * h], end: [a[0] + ux * d, a[1] + uy * d] };
}
/** Wohin zeigt der Ellbogen? Hängender Arm: nach außen, ausgestreckt: nach unten, oben: wieder nach außen */
function elbow(side: number, s: Point, h: Point): number {
  const a = Math.atan2((h[0] - s[0]) * side, h[1] - s[1]) * (180 / Math.PI); // 0 = unten, 90 = außen
  return a > -100 ? 1 - 2 * smooth(20, 65, a) : -1 + 2 * smooth(-165, -110, a);
}

type Part = { path: Path2D; fill: string };
function limb(a: Point, b: Point, ra: number, rb: number): Path2D {
  const p = new Path2D(), n = Math.atan2(b[1] - a[1], b[0] - a[0]);
  p.arc(a[0], a[1], ra, n + Math.PI / 2, n - Math.PI / 2);
  p.arc(b[0], b[1], rb, n - Math.PI / 2, n + Math.PI / 2);
  p.closePath();
  return p;
}
const ball = (x: number, y: number, rx: number, ry = rx, rot = 0) => { const p = new Path2D(); p.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); return p; };

export type DancerOptions = { /** Rand um die ganze Figur */ outline?: string; width?: number; /** Einfarbig für Vorschaubilder */ flat?: { body: string; glove: string }; /** Hüpfen der Haare, -1 bis 1 */ bounce?: number };

export function drawDancer(g: CanvasRenderingContext2D, pose: Pose, look: Look, o: DancerOptions = {}): { hand: Point } {
  const turn = Math.cos(pose.spin * 2 * Math.PI), back = turn < 0, sx = Math.sign(turn || 1) * Math.max(0.28, Math.abs(turn));
  const pet = look.critter, L = pet ? 0.56 : 1, B = pet ? 0.78 : 1, A = pet ? 0.82 : 1; // Beine, Rumpf, Arme
  if (pet) { g.save(); g.scale(1.2, 1.2); }
  const hip: Point = [pose.x, (-0.96 + pose.y) * L], cos = Math.cos(pose.lean), sin = Math.sin(pose.lean);
  // Punkte des Oberkörpers drehen sich um die Hüfte
  const up = (x: number, y0: number): Point => { const y = y0 * B; return [hip[0] + x * cos - y * sin, hip[1] + x * sin + y * cos]; };
  const chest = up(0, -0.47), body: Part[] = [], front: Part[] = [];
  let hand: Point = [0, 0], phone: { mid: Point; end: Point } | null = null;

  for (const side of [-1, 1]) {
    // Bein mit Schlaghose
    const foot = side > 0 ? pose.rf : pose.lf, h: Point = [hip[0] + side * 0.085, hip[1] + 0.02], leg = joint(h, [foot[0], foot[1] * L - 0.06], 0.47 * L, 0.46 * L, side * 0.6);
    const lift = smooth(0.1, 0.5, -foot[1]), toe: Point = [leg.end[0] + side * 0.1, leg.end[1] + 0.03 - lift * 0.08];
    body.push({ path: limb([leg.end[0] - side * 0.01, leg.end[1] + 0.02], toe, 0.05, 0.042), fill: look.shoes });
    body.push({ path: limb(leg.mid, lerp(leg.mid, leg.end, 0.94), 0.07, 0.055 * look.flare), fill: side > 0 ? look.legs : look.legsDark });
    body.push({ path: limb(h, leg.mid, 0.105, 0.072), fill: side > 0 ? look.legs : look.legsDark });
    // Arm
    const s = up(side * 0.17, -0.44), raw = side > 0 ? pose.rh : pose.lh, target: Point = [raw[0] * A + (pet ? side * 0.05 * smooth(0.1, -0.4, raw[1]) : 0), raw[1] * A], arm = joint(s, [chest[0] + target[0], chest[1] + target[1]], 0.31 * A, 0.31 * A, side * elbow(side, s, [chest[0] + target[0], chest[1] + target[1]]));
    const list = back ? body : front, sleeve = side > 0 ? look.top : look.topDark;
    list.push({ path: limb(arm.mid, arm.end, 0.052, 0.04), fill: look.skin });
    list.push({ path: limb(s, arm.mid, 0.075, 0.06), fill: sleeve });
    if (side > 0) { hand = [arm.end[0] * sx * (pet ? 1.2 : 1), arm.end[1] * (pet ? 1.2 : 1)]; list.push({ path: ball(arm.end[0], arm.end[1], 0.085), fill: look.glove }); if (!o.flat) phone = arm; }
    else list.push({ path: ball(arm.end[0], arm.end[1], 0.055), fill: look.skin });
  }
  // Rumpf
  const t = new Path2D(), pts = [up(-0.2, -0.47), up(0.2, -0.47), up(0.115, -0.14), up(0.15, 0.03), up(-0.15, 0.03), up(-0.115, -0.14)];
  t.moveTo(...(lerp(pts[0], pts[1], 0.5) as [number, number]));
  t.lineTo(...(lerp(pts[0], pts[1], 0.86) as [number, number]));
  t.quadraticCurveTo(pts[1][0], pts[1][1], ...(lerp(pts[1], pts[2], 0.25) as [number, number]));
  t.quadraticCurveTo(pts[2][0], pts[2][1], pts[3][0], pts[3][1]); t.lineTo(pts[4][0], pts[4][1]);
  t.quadraticCurveTo(pts[5][0], pts[5][1], ...(lerp(pts[0], pts[5], 0.25) as [number, number]));
  t.quadraticCurveTo(pts[0][0], pts[0][1], ...(lerp(pts[0], pts[1], 0.14) as [number, number]));
  t.closePath();
  body.push({ path: limb(up(0, -0.42), up(0, -0.56), 0.06, 0.05), fill: look.skin }, { path: t, fill: look.top });

  // Kopf mit eigener Neigung; alles darauf in Kopfkoordinaten
  const neck = up(0, -0.53), tilt = pose.lean * 0.6 + pose.head, H = pet ? 1.62 : 1, hx = (x0: number, y0: number): Point => { const x = x0 * H * (pet ? 1.12 : 1), y = y0 * H * (pet ? 0.95 : 1) + (pet ? 0.06 : 0); return [neck[0] + x * Math.cos(tilt) - y * Math.sin(tilt), neck[1] + x * Math.sin(tilt) + y * Math.cos(tilt)]; };
  const at = (x: number, y: number, rx: number, ry = rx): Path2D => { const c = hx(x, y); return ball(c[0], c[1], rx * H * (pet ? 1.12 : 1), ry * H * (pet ? 0.95 : 1), tilt); };
  const poly = (...q: Point[]): Path2D => { const p = new Path2D(); q.forEach((v, i) => { const c = hx(...v); if (i) p.lineTo(...c); else p.moveTo(...c); }); p.closePath(); return p; };
  const b = (o.bounce ?? 0) * 0.02, behind: Part[] = [], head: Part[] = [{ path: at(0, -0.16, 0.125, 0.15), fill: look.skin }];
  if (look.hat === "watte") { for (const [x, y, r] of [[-0.13, -0.24, 0.12], [0.13, -0.24, 0.12], [-0.09, -0.38, 0.13], [0.1, -0.38, 0.13], [0, -0.48, 0.12]] as const) behind.push({ path: at(x, y + b * (1 - y), r), fill: look.hair }); head.push({ path: at(-0.03, -0.31 + b, 0.13, 0.065), fill: look.hair }); }
  else if (look.hat === "locken") { for (let i = 0; i < 9; i++) { const a = Math.PI * (0.95 + (i / 8) * 1.1); behind.push({ path: at(Math.cos(a) * 0.17, -0.2 + Math.sin(a) * 0.17 + b, 0.085), fill: look.hair }); } head.push({ path: at(0, -0.3 + b, 0.12, 0.05), fill: look.hair }); }
  else if (look.hat === "helm") { head.push({ path: at(0, -0.21, 0.155, 0.145), fill: look.hair }, { path: poly([-0.125, -0.2], [0.125, -0.2], [0.115, -0.09], [-0.115, -0.09]), fill: look.skin }, { path: poly([-0.03, -0.355], [0.03, -0.355], [0.035, -0.2], [-0.035, -0.2]), fill: look.accent }); }
  else if (look.hat === "tiroler") { head.push({ path: poly([-0.12, -0.27], [-0.09, -0.42 + b], [0.0, -0.39 + b], [0.09, -0.42 + b], [0.12, -0.27]), fill: look.hair }, { path: at(0, -0.265, 0.19, 0.035), fill: look.hair }, { path: poly([-0.118, -0.275], [0.118, -0.275], [0.113, -0.31], [-0.113, -0.31]), fill: look.accent }, { path: poly([0.09, -0.3], [0.17, -0.5 + b * 2], [0.13, -0.29]), fill: look.top }); }
  else if (look.hat === "hase") { for (const d of [-1, 1]) { behind.push({ path: poly([d * 0.02, -0.26], [d * 0.03, -0.5], [d * 0.075, -0.58 + b], [d * 0.125, -0.5 + b], [d * 0.11, -0.24]), fill: look.hair }, { path: poly([d * 0.045, -0.28], [d * 0.055, -0.48], [d * 0.078, -0.53 + b], [d * 0.1, -0.48 + b], [d * 0.09, -0.28]), fill: pet!.inner }); } }
  else if (look.hat === "fledermaus") {
    for (const d of [-1, 1]) {
      behind.push({ path: poly([d * 0.03, -0.27], [d * 0.13, -0.48 + b], [d * 0.135, -0.17]), fill: look.hair }, { path: poly([d * 0.06, -0.27], [d * 0.118, -0.41 + b], [d * 0.12, -0.21]), fill: pet!.inner });
      // Flügel hängen am Rücken und flattern mit
      const w = (o.bounce ?? 0) * 0.05, wing = new Path2D(), q = [up(d * 0.08, -0.42), up(d * 0.42, -0.62 - w), up(d * 0.46, -0.3 - w), up(d * 0.33, -0.34 - w * 0.6), up(d * 0.27, -0.16 - w * 0.4), up(d * 0.17, -0.24), up(d * 0.08, -0.1)];
      q.forEach((v, i) => (i ? wing.lineTo(...(v as [number, number])) : wing.moveTo(...(v as [number, number])))); wing.closePath();
      behind.unshift({ path: wing, fill: look.shoes });
    }
  }
  else if (look.hat === "panda") {
    for (const d of [-1, 1]) behind.push({ path: at(d * 0.1, -0.28 + b, 0.055, 0.06), fill: look.hair }, { path: at(d * 0.1, -0.275 + b, 0.03, 0.036), fill: pet!.inner });
    // Ringelschwanz schwingt gegen die Hüfte
    const sway = -pose.x * 0.6 + (o.bounce ?? 0) * 0.02;
    for (let i = 6; i >= 0; i--) { const u = i / 6; behind.unshift({ path: ball(hip[0] - 0.1 - u * 0.36, hip[1] + 0.02 - Math.sin(u * 2) * 0.3 + sway * u, 0.075 + Math.sin(u * 3) * 0.025), fill: i % 2 ? look.legs : "#f0a56a" }); }
  }
  else { head.push({ path: at(0, -0.255, 0.137, 0.085), fill: look.hair }, { path: poly([-0.137, -0.255], [0.137, -0.255], [0.13, -0.215], [-0.13, -0.215]), fill: look.accent }, { path: at(0, -0.36 + b, 0.05), fill: look.accent }); }

  const parts = back ? [...body, ...head, ...behind] : [...behind, ...body, ...head, ...front];
  g.save();
  g.scale(sx, 1);
  g.lineJoin = "round";
  if (o.outline) { g.strokeStyle = o.outline; g.lineWidth = o.width ?? 0.07; for (const p of parts) g.stroke(p.path); }
  for (const p of parts) { g.fillStyle = o.flat ? (p.fill === look.glove ? o.flat.glove : o.flat.body) : p.fill; g.fill(p.path); }
  if (!back && !o.flat) {
    if (pet) critterFace(g, look, at, hx, up); else {
    // Gesicht: nur Brille und Grinsen, dazu je nach Figur ein Schnurrbart
    g.fillStyle = INK;
    g.fill(at(-0.052, -0.175, 0.042, 0.03)); g.fill(at(0.052, -0.175, 0.042, 0.03)); g.fill(poly([-0.05, -0.19], [0.05, -0.19], [0.05, -0.175], [-0.05, -0.175]));
    if (look.hat === "tiroler") { g.fill(at(-0.035, -0.105, 0.042, 0.018)); g.fill(at(0.035, -0.105, 0.042, 0.018)); }
    const m1 = hx(-0.04, -0.075), m2 = hx(0, -0.045), m3 = hx(0.04, -0.075);
    g.strokeStyle = INK; g.lineWidth = 0.014; g.lineCap = "round"; g.beginPath(); g.moveTo(...m1); g.quadraticCurveTo(m2[0], m2[1], ...m3); g.stroke();
    // Knopfleiste und Gürtel
    g.lineWidth = 0.034; g.strokeStyle = look.accent; g.lineCap = "butt"; g.beginPath(); g.moveTo(...up(-0.145, 0.0)); g.lineTo(...up(0.145, 0.0)); g.stroke();
    }
    // Arme liegen vor Gürtel und Bauch
    for (const p of front) { g.fillStyle = p.fill; g.fill(p.path); }
  }
  if (!back && phone) {
    // Das Handy schaut oben aus dem Handschuh, in Verlängerung des Unterarms
    const { mid, end } = phone as { mid: Point; end: Point };
    g.translate(end[0], end[1]); g.rotate(Math.atan2(end[1] - mid[1], end[0] - mid[0]) + Math.PI / 2);
    g.fillStyle = INK; g.beginPath(); g.roundRect(-0.042, -0.15, 0.084, 0.15, 0.018); g.fill();
    g.fillStyle = "#fff8e8"; g.fillRect(-0.03, -0.135, 0.06, 0.07);
    g.fillStyle = look.glove; g.beginPath(); g.ellipse(0, 0.0, 0.08, 0.055, 0, 0, 7); g.fill();
  }
  g.restore();
  if (pet) g.restore();
  return { hand };
}

/** Große Augen mit Glanzpunkt, Schnäuzchen, Bäckchen, heller Bauch und ein Halstuch */
function critterFace(g: CanvasRenderingContext2D, look: Look, at: (x: number, y: number, rx: number, ry?: number) => Path2D, hx: (x: number, y: number) => Point, up: (x: number, y: number) => Point): void {
  const pet = look.critter!, panda = look.hat === "panda", line = (w: number, ...p: Point[]) => { g.lineWidth = w; g.beginPath(); g.moveTo(...(p[0] as [number, number])); if (p.length === 3) g.quadraticCurveTo(p[1][0], p[1][1], p[2][0], p[2][1]); else g.lineTo(...(p[1] as [number, number])); g.stroke(); };
  const belly = up(0, -0.2);
  g.fillStyle = pet.belly; g.fill(ball(belly[0], belly[1], 0.095, 0.14));
  if (panda) { g.fillStyle = pet.inner; for (const d of [-1, 1]) { g.fill(at(d * 0.055, -0.235, 0.03, 0.017)); g.fill(at(d * 0.078, -0.105, 0.04, 0.042)); } }
  g.fillStyle = panda ? pet.inner : pet.belly; g.fill(at(0, -0.095, 0.05, 0.036));
  if (!panda) { g.fillStyle = pet.cheek; for (const d of [-1, 1]) g.fill(at(d * 0.088, -0.105, 0.022, 0.016)); }
  for (const d of [-1, 1]) { g.fillStyle = INK; g.fill(at(d * 0.055, -0.165, 0.024, 0.032)); g.fillStyle = "#fff"; g.fill(at(d * 0.055 + 0.007, -0.177, 0.009, 0.011)); }
  g.fillStyle = look.hat === "hase" ? "#e5677f" : INK; g.fill(at(0, -0.118, 0.014, 0.01));
  g.strokeStyle = INK; g.lineCap = "round";
  for (const d of [-1, 1]) line(0.013, hx(0, -0.1), hx(d * 0.013, -0.078), hx(d * 0.03, -0.092));
  if (look.hat === "fledermaus") { g.fillStyle = "#fff"; for (const d of [-1, 1]) { const a = hx(d * 0.012, -0.087), b = hx(d * 0.026, -0.088), c = hx(d * 0.019, -0.068); g.beginPath(); g.moveTo(...(a as [number, number])); g.lineTo(...(b as [number, number])); g.lineTo(...(c as [number, number])); g.fill(); } }
  // Halstuch
  g.fillStyle = look.accent; const n = up(0, -0.47), k = up(0, -0.3), l = up(-0.15, -0.46), r = up(0.15, -0.46);
  g.beginPath(); g.moveTo(...(l as [number, number])); g.quadraticCurveTo(n[0], n[1] - 0.01, r[0], r[1]); g.lineTo(...(k as [number, number])); g.closePath(); g.fill();
}

/** Kopfbild für die Auswahl, einmal gezeichnet */
const faces = new Map<string, string>();
export function face(id: Exclude<DancerId, "auto">): string {
  let url = faces.get(id);
  if (!url) {
    const c = document.createElement("canvas"), g = c.getContext("2d")!, look = LOOKS[id];
    c.width = c.height = 144;
    const z = look.critter ? 100 : 172;
    g.translate(72, look.critter ? 205 : 366); g.scale(z, z);
    drawDancer(g, { x: 0, y: 0, lean: 0, head: 0, spin: 0, rh: [0.3, 0.5], lh: [-0.3, 0.5], rf: [0.17, 0], lf: [-0.17, 0] }, look, { outline: "#fff8e8", width: 0.06 });
    faces.set(id, (url = c.toDataURL()));
  }
  return url;
}
