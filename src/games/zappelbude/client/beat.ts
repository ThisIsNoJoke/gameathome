// client/beat.ts — Findet Tempo und ersten Taktanfang in einer Musikdatei. Läuft auf der Bühne, die Datei verlässt das Gerät nicht.

export type Beat = { bpm: number; /** Sekunden bis zum ersten Taktanfang */ first: number; bars: number };
const FPS = 200;

/** Wie stark setzt an jeder Stelle etwas Neues ein? Getrennt für Bass und Rest */
function onsets(x: Float32Array, rate: number): { punch: Float32Array; hit: Float32Array; all: Float32Array; start: number } {
  const hop = rate / FPS, n = Math.floor(x.length / hop), punch = new Float32Array(n), all = new Float32Array(n), snap = new Float32Array(n);
  const k = 1 - Math.exp((-2 * Math.PI * 90) / rate);
  let y = 0, y2 = 0, pl = 0, ph = 0, pa = 0, pb = 0, start = -1;
  for (let f = 0; f < n; f++) {
    let el = 0, eh = 0;
    const from = Math.floor(f * hop), to = Math.floor((f + 1) * hop);
    for (let i = from; i < to; i++) { y += (x[i] - y) * k; y2 += (y - y2) * k; const h = x[i] - y; el += y2 * y2; eh += h * h; }
    // Etwas geglättet, sonst zählt jede Schwingung des Basses als Einsatz
    const l = Math.max(pl * 0.9, Math.log1p((el / hop) * 3000)), h = Math.max(ph * 0.8, Math.log1p((eh / hop) * 3000));
    // Wucht zählt hier unverzerrt: Die Bassdrum ist lauter als der Bass dazwischen
    const a = Math.max(pa * 0.93, el / hop);
    punch[f] = Math.max(0, a - pa); pa = a;
    const c = Math.max(pb * 0.93, eh / hop);
    snap[f] = Math.max(0, c - pb); pb = c;
    if (start < 0 && l + h > 1.5) start = f;
    all[f] = Math.max(0, l - pl) + 0.6 * Math.max(0, h - ph);
    pl = l; ph = h;
  }
  // Bassdrum und Klatschen gleich gewichten: Beide sitzen auf dem Schlag, Bassläufe und Becken oft daneben
  const total = (v: Float32Array) => v.reduce((q, w) => q + w, 0) || 1, tp = total(punch), ts = total(snap);
  const hit = snap.map((v, i) => v / ts + punch[i] / tp);
  return { punch, hit, all, start };
}

export function findBeat(x: Float32Array, rate: number, maxBars = 100): Beat | null {
  const seconds = x.length / rate;
  if (seconds < 20) return null;
  const { punch, hit, all, start } = onsets(x, rate), n = all.length;
  let mean = 0;
  for (const v of all) mean += v / n;
  if (mean < 1e-4) return null; // Stille
  // Grobes Tempo: Selbstähnlichkeit, bevorzugt um 120 Schläge
  const auto = (lag: number) => { let s = 0; for (let i = 0; i + lag < n; i++) s += (all[i] - mean) * (all[i + lag] - mean); return s / (n - lag); };
  let bpm = 0, best = -Infinity;
  for (let b = 76; b <= 164; b += 0.5) {
    const lag = (60 / b) * FPS, v = [1, 2, 4].reduce((s, m) => s + Math.max(auto(Math.round(lag * m)), auto(Math.round(lag * m) + 1)), 0);
    const score = v * Math.exp(-0.5 * (Math.log2(b / 120) / 0.55) ** 2);
    if (score > best) { best = score; bpm = b; }
  }
  if (best <= 0) return null;
  // Fein: Bei welchem Tempo fallen alle Einsätze übereinander? Je länger das Stück, desto genauer
  const strength = (b: number) => {
    let sum = 0;
    for (const m of [1, 2]) { let re = 0, im = 0; const w = (2 * Math.PI * m * b) / 60 / FPS; for (let i = 0; i < n; i++) { re += all[i] * Math.cos(w * i); im += all[i] * Math.sin(w * i); } sum += Math.hypot(re, im); }
    return sum;
  };
  const refine = (range: number, d: number) => { let top = -1, at = bpm; for (let b = bpm - range; b <= bpm + range; b += d) { const s = strength(b); if (s > top) { top = s; at = b; } } bpm = at; };
  refine(1.2, 0.1); refine(0.1, 0.01);
  if (Math.abs(bpm - Math.round(bpm)) < 0.06) bpm = Math.round(bpm);
  // Lage des Schlags: Alle Schläge übereinanderlegen und die Spitze suchen
  const len = (60 / bpm) * FPS, bins = new Float32Array(Math.round(len));
  for (let i = 0; i < n; i++) bins[Math.floor(((i % len) / len) * bins.length)] += hit[i];
  const smooth = (i: number) => { let s = 0; for (let d = -2; d <= 2; d++) s += bins[(i + d + bins.length) % bins.length] * (3 - Math.abs(d)); return s; };
  let peak = 0;
  for (let i = 1; i < bins.length; i++) if (smooth(i) > smooth(peak)) peak = i;
  const phase = ((peak + 0.5) / bins.length) * len;
  // Welcher der vier Schläge ist die Eins? Der mit dem kräftigsten Bass, und Musik fängt meist auf der Eins an
  const accent = [0, 0, 0, 0];
  for (let k = 0; phase + k * len < n - 4; k++) { const i = Math.floor(phase + k * len); for (let d = -3; d <= 3; d++) accent[k % 4] += punch[i + d] ?? 0; }
  accent[((Math.round((start - phase) / len) % 4) + 4) % 4] *= 1.3;
  const one = accent.indexOf(Math.max(...accent)), first = (phase + one * len) / FPS;
  return { bpm, first, bars: Math.min(maxBars, Math.floor((seconds - first - 0.5) / (240 / bpm))) };
}
