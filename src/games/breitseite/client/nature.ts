// client/nature.ts — was einzelne Karten besonders macht: Strudel, Gezeiten, Eis, Nebelbänke, Vulkan. Dazu die Endgegner der See
import type { Isle, SeaMap } from "../maps";
import { body, box, disc, hash, hullPath, sail, stamp, type G } from "./paint";

/** Unbewegt, für Vorschau und kleine Seekarte: dort ist alles nur angedeutet */
export function signs(g: G, m: SeaMap, ice: boolean): void {
  swirls(g, m.swirls, 0); streams(g, m, 0, 1); craters(g, m, 0, 0.3);
  if (ice) m.ice.forEach((q, k) => q.row === undefined && floe(g, q.x, q.y, q.r, 100, k));
  for (const q of m.fog) { disc(g, q.x, q.y, q.r, "rgba(226,236,238,.45)"); disc(g, q.x - q.r * 0.2, q.y - q.r * 0.15, q.r * 0.65, "rgba(240,246,246,.45)"); }
}
/** Unter den Schiffen */
export function swirls(g: G, list: readonly Isle[], clock: number): void {
  for (const q of list) {
    if (q.r < 0.3) continue;
    const eye = Math.min(1, q.r / 7.5);
    g.save(); g.translate(q.x, q.y);
    const f = g.createRadialGradient(0, 0, 0, 0, 0, q.r); f.addColorStop(0, "rgba(3,20,34,.9)"); f.addColorStop(0.2, "rgba(6,38,60,.72)"); f.addColorStop(0.7, "rgba(10,60,88,.34)"); f.addColorStop(1, "rgba(10,60,88,0)");
    g.fillStyle = f; g.beginPath(); g.arc(0, 0, q.r, 0, 7); g.fill();
    g.lineCap = "round"; g.rotate(clock * 0.55);
    for (let arm = 0; arm < 6; arm++) {
      g.rotate(Math.PI / 3); g.strokeStyle = arm % 2 ? "rgba(233,251,247,.5)" : "rgba(150,215,225,.4)";
      for (let k = 0; k < 9; k++) { // Jeder Arm läuft nach innen zu und wird dort schmaler
        const a = k * 0.3, b = a + 0.24, r = (z: number) => q.r * 0.94 * Math.exp(-z * 0.72);
        g.lineWidth = (0.14 + 0.2 * eye) * (1 - k / 11); g.beginPath(); g.moveTo(Math.cos(a) * r(a), Math.sin(a) * r(a)); g.quadraticCurveTo(Math.cos((a + b) / 2) * r(a) * 1.005, Math.sin((a + b) / 2) * r(a) * 1.005, Math.cos(b) * r(b), Math.sin(b) * r(b)); g.stroke();
      }
    }
    g.rotate(clock * 1.4); disc(g, 0, 0, 1.5 * eye, "#04131f"); g.strokeStyle = "rgba(233,251,247,.75)"; g.lineWidth = 0.14; g.beginPath(); g.arc(0, 0, 1.7 * eye, 0, 4.6); g.stroke();
    g.restore();
  }
}
/** Strudelgold: kreisende Münzen um eine Truhe im Auge */
export function prize(g: G, x: number, y: number, clock: number): void {
  g.save(); g.translate(x, y);
  const f = g.createRadialGradient(0, 0, 0, 0, 0, 2.6); f.addColorStop(0, "rgba(255,211,77,.55)"); f.addColorStop(1, "rgba(255,211,77,0)"); g.fillStyle = f; g.beginPath(); g.arc(0, 0, 2.6 + Math.sin(clock * 4) * 0.2, 0, 7); g.fill();
  for (let k = 0; k < 7; k++) { const a = clock * 2.2 + k * 0.9, r = 1.15 + 0.2 * Math.sin(k * 2); disc(g, Math.cos(a) * r, Math.sin(a) * r, 0.2, "#8a5a10"); disc(g, Math.cos(a) * r, Math.sin(a) * r, 0.15, "#ffd34d"); }
  g.rotate(clock * 1.2); box(g, -0.62, -0.44, 1.24, 0.9, 0.12, "#4b2f1b"); box(g, -0.55, -0.37, 1.1, 0.74, 0.1, "#b8814a"); box(g, -0.42, -0.24, 0.84, 0.48, 0.08, "#ffd34d"); disc(g, 0, 0, 0.13, "#fff2b0");
  g.restore();
}
/** Pfeile treiben mit der Strömung. tide 0 = Stillwasser */
export function streams(g: G, m: SeaMap, clock: number, tide: number): void {
  for (const q of m.streams) {
    const x = q.x - q.w / 2, y = q.y - q.h / 2, way = q.dir * tide;
    const f = g.createLinearGradient(0, y, 0, y + q.h); f.addColorStop(0, "rgba(150,230,240,0)"); f.addColorStop(0.3, "rgba(150,230,240,.2)"); f.addColorStop(0.7, "rgba(150,230,240,.2)"); f.addColorStop(1, "rgba(150,230,240,0)");
    g.fillStyle = f; g.fillRect(x + 6, y, q.w - 12, q.h);
    for (let k = 0; k < 8; k++) { g.globalAlpha = (k + 0.5) / 8; for (const u of [x + k * 0.75, x + q.w - (k + 1) * 0.75]) g.fillRect(u, y, 0.75, q.h); } // an den Enden auslaufen lassen
    g.globalAlpha = 1;
    g.lineCap = g.lineJoin = "round"; g.lineWidth = 0.16;
    for (let k = 0; k < q.w / 2.6; k++) {
      const run = (((hash(k, 3) * q.w + clock * 3.8 * way) % q.w) + q.w) % q.w, u = x + run, v = y + (0.12 + 0.76 * hash(k, 8)) * q.h;
      g.strokeStyle = `rgba(233,251,247,${(way ? 0.55 : 0.2) * Math.min(1, run / 4, (q.w - run) / 4)})`;
      g.beginPath();
      if (way) { g.moveTo(u - way * 0.45, v - 0.42); g.lineTo(u, v); g.lineTo(u - way * 0.45, v + 0.42); g.moveTo(u - way * 1.5, v); g.lineTo(u - way * 0.2, v); } else { g.moveTo(u - 0.5, v); g.quadraticCurveTo(u, v - 0.2, u + 0.5, v); }
      g.stroke();
    }
  }
}
/** Eisscholle, je weniger Rumpf, desto mehr Risse */
export function floe(g: G, x: number, y: number, r: number, hp: number, seed: number): void {
  const edge = (k: number) => 0.9 + 0.13 * hash(k, seed + 3), shape = (g: G, s: number) => { g.beginPath(); for (let k = 0; k < 13; k++) { const a = (k / 13) * 6.283; g.lineTo(Math.cos(a) * r * s * edge(k), Math.sin(a) * r * s * edge(k)); } g.closePath(); };
  const cracks = hp > 75 ? 0 : hp > 50 ? 1 : hp > 25 ? 2 : 3;
  g.save(); g.translate(x, y);
  stamp(g, `eis ${seed} ${r} ${cracks}`, r * 2.5, r * 2.5, (g) => {
    g.save(); g.translate(0.16, 0.24); shape(g, 1.05); g.fillStyle = "rgba(4,34,48,.35)"; g.fill(); g.restore();
    shape(g, 1.05); g.fillStyle = "#7fb4cb"; g.fill(); shape(g, 0.97); g.fillStyle = "#d3ebf3"; g.fill(); g.save(); g.translate(-r * 0.05, -r * 0.07); shape(g, 0.8); g.fillStyle = "#eef8fb"; g.fill(); g.restore();
    g.strokeStyle = "rgba(120,175,200,.6)"; g.lineWidth = 0.07; g.lineCap = "round";
    for (let k = 0; k < 4; k++) { const u = (hash(k, seed) - 0.5) * r, v = (hash(seed, k) - 0.5) * r; g.beginPath(); g.moveTo(u, v); g.lineTo(u + r * 0.24, v + r * 0.09); g.stroke(); }
    g.strokeStyle = "#3d7c98";
    for (let k = 0; k < cracks * 3; k++) { let a = k * (6.283 / (cracks * 3)) + seed, u = 0, v = 0; g.lineWidth = 0.1 + cracks * 0.03; g.beginPath(); g.moveTo(0, 0); for (let n = 0; n < 4; n++) { a += (hash(k, n + seed) - 0.5) * 0.9; u += Math.cos(a) * r * 0.22; v += Math.sin(a) * r * 0.22; g.lineTo(u, v); } g.stroke(); }
  });
  g.restore();
}
/** Über den Schiffen, aber durchsichtig genug, um darin zu lenken */
export function fogBanks(g: G, m: SeaMap, clock: number): void {
  for (const q of m.fog) for (let k = 0; k < 7; k++) {
    const a = k * 1.047 + clock * 0.09 + q.x, d = k ? q.r * (0.5 + 0.06 * Math.sin(clock * 0.5 + k * 2)) : 0, r = q.r * (k ? 0.66 : 0.9);
    g.save(); g.translate(q.x + Math.cos(a) * d, q.y + Math.sin(a) * d);
    stamp(g, `nebel ${r.toFixed(1)}`, r * 2, r * 2, (g) => { const f = g.createRadialGradient(0, 0, 0, 0, 0, r); f.addColorStop(0, "rgba(232,240,241,.42)"); f.addColorStop(0.55, "rgba(226,236,238,.3)"); f.addColorStop(1, "rgba(226,236,238,0)"); g.fillStyle = f; g.fillRect(-r, -r, r * 2, r * 2); });
    g.restore();
  }
}
/** Lava im Krater. heat: 0 ruhig, 1 gerade ausgebrochen */
export function craters(g: G, m: SeaMap, clock: number, heat: number): void {
  for (const q of m.craters) {
    const glow = 0.75 + 0.15 * Math.sin(clock * 2.1) + heat * 0.5;
    g.save(); g.translate(q.x, q.y);
    const f = g.createRadialGradient(0, 0, 0, 0, 0, q.r * (1.5 + heat)); f.addColorStop(0, `rgba(255,120,40,${Math.min(0.8, 0.45 * glow)})`); f.addColorStop(1, "rgba(255,90,20,0)"); g.fillStyle = f; g.beginPath(); g.arc(0, 0, q.r * (1.5 + heat), 0, 7); g.fill();
    disc(g, 0, 0, q.r, "#2a211f"); disc(g, 0, 0, q.r * 0.84, "#4a2a20"); disc(g, 0, 0, q.r * 0.7, "#c43d12"); disc(g, Math.sin(clock * 0.7) * 0.15, Math.cos(clock * 0.9) * 0.15, q.r * 0.5 * (0.9 + glow * 0.1), "#ff8126"); disc(g, Math.sin(clock) * 0.2, Math.cos(clock * 1.3) * 0.2, q.r * 0.26 * glow, "#ffd76a");
    g.restore();
  }
}
/** Hier schlägt gleich Glut ein. left: Sekunden bis dahin, life: ganze Vorwarnzeit */
export function emberMark(g: G, x: number, y: number, r: number, left: number, life: number, clock: number): void {
  const k = 1 - left / life;
  g.save(); g.translate(x, y); disc(g, 0, 0, r, `rgba(255,84,40,${0.16 + 0.16 * k})`); g.strokeStyle = "#ff6a3c"; g.lineWidth = 0.14; g.setLineDash([0.7, 0.45]); g.lineDashOffset = clock * 2; g.beginPath(); g.arc(0, 0, r, 0, 7); g.stroke(); g.setLineDash([]);
  g.strokeStyle = "#ffe08a"; g.lineWidth = 0.1; g.beginPath(); g.arc(0, 0, r * (1 - k), 0, 7); g.stroke(); g.restore();
}
/** Ein Brocken fliegt im Bogen vom Krater from zu seinem Ziel, am höchsten Punkt am größten */
export function emberFall(g: G, from: { x: number; y: number }, x: number, y: number, left: number): void {
  const time = 2;
  if (left > time) return;
  const at = (k: number) => ({ x: from.x + (x - from.x) * k, y: from.y + (y - from.y) * k - Math.sin(k * Math.PI) * 9, s: 1 + Math.sin(k * Math.PI) * 0.9 }), k = 1 - left / time, p = at(k);
  const ground = { x: from.x + (x - from.x) * k, y: from.y + (y - from.y) * k };
  g.globalAlpha = 0.28; disc(g, ground.x, ground.y, 0.6, "#1a1210"); g.globalAlpha = 1;
  for (let n = 7; n > 0; n--) { const q = at(Math.max(0, k - n * 0.022)); g.globalAlpha = 0.5 * (1 - n / 8); disc(g, q.x, q.y, 0.55 * q.s * (1 - n / 10), n > 3 ? "#c43d12" : "#ff8126"); }
  g.globalAlpha = 1;
  disc(g, p.x, p.y, 0.66 * p.s, "#3a2119"); disc(g, p.x, p.y, 0.53 * p.s, "#ff7a2a"); disc(g, p.x + 0.06, p.y - 0.08, 0.28 * p.s, "#ffe08a");
}
/** Lava brennt auf dem Wasser und erstarrt langsam. left: Sekunden, bis sie weg ist */
export function lavaPool(g: G, x: number, y: number, r: number, left: number, life: number, clock: number): void {
  const old = 1 - left / life, grow = Math.min(1, (life - left) * 4), fade = Math.min(1, left / 1.2), seed = x * 3.1 + y;
  const blob = (s: number, c: string) => { g.fillStyle = c; g.beginPath(); for (let k = 0; k <= 14; k++) { const a = (k / 14) * 6.283, d = r * s * grow * (0.9 + 0.13 * Math.sin(k * 2.24 + seed) + 0.03 * Math.sin(clock * 3 + k)); g.lineTo(Math.cos(a) * d, Math.sin(a) * d); } g.fill(); };
  g.save(); g.translate(x, y); g.globalAlpha = fade;
  const f = g.createRadialGradient(0, 0, r * 0.4, 0, 0, r * 1.7); f.addColorStop(0, "rgba(255,120,40,.5)"); f.addColorStop(1, "rgba(255,90,20,0)"); g.fillStyle = f; g.beginPath(); g.arc(0, 0, r * 1.7, 0, 7); g.fill();
  blob(1.06, "#2c1c18"); blob(0.94, "#b5330e"); blob(0.78 - old * 0.25, "#ff7a22"); blob(0.48 - old * 0.3, "#ffd25a");
  for (let k = 0; k < 5; k++) { const a = k * 1.257 + seed, d = r * (0.35 + 0.1 * k) * grow; disc(g, Math.cos(a) * d, Math.sin(a) * d, r * (0.1 + old * 0.13), "#4a241a"); } // Krusten, die mit der Zeit wachsen
  g.restore();
}
/** Hier friert gleich Treibeis zu. k: 0 = eben angekündigt, 1 = fest */
export function driftMark(g: G, x: number, y: number, r: number, k: number, seed: number, clock: number): void {
  g.save(); g.globalAlpha = 0.15 + 0.55 * k; floe(g, x, y, r, 100, seed); g.globalAlpha = 0.9;
  g.strokeStyle = "#e9fbff"; g.lineWidth = 0.14; g.setLineDash([0.7, 0.45]); g.lineDashOffset = clock * 2; g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke(); g.restore();
}

// ---------- Endgegner ----------
export function ghostShip(g: G, dir: number, clock: number): void {
  g.save(); g.rotate(dir);
  const f = g.createRadialGradient(0, 0, 0.5, 0, 0, 3.6); f.addColorStop(0, "rgba(130,255,214,.4)"); f.addColorStop(1, "rgba(130,255,214,0)"); g.fillStyle = f; g.globalAlpha = 0.7 + 0.3 * Math.sin(clock * 1.8); g.beginPath(); g.arc(0, 0, 3.6, 0, 7); g.fill();
  g.globalAlpha = 0.93;
  stamp(g, "geisterschiff", 6, 4, (g) => {
    hullPath(g, 4.7, 1.75); g.fillStyle = "rgba(4,34,48,.4)"; g.save(); g.translate(0.15, 0.2); g.fill(); g.restore();
    body(g, 4.7, 1.75, "#1d3838", "#2f5d58", "#5f8f85", "#a9e8d2", false);
    for (const [x, y, r] of [[-1.1, 0.3, 0.26], [0.7, -0.34, 0.2], [0.1, 0.42, 0.15]]) { disc(g, x, y, r, "#0c2224"); disc(g, x + 0.03, y + 0.03, r * 0.55, "#4fe0b4"); }
    for (const [x, h] of [[1.05, 0.82], [0.05, 1.1], [-1.05, 0.9]]) sail(g, x, h, 0.42, "#5aa797", "#b9f2df");
    // Zerrissenes Tuch: Löcher in den Segeln
    for (const [x, y] of [[1.35, 0.35], [0.4, -0.5], [0.38, 0.62], [-0.75, 0.2], [-0.72, -0.55]]) disc(g, x, y, 0.13, "#173534");
  });
  g.globalAlpha = 1; for (const q of [-1, 1]) disc(g, 2.25, q * 0.24, 0.13 + 0.03 * Math.sin(clock * 5), "#b6ffe6");
  g.restore();
}
/** Seeschlange: Der Leib schlängelt sich hinter dem Kopf her. Getaucht sieht man nur ihren Schatten */
export function leviathan(g: G, dir: number, clock: number, dived: boolean): void {
  g.save(); g.rotate(dir);
  const n = 11, at = (k: number) => ({ x: 1.5 - k * 0.62, y: Math.sin(clock * 3 - k * 0.72) * (0.12 + k * 0.085), r: k < 1 ? 1.02 : 0.96 - k * 0.07 });
  if (dived) { g.fillStyle = "rgba(4,24,36,.5)"; for (let k = 0; k < n; k++) { const p = at(k); g.beginPath(); g.arc(p.x, p.y, p.r * 1.1, 0, 7); g.fill(); } g.strokeStyle = "rgba(233,251,247,.55)"; g.lineWidth = 0.12; for (const q of [0, 0.5]) { const k = (clock * 0.7 + q) % 1; g.globalAlpha = 1 - k; g.beginPath(); g.arc(0.8, 0, 0.6 + k * 2.4, 0, 7); g.stroke(); } g.restore(); return; }
  for (let k = n - 1; k >= 0; k--) { const p = at(k); disc(g, p.x + 0.14, p.y + 0.2, p.r, "rgba(4,34,48,.3)"); }
  for (let k = n - 1; k >= 0; k--) {
    const p = at(k); disc(g, p.x, p.y, p.r, "#123f3b"); disc(g, p.x, p.y, p.r * 0.86, k % 2 ? "#1f7a67" : "#278d75"); disc(g, p.x, p.y - p.r * 0.12, p.r * 0.45, k % 2 ? "#4fb58f" : "#5cc79c");
    if (k && k < 9) { g.fillStyle = "#f0a840"; g.beginPath(); g.moveTo(p.x + 0.28, p.y); g.lineTo(p.x - 0.34, p.y - 0.2); g.lineTo(p.x - 0.34, p.y + 0.2); g.fill(); }
  }
  // Kopf mit Kiemenkragen, Hörnern und Augen
  const h = at(0); g.translate(h.x, h.y);
  g.fillStyle = "#f0a840"; for (const q of [-1, 1]) { g.beginPath(); g.moveTo(0.1, q * 0.7); g.quadraticCurveTo(-0.3, q * 1.75, -1.1, q * 1.5); g.quadraticCurveTo(-0.5, q * 1.05, -0.5, q * 0.5); g.fill(); }
  g.fillStyle = "#123f3b"; g.beginPath(); g.ellipse(0.55, 0, 1.15, 0.74, 0, 0, 7); g.fill(); g.fillStyle = "#2f9c80"; g.beginPath(); g.ellipse(0.52, -0.03, 1.02, 0.61, 0, 0, 7); g.fill();
  for (const q of [-1, 1]) { disc(g, 0.62, q * 0.36, 0.2, "#ffe9a0"); disc(g, 0.7, q * 0.36, 0.09, "#1b1026"); disc(g, 1.4, q * 0.14, 0.06, "#123f3b"); }
  g.restore();
}
