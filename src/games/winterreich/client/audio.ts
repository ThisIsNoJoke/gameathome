// client/audio.ts — alle Töne werden live erzeugt, es gibt keine Dateien
let ctx: AudioContext | null = null;
let out: GainNode;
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
  o.connect(g).connect(out); o.start(t); o.stop(t + dur + 0.02);
}
function hiss(t: number, dur: number, vol: number, freq: number, q = 1): void {
  const s = ctx!.createBufferSource(), f = ctx!.createBiquadFilter(), g = ctx!.createGain();
  s.buffer = noiseBuf; f.type = "bandpass"; f.frequency.value = freq; f.Q.value = q;
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
  s.connect(f).connect(g).connect(out); s.start(t, Math.random() * 0.5, dur + 0.02);
}
function bell(f: number, t: number, vol: number, dur = 1.2): void { tone(f, t, dur, vol); tone(f * 2.76, t, dur * 0.4, vol * 0.35); tone(f * 5.4, t, dur * 0.15, vol * 0.2); }

const N: Record<string, number> = { C: 261.6, D: 293.7, E: 329.6, F: 349.2, G: 392, A: 440, B: 466.2, c: 523.3, d: 587.3 };
// "O Tannenbaum", traditionelle Melodie (gemeinfrei), als Spieluhr
const TUNE: [string, number][] = [["C", 1], ["F", 0.75], ["F", 0.25], ["F", 1.5], ["G", 0.5], ["A", 0.75], ["A", 0.25], ["A", 1.5], ["A", 0.5], ["G", 0.5], ["A", 0.5], ["B", 1], ["E", 1], ["G", 1], ["F", 1.5]];

export type Sound = "tap" | "order" | "chop" | "mine" | "build" | "sword" | "arrow" | "boom" | "fall" | "die" | "done" | "age" | "alarm" | "sleigh" | "gift" | "win" | "lose" | "bell" | "warn" | "tune";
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
