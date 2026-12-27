// src/games/zappelbude/choreo.ts — Reine Regeln ohne Browser und Server: Tanz zusammenstellen, Bewegungen bewerten, Takt aus Tippern.
import { MOVE, MOVES, type Move } from "./moves";

export type Level = 0 | 1 | 2;
export type Bar = { m: string; gold: boolean };
/** Bewegung eines Handys: Schlag im Lied, Richtung, Stärke 0 bis 1 */
export type Gesture = { beat: number; k: "v" | "h"; p: number };
export type Grade = 0 | 1 | 2 | 3;
export const GRADES = ["Daneben", "Okay", "Gut", "Super"] as const;
export const MAX_POINTS = 10_000;
/** So viele Takte am Anfang werden nicht gewertet */
export const INTRO = 2;

function random(seed: string): () => number {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => { h = (h + 0x6d2b79f5) | 0; let t = Math.imul(h ^ (h >>> 15), 1 | h); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

/**
 * Gleiches Lied und gleiche Stufe ergeben immer denselben Tanz, damit man ihn lernen kann.
 * Je acht Takte bilden einen Teil aus einer viertaktigen Figur, die sich wiederholt; Teile kehren wieder (A B A C …).
 */
export function choreograph(seed: string, bars: number, level: Level): Bar[] {
  const rnd = random(`${seed}/${level}`), pool = MOVES.filter((m) => m.level <= level && m.axis !== "still").map((m) => m.id);
  const bag: string[] = [];
  const draw = (not: string[]): string => {
    for (;;) {
      if (!bag.length) bag.push(...pool.map((id) => [rnd(), id] as const).sort((a, b) => a[0] - b[0]).map((x) => x[1]));
      const at = bag.findIndex((id) => !not.includes(id));
      if (at >= 0) return bag.splice(at, 1)[0];
      bag.length = 0;
    }
  };
  // Leicht: jede Figur zweimal hintereinander. Schwerer: häufiger wechseln.
  const phrase = (): string[] => { const a = draw([]), b = draw([a]), c = draw([a, b]); return level === 0 ? [a, a, b, b] : level === 1 ? [a, b, a, c] : [a, b, c, draw([a, b, c])]; };
  const parts = [phrase(), phrase(), phrase()], order = [0, 1, 0, 2, 1, 2, 0, 1];
  const out: Bar[] = Array.from({ length: Math.min(INTRO, bars) }, () => ({ m: "wippen", gold: false }));
  for (let i = 0; out.length < bars; i++) {
    const p = parts[order[(i >> 3) % order.length]];
    out.push({ m: p[i % 4], gold: i % 8 === 7 });
    if (level > 0 && i % 16 === 15) out[out.length - 1] = { m: "statue", gold: false };
  }
  if (bars > INTRO) out[bars - 1] = level > 0 ? { m: "statue", gold: true } : { ...out[bars - 1], gold: true };
  return out;
}

/** Punkte eines perfekten Takts; ein ganzer Tanz ergibt höchstens MAX_POINTS */
export function worth(bars: readonly Bar[], i: number): number {
  if (bars[i].m === "wippen") return 0;
  const units = bars.reduce((n, b) => n + (b.m === "wippen" ? 0 : b.gold ? 2 : 1), 0);
  return (MAX_POINTS * (bars[i].gold ? 2 : 1)) / units;
}

/** Zeitfenster um einen Schlag in Millisekunden */
const WINDOW = [330, 270, 210] as const;

/** Gesten eines Takts bewerten. `beat` der Gesten zählt ab Taktbeginn. offset = mittlere Abweichung in ms, null ohne Treffer. */
export function judge(move: Move, gestures: readonly Gesture[], beatMs: number, level: Level): { quality: number; offset: number | null } {
  if (move.axis === "still") return { quality: Math.max(0, 1 - 0.35 * gestures.filter((g) => g.beat > 0.75 && g.beat < 3.6).length), offset: null };
  if (!move.hits.length) return { quality: 0, offset: null };
  const gap = move.hits.length > 1 ? move.hits[1] - move.hits[0] : 4, win = Math.min(WINDOW[level], gap * 0.48 * beatMs);
  const used = new Set<Gesture>();
  let sum = 0, off = 0, n = 0;
  for (const hit of move.hits) {
    let best: Gesture | null = null, value = 0;
    for (const g of gestures) {
      const d = Math.abs(g.beat - hit) * beatMs;
      if (used.has(g) || d > win) continue;
      const timing = Math.min(1, 1.25 - 0.85 * (d / win)), dir = move.axis === "any" || move.axis === g.k ? 1 : 0.55;
      const v = timing * dir * (0.6 + 0.4 * Math.min(1, g.p));
      if (v > value) { value = v; best = g; }
    }
    if (best) { used.add(best); sum += value; off += (best.beat - hit) * beatMs; n++; }
  }
  // Wildes Dauerschütteln trifft immer irgendetwas, deshalb kostet es
  const extra = gestures.filter((g) => g.beat > -0.5 && g.beat < 3.5).length - (move.hits.length * 2 + 2);
  return { quality: (sum / move.hits.length) * (extra > 0 ? Math.max(0.4, 1 - extra * 0.12) : 1), offset: n ? off / n : null };
}
export const grade = (q: number): Grade => (q >= 0.75 ? 3 : q >= 0.5 ? 2 : q >= 0.2 ? 1 : 0);
export const stars = (points: number): number => [1500, 3500, 5500, 7200, 8600].filter((x) => points >= x).length;

export const TAPS = 16;
/** Tempo aus getippten Zeitpunkten (ms). null = zu ungleichmäßig. first = Zeitpunkt des ersten Schlags nach der Ausgleichsgeraden. */
export function tapTempo(times: readonly number[]): { bpm: number; first: number } | null {
  const n = times.length;
  if (n < 8) return null;
  const mi = (n - 1) / 2, mt = times.reduce((a, b) => a + b, 0) / n;
  let up = 0, down = 0;
  times.forEach((t, i) => { up += (i - mi) * (t - mt); down += (i - mi) ** 2; });
  let ms = up / down;
  if (!(ms > 200 && ms < 1500)) return null;
  const spread = Math.sqrt(times.reduce((a, t, i) => a + (t - (mt + (i - mi) * ms)) ** 2, 0) / n);
  if (spread > ms * 0.16) return null;
  // Fast alle Popsongs haben ein ganzzahliges Tempo; Runden verhindert, dass der Takt über die Minuten wegläuft
  let bpm = 60_000 / ms;
  if (Math.abs(bpm - Math.round(bpm)) < 0.6) bpm = Math.round(bpm);
  ms = 60_000 / bpm;
  const first = mt - mi * ms;
  while (bpm > 165) bpm /= 2;
  while (bpm < 75) bpm *= 2;
  return { bpm, first };
}
export { MOVE };
