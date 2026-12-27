// tests/kit.test.ts — GEMEINSAM: Räume und Aufstellung der kleinen Spiele
import { expect, test } from "bun:test";
import type { LobbyMsg } from "../src/kit/rooms";
import type { Conn } from "../src/games/types";
import game from "../src/games/querschlaeger/server";
import bomber from "../src/games/kistenkracher/server";

function phone(g: typeof game, room: string, pid: string, watch = false) {
  const got: Record<string, unknown>[] = [];
  const c: Conn = { pid, room, name: pid, watch, send: (d) => void got.push(JSON.parse(d as string)) };
  g.open(c);
  return { c, got, send: (m: unknown) => g.message(c, typeof m === "string" ? m : JSON.stringify(m)), lobby: () => got.findLast((m) => m.t === "lobby") as unknown as LobbyMsg };
}

test("Menschen ersetzen Computer und wählen ihr Team frei", () => {
  const a = phone(game, "KIT1", "anna"), b = phone(game, "KIT1", "bert"), tv = phone(game, "KIT1", "tv11", true);
  expect(a.lobby().seats.length).toBe(6);
  expect(a.lobby().boss && !b.lobby().boss && tv.lobby().you === -1).toBe(true);
  const team = (p: typeof a) => p.lobby().seats[p.lobby().you].team;
  expect(team(a)).not.toBe(team(b));
  b.send({ t: "team", team: team(a) });
  expect(team(b)).toBe(team(a));
  b.send({ t: "set", key: "map", v: "oase" }); b.send({ t: "start" }); // nur der Spielleiter darf das
  expect([b.lobby().settings.map, b.lobby().running]).toEqual(["hof", false]);
  a.send({ t: "set", key: "map", v: "oase" }); a.send({ t: "set", key: "map", v: "quatsch" });
  expect(a.lobby().settings.map).toBe("oase");
  a.send("kein json"); a.send("null"); a.send({ t: "kick", i: -1 }); a.send({ t: "bot", i: "x" });
  a.send({ t: "start" });
  expect(tv.got.some((m) => m.t === "start")).toBe(true);
  game.tick();
  expect(tv.got.at(-1)!.t).toBe("s");
  // Wer mittendrin kommt, übernimmt einen Computerpanzer; Rückkehrer bekommen ihren Platz
  const c = phone(game, "KIT1", "cleo");
  expect(c.lobby().you).toBeGreaterThanOrEqual(0);
  const seat = b.lobby().you;
  game.close(b.c);
  expect(phone(game, "KIT1", "bert").lobby().you).toBe(seat);
  a.send({ t: "lobby" });
  expect(a.lobby().running).toBe(false);
});

test("Leeres Team wird mit einem Computer aufgefüllt, Partie allein möglich", () => {
  const a = phone(game, "KIT2", "anna");
  while (a.lobby().seats.length > 1) a.send({ t: "kick", i: a.lobby().seats.findIndex((s) => s.bot) });
  a.send({ t: "start" });
  expect(a.lobby().seats.map((s) => s.team).sort()).toEqual([0, 1]);
  const b = phone(bomber, "KIT3", "bert");
  while (b.lobby().seats.length > 1) b.send({ t: "kick", i: b.lobby().seats.findIndex((s) => s.bot) });
  b.send({ t: "start" });
  expect(b.lobby().seats.length).toBe(2);
});

test("Neunter Mensch schaut zu und ist nach der Partie dabei, sobald Platz ist", () => {
  const all = Array.from({ length: 9 }, (_, i) => phone(bomber, "KIT4", "spieler" + i));
  expect(all[8].lobby().you).toBe(-1);
  all[0].send({ t: "start" });
  bomber.close(all[3].c);
  all[0].send({ t: "lobby" });
  expect(all[8].lobby().you).toBe(-1); // Platz bleibt kurz für den Rückkehrer frei
  all[0].send({ t: "kick", i: 3 }); all[0].send({ t: "start" }); all[0].send({ t: "lobby" });
  expect(all[8].lobby().you).toBeGreaterThanOrEqual(0);
});
