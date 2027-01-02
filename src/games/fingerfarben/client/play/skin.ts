// client/play/skin.ts — Schneidet die Bemalung eines Teils aus dem Bild. Was verdeckt war, geht so weiter, wie daneben gemalt ist.
import { H, W } from "../../shared";
import { bounds, canvas, type Box } from "./cut";

/** Raster für die Suche nach dem nächsten bemalten Punkt */
const Q = 4;
/** paint: ganzes Blatt ohne Linien. layers: Formen von hinten nach vorn, eigene und fremde, die davor liegen. back: Das Teil ist der Hintergrund. */
export function skin(paint: Uint8ClampedArray, layers: { d: string; own: boolean }[], box: Box, back = false): ImageData {
  const w = Math.round(box.w), h = Math.round(box.h), bx = Math.round(box.x), by = Math.round(box.y), g = canvas(w, h, true);
  g.translate(-bx, -by);
  g.lineWidth = 3;
  if (back) g.fillRect(bx, by, w, h);
  for (const { d, own } of layers) { const p = new Path2D(d); g.globalCompositeOperation = own ? "source-over" : "destination-out"; g.fill(p); if (!own) g.stroke(p); }
  // Was jenseits des Blatts läge, ist nie bemalt
  g.globalCompositeOperation = "destination-in";
  g.fillRect(0, 0, W, H);
  const seen = g.getImageData(0, 0, w, h).data, out = new ImageData(w, h), to = new Uint32Array(out.data.buffer), from = new Uint32Array(paint.buffer, paint.byteOffset, W * H);
  // Je Rasterfeld der nächste sichtbare Punkt, in zwei Durchgängen weitergereicht
  const nx = Math.ceil(w / Q) + 1, ny = Math.ceil(h / Q) + 1, sx = new Int16Array(nx * ny).fill(-9999), sy = new Int16Array(nx * ny);
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const x = Math.min(w - 1, i * Q), y = Math.min(h - 1, j * Q); if (seen[(y * w + x) * 4 + 3] === 255) { sx[j * nx + i] = x; sy[j * nx + i] = y; } }
  const take = (i: number, j: number, di: number, dj: number) => {
    const a = i + di, b = j + dj;
    if (a < 0 || b < 0 || a >= nx || b >= ny) return;
    const o = b * nx + a, k = j * nx + i;
    if (sx[o] === -9999) return;
    const d = (sx[o] - i * Q) ** 2 + (sy[o] - j * Q) ** 2;
    if (sx[k] === -9999 || d < (sx[k] - i * Q) ** 2 + (sy[k] - j * Q) ** 2) { sx[k] = sx[o]; sy[k] = sy[o]; }
  };
  for (let j = 0; j < ny; j++) { for (let i = 0; i < nx; i++) { take(i, j, -1, 0); take(i, j, 0, -1); take(i, j, -1, -1); take(i, j, 1, -1); } for (let i = nx - 1; i >= 0; i--) take(i, j, 1, 0); }
  for (let j = ny - 1; j >= 0; j--) { for (let i = nx - 1; i >= 0; i--) { take(i, j, 1, 0); take(i, j, 0, 1); take(i, j, 1, 1); take(i, j, -1, 1); } for (let i = 0; i < nx; i++) take(i, j, -1, 0); }
  const ok = (x: number, y: number) => x >= 0 && y >= 0 && x < w && y < h && seen[(y * w + x) * 4 + 3] === 255;
  const get = (x: number, y: number) => ((y + by) * W + x + bx) * 4;
  // Ganze Form samt Verdecktem
  g.globalCompositeOperation = "source-over";
  for (const { d, own } of layers) if (own) g.fill(new Path2D(d));
  const whole = back ? null : g.getImageData(0, 0, w, h).data;
  // Welche eigene Form wo obenauf liegt: Ein verdeckter Bauch soll nicht auf den Rücken abfärben
  const id = new Uint8Array(w * h);
  if (!back && layers.filter((l) => l.own).length > 1) for (const [n, { d, own }] of layers.entries()) if (own) {
    const q = bounds([d]), x0 = Math.max(0, Math.floor(q.x) - bx), y0 = Math.max(0, Math.floor(q.y) - by), cw = Math.min(w - x0, Math.ceil(q.w) + 1), ch = Math.min(h - y0, Math.ceil(q.h) + 1), c = canvas(cw, ch, true);
    c.translate(-bx - x0, -by - y0); c.fill(new Path2D(d));
    const px = c.getImageData(0, 0, cw, ch).data;
    for (let y = 0; y < ch; y++) for (let x = 0; x < cw; x++) if (px[(y * cw + x) * 4 + 3] > 127) id[(y + y0) * w + x + x0] = n + 1;
  }
  const same = (u: number, v: number, n: number) => ok(u, v) && id[v * w + u] === n;
  const deep = back || w < W ? H : Math.floor(Math.max(...layers.filter((l) => l.own).map((l) => { const q = bounds([l.d]); return q.y + q.h; }))) - by - 2;
  const holes = gaps(w, h, (x, y) => !ok(x, y) && (!whole || y >= deep || whole[(y * w + x) * 4 + 3] > 127));
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    let u = x, v = y;
    if (!ok(x, y)) {
      const k = Math.round(y / Q) * nx + Math.round(x / Q);
      if (sx[k] === -9999) { to[y * w + x] = 0xfff7fdff; continue; }
      // Am Rand gespiegelt: So laufen Striche und Flecken weiter, statt zu verschmieren
      const a = sx[k], b = sy[k];
      u = 2 * a - x; v = 2 * b - y;
      if (!ok(u, v)) { u = (3 * a - x) >> 1; v = (3 * b - y) >> 1; if (!ok(u, v)) { u = a; v = b; } }
    }
    to[y * w + x] = from[(v + by) * W + u + bx];
  }
  // Verdecktes: Zeile für Zeile von links und rechts herein gespiegelt, in der Mitte weich übergeblendet
  let last = -1;
  for (const { y, a, b, A, B } of holes) {
    const left = A, right = w - 1 - B;
    if (w >= W && left <= 24 && right <= 24) {
      // Ganze Zeile verdeckt (Hügel hinter der Straße): von oben herunter gespiegelt
      const up = last - fold(y - last, 90);
      if (last > 90) for (let x = a; x <= b; x++) to[y * w + x] = to[up * w + x];
      continue;
    }
    last = y;
    for (let x = a; x <= b; x++) {
      const l = left > 24 ? A - 1 - fold(x - A, left) : -1, r = right > 24 ? B + 1 + fold(B - x, right) : -1, n = id[y * w + x], L = same(l, y, n), R = same(r, y, n);
      if (!L && !R) {
        if (!id[y * w + x]) continue;
        // Der nächste Punkt derselben Form, egal in welche Richtung
        for (let k = 2; k < 260; k += 3) { const c = same(x - k, y, n) ? get(x - k, y) : same(x + k, y, n) ? get(x + k, y) : same(x, y - k, n) ? get(x, y - k) : same(x, y + k, n) ? get(x, y + k) : -1; if (c >= 0) { to[y * w + x] = from[c >> 2]; break; } }
        continue;
      }
      const q = (x - A) / Math.max(1, B - A), edge = left < right * 0.35 ? 0.2 : right < left * 0.35 ? 0.8 : 0.5, t = L && R ? Math.max(0, Math.min(1, (q - edge) / 0.3 + 0.5)) : L ? 0 : 1, o = (y * w + x) * 4, i = L ? get(l, y) : get(r, y), j = R ? get(r, y) : i;
      for (let c = 0; c < 3; c++) out.data[o + c] = paint[i + c] * (1 - t) + paint[j + c] * t;
    }
  }
  if (back || w >= W) fill(out.data, w, h);
  return out;
}
/** Kleine unbemalte Lücken in Himmel und Boden bekommen die Farbe ringsum, sonst werden daraus gespiegelt lauter weiße Rauten. Große freie Flächen bleiben Papier. */
function fill(px: Uint8ClampedArray, w: number, h: number): void {
  const G = 8, R = 5, nx = Math.ceil(w / G), ny = Math.ceil(h / G), bare = (o: number) => { const a = px[o], b = px[o + 1], c = px[o + 2]; return Math.min(a, b, c) > 226 && Math.max(a, b, c) - Math.min(a, b, c) < 26; };
  let sum = new Float32Array(nx * ny * 4);
  for (let y = 2; y < h; y += 4) for (let x = 2; x < w; x += 4) { const o = (y * w + x) * 4; if (bare(o)) continue; const k = ((y / G | 0) * nx + (x / G | 0)) * 4; sum[k] += px[o]; sum[k + 1] += px[o + 1]; sum[k + 2] += px[o + 2]; sum[k + 3]++; }
  for (const [dx, dy] of [[1, 0], [0, 1]]) {
    const next = new Float32Array(sum.length);
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) for (let k = -R; k <= R; k++) { const a = Math.max(0, Math.min(nx - 1, i + k * dx)), b = Math.max(0, Math.min(ny - 1, j + k * dy)), o = (j * nx + i) * 4, q = (b * nx + a) * 4; for (let c = 0; c < 4; c++) next[o + c] += sum[q + c] / (2 * R + 1); }
    sum = next;
  }
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const o = (y * w + x) * 4;
    if (!bare(o)) continue;
    const k = (Math.min(ny - 1, y / G | 0) * nx + Math.min(nx - 1, x / G | 0)) * 4, n = sum[k + 3], t = Math.max(0, Math.min(1, (n / 4 - 0.5) / 0.22)) * 0.86;
    if (t) for (let c = 0; c < 3; c++) px[o + c] += (sum[k + c] / n * (px[o + c] / 250) - px[o + c]) * t;
  }
}
/** Hin und her innerhalb von n */
const fold = (v: number, n: number): number => { const k = Math.abs(v) % (2 * n); return Math.floor(k < n ? k : 2 * n - 1 - k); };
type Gap = { y: number; a: number; b: number; /** dieselbe Lücke mit beruhigten Rändern, damit Zacken sich nicht spiegeln */ A: number; B: number };
function gaps(w: number, h: number, hole: (x: number, y: number) => boolean): Gap[] {
  const rows: Gap[][] = [], STEP = 4, SPAN = 10;
  for (let y = 0; y < h; y++) { const row: Gap[] = []; for (let x = 0; x < w; x++) if (hole(x, y)) { const a = x; while (x < w && hole(x, y)) x++; row.push({ y, a, b: x - 1, A: a, B: x - 1 }); } rows.push(row); }
  const calm = (pick: (q: Gap) => [number, number], mean: boolean) => rows.map((row) => row.map((g): [number, number] => {
    let A = mean ? 0 : g.a, B = mean ? 0 : g.b, n = 0;
    for (let k = -SPAN; k <= SPAN; k++) for (const q of rows[g.y + k * STEP] ?? []) if (q.a <= g.b && q.b >= g.a) { const [l, r] = pick(q); if (mean) { A += l; B += r; n++; } else { A = Math.min(A, l); B = Math.max(B, r); } }
    return mean ? [A / n, B / n] : [A, B];
  }));
  for (const mean of [false, true]) { const next = calm((q) => [q.A, q.B], mean); rows.forEach((row, y) => row.forEach((g, i) => { [g.A, g.B] = next[y][i].map(Math.round); })); }
  for (const row of rows) for (const g of row) { g.A = Math.min(g.A, g.a); g.B = Math.max(g.B, g.b); }
  return rows.flat();
}
