// tests/breitseite-netz.test.ts — Packen der Truppen und Vorausberechnen des eigenen Schiffs
import { expect, test } from "bun:test";
import { Helm } from "../src/games/breitseite/client/helm";
import { Breitseite, type Snap } from "../src/games/breitseite/engine";
import { packBoats, unpackBoats, type BoatRow } from "../src/games/breitseite/pack";
import type { Seat } from "../src/kit/rooms";

test("Truppen überstehen das Packen", () => {
  const rows: BoatRow[] = [[100, 0, 0, 0, 0, 0, 100], [65535, 4, 4, 129.95, 75.5, -3.1, 1], [4711, 2, 1, 50.05, 12.35, 9.2, 57]];
  const out = unpackBoats(packBoats(rows));
  expect(out.map((r) => r.slice(0, 5))).toEqual(rows.map((r) => r.slice(0, 5)));
  out.forEach((r, i) => { expect(Math.cos(r[5] - rows[i][5])).toBeGreaterThan(0.998); expect(r[6]).toBe(rows[i][6]); });
  expect(unpackBoats(packBoats([]))).toEqual([]);
});

/** Ein Schiff fährt mit `delay` ms je Weg. Vergleicht das Bild am Handy mit dem, was der Server für denselben Befehl später ausrechnet. */
function voyage(delay: number, jitter: number) {
  const seats: Seat[] = [{ pid: "a", name: "A", color: 0, team: 0, bot: 0, on: true, offAt: 0 }, { pid: "b", name: "B", color: 1, team: 1, bot: 0, on: true, offAt: 0 }];
  let s = 11; const r = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
  const g = new Breitseite(seats, { map: "strassen", time: "12" }, r), helm = new Helm(g.map);
  const up: { at: number; m: Record<string, unknown> }[] = [], down: { at: number; n: number; s: Snap }[] = [];
  const truth: { t: number; x: number; y: number }[] = [], seen: { t: number; x: number; y: number }[] = [];
  let q = 0, n = 0, upAt = 0, downAt = 0, worst = 0, first = -1, moved = -1;
  while (g.time < 0) g.step();
  const from = { x: g.heroes[0].x, y: g.heroes[0].y };
  for (let now = 0; now < 20_000; now += 5) {
    if (now % 45 === 0) {
      // Erst still, dann Schlangenlinien
      const a = now / 1800, m = { x: now < 1000 ? 0 : Math.cos(Math.sin(a)), y: now < 1000 ? 0 : Math.sin(Math.sin(a)), q: ++q };
      if (m.x && first < 0) first = now;
      helm.sent(q, m.x, m.y, now); up.push({ at: (upAt = Math.max(upAt, now + delay + r() * jitter)), m });
    }
    while (up.length && up[0].at <= now) g.input(0, up.shift()!.m);
    if (now % 50 === 0) { g.step(); truth.push({ t: now, x: g.heroes[0].x, y: g.heroes[0].y }); down.push({ at: (downAt = Math.max(downAt, now + delay + r() * jitter)), n: ++n, s: g.snapshot() as Snap }); }
    while (down.length && down[0].at <= now) { const d = down.shift()!; helm.server(d.n, d.s.p, 0, d.s.f.slice(2), now); }
    if (now % 15 === 0) { const p = helm.at(now, 0.015); if (p) { const l = seen.at(-1); if (l && now > 3000) worst = Math.max(worst, Math.hypot(p.x - l.x, p.y - l.y)); seen.push({ t: now, x: p.x, y: p.y }); if (moved < 0 && first >= 0 && Math.hypot(p.x - from.x, p.y - from.y) > 0.05) moved = now; } }
  }
  // Abstand des gezeigten Wegs von der Bahn des Servers, unabhängig vom Zeitpunkt
  const off = seen.filter((p) => p.t > 3000 && p.t < 19_000).map((p) => Math.min(...truth.map((w) => Math.hypot(w.x - p.x, w.y - p.y))));
  return { reaction: moved - first, off: Math.max(...off), worst };
}

test("Das eigene Schiff reagiert sofort, bleibt auf der Bahn des Servers und zuckt nicht", () => {
  for (const [delay, jitter] of [[3, 10], [40, 30], [100, 60]]) {
    const v = voyage(delay, jitter);
    expect(v.reaction).toBeLessThan(180); // bis 0,05 Einheiten Fahrt, allein das Beschleunigen dauert 120 ms
    expect(v.off).toBeLessThan(0.5);
    expect(v.worst).toBeLessThan(0.16); // ein Bild zu 15 ms sind bei voller Fahrt 0,08 Einheiten
  }
});

test("Gesunken bleibt das Schiff liegen, danach springt die Kamera in den Hafen", () => {
  const g = new Breitseite([{ pid: "a", name: "A", color: 0, team: 0, bot: 0, on: true, offAt: 0 }, { pid: "b", name: "B", color: 1, team: 1, bot: 0, on: true, offAt: 0 }], { map: "strassen", time: "12" }), helm = new Helm(g.map);
  g.heroes[0].x = 50; g.heroes[0].y = 28;
  const shot = (now: number, n: number, on: number) => { const s = structuredClone(g.snapshot() as Snap); s.p[0].on = on; s.p[0].q = n; helm.sent(n, 0, 0, now - 20); helm.server(n, s.p, 0, s.f.slice(2), now); };
  shot(100, 1, 1);
  const p = helm.at(110, 0.016)!;
  expect(p.x).toBeCloseTo(50, 1);
  shot(150, 2, 0);
  expect(helm.at(160, 0.016)).toEqual(p);
  g.heroes[0].x = 10; helm.jumped = false; shot(200, 3, 1);
  expect(helm.jumped).toBe(true); expect(helm.at(210, 0.016)!.x).toBeCloseTo(10, 1);
});
