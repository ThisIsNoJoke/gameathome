// client/audio.ts — alle Töne werden live erzeugt, es gibt keine Dateien
let ctx: AudioContext | null = null;
let out: GainNode;
/** Wohin tone und hiss spielen: sonst direkt in out, beim Fest in dessen eigenen Regler */
let bus: GainNode;
let noiseBuf: AudioBuffer;
let muted = false;
try { muted = localStorage.getItem("wr-mute") === "1"; } catch { /* egal */ }
const last: Record<string, number> = {};

export function unlock(): void {
  if (ctx) { if (ctx.state === "suspended") void ctx.resume(); return; }
  try {
    ctx = new AudioContext();
    out = ctx.createGain();
    out.gain.value = muted ? 0 : 0.5;
    out.connect(ctx.destination);
    bus = out;
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  } catch { ctx = null; }
}
export const isMuted = (): boolean => muted;
export function toggleMute(): boolean {
  muted = !muted;
  if (ctx) out.gain.value = muted ? 0 : 0.5;
  try { localStorage.setItem("wr-mute", muted ? "1" : "0"); } catch { /* egal */ }
  return muted;
}

function tone(f: number, t: number, dur: number, vol: number, type: OscillatorType = "sine", to = f): void {
  const o = ctx!.createOscillator(), g = ctx!.createGain();
  o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, to), t + dur);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
  o.connect(g).connect(bus); o.start(t); o.stop(t + dur + 0.02);
}
function hiss(t: number, dur: number, vol: number, freq: number, q = 1): void {
  const s = ctx!.createBufferSource(), f = ctx!.createBiquadFilter(), g = ctx!.createGain();
  s.buffer = noiseBuf; f.type = "bandpass"; f.frequency.value = freq; f.Q.value = q;
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
  s.connect(f).connect(g).connect(bus); s.start(t, Math.random() * 0.5, dur + 0.02);
}
function bell(f: number, t: number, vol: number, dur = 1.2): void { tone(f, t, dur, vol); tone(f * 2.76, t, dur * 0.4, vol * 0.35); tone(f * 5.4, t, dur * 0.15, vol * 0.2); }

const N: Record<string, number> = { C: 261.6, D: 293.7, E: 329.6, F: 349.2, G: 392, A: 440, B: 466.2, c: 523.3, d: 587.3 };
// "O Tannenbaum", traditionelle Melodie (gemeinfrei), als Spieluhr
const TUNE: [string, number][] = [["C", 1], ["F", 0.75], ["F", 0.25], ["F", 1.5], ["G", 0.5], ["A", 0.75], ["A", 0.25], ["A", 1.5], ["A", 0.5], ["G", 0.5], ["A", 0.5], ["B", 1], ["E", 1], ["G", 1], ["F", 1.5]];

export type Sound = "tap" | "order" | "chop" | "mine" | "build" | "sword" | "arrow" | "boom" | "fall" | "die" | "done" | "age" | "alarm" | "horn" | "sleigh" | "gift" | "win" | "lose" | "bell" | "warn" | "tune";
const GAP: Partial<Record<Sound, number>> = { chop: 0.13, mine: 0.16, build: 0.15, sword: 0.09, arrow: 0.08, die: 0.12, boom: 0.15 };

export function play(s: Sound, vol = 1): void {
  if (!ctx || muted || vol < 0.03 || ctx.state !== "running") return;
  const t = ctx.currentTime + 0.005;
  if (t - (last[s] ?? -9) < (GAP[s] ?? 0.03)) return;
  last[s] = t;
  const r = 0.92 + Math.random() * 0.16;
  switch (s) {
    case "tap": tone(620, t, 0.05, 0.12, "triangle"); break;
    case "order": tone(420, t, 0.07, 0.14, "triangle", 560); break;
    case "chop": hiss(t, 0.07, 0.35 * vol, 900 * r, 2); tone(170 * r, t, 0.08, 0.22 * vol, "triangle", 90); break;
    case "mine": tone(1500 * r, t, 0.12, 0.09 * vol, "triangle", 1350); hiss(t, 0.04, 0.2 * vol, 3200, 3); break;
    case "build": tone(260 * r, t, 0.07, 0.22 * vol, "square", 140); hiss(t, 0.04, 0.2 * vol, 1500, 2); break;
    case "sword": hiss(t, 0.09, 0.26 * vol, 4200 * r, 5); tone(2100 * r, t, 0.13, 0.06 * vol, "sawtooth", 1700); break;
    case "arrow": hiss(t, 0.14, 0.16 * vol, 2600 * r, 1.4); break;
    case "boom": hiss(t, 0.35, 0.6 * vol, 260, 0.8); tone(110, t, 0.35, 0.5 * vol, "sine", 38); break;
    case "fall": hiss(t, 0.9, 0.7 * vol, 420, 0.6); tone(90, t, 0.7, 0.5 * vol, "sine", 32); break;
    case "die": tone(300 * r, t, 0.2, 0.12 * vol, "triangle", 120); break;
    case "done": bell(784, t, 0.12, 0.6); bell(1047, t + 0.1, 0.12, 0.8); break;
    case "age": [392, 523, 659, 784].forEach((f, i) => { tone(f, t + i * 0.16, i === 3 ? 0.9 : 0.24, 0.16, "sawtooth"); tone(f / 2, t + i * 0.16, i === 3 ? 0.9 : 0.24, 0.14, "triangle"); }); break;
    case "horn": for (const [d, f, l] of [[0, 147, 0.5], [0.45, 220, 1.1]]) for (const k of [1, 1.5, 2]) tone(f * k, t + d, l, 0.12 / k * vol, "sawtooth", f * k * 1.01); break;
    case "alarm": for (const i of [0, 1]) { tone(330, t + i * 0.34, 0.28, 0.16, "sawtooth", 350); tone(247, t + i * 0.34, 0.28, 0.12, "sawtooth"); } break;
    case "sleigh": for (let i = 0; i < 18; i++) { const u = t + i * 0.13; bell(2300 + (i % 2) * 330, u, 0.05 * (i < 9 ? i / 9 + 0.2 : 2 - i / 9 + 0.2), 0.2); } break;
    case "gift": [659, 784, 988, 1319].forEach((f, i) => bell(f, t + i * 0.08, 0.13, 0.7)); break;
    case "bell": for (let i = 0; i < 3; i++) bell(440, t + i * 0.32, 0.22, 1); break;
    case "warn": tone(210, t, 0.13, 0.16, "square", 170); break;
    case "win": [523, 659, 784, 1047, 784, 1047].forEach((f, i) => { bell(f, t + i * 0.17, 0.18, 1.1); tone(f / 2, t + i * 0.17, 0.3, 0.1, "sawtooth"); }); break;
    case "lose": [392, 349, 311, 262].forEach((f, i) => tone(f, t + i * 0.3, 0.45, 0.16, "triangle")); break;
    case "tune": { let u = t + 0.1; for (const [n, d] of TUNE) { bell(N[n] * 2, u, 0.09, 1.3); u += d * 0.52; } break; }
  }
}

// ---------- Weltfrieden ----------
/** „Stille Nacht“ (Gruber, 1818) als Glockenspiel. Zahlen: Halbtöne über C, Achtel */
const NIGHT = [7, 3, 9, 1, 7, 2, 4, 6, 7, 3, 9, 1, 7, 2, 4, 6, 14, 4, 14, 2, 11, 6, 12, 4, 12, 2, 7, 6, 9, 4, 9, 2, 12, 3, 11, 1, 9, 2, 7, 3, 9, 1, 7, 2, 4, 6, 9, 4, 9, 2, 12, 3, 11, 1, 9, 2, 7, 3, 9, 1, 7, 2, 4, 6, 14, 4, 14, 2, 17, 3, 14, 1, 11, 2, 12, 6, 16, 6, 12, 3, 7, 1, 4, 2, 7, 3, 5, 1, 2, 2, 0, 6];
let nightAt = -99;
export function silentNight(vol = 1): void {
  if (!ctx || muted || ctx.state !== "running" || ctx.currentTime - nightAt < 38) return;
  nightAt = ctx.currentTime;
  let t = ctx.currentTime + 0.8;
  for (let i = 0; i < NIGHT.length; i += 2) { const f = 523.25 * 2 ** (NIGHT[i] / 12), d = NIGHT[i + 1] * 0.29; bell(f, t, 0.17 * vol, 1.6 + d); tone(f / 2, t, d * 0.95, 0.045 * vol, "triangle"); t += d; }
}

// ---------- Techno ----------
const BPM = 132, STEP = 60 / BPM / 4;
let hall: GainNode | null = null, clock = 0, next = 0, stepNo = 0, began = 0;
const RIFF = [0, 0, 12, 0, 3, 0, 0, 10, 0, 0, 12, 3, 0, 7, 0, 1];
/** Sägezahn durch einen Filter, der zuschnappt */
function acid(f: number, t: number, dur: number, vol: number, cut: number, q: number): void {
  const o = ctx!.createOscillator(), l = ctx!.createBiquadFilter(), g = ctx!.createGain();
  o.type = "sawtooth"; o.frequency.value = f; l.type = "lowpass"; l.Q.value = q;
  l.frequency.setValueAtTime(cut, t); l.frequency.exponentialRampToValueAtTime(Math.max(80, cut * 0.22), t + dur);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
  o.connect(l).connect(g).connect(bus); o.start(t); o.stop(t + dur + 0.02);
}
/** Jedes Bild aufrufen, solange gefeiert wird: plant die Musik ein kleines Stück voraus. Liefert die Schläge seit Beginn oder -1 ohne Ton */
export function techno(vol: number): number {
  if (!ctx || ctx.state !== "running") return -1;
  const now = ctx.currentTime;
  if (!hall) { hall = ctx.createGain(); hall.gain.value = 0; hall.connect(out); began = next = now + 0.05; stepNo = 0; clock = window.setInterval(sequence, 60); sequence(); }
  hall.gain.setTargetAtTime(vol, now, 0.08);
  return Math.max(0, (now - began) / STEP / 4);
}
/** Läuft unabhängig vom Bild, damit der Takt auch bei Rucklern hält */
function sequence(): void {
  if (!ctx || !hall) return;
  const now = ctx.currentTime;
  if (next < now) { const n = Math.ceil((now - next) / STEP); next += n * STEP; stepNo += n; } // war im Hintergrund
  bus = hall;
  while (next < now + 0.3) {
    const t = next, k = stepNo % 16, bar = Math.floor(stepNo / 16), brk = bar % 16 >= 14, sweep = 0.5 - 0.5 * Math.cos((bar + k / 16) * 0.39);
    if (k % 4 === 0 && !brk) { tone(165, t, 0.3, 0.95, "sine", 41); hiss(t, 0.018, 0.3, 2800, 0.7); }
    if (k % 4 === 2) hiss(t, 0.07, 0.24, 9000, 1.2); else hiss(t, 0.025, 0.07, 10500, 2);
    if (k % 8 === 4 && bar > 1) { hiss(t, 0.13, 0.36, 1700, 1.1); hiss(t + 0.012, 0.1, 0.2, 2300, 1); }
    if (k % 4 !== 0 && !brk) acid(55, t, STEP * 1.1, 0.3, 380, 3);
    if (bar > 3 || brk) acid(110 * 2 ** (RIFF[k] / 12), t, STEP * (k % 3 ? 0.9 : 1.6), 0.15, 350 + 3300 * sweep, 13);
    if (k === 0 && bar % 4 === 2) for (const n of [0, 3, 7, 10]) acid(220 * 2 ** (n / 12), t, 0.5, 0.09, 1900, 2);
    if (brk) { hiss(t, STEP * 1.2, 0.03 + 0.016 * (k + (bar % 2) * 16), 900 + 240 * (k + (bar % 2) * 16), 1.5); if (bar % 2 && k > 7) hiss(t, 0.06, 0.28, 1700, 1); }
    next += STEP; stepNo++;
  }
  bus = out;
}
export function hush(): void { if (!hall || !ctx) return; const h = hall; hall = null; clearInterval(clock); h.gain.setTargetAtTime(0, ctx.currentTime, 0.25); setTimeout(() => h.disconnect(), 2000); }
/** Strom weg: die Welt leiert aus */
export function blackout(): void { if (!ctx || muted || ctx.state !== "running") return; const t = ctx.currentTime; tone(520, t, 0.9, 0.25, "sawtooth", 28); hiss(t + 0.85, 0.12, 0.5, 500, 0.7); }

/** Spartanischer Kriegsruf: Trommel und viele raue Kehlen, dazu die Sprachausgabe des Geräts, wenn es eine deutsche Stimme hat */
export function warcry(loudness: number, speak: boolean): void {
  if (!ctx || muted || ctx.state !== "running" || loudness < 0.05) return;
  const t = ctx.currentTime + 0.02;
  for (const [d, v] of [[0, 1], [0.24, 0.6], [0.5, 1]]) { tone(96, t + d, 0.4, 0.7 * v * loudness, "sine", 36); hiss(t + d, 0.06, 0.3 * v * loudness, 420, 0.8); }
  // Vier Silben: Das ist Spar-ta
  for (const [d, len, f, form] of [[0, 0.16, 1, 760], [0.2, 0.16, 1.02, 420], [0.5, 0.34, 1.16, 820], [0.9, 0.62, 0.98, 740]]) for (let k = 0; k < 7; k++) {
    const o = ctx.createOscillator(), b = ctx.createBiquadFilter(), g = ctx.createGain(), s = t + d + Math.random() * 0.05, p = (92 + k * 9 + Math.random() * 8) * f;
    o.type = "sawtooth"; o.frequency.setValueAtTime(p * 1.06, s); o.frequency.linearRampToValueAtTime(p * 0.9, s + len);
    b.type = "bandpass"; b.frequency.value = form * (0.9 + Math.random() * 0.2); b.Q.value = 2.2;
    g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(0.3 * loudness, s + 0.03); g.gain.linearRampToValueAtTime(0, s + len);
    o.connect(b).connect(g).connect(out); o.start(s); o.stop(s + len + 0.02);
  }
  if (speak) try {
    const voice = speechSynthesis.getVoices().find((v) => v.lang.startsWith("de"));
    if (voice && !speechSynthesis.speaking) { const u = new SpeechSynthesisUtterance("Das ist Sparta!"); u.voice = voice; u.lang = voice.lang; u.pitch = 0.2; u.rate = 0.85; u.volume = Math.min(1, loudness); speechSynthesis.speak(u); }
  } catch { /* ohne Sprachausgabe bleibt der Chor */ }
}
