// client/play/spread.ts — Himmel und Boden zu Ende malen: Wo etwas davorstand oder Papier durchblitzt, wird mit Stücken aus der eigenen Bemalung weitergemalt
/** Rasterfeld, Flicken in Feldern, Überlappung in Feldern */
const G = 8, SIZES = [[8, 2], [4, 1]];
/** Muster wiederholen sich alle 384 Punkte (textures.ts). Flicken in diesem Abstand passen nahtlos, kleinere Schritte nur zur Not. */
const STEPS = [48, 12, 6, 2];
/** Ab hier gilt die Fläche als ausgemalt, sonst bleibt Freies absichtlich Papier */
const PAINTED = 0.35;
const bare = (r: number, g: number, b: number): boolean => { const lo = Math.min(r, g, b); return lo > 226 && Math.max(r, g, b) - lo < 26; };

/** px: Ausschnitt mit Farbe. ok: davon sichtbar und echt (Deckkraft 255 im vierten Byte). Verändert px. */
export function spread(px: Uint8ClampedArray, seen: Uint8ClampedArray, w: number, h: number): void {
  const nx = Math.ceil(w / G), ny = Math.ceil(h / G), N = nx * ny, sum = new Float32Array(N * 3), part = new Float32Array(N), ok = new Uint8Array(N).fill(1), few = new Uint8Array(N);
  const eye = new Uint32Array(seen.buffer, seen.byteOffset, w * h), FULL = 0xff000000;
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) look: for (let y = j * G, e = Math.min(h, y + G), q = Math.min(w, i * G + G); y < e; y++) for (let k = y * w + i * G, z = y * w + q; k < z; k++) if (eye[k] < FULL) { ok[j * nx + i] = 0; break look; }
  let all = 0, full = 0;
  for (let y = 1; y < h; y += 2) for (let x = 1; x < w; x += 2) {
    const k = (y / G | 0) * nx + (x / G | 0), o = (y * w + x) * 4;
    if (!ok[k]) continue;
    sum[k * 3] += px[o]; sum[k * 3 + 1] += px[o + 1]; sum[k * 3 + 2] += px[o + 2]; few[k]++; all++;
    if (!bare(px[o], px[o + 1], px[o + 2])) { part[k]++; full++; }
  }
  if (!all) return;
  for (let k = 0; k < N; k++) if (few[k]) { part[k] /= few[k]; for (let c = 0; c < 3; c++) sum[k * 3 + c] /= few[k]; }
  // Gut ist, was sichtbar und ringsum bemalt ist. Ist fast alles frei, gilt das Papier mit.
  const share = full / all, good = new Uint8Array(N), bad = new Int32Array((nx + 1) * (ny + 1));
  const clean = (x0: number, y0: number, x1: number, y1: number) => x0 >= 0 && y0 >= 0 && x1 <= nx && y1 <= ny && bad[y1 * (nx + 1) + x1] - bad[y0 * (nx + 1) + x1] - bad[y1 * (nx + 1) + x0] + bad[y0 * (nx + 1) + x0] === 0;
  /** Passt irgendwo ein ganzer Flicken hinein? */
  const roomy = (n: number) => { for (let j = 0; j + n <= ny; j++) for (let i = 0; i + n <= nx; i++) if (clean(i, j, i + n, j + n)) return true; return false; };
  // Fast leeres Blatt: Weitergemalt wird dann nur mit Papier, sonst lägen abgeschnittene Strichstücke herum
  const plain = (k: number) => part[k] < 0.01;
  /** Winzige Reste eines Strichs, der sonst ganz verdeckt ist: lieber auch Papier */
  const crumbs = () => {
    const met = new Uint8Array(N);
    for (let k = 0; k < N; k++) {
      if (met[k] || !ok[k] || plain(k)) continue;
      const group = [k];
      let cut = false;
      met[k] = 1;
      for (let q = 0; q < group.length; q++) { const i = group[q] % nx, j = group[q] / nx | 0; for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) { const u = i + a, v = j + b, o = v * nx + u; if (u < 0 || v < 0 || u >= nx || v >= ny) continue; if (!ok[o]) cut = true; else if (!met[o] && !plain(o)) { met[o] = 1; group.push(o); } } }
      if (cut && group.length < 30) for (const o of group) good[o] = 0;
    }
  };
  const judge = (need: number) => {
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const k = j * nx + i;
    good[k] = 0;
    if (!ok[k]) continue;
    let s = 0, n = 0;
    for (let b = Math.max(0, j - 2); b <= Math.min(ny - 1, j + 2); b++) for (let a = Math.max(0, i - 2); a <= Math.min(nx - 1, i + 2); a++) if (ok[b * nx + a]) { s += part[b * nx + a]; n++; }
    good[k] = s / n >= need && part[k] >= need * (i && j && i < nx - 1 && j < ny - 1 ? 0.6 : 1.3) ? 1 : 0;
    }
    if (need < 0) crumbs();
    // Schlechte Felder je Rechteck, schnell gezählt
    for (let j = 0; j < ny; j++) for (let i = 0, r = 0; i < nx; i++) { r += good[j * nx + i] && (need >= 0 || plain(j * nx + i)) ? 0 : 1; bad[(j + 1) * (nx + 1) + i + 1] = bad[j * (nx + 1) + i + 1] + r; }
  };
  // Locker gemalt: dann gehören die hellen Lücken zum Strich
  let need = share < PAINTED ? -1 : Math.min(0.62, share * 0.85);
  for (judge(need); need > 0.2 && !roomy(Math.min(12, ny)); judge(need *= 0.75));
  // Fest: auch alle Nachbarn sind gut. Dort bleibt das Gemalte, wie es ist.
  const firm = new Uint8Array(N), at = (i: number, j: number) => i < 0 || j < 0 || i >= nx || j >= ny || good[j * nx + i];
  let any = 0;
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { let f = 1; for (let b = -1; b <= 1 && f; b++) for (let a = -1; a <= 1; a++) if (!at(i + a, j + b)) { f = 0; break; } any += firm[j * nx + i] = f; }
  if (any === N) return;
  // Von den guten Rändern nach innen
  const far = new Int32Array(N).fill(1e6), line: number[] = [];
  for (let k = 0; k < N; k++) if (good[k]) { far[k] = 0; line.push(k); }
  if (!line.length) return;
  for (let q = 0; q < line.length; q++) { const k = line[q], i = k % nx, j = k / nx | 0; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const u = i + a, v = j + b, o = v * nx + u; if (u >= 0 && v >= 0 && u < nx && v < ny && far[o] > 1e5) { far[o] = far[k] + 1; line.push(o); } } }
  const now = sum.slice(), known = good.slice(), src = new Uint32Array(new Uint32Array(px.buffer, px.byteOffset, w * h)), old = new Uint8ClampedArray(src.buffer), to = new Uint32Array(px.buffer, px.byteOffset, w * h), mass = new Float32Array(w * h);
  let left: Uint8Array | null = null;
  for (const [B, F] of SIZES) {
  const bx = Math.ceil(nx / B), by = Math.ceil(ny / B), todo: { i: number; j: number; d: number }[] = [], took = new Map<number, [number, number]>(), miss = new Uint8Array(N);
  for (let j = 0; j < by; j++) for (let i = 0; i < bx; i++) {
    let open = false, d = 0, n = 0;
    for (let b = Math.max(0, j * B - 1); b < Math.min(ny, j * B + B + 1); b++) for (let a = Math.max(0, i * B - 1); a < Math.min(nx, i * B + B + 1); a++) { if (!firm[b * nx + a] && (!left || left[b * nx + a])) open = true; d += far[b * nx + a]; n++; }
    if (open) todo.push({ i, j, d: d / n });
  }
  todo.sort((p, q) => p.d - q.d);

  for (const { i, j } of todo) {
    const x0 = Math.max(0, i * B - F), y0 = Math.max(0, j * B - F), x1 = Math.min(nx, i * B + B + F), y1 = Math.min(ny, j * B + B + F);
    let best = Infinity, dx = 0, dy = 0;
    const weigh = (a: number, b: number, more: number) => {
      if (!clean(x0 + a, y0 + b, x1 + a, y1 + b)) return;
      let c = 0, n = 0;
      const most = best * 76;
      for (let v = y0; v < y1 && c < most; v++) for (let u = x0 + (v & 1); u < x1; u += 2) { const k = v * nx + u; if (!known[k]) continue; const o = ((v + b) * nx + u + a) * 3; c += (now[k * 3] - sum[o]) ** 2 + (now[k * 3 + 1] - sum[o + 1]) ** 2 + (now[k * 3 + 2] - sum[o + 2]) ** 2; n++; }
      if (c >= most) return;
      c = (n ? c / n : 0) + more + Math.abs(b) * 9 + Math.abs(a) * 2;
      if (c < best) { best = c; dx = a; dy = b; }
    };
    for (const [a, b] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) { const t = took.get((j + b) * bx + i + a); if (t) weigh(t[0], t[1], -60); }
    for (const s of STEPS) {
      if (best < Infinity) break;
      for (let b = -Math.floor(ny / s) * s; b < ny; b += s) for (let a = -Math.floor(nx / s) * s; a < nx; a += s) weigh(a, b, 0);
    }
    if (best === Infinity) { for (let v = j * B; v < Math.min(ny, j * B + B); v++) miss.fill(1, v * nx + i * B, v * nx + Math.min(nx, i * B + B)); continue; }
    took.set(j * bx + i, [dx, dy]);
    for (let v = j * B; v < Math.min(ny, j * B + B); v++) for (let u = i * B; u < Math.min(nx, i * B + B); u++) { const k = v * nx + u; if (known[k]) continue; known[k] = 1; const o = ((v + dy) * nx + u + dx) * 3; for (let c = 0; c < 3; c++) now[k * 3 + c] = sum[o + c]; }
    // Flicken mit weichen Rändern auftragen
    const R = F * G, px0 = i * B * G, py0 = j * B * G, S = B * G, go = (dy * w + dx) * G;
    for (let y = Math.max(0, py0 - R), e = Math.min(h, py0 + S + R, h - dy * G); y < e; y++) {
      const wy = Math.min(1, (y - py0 + R + 0.5) / (2 * R), (py0 + S + R - y - 0.5) / (2 * R));
      for (let x = Math.max(0, px0 - R), q = Math.min(w, px0 + S + R, w - dx * G); x < q; x++) {
        // Die Mitte gehört diesem Flicken allein
        if (x === px0 + R && !left && wy === 1) { const z = Math.min(q, px0 + S - R); if (z > x) { const k = y * w + x; to.set(src.subarray(k + go, k + go + z - x), k); mass.fill(1, k, k + z - x); x = z - 1; continue; } }
        const k = y * w + x, m = wy * Math.min(1, (x - px0 + R + 0.5) / (2 * R), (px0 + S + R - x - 0.5) / (2 * R)), n = mass[k] += m;
        if (n === m) { to[k] = src[k + go]; continue; }
        // Mittel aller Flicken, die hier übereinanderliegen
        const t = m / n, o = k * 4, f = o + go * 4;
        px[o] += (old[f] - px[o]) * t; px[o + 1] += (old[f + 1] - px[o + 1]) * t; px[o + 2] += (old[f + 2] - px[o + 2]) * t;
      }
    }
  }
  left = miss;
  if (!miss.includes(1)) break;
  }
  // Wo nicht einmal ein Flicken passt: die Farbe des nächsten guten Felds
  const near = new Int32Array(N).fill(-1);
  for (const k of line) { if (good[k]) { near[k] = k; continue; } const i = k % nx, j = k / nx | 0; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const u = i + a, v = j + b, o = v * nx + u; if (u >= 0 && v >= 0 && u < nx && v < ny && near[o] >= 0 && far[o] < far[k]) { near[k] = near[o]; break; } } }
  const solid = (i: number, j: number) => firm[Math.max(0, Math.min(ny - 1, j)) * nx + Math.max(0, Math.min(nx - 1, i))];
  for (let j0 = 0; j0 < ny; j0++) for (let i0 = 0; i0 < nx; i0++) {
    let f = 0;
    for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) f += solid(i0 + a, j0 + b);
    const n = near[j0 * nx + i0] * 3, c = j0 * G * w + i0 * G;
    if (f === 0 && mass[c] > 0) continue;
    for (let y = j0 * G, e = Math.min(h, y + G); y < e; y++) {
      const fy = (y + 0.5) / G - 0.5, j = Math.floor(fy), ty = fy - j;
      for (let x = i0 * G, q = Math.min(w, x + G); x < q; x++) {
        const k = y * w + x, o = k * 4;
        if (f === 9) { to[k] = src[k]; continue; }
        if (mass[k] === 0) { if (n < 0) continue; for (let c = 0; c < 3; c++) px[o + c] = sum[n + c]; }
        if (f === 0) continue;
        const fx = (x + 0.5) / G - 0.5, i = Math.floor(fx), tx = fx - i, keep = (solid(i, j) * (1 - tx) + solid(i + 1, j) * tx) * (1 - ty) + (solid(i, j + 1) * (1 - tx) + solid(i + 1, j + 1) * tx) * ty;
        for (let c = 0; c < 3; c++) px[o + c] += (old[o + c] - px[o + c]) * keep;
      }
    }
  }
}
