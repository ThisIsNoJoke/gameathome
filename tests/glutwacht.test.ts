// tests/glutwacht.test.ts — Karte, Regeln, gemeinsames Überleben, Räume und Nachrichten
import { expect, test } from "bun:test";
import { existsSync, readFileSync } from "node:fs";
import { Troop } from "../src/games/glutwacht/bots";
import { BASICS, BEACON, BEASTS, BUILDS, DAY, DRAGON, FIRE, GOODS, LEASH, MIX_MAX, NODE, RECIPES, SIZES, sorts, UPGRADES, type Good, type Size } from "../src/games/glutwacht/defs";
import { Wilds } from "../src/games/glutwacht/engine";
import { Rooms, type HandMsg, type LobbyMsg, type StateMsg } from "../src/games/glutwacht/host";
import { generateMap } from "../src/games/glutwacht/map";
import type { Conn } from "../src/games/types";

const calm = (people = 1, seed = 5) => {
  const w = new Wilds("klein", "rau", seed, people);
  for (let i = 0; i < people; i++) w.join("spieler" + i, "S" + i, i);
  w.beasts.length = 0;
  for (const s of w.sites) s.guarded = true;
  return w;
};
const run = (w: Wilds, seconds: number, each?: () => void) => { for (let i = 0; i < seconds * 20; i++) { each?.(); w.step(); } };

test("Karten: gleich bei gleichem Startwert, Orte liegen frei und genug Rohstoffe", () => {
  for (const size of Object.keys(SIZES) as Size[]) for (let seed = 1; seed <= 6; seed++) {
    const { tiles, beacons } = SIZES[size], m = generateMap(tiles, beacons, seed);
    expect(generateMap(tiles, beacons, seed)).toEqual(m);
    expect(m.sites.filter((s) => s.kind === "beacon").length).toBe(beacons);
    expect(m.sites[0].kind).toBe("camp");
    const taken = new Set(m.nodes.map((n) => n.y * tiles + n.x));
    expect(taken.size).toBe(m.nodes.length);
    for (const s of m.sites) expect(taken.has(Math.floor(s.y) * tiles + Math.floor(s.x))).toBe(false);
    let stone = 0;
    for (let i = 0; i < beacons; i++) stone += BEACON.cost(i).stone ?? 0;
    expect(m.nodes.filter((n) => n.t === 2).length * 6).toBeGreaterThan(stone * 1.5);
    expect(m.nodes.filter((n) => n.t === NODE.clay).length * 5).toBeGreaterThan(25); // genug für Ofen, Turm und Wall
  }
});

test("Hacken füllt den gemeinsamen Vorrat, der Baum fällt und gibt den Weg frei", () => {
  const w = calm(), p = w.players[0], [id] = [...w.nodes].find(([i, n]) => n.t === 0 && !w.solid[i + 1])!;
  p.x = (id % w.size) + 1.5; p.y = Math.floor(id / w.size) + 0.5; p.dir = Math.PI;
  const wood = w.stock.wood;
  expect(w.verb(p)).toBe("Holz hacken");
  w.input(p.pid, { a: true });
  run(w, 2.6, () => { if (!w.nodes.has(id)) w.input(p.pid, {}); });
  expect(w.nodes.has(id)).toBe(false);
  expect(w.solid[id]).toBe(0);
  expect(w.stock.wood).toBe(wood + 4);
  expect(w.flush().gone).toEqual([id]);
});

test("Kälte und Feuer: draußen friert man, am Feuer nicht, ohne Holz geht es aus", () => {
  const w = calm(), p = w.players[0];
  run(w, 5);
  expect(p.warm).toBe(100);
  const fire = w.structures[0];
  fire.fuel = 1;
  run(w, 2);
  expect(fire.fuel).toBe(0);
  p.warm = 1; p.hp = 50;
  run(w, 6);
  expect(p.warm).toBe(0);
  expect(p.hp).toBeLessThan(50);
  p.x = fire.x + 1; p.y = fire.y; w.input(p.pid, { a: true }); run(w, 0.2);
  expect(fire.fuel).toBeGreaterThan(FIRE.perWood - 2);
});

test("Aufdecken: die Karte wächst mit dem Weg und bleibt entdeckt", () => {
  const w = calm();
  run(w, 0.5);
  const first = w.seen;
  expect(first).toBeGreaterThan(100);
  const p = w.players[0];
  p.x += 12;
  run(w, 0.5);
  expect(w.seen).toBeGreaterThan(first + 50);
  expect(w.explored.reduce((a, b) => a + b, 0)).toBe(w.seen);
});

test("Bildschirmgrenze: niemand läuft den anderen davon, wer das Handy weglegt, kommt nach", () => {
  const w = calm(2), [a, b] = w.players;
  w.solid.fill(0); w.nodes.clear();
  run(w, 12, () => { w.input(a.pid, { x: 1 }); w.input(b.pid, { x: -1 }); a.hp = b.hp = 100; });
  const u = (p: typeof a) => (p.x - p.y) * Math.SQRT1_2;
  expect(u(a)).toBeGreaterThan(u(b)); // rechts am Daumen ist rechts im Bild
  expect(u(a) - u(b)).toBeLessThan(LEASH.u * 2 + 0.3);
  w.input(b.pid, {});
  run(w, 14, () => { w.input(a.pid, { y: 1 }); a.hp = b.hp = 100; });
  expect(Math.hypot(a.x - b.x, a.y - b.y)).toBeLessThan(8);
});

test("Am Boden: Mitspieler helfen auf, sonst kostet es eine Glut, ohne Glut ist es vorbei", () => {
  const w = calm(2), [a, b] = w.players, embers = w.embers;
  a.x = b.x + 1; a.y = b.y; a.hp = 0.001; a.food = w.stock.food = 0;
  run(w, 0.1);
  expect(a.down).toBeGreaterThan(0);
  expect(w.verb(b)).toBe("Aufhelfen");
  w.input(b.pid, { a: true });
  run(w, 2.3);
  expect(a.down).toBe(0);
  expect(b.stats.saves).toBe(1);
  expect(w.embers).toBe(embers);
  const fall = () => { for (const p of w.players) { p.hp = 0.001; p.warm = p.food = 0; } w.stock.food = 0; };
  w.input(b.pid, {});
  fall(); run(w, 4);
  expect(w.embers).toBe(embers - 1);
  expect(w.players.every((p) => !p.down)).toBe(true);
  w.embers = 0;
  fall(); run(w, 0.2);
  expect(w.over).toBe("lost");
});

test("Bauen und Verbessern prüfen Vorrat, Platz und Feuer; Palisaden halten nur Tiere auf", () => {
  const w = calm(), p = w.players[0];
  w.stock.wood = 3; p.dir = 0;
  expect(w.build(p.pid, "tower")).not.toBe("");
  expect(w.build(p.pid, "quatsch")).not.toBe("");
  expect(w.build(p.pid, "wall")).toBe("");
  expect(w.stock.wood).toBe(1);
  w.stock.wood = 50;
  const wall = w.structures.at(-1)!;
  expect(w.build(p.pid, "wall")).toBe(""); // vorn ist belegt, also daneben
  for (let i = 0; i < 6; i++) w.build(p.pid, "wall");
  expect(w.build(p.pid, "wall")).toBe("Hier ist kein Platz");
  expect(new Set(w.structures.map((s) => `${s.x},${s.y}`)).size).toBe(w.structures.length);
  run(w, 1.5, () => w.input(p.pid, { x: Math.SQRT1_2, y: Math.SQRT1_2 })); // Karte nach rechts
  expect(p.x).toBeGreaterThan(wall.x);
  w.stock.stone = 40; w.stock.fur = 5;
  expect(w.upgrade(p.pid, "constructor")).not.toBe("");
  p.x = w.sites[0].x + 1; p.y = w.sites[0].y;
  expect(w.upgrade(p.pid, "blade")).toBe("Die Idee fehlt euch noch");
  for (const q of RECIPES) w.known.add(q.id);
  expect(w.upgrade(p.pid, "blade")).toBe("");
  expect(w.up.blade).toBe(1);
  w.stock.iron = 9;
  expect(w.upgrade(p.pid, "blade")).toBe("Nur an einem brennenden Ofen");
  p.x += 15;
  expect(w.upgrade(p.pid, "axe")).toBe("Nur an einem Feuer");
});

test("Rezepte: jedes lässt sich durch Kombinieren finden, und zwar ohne schon Eisen zu brauchen, das es noch nicht gibt", () => {
  const w = calm(), p = w.players[0];
  expect(new Set(RECIPES.map((r) => r.id)).size).toBe(RECIPES.length);
  const reach = new Set<Good>(["wood", "food", "stone", "fur", "clay"]);
  for (const need of ["pick1", "oven"]) expect(sorts(RECIPES.find((r) => r.id === need)!.cost).every((g) => reach.has(g))).toBe(true);
  for (const g of GOODS) w.had.add(g);
  for (const r of RECIPES) { expect(sorts(r.cost).length).toBeLessThanOrEqual(MIX_MAX); w.mix(p.pid, sorts(r.cost)); expect(w.known.has(r.id)).toBe(true); }
});

test("Kombinieren: nur vorhandene Rohstoffe, Hinweis wenn etwas fehlt, kostet nichts", () => {
  const w = calm(), p = w.players[0];
  run(w, 0.1);
  expect(w.mix(p.pid, ["wood", "stone"]).ok).toBe(false); // noch nie Stein gehabt
  expect(w.known.size).toBe(BASICS.length);
  w.stock.stone = 5; w.stock.clay = 5;
  run(w, 0.1);
  const before = { ...w.stock };
  expect(w.mix(p.pid, ["food", "stone"])).toEqual({ ok: false, text: "Daraus wird nichts" });
  expect(w.mix(p.pid, ["stone", "wood"]).text).toBe("Neue Idee: Stachelbarrikade und Steinaxt!");
  expect(w.mix(p.pid, ["wood", "stone"]).text).toStartWith("Das kennt ihr schon");
  expect(w.mix(p.pid, ["clay"]).text).toStartWith("Fast!");
  expect(w.mix(p.pid, ["stone", "clay", "wood"]).text).toBe("Neue Idee: Ofen!");
  expect(w.stock).toEqual(before);
  for (const bad of [null, "wood", [], ["gold"], ["wood", "stone", "clay", "fur"], [{}], ["__proto__"]]) expect(w.mix(p.pid, bad).ok).toBe(false);
});

test("Ofen: Lehm graben, Erz aus dem Fels, Eisen schmelzen, Eisenklingen", () => {
  const w = calm(), p = w.players[0], go = (t: number) => {
    const [id] = [...w.nodes].find(([i, n]) => n.t === t && !w.solid[i + 1])!;
    p.x = (id % w.size) + 1.5; p.y = Math.floor(id / w.size) + 0.5; p.dir = Math.PI; p.hp = p.warm = 100;
    w.input(p.pid, { a: true }); run(w, 2, () => { w.beasts.length = 0; }); w.input(p.pid, {});
  };
  for (const q of RECIPES) w.known.add(q.id);
  go(NODE.clay);
  expect(w.stock.clay).toBeGreaterThan(2);
  go(NODE.mine);
  expect(w.stock.ore).toBe(0);
  w.up.pick = 1;
  go(NODE.mine);
  expect(w.stock.ore).toBeGreaterThan(2);
  Object.assign(w.stock, { wood: 40, stone: 20, clay: 6 });
  p.x = w.sites[0].x + 5; p.y = w.sites[0].y + 1;
  expect(w.build(p.pid, "oven")).toBe("");
  const oven = w.structures.at(-1)!;
  p.x = oven.x - 1; p.y = oven.y;
  expect(w.verb(p)).toBe("Eisen schmelzen");
  const ore = w.stock.ore;
  w.input(p.pid, { a: true }); run(w, 3.2); w.input(p.pid, {});
  expect(w.stock.iron).toBeGreaterThanOrEqual(3);
  expect(w.stock.iron + w.stock.ore).toBe(ore);
  w.up.blade = 1;
  expect(w.upgrade(p.pid, "blade")).toBe("");
  expect(w.stock.iron).toBe(ore - w.stock.ore - UPGRADES.blade[1].cost.iron!);
  oven.fuel = 0;
  w.stock.iron = 9;
  expect(w.upgrade(p.pid, "blade")).not.toBe("");
});

test("Stachelbarrikade verletzt, wer hineinbeißt, und Heilsalbe heilt nur Verletzte", () => {
  const w = calm(), p = w.players[0];
  w.nodes.clear(); w.solid.fill(0); w.structures.length = 0;
  for (const q of RECIPES) w.known.add(q.id);
  Object.assign(w.stock, { wood: 99, stone: 99, food: 20, clay: 9 });
  p.x = Math.floor(p.x) + 0.5; p.y = Math.floor(p.y) + 0.5; p.dir = 0; // aus der Feldmitte ergeben acht Stück einen geschlossenen Ring
  for (let i = 0; i < 8; i++) expect(w.build(p.pid, "spikes")).toBe("");
  w.clock = DAY - 1;
  run(w, 25, () => { p.hp = p.warm = 100; });
  expect(w.structures.some((s) => s.hp < BUILDS[s.kind].hp) || w.structures.length < 8).toBe(true);
  expect(p.stats.kills).toBe(0);
  expect(w.stock.fur).toBeGreaterThan(0); // Wölfe sind an den Stacheln gestorben
  p.hp = 100;
  expect(w.craft(p.pid, "salve")).toBe("Hier ist niemand verletzt");
  p.hp = 30;
  expect(w.craft(p.pid, "salve")).toBe("");
  expect(p.hp).toBe(75);
  expect(w.craft(p.pid, "toString")).not.toBe("");
});

test("Alle Leuchtfeuer wecken den Urbären, nach ihm kommt der Drache, sein Tod ist der Sieg", () => {
  const w = calm(), p = w.players[0];
  for (const s of w.beacons) {
    w.stock.wood = w.stock.stone = 99;
    w.nodes.clear();
    p.x = s.x + 1.2; p.y = s.y;
    for (let i = 0; i < 20 * 30 && !s.done; i++) { w.beasts.length = 0; w.clock = 20; p.hp = 100; w.input(p.pid, { a: true }); w.step(); }
    expect(s.done).toBe(true);
  }
  expect(w.phase).toBe("boss");
  run(w, 16, () => { p.hp = 100; });
  const boss = w.beasts.find((b) => b.kind === "boss")!;
  expect(boss.hp).toBeGreaterThan(BEASTS.boss.hp * 0.5);
  boss.hp = 1;
  for (let i = 0; i < 400 && w.finale === 1; i++) { p.hp = 100; p.x = boss.x + 1.5; p.y = boss.y; w.input(p.pid, { a: true }); w.step(); }
  expect(w.over).toBe("");
  expect(w.finale).toBe(2);
  run(w, DRAGON.after + 0.5, () => { p.hp = 100; w.input(p.pid, {}); });
  const dragon = w.beasts.find((b) => b.kind === "dragon")!;
  expect(dragon.air).toBe(1);
  // In der Luft kommt keine Klinge heran
  p.x = dragon.x; p.y = dragon.y;
  expect(w.target(p)?.k).not.toBe("beast");
  for (let i = 0; i < 20 * 40 && dragon.mode !== "ground"; i++) { p.hp = 100; w.step(); }
  expect(dragon.air).toBe(0);
  p.x = dragon.x + 1.5; p.y = dragon.y; dragon.hp = 1; dragon.windup = 0;
  for (let i = 0; i < 60 && !w.over; i++) { p.hp = 100; w.input(p.pid, { a: true }); w.step(); }
  expect(w.over).toBe("won");
});

test("Drachenfrost: wer im Kreis steht, wird getroffen und kalt, wer ausweicht nicht", () => {
  const w = calm(2), [a, b] = w.players;
  w.structures.length = 0;
  a.x = w.size / 2; a.y = w.size / 2; b.x = a.x + 4; b.y = a.y;
  w.blasts.push({ x: a.x, y: a.y, r: 1.9, t: 0.5, dmg: 20, frost: true });
  run(w, 0.4);
  expect(a.hp).toBeGreaterThan(99);
  run(w, 0.3);
  expect(a.hp).toBeLessThan(90);
  expect(a.warm).toBeLessThan(80);
  expect(b.hp).toBeGreaterThan(99);
  expect(w.blasts.length).toBe(0);
});

test("Nachts greifen Rudel an, und eine ganze Partie ist zu viert und allein zu schaffen", () => {
  const n = calm(2);
  n.clock = DAY - 1;
  run(n, 7);
  expect(n.beasts.filter((b) => b.kind === "wolf" && b.raid).length).toBeGreaterThan(1);
  for (const [people, mood] of [[4, "mild"], [1, "mild"]] as const) {
    const results: string[] = [];
    for (let seed = 1; seed <= 3; seed++) {
      const w = new Wilds("klein", mood, seed * 101, people), t = new Troop(w, w.size);
      for (let i = 0; i < people; i++) w.join("bot" + i, "B" + i, i);
      while (!w.over && w.tick < 20 * 60 * 25) { t.step(); w.step(); w.flush(); if (w.tick % 200 === 0) for (const p of w.players) expect(Number.isFinite(p.x + p.y + p.hp) && p.x > 0 && p.x < w.size).toBe(true); }
      results.push(w.over);
    }
    expect(results.filter((r) => r === "won").length).toBeGreaterThanOrEqual(2);
  }
}, 30_000);

function device(rooms: Rooms, pid: string, watch = false) {
  const got: Record<string, unknown>[] = [];
  const c: Conn = { pid, room: "GLUT", name: watch ? "" : pid, watch, send: (d) => void got.push(JSON.parse(d as string)) };
  rooms.join(c);
  const last = <T>(t: string) => got.findLast((m) => m.t === t) as unknown as T;
  return { c, got, last, say: (m: unknown) => rooms.receive(c, typeof m === "string" ? m : JSON.stringify(m)) };
}

test("Räume: Spielleiter, Fernseher, Wiederkommen, kaputte Nachrichten", () => {
  const rooms = new Rooms(() => 7), tv = device(rooms, "tv-1", true), a = device(rooms, "anna"), b = device(rooms, "bert");
  expect(a.last<LobbyMsg>("lobby")).toMatchObject({ you: 0, boss: true, screens: 1, running: false });
  b.say({ t: "size", v: "gross" }); b.say({ t: "start" });
  expect(b.last<LobbyMsg>("lobby")).toMatchObject({ size: "mittel", running: false });
  for (const bad of ["", "null", "[]", "{", '{"t":"size","v":"constructor"}', '{"t":"mood","v":7}']) a.say(bad);
  a.say({ t: "size", v: "klein" });
  a.say({ t: "start" });
  const intro = tv.got.find((m) => m.t === "world") as { size: number; terrain: string };
  expect(intro.terrain.length).toBe(intro.size ** 2);
  expect(a.got.some((m) => m.t === "world")).toBe(false); // Handys brauchen keine Karte
  for (const bad of [{ t: "in", x: "NaN", y: null }, { t: "in", x: 1e9, y: -1e9 }, { t: "build", kind: "__proto__" }, { t: "upgrade", kind: {} }, { t: "craft" }, { t: "mix" }, { t: "mix", goods: { length: 1 } }]) b.say(bad);
  for (let i = 0; i < 8; i++) rooms.tick();
  expect(tv.last<StateMsg>("s").pl.length).toBe(2);
  expect(a.last<HandMsg>("hand")).toMatchObject({ hp: 100, down: 0 });
  // Neu geladenes Handy bekommt seine Figur zurück, Nachzügler kommen dazu
  const again = device(rooms, "bert");
  rooms.leave(b.c);
  expect(again.last<LobbyMsg>("lobby").you).toBe(1);
  const c = device(rooms, "cleo");
  for (let i = 0; i < 4; i++) rooms.tick();
  expect(tv.last<StateMsg>("s").pl.length).toBe(3);
  expect(c.last<HandMsg>("hand").hp).toBe(100);
  // Neuer Fernseher mitten im Spiel sieht die entdeckte Karte
  const tv2 = device(rooms, "tv-2", true);
  expect((tv2.last<{ explored: string }>("world")).explored).toContain("1");
  a.say({ t: "stop" });
  expect(a.last<LobbyMsg>("lobby").running).toBe(false);
});

test("Ein Fernseher, der nicht nachkommt, bleibt dran und verpasst nichts Entdecktes", () => {
  const rooms = new Rooms(() => 7), line: string[] = [], a = device(rooms, "anna");
  const good = device(rooms, "tv-gut", true), c = { pid: "tv-lahm", room: a.c.room, name: "", watch: true, send: (d: string | Uint8Array) => { line.push(d as string); } };
  rooms.join(c); a.say({ t: "start" });
  const seen = new Set<number>(), all = new Set<number>(); let worst = 0, k = 0, x = 1;
  const read = () => { const m = JSON.parse(line.shift()!); if (m.t !== "s") return; for (const i of m.tiles) seen.add(i); k = m.k; rooms.receive(c, JSON.stringify({ t: "got", k })); };
  for (let i = 0; i < 20 * 60; i++) {
    if (i % 100 === 0) a.say({ t: "in", x: (x = -x), y: x * 0.4 });
    rooms.tick();
    if (i % 2 === 0 && line.length) read(); // nur jeder zweite Stand passt durch
    if (i > 200) worst = Math.max(worst, line.length);
  }
  expect(worst).toBeLessThan(30);
  while (line.length) read();
  for (let i = 0; i < 30; i++) { rooms.tick(); while (line.length) read(); }
  for (const m of good.got) if (m.t === "s") for (const i of (m as StateMsg).tiles) all.add(i);
  expect(all.size).toBeGreaterThan(50);
  expect(seen).toEqual(all);
});

test("Modellpaket enthält alles, was die Szene zeichnet", () => {
  const dir = "public/games/glutwacht/world/", man = JSON.parse(readFileSync(dir + "models.json", "utf8"));
  expect(readFileSync(dir + "models.bin").length).toBe(man.size);
  for (const n of ["villager", "villagerF3", "a1_house", "a1_house2", "a1_depot", "tower", "w1_wall", "w1_post", "tree0", "tree2", "bush", "mine1", "rock1", "arrow"]) expect(man.models[n]).toBeDefined();
  expect(existsSync(dir + "LIZENZ.txt")).toBe(true);
});
