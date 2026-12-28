import { expect, test } from "bun:test";
import { Bot } from "../src/games/winterreich/ai";
import { BattleCam, FIELD, type FightMsg } from "../src/games/winterreich/battle";
import { BOT_LEVELS, LANDS, UNITS, type BotLevel } from "../src/games/winterreich/defs";
import { GameHost, type SnapMsg, type StartMsg, type TvMsg } from "../src/games/winterreich/host";
import { Game } from "../src/games/winterreich/sim";
import { generateMap } from "../src/games/winterreich/map";

const setup = (n: number) => Array.from({ length: n }, (_, i) => ({ name: "P" + i, team: i, color: i, bot: 5 as const }));

test("Karten sind für 2 bis 6 Spieler spielbar und geben jedem Startrohstoffe", () => {
  for (let land = 0; land < LANDS.length; land++) for (let n = 2; n <= 6; n++) for (let seed = 1; seed < 8; seed++) {
    const m = generateMap(n, seed, land);
    expect(m.size).toBe(LANDS[land].size[n <= 2 ? 0 : n <= 4 ? 1 : 2]);
    expect(m.starts.length).toBe(n);
    for (const s of m.starts) for (const t of ["bush", "mine", "tree"] as const) {
      expect(m.nodes.filter((k) => k.t === t && Math.hypot(k.x - s.x, k.y - s.y) < 14).length).toBeGreaterThanOrEqual(3);
    }
  }
});

test("eine Partie zwischen Computern läuft bis zum Sieg durch", () => {
  const g = new Game(setup(2), 1077), bots = [0, 1].map((i) => new Bot(g, i, 5));
  while (g.winner < 0 && g.time < 2400) { for (const b of bots) b.step(); g.step(); }
  expect(g.winner).toBeGreaterThanOrEqual(0);
  for (const p of g.players) for (const r of [p.food, p.wood, p.gold]) expect(r).toBeGreaterThanOrEqual(-0.001);
}, 60_000);

test("Spieler sehen nur, was ihre Leute sehen, und können zurückkommen", () => {
  const h = new GameHost("TEST"), got: Record<string, (StartMsg | SnapMsg | { t: string })[]> = { a: [], b: [] };
  const link = (id: string) => (s: string) => { got[id].push(JSON.parse(s)); };
  h.join("a", "A", false, link("a"));
  h.join("b", "B", false, link("b"));
  h.receive("a", JSON.stringify({ t: "start" }));
  for (let i = 0; i < 30; i++) h.tick();
  const owners = new Set(got.b.filter((m): m is SnapMsg => m.t === "s").flatMap((m) => m.e.filter((e) => e[1] === 0).map((e) => e[3])));
  expect([...owners]).toEqual([1]);
  h.leave("b"); got.b = [];
  h.join("b", "B", false, link("b"));
  const start = got.b.find((m): m is StartMsg => m.t === "start");
  expect(start?.you).toBe(1);
  expect(start?.explored.includes("1")).toBe(true);
});

test("unsinnige Nachrichten bringen den Raum nicht zum Absturz", () => {
  const h = new GameHost("TEST");
  h.join("a", "A", false, () => {}); h.join("b", "B", false, () => {});
  h.receive("a", JSON.stringify({ t: "start" }));
  const junk: unknown[] = [null, 5, "x", {}, { t: "cmd" }, { t: "cmd", cmd: null }, { t: "kick", i: 99 }];
  for (const c of ["move", "target", "place", "train", "tech", "cancel", "rally", "auto", "job", "del", "retreat", "toString"]) for (const v of [undefined, -1, 1e99, "__proto__", null, [], {}]) junk.push({ t: "cmd", cmd: { c, ids: v, id: v, x: v, y: v, b: v, u: v, k: v, i: v, r: v, n: v } });
  const tc = h.game!.buildings[0].id, vil = h.game!.units[0].id;
  junk.push({ t: "cmd", cmd: { c: "train", id: tc, u: "constructor" } }, { t: "cmd", cmd: { c: "place", ids: [vil], b: "constructor", x: 3, y: 3 } }, { t: "cmd", cmd: { c: "cancel", id: tc, i: -1 } }, { t: "cmd", cmd: { c: "job", ids: [vil], r: "toString" } });
  for (const j of junk) h.receive("a", JSON.stringify(j) ?? "");
  h.receive("a", "{kaputt");
  for (let i = 0; i < 50; i++) h.tick();
  expect(h.game!.units.every((u) => Number.isFinite(u.x) && Number.isFinite(u.y))).toBe(true);
  expect(h.game!.players[0].food).toBeLessThanOrEqual(200);
});

test("Fernseher verrät Standorte erst, wenn sich alle Menschen gefunden haben", () => {
  const h = new GameHost("TEST"), tv: TvMsg[] = [];
  h.join("a", "A", false, () => {}); h.join("b", "B", false, () => {});
  h.receive("a", JSON.stringify({ t: "bot+" }));
  h.join("tv", "", true, (s) => { const m = JSON.parse(s) as TvMsg; if (m.t !== "tv" && !["lobby", "fp"].includes(m.t as string)) throw new Error("Zuschauer bekommt " + String(m.t)); if (m.t === "tv") tv.push(m); });
  h.receive("a", JSON.stringify({ t: "start" }));
  const g = h.game!, run = (n: number) => { for (let i = 0; i < n; i++) h.tick(); return tv.at(-1)!; };
  g.events.push({ to: -1, see: true, d: ["die", "villager", 12, 13, 0] });
  expect(run(20)).toMatchObject({ open: false, b: [], met: [[], [], null] });
  expect(tv.some((m) => m.map || m.v.some((v) => v[0] === "die"))).toBe(false);
  expect(JSON.stringify(tv)).not.toContain("starts");

  // Späher vor die Tür stellen: A findet B und C, dann B findet A
  const visit = (who: number, whom: number) => {
    const u = g.units.find((q) => q.o === who)!, tc = g.buildings.find((q) => q.o === whom)!;
    u.x = tc.x + 4; u.y = tc.y + 4; run(10);
  };
  visit(0, 1); visit(0, 2); visit(1, 0);
  expect(run(5)).toMatchObject({ open: false, b: [] });
  expect(tv.at(-1)!.met[0]!.sort()).toEqual([1, 2]);
  visit(1, 2); // der Computer C muss niemanden finden
  const last = run(5);
  expect(last.open).toBe(true);
  expect(new Set(last.b.map((b) => b[1]))).toEqual(new Set([0, 1, 2]));
  // Truppen: nahe Kämpfer bilden eine Gruppe, Dorfbewohner und Späher zählen nicht
  expect(tv.every((m) => m.open || m.a.length === 0)).toBe(true);
  expect(g.units.some((u) => u.t === "spear")).toBe(false);
  expect(last.a).toEqual([]);
  const army = g.units.filter((q) => q.o === 0 && q.t === "villager").slice(0, 3);
  army.forEach((q, i) => { q.t = "spear"; q.x = 30 + i * 2; q.y = 30; });
  const troops = () => { let a: number[][] = []; h.join("tv3", "", true, (s) => { const m = JSON.parse(s) as TvMsg; if (m.t === "tv") a = m.a; }); return a.map((q) => q.slice(0, 5)); };
  const at = (x: number, y: number) => y * g.map.size + x;
  g.vis.forEach((v) => v.fill(0));
  g.vis[0].fill(1); // nur der eigene Spieler sieht sie: Angriff bleibt geheim
  expect(troops()).toEqual([]);
  g.vis[1][at(30, 30)] = g.vis[1][at(32, 30)] = 1; // Gegner entdeckt zwei der drei
  expect(troops()).toEqual([[army[0].id, 0, 31, 30, 2]]);
  expect(tv.filter((m) => m.map).at(-1)!.map!.length).toBe(g.map.size ** 2);

  // Wer später zuschaut, bekommt die Karte sofort
  let late: TvMsg | null = null;
  h.join("tv2", "", true, (s) => { const m = JSON.parse(s) as TvMsg; if (m.t === "tv") late = m; });
  expect(late!).toMatchObject({ open: true, size: g.map.size });
});

test("Leichte Computer bleiben klein, der leichteste greift nie an, stärkere gewinnen früher", () => {
  const run = (level: BotLevel, until: number) => {
    const g = new Game(setup(2), 1077), bot = new Bot(g, 0, level), foe = g.buildings.find((b) => b.o === 1)!;
    let most = 0, near = false;
    while (g.winner < 0 && g.time < until) {
      bot.step(); g.step();
      const army = g.units.filter((u) => u.o === 0 && UNITS[u.t].military && u.t !== "scout");
      most = Math.max(most, army.length - 3 * g.players[0].stats.gifts); // Geschenke dürfen Kämpfer bringen
      near ||= army.some((u) => Math.hypot(u.x - foe.x, u.y - foe.y) < 12);
    }
    return { most, near, won: g.winner === 0, time: g.time };
  };
  const one = run(1, 1200), two = run(2, 1800), three = run(3, 2100), four = run(4, 2100), five = run(5, 2100);
  expect(one).toMatchObject({ near: false, won: false });
  expect(one.most).toBe(0);
  expect(two.most).toBeLessThanOrEqual(6);
  expect(three.most).toBeLessThanOrEqual(12);
  expect(two.near).toBe(true);
  expect(four.time).toBeLessThan(three.time);
  expect(five.time).toBeLessThan(four.time);
}, 60_000);

test("Antippen schaltet alle Stärken durch, neue Computer sind leicht", () => {
  const h = new GameHost("TEST");
  h.join("a", "A", false, () => {});
  h.receive("a", JSON.stringify({ t: "bot+" }));
  const seen = BOT_LEVELS.slice(1).map(() => { const b = BOT_LEVELS[h.seats[1].bot]; h.receive("a", JSON.stringify({ t: "bot", i: 1 })); return b; });
  expect(seen).toEqual(["Leicht", "Mittel", "Schwer", "Extrem", "Kinderleicht", "Sehr leicht"]);
  expect(h.seats[1].bot).toBe(3);
});

test("Kampfkamera zeigt Kämpfe aus den Augen eines Kämpfers, ohne den Ort zu verraten", () => {
  const h = new GameHost("TEST"), tv: TvMsg[] = [], fp: FightMsg[] = [], a: string[] = [];
  h.join("a", "A", false, (s) => { a.push((JSON.parse(s) as { t: string }).t); }); h.join("b", "B", false, () => {});
  h.join("tv", "", true, (s) => { const m = JSON.parse(s) as TvMsg | FightMsg; if (m.t === "tv") tv.push(m); if (m.t === "fp") fp.push(m); });
  h.receive("a", JSON.stringify({ t: "start" }));
  const g = h.game!, run = (n: number) => { for (let i = 0; i < n; i++) h.tick(); };
  run(20);
  expect(fp.length).toBe(0);
  expect(tv.at(-1)!.fight).toBe(false);

  // Zwei Trupps auf freiem Feld aufeinander loslassen, einer hält sich ungesehen in der Nähe versteckt
  (g as { peace: number }).peace = 0;
  const S = g.map.size, open = (x: number, y: number) => { for (let j = -4; j <= 4; j++) for (let i = -4; i <= 4; i++) if (g.block[(y + j) * S + x + i]) return false; return true; };
  let spot = { x: 0, y: 0 };
  for (let y = 6; y < S - 6 && !spot.x; y++) for (let x = 6; x < S - 6; x++) if (open(x, y) && g.map.starts.every((s) => Math.hypot(s.x - x, s.y - y) > 14)) { spot = { x, y }; break; }
  expect(spot.x).toBeGreaterThan(0);
  const men = [0, 1].map((o) => g.units.filter((u) => u.o === o && u.t === "villager").slice(0, 3));
  men.forEach((l, o) => l.forEach((u, i) => { u.t = "spear"; u.hp = u.mhp = 400; u.x = spot.x + (o ? 1 : -1); u.y = spot.y + i; }));
  men.forEach((l, o) => g.command(o, { c: "target", ids: l.map((u) => u.id), id: men[1 - o][0].id }));
  run(40);
  expect(tv.at(-1)!).toMatchObject({ fight: true, open: false, b: [], a: [] });
  expect(a).not.toContain("fp"); // Mitspieler bekommen nichts davon
  const m = fp.at(-1)!, hero = m.e.find((e) => e[0] === m.hero)!;
  expect(m.foe).toBe(1 - m.o);
  expect(new Set(m.e.filter((e) => e[1] === 0).map((e) => e[3]))).toEqual(new Set([0, 1]));
  // Der Kampf liegt immer in der Mitte des erfundenen Feldes, Abstände stimmen trotzdem
  expect(Math.hypot(hero[4] / 32 - FIELD / 2, hero[5] / 32 - FIELD / 2)).toBeLessThan(10);
  const other = m.e.find((e) => e[1] === 0 && e[0] !== m.hero)!, [u, w] = [hero, other].map((e) => g.units.find((q) => q.id === e[0])!);
  expect(Math.hypot(hero[4] - other[4], hero[5] - other[5]) / 32).toBeCloseTo(Math.hypot(u.x - w.x, u.y - w.y), 0);
  expect(Object.keys(m).sort()).toEqual(["e", "field", "foe", "hero", "mv", "o", "seed", "t", "ut", "v"]);

  // Beide Seiten kommen dran, und wenn einer fällt, geht es mit anderen Augen weiter
  run(200);
  expect(new Set(fp.map((q) => q.o))).toEqual(new Set([0, 1]));
  const last = fp.at(-1)!.hero;
  g.units.find((q) => q.id === last)!.hp = 0.1;
  run(60);
  expect(fp.at(-1)!.hero).not.toBe(last);

  // Ungesehene Verstärkung bleibt geheim
  const spy = g.units.find((q) => q.o === 0 && q.t === "villager")!;
  const cam = new BattleCam();
  for (let i = 0; i < 10; i++) cam.step(g);
  const raw = new Map([...g.units, ...g.buildings].map((q) => [q.id, [q.id, q.k, 0, q.o, 0, 0, 100, 0, 0, 0]]));
  const at = g.units.find((q) => q.anim === 6)!;
  spy.x = at.x + 1; spy.y = at.y;
  expect(cam.frame(g, raw, [], (q) => q.id !== spy.id)!.e.some((e) => e[0] === spy.id)).toBe(false);
  expect(cam.frame(g, raw, [], () => true)!.e.some((e) => e[0] === spy.id)).toBe(true);

  // Ende des Kampfes
  for (const q of g.units.filter((q) => q.o === 1 && q.t === "spear")) q.hp = 0.1;
  run(80);
  expect(tv.at(-1)!.fight).toBe(false);
});
