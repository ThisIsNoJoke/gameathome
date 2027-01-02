import { expect, test } from "bun:test";
import { rng, SHUT, solid, spread, T } from "../src/kit/burg/land";
import type { Snap } from "../src/kit/burg/world";
import type { Level, Seat } from "../src/kit/rooms";
import { DEFS, HERDS, KALB, KOLOSS, NASHORN } from "../src/games/nashornalarm/defs";
import { type Extra, Nashornalarm } from "../src/games/nashornalarm/engine";
import { buildLand, STYLES } from "../src/games/nashornalarm/map";

const seats = (n: number, bot: Level = 2): Seat[] => Array.from({ length: n }, (_, i) => ({ pid: bot ? null : "p" + i, name: "P" + i, color: i, team: 0, bot, on: true, offAt: 0 }));
const game = (n: number, bot: Level, seed = 3, set = {}) => new Nashornalarm(seats(n, bot), { map: "savanne", hard: "mittel", herds: "12", ...set }, rng(seed));
const run = (g: Nashornalarm, s: number) => { for (let i = 0; i < s * 15 && !g.over; i++) { g.step(); g.snapshot(); } };
const shot = (g: Nashornalarm) => g.snapshot() as unknown as Snap & Extra;
const kind = (g: Nashornalarm, id: string) => g.defs.builds.findIndex((b) => b.id === id);
const rich = (g: Nashornalarm) => g.heroes.forEach((h) => h.goods.fill(50_000));
/** Spieler in seiner Nische, Eingang zugemauert */
function walled(g: Nashornalarm, i = 0, lv = 0) {
  const s = g.land.spots[i], h = g.heroes[i], w = g.land.w; rich(g);
  Object.assign(h, { x: s.x + 0.5, y: s.y + 0.5 });
  for (const c of s.gates) { const b = g.put(kind(g, "wall"), c % w, Math.floor(c / w), i, [], true); b.lv = lv; b.max = b.hp = g.defs.builds[b.k].hp[lv]; }
  return s;
}

test("Karten: jede Nische ist erreichbar, hat Gold und lässt sich mit wenigen Mauern schließen", () => {
  for (const st of STYLES) for (const n of [1, 4, 8]) for (let seed = 1; seed < 14; seed++) {
    const l = buildLand(st.id, n, seed), cost = Int16Array.from(l.tiles, (t) => (solid(t) ? -1 : 10)), mid = Math.floor(l.w / 2) * l.w + Math.floor(l.w / 2), f = spread(l.w, l.h, [mid], cost);
    expect(l.spots.length).toBeGreaterThanOrEqual(n + 1);
    for (const s of l.spots) {
      const inside = s.inner.find((c) => l.tiles[c] === T.Open)!; expect(f[inside]).toBeLessThan(5000);
      expect(s.gates.length).toBeGreaterThan(0); expect(s.gates.length).toBeLessThan(13);
      expect(l.veins.some(([x, y]) => Math.hypot(x - s.x, y - s.y) < s.r + 2)).toBe(true);
      // Mit Mauern auf allen Lücken kommt niemand mehr hinein
      const shut = cost.slice(); for (const c of s.gates) shut[c] = -1;
      expect(spread(l.w, l.h, [mid], shut)[inside]).toBeGreaterThan(5000);
    }
  }
});

test("Wer sich einmauert, ist sicher, bis die Mauer fällt. Siedler klettern darüber", () => {
  const g = game(1, 0), s = walled(g, 0, 2), [gx, gy] = [s.gates[0] % g.land.w, Math.floor(s.gates[0] / g.land.w)], h = g.heroes[0];
  const out = [...Array(g.land.w * g.land.h).keys()].filter((c) => g.land.tiles[c] === T.Open && !s.inner.includes(c)).sort((a, b) => Math.hypot(a % g.land.w - gx, Math.floor(a / g.land.w) - gy) - Math.hypot(b % g.land.w - gx, Math.floor(b / g.land.w) - gy)).find((c) => Math.hypot(c % g.land.w - s.x, Math.floor(c / g.land.w) - s.y) > s.r + 2)!;
  const m = g.spawn(KALB, (out % g.land.w) + 0.5, Math.floor(out / g.land.w) + 0.5, 50, 1, 1);
  run(g, 12); expect(h.hp).toBe(3); expect(g.mobs.has(m.id)).toBe(true);
  expect([...g.builds.values()].some((b) => b.hp < b.max)).toBe(true);
  for (const b of [...g.builds.values()]) g.remove(b);
  run(g, 8); expect(h.hp).toBeLessThan(3);
  // Klettern: durch die eigene Mauer nach draußen
  const k = game(1, 0), t = walled(k); k.input(0, { c: "go", x: k.ring[0], y: k.ring[1] }); run(k, 25);
  expect(Math.hypot(k.heroes[0].x - t.x, k.heroes[0].y - t.y)).toBeGreaterThan(t.r + 1); expect(k.builds.size).toBe(t.gates.length);
});

test("Große Nashörner passen nicht durch eine Lücke von einem Feld, kleine schon", () => {
  // Ein Ring aus Mauern um die Suhle mit genau einer Lücke
  const g = game(1, 0), mid = g.land.w / 2, k = kind(g, "wall");
  for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) if (Math.max(Math.abs(i), Math.abs(j)) === 3 && !(i === 3 && j === 0)) g.put(k, mid + i, mid + j, 0, [], true);
  g.step(); // die Wege werden je Takt neu gerechnet
  const out = g.cell(mid + 6.5, mid + 0.5), small = g.field([g.cell(mid + 0.5, mid + 0.5)], false)[out], big = g.field([g.cell(mid + 0.5, mid + 0.5)], true)[out];
  expect(small).toBeLessThan(SHUT * 4); expect(big - small).toBeGreaterThan(SHUT / 2);
  expect(g.defs.mobs[KOLOSS].big && !g.defs.mobs[NASHORN].big).toBe(true);
});

test("Bauen kostet, dauert und lehnt Unsinn ab", () => {
  const g = game(1, 0), h = g.heroes[0], s = g.land.spots[0]; Object.assign(h, { x: s.x + 0.5, y: s.y + 0.5 });
  const free = s.inner.filter((c) => !g.at[c] && Math.hypot((c % g.land.w) - s.x, Math.floor(c / g.land.w) - s.y) < 2.5)[0], [x, y] = [free % g.land.w, Math.floor(free / g.land.w)], before = h.goods[1];
  g.input(0, { c: "build", k: kind(g, "wall"), x, y }); run(g, 3);
  expect(g.builds.size).toBe(1); expect(h.goods[1]).toBeLessThan(before);
  g.input(0, { c: "build", k: kind(g, "wall"), x, y }); g.input(0, { c: "build", k: kind(g, "cata"), x: s.x, y: s.y }); g.input(0, { c: "build", k: kind(g, "mine"), x, y: y + 1 }); run(g, 2);
  expect(g.builds.size).toBe(1); // belegt, Werkstatt fehlt, keine Ader
  rich(g); const b = [...g.builds.values()][0]; g.input(0, { c: "up", id: b.id }); run(g, 3); expect(b.lv).toBe(1);
  const gold = h.goods[1]; g.input(0, { c: "sell", id: b.id }); expect(g.builds.size).toBe(0); expect(h.goods[1]).toBeGreaterThan(gold);
  for (const m of [{ c: "build", k: -5, x: "a", y: NaN }, { c: "build", k: 1e9, x: 1e9, y: -1e9 }, { c: "up", id: {} }, { c: "sell" }, { c: "tech", n: "x" }, { c: "trade", a: 99, b: -1 }, { c: "gift", to: 0, g: 0 }, { c: "gift", to: 77, g: 77 }, { c: "go", x: null, y: [] }, { c: "tap" }, { x: "viel", y: Infinity }, { c: 12 }]) g.input(0, m as Record<string, unknown>);
  run(g, 1); expect(Number.isFinite(h.x + h.y) && h.goods.every((v) => Number.isFinite(v) && v >= 0)).toBe(true);
});

test("Gefangene sitzen in der Suhle, bis jemand kommt oder sie sich freitippen", () => {
  const g = game(3, 0), catchHim = (i: number) => { const h = g.heroes[i]; Object.assign(h, { x: 30, y: 15, hp: 0.4, safe: 0 }); const c = g.freeCell(h.x, h.y); h.x = (c % g.land.w) + 0.5; h.y = Math.floor(c / g.land.w) + 0.5; const m = g.spawn(NASHORN, h.x + 0.4, h.y, 1, 1, 1); run(g, 2); g.mobs.delete(m.id); };
  Object.assign(g.heroes[2], { x: g.land.spots[1].x, y: g.land.spots[1].y }); // weg vom Rettungskreis
  const lives = g.lives; catchHim(0);
  expect(g.heroes[0].out).toBe(1); expect(g.lives).toBe(lives - 1);
  Object.assign(g.heroes[1], { x: g.ring[0], y: g.ring[1] }); run(g, 2.4);
  expect(g.heroes[0].out).toBe(0); expect(g.heroes[1].rescues).toBe(1); expect(g.heroes[0].hp).toBe(3);
  Object.assign(g.heroes[1], { x: g.land.spots[0].x, y: g.land.spots[0].y }); catchHim(0); expect(g.heroes[0].out).toBe(1);
  for (let i = 0; i < 600 && g.heroes[0].out; i++) { for (let n = 0; n < 5; n++) g.input(0, { c: "tap" }); g.step(); }
  expect(g.heroes[0].out).toBe(0);
  // Ein Skript, das tausendmal tippt, ist nicht schneller als ein flinker Finger
  catchHim(0); for (let n = 0; n < 5000; n++) g.input(0, { c: "tap" }); run(g, 0.2); expect(g.heroes[0].out).toBe(1);
  // Sitzen zu dritt alle, kostet das drei Leben extra und alle kommen frei. Reichen die Leben nicht, ist Schluss
  const all = () => { for (const h of g.heroes) Object.assign(h, { out: 1, hp: 0 }); g.mobs.clear(); run(g, 0.2); }, left = g.lives;
  all(); expect(g.over).toBe(false); expect(g.lives).toBe(left - 3); expect(g.heroes.every((h) => !h.out)).toBe(true);
  g.lives = 2; all(); expect(g.over && !g.win).toBe(true);
  // Auf „rasend“ sofort
  const r = game(3, 0, 3, { hard: "schwer" }); for (const h of r.heroes) Object.assign(h, { out: 1, hp: 0 }); run(r, 0.2); expect(r.over && !r.win).toBe(true);
});

test("Rohstoffe: Verschenken und Tauschen verlieren nichts, Tauschen erst mit Werkstatt", () => {
  const g = game(2, 0), [a, b] = g.heroes; a.goods = [200, 200]; b.goods = [0, 0];
  g.input(0, { c: "gift", to: 1, g: 0 }); expect([a.goods[0], b.goods[0]]).toEqual([150, 50]);
  g.input(0, { c: "trade", a: 0, b: 1 }); expect(a.goods).toEqual([150, 200]);
  const s = g.land.spots[0], c = s.inner.find((q) => g.fits(kind(g, "shop"), q % g.land.w, Math.floor(q / g.land.w)))!; g.put(kind(g, "shop"), c % g.land.w, Math.floor(c / g.land.w), 0, [], true);
  g.input(0, { c: "trade", a: 0, b: 1 }); expect(a.goods).toEqual([90, 240]);
});

test("Computer spielen jede Gegend zu Ende, und der Stand bleibt klein", () => {
  let won = 0, most = 0, worst = 0;
  for (const st of STYLES) for (const n of [1, 4]) {
    const g = game(n, 3, 11, { map: st.id, hard: "leicht", herds: "8" });
    while (!g.over && g.time < 900) { const t = performance.now(); g.step(); const s = g.snapshot(); worst = Math.max(worst, performance.now() - t); if (Math.random() < 0.01) most = Math.max(most, JSON.stringify(s).length); }
    expect(g.over).toBe(true); won += Number(g.win);
  }
  expect(won).toBeGreaterThanOrEqual(3); expect(most).toBeLessThan(40_000); expect(worst).toBeLessThan(150);
}, 30_000);

test("Der Anfang enthält alles, was ein Gerät beim Einstieg braucht", () => {
  const g = game(4, 2); run(g, 90);
  const i = JSON.parse(JSON.stringify(g.intro())), s = JSON.parse(JSON.stringify(shot(g)));
  expect(i.tiles.length).toBe(i.w * i.h); expect(i.spots.length).toBe(g.land.spots.length);
  expect(Object.keys(s.b).length).toBe(g.builds.size); expect(s.h.length).toBe(4); expect(s.herd).toBeGreaterThan(0);
});

test("Jedes Gebäude lässt sich ausbauen, die Werkstatt macht Türme schneller", () => {
  for (const d of DEFS.builds) { expect(d.hp.length).toBe(d.cost.length); for (const l of [d.shot, d.make, d.thorns, d.take?.rate, d.mend?.share, d.drill, d.aura?.dmg, d.aura?.rate]) if (l) expect(l.length).toBe(d.cost.length); for (const p of d.into ?? []) expect(DEFS.builds.find((q) => q.id === p)?.from).toBe(d.id); }
  const shots = (lv: number) => {
    const g = game(1, 0); walled(g, 0, 4); const s = g.land.spots[0], w = g.land.w, k = kind(g, "sling"), c = s.inner.filter((q) => g.fits(k, q % w, Math.floor(q / w)));
    for (const d of g.defs.builds) expect(d.cost.length).toBeGreaterThan(1);
    const t = g.put(k, c[0] % w, Math.floor(c[0] / w), 0, [], true), at = s.inner.find((q) => g.fits(kind(g, "shop"), q % w, Math.floor(q / w)))!, b = g.put(kind(g, "shop"), at % w, Math.floor(at / w), 0, [], true);
    for (let i = 0; i < lv; i++) { g.input(0, { c: "up", id: b.id }); run(g, 9); } expect(b.lv).toBe(lv);
    const m = g.spawn(KOLOSS, t.x + 0.5, t.y + 2.5, 1e6, 1, 1); let n = 0;
    for (let i = 0; i < 20 * 15; i++) { m.x = t.x + 0.5; m.y = t.y + 2.5; m.hp = m.max; g.heroes[0].hp = 3; b.hp = b.max; t.hp = t.max; g.step(); n += (g.snapshot() as unknown as Snap).ev.filter((e) => e[0] === "shot" && e[1] === t.id).length; }
    return n;
  };
  expect(shots(2)).toBeGreaterThan(shots(0) * 1.1);
});

test("Ausbaupfade: erst auf der letzten Stufe, nur die eigenen, und im Baumenü stehen sie nicht", () => {
  const g = game(1, 0), h = g.heroes[0], s = walled(g, 0, 3), w = g.land.w, k = kind(g, "sling"), c = s.inner.find((q) => g.fits(k, q % w, Math.floor(q / w)))!, b = g.put(k, c % w, Math.floor(c / w), 0, [], true), n = () => g.builds.size, before = n();
  g.input(0, { c: "path", id: b.id, k: kind(g, "rapid") }); run(g, 8); expect(b.k).toBe(k); // noch nicht ausgewachsen
  for (let i = 0; i < 2; i++) { g.input(0, { c: "up", id: b.id }); run(g, 8); } expect(b.lv).toBe(2);
  g.input(0, { c: "up", id: b.id }); g.input(0, { c: "path", id: b.id, k: kind(g, "fort") }); g.input(0, { c: "path", id: b.id, k: "x" }); g.input(0, { c: "path", id: b.id, k: 1e9 }); run(g, 8); expect([b.k, b.lv]).toEqual([k, 2]);
  const gold = h.goods[0]; g.input(0, { c: "path", id: b.id, k: kind(g, "rapid") }); expect(h.goods[0]).toBeLessThan(gold); run(g, 8); expect([b.k, b.lv]).toEqual([kind(g, "rapid"), 0]); expect(b.hp).toBe(b.max);
  g.input(0, { c: "up", id: b.id }); run(g, 8); expect(b.lv).toBe(1); expect(g.own(0, "sling")).toContain(b);
  // Alle Mauern auf einmal
  g.input(0, { c: "path", id: g.own(0, "wall")[0].id, k: kind(g, "fort"), all: 1 }); run(g, 8); expect(g.own(0, "wall").every((q) => q.k === kind(g, "fort"))).toBe(true);
  const d = s.inner.find((q) => g.fits(k, q % w, Math.floor(q / w)))!; g.input(0, { c: "build", k: kind(g, "rapid"), x: d % w, y: Math.floor(d / w) }); run(g, 3); expect(n()).toBe(before);
});

test("Donnergong betäubt ringsum, aber nicht ohne Pause", () => {
  const g = game(1, 0), s = walled(g, 0, 3), w = g.land.w, k = kind(g, "gong"), c = s.inner.find((q) => g.fits(k, q % w, Math.floor(q / w)))!, b = g.put(k, c % w, Math.floor(c / w), 0, [], true), m = g.spawn(NASHORN, b.x + 2, b.y + 0.5, 1e6, 0.001, 1);
  let still = 0, loose = 0; for (let i = 0; i < 15 * 15; i++) { m.x = b.x + 2; m.y = b.y + 0.5; g.heroes[0].hp = 3; g.step(); g.snapshot(); if (m.stun > 0) still++; else loose++; }
  expect(still).toBeGreaterThan(15); expect(loose).toBeGreaterThan(still); expect(m.hp).toBeLessThan(m.max);
});

test("Endgültig raus: niemand kommt frei, die Burg lässt sich weiter ausbauen, und mit dem Letzten ist Schluss", () => {
  const g = game(2, 0, 3, { free: "nein" }), h = g.heroes[0]; walled(g); const b = g.own(0, "wall")[0];
  Object.assign(h, { x: g.ring[0] + 6, y: g.ring[1], hp: 0.4, safe: 0 }); const c = g.freeCell(h.x, h.y); h.x = (c % g.land.w) + 0.5; h.y = Math.floor(c / g.land.w) + 0.5; g.spawn(NASHORN, h.x + 0.4, h.y, 1, 1, 1); run(g, 1.5); expect(h.out).toBe(2); g.mobs.clear();
  Object.assign(g.heroes[1], { x: g.ring[0], y: g.ring[1], safe: 99 }); for (let i = 0; i < 60; i++) { g.input(0, { c: "tap" }); run(g, 0.2); } expect(h.out).toBe(2); expect(g.over).toBe(false);
  g.input(0, { c: "up", id: b.id }); run(g, 3); expect(b.lv).toBe(1);
  g.heroes[1].out = 2; run(g, 0.2); expect(g.over).toBe(true); expect(g.win).toBe(false);
});

test("10 bis 200 Herden: Abstände passen zur Länge, unsinnige Werte schaden nicht", () => {
  expect([HERDS[0], HERDS[HERDS.length - 1]]).toEqual([10, 200]); let last = 0;
  for (const n of HERDS) { const g = game(1, 0, 3, { herds: String(n) }); expect(g.herds).toBe(n); expect(g.pause).toBeGreaterThan(15); expect(g.pause).toBeLessThan(50); expect(g.pause * n).toBeGreaterThan(last); last = g.pause * n; }
  for (const v of ["x", "-5", "1e9", ""]) { const n = game(1, 0, 3, { herds: v }).herds; expect(n).toBeGreaterThan(0); expect(n).toBeLessThan(201); }
});
