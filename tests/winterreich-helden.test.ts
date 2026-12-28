import { expect, test } from "bun:test";
import { AURAS, FAMILY, HEROES, HERO_REST, PEACE, heroesOf, heroMight, POWERS, POWER_EVERY, UNITS, type UnitType } from "../src/games/winterreich/defs";
import { Game } from "../src/games/winterreich/sim";

function arena(faction = 0) {
  const g = new Game([{ name: "A", team: 0, color: 0, bot: 0, faction }, { name: "B", team: 1, color: 1, bot: 0, faction: 0 }], 11, 2, 1);
  const c = g.map.size / 2, p = g.players[0], tc = g.buildings.find((b) => b.o === 0 && b.t === "tc")!;
  for (const n of [...g.nodes]) if (Math.hypot(n.x - c, n.y - c) < 14) (g as unknown as { removeNode(n: unknown): void }).removeNode(n);
  for (const q of g.players) { q.food = q.wood = q.gold = 9000; q.age = 4; }
  return { g, c, p, tc };
}
const run = (g: Game, sec: number) => { for (let i = 0; i < sec * 10; i++) { g.events = []; g.step(); } };
const call = (g: Game, id: number, n: number) => { g.command(0, { c: "hero", id, n }); run(g, 60); };
/** Held n steht in der Mitte, dazu eigene und fremde Leute */
function duel(n: number, mine: UnitType[] = ["spear", "spear", "sword"], foes: UnitType[] = ["spear", "spear", "sword", "archer"]) {
  const a = arena(), h = a.g.addUnit(heroesOf(0)[n].t, 0, a.c, a.c);
  h.tier = n;
  return { ...a, h, own: mine.map((t, i) => a.g.addUnit(t, 0, a.c - 3, a.c + i)), foe: foes.map((t, i) => a.g.addUnit(t, 1, a.c + 3, a.c - 1 + i)) };
}

test("Jedes Volk hat drei eigene Helden und die Familie, jeder ist vollständig", () => {
  expect(HEROES.length).toBe(6);
  for (let f = 0; f < 6; f++) {
    const l = heroesOf(f);
    expect(l.length).toBe(3 + FAMILY.length);
    expect(l.slice(0, 3).map((h) => h.age)).toEqual([2, 3, 4]);
    for (const h of l) { expect(UNITS[h.t]).toBeDefined(); expect(AURAS[h.aura]).toBeDefined(); expect(POWERS[h.power]).toBeDefined(); expect(heroMight(h)).toBeGreaterThanOrEqual(1); }
  }
  expect(FAMILY.map((h) => h.name)).toEqual(["Friederike", "Christoph", "Julia", "Maximilian", "Clara", "Christoph", "Paulina", "Markus"]);
});

test("Helden brauchen ihre Epoche, es gibt nur einen, nach dem Tod erst nach einer Pause wieder", () => {
  const { g, p, tc } = arena(3);
  p.age = 1; call(g, tc.id, 0); expect(g.heroOf(0)).toBeUndefined();
  p.age = 2; call(g, tc.id, 2); expect(g.heroOf(0)).toBeUndefined();
  const gold = p.gold;
  call(g, tc.id, 0); expect(g.heroOf(0)!.tier).toBe(0); expect(p.gold).toBeLessThan(gold);
  p.age = 4; call(g, tc.id, 2);
  expect(g.units.filter((u) => u.tier >= 0 && u.o === 0).map((u) => u.t)).toEqual(["heroBeast"]);
  g.heroOf(0)!.hp = 0; (g as unknown as { kill(e: unknown, by: number): void }).kill(g.units.find((u) => u.tier >= 0), 1);
  g.command(0, { c: "hero", id: tc.id, n: 1 }); expect(tc.queue.length).toBe(0);
  run(g, HERO_REST + 1); call(g, tc.id, 1); expect(g.heroOf(0)!.tier).toBe(1);
});

test("Abbrechen gibt die Kosten zurück", () => {
  const { g, p, tc } = arena();
  g.command(0, { c: "hero", id: tc.id, n: 0 }); g.command(0, { c: "cancel", id: tc.id, i: 0 });
  expect([p.food, p.gold, tc.queue.length]).toEqual([9000, 9000, 0]);
});

test("Die Aura wirkt nur in der Nähe und nur auf eigene Kämpfer", () => {
  const { g, c, own, foe } = duel(0), far = g.addUnit("spear", 0, c + 13, c);
  run(g, 1);
  expect(own.every((u) => u.aura & AURAS.ward.bit)).toBe(true);
  expect(foe.some((u) => u.aura)).toBe(false);
  expect(far.aura).toBe(0);
});

test("Jede Fähigkeit tut, was sie sagt, und braucht danach Zeit", () => {
  for (let n = 0; n < 11; n++) {
    const { g, p, own, foe } = duel(n), key = heroesOf(0)[n].power;
    g.step();
    for (const u of own) u.hp = u.mhp * 0.4;
    const gold = p.gold, hp = foe.map((u) => u.hp), count = g.units.length;
    p.cap = 80;
    g.command(0, { c: "power" });
    expect(p.powerAt).toBeCloseTo(g.time + (key === "peace" ? PEACE.every : POWER_EVERY), 5);
    const all = (l: typeof own, k: "rage" | "ward" | "weak" | "stun" | "daze") => l.every((u) => u[k] > g.time);
    if (key === "rally") expect(all(own, "rage")).toBe(true);
    if (key === "shield") expect(all(own, "ward")).toBe(true);
    if (key === "fear") expect(all(foe, "weak")).toBe(true);
    if (key === "quake") { expect(all(foe, "stun")).toBe(true); expect(foe.every((u, i) => u.hp < hp[i])).toBe(true); }
    if (key === "chaos") { expect(all(foe, "daze")).toBe(true); const at = foe.map((u) => u.x); run(g, 2); expect(foe.some((u, i) => Math.abs(u.x - at[i]) > 0.5)).toBe(true); }
    if (key === "word") expect(all(foe, "stun")).toBe(true);
    if (key === "riches") expect(p.gold).toBeGreaterThan(gold);
    if (key === "gadget") { expect(g.units.length).toBe(count + 1); expect(UNITS[g.units.at(-1)!.t].siege).toBe(true); }
    if (key === "flurry") expect(foe.some((u, i) => u.hp < hp[i])).toBe(true);
    if (key === "plan") expect(all(own, "rage") && all(own, "ward")).toBe(true);
    const at = p.powerAt; g.command(0, { c: "power" }); expect(p.powerAt).toBe(at);
  }
});

test("Weltfrieden: niemand kämpft, Heere kehren heim, eigene Leute sind geheilt", () => {
  const { g, p, own, foe } = duel(3), start = g.map.starts[1], far = (l: typeof foe) => l.reduce((a, u) => a + Math.hypot(u.x - start.x, u.y - start.y), 0);
  run(g, 1.5);
  for (const u of own) u.hp = u.mhp * 0.3;
  g.command(0, { c: "power" });
  expect([p.candles, g.calm, own.every((u) => u.hp === u.mhp)]).toEqual([1, true, true]);
  const hp = foe.map((u) => u.hp), way = far(foe);
  run(g, POWERS.peace.sec - 2);
  expect(foe.every((u, i) => u.hp >= hp[i])).toBe(true);
  expect(far(foe)).toBeLessThan(way);
  run(g, 3);
  expect(g.calm).toBe(false);
});

test("Vier Kerzen und eine Minute am Leben: Frieden auf Erden", () => {
  const { g, p } = duel(3, [], []);
  p.candles = 3; p.age = 3;
  g.command(0, { c: "power" }); expect(p.candles).toBe(3);
  p.age = 4; g.command(0, { c: "power" });
  expect([p.candles, p.finale, g.calm]).toEqual([4, PEACE.finale, false]);
  run(g, PEACE.finale - 2); expect(g.winner).toBe(-1);
  run(g, 3); expect(g.winner).toBe(0);
});

test("Stirbt Friederike vorher, erlischt eine Kerze und der Sieg ist weg", () => {
  const { g, p, h } = duel(3, [], []);
  p.candles = 3; g.command(0, { c: "power" }); run(g, 5);
  (g as unknown as { hurt(e: unknown, d: number, by: number): void }).hurt(h, 1e6, 1);
  run(g, PEACE.finale + 5);
  expect([p.candles, p.finale, g.winner]).toEqual([3, 0, -1]);
});
