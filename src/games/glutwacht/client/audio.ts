// client/audio.ts — alle Töne werden live erzeugt, es gibt keine Dateien. Gespielt wird am Fernseher.
let ctx: AudioContext | null = null, out: GainNode, noise: AudioBuffer, wind: GainNode, crackle: GainNode;
let muted = false;
try { muted = localStorage.getItem("gw-mute") === "1"; } catch { /* egal */ }
const last: Record<string, number> = {};

export function unlock(): void {
  if (ctx) { if (ctx.state === "suspended") void ctx.resume(); return; }
  try {
    ctx = new AudioContext();
    out = ctx.createGain();
    out.gain.value = muted ? 0 : 0.55;
    out.connect(ctx.destination);
    noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const d = noise.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    // Wind: Rauschen durch einen langsam schwankenden Filter
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), lfo = ctx.createOscillator(), depth = ctx.createGain();
    s.buffer = noise; s.loop = true; f.type = "bandpass"; f.frequency.value = 420; f.Q.value = 1.6;
    lfo.frequency.value = 0.13; depth.gain.value = 190; lfo.connect(depth).connect(f.frequency); lfo.start();
    wind = ctx.createGain(); wind.gain.value = 0;
    s.connect(f).connect(wind).connect(out); s.start();
    crackle = ctx.createGain(); crackle.gain.value = 0; crackle.connect(out);
  } catch { ctx = null; }
}
export const ready = (): boolean => ctx?.state === "running";
export const isMuted = (): boolean => muted;
export function toggleMute(): void {
  muted = !muted;
  if (ctx) out.gain.value = muted ? 0 : 0.55;
  try { localStorage.setItem("gw-mute", muted ? "1" : "0"); } catch { /* egal */ }
}
/** Stimmung: Wind 0..1, Feuer in der Nähe 0..1 */
export function ambience(windy: number, fire: number): void {
  if (!ctx || ctx.state !== "running") return;
  wind.gain.setTargetAtTime(windy * 0.5, ctx.currentTime, 0.8);
  crackle.gain.setTargetAtTime(fire, ctx.currentTime, 0.3);
  if (fire > 0.1 && Math.random() < 0.16) hiss(ctx.currentTime, 0.02 + Math.random() * 0.03, 0.12 + Math.random() * 0.12, 1800 + Math.random() * 2600, 4, crackle);
}

function tone(f: number, t: number, dur: number, vol: number, type: OscillatorType = "sine", to = f): void {
  const o = ctx!.createOscillator(), g = ctx!.createGain();
  o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, to), t + dur);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
  o.connect(g).connect(out); o.start(t); o.stop(t + dur + 0.02);
}
function hiss(t: number, dur: number, vol: number, freq: number, q = 1, to: AudioNode = out): void {
  const s = ctx!.createBufferSource(), f = ctx!.createBiquadFilter(), g = ctx!.createGain();
  s.buffer = noise; f.type = "bandpass"; f.frequency.value = freq; f.Q.value = q;
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
  s.connect(f).connect(g).connect(to); s.start(t, Math.random(), dur + 0.02);
}
function howl(t: number, f: number, vol: number): void {
  const o = ctx!.createOscillator(), g = ctx!.createGain(), v = ctx!.createOscillator(), vg = ctx!.createGain();
  o.type = "triangle";
  o.frequency.setValueAtTime(f * 0.62, t); o.frequency.exponentialRampToValueAtTime(f, t + 0.45); o.frequency.setValueAtTime(f, t + 1.1); o.frequency.exponentialRampToValueAtTime(f * 0.7, t + 2);
  v.frequency.value = 5.5; vg.gain.value = f * 0.012; v.connect(vg).connect(o.frequency); v.start(t); v.stop(t + 2.1);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.4); g.gain.linearRampToValueAtTime(vol * 0.8, t + 1.2); g.gain.linearRampToValueAtTime(0, t + 2.1);
  o.connect(g).connect(out); o.start(t); o.stop(t + 2.2);
}
const chord = (t: number, notes: number[], step: number, vol: number, dur: number, type: OscillatorType = "triangle") => notes.forEach((f, i) => tone(f, t + i * step, dur, vol, type));

const GAP: Record<string, number> = { chop: 0.1, dig: 0.1, heal: 0.3, pick: 0.12, mine: 0.1, hit: 0.08, swing: 0.1, bite: 0.1, shot: 0.08, eat: 0.6 };
/** Der Name entspricht dem Ereignis aus engine.ts */
export function play(s: string): void {
  if (!ctx || muted || ctx.state !== "running") return;
  const t = ctx.currentTime + 0.005, r = 0.9 + Math.random() * 0.2;
  if (t - (last[s] ?? -9) < (GAP[s] ?? 0.04)) return;
  last[s] = t;
  switch (s) {
    case "chop": hiss(t, 0.07, 0.35, 900 * r, 2); tone(170 * r, t, 0.08, 0.22, "triangle", 90); break;
    case "pick": hiss(t, 0.12, 0.2, 2600 * r, 1.5); break;
    case "mine": tone(1500 * r, t, 0.12, 0.09, "triangle", 1350); hiss(t, 0.04, 0.2, 3200, 3); break;
    case "dig": hiss(t, 0.14, 0.3, 480 * r, 1); tone(120 * r, t, 0.1, 0.16, "sine", 70); break;
    case "idea": chord(t, [523, 659, 880, 1175], 0.1, 0.16, 0.8); break;
    case "heal": chord(t, [440, 554, 659], 0.07, 0.1, 0.5); break;
    case "swing": hiss(t, 0.12, 0.12, 1500 * r, 1.2); break;
    case "hit": hiss(t, 0.08, 0.4, 600 * r, 1.5); tone(130 * r, t, 0.1, 0.3, "triangle", 70); break;
    case "bite": tone(190 * r, t, 0.16, 0.13, "sawtooth", 95); hiss(t, 0.1, 0.18, 800, 1); break;
    case "hurt": tone(240 * r, t, 0.16, 0.2, "square", 120); break;
    case "kill": tone(280 * r, t, 0.3, 0.16, "sawtooth", 80); break;
    case "shot": hiss(t, 0.16, 0.22, 2600 * r, 1.4); tone(420, t, 0.06, 0.1, "triangle", 210); break;
    case "gone": hiss(t, 0.5, 0.35, 380, 0.7); break;
    case "eat": tone(330, t, 0.05, 0.06, "triangle"); break;
    case "feed": case "build": tone(240 * r, t, 0.08, 0.24, "square", 130); hiss(t, 0.05, 0.22, 1500, 2); break;
    case "crack": hiss(t, 0.1, 0.35, 700 * r, 2); break;
    case "crash": hiss(t, 0.5, 0.6, 420, 0.7); tone(100, t, 0.4, 0.4, "sine", 38); break;
    case "out": hiss(t, 0.9, 0.3, 3200, 0.8); break;
    case "open": chord(t, [523, 659, 784], 0.08, 0.14, 0.5); break;
    case "upgrade": chord(t, [392, 523, 659, 784], 0.09, 0.15, 0.6); hiss(t, 0.06, 0.2, 3000, 3); break;
    case "up": chord(t, [330, 440, 587], 0.09, 0.15, 0.5); break;
    case "down": chord(t, [294, 247, 196], 0.16, 0.2, 0.5, "sawtooth"); break;
    case "dawn": chord(t, [294, 370, 440, 587], 0.22, 0.12, 1.4); break;
    case "lit": hiss(t, 1.2, 0.5, 700, 0.6); chord(t + 0.1, [262, 330, 392, 523, 659], 0.14, 0.2, 1.5); break;
    case "storm": hiss(t, 2.4, 0.5, 500, 0.6); break;
    case "howl": howl(t, 520, 0.13); howl(t + 0.7, 610, 0.09); howl(t + 1.3, 450, 0.08); break;
    case "roar": tone(110, t, 1.3, 0.5, "sawtooth", 46); tone(83, t, 1.4, 0.4, "square", 38); hiss(t, 1.3, 0.5, 320, 0.7); break;
    case "charge": tone(150, t, 0.4, 0.2, "sawtooth", 230); break;
    case "warn": tone(196, t, 0.9, 0.2, "sawtooth", 392); break;
    case "frost": hiss(t, 0.45, 0.45, 2600, 1.2); tone(1250, t, 0.3, 0.12, "triangle", 420); tone(90, t, 0.35, 0.4, "sine", 40); break;
    case "spit": hiss(t, 0.6, 0.35, 900, 0.8); break;
    case "inhale": hiss(t, 1.1, 0.4, 500, 0.6); tone(120, t, 1.1, 0.25, "sawtooth", 260); break;
    case "flyby": hiss(t, 2.4, 0.55, 260, 0.5); tone(95, t + 0.6, 1.8, 0.45, "sawtooth", 52); break;
    case "stomp": tone(70, t, 0.6, 0.8, "sine", 28); hiss(t, 0.5, 0.7, 240, 0.7); break;
    case "won": chord(t, [392, 494, 587, 784, 587, 784, 988], 0.17, 0.2, 1.2); break;
    case "lost": chord(t, [330, 294, 247, 196], 0.35, 0.2, 0.9); break;
  }
}
