import { expect, test } from "bun:test";
import type { Level, Seat } from "../src/kit/rooms";
import { GEAR, gearPrice, gearValue, HULLS, START_GOLD, TICK_RATE, TOWER } from "../src/games/breitseite/defs";
import { Breitseite, HARBOR_ID, type Snap } from "../src/games/breitseite/engine";
import { laneAt, laneProgress, MAPS } from "../src/games/breitseite/maps";
import game from "../src/games/breitseite/server";

const rng = (s: number) => () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
const seats = (bots: Level[]): Seat[] => bots.map((bot, i) => ({ pid: bot ? null : "p" + i, name: "P" + i, color: i, team: i % 2, bot, on: true, offAt: 0 }));
const make = (bots: Level[] = [0, 0], map = "strassen", time = "12") => new Breitseite(seats(bots), { map, time }, rng(5));
const run = (g: Breitseite, s: number) => { for (let i = 0; i < s * TICK_RATE && !g.over; i++) g.step(); };
const events = (g: Breitseite) => (g.snapshot() as Snap).ev;

test("Karten: gespiegelt fair, Fahrrinnen frei von Inseln und Türmen, Türme erreichbar", () => {
  for (const m of MAPS) {
    expect(m.towers.filter((t) => t.team === 0).length).toBe(m.towers.filter((t) => t.team === 1).length);
    for (const q of m.isles) expect(m.isles.some((o) => Math.abs(o.x - (m.w - q.x)) < 0.01 && o.y === q.y && o.r === q.r)).toBe(true);
    m.lanes.forEach((l, k) => {
      for (let s = 0; s <= l.length; s += 0.5) {
        const p = laneAt(l, s);
        for (const q of m.isles) expect([m.id, k, s, Math.hypot(p.x - q.x, p.y - q.y) > q.r + 1.5]).toEqual([m.id, k, s, true]);
        for (const t of m.towers) expect([m.id, k, s, Math.hypot(p.x - t.x, p.y - t.y) > TOWER.r + 0.7]).toEqual([m.id, k, s, true]);
        expect(Math.abs(laneProgress(l, p.x, p.y) - s)).toBeLessThan(0.01);
      }
      for (const t of m.towers.filter((q) => q.lane === k)) { const p = laneAt(l, laneProgress(l, t.x, t.y)); expect(Math.hypot(p.x - t.x, p.y - t.y)).toBeLessThan(4.5); }
    });
    for (const p of m.loot) for (const q of m.isles) expect(Math.hypot(p.x - q.x, p.y - q.y)).toBeGreaterThan(q.r + 0.7);
  }
});

test("Truppen segeln ständig in jeder Straße und treffen sich in der Mitte", () => {
  const g = make();
  run(g, 30);
  for (const lane of [0, 1, 2]) for (const team of [0, 1]) expect(g.boats.filter((b) => b.lane === lane && b.team === team).length).toBeGreaterThan(2);
  run(g, 60);
  expect(g.boats.some((b) => b.hp < b.max)).toBe(true);
  expect(g.boats.every((b) => b.x >= 0 && b.x <= g.map.w && Number.isFinite(b.y))).toBe(true);
});

test("Heldenschiff fährt, schießt ohne Zutun und verdient am Versenken", () => {
  const g = make();
  run(g, 3.1);
  const h = g.heroes[0], x = h.x;
  g.input(0, { x: 1, y: 0 }); run(g, 2);
  expect(h.x - x).toBeGreaterThan(5);
  g.input(0, { x: 0, y: 0 });
  run(g, 8);
  const foe = g.boats.find((b) => b.team === 1)!;
  g.boats = [foe]; Object.assign(foe, { x: 37, y: 17, hp: 5 }); Object.assign(h, { x: 37, y: 21, speed: 0 }); // außer Reichweite aller Türme
  events(g); const gold = h.gold;
  run(g, 1);
  expect(events(g).some((e) => e[0] === "s" && e[1] === 0)).toBe(true);
  expect(g.boats).not.toContain(foe);
  expect(h.gold).toBeGreaterThan(gold + 15);
});

test("Werft: nur im Hafen, Plätze, Stufen, Rumpf und Verkauf", () => {
  const g = make();
  run(g, 3.1);
  const h = g.heroes[0];
  expect(h.gold).toBeGreaterThanOrEqual(START_GOLD);
  h.gold = 10000;
  g.input(0, { gear: 1 }); g.input(0, { gear: 6 });
  expect(h.slots.map((s) => s.g)).toEqual([0, 1, 6]);
  expect(h.max).toBe(HULLS[0].hp + GEAR[6].hp!);
  g.input(0, { gear: 2 });
  expect(h.slots.length).toBe(3); // Schaluppe ist voll
  g.input(0, { gear: 1 }); g.input(0, { gear: 1 }); g.input(0, { gear: 1 });
  expect(h.slots[1].level).toBe(3);
  expect(h.gold).toBe(10000 - gearPrice(1, 1) - gearPrice(1, 2) - gearPrice(1, 3) - gearPrice(6, 1));
  const gold = h.gold;
  g.input(0, { hull: 4 });
  expect([h.hull, h.gold]).toEqual([4, gold - HULLS[4].price]);
  g.input(0, { sell: 1 });
  expect(h.gold).toBe(gold - HULLS[4].price + gearValue(1, 3));
  g.input(0, { sell: 0 });
  expect(h.slots.length).toBe(2); // letzte Waffe bleibt
  Object.assign(h, { x: 50, y: 28 });
  g.input(0, { gear: 3 });
  expect(h.slots.length).toBe(2);
  expect(events(g).filter((e) => e[0] === "no").length).toBe(4);
});

test("Unsinnige Eingaben ändern nichts", () => {
  const g = make();
  run(g, 3.1);
  for (const m of [{ x: "a", y: null }, { x: 1e9, y: -1e9 }, { gear: 99 }, { gear: -1 }, { gear: 1.5 }, { hull: 77 }, { hull: "1" }, { sell: 9 }, { sell: -1 }, {}]) g.input(0, m);
  g.input(9, { x: 1, y: 1 });
  run(g, 1);
  const h = g.heroes[0];
  expect([h.hull, h.slots.length, Number.isFinite(h.x) && Number.isFinite(h.y)]).toEqual([0, 1, true]);
  expect(h.speed).toBeLessThanOrEqual(HULLS[0].speed + 0.01);
});

test("Versenkt: Abschuss, Belohnung, Rückkehr im Hafen", () => {
  const g = make();
  run(g, 3.1);
  const [a, b] = g.heroes;
  Object.assign(a, { x: 50, y: 26 }); Object.assign(b, { x: 54, y: 26, hp: 10 });
  const gold = a.gold;
  run(g, 1);
  expect([b.alive, a.kills, b.deaths]).toEqual([false, 1, 1]);
  expect(a.gold).toBeGreaterThan(gold + 150);
  run(g, 8);
  expect(b.alive && g.docked(b) && b.hp === b.max).toBe(true);
});

test("Zum Hafen: stillhalten, Treffer brechen ab", () => {
  const g = make();
  run(g, 3.1);
  const h = g.heroes[0], away = () => Object.assign(h, { x: 37, y: 18.5, speed: 0 });
  away(); g.input(0, { x: 0, y: 0, b: 1 }); run(g, 3.3);
  expect(g.docked(h)).toBe(true);
  away(); g.input(0, { x: 0, y: 0, b: 1 }); run(g, 1);
  Object.assign(g.heroes[1], { x: 41, y: 18.5 }); run(g, 3);
  expect(g.docked(h)).toBe(false);
});

test("Festung ist geschützt, bis eine Straße frei ist; fällt sie, ist Schluss", () => {
  const g = make();
  run(g, 3.1);
  const f = g.harbors[1], h = g.heroes[0];
  Object.assign(g.heroes[1], { x: 50, y: 50 });
  Object.assign(h, { x: f.x - 7, y: f.y - 3, hp: 1e6, max: 1e6 });
  const alone = () => { for (let i = 0; i < 40 && !g.over; i++) { g.boats = []; g.step(); } }; // ohne Truppen dazwischen
  f.hp = 20; alone();
  expect([f.hp, g.over]).toEqual([20, false]);
  for (const t of g.towers) if (t.team === 1 && t.lane === 0) t.hp = 0;
  h.hp = 1e6; Object.assign(h, { x: f.x - 7, y: f.y - 3 }); alone();
  expect([g.over, g.winner]).toEqual([true, 0]);
  expect((g.snapshot() as Snap).f[1]).toBe(0);
});

for (const m of MAPS) test(`Ganze Partie auf ${m.name}: endet, niemand steckt in Inseln, der Stärkere gewinnt`, () => {
  const g = new Breitseite(seats([3, 1, 3, 1, 3, 1]), { map: m.id, time: "12" }, rng(77));
  let shots = 0, bought = 0;
  while (!g.over) {
    g.step();
    for (const e of events(g)) { if (e[0] === "s" && Number(e[1]) < HARBOR_ID) shots++; if (e[0] === "buy" || e[0] === "hull") bought++; }
    for (const h of g.heroes) if (h.alive) for (const q of m.isles) if (Math.hypot(h.x - q.x, h.y - q.y) < q.r) throw new Error(`Schiff ${h.i} auf Insel`);
    if (g.boats.length > 160) throw new Error("zu viele Truppen");
  }
  expect(g.winner).toBe(0);
  expect(shots).toBeGreaterThan(300);
  expect(bought).toBeGreaterThan(10);
});

test("Über den Raum: beitreten, starten, einkaufen", () => {
  const got: any[] = [], c = { pid: "pid1", room: "SEE1", name: "Ina", watch: false, send: (d: string | Uint8Array) => { got.push(JSON.parse(d as string)); } };
  game.open(c); game.message(c, JSON.stringify({ t: "start" }));
  for (let i = 0; i < 70; i++) game.tick();
  game.message(c, JSON.stringify({ t: "in", gear: 6 })); game.tick();
  const you = got.filter((m) => m.t === "lobby").at(-1).you, last = got.at(-1);
  expect(last.t).toBe("s");
  expect(last.p[you].sl).toEqual([1, 61]);
  game.close(c);
});
