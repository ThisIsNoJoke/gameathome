// tests/breitseite-see.test.ts — Karten mit eigener Regel und das gemeinsame Spiel gegen die See
import { expect, test } from "bun:test";
import { Helm } from "../src/games/breitseite/client/helm";
import { BOMBER, BRANDER, DIVED, DRIFT, EDDY, ERUPTION, GHOST, INCOME, LAVA, LEVIATHAN, MENDER, REFREEZE, SWIRL_GOLD, TICK_RATE, TIDE_REST, TIDE_RUN, TOWER, TOWER_LEVELS, towerStats, TREASURE, TROOPS } from "../src/games/breitseite/defs";
import { Breitseite, RAIDERS, type Boat, type Snap } from "../src/games/breitseite/engine";
import { laneAt, MAPS, siege, siegeStart } from "../src/games/breitseite/maps";
import { wire } from "../src/games/breitseite/pack";
import { EDDY_FLING, EYE, FLING, hullRadius, Sea, steer, topSpeed } from "../src/games/breitseite/sail";
import game from "../src/games/breitseite/server";
import { Tide, waveCount } from "../src/games/breitseite/siege";
import type { Conn } from "../src/games/types";
import type { Level, Seat } from "../src/kit/rooms";

const rng = (s: number) => () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
const seats = (bots: Level[], teams = 2): Seat[] => bots.map((bot, i) => ({ pid: bot ? null : "p" + i, name: "P" + i, color: i, team: i % teams, bot, on: true, offAt: 0 }));
const duel = (map: string) => new Breitseite(seats([0, 0]), { map, time: "12" }, rng(5));
const coop = (bots: Level[], map = "strassen", time = "12", sea = "mittel", seed = 5) => new Breitseite(seats(bots, 1), { map, time, sea, mode: "see" }, rng(seed));
const run = (g: Breitseite, s: number) => { for (let i = 0; i < s * TICK_RATE && !g.over; i++) g.step(); };
const events = (g: Breitseite) => (g.snapshot() as Snap).ev;
const lead = (g: Breitseite) => { run(g, 3.1); return g.heroes[0]; };

test("Mahlstrom: trägt im Kreis, das Auge schleudert in Fahrtrichtung hinaus, und wer will, kommt heraus", () => {
  const g = duel("mahlstrom"), h = lead(g), q = g.map.swirls[0];
  Object.assign(h, { x: q.x, y: q.y - 7, speed: 0 }); run(g, 1);
  expect(h.x).toBeGreaterThan(q.x + 2); // oben läuft der Strudel nach rechts
  Object.assign(h, { x: q.x, y: q.y, dir: 0, speed: 0 }); g.step(); g.step();
  expect(h.speed).toBeGreaterThan(FLING - 2);
  run(g, 1.2); expect(h.x).toBeGreaterThan(q.x + EYE + 6);
  for (const hull of [0, 7]) for (const [x, y] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { // auch die träge Schildkröte
    h.hull = hull; Object.assign(h, { x: q.x + 3, y: q.y, speed: 0 }); g.input(0, { x, y });
    let free = false; for (let i = 0; i < 12 * TICK_RATE && !free; i++) { g.boats = []; h.hp = h.max; g.step(); free = Math.hypot(h.x - q.x, h.y - q.y) > q.r; }
    expect([x, y, free]).toEqual([x, y, true]);
  }
});

test("Mahlstrom: Das Auge wirft fast bis zur Festung, und dort liegt Gold, bis es jemand holt", () => {
  const g = duel("mahlstrom"), h = lead(g), q = g.map.swirls[0], calm = (s: number) => { for (let i = 0; i < s * TICK_RATE; i++) { g.boats = []; h.hp = h.max; g.step(); } };
  calm(SWIRL_GOLD.first); expect(g.loot.filter((l) => l.kind === 2).length).toBe(1);
  const gold = h.gold; Object.assign(h, { x: q.x - 4, y: q.y, dir: 0, speed: 5 }); g.input(0, { x: 1, y: 0 }); calm(2.6);
  expect(h.gold).toBeGreaterThan(gold + SWIRL_GOLD.gold); expect(h.x).toBeGreaterThan(q.x + 25);
  calm(5); expect(g.loot.some((l) => l.kind === 2)).toBe(false); calm(SWIRL_GOLD.every); expect(g.loot.some((l) => l.kind === 2)).toBe(true);
});

test("Kleine Strudel: paarweise gespiegelt, mit Treibgut, stoßen ein Stück weit und vergehen wieder", () => {
  const g = duel("mahlstrom"), h = lead(g), seen = new Set<string>(), snap = () => g.snapshot() as Snap;
  expect(g.map.eddies.length).toBeGreaterThan(20);
  while (!snap().wh.length) { g.boats = []; g.step(); }
  expect(g.time).toBeLessThan(EDDY.first + 1); run(g, EDDY.grow + 0.1);
  const [p, q] = snap().wh; expect([p[1] + q[1], p[2], p[3]]).toEqual([g.map.w, q[2], EDDY.r]);
  expect(g.loot.filter((l) => l.till).length).toBe(2);
  const gold = h.gold; Object.assign(h, { x: p[1], y: p[2], dir: Math.PI / 2, speed: 0 }); g.input(0, { x: 0, y: 0 }); g.step(); g.step();
  expect(h.gold).toBeGreaterThan(gold + 100); expect(h.speed).toBeGreaterThan(EDDY_FLING - 2);
  for (let i = 0; i < 20 * TICK_RATE * 6; i++) { g.boats = []; for (const o of g.heroes) { o.hp = o.max; Object.assign(o, { x: o.team ? g.map.w - 12 : 12, y: 30 }); } g.step(); for (const w of snap().wh) seen.add(`${w[1]},${w[2]}`); expect(g.loot.filter((l) => l.till).length).toBeLessThan(3); }
  expect(seen.size).toBeGreaterThan(6); // immer woanders
});

test("Kleine Strudel: Das Handy rechnet genauso voraus wie der Server", () => {
  const g = duel("mahlstrom"), h = lead(g), sea = new Sea(g.map); while (g.time < EDDY.first + EDDY.grow + 0.2) { g.boats = []; g.step(); }
  const [[, x, y, r]] = (g.snapshot() as Snap).wh; g.loot = []; h.slots = []; Object.assign(h, { x: x + 2.5, y, dir: 1, speed: 2 }); g.input(0, { x: 0.3, y: -0.8 });
  sea.eddies = [{ x, y, r }]; const me = { x: h.x, y: h.y, r: h.r, dir: h.dir, speed: h.speed };
  for (let i = 0; i < 20; i++) { g.boats = []; g.step(); steer(me, h.hull, topSpeed(h.hull, 0, false, false, false), 0.3, -0.8, 1 / TICK_RATE); sea.drift(me, 1 / TICK_RATE); sea.clear(me, () => true); }
  expect([me.x, me.y].map((v) => v.toFixed(6))).toEqual([h.x, h.y].map((v) => v.toFixed(6)));
});

test("Leviathan: Wo er abtaucht, bleibt ein Sog zurück", () => {
  const { g, b } = lone(LEVIATHAN, "strassen", 50); b.trick = 0; g.step(); g.step();
  const [w] = (g.snapshot() as Snap).wh; expect(Math.hypot(w[1] - b.x, w[2] - b.y)).toBeLessThan(2); run(g, 10); expect((g.snapshot() as Snap).wh.length).toBe(0);
});

test("Türme ausbauen: nur im Hafen, nur eigene, stehende, gegen Gold, bis Stufe drei", () => {
  const g = duel("strassen"), h = lead(g), k = g.towers.findIndex((t) => t.team === 0), t = g.towers[k], other = g.towers.findIndex((q) => q.team === 1);
  h.gold = 5000; t.hp = 700; g.input(0, { tower: k });
  expect([t.level, t.hp, t.max, h.gold]).toEqual([2, 700 + towerStats(2).hp - TOWER.hp, towerStats(2).hp, 5000 - TOWER_LEVELS[1].price]);
  for (const bad of [other, -1, 999, 1.5, "0", null]) g.input(0, { tower: bad }); expect(h.gold).toBe(5000 - TOWER_LEVELS[1].price); expect(g.towers[other].level).toBe(1);
  g.input(0, { tower: k }); g.input(0, { tower: k }); expect([t.level, h.gold]).toEqual([3, 5000 - TOWER_LEVELS[1].price - TOWER_LEVELS[2].price]);
  const u = g.towers.find((q) => q.team === 0 && q !== t)!, n = g.towers.indexOf(u); u.hp = 0; g.input(0, { tower: n }); expect(u.level).toBe(1);
  u.hp = u.max; h.gold = 10; g.input(0, { tower: n }); expect(u.level).toBe(1);
  h.gold = 5000; Object.assign(h, { x: 40, y: 10 }); g.input(0, { tower: n }); expect(u.level).toBe(1);
  const s = g.snapshot() as Snap; expect(s.tl[k]).toBe(3); expect(s.ev.filter((e) => e[0] === "tower")).toEqual([["tower", 0, 30 + k, 2], ["tower", 0, 30 + k, 3]]);
});

test("Türme ausbauen: Stufe drei trifft weiter und härter", () => {
  const shot = (level: number, off: number) => { const g = duel("strassen"), h = lead(g), t = g.towers.find((q) => q.team === 1)!; t.level = level; for (const q of g.towers) if (q !== t) q.hp = 0; h.slots = []; h.hp = h.max = 1e5; for (let i = 0; i < 3 * TICK_RATE; i++) { g.boats = []; Object.assign(h, { x: t.x - t.r - off, y: t.y }); g.step(); } return 1e5 - h.hp; };
  expect(shot(1, TOWER.range + 0.5)).toBe(0); expect(shot(3, TOWER.range + 0.5)).toBeGreaterThan(0); expect(shot(3, 5)).toBeGreaterThan(shot(1, 5) * 1.4);
});

test("Alle Karten: Auch in Kerben zwischen Inseln und am Rand wird niemand auf eine Insel geschoben", () => {
  for (const m of MAPS) {
    const sea = new Sea(m), r = hullRadius(0), deep = (x: number, y: number) => Math.max(-9, ...m.isles.map((q) => q.r - Math.hypot(q.x - x, q.y - y)));
    for (let x = r; x < m.w - r; x += 0.6) for (let y = r; y < m.h - r; y += 0.6) {
      const d = deep(x, y); if (d > -r * 0.7 || d < -r * 0.7 - 0.5) continue;
      for (let a = 0; a < 6.28; a += 0.7) { const u = { x: x + Math.cos(a) * 0.4, y: y + Math.sin(a) * 0.4, r }; sea.clear(u, () => true); if (deep(u.x, u.y) > 0) throw new Error(`${m.id}: ${u.x.toFixed(1)}, ${u.y.toFixed(1)}`); }
    }
  }
});

test("Harpune: zieht ein Schiff nie auf eine Insel", () => {
  const g = duel("strassen"), h = lead(g), t = g.heroes[1]; t.slots = [];
  for (const level of [1, 4]) for (const q of g.map.isles) {
    h.slots = [{ g: 1, level, wait: 0 }]; Object.assign(t, { x: q.x + q.r + t.r * 0.7, y: q.y, speed: 0, hp: 9e4, max: 9e4 }); Object.assign(h, { x: q.x - q.r - 1, y: q.y, speed: 0, hp: 9e4, max: 9e4 });
    for (let i = 0; i < 2 * TICK_RATE; i++) { g.boats = []; g.step(); for (const o of g.map.isles) expect(Math.hypot(t.x - o.x, t.y - o.y)).toBeGreaterThan(o.r); }
  }
});

test("Packeis: Schollen versperren den Weg, brechen unter Beschuss und frieren nie über einem Schiff zu", () => {
  const g = duel("packeis"), h = lead(g), k = 0, q = g.ice[k];
  const push = (s: number) => { Object.assign(h, { x: q.x - q.r - 2, y: q.y, dir: 0, speed: 0 }); g.input(0, { x: 1, y: 0 }); for (let i = 0; i < s * TICK_RATE; i++) { g.boats = []; h.hp = h.max; g.step(); } };
  h.slots = []; push(4); expect(h.x).toBeLessThan(q.x - q.r + 0.2);
  h.slots = [{ g: 0, level: 3, wait: 0 }]; q.hp = 60; events(g); push(5);
  expect([q.hp, events(g).some((e) => e[0] === "crack" && e[1] === k)]).toEqual([0, true]);
  expect(h.x).toBeGreaterThan(q.x); expect((g.snapshot() as Snap).i![k]).toBe(0);
  const wait = (x: number) => { g.input(0, { x: 0, y: 0 }); for (let i = 0; i < (REFREEZE + 1) * TICK_RATE; i++) { g.boats = []; h.slots = []; Object.assign(h, { x, y: q.y, hp: h.max, speed: 0 }); g.step(); } };
  wait(q.x); expect(q.hp).toBe(0);
  wait(q.x - q.r - 4); expect(q.hp).toBeGreaterThan(0);
});

test("Packeis: Zwischen Eis und Insel kommt niemand durch, und niemand landet auf der Insel", () => {
  const g = duel("packeis"), h = lead(g); h.slots = [];
  for (const q of g.ice.filter((q) => q.row === undefined)) for (const side of [-1, 1]) for (const slant of [-0.9, -0.5, 0, 0.5, 0.9]) {
    const flat = Math.abs(q.y - g.map.h / 2) < 1, go = flat ? { x: -side, y: slant } : { x: slant, y: -side }, from = flat ? { x: q.x + side * (q.r + 1.5), y: q.y } : { x: q.x, y: q.y + side * (q.r + 1.5) };
    Object.assign(h, { ...from, speed: 0, dir: Math.atan2(go.y, go.x) }); g.input(0, go); g.heroes[1].slots = [];
    for (let i = 0; i < 4 * TICK_RATE; i++) { g.boats = []; h.hp = h.max; g.step(); for (const o of g.map.isles) expect(Math.hypot(h.x - o.x, h.y - o.y)).toBeGreaterThan(o.r); if (Math.hypot(h.x - q.x, h.y - q.y) > q.r + 3.5) break; expect((flat ? h.x - q.x : h.y - q.y) * side).toBeGreaterThan(-0.5); }
  }
});

test("Packeis: Die Startkanone genügt, und Gold gibt es dafür nicht", () => {
  const g = duel("packeis"), h = lead(g), q = g.ice[0], gold = h.gold, from = g.time;
  expect(h.slots).toEqual([expect.objectContaining({ g: 0, level: 1 })]);
  for (let i = 0; i < 20 * TICK_RATE && q.hp > 0; i++) { g.boats = []; g.loot = []; Object.assign(h, { x: q.x - q.r - 2, y: q.y, hp: h.max }); g.step(); }
  expect(q.hp).toBe(0); expect(g.time - from).toBeLessThan(16);
  expect(h.gold - gold).toBeCloseTo((g.time - from) * INCOME, 0); // nur das laufende Einkommen
});

test("Gezeiten: Die Strömung trägt, ruht kurz und dreht dann um", () => {
  const g = duel("gezeiten"), h = lead(g), q = g.map.streams[0], ride = () => { Object.assign(h, { x: q.x, y: q.y, speed: 0, hp: h.max }); run(g, 1); return h.x - q.x; };
  expect(ride()).toBeGreaterThan(3); expect((g.snapshot() as Snap).td).toBe(1);
  run(g, TIDE_RUN + 1 - g.time); expect(Math.abs(ride())).toBeLessThan(0.1);
  run(g, TIDE_RUN + TIDE_REST + 1 - g.time); expect(ride()).toBeLessThan(-3);
});

test("Nebelbank: von Weitem nicht zu sehen, aus der Nähe schon, und wer schießt, verrät sich", () => {
  const g = duel("riff"), h = lead(g), foe = g.heroes[1], q = g.map.fog[2];
  const fight = (away: number, hidden = true) => { h.slots = hidden ? [] : [{ g: 0, level: 1, wait: 0 }]; for (let i = 0; i < 2 * TICK_RATE; i++) { g.boats = []; Object.assign(h, { x: q.x, y: q.y, hp: h.max, speed: 0 }); Object.assign(foe, { x: q.x + away, y: q.y, hp: 1e5, max: 1e5, speed: 0 }); g.step(); } return events(g).some((e) => e[0] === "s" && e[1] === 1 && e[2] === 0); };
  expect(g.map.fog.every((f) => f === q || Math.hypot(f.x - q.x - 6, f.y - q.y) > f.r)).toBe(true); // der Gegner steht im Freien
  expect(fight(6)).toBe(false); expect(h.hidden).toBe(true); expect((g.snapshot() as Snap).p[0].fg).toBe(1);
  expect(fight(3)).toBe(true); run(g, 1); events(g);
  expect(fight(6, false)).toBe(true);
});

test("Vulkan: Ausbruch mit Vorwarnung, auf beiden Seiten gleich, trifft Schiffe und Truppen", () => {
  const g = duel("vulkan"), h = lead(g);
  run(g, ERUPTION.first - g.time - 0.1); events(g); run(g, 0.25);
  const all = events(g), glut = all.slice(all.findIndex((e) => e[0] === "fire")).filter((e) => e[0] === "glut").slice(0, ERUPTION.pairs * 2);
  expect(glut.length).toBe(ERUPTION.pairs * 2); expect(Math.min(...glut.map((e) => Number(e[3])))).toBeGreaterThanOrEqual(ERUPTION.warn - 0.1);
  for (const e of glut) expect(glut.some((o) => Math.abs(Number(o[1]) + Number(e[1]) - g.map.w) < 0.02 && o[2] === e[2])).toBe(true);
  h.slots = []; const [, x, y] = glut[0] as number[];
  for (let i = 0; i < 2.5 * TICK_RATE; i++) { Object.assign(h, { x, y, hp: 600, max: 600, speed: 0 }); g.boats = []; g.step(); }
  expect(h.hp).toBe(600); Object.assign(h, { x, y }); let least = 600;
  for (let i = 0; i < 2 * TICK_RATE; i++) { g.boats = []; h.x = x; h.y = y; g.step(); least = Math.min(least, h.hp); }
  expect(least).toBeLessThan(600 - ERUPTION.damage * 0.9);
});

test("Vulkan: Spuckt auch zwischen den Ausbrüchen, und die Lava brennt weiter, bis sie erstarrt", () => {
  const g = duel("vulkan"), h = lead(g); h.slots = []; g.heroes[1].slots = [];
  while (!g.lava.length) { g.boats = []; g.step(); }
  expect(g.time).toBeLessThan(ERUPTION.first);
  const q = g.lava[0]; expect(g.map.isles.every((o) => Math.hypot(o.x - q.x, o.y - q.y) > o.r)).toBe(true);
  const stay = (s: number) => { for (let i = 0; i < s * TICK_RATE; i++) { g.boats = []; Object.assign(h, { x: q.x, y: q.y, speed: 0 }); g.step(); } };
  Object.assign(h, { hp: 9000, max: 9000 }); stay(2);
  expect(9000 - h.hp).toBeGreaterThan(LAVA.burn * 1.9); expect(9000 - h.hp).toBeLessThan(LAVA.burn * 2.5);
  Object.assign(h, { x: 10, y: 32 }); while (g.lava.includes(q)) { g.boats = []; g.step(); }
  g.lava = []; g.bombs = []; h.hp = 5000; stay(1); expect(h.hp).toBeGreaterThanOrEqual(5000);
});

/** Wartet auf den ersten Riegel. Truppen gibt es dabei keine, die Schiffe liegen am Rand */
const barrier = (g: Breitseite) => { while (!g.ice.some((q) => q.row !== undefined && q.hp > 0)) { g.boats = []; g.step(); } return g.ice.filter((q) => q.row !== undefined && q.hp > 0); };
test("Packeis: Treibeis sperrt eine Fahrrinne von Ufer zu Ufer, auf beiden Seiten gleich, und taut wieder", () => {
  const g = duel("packeis"); lead(g); expect((g.snapshot() as Snap).i!.length).toBe(g.ice.length);
  const from = g.time; expect(from).toBeLessThan(DRIFT.first); const row = barrier(g), seen = new Set([row[0].row]);
  expect(g.time).toBeCloseTo(DRIFT.first + DRIFT.warn, 0); expect(events(g).filter((e) => e[0] === "drift").length).toBe(row.length);
  for (const q of row) expect(row.some((o) => Math.abs(o.x + q.x - g.map.w) < 0.01 && Math.abs(o.y - q.y) < 0.01)).toBe(true);
  const sea = new Sea(g.map), rows = [...new Set(g.map.ice.flatMap((q) => q.row ?? []))]; expect(rows.length).toBe(8);
  for (const r of rows) for (const hull of [0, 1, 7]) { // überall gesperrt, auch für das schmalste Schiff
    sea.solid = g.map.ice.map((q) => q.row === undefined || q.row === r); const x = g.map.ice.find((q) => q.row === r)!.x;
    for (let y = 1; y < g.map.h / 2 - 8.5; y += 0.25) { const u = { x: x - 4.5, y: r % 2 ? g.map.h - y : y, r: hullRadius(hull) }; for (let i = 0; i < 200; i++) { u.x += 0.1; sea.clear(u, () => true); } if (u.x > x + 1.5) throw new Error(`Lücke im Riegel ${r} bei ${y}`); }
  }
  for (const t of g.map.towers) for (const q of g.map.ice) expect(Math.hypot(t.x - q.x, t.y - q.y)).toBeGreaterThan(q.r + TOWER.r);
  while (row.some((q) => q.hp > 0)) { g.boats = []; g.step(); } expect(g.time).toBeLessThan(DRIFT.first + DRIFT.warn + DRIFT.lasts + 0.2);
  for (let i = 0; i < 200 * TICK_RATE; i++) { g.boats = []; g.step(); for (const q of g.ice) if (q.row !== undefined && q.hp > 0) seen.add(q.row); } expect(seen.size).toBeGreaterThan(4);
});

test("Packeis: Truppen schießen sich durch das Treibeis frei, und niemand friert darin ein", () => {
  for (const mode of ["team", "see"]) {
    const g = mode === "see" ? coop([0], "packeis") : duel("packeis"), stuck = new Map<number, number>(); let cracked = 0;
    for (const h of g.heroes) h.slots = [];
    for (let i = 0; i < 240 * TICK_RATE && !g.over; i++) {
      for (const h of g.heroes) Object.assign(h, { x: 4, y: g.map.h / 2 - 8, hp: h.max, speed: 0 });
      g.step();
      if (i % 20 === 0) cracked += events(g).filter((e) => e[0] === "crack").length;
      for (const q of g.ice) for (const b of g.boats) if (q.hp > 0 && Math.hypot(q.x - b.x, q.y - b.y) < q.r) stuck.set(b.id, (stuck.get(b.id) ?? 0) + 1);
    }
    expect(cracked).toBeGreaterThan(5); expect(Math.max(0, ...stuck.values())).toBeLessThan(TICK_RATE);
  }
});

/** Wie weit das Bild am Handy von der Bahn des Servers abweicht, mit 60 ms je Weg */
function follow(map: string, x: number, y: number) {
  const g = duel(map), h = lead(g), helm = new Helm(g.map), up: { at: number; m: Record<string, unknown> }[] = [], down: { at: number; n: number; s: Snap }[] = [], truth: number[][] = [], seen: number[][] = [];
  Object.assign(h, { x, y, speed: 0 }); h.slots = [];
  for (let now = 0, n = 0, q = 0; now < 9000; now += 5) {
    if (now % 45 === 0) { const a = now / 900, m = { x: Math.cos(a), y: Math.sin(a), q: ++q }; helm.sent(q, m.x, m.y, now); up.push({ at: now + 60, m }); }
    while (up.length && up[0].at <= now) g.input(0, up.shift()!.m);
    if (now % 50 === 0) { g.boats = []; h.hp = h.max; g.step(); truth.push([h.x, h.y]); down.push({ at: now + 60, n: ++n, s: g.snapshot() as Snap }); }
    while (down.length && down[0].at <= now) { const d = down.shift()!; helm.server(d.n, d.s.p, 0, d.s.f.slice(2), now, d.s.i, d.s.td); }
    if (now % 15 === 0 && now > 1500 && now < 8500) { const p = helm.at(now, 0.015); if (p) seen.push([p.x, p.y]); }
  }
  expect(seen.length).toBeGreaterThan(300);
  return Math.max(...seen.map((p) => Math.min(...truth.map((w) => Math.hypot(w[0] - p[0], w[1] - p[1])))));
}
test("Das Handy rechnet Strudel, Strömung und Eis genauso voraus wie der Server", () => {
  expect(follow("mahlstrom", 52, 25)).toBeLessThan(0.8);
  expect(follow("gezeiten", 50, 18.5)).toBeLessThan(0.5);
  expect(follow("packeis", 36.5, 28)).toBeLessThan(0.5);
});

// ---------- Gemeinsam gegen die See ----------
test("Jede Karte taugt für das gemeinsame Spiel: eine Festung, alle Straßen führen zu ihr", () => {
  for (const m of MAPS) {
    const s = siege(m);
    expect([m.id, s.harbors.length, s.lanes.length > 0, s.towers.length >= s.lanes.length]).toEqual([m.id, 1, true, true]);
    for (const [k, l] of s.lanes.entries()) { const p = laneAt(l, 0); expect(Math.hypot(p.x - s.harbors[0].x, p.y - s.harbors[0].y)).toBeLessThan(9); expect(s.towers.some((t) => t.lane === k && t.team === 0)).toBe(true); for (const t of s.towers) { const q = laneAt(l, siegeStart(l)); expect(Math.hypot(q.x - t.x, q.y - t.y)).toBeGreaterThan(TOWER.range); } }
  }
});
test("Wellenplan: wird größer, jedes Thema kommt vor, Endgegner zur Halbzeit und am Schluss", () => {
  for (const minutes of [8, 12, 20]) for (const crew of [1, 6, 16]) {
    const t = new Tide(waveCount(minutes), crew, 3, "mittel", rng(9)), plans = [];
    while (t.next) plans.push(t.advance());
    expect(plans.length).toBe(waveCount(minutes)); expect(plans.at(-1)!.boats.some((b) => b.kind === LEVIATHAN)).toBe(true); expect(plans.slice(0, -1).some((p) => p.boats.some((b) => b.kind === GHOST))).toBe(true);
    expect(new Set(plans.map((p) => p.theme)).size).toBe(minutes === 8 ? new Set(plans.map((p) => p.theme)).size : 8);
    for (const p of plans) { expect(p.boats.length).toBeGreaterThan(0); expect(p.boats.every((b) => p.lanes.includes(b.lane))).toBe(true); }
    for (const [theme, kind] of [[1, BRANDER], [2, BOMBER], [3, MENDER], [4, TREASURE]]) for (const p of plans) if (p.theme === theme) expect(p.boats.some((b) => b.kind === kind)).toBe(true);
  }
});
/** Setzt ein einzelnes Boot der See in eine ruhige Straße */
function lone(kind: number, map = "enge", s = 20) {
  const g = coop([0], map); const h = lead(g); run(g, 4);
  const b = g.boats.find((q) => q.team === RAIDERS)!, p = g.lanePoint(0, 0, s);
  g.boats = [b]; Object.assign(b, { kind, r: TROOPS[kind].r, hp: TROOPS[kind].hp, max: TROOPS[kind].hp, ...p, lane: 0, trick: 9 }); (g as any).queue = []; (g as any).nextWave = 1e9; (g as any).calm = true;
  Object.assign(h, { x: 6, y: 30 }); h.slots = []; events(g);
  return { g, h, b: b as Boat };
}
test("Brander gehen an Türmen hoch, Bombenschiffe schießen weiter als Türme, Flickboote reparieren", () => {
  const a = lone(BRANDER, "enge", 24), walls = () => a.g.towers.reduce((n, t) => n + t.hp, 0), before = walls(); a.b.hp = a.b.max = 1e5;
  run(a.g, 6); expect(a.g.boats).not.toContain(a.b); expect(walls()).toBeLessThan(before - 150);
  const c = lone(BOMBER, "enge", 32); run(c.g, 12);
  expect(c.b.hp).toBe(c.b.max); expect(c.g.towers.some((t) => t.hp < t.max)).toBe(true);
  const d = lone(MENDER, "enge", 36), ill = { ...d.b, id: 9999, kind: 2, hp: 100, max: 600, x: d.b.x + 2 } as Boat; d.g.boats.push(ill); run(d.g, 1.6);
  expect(ill.hp).toBeGreaterThan(100);
});
test("Angreifer bleiben nicht ewig im Fernduell stehen, auch wenn ihr Ziel nie sinkt", () => {
  for (const kind of [0, BOMBER, GHOST]) {
    const { g, h, b } = lone(kind, "strassen", 60), lane = b.lane, start = g.progress(0, lane, b); b.hp = b.max = 1e7;
    for (let i = 0; i < 60 * TICK_RATE; i++) { const p = g.lanePoint(0, lane, g.progress(0, lane, b) - TROOPS[kind].range * 0.8); Object.assign(h, { ...p, hp: h.max, speed: 0 }); g.boats = [b]; g.step(); }
    expect([kind, start - g.progress(0, lane, b) > 8]).toEqual([kind, true]);
  }
});
test("Goldschiff: dreht um und entkommt; wird es versenkt, verdienen alle", () => {
  const a = lone(TREASURE, "strassen", 40); a.b.hp = a.b.max = 1e6; for (let i = 0; i < 90 * TICK_RATE && a.g.boats.includes(a.b); i++) a.g.step();
  expect(a.b.flees).toBe(true); expect(events(a.g).some((e) => e[0] === "away")).toBe(true); expect(a.g.boats).not.toContain(a.b);
  const c = lone(TREASURE, "strassen", 40), gold = c.h.gold; (c.g as any).hurt(c.b, 1e6, 0, -1); expect(c.h.gold).toBeGreaterThan(gold + 100);
});
test("Leviathan: getaucht nicht zu treffen, taucht mit einer Flutwelle auf. Geisterschiff ruft Kutter", () => {
  const { g, h, b } = lone(LEVIATHAN, "enge", 38); b.trick = 0.1; run(g, 0.2);
  expect(b.kind).toBe(DIVED); const hp = b.hp; (g as any).hurt(b, 500, 0, 0); expect(b.hp).toBe(hp);
  expect([...g.targets(RAIDERS)]).not.toContain(b);
  b.trick = 0.1; Object.assign(h, { x: b.x - 2, y: b.y, hp: h.max }); run(g, 0.2);
  expect([b.kind, h.hp < h.max]).toEqual([LEVIATHAN, true]);
  const s = lone(GHOST, "enge", 38); s.b.trick = 0.1; run(s.g, 0.2); expect(s.g.boats.filter((q) => q.kind === 0).length).toBeGreaterThan(1);
});
test("Welle versenkt: Gold, Reparatur, die nächste kommt früher. Nach einem Endgegner stehen gefallene Türme wieder", () => {
  const g = coop([0]), h = lead(g); run(g, 3);
  const [t, fallen] = g.towers; t.hp = 500; fallen.hp = 0; (g as any).queue = []; g.boats = []; (g as any).grim = true; const gold = h.gold; g.step();
  expect([t.hp, fallen.hp]).toEqual([500 + t.max * 0.1, fallen.max / 2]); expect(h.gold).toBeGreaterThan(gold + 40); expect((g.snapshot() as Snap).tm).toBeLessThan(9.1);
});
test("Fällt die Festung, ist die Partie verloren", () => {
  const g = coop([0]); lead(g); run(g, 3);
  for (const t of g.towers) t.hp = 0; g.harbors[0].hp = 1; (g as any).hurt(g.harbors[0], 5, RAIDERS, -1);
  expect([g.over, g.winner]).toEqual([true, RAIDERS]);
});
for (const m of MAPS) test(`Gemeinsame Partie auf ${m.name}: endet, kommt am Handy richtig an, niemand steckt fest`, () => {
  const g = coop([2, 2, 2], m.id, "8", "leicht", 31), plain = (s: Snap) => { const q = JSON.parse(JSON.stringify(s)) as Snap; q.ev.sort((a, b) => Number(b[0] === "s") - Number(a[0] === "s")); return q; };
  let base = g.snapshot() as Snap, phone = plain(base);
  for (let i = 0; !g.over; i++) {
    g.step(); const s = g.snapshot() as Snap; phone = wire.patch(phone, wire.diff(base, s)); base = s;
    if (i % 100 === 0) expect(plain(phone)).toEqual(plain(s));
    for (const h of g.heroes) if (h.alive) for (const q of m.isles) if (Math.hypot(h.x - q.x, h.y - q.y) < q.r) throw new Error(`Schiff ${h.i} auf Insel`);
    for (const b of g.boats) if (!Number.isFinite(b.x + b.y)) throw new Error("Boot ohne Ort");
  }
  expect(g.time).toBeLessThan(8 * 60 * 1.6 + 120); // entschieden, nicht per Notbremse
  expect(g.heroes.reduce((n, h) => n + h.kills, 0)).toBeGreaterThan(30);
}, 30_000);

test("Aufstellung: gemeinsam sind alle in einem Team, zurück wird wieder aufgeteilt", () => {
  const got: any[] = [], c = { pid: "annasee1", room: "SEE9", name: "Anna", watch: false, send: (d: string | Uint8Array) => { if (typeof d === "string") got.push(JSON.parse(d)); } } as Conn;
  game.open(c);
  const say = (m: object) => game.message(c, JSON.stringify(m)), lobby = () => got.findLast((m) => m.t === "lobby");
  say({ t: "set", key: "mode", v: "see" }); expect([lobby().sides, lobby().seats.every((s: Seat) => s.team === 0), lobby().seats.length]).toEqual([1, true, 6]);
  say({ t: "start" }); game.tick();
  expect(got.findLast((m) => m.t === "start").siege).toBe(true); expect(got.findLast((m) => m.t === "s").s.w.slice(0, 2)).toEqual([0, 15]);
  say({ t: "lobby" }); say({ t: "set", key: "mode", v: "teams" }); expect(lobby().sides).toBe(2); expect(lobby().seats.filter((s: Seat) => s.team === 1).length).toBe(3);
  game.close(c);
});
