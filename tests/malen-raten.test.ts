import { expect, test } from "bun:test";
import type { Conn } from "../src/games/types";
import { fold, judge, Room } from "../src/games/malen-raten/room";
import { CATS, type Cat, type Ink, type StateMsg } from "../src/games/malen-raten/shared";
import { WORDS } from "../src/games/malen-raten/words";

function table(...names: string[]) {
  let now = 1_000_000, seed = 7;
  const room = new Room("TEST", () => now, () => (seed = (seed * 16807) % 2147483647) / 2147483647);
  const phone = (pid: string, watch = false) => {
    const raw: string[] = [], c: Conn = { pid, room: "TEST", name: pid, watch, send: (d) => void raw.push(d as string) };
    room.join(c);
    const got = () => raw.map((r) => JSON.parse(r) as Record<string, any>);
    return { c, raw, got, send: (m: unknown) => room.receive(c, typeof m === "string" ? m : JSON.stringify(m)), state: () => got().findLast((m) => m.t === "state") as unknown as StateMsg, ink: () => got().filter((m) => m.t === "ink") };
  };
  const wait = (s: number) => { for (let i = 0; i < s * 5; i++) { now += 200; room.tick(); } };
  return { room, phone, wait, all: names.map((n) => phone(n)) };
}

test("Begriffe: keine Dopplungen, nicht zu lang, eindeutig zu raten", () => {
  const all = Object.values(WORDS).flatMap((c) => [...c.easy, ...c.hard]), seen = new Set<string>();
  expect(all.length).toBeGreaterThan(5000);
  expect(Object.keys(WORDS).sort()).toEqual(Object.keys(CATS).sort());
  for (const c of Object.values(WORDS)) { expect(c.easy.length).toBeGreaterThan(20); expect(c.hard.length).toBeGreaterThan(100); }
  expect(all.filter((w) => seen.has(fold(w)) || !seen.add(fold(w)))).toEqual([]);
  for (const w of all) { expect(w.length).toBeLessThan(25); expect(judge(w, w)).toBe("right"); }
});

test("Der Browser bekommt die Begriffe nicht mitgeliefert", async () => {
  const app = await Bun.file("public/games/malen-raten/app.js").text();
  for (const w of ["Schnabeltier", "Schwarzwälder", "Erdmännchen"]) expect(app).not.toContain(w);
});

test("Raten verzeiht Schreibweise, nicht den falschen Begriff", () => {
  for (const [g, w] of [["käse", "Käse"], ["KAESE", "Käse"], ["kase", "Käse"], ["fuss", "Fuß"], ["u boot", "U-Boot"], ["ein Hund", "Hund"], ["tshirt", "T-Shirt"], ["heissluftballon", "Heißluftballon"], ["feuerwehrauto", "Feuerwehrauto"]]) expect([g, judge(g, w)]).toEqual([g, "right"]);
  expect(judge("Banahne", "Banane")).toBe("close");
  expect(judge("Hut", "Hund")).toBe("wrong");
  expect(judge("Maus", "Haus")).toBe("close");
  expect(judge("!!", "Hund")).toBe("wrong");
  expect(judge("elefant im porzelanladen", "Elefant im Porzellanladen")).toBe("right");
});

test("Das Wort verlässt den Server nur an Eingeweihte", () => {
  const { room, phone, wait, all: [a, b, c] } = table("anna", "bert", "cleo"), tv = phone("tv11", true);
  a.send({ t: "start" });
  expect(tv.state()).toMatchObject({ phase: "ready", left: 3000, cat: "", word: "" });
  wait(3);
  const word = room.word;
  expect(a.state()).toMatchObject({ phase: "show", left: 5000, word, swap: true });
  expect(b.state().cat).toBe(a.state().cat);
  for (const p of [b, c, tv]) expect(p.state()).toMatchObject({ phase: "show", word: "", mask: "", swap: false });
  wait(5);
  expect(tv.state()).toMatchObject({ phase: "draw", left: 45_000 });
  expect(a.state().word).toBe(word);
  b.send({ t: "guess", text: word });
  expect(b.state().word).toBe(word);
  wait(40);
  for (const p of [c, tv]) { expect(p.state().phase).toBe("draw"); expect(p.raw.join()).not.toContain(word); expect(p.state().mask).toMatch(/_/); }
  // Hinweis: ein bis zwei Buchstaben, an der richtigen Stelle
  const mask = [...tv.state().mask], open = mask.filter((ch) => /\p{L}/u.test(ch));
  expect(open.length).toBeGreaterThan(0);
  mask.forEach((ch, i) => { if (ch !== "_") expect(ch).toBe([...word][i]); });
  wait(5);
  expect(tv.state()).toMatchObject({ phase: "reveal", word });
});

test("Ganze Partie: jeder malt einmal je Runde, Punkte, Galerie, Neustart", () => {
  const { room, wait, all } = table("anna", "bert", "cleo");
  all[1].send({ t: "set", key: "rounds", v: "3" }); all[0].send({ t: "set", key: "toString", v: "1" }); // darf nur der Spielleiter, und nur Bekanntes
  expect(all[0].state().settings.rounds).toBe("2");
  all[0].send({ t: "start" });
  const drew: number[] = [];
  while (all[0].state().phase !== "end") {
    const d = all[0].state().drawer;
    drew.push(d);
    wait(8);
    all[d].send({ t: "ink", ops: [["s", 0, 1, 100, 100], ["p", 200, 200, 300, 250]] });
    all[d].send({ t: "guess", text: room.word }); // der Maler darf nicht raten
    expect(all[0].state().players[d].got).toBe(false);
    wait(8);
    const [x, y] = [0, 1, 2].filter((i) => i !== d);
    all[x].send({ t: "guess", text: room.word });
    wait(8);
    all[y].send({ t: "guess", text: room.word });
    const s = all[0].state();
    expect(s.phase).toBe("reveal"); // alle haben es
    expect(s.players[x].gain).toBeGreaterThan(s.players[y].gain);
    expect(s.players[y].gain).toBeGreaterThanOrEqual(50);
    expect(s.players[d].gain).toBe(Math.round((s.players[x].gain + s.players[y].gain) / 2));
    wait(7.4);
  }
  expect(drew).toEqual([0, 1, 2, 0, 1, 2]);
  expect(all[2].got().at(-1)!.items.length).toBe(6);
  all[0].send({ t: "start" });
  expect(all[1].state()).toMatchObject({ phase: "ready", round: 1 });
  expect(all[1].state().players.every((p) => p.score === 0)).toBe(true);
});

test("Zeichnen: geprüft, nur vom Maler, Zurück und Nachzügler stimmen", () => {
  const { room, phone, wait, all: [a, b] } = table("anna", "bert");
  a.send({ t: "start" }); wait(8);
  b.send({ t: "ink", ops: [["s", 0, 0, 1, 1]] });
  expect(room.ink).toEqual([]);
  a.send({ t: "ink", ops: [["p", 1, 1], ["s", 99, -3, -50, 5000], ["p", 10, 20], ["p", 10], ["p", "x", 2], ["f", 3, 9999, 5], ["q"], null, ["s"]] });
  expect(room.ink).toEqual([["s", 11, 0, 0, 900, 10, 20], ["f", 3, 1199, 5]]);
  a.send({ t: "ink", ops: [["x"], ["u"], ["u"]] });
  expect(room.ink).toEqual([["s", 11, 0, 0, 900, 10, 20]]);
  expect(a.ink().length).toBe(0); // der Maler bekommt sein eigenes Bild nicht zurück
  expect(b.ink().flatMap((m) => m.ops as Ink[]).map((o) => o[0]).join("")).toBe("spfxuu");
  expect(phone("cleo").ink()[0]).toMatchObject({ full: true, ops: room.ink });
  for (let i = 0; i < 400; i++) a.send({ t: "ink", ops: [["p", ...Array(600).fill(5)]] });
  expect(room.ink.flat().length).toBeLessThan(80_100);
  for (const m of ["kein json", "null", "[]", "3", { t: "swap" }, { t: "cat", id: "tiere" }, { t: "guess", text: 5 }, { t: "ink", ops: "x" }]) { a.send(m); b.send(m); }
  expect(room.phase).toBe("draw");
});

test("Knapp daneben erfährt nur, wer geraten hat", () => {
  const { room, wait, all: [a, b, c] } = table("anna", "bert", "cleo");
  a.send({ t: "start" }); wait(8);
  room.word = "Banane";
  b.send({ t: "guess", text: "Bananen" });
  expect(b.got().at(-1)).toMatchObject({ t: "say", kind: "close" });
  expect(c.raw.join()).not.toContain("Bananen");
});

test("Weggehen: Maler wird übersprungen, Rückkehrer behält Punkte, Nachzügler malt noch, allein endet es", () => {
  const { room, phone, wait, all: [a, b, c] } = table("anna", "bert", "cleo");
  a.send({ t: "start" }); wait(8);
  b.send({ t: "guess", text: room.word });
  const score = b.state().players[1].score;
  room.leave(c.c); // der Letzte, der noch riet, geht
  expect(b.state().phase).toBe("reveal");
  const d = phone("dora");
  wait(7.4);
  expect(b.state()).toMatchObject({ phase: "ready", drawer: 1 });
  room.leave(b.c);
  wait(11);
  expect(a.state()).toMatchObject({ phase: "ready", drawer: 3 }); // cleo fehlt auch, dora ist dran
  const again = phone("bert");
  expect(again.state().players[1]).toMatchObject({ on: true, score });
  room.leave(again.c); room.leave(d.c);
  wait(11 + 7 + 60);
  expect(a.state().phase).toBe("end");
});

test("Begriff tauschen: einmal, nur der Maler, die Uhr beginnt neu", () => {
  const { room, wait, all: [a, b] } = table("anna", "bert");
  a.send({ t: "start" }); a.send({ t: "swap" });
  expect(room.word).toBe("");
  wait(5);
  const first = room.word;
  b.send({ t: "swap" });
  expect(room.word).toBe(first);
  a.send({ t: "swap" });
  const second = room.word;
  expect(second).not.toBe(first);
  expect(a.state()).toMatchObject({ phase: "show", word: second, left: 5000, swap: false });
  a.send({ t: "swap" });
  expect(room.word).toBe(second);
});

test("Nur gewählte Kategorien kommen dran, keine Wiederholungen, Zeit einstellbar", () => {
  const { room, wait, all: [a, b] } = table("anna", "bert");
  b.send({ t: "cat", id: "tiere" }); a.send({ t: "cat", id: "constructor" });
  expect(a.state().cats).toEqual([]);
  for (const id of ["tiere", "sport", "essen", "essen"]) a.send({ t: "cat", id });
  a.send({ t: "set", key: "words", v: "leicht" }); a.send({ t: "set", key: "rounds", v: "3" }); a.send({ t: "set", key: "time", v: "30" }); a.send({ t: "set", key: "time", v: "5" });
  expect(b.state().cats).toEqual(["tiere", "sport"]);
  const words: string[] = [];
  for (let game = 0; game < 5; game++) {
    a.send({ t: "start" });
    while (a.state().phase !== "end") {
      wait(8);
      expect(a.state().total).toBe(30_000);
      const cat = a.state().cat as Cat;
      expect(["tiere", "sport"]).toContain(cat);
      expect(WORDS[cat].easy).toContain(room.word);
      words.push(room.word);
      wait(37.4);
    }
  }
  expect(words.length).toBe(30);
  expect(new Set(words).size).toBe(30);
  a.send({ t: "lobby" }); a.send({ t: "cat", id: "alle" });
  expect(a.state().cats).toEqual([]);
});
