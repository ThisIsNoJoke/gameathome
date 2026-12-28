// Mauern, Tore, Besatzung, Handel, Fraktionen und Wege
import { expect, test } from "bun:test";
import { BUILDINGS, FACTIONS, PATHS, SHOT, TECHS, UNITS, buildCost, classMod, modsOf, pathsFor, techCost, unitAge, unitCost, type UnitType } from "../src/games/winterreich/defs";
import { GameHost } from "../src/games/winterreich/host";
import { Game } from "../src/games/winterreich/sim";

const run = (g: Game, sec: number, until = () => false) => { for (let i = 0; i < sec * 10 && !until(); i++) g.step(); };
/** Offenes Feld in der Kartenmitte, Spieler 0 steht in einem geschlossenen Ring aus Mauern mit einem Tor */
function fort(gate = true) {
  const g = new Game([0, 1].map((i) => ({ name: "P" + i, team: i, color: i, bot: 0 as const, faction: 0 })), 11, 2, 1);
  const c = Math.floor(g.map.size / 2), s = g.map.size;
  for (const n of [...g.nodes]) if (Math.abs(n.tx - c) < 16 && Math.abs(n.ty - c) < 16) (g as unknown as { removeNode(n: unknown): void }).removeNode(n);
  for (let y = c - 16; y < c + 16; y++) for (let x = c - 16; x < c + 16; x++) { g.map.terrain[y * s + x] = 0; g.block[y * s + x] = 0; }
  for (let k = -5; k <= 5; k++) for (const [x, y] of [[k, -5], [k, 5], [-5, k], [5, k]]) if (!g.occ[(c + y) * s + c + x] && !(gate && y === 5 && (k === 0 || k === 1))) g.addBuilding("wall", 0, c + x, c + y, 1);
  if (gate) g.addBuilding("gate", 0, c, c + 5, 1);
  return { g, c };
}

test("Mauern halten Feinde draußen, das Tor lässt nur eigene Leute durch", () => {
  const { g, c } = fort();
  const mine = g.addUnit("scout", 0, c + 0.5, c + 0.5), foe = g.addUnit("scout", 1, c + 0.5, c + 10.5);
  g.command(0, { c: "move", ids: [mine.id], x: c + 0.5, y: c + 10.5, force: true });
  g.command(1, { c: "move", ids: [foe.id], x: c + 0.5, y: c + 0.5, force: true });
  run(g, 15);
  expect(mine.y).toBeGreaterThan(c + 8);
  expect(foe.x < c - 5 || foe.x >= c + 6 || foe.y < c - 5 || foe.y >= c + 6).toBe(true);
});

test("Angreifer schlagen eine Bresche, Rammböcke sind dabei viel schneller", () => {
  const time = (t: UnitType) => {
    const { g, c } = fort();
    const tower = g.addBuilding("house", 0, c, c, 1);
    const ids = Array.from({ length: 4 }, (_, i) => g.addUnit(t, 1, c - 3 + i * 2, c + 11.5).id);
    g.command(1, { c: "target", ids, id: tower.id });
    const walls = () => g.buildings.filter((b) => b.t === "wall" || b.t === "gate").length, all = walls();
    run(g, 400, () => walls() < all);
    expect(walls()).toBeLessThan(all);
    const t0 = g.time;
    run(g, 600, () => !g.building(tower.id));
    expect(g.building(tower.id)).toBeUndefined();
    return t0;
  };
  expect(time("ram")).toBeLessThan(time("spear"));
}, 30_000);

test("Mauern bauen: Linie, Lücken bei Bäumen, Tor ersetzt Mauerstücke, Ausbau verstärkt alles", () => {
  const { g, c } = fort(false);
  Object.assign(g.players[0], { food: 9000, wood: 9000, gold: 9000, age: 3 });
  for (const e of g.explored) e.fill(1);
  const v = g.addUnit("villager", 0, c + 1.5, c + 1.5), wall = g.buildings.find((b) => b.t === "wall" && b.tx === c && b.ty === c + 5)!;
  const wood = g.players[0].wood;
  g.command(0, { c: "wall", ids: [v.id], x0: c - 3, y0: c - 2, x1: c + 3, y1: c - 2 });
  expect(g.players[0].wood).toBe(wood - 7 * buildCost("wall", g.players[0].mod).wood!);
  run(g, 60, () => g.buildings.every((b) => b.prog >= 1));
  expect(g.buildings.filter((b) => b.prog < 1).map((b) => [b.t, b.x - c, b.y - c, b.prog, v.x - c, v.y - c, v.order])).toEqual([]);
  g.command(0, { c: "place", ids: [v.id], b: "gate", x: c, y: c + 5 });
  expect(g.ents.has(wall.id)).toBe(false);
  run(g, 60, () => g.buildings.every((b) => b.prog >= 1));
  const w = g.buildings.find((b) => b.t === "wall")!;
  g.command(0, { c: "tech", id: w.id, k: "walls" });
  run(g, TECHS.walls.levels[0].time + 5);
  expect(w.mhp).toBeCloseTo(BUILDINGS.wall.hp * g.might(0) * 3, 3);
  expect(w.hp).toBeCloseTo(w.mhp, 3);
});

test("Turm nimmt Besatzung auf und lässt sie wieder heraus", () => {
  const { g, c } = fort();
  const t = g.addBuilding("tower", 0, c - 2, c - 2, 1), us = Array.from({ length: 7 }, (_, i) => g.addUnit("archer", 0, c - 3 + i, c + 2));
  g.command(0, { c: "target", ids: us.map((u) => u.id), id: t.id });
  run(g, 12);
  expect(us.filter((u) => u.inside === t.id).length).toBe(BUILDINGS.tower.hold!);
  g.command(0, { c: "eject", id: t.id });
  expect(us.every((u) => !u.inside && Math.abs(u.x - c) < 5 && Math.abs(u.y - c) < 5)).toBe(true);
});

test("Händler bringen Gold, Heiler heilen, der Markt tauscht", () => {
  const { g, c } = fort(false), p = g.players[0];
  const m = g.addBuilding("market", 0, c - 4, c - 4, 1), far = g.addBuilding("market", 0, c + 9, c + 9, 1);
  for (const b of [...g.buildings]) if (b.t === "wall") g.command(0, { c: "del", id: b.id });
  p.gold = p.wood = p.food = 1000;
  const cart = g.addUnit("trader", 0, m.x + 2, m.y + 2);
  g.command(0, { c: "target", ids: [cart.id], id: far.id });
  run(g, 60);
  expect(p.gold).toBeGreaterThan(1000);
  p.gold = 1000; p.food = 1000;
  g.command(0, { c: "trade", r: "food", buy: false });
  expect([p.food, p.gold]).toEqual([900, 1075]);
  expect(g.rates.food).toBeLessThan(100);
  const hurt = g.addUnit("sword", 0, c, c + 2); hurt.hp = 10;
  g.addUnit("healer", 0, c + 1, c + 3);
  run(g, 25);
  expect(hurt.hp).toBeGreaterThan(40);
});

test("Fraktionen haben Stärken und Schwächen, jede Epoche bietet drei Richtungen", () => {
  FACTIONS.forEach((f, i) => {
    expect(f.good.length).toBeGreaterThan(0); expect(f.bad.length).toBeGreaterThan(0);
    for (const age of [2, 3, 4, 5]) {
      const w = pathsFor(age, i).map((k) => PATHS[k].way);
      expect(w.slice(0, 3)).toEqual(["war", "eco", "fort"]);
      expect(w.includes("own")).toBe(age === 3);
    }
  });
  const rome = modsOf(0, []), carthage = FACTIONS.findIndex((f) => f.name === "Karthager");
  expect(unitCost("knight", rome).gold!).toBeGreaterThan(UNITS.knight.cost.gold!);
  expect(classMod(rome, "hp", "spear")).toBeGreaterThan(1);
  expect(techCost("weapons", 0, modsOf(1, ["athen"])).food).toBe(Math.round(120 * 0.8 * 0.75));
  expect([unitAge("elephant", carthage), unitAge("elephant", 0)]).toEqual([3, 4]);
});

test("Aufstieg übernimmt die gewählte Richtung, fremde Wege gelten nicht", () => {
  const g = new Game([0, 1].map((i) => ({ name: "P" + i, team: i, color: i, bot: 0 as const, faction: 0 })), 5, 2);
  const p = g.players[0], tc = g.buildings[0], up = (path: string) => { p.food = p.wood = p.gold = 5000; g.command(0, { c: "tech", id: tc.id, k: "age", path: path as "legion" }); run(g, 80); };
  up("mykene"); expect([p.age, p.path.join()]).toEqual([2, "mykene"]);
  up("furor"); // gehört den Germanen
  expect([p.age, p.path.join()]).toEqual([3, "mykene,legion"]);
  expect(p.mod.fort).toBeCloseTo(0.7); expect(p.mod.train).toBeCloseTo(1.25);
});

test("Fraktion in der Lobby wählen", () => {
  const h = new GameHost("TEST");
  h.join("a", "A", false, () => {}); h.join("b", "B", false, () => {});
  h.receive("a", JSON.stringify({ t: "bot+" }));
  h.receive("b", JSON.stringify({ t: "me", faction: 3 }));
  h.receive("a", JSON.stringify({ t: "faction", i: 2, f: 5 }));
  h.receive("a", JSON.stringify({ t: "faction", i: 1, f: 0 })); // Mitspieler wählen selbst
  h.receive("b", JSON.stringify({ t: "me", faction: 99 }));
  expect([h.seats[1].faction, h.seats[2].faction]).toEqual([3, 5]);
  h.start(3);
  expect(h.game!.players.map((p) => p.faction).slice(1)).toEqual([3, 5]);
});

test("Wer alle Dorfbewohner verliert und nichts mehr hat, bekommt einen neuen", () => {
  const { g } = fort(false), p = g.players[0];
  for (const u of g.units.filter((q) => q.o === 0)) (g as unknown as { kill(u: unknown, by: number): void }).kill(u, -1);
  p.food = 0;
  run(g, 45);
  expect(g.units.filter((u) => u.o === 0).map((u) => u.t)).toEqual(["villager"]);
});

/** Kampf in der Kartenmitte */
function field() {
  const { g, c } = fort(false);
  return { g, c, p: g.players[0] };
}
const shots = (g: Game, sec: number) => { const l: number[] = []; for (let i = 0; i < sec * 10; i++) { g.events = []; g.step(); for (const e of g.events) if (e.d[0] === "shot") l.push(Number(e.d[5])); } return l; };

test("Feuerpfeile setzen Ziele in Brand, Pfeilhagel trifft mehrere", () => {
  const { g, c, p } = field();
  for (let i = 0; i < 4; i++) g.addUnit("archer", 0, c - 1 + i * 0.6, c);
  const foes = [0, 1, 2, 3].map((i) => g.addUnit("ram", 1, c - 1 + i * 0.7, c + 4));
  expect(shots(g, 3).every((k) => !(k & SHOT.fire))).toBe(true);
  expect(foes.some((u) => u.burn > 0)).toBe(false);
  const plain = shots(g, 4).length;
  p.fire = 1; p.volley = 2;
  for (const u of g.units) if (u.o === 1) u.hp = 500;
  const hot = shots(g, 4);
  expect(hot.length).toBeGreaterThan(plain * 1.8);
  expect(hot.some((k) => (k & SHOT.fire) && !(k & SHOT.stone))).toBe(true);
  expect(g.units.some((u) => u.o === 1 && u.burn > 0)).toBe(true);
});

test("Brandgeschosse lassen Gebäude weiterbrennen, Reparieren löscht", () => {
  const { g, c, p } = field();
  p.blaze = 1;
  const h = g.addBuilding("house", 1, c, c + 3, 1), cat = g.addUnit("catapult", 0, c, c - 3);
  g.command(0, { c: "target", ids: [cat.id], id: h.id });
  run(g, 30, () => h.burn > 0);
  expect(h.burn).toBeGreaterThan(0);
  g.units = g.units.filter((u) => u !== cat);
  const before = h.hp; run(g, 3);
  expect(h.hp).toBeLessThan(before);
  run(g, 60); const out = h.hp; run(g, 5);
  expect([h.burn, h.hp]).toEqual([0, out]);
});

test("Burgbau verstärkt alle Burgen in zwei Stufen", () => {
  const { g, c, p } = field(), k = g.addBuilding("castle", 0, c, c, 1), hp = [k.hp];
  p.age = 5;
  for (let i = 1; i <= 2; i++) { p.food = p.wood = p.gold = 5000; g.command(0, { c: "tech", id: k.id, k: "castles" }); run(g, 70); expect(p.castles).toBe(i); hp.push(k.hp); }
  expect(hp[1]).toBeGreaterThan(hp[0]); expect(hp[2]).toBeGreaterThan(hp[1]);
});
