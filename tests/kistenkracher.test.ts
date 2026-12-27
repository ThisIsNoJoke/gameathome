import { expect, test } from "bun:test";
import type { Level, Seat } from "../src/kit/rooms";
import { buildArena, DIRS, rng } from "../src/games/kistenkracher/arena";
import { Kistenkracher, ROUND_SECONDS, TICK_RATE } from "../src/games/kistenkracher/engine";

const seats = (n: number, bot: Level = 2): Seat[] => Array.from({ length: n }, (_, i) => ({ pid: bot ? null : "p" + i, name: "P" + i, color: i, team: 0, bot, on: true, offAt: 0 }));
const run = (g: Kistenkracher, s: number) => { for (let i = 0; i < s * TICK_RATE; i++) g.step(); };

/** Leeres Feld mit einem Menschen bei (3, 3) zum Ausprobieren */
function lab(): Kistenkracher {
  const g = new Kistenkracher(seats(2, 0), { map: "gitter", wins: "3" }, rng(5));
  run(g, 3.1);
  g.arena.grid = g.arena.grid.map((c, i) => { const x = i % g.arena.w, y = Math.floor(i / g.arena.w); return !x || !y || x === g.arena.w - 1 || y === g.arena.h - 1 ? "#" : c === "#" ? "#" : " "; });
  Object.assign(g.players[0], { x: 3, y: 3 }); Object.assign(g.players[1], { x: 13, y: 9 });
  return g;
}

test("Spielfelder: alles ist erreichbar, Startplätze lassen eine Flucht zu", () => {
  for (const kind of ["labyrinth", "gitter", "hallen"]) for (const n of [2, 4, 6, 8]) for (let seed = 1; seed < 80; seed++) {
    const a = buildArena(kind, n, seed), seen = new Set([a.spawns[0].y * a.w + a.spawns[0].x]);
    for (const c of seen) for (const [dx, dy] of DIRS) { const q = c + dx + dy * a.w; if (a.grid[q] !== "#") seen.add(q); }
    expect(a.grid.filter((c) => c !== "#").length).toBe(seen.size);
    expect([a.w, a.h]).toEqual(n > 4 ? [23, 15] : [19, 13]);
    expect(a.spawns.length).toBe(n);
    expect(a.grid.includes("x") && a.grid.includes("o")).toBe(true);
    for (const s of a.spawns) expect(DIRS.some(([dx, dy]) => a.grid[(s.y + dy) * a.w + s.x + dx] === " ")).toBe(true);
  }
});

test("Rollkisten lassen sich schieben, feste nicht", () => {
  const g = lab(), at = (x: number, y: number) => g.at(x, y);
  g.arena.grid[at(5, 3)] = "o"; g.arena.grid[at(3, 5)] = "x"; g.arena.grid[at(8, 3)] = "x";
  g.input(0, { x: 1, y: 0 }); run(g, 2.5);
  expect(g.arena.grid[at(7, 3)]).toBe("o"); // bis vor die feste Kiste
  expect(g.players[0].x).toBeCloseTo(6, 1);
  Object.assign(g.players[0], { x: 3, y: 3 });
  g.input(0, { x: 0, y: 1 }); run(g, 1.5);
  expect(g.arena.grid[at(3, 5)]).toBe("x");
  expect(g.players[0].y).toBeCloseTo(4, 1);
});

test("Jede Bombe wirkt anders", () => {
  const g = lab(), c = g.at(5, 5), cells = (kind: 0 | 1 | 2 | 3 | 4 | 5) => g.blast({ kind, range: 2 }, c);
  g.arena.grid[g.at(6, 5)] = "x"; g.arena.grid[g.at(8, 5)] = "x";
  expect(cells(0)).toContain(g.at(6, 5));
  expect(cells(0)).not.toContain(g.at(7, 5));
  expect(cells(4)).toContain(g.at(8, 5)); // Bohrbombe geht durch
  expect(cells(1).length).toBeGreaterThanOrEqual(cells(0).length);
  // Frost friert ein, tötet nicht, lässt Kisten stehen
  const p = g.players[0];
  Object.assign(p, { x: 5, y: 5, special: 2, ammo: 3 });
  g.input(0, { x: 0, y: 0, b: 1 }); run(g, 1.6);
  expect(p.alive && p.frozen > 0).toBe(true);
  expect(g.arena.grid[g.at(6, 5)] as string).toBe("x");
  // Fernzünder wartet auf den zweiten Druck
  Object.assign(p, { frozen: 0, special: 5, ammo: 1, x: 1, y: 1 });
  g.input(0, { b: 1 }); run(g, 4);
  expect(g.bombs.length).toBe(1);
  Object.assign(p, { x: 11, y: 1 });
  g.input(0, { b: 1 }); run(g, 0.2);
  expect(g.bombs.length).toBe(0);
  // Rollbombe läuft bis zum Hindernis
  Object.assign(p, { x: 1, y: 1, special: 3, ammo: 1, dir: 0 });
  g.input(0, { b: 1 }); run(g, 1);
  expect(Math.round(g.bombs[0].x)).toBeGreaterThan(6);
});

test("Eigene Bombe erwischt einen, Schild rettet einmal, Kettenreaktion", () => {
  const g = lab(), p = g.players[0];
  p.shield = true; p.bombs = 2;
  g.input(0, { a: 1 }); run(g, 1);
  Object.assign(p, { x: 4, y: 3 }); g.input(0, { a: 1 }); run(g, 1.6);
  expect(g.bombs.length).toBe(0); // zweite Bombe ging mit hoch
  expect([p.alive, p.shield] as boolean[]).toEqual([true, false]);
  run(g, 1.5); g.input(0, { a: 1 }); run(g, 2.6);
  expect(p.alive as boolean).toBe(false);
  expect(g.winner).toBe(1);
});

test("Computer spielen ganze Partien zu Ende und sprengen sich selten selbst", () => {
  let selfAll = 0, all = 0;
  for (const [n, map] of [[6, "labyrinth"], [8, "gitter"], [3, "hallen"]] as const) {
    const g = new Kistenkracher(seats(n, 3), { map, wins: "3" }, rng(n * 77));
    let t = 0, self = 0, deaths = 0;
    while (!g.over && t++ < TICK_RATE * 60 * 40) {
      g.step();
      for (const e of (g.snapshot() as { ev: (string | number)[][] }).ev) if (e[0] === "die") { deaths++; if (e[1] === e[2]) self++; }
      for (const p of g.players) if (p.alive && g.phase === "play") expect(g.arena.grid[g.cellOf(p)]).toBe(" ");
      expect(g.time).toBeLessThan(ROUND_SECONDS + 60);
    }
    expect(g.over).toBe(true);
    console.log(map, n, "Runden", g.round, "Minuten", (t / TICK_RATE / 60).toFixed(1), "Tode", deaths, "selbst", self);
    selfAll += self; all += deaths;
  }
  expect(selfAll / all).toBeLessThan(0.4);
}, 30_000);

test("Unsinnige Eingaben schaden nicht", () => {
  const g = lab();
  for (const m of [{}, { x: NaN }, { x: "a", y: {} }, { x: 1e9, y: -1e9, a: 1, b: 1 }, { a: "1" }]) { g.input(0, m as Record<string, unknown>); run(g, 0.2); }
  expect(Number.isFinite(g.players[0].x + g.players[0].y)).toBe(true);
});
