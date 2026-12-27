// client/synth.ts — Rechnet ein Lied aus Noten in Tonspuren um. Reines TypeScript, damit es testbar bleibt und das Handy beim Tanzen nichts mehr rechnen muss.
import { isChorus, parseMelody, type Song } from "../songs";

export const RATE = 32_000;
const hz = (midi: number) => 440 * 2 ** ((midi - 69) / 12);
type Wave = "saege" | "rechteck" | "dreieck" | "sinus";
type Track = { l: Float32Array; r: Float32Array };
type Tone = { wave: Wave; freq: number; from: number; len: number; vol: number; attack?: number; decay?: number; release?: number; cut?: number; cutEnd?: number; detune?: number; vibrato?: number; pan?: number };

/** Ein Ton: Oszillator (auf Wunsch doppelt verstimmt), Tiefpass mit Verlauf, Hüllkurve */
function tone(out: Track, o: Tone): void {
  const release = o.release ?? 0.05, a = Math.max(1, (o.attack ?? 0.004) * RATE), hold = o.len * RATE, total = Math.floor(hold + release * RATE), start = Math.floor(o.from * RATE);
  const gl = o.vol * Math.min(1, 1 - (o.pan ?? 0)), gr = o.vol * Math.min(1, 1 + (o.pan ?? 0)), det = o.detune ?? 0, two = det > 0;
  let p1 = 0, p2 = 0.37, y = 0, y2 = 0;
  const c0 = o.cut ?? 9_000, c1 = o.cutEnd ?? c0, dec = o.decay ? Math.exp(-1 / (o.decay * RATE)) : 1;
  let env = 1, k = 0;
  for (let i = 0; i < total; i++) {
    const at = start + i;
    if (at >= out.l.length) return;
    if (i % 32 === 0) k = 1 - Math.exp((-2 * Math.PI * (c1 + (c0 - c1) * Math.exp(-i / (0.09 * RATE)))) / RATE);
    const f = (o.freq * (o.vibrato ? 1 + o.vibrato * Math.min(1, i / (0.25 * RATE)) * Math.sin((i / RATE) * 34) : 1)) / RATE;
    p1 += f * (1 + det); p2 += f * (1 - det); p1 -= Math.floor(p1); p2 -= Math.floor(p2);
    let s: number;
    if (o.wave === "saege") s = two ? p1 + p2 - 1 : 2 * p1 - 1;
    else if (o.wave === "rechteck") s = ((p1 < 0.5 ? 1 : -1) + (two ? (p2 < 0.35 ? 1 : -1) : 0)) * 0.6;
    else if (o.wave === "dreieck") s = 4 * Math.abs(p1 - 0.5) - 1;
    else s = Math.sin(p1 * 2 * Math.PI);
    y += (s - y) * k; y2 += (y - y2) * k;
    env *= dec;
    const e = env * Math.min(1, i / a) * (i > hold ? 1 - (i - hold) / (total - hold) : 1);
    out.l[at] += y2 * e * gl; out.r[at] += y2 * e * gr;
  }
}
let seed = 1;
const white = () => { seed = (Math.imul(seed, 1664525) + 1013904223) | 0; return seed / 2147483648; };
/** Rauschen; hp und tp sind die Grenzen des durchgelassenen Bereichs */
function noise(out: Track, from: number, decay: number, vol: number, hp: number, tp: number, pan = 0): void {
  const start = Math.floor(from * RATE), n = Math.floor(decay * 6 * RATE), kh = 1 - Math.exp((-2 * Math.PI * hp) / RATE), kl = 1 - Math.exp((-2 * Math.PI * tp) / RATE), d = Math.exp(-1 / (decay * RATE));
  let low = 0, y = 0, e = vol;
  for (let i = 0; i < n && start + i < out.l.length; i++) {
    const w = white();
    low += (w - low) * kh; y += (w - low - y) * kl; e *= d;
    out.l[start + i] += y * e * (1 - pan); out.r[start + i] += y * e * (1 + pan);
  }
}
function kick(out: Track, from: number, vol: number, hard: boolean): void {
  const start = Math.floor(from * RATE), n = Math.floor(0.34 * RATE);
  let p = 0;
  for (let i = 0; i < n && start + i < out.l.length; i++) {
    const t = i / RATE;
    p += (46 + (hard ? 190 : 120) * Math.exp(-t * 34)) / RATE;
    const s = Math.tanh(Math.sin(p * 2 * Math.PI) * (hard ? 2.2 : 1.5)) * Math.exp(-t * 9) * vol * Math.min(1, (n - i) / 400);
    out.l[start + i] += s; out.r[start + i] += s;
  }
}
const clap = (o: Track, t: number, v: number) => { for (const d of [0, 0.011, 0.022]) noise(o, t + d, 0.012, v * 0.7, 900, 6000); noise(o, t + 0.03, 0.055, v, 900, 5200); };
const snare = (o: Track, t: number, v: number) => { noise(o, t, 0.06, v, 1200, 9000); tone(o, { wave: "dreieck", freq: 190, from: t, len: 0.03, vol: v * 0.6, decay: 0.04 }); };

export async function render(song: Song, pause: () => Promise<void> = async () => {}): Promise<Track & { seconds: number }> {
  seed = 7;
  const beat = 60 / song.bpm, bar = beat * 4, step = beat / 4, seconds = song.bars * bar + 2.5, n = Math.ceil(seconds * RATE);
  const mk = (): Track => ({ l: new Float32Array(n), r: new Float32Array(n) });
  const drums = mk(), music = mk();
  const at = (b: number, s: number) => b * bar + s * step + (s % 2 ? song.swing * step : 0);
  const verse = parseMelody(song.verse), chorus = parseMelody(song.chorus), lenV = song.verse.split("|").length, lenC = song.chorus.split("|").length;

  for (let b = 0; b < song.bars; b++) {
    if (b % 2 === 0) await pause();
    const [off, kind] = song.chords[b % song.chords.length], root = song.root + off, third = kind === "dur" ? 4 : 3;
    const hot = isChorus(b), intro = b < 2, last = b === song.bars - 1, fill = (b - 1) % 8 === 0 && b > 1, rel = Math.max(0, b - 2);
    // ---- Schlagzeug: Der Schlag ist immer deutlich, sonst kann niemand danach tanzen
    for (let q = 0; q < 4; q++) {
      if (last && q > 0) break;
      if (song.kit === "grusel") { if (q % 2 === 0 || hot) kick(drums, at(b, q * 4), q % 2 ? 0.55 : 0.9, false); if (q === 1) kick(drums, at(b, 7), 0.5, false); }
      else kick(drums, at(b, q * 4), song.kit === "elektro" ? 1.15 : 0.95, song.kit === "elektro");
      if (q % 2 === 1 && !(intro && b === 0)) (song.kit === "disco" || song.kit === "elektro" ? clap : snare)(drums, at(b, q * 4), song.kit === "polka" ? 0.3 : 0.5);
      if (song.kit !== "polka") noise(drums, at(b, q * 4 + 2), song.kit === "disco" || hot ? 0.05 : 0.025, 0.24, 6500, 14000, 0.2);
      if (hot || song.kit === "grusel") for (const s of [1, 3]) noise(drums, at(b, q * 4 + s), 0.014, 0.13, 7500, 14000, -0.25);
    }
    if (fill && !last) for (let s = 12; s < 16; s++) snare(drums, at(b, s), 0.2 + (s - 12) * 0.08);
    if (rel % 8 === 0 && b >= 2) noise(drums, at(b, 0), 0.5, 0.3, 4000, 12000);
    if (last) { for (const x of [0, third, 7, 12]) tone(music, { wave: "saege", freq: hz(root + 24 + x), from: at(b, 0), len: 0.5, release: 1.2, vol: 0.1, detune: 0.004, cut: 5000, cutEnd: 900 }); tone(music, { wave: "sinus", freq: hz(root), from: at(b, 0), len: 0.6, release: 0.8, vol: 0.45 }); continue; }
    // ---- Bass
    if (b >= 1) song.bass.forEach((v, s) => {
      if (v === null) return;
      const f = hz(root + v), polka = song.kit === "polka";
      tone(music, { wave: polka ? "dreieck" : song.kit === "disco" ? "saege" : "rechteck", freq: f, from: at(b, s), len: step * (polka ? 2.6 : 0.85), vol: polka ? 0.5 : song.kit === "elektro" ? 0.24 : 0.36, decay: polka ? 0.35 : 0.22, cut: polka ? 1200 : hot ? 2200 : 1300, cutEnd: 280, release: 0.03 });
      tone(music, { wave: "sinus", freq: f, from: at(b, s), len: step * 0.9, vol: song.kit === "elektro" ? 0.1 : 0.2, decay: 0.3 });
    });
    // ---- Akkorde
    const up = root + 24;
    const voice = [up, up + third, up + 7].map((x) => (x > song.root + 32 ? x - 12 : x));
    const stabs = song.kit === "polka" ? [4, 12] : song.kit === "disco" ? (hot ? [2, 6, 10, 14] : [2, 10]) : song.kit === "elektro" ? (hot ? [0, 3, 6, 10, 12] : [6, 14]) : [4, 11];
    for (const s of stabs) voice.forEach((x, i) => tone(music, { wave: song.kit === "grusel" ? "rechteck" : "saege", freq: hz(x), from: at(b, s), len: step * (hot && song.kit === "elektro" ? 1.7 : 0.9), vol: 0.1, decay: 0.16, detune: 0.005, cut: hot ? 6500 : 3400, cutEnd: 900, pan: (i - 1) * 0.5 }));
    if (hot || song.kit === "grusel") voice.forEach((x, i) => tone(music, { wave: song.kit === "grusel" ? "sinus" : "saege", freq: hz(x + 12), from: at(b, 0), len: bar * 0.96, attack: 0.12, release: 0.15, vol: song.kit === "grusel" ? 0.05 : 0.028, detune: 0.006, cut: 2600, vibrato: song.kit === "grusel" ? 0.012 : 0, pan: (1 - i) * 0.6 }));
    // ---- Melodie
    if (intro) continue;
    const notes = hot ? chorus : verse, len = hot ? lenC : lenV, here = rel % len;
    for (const m of notes) {
      if (Math.floor(m.step / 16) !== here) continue;
      const from = at(b, m.step % 16), l = m.len * step * 0.92, f = hz(song.root + 24 + m.note), v = hot ? 0.17 : 0.13;
      if (song.lead === "saege") tone(music, { wave: "saege", freq: f, from, len: l, vol: v, detune: 0.004, cut: 5200, cutEnd: 1500, vibrato: m.len > 2 ? 0.006 : 0, pan: 0.1 });
      else if (song.lead === "rechteck") tone(music, { wave: "rechteck", freq: f, from, len: l, vol: v * 0.9, detune: 0.003, cut: 4800, cutEnd: 1300, decay: 0.4, pan: -0.1 });
      else if (song.lead === "akkordeon") for (const [d, g] of [[0, 1], [12, 0.45]] as const) tone(music, { wave: "rechteck", freq: f * 2 ** (d / 12), from, len: l, vol: v * 0.62 * g, detune: 0.007, attack: 0.012, cut: 3600, pan: d ? 0.25 : -0.15 });
      else { tone(music, { wave: "sinus", freq: f * 2, from, len: l, attack: 0.03, vol: v * 0.9, vibrato: 0.014, release: 0.1 }); tone(music, { wave: "dreieck", freq: f, from, len: l, attack: 0.02, vol: v * 0.8, release: 0.08, pan: 0.2 }); }
    }
  }
  // ---- Mischen: Echo auf der Musik, auf jeden Schlag macht sie dem Bassschlag Platz, weiche Begrenzung
  await pause();
  const delay = Math.floor(step * 3 * RATE), beatN = beat * RATE, duck = song.kit === "polka" ? 0.2 : song.kit === "elektro" ? 0.6 : 0.4;
  for (let i = 0; i < n; i++) {
    if (i >= delay) { const x = music.l[i - delay] * 0.24; music.l[i] += music.r[i - delay] * 0.24; music.r[i] += x; }
    const phase = (i % beatN) / beatN, g = 1 - duck * Math.max(0, 1 - phase * 2.6), end = Math.min(1, (n - i) / (0.4 * RATE));
    drums.l[i] = Math.tanh((drums.l[i] * 0.8 + music.l[i] * g * 1.15) * 0.95) * end;
    drums.r[i] = Math.tanh((drums.r[i] * 0.8 + music.r[i] * g * 1.15) * 0.95) * end;
  }
  return { ...drums, seconds };
}
