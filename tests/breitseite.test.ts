import { expect, test } from "bun:test";
import { unframe } from "../src/kit/delta";
import type { Level, Seat } from "../src/kit/rooms";
import type { Conn } from "../src/games/types";
import { boost, GEAR, gearPrice, gearStats, gearValue, hullOpen, HULLS, START_GOLD, TICK_RATE, TOWER } from "../src/games/breitseite/defs";
import { Breitseite, HARBOR_ID, type Snap } from "../src/games/breitseite/engine";
import { wire } from "../src/games/breitseite/pack";
import { laneAt, laneProgress, MAPS } from "../src/games/breitseite/maps";
import game from "../src/games/breitseite/server";

const rng = (s: number) => () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
const seats = (bots: Level[]): Seat[] => bots.map((bot, i) => ({ pid: bot ? null : "p" + i, name: "P" + i, color: i, team: i % 2, bot, on: true, offAt: 0 }));
const make = (bots: Level[] = [0, 0], map = "strassen", time = "12") => new Breitseite(seats(bots), { map, time }, rng(5));
const run = (g: Breitseite, s: number) => { for (let i = 0; i < s * TICK_RATE && !g.over; i++) g.step(); };
const events = (g: Breitseite) => (g.snapshot() as Snap).ev;

/** Stand, wie ihn ein Handy aus den Nachrichten zusammensetzt */
const state = (got: any[]) => got.reduce((s, m) => (m.t === "s" ? m.s : m.t === "d" ? wire.patch(s, m.d) : s), null) as Snap;

test("Karten: gespiegelt fair, Fahrrinnen frei von Inseln und Türmen, Türme erreichbar", () => {
  for (const m of MAPS) {
    expect(m.towers.filter((t) => t.team === 0).length).toBe(m.towers.filter((t) => t.team === 1).length);
    for (const q of m.isles) expect(m.isles.some((o) => Math.abs(o.x - (m.w - q.x)) < 0.01 && Math.abs(o.y - q.y) < 0.01 && Math.abs(o.r - q.r) < 0.01)).toBe(true);
    m.lanes.forEach((l, k) => {
      for (let s = 0; s <= l.length; s += 0.5) {
        const p = laneAt(l, s);
        for (const q of m.isles) expect([m.id, k, s, Math.hypot(p.x - q.x, p.y - q.y) > q.r + 1.5]).toEqual([m.id, k, s, true]);
        for (const t of m.towers) expect([m.id, k, s, Math.hypot(p.x - t.x, p.y - t.y) > TOWER.r + 0.7]).toEqual([m.id, k, s, true]);
        expect(Math.abs(laneProgress(l, p.x, p.y) - s)).toBeLessThan(0.01);
      }
      for (const t of m.towers.filter((q) => q.lane === k)) { const p = laneAt(l, laneProgress(l, t.x, t.y)); expect(Math.hypot(p.x - t.x, p.y - t.y)).toBeLessThan(4.5); }
    });
    // Buchten: Platz für ein Schiff, freie Einfahrt von der nächsten Straße aus
    expect(m.bays.length).toBeGreaterThan(1);
    m.bays.forEach((b, k) => {
      const spots = m.lanes.map((l) => laneAt(l, laneProgress(l, b.x, b.y))).sort((p, q) => Math.hypot(p.x - b.x, p.y - b.y) - Math.hypot(q.x - b.x, q.y - b.y)), from = spots[0];
      for (let t = 0; t <= 1; t += 0.05) { const x = b.x + (from.x - b.x) * t, y = b.y + (from.y - b.y) * t; for (const q of m.isles) expect([m.id, k, t, Math.hypot(x - q.x, y - q.y) > q.r + 1.2]).toEqual([m.id, k, t, true]); }
      expect([m.id, k, Math.hypot(from.x - b.x, from.y - b.y) > 5]).toEqual([m.id, k, true]);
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
  g.input(0, { gear: 1 }); g.input(0, { gear: 1 });
  expect(h.slots[1].level).toBe(3);
  g.input(0, { gear: 1, way: 1 }); g.input(0, { gear: 1, way: 0 }); // Meisterstufe, danach ist Schluss
  expect(h.slots[1].level).toBe(5);
  expect(h.gold).toBe(10000 - gearPrice(1, 1) - gearPrice(1, 2) - gearPrice(1, 3) - gearPrice(1, 4) - gearPrice(6, 1));
  const gold = h.gold;
  g.input(0, { hull: 4 });
  expect(h.hull).toBe(0); // erst die Fregatte
  g.input(0, { hull: 3 }); g.input(0, { hull: 4 });
  const paid = HULLS[3].price + HULLS[4].price - HULLS[3].price / 2;
  expect([h.hull, h.gold]).toEqual([4, gold - paid]);
  g.input(0, { sell: 1 });
  expect(h.gold).toBe(gold - paid + gearValue(1, 3 + 1));
  g.input(0, { sell: 0 });
  expect(h.slots.length).toBe(2); // letzte Waffe bleibt
  Object.assign(h, { x: 50, y: 28 });
  g.input(0, { gear: 3 });
  expect(h.slots.length).toBe(2);
  expect(events(g).filter((e) => e[0] === "no").length).toBe(5);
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
  // Etwa 3 von 100 Partien gehen anders aus, und je nach Rechner verläuft dieselbe Partie anders. Darum zwei Siege aus höchstens drei Partien
  const wins: number[] = [], need = (own: boolean) => wins.filter((w) => (w === 0) === own).length < 2;
  for (let seed = 77; need(true) && need(false); seed += 7919) wins.push(play(m, seed));
  expect(wins.filter((w) => w === 0).length).toBe(2);
}, 60_000);

/** Eine ganze Partie unter Computern, Team 0 ist stärker. Ergebnis: wer gewinnt */
function play(m: (typeof MAPS)[number], seed: number): number {
  const n = m.harbors.length, g = new Breitseite(seats(Array.from({ length: n * 3 }, (_, i) => (i % n ? 1 : 3) as Level)).map((s, i) => ({ ...s, team: i % n })), { map: m.id, time: "12" }, rng(seed));
  let shots = 0, bought = 0;
  while (!g.over) {
    g.step();
    for (const e of events(g)) { if (e[0] === "s" && Number(e[1]) < HARBOR_ID) shots++; if (e[0] === "buy" || e[0] === "hull") bought++; }
    for (const h of g.heroes) if (h.alive) for (const q of m.isles) if (Math.hypot(h.x - q.x, h.y - q.y) < q.r) throw new Error(`Schiff ${h.i} auf Insel`);
    if (g.boats.length > 60 * m.lanes.length) throw new Error("zu viele Truppen");
  }
  expect(shots).toBeGreaterThan(300);
  expect(bought).toBeGreaterThan(10);
  return g.winner;
}

test("Acht gegen acht: mehr Truppen, auf die Straßen verteilt, zuerst dorthin, wo niemand hilft", () => {
  const small = make([0, 0], "weite"), big = make(Array(16).fill(0), "weite"), sum = (l: number[]) => l.reduce((a, b) => a + b, 0);
  run(small, 3.1); run(big, 3.1);
  expect(sum(big.share(0))).toBeGreaterThan(sum(small.share(0)));
  big.heroes.filter((h) => h.team === 0).forEach((h, i) => Object.assign(h, { x: 44, y: i < 6 ? 9 : 28 }));
  const split = big.share(0);
  expect(Math.min(...split)).toBeGreaterThanOrEqual(3);
  expect(split[3]).toBeGreaterThan(split[0]);
  expect(sum(split)).toBe(sum(big.share(1)));
  expect(new Set(big.heroes.map((h) => h.id)).size).toBe(16);
});

const quest = (kind: number, map = "kueste") => {
  const g = make([0, 0], map); run(g, 3.1);
  const q = g.quests[0], b = g.map.bays[0];
  Object.assign(q, { at: 0, round: [0, 1, 2, 3][kind] }); g.step();
  expect(q.kind).toBe(kind);
  return { g, q, b, h: g.heroes[0], foe: g.heroes[1] };
};
test("Wrack und Signalfeuer: halten, Gegner blockiert, Lohn und Verstärkung", () => {
  const { g, q, b, h, foe } = quest(0);
  Object.assign(h, { ...b }); const gold = h.gold;
  run(g, 2); const half = q.progress;
  expect(half).toBeGreaterThan(0.3);
  Object.assign(foe, { x: b.x, y: b.y + 2, hp: 1e6, max: 1e6 }); h.hp = h.max = 1e6; run(g, 1);
  expect(q.progress).toBeCloseTo(half, 1);
  Object.assign(foe, { x: 100, y: 26 }); run(g, 4);
  expect(q.kind).toBe(-1);
  expect(h.gold).toBeGreaterThan(gold + 150);
  const s = quest(3), before = s.g.boats.filter((x) => x.kind === 2).length;
  Object.assign(s.h, { ...s.b }); run(s.g, 8);
  expect(s.g.boats.filter((x) => x.kind === 2 && x.team === 0).length).toBe(before + 2 * s.g.map.lanes.length);
});
test("Piratennest: Piraten schießen nur auf Heldenschiffe, Lohn nach dem letzten", () => {
  const { g, q, b, h } = quest(1);
  expect(g.boats.filter((x) => x.bay === 0).length).toBe(3);
  Object.assign(h, { x: b.x, y: b.y + 3, hp: 900, max: 900 }); run(g, 2);
  expect(h.hp).toBeLessThan(900);
  h.hp = 900; const gold = h.gold;
  for (const x of g.boats) if (x.bay === 0) x.hp = 1;
  run(g, 5);
  expect([q.kind, g.boats.some((x) => x.bay === 0)]).toEqual([-1, false]);
  expect(h.gold).toBeGreaterThan(gold + 150);
});
test("Eilfracht: holen, abliefern, beim Versenken verloren", () => {
  const { g, q, b, h, foe } = quest(2);
  Object.assign(h, { ...b }); run(g, 0.2);
  expect(q.carrier).toBe(0);
  const gold = h.gold;
  Object.assign(h, { ...g.map.bays[q.target] }); run(g, 0.2);
  expect(q.kind).toBe(-1); expect(h.gold).toBeGreaterThan(gold + 240);
  Object.assign(q, { at: 0, round: 2 }); Object.assign(h, { ...b }); run(g, 0.2);
  expect(q.carrier).toBe(0);
  h.hp = 1; Object.assign(foe, { x: b.x, y: b.y + 3 }); run(g, 1);
  expect([h.alive, q.kind]).toEqual([false, -1]);
});

test("Über den Raum: beitreten, starten, einkaufen", () => {
  const got: any[] = [], c = { pid: "pid1", room: "SEE1", name: "Ina", watch: false, send: (d: string | Uint8Array) => { got.push(typeof d === "string" ? JSON.parse(d) : { t: "d", ...unframe(d) }); } };
  game.open(c); game.message(c, JSON.stringify({ t: "start" }));
  for (let i = 0; i < 70; i++) game.tick();
  game.message(c, JSON.stringify({ t: "in", gear: 6 })); game.tick();
  const you = got.filter((m) => m.t === "lobby").at(-1).you;
  expect(got.at(-1).t).toBe("d");
  expect(state(got).p[you].sl).toEqual([1, 61]);
  game.close(c);
});

test("Drei und vier Teams: jede Festung mit jeder verbunden, gleiche Lage, wer fällt scheidet aus, die letzte gewinnt", () => {
  for (const id of ["dreispitz", "windrose"]) {
    const m = MAPS.find((q) => q.id === id)!, n = m.harbors.length;
    expect(m.lanes.map((l) => l.ends.join()).sort()).toEqual(m.harbors.flatMap((_, a) => m.harbors.flatMap((_, b) => (a < b ? [`${a},${b}`] : []))).sort());
    const own = (t: number) => m.lanes.filter((l) => l.ends.includes(t)).map((l) => l.length.toFixed(1)).sort().join();
    for (let t = 0; t < n; t++) {
      expect(own(t)).toBe(own(0));
      for (const [k, l] of m.lanes.entries()) if (l.ends.includes(t)) {
        const end = l.pts[l.ends[0] === t ? 0 : l.pts.length - 1];
        expect(Math.hypot(end.x - m.harbors[t].x, end.y - m.harbors[t].y)).toBeLessThan(9);
        expect(m.towers.filter((q) => q.team === t && q.lane === k).length).toBeGreaterThan(0);
      }
    }
    const g = new Breitseite(seats(Array(n * 2).fill(0)).map((s, i) => ({ ...s, team: i % n })), { map: id, time: "12" }, rng(5));
    run(g, 12);
    for (let t = 0; t < n; t++) expect(new Set(g.boats.filter((b) => b.team === t).map((b) => b.lane)).size).toBe(n - 1);
    for (let t = n - 1; t > 0; t--) {
      expect(g.over).toBe(false);
      for (const q of g.towers) if (q.team === t) q.hp = 0;
      const f = g.harbors[t], h = g.heroes[0]; f.hp = 1; h.hp = h.max = 1e6;
      for (const q of g.heroes) if (q.team === t) Object.assign(q, { alive: false, hp: 0, back: 99 }); // keine Verteidiger in der Schusslinie
      for (let i = 0; i < 60 && !g.out[t]; i++) { g.boats = []; Object.assign(h, { x: f.x + (g.map.w / 2 - f.x) * 0.14, y: f.y + (g.map.h / 2 - f.y) * 0.14 }); g.step(); }
      expect([id, t, g.out[t]]).toEqual([id, t, true]);
      if (t > 1) { run(g, 25); expect(g.boats.some((b) => b.team === t || g.map.lanes[b.lane]?.ends.includes(t))).toBe(false); expect(g.heroes.some((q) => q.team === t && q.alive)).toBe(false); expect(Math.min(...g.share(0).filter(Boolean))).toBeGreaterThanOrEqual(3); }
    }
    expect([g.over, g.winner]).toEqual([true, 0]);
  }
});

test("Aufstellung: Die Karte bestimmt die Zahl der Teams, alle werden gleichmäßig verteilt", () => {
  const got: any[] = [], c = { pid: "annaanna", room: "VIER", name: "Anna", watch: false, send: (d: string | Uint8Array) => void got.push(JSON.parse(d as string)) } as Conn;
  game.open(c);
  const say = (m: object) => game.message(c, JSON.stringify(m)), lobby = () => got.findLast((m) => m.t === "lobby"), sizes = () => Array.from({ length: lobby().sides }, (_, t) => lobby().seats.filter((s: Seat) => s.team === t).length);
  expect(sizes()).toEqual([3, 3]);
  say({ t: "set", key: "map", v: "windrose" }); expect(sizes()).toEqual([2, 2, 2, 2]);
  say({ t: "team", team: 3 }); expect(lobby().seats[lobby().you].team).toBe(3);
  say({ t: "team", team: 4 }); expect(lobby().seats[lobby().you].team).toBe(0);
  say({ t: "set", key: "map", v: "dreispitz" }); expect(sizes()).toEqual([3, 3, 3]);
  say({ t: "start" }); game.tick();
  expect(state(got).f.length).toBe(3 + 12);
  say({ t: "lobby" });
  game.close(c);
});

test("Wellen bleiben die ganze Partie gleich groß, die Boote werden stärker", () => {
  const g = make([0, 0], "strassen", "20"), waves = new Map<number, { count: number; hp: number; big: number }>(), seen = new Set<number>();
  while (!g.over && g.time < 1000) {
    g.step();
    for (const t of [...g.towers, ...g.harbors]) t.hp = t.max; // niemand gewinnt
    for (const b of g.boats) if (b.team < 2 && !seen.has(b.id)) { seen.add(b.id); const k = Math.floor(g.time / 16), w = waves.get(k) ?? { count: 0, hp: 0, big: 0 }; w.count++; w.hp += b.max; w.big += Number(b.kind === 2); waves.set(k, w); }
  }
  const all = [...waves.values()].slice(0, -1);
  expect(all.length).toBeGreaterThan(50);
  expect(new Set(all.map((w) => w.count)).size).toBe(1);
  expect(all.at(-1)!.hp).toBeGreaterThan(all[0].hp * 3); expect(all.at(-1)!.big).toBeGreaterThan(all[0].big);
});

test("Schiffsbaum: jedes Schiff ist erreichbar, Meisterstufen ändern die Werte", () => {
  const seen = new Set([0]);
  for (let k = 0; k < 3; k++) for (const n of [...seen]) HULLS.forEach((h, to) => { if (hullOpen(n, to) && h.from === n) seen.add(to); });
  expect(seen.size).toBe(HULLS.length);
  expect([hullOpen(0, 4), hullOpen(3, 4), hullOpen(4, 9), hullOpen(4, 2), hullOpen(4, 7), hullOpen(4, 0)]).toEqual([false, true, true, true, false, false]);
  expect(gearStats(0, 4).gun!.reload).toBeLessThan(gearStats(0, 3).gun!.reload); expect(gearStats(0, 5).gun!.range).toBeGreaterThan(gearStats(0, 3).gun!.range);
  expect(gearStats(7, 5).hp).toBe(550); expect(boost([73, 13], "speed")).toBeCloseTo(0.12 * 2.6);
});

test("Neue Fähigkeiten: Rammstoß schadet, Flicken heilt, Feuerbefehl beschleunigt das Team", () => {
  const g = make([0, 0, 0, 0]); run(g, 3.1);
  const [h, foe, mate] = g.heroes, put = (hull: number) => { h.hull = hull; h.cool = 0; g.boats = []; Object.assign(h, { x: 50, y: 28, speed: 0 }); Object.assign(foe, { x: 52, y: 28, hp: foe.max }); Object.assign(mate, { x: 48, y: 31, hp: 100 }); h.slots = []; mate.slots = []; foe.slots = []; g.input(0, { x: 0, y: 0, a: 1 }); g.step(); };
  put(8); expect(foe.hp).toBeLessThan(foe.max);
  put(10); expect(mate.hp).toBeGreaterThan(100 + mate.max * 0.2); expect(foe.hp).toBe(foe.max);
  put(12); expect(mate.fury).toBeGreaterThan(4); expect(foe.fury).toBeLessThanOrEqual(0);
});
