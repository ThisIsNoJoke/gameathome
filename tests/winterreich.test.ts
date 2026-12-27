import { expect, test } from "bun:test";
import { Bot } from "../src/games/winterreich/ai";
import { GameHost, type SnapMsg, type StartMsg } from "../src/games/winterreich/host";
import { Game } from "../src/games/winterreich/sim";
import { generateMap } from "../src/games/winterreich/map";

const setup = (n: number) => Array.from({ length: n }, (_, i) => ({ name: "P" + i, team: i, color: i, bot: 2 as const }));

test("Karten sind für 2 bis 6 Spieler spielbar und geben jedem Startrohstoffe", () => {
  for (let n = 2; n <= 6; n++) for (let seed = 1; seed < 8; seed++) {
    const m = generateMap(n, seed);
    expect(m.starts.length).toBe(n);
    for (const s of m.starts) for (const t of ["bush", "mine", "tree"] as const) {
      expect(m.nodes.filter((k) => k.t === t && Math.hypot(k.x - s.x, k.y - s.y) < 14).length).toBeGreaterThanOrEqual(3);
    }
  }
});

test("eine Partie zwischen Computern läuft bis zum Sieg durch", () => {
  const g = new Game(setup(2), 1077), bots = [0, 1].map((i) => new Bot(g, i, 2));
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
