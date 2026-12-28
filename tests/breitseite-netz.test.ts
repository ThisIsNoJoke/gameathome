// tests/breitseite-netz.test.ts — Packen der Truppen und Vorausberechnen des eigenen Schiffs
import { expect, test } from "bun:test";
import { Helm } from "../src/games/breitseite/client/helm";
import { Breitseite, type Snap } from "../src/games/breitseite/engine";
import { packRows, unpackRows, wire, type Row } from "../src/games/breitseite/pack";
import game from "../src/games/breitseite/server";
import type { Conn } from "../src/games/types";
import { unframe } from "../src/kit/delta";
import type { Seat } from "../src/kit/rooms";

const rng = (s: number) => () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;

test("Tabellen überstehen das Packen: geänderte, weggefallene, neue Zeilen", () => {
  const was: Row[] = [[100, 0, 0, 5, 5, 0, 100], [101, 1, 1, 2600, 1510, -124, 57], [102, 2, 0, 1, 2, 3, 4]];
  const now: Row[] = [[100, 0, 0, 10, 5, 0, 99], [102, 2, 0, 1, 2, 3, 4], [70000, 4, 4, 2599, 0, -125, 1]];
  for (const [a, b] of [[was, now], [[], now], [was, []], [now, now], [[], []]] as Row[][][]) expect(unpackRows(a, packRows(a, b), 7)).toEqual(b);
  expect(packRows(now, now).length).toBe(4); // wer stillsteht, kostet ein Byte
});

test("Eine ganze Partie kommt am Handy genau so an, auch mit ausgelassenen Ständen", () => {
  const seats = Array.from({ length: 8 }, (_, i): Seat => ({ pid: null, name: "C" + i, color: i, team: i % 2, bot: 2, on: true, offAt: 0 }));
  const r = rng(5), g = new Breitseite(seats, { map: "strassen", time: "8" }, r), plain = (s: Snap) => { const q = JSON.parse(JSON.stringify(s)) as Snap; q.ev.sort((a, b) => Number(b[0] === "s") - Number(a[0] === "s")); return q; }; // Schüsse kommen zuerst an
  let base = g.snapshot() as Snap, phone: Snap = plain(base);
  for (let i = 0; i < 6000; i++) {
    g.step();
    const s = g.snapshot() as Snap;
    if (r() < 0.3) continue;
    phone = wire.patch(phone, wire.diff(base, s)); base = s;
    if (i % 20 === 0) expect(plain(phone)).toEqual(plain(s));
  }
});

/** Partie über eine Leitung mit `rate` Byte je ms. Meldet je Sekunde, wie alt der neueste Stand am Handy ist, in ms */
function narrow(room: string, rate: number, acks = true) {
  const link: { at: number; data: string | Uint8Array }[] = [], ages: number[] = [];
  let now = 0, free = 0, state: Snap | null = null, got = 0, parts = 0;
  const c: Conn = { pid: "anna", room, name: "Anna", watch: false, send: (d) => { free = Math.max(free, now) + (d.length + 60) / rate; link.push({ at: free + 5, data: d }); } };
  game.open(c);
  for (let i = 0; i < 10; i++) game.message(c, JSON.stringify({ t: "bot+", team: i % 2 }));
  game.message(c, JSON.stringify({ t: "start" }));
  for (now = 0; now < 120_000; now += 10) {
    if (now % 50 === 0) game.tick();
    while (link.length && link[0].at <= now) { const { data } = link.shift()!;
      if (typeof data !== "string") { const m = unframe(data); state = wire.patch(state!, m.d); got = m.n; parts++; }
      else { const m = JSON.parse(data); if (m.t === "s") { state = m.s; got = m.n; } }
    }
    if (acks && now % 150 === 0 && got) game.message(c, JSON.stringify({ t: "in", x: 0, y: 0, a: 0, b: 0, got }));
    if (now % 1000 === 0 && now) ages.push(now - (got - 1) * 50);
  }
  game.close(c);
  if (process.env.ZEIG) console.log(rate, acks, parts, ages.filter((_, i) => i % 10 === 9).join(" "));
  return { worst: Math.max(...ages.slice(15)), last: ages.at(-1)!, parts };
}

test("Reicht die Leitung nicht, kommen weniger Stände an, aber keine alten", () => {
  const good = narrow("BRT1", 500), slow = narrow("BRT2", 5), old = narrow("BRT3", 5, false);
  expect(good.parts).toBeGreaterThan(2390); expect(good.worst).toBeLessThan(110);
  expect(slow.parts).toBeLessThan(2000); expect(slow.parts).toBeGreaterThan(400); expect(slow.worst).toBeLessThan(900);
  expect(old.last).toBeGreaterThan(5000); // ohne Bestätigung wächst der Rückstand immer weiter: der alte Fehler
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
