import { expect, test } from "bun:test";
import { rng, solid, spread, T } from "../src/kit/burg/land";
import type { Level, Seat } from "../src/kit/rooms";
import { ARCHIV, BEETLE, BERGWERK, BOW, DEFS, DOMAIN, GHOST, RUINS, SCHMIEDE, SLIME, TEMPEL, TURM } from "../src/games/alte-mauern/defs";
import { AlteMauern } from "../src/games/alte-mauern/engine";
import { Build, buildLand, Floor, Relic, STYLES } from "../src/games/alte-mauern/map";

const seats = (n: number, bot: Level = 2): Seat[] => Array.from({ length: n }, (_, i) => ({ pid: bot ? null : "p" + i, name: "P" + i, color: i, team: 0, bot, on: true, offAt: 0 }));
const game = (n: number, bot: Level, seed = 3, set = {}) => new AlteMauern(seats(n, bot), { map: "vierlande", hard: "mittel", waves: "14", ...set }, rng(seed));
const run = (g: AlteMauern, s: number) => { for (let i = 0; i < s * 15 && !g.over; i++) { g.step(); g.snapshot(); } };
const kind = (id: string) => DEFS.builds.findIndex((b) => b.id === id);
/** Brennendes Herdfeuer in der Ruine dieser Art */
function settle(g: AlteMauern, ruin: number, i = 0) { const n = g.land.spots.findIndex((s) => s.kind === ruin), [x, y] = g.land.sockets[n], s = g.land.spots[n]; const b = g.put(0, x, y, i, [], false); b.left = 0.01; Object.assign(g.heroes[i], { x: s.x + 1.3, y: s.y + 1.3 }); g.heroes[i].goods.fill(50_000); run(g, 0.5); return { n, s, b }; }
const place = (g: AlteMauern, id: string, s: { x: number; y: number }, i = 0) => { const w = g.land.w, k = kind(id), c = [...Array(w * g.land.h).keys()].filter((q) => g.fits(k, q % w, Math.floor(q / w))).sort((a, b) => Math.hypot(a % w - s.x, Math.floor(a / w) - s.y) - Math.hypot(b % w - s.x, Math.floor(b / w) - s.y))[0]; return g.put(k, c % w, Math.floor(c / w), i, [], true); };

test("Karten: acht verschiedene Ruinen, alle erreichbar, mit Platz fürs Feuer und einer Ader", () => {
  const plans = new Set<string>();
  for (const st of STYLES) for (const n of [1, 4, 8]) for (let seed = 1; seed < 9; seed++) {
    const l = buildLand(st.id, n, seed), cost = Int16Array.from(l.tiles, (t) => (solid(t) ? -1 : 10));
    expect(l.spots.map((s) => s.kind).sort()).toEqual([0, 1, 2, 3, 4, 5, 6, 7]); expect(l.sockets.length).toBe(8); expect(l.doors.length).toBe(4);
    plans.add(l.spots.map((s) => s.kind).join());
    for (const [x, y] of l.doors) { const f = spread(l.w, l.h, [y * l.w + x], cost); for (const [sx, sy] of l.sockets) expect(f[sy * l.w + sx]).toBeLessThan(8000); }
    for (const s of l.spots) { expect(s.gates.length).toBeGreaterThan(0); expect(l.veins.filter(([x, y]) => Math.hypot(x - s.x, y - s.y) < DOMAIN).length).toBeGreaterThanOrEqual(s.kind === BERGWERK ? 2 : 1); }
    // Alle vier Landschaften kommen vor
    expect(new Set(l.zone).size).toBe(5);
  }
  expect(plans.size).toBeGreaterThan(15);
}, 20_000);

test("Alte Stadt: Straßen, Häuser und Kolosse stehen, ohne jemanden einzusperren", () => {
  for (const st of STYLES) for (let seed = 1; seed < 7; seed++) {
    const l = buildLand(st.id, 4, seed), deco = l.deco!, n = (f: (t: number, d: number) => boolean) => l.tiles.reduce((q, t, c) => q + (f(t, deco[c]) ? 1 : 0), 0);
    expect(deco.length).toBe(l.tiles.length); expect(Math.max(...deco)).toBeLessThan(8);
    expect(n((t, d) => t === T.Road && d === Floor.Street)).toBeGreaterThan(200); expect(n((t, d) => t === T.Wall && d === Build.House)).toBeGreaterThan(60); expect(n((t, d) => t === T.Wall && d === Build.Shelf)).toBeGreaterThan(5);
    for (const [x, y, k, turn] of l.relics!) for (const o of k === Relic.Gate ? [-3, 2] : [0]) expect(l.tiles[(Math.floor(y) + (turn % 2 ? o : 0)) * l.w + Math.floor(x) + (turn % 2 ? 0 : o)]).toBe(T.Prop);
    expect(l.relics!.filter((q) => q[2] === Relic.Gate).length).toBeGreaterThan(2); expect(l.relics!.some((q) => q[2] === Relic.Head)).toBe(true);
    // Vom Forum kommt man zu jedem Startplatz, in jede Ruine und in jeden Raum der Häuser, notfalls über Schutt und durch Bäume
    const f = spread(l.w, l.h, [Math.floor(l.h / 2) * l.w + Math.floor(l.w / 2)], Int16Array.from(l.tiles, (t) => (t === T.Rubble || t === T.Tree ? 200 : solid(t) ? -1 : 10)));
    for (const [x, y] of l.starts) expect(f[Math.floor(y) * l.w + Math.floor(x)]).toBeLessThan(300);
    let shut = 0; l.tiles.forEach((t, c) => { if (t === T.Open && deco[c] === Floor.Room && f[c] >= 1e9) shut++; }); expect(shut).toBe(0);
  }
}, 20_000);

test("Erst das Herdfeuer, dann die Burg: außerhalb des Umkreises wird nicht gebaut", () => {
  const g = game(1, 0), h = g.heroes[0], s = g.land.spots[0], [x, y] = g.land.sockets[0]; Object.assign(h, { x: s.x + 1.4, y: s.y + 0.4 });
  const before = [...h.goods]; g.input(0, { c: "build", k: kind("bow"), x: s.x + 2, y: s.y }); run(g, 2); expect(g.builds.size).toBe(0);
  g.input(0, { c: "build", k: 0, x, y }); run(g, 6); expect(g.builds.size).toBe(1); expect(h.goods[0]).toBeGreaterThanOrEqual(before[0]); // das erste ist umsonst
  place(g, "bow", s); expect(g.domain(s.x, s.y)).toBe(0); expect(g.domain(s.x + DOMAIN + 20, s.y)).not.toBe(0);
  const fire = [...g.builds.values()][0]; g.input(0, { c: "sell", id: fire.id }); expect(g.builds.has(fire.id)).toBe(true);
});

test("Jede Ruine hilft auf ihre Art", () => {
  expect(RUINS.length).toBe(8);
  const boost = (g: AlteMauern, b: object) => (g as unknown as { boost(b: object): { dmg: number; range: number } }).boost(b), cost = (g: AlteMauern, s: { x: number; y: number }) => (g as unknown as { priceFactor(h: object, k: number, x: number, y: number): number }).priceFactor(g.heroes[0], kind("bow"), Math.floor(s.x), Math.floor(s.y));
  const a = game(1, 0), tower = settle(a, TURM); expect(boost(a, place(a, "bow", tower.s)).range).toBeGreaterThan(1.2);
  const b = game(1, 0), temple = settle(b, TEMPEL); expect(boost(b, place(b, "rune", temple.s)).dmg).toBeCloseTo(1.4); expect(boost(b, place(b, "bow", temple.s)).dmg).toBe(1);
  const c = game(1, 0), smith = settle(c, SCHMIEDE); expect(cost(c, smith.s)).toBe(0.8);
  const d = game(1, 0); settle(d, ARCHIV); const gold = d.heroes[0].goods[0]; d.input(0, { c: "tech", n: 0 }); expect(d.heroes[0].tech[0]).toBe(1); expect(gold - d.heroes[0].goods[0]).toBe(45);
});

test("Gegner sind verschieden: Panzer gegen Pfeile, Geister gehen über Mauern, Schlick teilt sich", () => {
  const soft = (k: number, way: "pfeil" | "wucht" | "magie") => DEFS.mobs[k].soft?.[way] ?? 1;
  expect(soft(BEETLE, "pfeil")).toBeLessThan(soft(BEETLE, "wucht")); expect(soft(GHOST, "magie")).toBeGreaterThan(soft(GHOST, "pfeil")); expect(DEFS.mobs[GHOST].fly).toBe(true);
  const g = game(1, 0), { s } = settle(g, TEMPEL); g.heroes[0].out = 99; const m = g.spawn(SLIME, s.x + 2, s.y + 2, 0.01, 1, 1); place(g, "bow", s); run(g, 3);
  expect(g.mobs.has(m.id)).toBe(false); expect(g.heroes[0].kills + g.mobs.size).toBeGreaterThan(1);
});

test("Kisten liegen in leeren Ruinen, der Siedler schießt selbst, und wer fällt, steht wieder auf", () => {
  const g = game(2, 0); settle(g, TURM); const n = g.land.spots.findIndex((s) => s.kind === TEMPEL), s = g.land.spots[n], h = g.heroes[1], before = h.goods[0];
  Object.assign(h, { x: s.x, y: s.y }); run(g, 0.3); expect(h.goods[0]).toBeGreaterThan(before); const after = h.goods[0]; run(g, 0.5); expect(h.goods[0]).toBe(after);
  const m = g.spawn(SLIME, s.x + BOW.range - 0.5, s.y, 20, 1, 1), hp = m.hp; run(g, 1.2); expect(m.hp).toBeLessThan(hp);
  Object.assign(h, { hp: 0.1, safe: 0, x: m.x, y: m.y }); run(g, 1.5); expect(h.out).toBeGreaterThan(0); g.mobs.delete(m.id); run(g, 11); expect(h.out).toBe(0); expect(h.hp).toBe(3);
});

test("Ohne Herdfeuer ist Schluss, und wer keins baut, bekommt eins", () => {
  const g = game(1, 0); run(g, 70); expect([...g.builds.values()].filter((b) => b.k === 0).length).toBe(1);
  for (const b of [...g.builds.values()]) g.remove(b); run(g, 1); expect(g.over && !g.win).toBe(true);
});

test("Unsinnige Eingaben schaden nicht", () => {
  const g = game(2, 0); settle(g, TURM); const bad = [null, NaN, "x", -1e9, 1e9, {}, [], undefined, true];
  for (const c of ["go", "build", "up", "sell", "tech", "trade", "gift", "run", "stop", "tap", "", 5]) for (const v of bad) for (const w of bad) g.input(0, { c, x: v, y: w, k: w, id: v, n: v, a: w, b: v, to: v, g: w, all: v } as Record<string, unknown>);
  for (const v of bad) g.input(0, { x: v, y: v } as Record<string, unknown>); g.input(9, { c: "run" }); run(g, 2);
  const h = g.heroes[0]; expect(Number.isFinite(h.x + h.y) && h.x > 0 && h.x < g.land.w && h.goods.every((q) => Number.isFinite(q) && q >= 0)).toBe(true); expect(g.land.tiles.every((t) => t >= T.Open && t <= T.Prop)).toBe(true);
});

const won: boolean[] = [];
for (const st of STYLES) test(`Computer spielen ${st.name} zu Ende`, () => {
  let worst = 0;
  for (const n of [1, 4]) { const g = game(n, 3, 17, { map: st.id, hard: "leicht", waves: "9" }); while (!g.over && g.time < 1000) { const t = performance.now(); g.step(); g.snapshot(); worst = Math.max(worst, performance.now() - t); } expect(g.over).toBe(true); won.push(g.win); }
  expect(worst).toBeLessThan(150);
}, 30_000);
test("und gewinnen auf leicht meistens", () => { expect(won.length).toBe(6); expect(won.filter(Boolean).length).toBeGreaterThanOrEqual(3); });
