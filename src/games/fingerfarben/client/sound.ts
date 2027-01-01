// client/sound.ts — Leise Töne zum Zauberstab, nur in der iPad-App. Alles im Browser erzeugt, keine Tondateien.
import type { SheetId } from "../shared";
import * as native from "./native";

const ENGINE: Partial<Record<SheetId, number>> = { bagger: 46, radlader: 48, kipper: 44, mischer: 45, walze: 42, traktor: 38, feuerwehr: 50, rennwagen: 92, rennen: 96, polizei: 64, krankenwagen: 60, bus: 44, motorrad: 78, monstertruck: 40, muellauto: 45, auto: 62, zug: 36, gueterzug: 34, hubschrauber: 30, flugzeug: 70, boot: 40 };
const SIREN: SheetId[] = ["feuerwehr", "polizei", "krankenwagen"];
let ctx: AudioContext | null = null, out: GainNode | null = null, running: { gain: GainNode; nodes: AudioScheduledSourceNode[] } | null = null;
let on = (() => { try { return localStorage.getItem("ff-sound") !== "0"; } catch { return true; } })();

export const soundOn = () => on;
export function toggleSound(): void {
  on = !on;
  try { localStorage.setItem("ff-sound", on ? "1" : "0"); } catch { /* privater Modus */ }
  if (!on) quiet();
}
/** Bei jeder Berührung: Töne darf der Browser erst danach machen, und nach dem App-Wechsel schlafen sie wieder */
export function wake(): void {
  if (!native.app || !on) return;
  if (!ctx) { ctx = new AudioContext(); out = ctx.createGain(); out.gain.value = 0.5; out.connect(ctx.destination); }
  if (ctx.state !== "running") void ctx.resume().catch(() => { /* nächste Berührung */ });
}
function tone(freq: number, at: number, long: number, loud: number, type: OscillatorType = "sine"): void {
  const o = ctx!.createOscillator(), g = ctx!.createGain();
  o.type = type; o.frequency.value = freq;
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(loud, at + 0.02); g.gain.exponentialRampToValueAtTime(0.0008, at + long);
  o.connect(g).connect(out!); o.start(at); o.stop(at + long + 0.05);
}
/** Zauberklang, danach der Motor, bis alles wieder auf dem Blatt liegt */
export function magic(sheet: SheetId): void {
  if (!ctx || !on || ctx.state !== "running") return;
  quiet();
  const now = ctx.currentTime;
  [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, now + i * 0.09, 0.7, 0.16));
  const base = ENGINE[sheet];
  if (!base) return;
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
  if (!ctx || !on || ctx.state !== "running") return;
  [784, 659, 523].forEach((f, i) => tone(f, ctx!.currentTime + i * 0.08, 0.35, 0.1));
}
