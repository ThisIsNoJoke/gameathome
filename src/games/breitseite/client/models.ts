// client/models.ts — die acht Endvarianten mit eigenem Umriss. Schiffe zeigen nach rechts, Maße vor scale
import { shade } from "../../../kit/client";
import { body, box, disc, hullPath, sail, stamp, type G } from "./paint";

export type Model = {
  scale: number; /** Platz fürs fertige Bild */ box: [number, number];
  /** Waffenplätze in der Reihenfolge des Einbaus */ mounts: [number, number][];
  /** Bugwellen: Spitze und halbe Breite */ bow: [number, number, number][]; /** Hier sitzt der Wimpel */ flag: number;
  /** Umriss als Pfad */ shape(g: G): void; /** Hier liegen die Eichenplanken, sonst auf dem Umriss */ belt?(g: G): void;
  /** Alles Unbewegte, wird einmal gemalt */ hull(g: G, c: string): void;
  /** Bewegtes unter und über dem Rumpf, phase läuft mit der Fahrt */ under?(g: G, c: string, phase: number): void; over?(g: G, c: string, phase: number, clock: number): void;
  /** Rumpf schwingt in der Breite */ flex?(phase: number): number;
  sails?(g: G, c: string, blow: number, big: number): void;
};

const GOLD = "#e9c266", WOOD = "#c99a62", DARK = "#5d3a20", INK = "#3a2413";
const at = (g: G, x: number, y: number, f: () => void, turn = 0) => { g.save(); g.translate(x, y); g.rotate(turn); f(); g.restore(); };
const trace = (g: G, p: number[]) => { g.beginPath(); for (let i = 0; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); };
const line = (g: G, w: number, c: string, ...p: number[]) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = g.lineJoin = "round"; trace(g, p); g.stroke(); };
const poly = (g: G, c: string, ...p: number[]) => { g.fillStyle = c; trace(g, p); g.closePath(); g.fill(); };
const helm = (g: G, x: number) => { g.strokeStyle = "#f3dfb2"; g.lineWidth = 0.035; g.beginPath(); for (let k = 0; k < 4; k++) { const a = k * 0.785; g.moveTo(x - Math.cos(a) * 0.13, -Math.sin(a) * 0.13); g.lineTo(x + Math.cos(a) * 0.13, Math.sin(a) * 0.13); } g.stroke(); g.beginPath(); g.arc(x, 0, 0.09, 0, 7); g.stroke(); };
const cross = (g: G, x: number, y: number) => { disc(g, x, y, 0.2, "#2b6f45"); disc(g, x, y, 0.17, "#eef8f5"); g.fillStyle = "#2f9e55"; g.fillRect(x - 0.04, y - 0.12, 0.08, 0.24); g.fillRect(x - 0.12, y - 0.04, 0.24, 0.08); };

const katamaran: Model = {
  scale: 1.08, box: [4, 2.9], mounts: [[-0.35, -0.68], [-0.35, 0.68], [-1.2, -0.68], [-1.2, 0.68], [-0.3, 0]], bow: [[1.75, -0.68, 0.24], [1.75, 0.68, 0.24]], flag: -0.98,
  shape(g) { this.belt!(g); g.rect(-1, -0.5, 1.8, 1); },
  belt(g) { g.beginPath(); for (const q of [-1, 1]) { g.moveTo(1.75, q * 0.68); g.quadraticCurveTo(0.8, q * 0.93, -0.2, q * 0.93); g.quadraticCurveTo(-1.4, q * 0.92, -1.7, q * 0.82); g.lineTo(-1.7, q * 0.54); g.quadraticCurveTo(-0.6, q * 0.42, 0.2, q * 0.43); g.quadraticCurveTo(1, q * 0.45, 1.75, q * 0.68); g.closePath(); } },
  hull(g, c) {
    for (const q of [-1, 1]) at(g, 0, q * 0.68, () => body(g, 3.5, 0.5, DARK, c, WOOD, GOLD, false));
    box(g, -0.95, -0.5, 1.75, 1, 0.04, "rgba(30,20,12,.55)"); g.save(); g.beginPath(); g.rect(-0.95, -0.5, 1.75, 1); g.clip();
    for (let k = -8; k < 16; k++) for (const q of [-1, 1]) line(g, 0.025, "#d9c49a", -1 + k * 0.16, -0.5 * q, k * 0.16, 0.5 * q);
    g.restore(); box(g, -0.98, -0.42, 0.6, 0.84, 0.07, "#8d5a30"); box(g, -0.94, -0.37, 0.5, 0.74, 0.05, "#a9713f"); helm(g, -0.72);
    for (const x of [-1.02, -0.1, 0.82]) { line(g, 0.16, INK, x, -0.8, x, 0.8); line(g, 0.08, "#a9713f", x - 0.02, -0.8, x - 0.02, 0.8); }
    for (const q of [-1, 1]) line(g, 0.03, INK, 0.3, 0, 1.45, q * 0.66);
  },
  sails(g, c, blow, big) { sail(g, 0.18, 1.1 * big, 0.2 + blow, c); },
};
const langschiff: Model = {
  scale: 0.92, box: [5, 2.7], mounts: [[1.2, 0], [-0.3, 0], [-0.8, 0], [0.62, 0], [-1.6, 0]], bow: [[1.9, 0, 0.5]], flag: -2,
  shape(g) { hullPath(g, 3.9, 1.05); },
  under(g, _c, phase) {
    const swing = Math.cos(phase) * 0.2, dip = Math.sin(phase) > 0 ? 0.1 : 0;
    for (const q of [-1, 1]) { g.strokeStyle = "#7a4e2a"; g.lineWidth = 0.05; g.lineCap = "round"; g.beginPath(); for (let k = 0; k < 7; k++) { const x = -1.05 + k * 0.33; g.moveTo(x, q * 0.4); g.lineTo(x - 0.2 + swing, q * (1.05 - dip)); } g.stroke(); g.strokeStyle = "#d8a566"; g.lineWidth = 0.1; g.beginPath(); for (let k = 0; k < 7; k++) { const x = -1.27 + k * 0.33 + swing; g.moveTo(x + 0.03, q * (1.03 - dip)); g.lineTo(x - 0.05, q * (1.2 - dip)); } g.stroke(); }
  },
  hull(g, c) {
    body(g, 3.7, 0.92, "#4a2d18", "#6e4526", WOOD, "#d8a566", false);
    for (let k = 0; k < 8; k++) for (const q of [-1, 1]) { const x = -1.2 + k * 0.31, y = q * (0.42 - Math.max(0, x - 0.4) * 0.14); disc(g, x, y, 0.145, "#2a1a0e"); disc(g, x, y, 0.12, k % 2 ? "#f6ecd2" : c); disc(g, x, y, 0.045, GOLD); }
    line(g, 0.2, INK, 1.6, 0, 2.05, 0); line(g, 0.11, GOLD, 1.6, 0, 2.05, 0); poly(g, INK, 1.95, -0.2, 2.35, -0.1, 2.42, 0, 2.35, 0.1, 1.95, 0.2); poly(g, GOLD, 1.99, -0.14, 2.32, -0.06, 2.36, 0, 2.32, 0.06, 1.99, 0.14);
    for (const q of [-1, 1]) { disc(g, 2.1, q * 0.08, 0.035, "#b3261e"); line(g, 0.05, GOLD, 2, q * 0.13, 1.82, q * 0.27); }
    g.strokeStyle = GOLD; g.lineWidth = 0.08; g.beginPath(); g.arc(-1.92, 0, 0.14, -1.5, 2.8); g.stroke(); helm(g, -1.2);
  },
  sails(g, c, blow, big) { sail(g, 0.05, 0.93 * big, 0.08 + blow, c); },
};
const schildkroete: Model = {
  scale: 1, box: [4.5, 2.7], mounts: [[0.62, -0.42], [0.62, 0.42], [-0.62, -0.42], [-0.62, 0.42], [0, 0]], bow: [[2, 0, 1.15]], flag: -1.42,
  shape(g) { g.beginPath(); g.ellipse(0, 0, 1.48, 1.1, 0, 0.27, 6.01); g.lineTo(1.95, -0.3); g.lineTo(2.12, 0); g.lineTo(1.95, 0.3); g.closePath(); },
  under(g, c, phase) { for (const q of [-1, 1]) for (const x of [-0.8, 0.75]) at(g, x, q * 0.95, () => { g.scale(1, 0.55); disc(g, 0, 0, 0.46, "#2b3237"); disc(g, 0, 0, 0.37, c); }, q * ((x > 0 ? -0.5 : 0.5) + Math.sin(phase * 0.5 + (x > 0 ? 0 : 1.5)) * 0.4)); },
  hull(g, c) {
    poly(g, "#2b3237", 1.2, -0.42, 1.95, -0.3, 2.12, 0, 1.95, 0.3, 1.2, 0.42); poly(g, c, 1.25, -0.33, 1.9, -0.23, 2.03, 0, 1.9, 0.23, 1.25, 0.33); for (const q of [-1, 1]) disc(g, 1.78, q * 0.16, 0.07, "#ffe08a");
    g.save(); g.scale(1.42, 1.05); disc(g, 0, 0, 1.04, "#242b30"); disc(g, 0, 0, 0.99, shade(c, -0.1)); disc(g, 0, 0, 0.84, "#343f46");
    const f = g.createRadialGradient(-0.2, -0.25, 0.1, 0, 0, 0.86); f.addColorStop(0, "#b7c3c9"); f.addColorStop(1, "#5c6971"); g.fillStyle = f; g.beginPath(); g.arc(0, 0, 0.8, 0, 7); g.fill(); g.clip();
    // Sechseckige Platten bis an den Rand
    g.scale(1 / 1.42, 1 / 1.05); g.strokeStyle = "rgba(24,32,38,.75)"; g.lineWidth = 0.05;
    for (let i = -3; i <= 3; i++) for (let k = -2; k <= 2; k++) { const x = i * 0.51, y = k * 0.59 + (i % 2 ? 0.295 : 0); g.beginPath(); for (let n = 0; n < 6; n++) g.lineTo(x + Math.cos(n * 1.047) * 0.34, y + Math.sin(n * 1.047) * 0.34); g.closePath(); g.stroke(); }
    g.restore();
    // Stacheln am Panzerrand
    for (let k = 0; k < 14; k++) { const a = (k + 0.5) * 0.4488; at(g, Math.cos(a) * 1.3, Math.sin(a) * 0.96, () => { poly(g, "#242b30", -0.1, -0.09, 0.16, 0, -0.1, 0.09); poly(g, "#e6edf0", -0.07, -0.055, 0.11, 0, -0.07, 0.055); }, a); }
  },
};
const bollwerk: Model = {
  scale: 1.02, box: [4.6, 2.8], mounts: [[0, 0], [0.85, -0.75], [0.85, 0.75], [-0.85, -0.75], [-0.85, 0.75]], bow: [[1.7, 0, 1.1]], flag: -1.62,
  shape(g) { trace(g, [-1.65, -1.18, 1.65, -1.18, 1.65, -0.5, 2.2, 0, 1.65, 0.5, 1.65, 1.18, -1.65, 1.18]); g.closePath(); },
  hull(g, c) {
    // Rammsporn
    poly(g, "#38434a", 1.4, -0.62, 1.7, -0.5, 2.24, 0, 1.7, 0.5, 1.4, 0.62); poly(g, "#dbe4e8", 1.45, -0.5, 1.7, -0.4, 2.14, 0, 1.45, 0); poly(g, "#9babb3", 1.45, 0.5, 1.7, 0.4, 2.14, 0, 1.45, 0);
    for (let k = 0; k < 9; k++) { const y = -1.04 + k * 0.26, a = 1.5 + (k % 3) * 0.09; box(g, -a, y - 0.14, a * 2, 0.28, 0.13, "#3f2814"); box(g, -a + 0.03, y - 0.11, a * 2 - 0.06, 0.2, 0.1, k % 2 ? "#b07c48" : "#9a6a3b"); disc(g, a - 0.1, y - 0.01, 0.08, "#e2bb82"); }
    for (const x of [-1.25, 1.25]) line(g, 0.12, "#e6cd9a", x, -1.12, x, 1.12);
    box(g, -0.78, -0.7, 1.6, 1.44, 0.08, "rgba(0,0,0,.3)"); box(g, -0.82, -0.76, 1.64, 1.5, 0.08, "#77766e"); for (let k = 0; k < 6; k++) for (const q of [-0.76, 0.62]) box(g, -0.8 + k * 0.28, q, 0.17, 0.14, 0.02, "#cfccbd"); box(g, -0.66, -0.6, 1.32, 1.18, 0.05, "#a9a698"); disc(g, 0, 0, 0.46, shade(c, -0.35)); disc(g, 0, 0, 0.4, c);
    for (const x of [-0.85, 0.85]) for (const y of [-0.75, 0.75]) { disc(g, x + 0.05, y + 0.07, 0.4, "rgba(0,0,0,.3)"); disc(g, x, y, 0.39, "#5c4024"); disc(g, x, y, 0.34, shade(c, -0.2)); disc(g, x, y, 0.27, c); }
  },
};
const raddampfer: Model = {
  scale: 1.08, box: [4, 2.6], mounts: [[1.3, 0], [0.82, -0.33], [0.82, 0.33], [-1.4, -0.27], [-1.4, 0.27], [-0.88, 0], [0.3, 0]], bow: [[1.85, 0, 0.8]], flag: -1.8,
  shape(g) { hullPath(g, 3.7, 1.25); g.rect(-0.74, -1.08, 1.24, 2.16); },
  belt(g) { hullPath(g, 3.6, 1.16); },
  hull(g, c) {
    body(g, 3.7, 1.25, DARK, c, WOOD, GOLD, false);
    for (const q of [-1, 1]) at(g, -0.12, q * 0.83, () => { box(g, -0.62, -0.25, 1.24, 0.5, 0.08, "#2b2019"); box(g, -0.4, -q * 0.25 - 0.08, 0.8, 0.16, 0.05, shade(c, -0.2)); });
    box(g, -1.1, -0.4, 1.65, 0.8, 0.09, "#4b3a2a"); box(g, -1.06, -0.36, 1.57, 0.72, 0.07, "#f0e6cf"); for (let k = 0; k < 5; k++) for (const q of [-1, 1]) box(g, -0.95 + k * 0.3, q * 0.29 - 0.04, 0.17, 0.08, 0.02, "#4d7f93");
    box(g, 0.08, -0.24, 0.44, 0.48, 0.05, shade(c, -0.25)); disc(g, -0.3, 0.05, 0.3, "rgba(0,0,0,.3)"); disc(g, -0.35, 0, 0.28, "#22282c"); disc(g, -0.35, 0, 0.22, c); disc(g, -0.35, 0, 0.15, "#0c0f11");
  },
  over(g, _c, phase, clock) {
    for (const q of [-1, 1]) { const y = q * 0.86; g.fillStyle = "#e2574b"; g.beginPath(); for (let k = 0; k < 7; k++) { const x = (((k / 7 - phase * 0.09) % 1) + 1) % 1; g.rect(-0.68 + x * 1.05, y - 0.17, 0.08, 0.34); } g.fill(); line(g, 0.06, GOLD, -0.74, q * 0.93, 0.5, q * 0.93); }
    for (let k = 0; k < 3; k++) { const t = (clock * 0.5 + k / 3) % 1; disc(g, -0.4 - t * 1.1, -t * 0.15, 0.12 + t * 0.24, `rgba(228,228,225,${(0.5 * (1 - t)).toFixed(2)})`); }
  },
};
const junkPath = (g: G, k: number, q: number) => { g.beginPath(); g.moveTo(1.7 * k, -0.34 * q); g.quadraticCurveTo(1.1 * k, -0.8 * q, 0.2 * k, -0.82 * q); g.lineTo(-1.75 * k, -0.92 * q); g.quadraticCurveTo(-1.6 * k, 0, -1.75 * k, 0.92 * q); g.lineTo(0.2 * k, 0.82 * q); g.quadraticCurveTo(1.1 * k, 0.8 * q, 1.7 * k, 0.34 * q); g.quadraticCurveTo(1.8 * k, 0, 1.7 * k, -0.34 * q); g.closePath(); };
const dschunke: Model = {
  scale: 1.08, box: [4, 3], mounts: [[1.2, -0.28], [1.2, 0.28], [0.05, -0.45], [0.05, 0.45], [-1.22, -0.36], [-1.22, 0.36]], bow: [[1.7, 0, 0.95]], flag: -1.68,
  shape(g) { junkPath(g, 1, 1); },
  hull(g, c) {
    const layer = (k: number, q: number, color: string) => { junkPath(g, k, q); g.fillStyle = color; g.fill(); };
    layer(1, 1, "#3a1712"); layer(0.97, 0.94, c); layer(0.93, 0.8, GOLD); layer(0.92, 0.76, "#b8824c"); for (let k = -4; k <= 4; k++) line(g, 0.02, "rgba(74,40,16,.6)", -1.5, k * 0.145, 1.45, k * 0.1);
    box(g, -1.6, -0.68, 0.75, 1.36, 0.05, "#5a1f18"); box(g, -1.55, -0.62, 0.65, 1.24, 0.04, "#a63d2e"); for (let k = 0; k < 5; k++) line(g, 0.035, "#d9705c", -1.5, -0.5 + k * 0.25, -0.95, -0.5 + k * 0.25);
    for (const q of [-1, 1]) { disc(g, -1.68, q * 0.55, 0.09, "#ffe08a"); disc(g, 1.5, q * 0.24, 0.08, "#f6ecd2"); disc(g, 1.52, q * 0.24, 0.04, "#111"); }
  },
  sails(g, c, blow, big) {
    // Fächersegel mit Latten
    const fan = (x: number, s: number) => at(g, x, 0, () => {
      g.scale(s * (0.6 + blow), s); const leaf = () => { g.beginPath(); g.moveTo(0, 1.05); g.lineTo(0.42, 0.82); g.quadraticCurveTo(0.68, 0, 0.36, -0.8); g.lineTo(0, -0.95); g.closePath(); };
      at(g, -0.1, 0.09, () => { leaf(); g.fillStyle = "rgba(10,16,20,.28)"; g.fill(); }); leaf(); g.fillStyle = c; g.fill(); g.save(); g.clip();
      for (let k = 0; k < 6; k++) { g.fillStyle = k % 2 ? "rgba(255,240,205,.5)" : "rgba(0,0,0,.1)"; g.fillRect(-0.1, -0.95 + k * 0.34, 1, 0.17); line(g, 0.035, "#4a2413", 0, -0.95 + k * 0.34, 0.8, -0.95 + k * 0.36); }
      g.restore(); leaf(); g.strokeStyle = "#4a2413"; g.lineWidth = 0.045; g.stroke(); disc(g, 0, 0, 0.12, INK); disc(g, 0, 0, 0.08, "#b98450");
    });
    fan(0.42, big); fan(-0.76, 0.78 * big);
  },
};
const rayPath = (g: G, k: number) => { g.beginPath(); g.moveTo(1.25 * k, -0.2 * k); g.quadraticCurveTo(0.85 * k, -0.75 * k, -0.35 * k, -1.6 * k); g.quadraticCurveTo(-0.25 * k, -0.7 * k, -1.15 * k, 0); g.quadraticCurveTo(-0.25 * k, 0.7 * k, -0.35 * k, 1.6 * k); g.quadraticCurveTo(0.85 * k, 0.75 * k, 1.25 * k, 0.2 * k); g.quadraticCurveTo(1.08 * k, 0, 1.25 * k, -0.2 * k); g.closePath(); };
const rochen: Model = {
  scale: 0.98, box: [3.4, 3.5], mounts: [[0.32, -0.62], [0.32, 0.62], [-0.18, -0.95], [-0.18, 0.95], [0.12, 0]], bow: [[1.2, 0, 0.85]], flag: -1.05,
  shape(g) { rayPath(g, 1); },
  flex: (phase) => 1 + Math.sin(phase * 0.6) * 0.06,
  under(g, _c, phase) { const p = phase * 0.7; g.strokeStyle = "#1b2a35"; g.lineWidth = 0.1; g.lineCap = "round"; g.beginPath(); g.moveTo(-1, 0); g.quadraticCurveTo(-1.6, Math.sin(p) * 0.2, -2.1, Math.sin(p - 1) * 0.3); g.stroke(); },
  hull(g, c) {
    for (const q of [-1, 1]) poly(g, "#1b2a35", 1, q * 0.3, 1.55, q * 0.3, 1.5, q * 0.14, 1.05, q * 0.12);
    rayPath(g, 1); g.fillStyle = "#1b2a35"; g.fill(); rayPath(g, 0.94); const f = g.createLinearGradient(0, -1.5, 0, 1.5); f.addColorStop(0, shade(c, -0.3)); f.addColorStop(0.5, shade(c, 0.15)); f.addColorStop(1, shade(c, -0.3)); g.fillStyle = f; g.fill();
    g.save(); g.clip(); for (const q of [-1, 1]) { for (let k = 0; k < 4; k++) line(g, 0.035, "rgba(20,32,40,.5)", 0.75 - k * 0.35, q * 0.3, -0.1 - k * 0.12, q * (1.5 - k * 0.12)); for (const [x, y, r] of [[-0.15, 1.27, 0.06], [0.62, 0.52, 0.06], [-0.38, 0.62, 0.07]]) disc(g, x, q * y, r, "#f6ecd2"); } g.restore();
    g.save(); g.scale(1, 0.42); disc(g, 0, 0, 0.95, "#1b2a35"); disc(g, 0, 0, 0.9, "#8196a2"); disc(g, -0.05, -0.12, 0.72, "#a9bdc7"); g.restore();
    disc(g, 0.65, 0, 0.2, "#1b2a35"); disc(g, 0.65, 0, 0.16, "#7fd3e6"); disc(g, 0.6, -0.05, 0.06, "#e9fbff"); cross(g, -0.45, 0);
  },
};
const leuchtschiff: Model = {
  scale: 1, box: [3.7, 2.8], mounts: [0, 1, -1, 2, -2].map((k): [number, number] => [Math.cos(k * 1.2566) * 0.72, Math.sin(k * 1.2566) * 0.72]), bow: [[1.45, 0, 1.15]], flag: -1.28,
  shape(g) { g.beginPath(); g.arc(0, 0, 1.3, 0.24, 6.04); g.lineTo(1.75, 0); g.closePath(); },
  hull(g, c) {
    poly(g, INK, 1.15, -0.34, 1.78, 0, 1.15, 0.34); poly(g, GOLD, 1.2, -0.23, 1.66, 0, 1.2, 0.23); disc(g, 0, 0, 1.3, INK);
    for (let k = 0; k < 12; k++) { g.fillStyle = k % 2 ? "#f6ecd2" : c; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 1.23, k * 0.5236, (k + 1) * 0.5236); g.fill(); }
    disc(g, 0, 0, 1, INK); disc(g, 0, 0, 0.96, WOOD); for (let k = 0; k < 16; k++) { const x = Math.cos(k * 0.393), y = Math.sin(k * 0.393); line(g, 0.02, "rgba(74,40,16,.55)", x * 0.4, y * 0.4, x * 0.95, y * 0.95); }
    disc(g, 0.05, 0.08, 0.44, "rgba(0,0,0,.35)"); disc(g, 0, 0, 0.41, "#5c4a3a"); disc(g, 0, 0, 0.37, "#f0e6cf"); disc(g, 0, 0, 0.29, c);
  },
  over(g, _c, _phase, clock) {
    // Das Feuer dreht sich
    g.save(); g.rotate(clock * 1.1); stamp(g, "leuchtfeuer", 4.4, 1.2, (g) => { for (const a of [0, Math.PI]) { const f = g.createLinearGradient(0, 0, Math.cos(a) * 2.1, 0); f.addColorStop(0, "rgba(255,236,150,.7)"); f.addColorStop(1, "rgba(255,236,150,0)"); g.fillStyle = f; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 2.1, a - 0.2, a + 0.2); g.fill(); } }); g.restore();
    disc(g, 0, 0, 0.21, "#fff6c8"); disc(g, 0, 0, 0.12, "#ffd34d");
  },
};
/** Nach der Nummer in HULLS. Wer fehlt, ist ein klassischer Segler */
export const MODELS: Record<number, Model> = { 4: dschunke, 5: katamaran, 6: langschiff, 7: schildkroete, 8: bollwerk, 9: raddampfer, 11: rochen, 12: leuchtschiff };
