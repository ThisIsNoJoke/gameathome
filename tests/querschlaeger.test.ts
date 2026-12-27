import { expect, test } from "bun:test";
import type { Level, Seat } from "../src/kit/rooms";
import { route } from "../src/games/querschlaeger/bots";
import { Querschlaeger, TANK, TICK_RATE } from "../src/games/querschlaeger/engine";
import { MAPS } from "../src/games/querschlaeger/maps";

const rng = (s: number) => () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
const seats = (bots: Level[]): Seat[] => bots.map((bot, i) => ({ pid: bot ? null : "p" + i, name: "P" + i, color: i, team: i % 2, bot, on: true, offAt: 0 }));
const base = { map: "arena", mode: "punkte", time: "4", friendly: "aus" };
const run = (g: Querschlaeger, s: number) => { for (let i = 0; i < s * TICK_RATE; i++) g.step(); };

test("Karten: gleich groß, dicht, fair, alles erreichbar", () => {
  for (const m of MAPS) {
    expect(m.rows.length).toBe(15);
    for (const r of m.rows) expect([m.id, r.length]).toEqual([m.id, 24]);
    const all = m.rows.join("");
    expect((all.match(/A/g) ?? []).length).toBe(4);
    expect((all.match(/B/g) ?? []).length).toBe(4);
    expect(/^#+$/.test(m.rows[0]) && /^#+$/.test(m.rows[14]) && m.rows.every((r) => r[0] === "#" && r[23] === "#")).toBe(true);
    const g = new Querschlaeger(seats([2, 2]), { ...base, map: m.id }, rng(3)), from = m.rows.flatMap((r) => [...r]).indexOf("A");
    m.rows.flatMap((r) => [...r]).forEach((c, i) => { if ("AB+".includes(c) && i !== from) expect([m.id, i, route(g, from, (q) => q === i).length > 0]).toEqual([m.id, i, true]); });
  }
});

test("Geschosse prallen ab und treffen nach dem Abpraller auch den Schützen", () => {
  const g = new Querschlaeger(seats([0, 0]), base, rng(1));
  run(g, 3.6);
  const t = g.tanks[0];
  Object.assign(t, { x: 3, y: 3.5 }); Object.assign(g.tanks[1], { x: 21, y: 11 });
  g.input(0, { ax: -1, ay: 0, f: 1 }); g.step(); g.input(0, {});
  expect(g.shells.length).toBe(1);
  run(g, 0.3);
  expect(g.shells.length === 0 || g.shells[0].vx > 0).toBe(true);
  run(g, 0.3);
  expect(t.hp).toBe(2);
  // Schräg: Winkel bleibt, nach zwei Abprallern ist Schluss
  const s = { x: 2, y: 13, vx: 5, vy: 5, left: 2 };
  g.advance(s, 0.4);
  expect([s.vx, s.vy, s.left]).toEqual([5, -5, 1]);
});

test("Eigenes Team bleibt heil, außer man stellt es um", () => {
  for (const friendly of ["aus", "an"]) {
    const g = new Querschlaeger(seats([0, 0, 0, 0]), { ...base, friendly }, rng(1));
    run(g, 5.2);
    Object.assign(g.tanks[0], { x: 3, y: 3.5 }); Object.assign(g.tanks[2], { x: 6, y: 3.5 });
    g.input(0, { ax: 1, ay: 0, f: 1 }); g.step(); g.input(0, {}); run(g, 0.5);
    expect(g.tanks[2].hp).toBe(friendly === "an" ? 2 : 3);
  }
});

test("Computer kämpfen auf jeder Karte, niemand steckt in Wänden, beide Seiten haben Chancen", () => {
  const wins = [0, 0];
  for (const m of MAPS) for (const seed of [11, 222]) {
    const g = new Querschlaeger(seats([2, 2, 2, 2, 2, 2]), { ...base, map: m.id }, rng(seed));
    let own = 0, dies = 0;
    while (!g.over) {
      g.step();
      for (const e of (g.snapshot() as { ev: (string | number)[][] }).ev) if (e[0] === "die") { dies++; if (e[1] === e[2]) own++; }
      for (const t of g.tanks) if (t.alive) for (const dx of [-TANK, TANK]) for (const dy of [-TANK, TANK]) expect("#x~").not.toContain(g.cell(t.x + dx * 0.99, t.y + dy * 0.99));
    }
    if (g.winner >= 0) wins[g.winner]++;
    console.log(m.id, g.score.join(":"), "Zeit", g.time.toFixed(0), "Eigentore", own, "von", dies);
    expect(dies).toBeGreaterThan(8);
    expect(own / dies).toBeLessThan(0.3);
  }
  console.log("Siege", wins.join(":"));
}, 30_000);

test("Schwere Computer schlagen leichte", () => {
  let n = 0;
  for (const seed of [5, 6, 7, 8]) { const g = new Querschlaeger(seats([3, 1, 3, 1]), { ...base, map: "hof" }, rng(seed * 99)); while (!g.over) g.step(); if (g.winner === 0) n++; }
  expect(n).toBeGreaterThanOrEqual(3);
}, 30_000);

test("Leben-Modus endet, Unsinn schadet nicht", () => {
  const g = new Querschlaeger(seats([3, 2, 3, 2]), { ...base, mode: "leben", time: "8" }, rng(4));
  while (!g.over) g.step();
  expect(g.time).toBeLessThanOrEqual(481);
  const h = new Querschlaeger(seats([0, 2]), base, rng(4));
  for (const m of [{}, { x: "a", ax: {} }, { x: 1e9, y: NaN, f: 1 }]) { h.input(0, m as Record<string, unknown>); run(h, 2); }
  expect(Number.isFinite(h.tanks[0].x + h.tanks[0].aim)).toBe(true);
});

/** Zwei Menschen auf freier Strecke, der Gegner rechts bei x = 9 */
function duel(shot: number): Querschlaeger {
  const g = new Querschlaeger(seats([0, 0, 0]), base, rng(1));
  run(g, 5.2);
  g.cells.fill("."); // ohne Hindernisse, nur Rand
  for (let i = 0; i < g.cells.length; i++) if (i < g.w || i >= g.cells.length - g.w || i % g.w === 0 || i % g.w === g.w - 1) g.cells[i] = "#";
  Object.assign(g.tanks[0], { x: 4, y: 7.5, shot, ammo: 3 }); Object.assign(g.tanks[1], { x: 9, y: 7.5 }); Object.assign(g.tanks[2], { x: 20, y: 12 });
  g.pads = [];
  return g;
}
const shoot = (g: Querschlaeger, ax = 1, ay = 0) => { g.input(0, { ax, ay, f: 1 }); g.step(); g.input(0, {}); };

test("Rakete: direkter Treffer zählt doppelt, Umstehende einfach, Wände schützen, Holz bricht", () => {
  const g = duel(4);
  Object.assign(g.tanks[2], { x: 9, y: 8.6 }); // Mitspieler des Schützen steht daneben
  g.cells[6 * g.w + 9] = "x";
  shoot(g); run(g, 1.2);
  expect(g.tanks.map((t) => t.hp)).toEqual([3, 1, 3]);
  expect(g.cells[6 * g.w + 9]).toBe(".");
  const h = duel(4);
  h.cells[7 * h.w + 7] = h.cells[6 * h.w + 7] = h.cells[8 * h.w + 7] = "#"; h.tanks[1].x = 8.45;
  shoot(h); run(h, 1.2);
  expect(h.tanks[1].hp).toBe(3);
});

test("Lenkrakete findet einen Gegner abseits der Schussbahn, aber nicht durch Wände", () => {
  const g = duel(5);
  g.tanks[1].y = 10;
  shoot(g); run(g, 2.5);
  expect(g.tanks[1].hp).toBe(2);
  const h = duel(5);
  h.tanks[1].y = 10;
  for (let x = 1; x < h.w - 1; x++) h.cells[9 * h.w + x] = "#";
  shoot(h); run(h, 7);
  expect(h.tanks[1].hp).toBe(3);
  expect(h.shells.length).toBe(0);
});

test("Mine wird erst scharf, schont das eigene Team und lässt sich abschießen", () => {
  const g = duel(6);
  shoot(g); run(g, 0.3);
  expect(g.tanks[0].hp).toBe(3);
  Object.assign(g.tanks[0], { x: 15 }); Object.assign(g.tanks[2], { x: 4, y: 7.5 }); run(g, 1.2);
  expect(g.shells.length).toBe(1);
  Object.assign(g.tanks[2], { x: 20 }); Object.assign(g.tanks[1], { x: 4.5, y: 7.5 }); run(g, 0.1);
  expect([g.tanks[1].hp, g.shells.length]).toEqual([1, 0]);
  const h = duel(6);
  shoot(h); h.tanks[0].x = 15; h.tanks[0].y = 3;
  h.input(1, { ax: -1, ay: 0, f: 1 }); h.step(); h.input(1, {}); run(h, 1.2);
  expect(h.shells.length).toBe(0);
});
