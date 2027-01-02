// client/textures.ts — Farbmuster, im Browser gemalt. Fester Zufall: auf jedem Tablet dieselben Sterne. Jedes Motiv ist ein wenig anders, wie von Hand.
import { COLORS, ERASER, RAINBOW } from "../shared";
import { paperTile, rng } from "./brush";

export const PAPER = "#fffdf7";
/** Kantenlänge einer Kachel: Erst nach so vielen Punkten wiederholt sich ein Muster (play/spread.ts rechnet damit) */
export const T = 384;
export const RAINBOW_STEPS = 30;

type Rgb = [number, number, number];
type G = CanvasRenderingContext2D;
const TAU = Math.PI * 2;
const rgb = (hex: string): Rgb => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as Rgb;
function hue(step: number): Rgb {
  const f = (k: number) => { const q = (k + step * 12 / RAINBOW_STEPS) % 12; return Math.round(255 * (0.56 - 0.28 * Math.max(-1, Math.min(q - 3, 9 - q, 1)))); };
  return [f(0), f(8), f(4)];
}

/** Weiches Rauschen zwischen -1 und 1, das am Rand der Kachel nahtlos weitergeht. qx, qy: Größe der Flecken */
function noise(seed: number, qx: number, qy: number): Float32Array {
  const r = rng(seed), m = Math.round(T / qx), n = Math.round(T / qy), a = Float32Array.from({ length: m * n }, () => r() * 2 - 1), out = new Float32Array(T * T), ease = (v: number) => v * v * (3 - 2 * v);
  for (let y = 0; y < T; y++) {
    const v = y / qy, j = v | 0, t = ease(v - j), p = j % n * m, q = (j + 1) % n * m;
    for (let x = 0; x < T; x++) { const u = x / qx, i = u | 0, k = (i + 1) % m, s = ease(u - i), e = i % m; out[y * T + x] = (a[p + e] * (1 - s) + a[p + k] * s) * (1 - t) + (a[q + e] * (1 - s) + a[q + k] * s) * t; }
  }
  return out;
}
/** Was alle Muster gemeinsam haben: Wolken in der Farbe, Spuren der Borsten, Körnung des Papiers */
let field: Record<"cloud" | "hair" | "grain" | "edge", Float32Array> | null = null;
function wash() {
  if (field) return field;
  const a = noise(1, 96, 96), b = noise(2, 32, 32), h1 = noise(3, 64, 4), h2 = noise(4, 32, 2), g1 = noise(5, 2, 2), g2 = noise(6, 6, 6), cloud = a, hair = h1, grain = g1;
  // Die Borsten laufen leicht geschwungen, nicht schnurgerade
  const bow = Float32Array.from({ length: T }, (_, x) => Math.sin(x / T * TAU) * 9 + Math.sin(x / T * TAU * 2 + 1) * 4), long = new Float32Array(T * T);
  for (let y = 0; y < T; y++) for (let x = 0; x < T; x++) { const o = y * T + x, q = (Math.round(y + bow[x]) + T) % T * T + x; long[o] = h1[q] * 0.6 + h2[q] * 0.4; cloud[o] = a[o] * 0.65 + b[o] * 0.35; grain[o] = g1[o] * 0.6 + g2[o] * 0.4; }
  hair.set(long);
  return (field = { cloud, hair, grain, edge: noise(7, 12, 12) });
}

/** Helligkeit als Grau: 128 ist die Farbe selbst, darüber mit Weiß, darunter dunkler gemischt */
const grey = (v: number) => { const q = Math.round(v); return `rgb(${q},${q},${q})`; };
/** Runde, etwas krumme Form durch diese Punkte */
function soft(g: G, p: number[][]): void {
  g.beginPath();
  p.forEach(([x, y], i) => { const [a, b] = p[(i + 1) % p.length]; if (!i) { const [u, v] = p[p.length - 1]; g.moveTo((u + x) / 2, (v + y) / 2); } g.quadraticCurveTo(x, y, (x + a) / 2, (y + b) / 2); });
  g.closePath();
}
/** Die Motive, in Grau. Jedes bekommt eigene Größe, Lage, Drehung und Deckung. */
function motifs(g: G, tex: number, r: () => number): void {
  const off = (v: number) => (r() * 2 - 1) * v, tone = (a = 178, b = 214) => grey(a + r() * (b - a));
  /** Was am Rand übersteht, kommt auf der Gegenseite noch einmal */
  const wrap = (x: number, y: number, reach: number, draw: () => void) => { for (const dx of [-T, 0, T]) for (const dy of [-T, 0, T]) { if (x + dx < -reach || x + dx > T + reach || y + dy < -reach || y + dy > T + reach) continue; g.save(); g.translate(x + dx, y + dy); draw(); g.restore(); } };
  /** Locker versetztes Raster aus n mal n */
  const strew = (n: number, loose: number, draw: () => () => void) => { const q = T / n; for (let i = 0; i < n * n; i++) { const row = i / n | 0, d = draw(); wrap((i % n + (row % 2 ? 0.75 : 0.25)) * q + off(loose), (row + 0.5) * q + off(loose), 40, d); } };
  const specks = (n: number, size: number) => { for (let i = 0; i < n; i++) { const s = size * (0.4 + r() * 0.6), c = tone(150, 190); wrap(r() * T, r() * T, 9, () => { g.fillStyle = c; g.beginPath(); g.arc(0, 0, s, 0, 7); g.fill(); }); } };
  g.lineCap = g.lineJoin = "round";
  switch (tex) {
    case 2: // Glitzer: viel feiner Staub, dazwischen ein paar große Funken
      for (let i = 0; i < 2300; i++) { const s = 2 + r() ** 2 * 5, a = r() * 3, c = tone(r() < 0.3 ? 70 : 165, r() < 0.3 ? 100 : 250), w = s * (0.5 + r() * 0.5); wrap(r() * T, r() * T, 7, () => { g.rotate(a); g.fillStyle = c; g.fillRect(-s / 2, -w / 2, s, w); }); }
      for (let i = 0; i < 34; i++) { const s = 7 + r() * 9, a = off(0.5); wrap(r() * T, r() * T, 17, () => { g.rotate(a); g.fillStyle = grey(255); g.beginPath(); for (let k = 0; k < 8; k++) { const b = k * Math.PI / 4, q = k % 2 ? s * 0.2 : s; g.lineTo(Math.cos(b) * q, Math.sin(b) * q); } g.fill(); }); }
      break;
    case 3: // Tupfen wie mit der Fingerspitze
      strew(8, 4.5, () => { const s = 10.5 + r() * 6.5, c = tone(), p = Array.from({ length: 9 }, (_, i) => { const a = i / 9 * TAU, q = s * (1 + off(0.11)); return [Math.cos(a) * q, Math.sin(a) * q * 0.96]; }); return () => { g.fillStyle = c; soft(g, p); g.fill(); }; });
      specks(26, 3.4);
      break;
    case 4: // Streifen: jeder ein eigener Pinselzug, mal satt, mal schmal
      for (let k = 0; k < 8; k++) {
        const c = tone(), a = r() * TAU, b = r() * TAU, w = 10 + r() * 4.5, m = k * T / 8 + off(3);
        for (const s of [-T, 0, T]) {
          const edge = (t: number, side: number) => { const u = t / T * TAU, d = m + s + Math.sin(u + a) * 3.4 + side * (w + Math.sin(u * 2 + b) * 1.9 + Math.sin(u * 5 + a) * 0.8); return [t + d * 0.5, t - d * 0.5] as const; };
          const z = s ? 0 : T / 2; // ein Blatt weiter liegt derselbe Zug um eine halbe Länge versetzt
          g.fillStyle = c; g.beginPath(); for (let t = -T; t <= T * 2; t += 8) { const [x, y] = edge(t, 1); g.lineTo(x + z, y + z); } for (let t = T * 2; t >= -T; t -= 8) { const [x, y] = edge(t, -1); g.lineTo(x + z, y + z); } g.fill();
        }
      }
      break;
    case 5: // Sterne: kein Zacken wie der andere
      strew(8, 4, () => { const s = 13.5 + r() * 6.5, turn = off(0.5), c = tone(182, 222), p = Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5 + off(0.07), q = (i % 2 ? 0.47 : 1) * s * (1 + off(0.1)); return [Math.cos(a) * q, Math.sin(a) * q]; }); return () => { g.rotate(turn); g.fillStyle = g.strokeStyle = c; g.lineWidth = 3; g.beginPath(); for (const [x, y] of p) g.lineTo(x, y); g.closePath(); g.fill(); g.stroke(); }; });
      specks(34, 2.8);
      break;
    case 6: // Herzen
      strew(8, 4, () => { const s = 0.78 + r() * 0.36, turn = off(0.34), c = tone(), a = off(2.5), b = off(2.5), e = off(2); return () => { g.rotate(turn); g.scale(s, s); g.fillStyle = c; g.beginPath(); g.moveTo(e, 16); g.bezierCurveTo(-26, -2 + a, -15, -21 + b, 0, -7); g.bezierCurveTo(14, -20 + a, 27, -3 + b, e, 16); g.fill(); }; });
      specks(18, 2.8);
      break;
    case 7: { // Karo: mit breitem Pinsel Feld für Feld hingesetzt
      const n = 12, q = T / n;
      for (let i = 0; i < n * n; i++) { const x = i % n, y = i / n | 0; if ((x + y) % 2) { const c = tone(172, 212), h = q / 2, p = [[-h, -h], [0, -h], [h, -h], [h, 0], [h, h], [0, h], [-h, h], [-h, 0]].map(([a, b]) => [a + off(2.6), b + off(2.6)]); wrap((x + 0.5) * q, (y + 0.5) * q, 24, () => { g.fillStyle = g.strokeStyle = c; g.lineWidth = 2; g.beginPath(); for (const [a, b] of p) g.lineTo(a, b); g.closePath(); g.fill(); g.stroke(); }); } }
      break;
    }
    case 8: // Wellen: jede Reihe schwappt für sich
      for (let k = 0; k < 8; k++) {
        const c = tone(), a = off(0.5), b = r() * TAU, d = r() * TAU, h = 9 + r() * 4, w = 4.6 + r() * 1.8, y0 = (k + 0.5) * T / 8 + off(2);
        for (const s of [-T, 0, T]) { const line = (x: number, side: number) => { const u = x / T * TAU; return y0 + s + Math.sin(u * 4 + a) * (h + Math.sin(u + b) * 2.4) + Math.sin(u + d) * 2.5 + side * (w + Math.sin(u * 3 + b) * 1.7); }; g.fillStyle = c; g.beginPath(); for (let x = -8; x <= T + 8; x += 4) g.lineTo(x, line(x, -1)); for (let x = T + 8; x >= -8; x -= 4) g.lineTo(x, line(x, 1)); g.fill(); }
      }
      break;
    case 9: { // Fell: Büschel, die in Wirbeln liegen
      const p = [r() * 7, r() * 7, r() * 7];
      for (let i = 0; i < 2300; i++) {
        const x = r() * T, y = r() * T, u = x / T * TAU, v = y / T * TAU, a = Math.PI / 2 + Math.sin(u + p[0]) * 0.34 + Math.sin(v * 2 + u + p[1]) * 0.3 + Math.sin(u * 2 - v + p[2]) * 0.2 + off(0.22), l = 13 + r() * 15, c = tone([148, 78, 112][i % 3], [205, 108, 140][i % 3]), w = 1.6 + r() * 2, k = off(5);
        wrap(x, y, 30, () => { g.rotate(a); g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(l / 2, k, l, 0); g.stroke(); });
      }
      break;
    }
    case 10: { // Mauer: jeder Stein anders gebrannt
      const h = T / 12, w = T / 6;
      g.fillStyle = grey(202); g.fillRect(0, 0, T, T);
      for (let y = 0; y < 12; y++) { const cut = Array.from({ length: 6 }, () => off(5)); for (let k = 0; k < 6; k++) {
        const x0 = cut[k] + 2.7, x1 = w + cut[(k + 1) % 6] - 2.7, c = r() < 0.16 ? tone(146, 160) : tone(92, 138), p = [[x0, 3], [(x0 + x1) / 2, 3], [x1, 3], [x1, h - 3], [(x0 + x1) / 2, h - 3], [x0, h - 3]].map(([a, b]) => [a + off(1.3), b + off(1.3)]);
        wrap((k + (y % 2 ? 0.5 : 0)) * w, y * h, 76, () => { g.fillStyle = g.strokeStyle = c; g.lineWidth = 3; g.beginPath(); for (const [a, b] of p) g.lineTo(a, b); g.closePath(); g.fill(); g.stroke(); });
      } }
      break;
    }
    case 11: { // Schuppen: von unten nach oben übereinandergelegt
      const n = 8, w = T / n, look = Array.from({ length: n * 16 }, () => ({ c: tone(84, 146), e: tone(178, 212), x: off(2), y: off(2), s: 1 + off(0.05), l: 3.6 + r() * 2 }));
      for (let y = 17; y >= -2; y--) for (let x = -1; x <= n; x++) {
        const q = look[(y + 16) % 16 * n + (x + n) % n];
        g.beginPath(); g.ellipse((x + (y & 1 ? 1 : 0.5)) * w + q.x, y * w / 2 + q.y, w / 2 * q.s, w / 2 * (2 - q.s), 0, 0, Math.PI); g.fillStyle = q.c; g.fill(); g.strokeStyle = q.e; g.lineWidth = q.l; g.stroke();
      }
      break;
    }
  }
}

/** Je Muster einmal gemalt, ohne Farbe: Helligkeit je Bildpunkt, 0 ist durchsichtig. Jede Farbe ist danach nur noch Nachschlagen. */
const plans: (Uint8Array | undefined)[] = [];
function plan(tex: number): Uint8Array {
  if (plans[tex]) return plans[tex];
  const c = document.createElement("canvas"), { cloud, hair, grain, edge } = wash(), out = new Uint8Array(T * T);
  c.width = c.height = T;
  const g = c.getContext("2d", { willReadFrequently: true })!;
  g.fillStyle = grey(128); g.fillRect(0, 0, T, T);
  motifs(g, tex, rng(20 + tex));
  const px = g.getImageData(0, 0, T, T).data, v = new Float32Array(T * T), near = new Float32Array(T * T), row = new Float32Array(T * T), far = tex === 3 ? 1.3 : tex === 6 ? 1.8 : 2.6;
  // Der Rand jedes Motivs läuft ein wenig aus, statt wie gestanzt zu sein
  for (let y = 0; y < T; y++) for (let x = 0; x < T; x++) {
    const o = y * T + x, u = x + edge[o] * far + T, v0 = y + edge[(o + T * 97 + 31) % (T * T)] * far + T, i = u | 0, j = v0 | 0, s = u - i, t = v0 - j, at = (a: number, b: number) => px[(b % T * T + a % T) * 4];
    v[o] = (at(i, j) * (1 - s) + at(i + 1, j) * s) * (1 - t) + (at(i, j + 1) * (1 - s) + at(i + 1, j + 1) * s) * t;
  }
  const R = 4, K = R * 2 + 1;
  for (let y = 0; y < T; y++) { let s = 0; for (let i = -R; i <= R; i++) s += v[y * T + (i + T) % T]; for (let x = 0; x < T; x++) { row[y * T + x] = s / K; s += v[y * T + (x + R + 1) % T] - v[y * T + (x - R + T) % T]; } }
  for (let x = 0; x < T; x++) { let s = 0; for (let i = -R; i <= R; i++) s += row[(i + T) % T * T + x]; for (let y = 0; y < T; y++) { near[y * T + x] = s / K; s += row[(y + R + 1) % T * T + x] - row[(y - R + T) % T * T + x]; } }
  const busy = tex === 9 || tex === 2 ? 0.5 : 1;
  for (let o = 0; o < out.length; o++) {
    // Am Rand sammelt sich Farbe, in der Fläche ziehen Borsten und Wolken
    const q = v[o] + (v[o] - near[o]) * 0.3 * busy + (cloud[o] * 10 + hair[o] * 15 + grain[o] * 6) * busy;
    // Wachs: Papier blitzt durch
    out[o] = tex === 1 && grain[o] * 0.8 + hair[o] * 0.5 + cloud[o] * 0.3 > 0.34 ? 0 : Math.max(1, Math.min(tex === 2 ? 250 : 232, q));
  }
  return (plans[tex] = out);
}
/** Muster stückweise vorbereiten, damit beim Start nichts hakt. true: dieses ist fertig. */
export function prepare(tex: number, work = false): boolean {
  if (plans[tex]) return true;
  if (work) { if (!field) wash(); else plan(tex); }
  return !!plans[tex];
}
/** Was aus jeder Helligkeit in dieser Farbe wird: Helles etwas wärmer, Dunkles satter statt grau */
function ramp(c: Rgb): Uint32Array {
  const out = new Uint32Array(256), warm = [255, 250, 240];
  for (let v = 1; v < 256; v++) { const t = (v - 128) / 127, k = c.map((a, i) => t > 0 ? a + (warm[i] - a) * t * 0.86 : a * (1 + t * 0.82) ** (1 + (255 - a) / 400)); out[v] = 255 << 24 | k[2] << 16 | k[1] << 8 | k[0]; }
  return out;
}
const tint = (color: number, step: number): Rgb => color === RAINBOW ? hue(step) : rgb(COLORS[color]);
/** Ausschnitt eines Musters: x und y in der Kachel, Farbe je Streifen */
function cut(tex: number, w: number, h: number, strips: Rgb[]): HTMLCanvasElement {
  const c = document.createElement("canvas"), p = plan(tex), ramps = strips.map(ramp), one = ramps[0];
  c.width = w; c.height = h;
  const g = c.getContext("2d")!, img = g.createImageData(w, h), to = new Uint32Array(img.data.buffer);
  if (ramps.length === 1) for (let y = 0; y < h; y++) for (let x = 0, o = y * T, q = y * w; x < w; x++) to[q + x] = one[p[o + x]];
  else for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) to[y * w + x] = ramps[Math.min(ramps.length - 1, Math.max(0, (x + Math.sin(y / 17) * 3) * ramps.length / w | 0))][p[y * T + x]];
  g.putImageData(img, 0, 0);
  return c;
}
/** Kleines Muster für den Knopf. Mehrere Farben liegen als Streifen nebeneinander. */
export const sample = (tex: number, colors: [color: number, step: number][]): HTMLCanvasElement => cut(tex, 120, 120, colors.map(([c, s]) => tint(c, s)));

const patterns = new Map<string, CanvasPattern>();
/** So viele Kacheln bleiben liegen: genug für einen ganzen Regenbogen und die Farben daneben, ohne den Speicher zu füllen */
const KEEP = RAINBOW_STEPS + 14;
let bare: CanvasPattern | null = null;
/** Unbemaltes Papier, auch für den Radierer */
export const paperFill = (g: G): CanvasPattern => bare ??= g.createPattern(paperTile(PAPER), "repeat")!;
/** step: Stelle im Regenbogen, sonst egal */
export function fillFor(g: G, tex: number, color: number, step = 0): CanvasPattern {
  if (tex === ERASER) return paperFill(g);
  const key = `${tex}/${color}/${color === RAINBOW ? step : 0}`;
  let p = patterns.get(key);
  if (p) patterns.delete(key); // zuletzt gebraucht kommt ans Ende
  else { p = g.createPattern(cut(tex, T, T, [tint(color, step)]), "repeat")!; if (patterns.size >= KEEP) patterns.delete(patterns.keys().next().value!); }
  patterns.set(key, p);
  return p;
}
