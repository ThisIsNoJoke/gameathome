// client/sound.ts — Leise Töne zum Zauberstab, nur in der iPad-App. Alles im Browser erzeugt, keine Tondateien.
import type { SheetId } from "../shared";
import * as native from "./native";

const ENGINE: Partial<Record<SheetId, number>> = { bagger: 46, radlader: 48, kipper: 44, mischer: 45, walze: 42, traktor: 38, feuerwehr: 50, rennwagen: 92, rennen: 96, polizei: 64, krankenwagen: 60, bus: 44, motorrad: 78, monstertruck: 40, muellauto: 45, auto: 62, zug: 36, gueterzug: 34, hubschrauber: 30, flugzeug: 70, boot: 40 };
const SIREN: SheetId[] = ["feuerwehr", "polizei", "krankenwagen"];
let ctx: AudioContext | null = null, out: GainNode | null = null, /** Was aus dem Lautsprecher kommt */ ear: GainNode | null = null, mix: AudioNode | null = null, /** Ein Video läuft mit */ taping = false, running: { gain: GainNode; nodes: AudioScheduledSourceNode[] } | null = null;
let on = (() => { try { return localStorage.getItem("ff-sound") !== "0"; } catch { return true; } })();

export const soundOn = () => on;
export function toggleSound(): void {
  on = !on;
  try { localStorage.setItem("ff-sound", on ? "1" : "0"); } catch { /* privater Modus */ }
  if (!on) quiet();
  if (ear) ear.gain.value = on ? 1 : 0;
}
/** Darf gerade etwas klingen? Im Video auch dann, wenn die Eltern den Ton hier ausgeschaltet haben. */
const mute = () => !ctx || !(on || taping) || ctx.state !== "running";
/** Bei jeder Berührung: Töne darf der Browser erst danach machen, und nach dem App-Wechsel schlafen sie wieder */
export function wake(): void {
  if (native.app && (on || taping)) start();
}
function start(): void {
  // Der Begrenzer macht es lauter, aber nie erschreckend laut
  if (!ctx) { ctx = new AudioContext(); out = ctx.createGain(); out.gain.value = 1; const soft = ctx.createDynamicsCompressor(); soft.threshold.value = -14; soft.ratio.value = 8; soft.attack.value = 0.002; soft.release.value = 0.15; ear = ctx.createGain(); ear.gain.value = on ? 1 : 0; mix = soft; out.connect(soft).connect(ear).connect(ctx.destination); }
  if (ctx.state !== "running") void ctx.resume().catch(() => { /* nächste Berührung */ });
}
/** Tonspur fürs Video: dieselben Töne, auch bei stummem iPad. Gleich beim Tippen rufen, später darf der Browser keinen Ton mehr beginnen. */
export function tape(): { track: MediaStreamTrack | null; stop(): void } {
  const none = { track: null, stop: () => { /* nichts aufgenommen */ } };
  if (!native.app || typeof MediaStreamAudioDestinationNode === "undefined") return none;
  try {
    taping = true; start();
    const to = ctx!.createMediaStreamDestination(), still = ctx!.createConstantSource(), from = mix!;
    // Stille ist auch ein Ton: So läuft die Spur von Anfang an mit, und Bild und Ton bleiben zusammen
    still.offset.value = 0; still.connect(to); still.start(); from.connect(to);
    return { track: to.stream.getAudioTracks()[0] ?? null, stop: () => { taping = false; from.disconnect(to); still.stop(); still.disconnect(); if (!on) quiet(); } };
  } catch { taping = false; return none; }
}
function tone(freq: number, at: number, long: number, loud: number, type: OscillatorType = "sine"): void {
  const o = ctx!.createOscillator(), g = ctx!.createGain();
  o.type = type; o.frequency.value = freq;
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(loud, at + 0.02); g.gain.exponentialRampToValueAtTime(0.0008, at + long);
  o.connect(g).connect(out!); o.start(at); o.stop(at + long + 0.05);
}
let hiss: AudioBuffer | null = null;
/** Luft: von tief nach hoch oder umgekehrt */
function breath(from: number, to: number, long: number, loud: number): void {
  const c = ctx!, now = c.currentTime;
  if (!hiss) { hiss = c.createBuffer(1, c.sampleRate, c.sampleRate); const d = hiss.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
  s.buffer = hiss; s.loop = true; f.type = "bandpass"; f.Q.value = 1.2;
  f.frequency.setValueAtTime(from, now); f.frequency.exponentialRampToValueAtTime(to, now + long);
  g.gain.setValueAtTime(0, now); g.gain.linearRampToValueAtTime(loud, now + long * 0.3); g.gain.exponentialRampToValueAtTime(0.0008, now + long);
  s.connect(f).connect(g).connect(out!); s.start(now); s.stop(now + long + 0.05);
}
/** Ein Ton, der rutscht */
function slide(from: number, to: number, long: number, loud: number, type: OscillatorType = "sine", at = 0): void {
  const c = ctx!, now = c.currentTime + at, o = c.createOscillator(), g = c.createGain();
  o.type = type; o.frequency.setValueAtTime(from, now); o.frequency.exponentialRampToValueAtTime(to, now + long);
  g.gain.setValueAtTime(0, now); g.gain.linearRampToValueAtTime(loud, now + 0.015); g.gain.exponentialRampToValueAtTime(0.0008, now + long);
  o.connect(g).connect(out!); o.start(now); o.stop(now + long + 0.05);
}
/** Kurzer Satz für Kinder, die noch nicht lesen. Spricht die Stimme des Geräts, ohne Internet; nie zwei Sätze übereinander. */
export function speak(text: string, lang: string): void {
  if (!on || !("speechSynthesis" in window) || speechSynthesis.speaking) return;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang; u.rate = 0.95;
  speechSynthesis.speak(u);
}
const SCALE = [523, 587, 659, 784, 880, 1047, 1175, 1319];
export type Blip = "plop" | "boing" | "sniff" | "inhale" | "sneeze" | "chime" | "whoosh" | "thud" | "purr" | "beat" | "horn";
/** Kleine Geräusche auf der Bühne. n: Tonhöhe, wenn mehrere hintereinander kommen. */
export function blip(kind: Blip, n = 0): void {
  if (!ctx || mute()) return;
  switch (kind) {
    case "plop": return slide(280 + n * 60, 560 + n * 90, 0.12, 0.28);
    case "boing": slide(180, 420, 0.16, 0.22, "triangle"); return slide(420, 260, 0.2, 0.12, "triangle", 0.14);
    case "sniff": return breath(1800, 2600, 0.16, 0.1);
    case "inhale": return breath(500, 2400, 0.9, 0.12);
    case "sneeze": breath(3200, 500, 0.5, 0.5); return slide(520, 130, 0.34, 0.26, "triangle");
    case "chime": return tone(SCALE[n % SCALE.length], ctx.currentTime, 0.9, 0.16);
    case "whoosh": return breath(400, 1600, 0.55, 0.16);
    // Kleine Lautsprecher spielen ganz Tiefes kaum: darum klingt immer etwas Höheres mit
    case "thud": slide(340, 170, 0.11, 0.17, "triangle"); return slide(150, 70, 0.2, 0.34);
    case "purr": for (let i = 0; i < 9; i++) { slide(70, 58, 0.09, 0.16, "triangle", i * 0.11); slide(i < 5 ? 235 : 215, 190, 0.085, 0.11, "triangle", i * 0.11); } return;
    case "beat": slide(95, 60, 0.16, 0.36); slide(260, 150, 0.12, 0.17, "triangle"); slide(85, 55, 0.18, 0.3, "sine", 0.2); return slide(225, 130, 0.13, 0.14, "triangle", 0.2);
    case "horn": tone(392, ctx.currentTime, 0.22, 0.12, "square"); return tone(494, ctx.currentTime + 0.02, 0.22, 0.08, "square");
  }
}
/** Zauberklang, danach der Motor, bis alles wieder auf dem Blatt liegt */
export function magic(sheet: SheetId, motor = true): void {
  if (!ctx || mute()) return;
  quiet();
  const now = ctx.currentTime;
  [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, now + i * 0.09, 0.7, 0.16));
  const base = ENGINE[sheet];
  if (!base || !motor) return;
  const gain = ctx.createGain(), low = ctx.createBiquadFilter(), hum = ctx.createOscillator(), beat = ctx.createOscillator(), depth = ctx.createGain(), body = ctx.createGain();
  low.type = "lowpass"; low.frequency.value = base * 7;
  hum.type = "sawtooth"; hum.frequency.setValueAtTime(base * 0.8, now); hum.frequency.linearRampToValueAtTime(base * 1.15, now + 3);
  beat.frequency.value = base / 5; depth.gain.value = 0.35; body.gain.value = 0.6;
  beat.connect(depth).connect(body.gain);
  hum.connect(low).connect(body).connect(gain).connect(out!);
  gain.gain.setValueAtTime(0, now); gain.gain.linearRampToValueAtTime(0.22, now + 1.4);
  hum.start(now); beat.start(now);
  running = { gain, nodes: [hum, beat] };
  if (SIREN.includes(sheet)) for (let i = 0; i < 6; i++) tone(i % 2 ? 440 : 587, now + 1.2 + i * 0.45, 0.5, 0.09, "triangle");
}
export function quiet(): void {
  if (!ctx || !running) return;
  const { gain, nodes } = running, now = ctx.currentTime;
  running = null;
  gain.gain.cancelScheduledValues(now); gain.gain.setTargetAtTime(0, now, 0.12);
  for (const n of nodes) n.stop(now + 0.7);
}
/** Zurück aufs Blatt */
export function home(): void {
  if (running) quiet();
  if (!ctx || mute()) return;
  [784, 659, 523].forEach((f, i) => tone(f, ctx!.currentTime + i * 0.08, 0.35, 0.1));
}
