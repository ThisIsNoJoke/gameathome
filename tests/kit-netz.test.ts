// tests/kit-netz.test.ts — GEMEINSAM: Übertragen und Abspielen der Stände
import { expect, test } from "bun:test";
import { diff, patch, unframe } from "../src/kit/delta";
import { Playback } from "../src/kit/playback";
import type { Conn, GameModule } from "../src/games/types";
import { wire } from "../src/games/breitseite/pack";
import breitseite from "../src/games/breitseite/server";
import kistenkracher from "../src/games/kistenkracher/server";
import querschlaeger from "../src/games/querschlaeger/server";

const rng = (s: number) => () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;

test("Änderung und Zusammensetzen ergeben wieder denselben Stand", () => {
  const pairs: [unknown, unknown][] = [
    [{ a: 1, b: [1, 2] }, { a: 1, b: [1, 3] }], [{ a: 1, g: "x" }, { a: 2 }], [{ a: 1, g: undefined }, { a: 1, g: "neu" }],
    [{ p: [{ x: 1, y: 2 }, { x: 3, y: 4 }] }, { p: [{ x: 1, y: 5 }, { x: 3, y: 4 }] }], [{ p: [[1, 2], [3, 4]] }, { p: [[1, 2], [3, 5]] }],
    [{ p: [[1, 2]] }, { p: [] }], [{ p: [] }, { p: [[1]] }], [{ p: [[1, 2]] }, { p: [[1, 2], [3]] }], [{ ev: [["a"]] }, { ev: [["a"]] }], [{ l: [] }, { l: [] }],
  ];
  for (const [a, b] of pairs) { const was = JSON.stringify(a), d = diff(a, b); expect(patch(a, d === undefined ? undefined : JSON.parse(JSON.stringify(d)))).toEqual(JSON.parse(JSON.stringify(b))); expect(JSON.stringify(a)).toBe(was); }
  expect(diff({ p: [{ x: 1 }, { x: 2 }], e: [] }, { p: [{ x: 1 }, { x: 2 }], e: [] })).toBeUndefined();
  expect(diff({ p: [{ x: 1, y: 1 }, { x: 2, y: 1 }] }, { p: [{ x: 1, y: 1 }, { x: 3, y: 1 }] })).toEqual({ p: { 1: { x: 3 } } });
});

test("Wer später einsteigt, sieht nach dem Zusammensetzen genau dasselbe wie die anderen", () => {
  for (const g of [breitseite, kistenkracher, querschlaeger] as GameModule[]) {
    const phone = (pid: string) => {
      const p = { state: null as unknown, parts: 0, c: null as unknown as Conn };
      p.c = { pid, room: "NETZ", name: pid, watch: false, send: (d) => { if (typeof d !== "string") { p.parts++; p.state = wire.patch(p.state as never, unframe(d).d); return; } const m = JSON.parse(d); if (m.t === "s") p.state = m.s; if (m.t === "d") { p.parts++; p.state = patch(p.state, m.d); } } };
      g.open(p.c);
      return p;
    };
    const a = phone("anna");
    g.message(a.c, JSON.stringify({ t: "start" }));
    for (let i = 0; i < 300; i++) g.tick();
    const b = phone("bert");
    expect(b.state).toBeNull();
    for (let i = 0; i < 600; i++) { g.tick(); expect(order(b.state)).toEqual(order(a.state)); }
    expect(a.parts).toBe(899);
    expect(b.parts).toBe(599);
    g.close(a.c); g.close(b.c);
  }
});

/** Breitseite schickt Schüsse vor den übrigen Ereignissen, die Reihenfolge untereinander zählt nicht */
function order(s: unknown): unknown { const q = s as { ev?: unknown[][] }; return q?.ev ? { ...q, ev: [...q.ev].sort((x, y) => Number(y[0] === "s") - Number(x[0] === "s")) } : s; }

/** Zeigt 60 Bilder je Sekunde und misst die Schritte des Abspielkopfs in ms */
function watch(late: (n: number) => number, seconds = 40): { still: number; delay: number; back: number; seen: number[] } {
  const p = new Playback<number>(50), arrive: number[] = [], seen: number[] = [];
  for (let n = 0; n < seconds * 20; n++) arrive.push(Math.max(arrive[n - 1] ?? 0, n * 50 + late(n)));
  let next = 0, head = -1, still = 0, back = 0, frames = 0;
  for (let now = 0; now < seconds * 1000; now += 1000 / 60) {
    while (next < arrive.length && arrive[next] <= now) p.push(next, next, arrive[next++]);
    const t = p.advance(now, (s) => seen.push(s));
    if (t === null) continue;
    const h = (p.a!.n + (p.b!.n - p.a!.n) * t) * 50;
    if (now > 8000) { frames++; if (h - head < 1.7) still++; if (h < head - 0.01) back++; }
    head = h;
  }
  return { still: still / frames, delay: p.delay, back, seen };
}

test("Abspielen: im guten Netz kaum Verzögerung, im schlechten kein Stocken, jeder Stand genau einmal", () => {
  const good = watch(() => 3);
  expect(good.still).toBe(0); expect(good.delay).toBeLessThan(60);
  const r = rng(7), wlan = watch(() => 3 + r() * 40);
  expect(wlan.still).toBeLessThan(0.002); expect(wlan.delay).toBeLessThan(110); expect(wlan.back).toBe(0);
  expect(wlan.seen).toEqual(wlan.seen.map((_, i) => i));
  // Server geht dauerhaft etwas nach
  expect(watch((n) => n * 0.15).still).toBeLessThan(0.002);
  // Ein langer Aussetzer: danach ist das Bild wieder beim Server
  const gap = watch((n) => (n > 300 && n < 330 ? (330 - n) * 50 : 2));
  expect(gap.seen.length).toBeGreaterThan(790); expect(gap.back).toBe(0);
});
