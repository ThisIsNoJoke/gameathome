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
  while (g.winner < 0 && g.time < 5400) { for (const b of bots) b.step(); g.step(); }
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

/** Partie mit zwei Menschen und Fernseher; zwei Trupps stehen sich auf freiem Feld gegenüber */
function duel(gap: number) {
  // Karten sind zufällig, etwa jede zwölfte hat kein genügend großes freies Feld
  for (let i = 0; i < 8; i++) { const d = duelOnRandomMap(gap); if (d) return d; }
  throw new Error("Keine Karte mit freiem Feld gefunden");
}
function duelOnRandomMap(gap: number) {
  const h = new GameHost("TEST"), tv: TvMsg[] = [], fp: FightMsg[] = [], a: string[] = [];
  h.join("a", "A", false, (s) => { a.push((JSON.parse(s) as { t: string }).t); }); h.join("b", "B", false, () => {});
  h.join("tv", "", true, (s) => { const m = JSON.parse(s) as TvMsg | FightMsg; if (m.t === "tv") tv.push(m); if (m.t === "fp") fp.push(m); });
  h.receive("a", JSON.stringify({ t: "start" }));
  const g = h.game!, run = (n: number) => { for (let i = 0; i < n; i++) h.tick(); };
  run(20);
  (g as { peace: number }).peace = 0;
  const S = g.map.size, open = (x: number, y: number) => { for (let j = -2; j <= 4; j++) for (let i = -8; i <= 8; i++) if (g.block[(y + j) * S + x + i]) return false; return true; };
  let spot = { x: 0, y: 0 };
  for (let y = 6; y < S - 6 && !spot.x; y++) for (let x = 10; x < S - 10; x++) if (open(x, y) && g.map.starts.every((s) => Math.hypot(s.x - x, s.y - y) > 14)) { spot = { x, y }; break; }
  if (!spot.x) return null;
  const men = [0, 1].map((o) => [0, 1, 2].map((i) => { const u = g.addUnit("spear", o, spot.x + (o ? gap : -gap) / 2, spot.y + i); u.hp = u.mhp = 400; return u; }));
  const go = () => men.forEach((l, o) => g.command(o, { c: "target", ids: l.map((u) => u.id), id: men[1 - o][0].id }));
  return { h, g, tv, fp, a, men, go, run, spot };
}

test("Kampfkamera zeigt den Anlauf aus den Augen eines Kämpfers, ohne den Ort zu verraten", () => {
  const { g, tv, fp, a, men, go, run } = duel(7);
  expect(fp.length).toBe(0);
  expect(tv.at(-1)!.fight).toBe(false);
  go(); run(12);
  expect(tv.at(-1)!).toMatchObject({ fight: true, open: false, b: [], a: [] });
  expect(a).not.toContain("fp"); // Mitspieler bekommen nichts davon
  const m = fp.at(-1)!, hero = m.e.find((e) => e[0] === m.hero)!;
  expect(fp[0].e.find((e) => e[0] === fp[0].hero)![7]).toBe(1); // er läuft
  expect(m.foe).toBe(1 - m.o);
  expect(new Set(m.e.filter((e) => e[1] === 0).map((e) => e[3]))).toEqual(new Set([0, 1]));
  // Der Kampf liegt immer in der Mitte des erfundenen Feldes, Abstände stimmen trotzdem
  expect(Math.hypot(hero[4] / 32 - FIELD / 2, hero[5] / 32 - FIELD / 2)).toBeLessThan(12);
  const other = m.e.find((e) => e[1] === 0 && e[3] !== hero[3])!, [u, w] = [hero, other].map((e) => g.units.find((q) => q.id === e[0])!);
  expect(Math.abs(Math.hypot(hero[4] - other[4], hero[5] - other[5]) / 32 - Math.hypot(u.x - w.x, u.y - w.y))).toBeLessThan(1);
  expect(Object.keys(m).sort()).toEqual(["e", "field", "foe", "hero", "mv", "o", "seed", "t", "ut", "v"]);
  // Kurz nach dem Zusammenprall ist Schluss, obwohl noch gekämpft wird
  run(70);
  expect(men.flat().some((q) => q.anim === 6)).toBe(true);
  expect(tv.at(-1)!.fight).toBe(false);
  // Neuer Anlauf, neue Ansicht
  const n = fp.length;
  men[1].forEach((q) => { q.x += 7; }); go(); run(8);
  expect(fp.length).toBeGreaterThan(n);
});

test("Kampfkamera verrät keine Überraschungsangriffe und lässt sich abbestellen", () => {
  const { h, g, fp, men, go, run } = duel(7);
  const spied = g.vis[1], cam = new BattleCam();
  go(); run(4);
  spied.fill(0); // B sieht den Angriff nicht kommen
  cam.step(g); expect(cam.on).toBe(false);
  spied.fill(1); g.vis[0].fill(1);
  cam.step(g); expect(cam.on).toBe(true);
  // Ungesehene Verstärkung fehlt im Bild
  const raw = new Map([...g.units, ...g.buildings].map((q) => [q.id, [q.id, q.k, 0, q.o, 0, 0, 100, 0, 0, 0]]));
  const shown = (hide: number) => cam.frame(g, raw, [], (q) => q.id !== hide)!, hero = shown(0).hero, mate = men.flat().find((q) => q.id !== hero)!;
  expect(shown(0).e.some((e) => e[0] === mate.id)).toBe(true);
  expect(shown(mate.id).e.some((e) => e[0] === mate.id)).toBe(false);
  // Zu schwacher Fernseher
  h.receive("tv", JSON.stringify({ t: "eyes", on: false }));
  const n = fp.length;
  run(30);
  expect(fp.length).toBe(n);
});
