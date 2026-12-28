import { expect, test } from "bun:test";
import { RAVE_SECONDS } from "../src/games/winterreich/defs";
import { Game } from "../src/games/winterreich/sim";

function village(name: string, faction: number, bot: 0 | 3 = 0) {
  const g = new Game([{ name, team: 0, color: 0, bot, faction }, { name: "Gegner", team: 1, color: 1, bot: 0, faction: 0 }], 7);
  const p = g.players[0], s = g.map.starts[0];
  p.food = p.wood = p.gold = 9000;
  for (const [t, x, y] of [["house", 6, 0], ["house", -8, 0], ["barracks", 0, 8], ["tower", 7, 6]] as const) { const q = g.nearestFree(s.x + x, s.y + y); g.addBuilding(t, 0, q.x | 0, q.y | 0, 1); }
  return { g, p, tc: g.buildings.find((b) => b.o === 0 && b.t === "tc")! };
}
const run = (g: Game, sec: number, until = () => false) => { for (let i = 0; i < sec * 10 && !until(); i++) { g.events = []; g.step(); } };
const mine = (g: Game) => g.units.filter((u) => u.o === 0);

test("Agamemnon: erst nichts, nach dem Aufstieg feiert das Dorf bis zum Einsturz", () => {
  const { g, p, tc } = village(" agamemnon", 2);
  run(g, 5);
  expect(p.rave).toBe(0);
  g.command(0, { c: "tech", id: tc.id, k: "age", path: "wirtschaft" as never });
  if (!tc.queue.length) g.command(0, { c: "tech", id: tc.id, k: "age" });
  run(g, 400, () => p.age > 1);
  expect(p.rave).toBeGreaterThan(0);
  const u = mine(g)[0], before = u.order;
  g.command(0, { c: "move", ids: [u.id], x: u.x + 9, y: u.y });
  g.command(0, { c: "train", id: tc.id, u: "villager" });
  expect([u.order, tc.queue.length]).toEqual([before, 0]);
  run(g, RAVE_SECONDS * 0.6);
  expect(p.alive).toBe(true);
  expect(g.buildings.filter((b) => b.o === 0).length).toBeLessThan(5);
  run(g, RAVE_SECONDS * 0.45);
  expect([p.alive, g.winner, mine(g).length]).toEqual([false, 1, 0]);
});

test("Leonidas mit den Griechen: nur noch Krieger, die aber gehorchen", () => {
  const { g, p, tc } = village("Leonidas", 1), old = mine(g)[0].mhp;
  g.addUnit("catapult", 0, tc.x + 5, tc.y);
  run(g, 5);
  p.age = 1;
  g.command(0, { c: "tech", id: tc.id, k: "age" });
  if (!tc.queue.length) tc.queue.push({ tech: "age", left: 0, total: 1 });
  run(g, 400, () => p.age > 1);
  expect(mine(g).map((u) => u.t).filter((t) => t !== "spear")).toEqual(["catapult"]);
  expect(mine(g)[0].mhp).toBeGreaterThan(old);
  const n = mine(g).length;
  g.command(0, { c: "train", id: tc.id, u: "villager" });
  run(g, 60, () => mine(g).length > n);
  expect(mine(g).at(-1)!.t).toBe("spear");
  const anims = new Set<number>();
  for (let i = 0; i < 300; i++) { g.step(); for (const u of mine(g)) anims.add(u.anim); }
  expect([...anims].some((a) => a > 8)).toBe(true);
  const u = mine(g)[0], x = u.x;
  g.command(0, { c: "move", ids: [u.id], x: tc.x + 12, y: tc.y });
  expect(u.order).not.toBe("idle");
  run(g, 3);
  expect(u.x).not.toBe(x);
});

test("Andere Namen, andere Völker und Computer bleiben normal", () => {
  for (const [name, f, bot] of [["Leonidas", 0, 0], ["Agamemnon", 1, 3], ["Markus", 1, 0]] as const) {
    const { g, p, tc } = village(name, f, bot);
    tc.queue.push({ tech: "age", left: 0, total: 1 });
    run(g, 2);
    expect([p.age, p.rave, p.sparta]).toEqual([2, 0, false]);
    expect(mine(g).some((u) => u.t === "villager")).toBe(true);
  }
});
