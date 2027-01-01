// tests/party.test.ts — GEMEINSAM (Branch "basis")
import { expect, test } from "bun:test";
import type { Conn } from "../src/games/types";
import { parseIfconfig, parseOverride, rankAddresses } from "../src/net";
import { Session } from "../src/party/session";

type State = { t: string; phase: string; you: number; room: string; left: number | null; askLeft: number | null; tie: boolean; need: number; game: { id: string } | null; members: { name: string; on: boolean; vote: string | null }[]; games: { id: string; playable: boolean }[] };

function setup(random = () => 0) {
  let now = 1000;
  const s = new Session(() => now, random);
  const connect = (pid: string, name = pid, watch = false) => {
    let last: State | null = null;
    const conn: Conn = { pid, room: "HAUS", name, watch, send: (d) => { last = JSON.parse(String(d)) as State; } };
    s.join(conn);
    return { conn, say: (m: unknown) => s.receive(conn, typeof m === "string" ? m : JSON.stringify(m)), get state() { return last!; } };
  };
  const wait = (ms: number) => { now += ms; s.tick(); };
  return { s, connect, wait };
}

test("Alle stimmen ab, die Mehrheit gewinnt, alle landen im selben frischen Raum", () => {
  const { connect, wait } = setup(Math.random);
  const tv = connect("tv-1", "", true), a = connect("anna"), b = connect("ben"), c = connect("cleo");
  a.say({ t: "vote", game: "turbo-kartel" });
  b.say({ t: "vote", game: "turbo-kartel" });
  wait(0);
  expect(a.state.left).toBe(30_000);
  c.say({ t: "vote", game: "winterreich" });
  wait(0);
  expect(a.state.left).toBe(6_000);
  wait(6_000);
  expect(tv.state).toMatchObject({ phase: "reveal", game: { id: "turbo-kartel" }, tie: false });
  wait(3_500);
  expect([tv, a, b, c].map((x) => x.state.phase)).toEqual(Array(4).fill("playing"));
  expect(new Set([tv, a, b, c].map((x) => x.state.room)).size).toBe(1);
  expect(tv.state.room).toMatch(/^[A-Z0-9]{4}$/);
});

test("Zurück zur Auswahl braucht eine Mehrheit der Anwesenden", () => {
  const { s, connect, wait } = setup();
  const tv = connect("tv-1", "", true), a = connect("anna"), b = connect("ben"), c = connect("cleo");
  for (const p of [a, b, c]) p.say({ t: "vote", game: "orb-rush" });
  a.say({ t: "go" });
  wait(3_500);
  expect(a.state).toMatchObject({ phase: "playing", need: 2 });
  a.say({ t: "again" });
  tv.say({ t: "again" }); // der Bildschirm zählt nicht mit
  wait(0);
  expect(a.state.phase).toBe("playing");
  s.leave(c.conn);
  s.leave(b.conn); // nur noch Anna da
  wait(0);
  expect(a.state).toMatchObject({ phase: "vote", game: null });
  expect(a.state.members.map((m) => m.vote)).toEqual([null, null, null]);
});

test("Neues Spiel: Ein stummes Handy blockiert nicht, ein ausdrückliches Weiterspielen schon", () => {
  const { connect, wait } = setup();
  const tv = connect("tv-1", "", true), a = connect("anna"), b = connect("ben"); // ben bleibt verbunden, antwortet aber nicht
  const play = () => {
    for (const p of [a, b]) p.say({ t: "vote", game: "turbo-kartel" });
    a.say({ t: "go" });
    wait(3_500);
    expect(a.state.phase).toBe("playing");
  };
  play();
  a.say({ t: "again" });
  wait(0);
  expect(b.state.askLeft).toBe(20_000);
  wait(19_000);
  expect(a.state.phase).toBe("playing");
  wait(1_000);
  expect([tv, a, b].map((x) => x.state.phase)).toEqual(["vote", "vote", "vote"]);

  play();
  a.say({ t: "again" });
  wait(0);
  b.say({ t: "again", on: false });
  wait(60_000);
  expect(a.state.phase).toBe("playing");
  // Zurückgezogen und neu gefragt: Das alte Nein zählt nicht mehr, die Frist beginnt von vorn
  a.say({ t: "again", on: false });
  wait(0);
  expect(a.state.askLeft).toBeNull();
  a.say({ t: "again" });
  wait(0);
  expect(a.state.phase).toBe("playing");
  wait(20_000);
  expect(a.state.phase).toBe("vote");
});

test("Allein startet nichts von selbst; Nachzügler verlängern die Bedenkzeit", () => {
  const { connect, wait } = setup();
  const a = connect("anna");
  a.say({ t: "vote", game: "winterreich" });
  wait(60_000);
  expect(a.state).toMatchObject({ phase: "vote", left: null });
  const b = connect("ben");
  b.say({ t: "vote", game: "winterreich" });
  wait(0);
  wait(5_000);
  const c = connect("cleo");
  wait(1_500);
  expect(c.state).toMatchObject({ phase: "vote", left: 30_000 });
});

test("Spiele mit gemeinsamem Bildschirm sind ohne Bildschirm nicht wählbar", () => {
  const { s, connect, wait } = setup();
  const a = connect("anna"), tv = connect("tv-1", "", true);
  a.say({ t: "vote", game: "turbo-kartel" });
  wait(0);
  expect(a.state.members[0].vote).toBe("turbo-kartel");
  s.leave(tv.conn);
  wait(0);
  expect(a.state.members[0].vote).toBeNull();
  a.say({ t: "go" });
  wait(0);
  expect(a.state.phase).toBe("vote");
  expect(a.state.games.find((g) => g.id === "winterreich")!.playable).toBe(true);
});

test("Gleichstand entscheidet das Los", () => {
  const { connect, wait } = setup(() => 0.99);
  const a = connect("anna"), b = connect("ben");
  connect("tv-1", "", true);
  a.say({ t: "vote", game: "winterreich" });
  b.say({ t: "vote", game: "orb-rush" });
  b.say({ t: "go" });
  wait(0);
  expect(a.state).toMatchObject({ phase: "reveal", tie: true, game: { id: "orb-rush" } });
});

test("Reconnect, persönliche Links, kaputte Nachrichten, Aufräumen", () => {
  const { s, connect, wait } = setup(Math.random);
  const old = connect("anna");
  old.say({ t: "vote", game: "winterreich" });
  const again = connect("anna", ""); // persönlicher Link ohne Namen
  s.leave(old.conn);
  for (const bad of ["", "null", "7", "[]", "{", '{"t":"vote","game":{}}', '{"t":"vote","game":"__proto__"}']) again.say(bad);
  again.say({ t: "vote", game: "winterreich" });
  wait(0);
  expect(again.state.members).toMatchObject([{ name: "anna", on: true, vote: "winterreich" }]);
  expect(JSON.stringify(again.state)).not.toContain("pid");
  expect(connect("neu1", "").state.t).toBe("name");
});

test("Nur die laufende Partie ist erreichbar; wer lange weg war, fängt bei der Auswahl an", () => {
  const { s, connect, wait } = setup(Math.random);
  const tv = connect("tv-1", "", true), a = connect("anna"), b = connect("ben");
  for (const p of [a, b]) p.say({ t: "vote", game: "winterreich" });
  a.say({ t: "go" });
  expect(s.round("winterreich")).toBeNull();
  wait(3_500);
  const room = a.state.room;
  expect(s.round("winterreich")).toBe(room);
  expect(s.round("turbo-kartel")).toBeNull();

  s.leave(b.conn);
  wait(9 * 60_000);
  const soon = connect("ben", ""); // kurze Pause: Platz ist noch da
  wait(0);
  expect(soon.state.t).toBe("state");
  s.leave(soon.conn);
  wait(11 * 60_000);
  expect(connect("ben", "").state.t).toBe("name");
  expect(a.state.phase).toBe("playing");

  s.leave(a.conn); // alle weg, nur der Fernseher läuft noch
  wait(11 * 60_000);
  expect(tv.state).toMatchObject({ phase: "vote", members: [] });
  expect(s.round("winterreich")).toBeNull();
});

test("Adressen: Hotspot vor WLAN, kein Mobilfunk, ADVERTISE_HOST mit und ohne Port", () => {
  const text = "lo: flags=73  mtu 65536\n        inet 127.0.0.1  netmask 255.0.0.0\n\nrmnet0: flags=65\n        inet 100.70.1.2\n\nwlan0: flags=4163\n        inet 192.168.1.3  netmask 255.255.255.0\n\nswlan0: flags=4163\n        inet 10.20.30.40  netmask 255.255.255.0\n";
  expect(rankAddresses(parseIfconfig(text))).toEqual([{ ip: "10.20.30.40", label: "Hotspot" }, { ip: "192.168.1.3", label: "WLAN" }]);
  expect(parseOverride("10.0.0.1:3000", 3000)).toBe("10.0.0.1:3000");
  expect(parseOverride("http://10.0.0.1/", 3000)).toBe("10.0.0.1:3000");
  expect(parseOverride(undefined, 3000)).toBeNull();
});
