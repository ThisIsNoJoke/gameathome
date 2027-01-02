import { Album, strokesOf } from "../src/games/fingerfarben/client/album";
import { expect, test } from "bun:test";
import { ACTORS } from "../src/games/fingerfarben/client/figures";
import { PAGES } from "../src/games/fingerfarben/client/more";
import { PICTURES } from "../src/games/fingerfarben/client/pictures";
import { STAGED } from "../src/games/fingerfarben/client/play/list";
import { Room } from "../src/games/fingerfarben/room";
import { ACTS } from "../src/games/fingerfarben/client/acts";
import { FREE, MAX_REGION, SHEETS, SHOWS, UNDO_WINDOW, VARIANTS, type ServerMsg, type Stroke } from "../src/games/fingerfarben/shared";
import type { Conn } from "../src/games/types";

function table(max?: number) {
  const room = new Room("TEST", () => 0, max);
  const tablet = (pid: string, sheet: string | null = "leer", watch = false) => {
    const got: ServerMsg[] = [], c: Conn = { pid, room: "TEST", name: pid, watch, send: (d) => void got.push(JSON.parse(d as string) as ServerMsg) };
    const send = (m: unknown) => room.receive(c, typeof m === "string" ? m : JSON.stringify(m));
    room.join(c);
    if (sheet) send({ t: "open", sheet });
    const of = <T extends ServerMsg["t"]>(t: T) => got.filter((m): m is Extract<ServerMsg, { t: T }> => m.t === t);
    return { c, got, send, of, sheet: () => of("sheet").at(-1)! };
  };
  return { room, tablet };
}
const stroke = (id: string, more: Partial<Stroke> = {}): Stroke => ({ id, tex: 0, color: 1, size: 1, region: -1, pts: [10, 10], done: false, ...more });

test("Mehrere Finger und Tablets malen gleichzeitig auf einem Blatt, Nachzügler sehen alles", () => {
  const { tablet } = table(), a = tablet("anna"), b = tablet("bennu");
  a.send({ t: "begin", stroke: stroke("aaaa-1") });
  a.send({ t: "begin", stroke: stroke("aaaa-2", { tex: 5 }) });
  b.send({ t: "begin", stroke: stroke("bbbb-1") });
  a.send({ t: "more", id: "aaaa-1", pts: [20, 20, 30, 30] });
  a.send({ t: "end", id: "aaaa-1" });
  expect(b.of("begin").map((m) => m.stroke.id)).toEqual(["aaaa-1", "aaaa-2"]);
  expect(b.of("more")).toEqual([{ t: "more", id: "aaaa-1", pts: [20, 20, 30, 30] }]);
  expect(a.of("begin").map((m) => m.stroke.id)).toEqual(["bbbb-1"]);
  const late = tablet("cleo").sheet().strokes;
  expect(late.map((s) => [s.id, s.pts.length, s.done])).toEqual([["aaaa-1", 6, true], ["aaaa-2", 2, false], ["bbbb-1", 2, false]]);
  expect(JSON.stringify(late)).not.toContain("anna");
});

test("Verschiedene Blätter stören einander nicht und bleiben beim Blättern erhalten", () => {
  const { tablet } = table(), a = tablet("anna"), b = tablet("bennu", "fisch");
  a.send({ t: "begin", stroke: stroke("aaaa-1") });
  expect(b.of("begin")).toEqual([]);
  a.send({ t: "open", sheet: "fisch" });
  expect(b.of("who").at(-1)!.count).toEqual({ fisch: 2 });
  a.send({ t: "open", sheet: "leer" });
  expect(a.sheet().strokes).toMatchObject([{ id: "aaaa-1", done: true }]);
});

test("Zurück nimmt nur den eigenen letzten fertigen Strich, und nur einen frischen", () => {
  const { tablet } = table(), a = tablet("anna"), b = tablet("bennu");
  const paint = (t: typeof a, id: string) => { t.send({ t: "begin", stroke: stroke(id) }); t.send({ t: "end", id }); };
  paint(a, "aaaa-1"); paint(b, "bbbb-1");
  a.send({ t: "undo" }); a.send({ t: "undo" });
  expect(b.of("undo")).toEqual([{ t: "undo", id: "aaaa-1" }]);
  for (let i = 0; i < UNDO_WINDOW; i++) paint(a, `aaaa-${i + 10}`);
  b.send({ t: "undo" });
  expect(b.of("undo")).toHaveLength(1);
});

test("Vor holt Zurückgenommenes in derselben Reihenfolge wieder, bis neu gemalt wird, und jedes Tablet nur seins", () => {
  const { tablet } = table(), a = tablet("anna"), b = tablet("bennu");
  const paint = (t: typeof a, id: string) => { t.send({ t: "begin", stroke: stroke(id) }); t.send({ t: "end", id }); };
  const ids = () => tablet("cleo").sheet().strokes.map((s) => s.id);
  paint(a, "aaaa-1"); paint(a, "aaaa-2"); paint(a, "aaaa-3");
  expect(a.of("steps")).toEqual([{ t: "steps", back: true, forth: false }]);
  a.send({ t: "undo" }); a.send({ t: "undo" });
  b.send({ t: "redo" });
  expect(ids()).toEqual(["aaaa-1"]);
  expect(a.of("steps").at(-1)).toEqual({ t: "steps", back: true, forth: true });
  a.send({ t: "redo" }); a.send({ t: "redo" }); a.send({ t: "redo" });
  expect(ids()).toEqual(["aaaa-1", "aaaa-2", "aaaa-3"]);
  expect(b.of("begin").slice(-2)).toMatchObject([{ stroke: { id: "aaaa-2", done: true } }, { stroke: { id: "aaaa-3", done: true } }]);
  a.send({ t: "undo" });
  paint(b, "bbbb-1"); // andere dürfen weitermalen
  a.send({ t: "redo" });
  expect(ids()).toEqual(["aaaa-1", "aaaa-2", "bbbb-1", "aaaa-3"]);
  a.send({ t: "undo" }); paint(a, "aaaa-4"); a.send({ t: "redo" });
  expect(ids()).toEqual(["aaaa-1", "aaaa-2", "bbbb-1", "aaaa-4"]);
  a.send({ t: "undo" }); a.send({ t: "clear" }); a.send({ t: "redo" });
  expect(ids()).toEqual([]);
});

test("Zurück reicht nie weiter, als der Browser noch einzelne Striche kennt", () => {
  const { tablet } = table(), a = tablet("anna");
  for (let i = 0; i < 100; i++) { a.send({ t: "begin", stroke: stroke(`aaaa-${i}`) }); a.send({ t: "end", id: `aaaa-${i}` }); }
  for (let i = 0; i < 99; i++) a.send({ t: "undo" });
  expect(a.of("undo")).toHaveLength(UNDO_WINDOW);
  expect(a.of("steps").at(-1)).toEqual({ t: "steps", back: false, forth: true });
  for (let i = 0; i < 99; i++) a.send({ t: "redo" });
  expect(tablet("bennu").sheet().strokes.map((s) => s.id)).toEqual(Array.from({ length: 100 }, (_, i) => `aaaa-${i}`));
});

test("Nach einem Funkloch wird ein Strich ersetzt, nicht verdoppelt", () => {
  const { room, tablet } = table(), a = tablet("anna");
  a.send({ t: "begin", stroke: stroke("aaaa-1") });
  room.leave(a.c);
  const again = tablet("anna");
  again.send({ t: "begin", stroke: stroke("aaaa-1", { pts: [1, 1, 2, 2] }) });
  const fremd = tablet("bennu");
  fremd.send({ t: "begin", stroke: stroke("aaaa-1", { pts: [9, 9] }) });
  expect(tablet("cleo").sheet().strokes).toMatchObject([{ id: "aaaa-1", pts: [1, 1, 2, 2] }]);
});

test("Unsinn vom Client wird verworfen, Koordinaten werden begrenzt", () => {
  const { tablet } = table(), a = tablet("anna");
  for (const bad of ["{", "null", "[]", { t: "begin" }, { t: "open", sheet: "constructor" }, { t: "more", id: "aaaa-9", pts: [1, 1] },
    ...[{ pts: [1] }, { pts: ["a", 1] }, { pts: [null, 1] }, { tex: 99 }, { color: -1 }, { size: 1.5 }, { region: MAX_REGION + 1 }, { region: FREE - 1 }, { id: "<b>" }].map((m) => ({ t: "begin", stroke: { ...stroke("aaaa-1"), ...m } }))]) a.send(bad);
  a.send({ t: "begin", stroke: stroke("aaaa-1", { pts: [-9999, 9999.4] }) });
  expect(tablet("bennu").sheet().strokes).toMatchObject([{ id: "aaaa-1", pts: [-100, 1300] }]);
});

test("Leeren trifft nur das eigene Blatt, alte Striche fallen bei vollem Speicher weg", () => {
  const { tablet } = table(6), a = tablet("anna");
  for (let i = 0; i < 5; i++) { a.send({ t: "begin", stroke: stroke(`aaaa-${i}`) }); a.send({ t: "end", id: `aaaa-${i}` }); }
  expect(tablet("bennu").sheet().strokes.map((s) => s.id)).toEqual(["aaaa-2", "aaaa-3", "aaaa-4"]);
  tablet("cleo", "fisch").send({ t: "clear" });
  expect(tablet("dora").sheet().strokes).toHaveLength(3);
  a.send({ t: "clear" });
  expect(a.sheet().strokes).toEqual([]);
});

test("Fernseher zeigt das meistbesuchte Blatt und malt nicht mit", () => {
  const { tablet } = table(), tv = tablet("tv-1", null, true);
  expect(tv.sheet().sheet).toBe("leer");
  tablet("anna", "dino");
  expect(tv.sheet().sheet).toBe("dino");
  tv.send({ t: "begin", stroke: stroke("tttt-1") });
  tv.send({ t: "clear" });
  expect(tablet("bennu", "dino").sheet().strokes).toEqual([]);
});

test("Jedes Blatt hat ein Bild mit gültigen Pfaden", () => {
  for (const id of SHEETS) {
    const p = PICTURES[id];
    expect(p.areas.length).toBeLessThanOrEqual(MAX_REGION + 1);
    for (const d of [...p.areas, ...(p.ink ?? []), ...(p.black ?? [])]) expect(d).toMatch(/^M[\d\s.,MLHVCSQAZmlhvcsqaz-]+$/);
  }
});

test("Es gibt 100 Ausmalbilder, jedes mit eigenem Namen und jedes nur einmal", () => {
  const drawn = SHEETS.filter((id) => PICTURES[id].areas.length);
  expect(drawn).toHaveLength(100);
  expect(new Set(SHEETS).size).toBe(SHEETS.length);
  expect(new Set(SHEETS.map((id) => PICTURES[id].name)).size).toBe(SHEETS.length);
  expect(new Set(drawn.map((id) => PICTURES[id].areas.join())).size).toBe(100);
});

test("Lebendig machen gilt für alle auf dem Blatt, auch Nachzügler; Zurück hält es an", () => {
  const { room, tablet } = table(), a = tablet("anna", "fisch"), b = tablet("bennu", "fisch"), c = tablet("cleo");
  a.send({ t: "play", on: true });
  expect([b.of("play"), c.of("play")]).toEqual([[{ t: "play", on: true, variant: 0 }], []]);
  expect(tablet("dora", "fisch").got.filter((m) => m.t !== "who").map((m) => m.t)).toEqual(["sheet", "play"]);
  b.send({ t: "undo" });
  expect(a.of("play").at(-1)).toMatchObject({ t: "play", on: false });
  const solo = table(), x = solo.tablet("anna", "fisch");
  x.send({ t: "play", on: true });
  solo.room.leave(x.c);
  expect(solo.tablet("bennu", "fisch").of("play")).toEqual([]);
  expect(room.conns.size).toBe(4);
});

test("Album: Bilder überstehen Speichern und Laden, Neues lässt Altes liegen, Kaputtes wird übergangen", () => {
  let text = "", n = 0;
  const make = () => new Album((t) => { text = t; return true; }, () => `x${n++}`), a = make();
  a.put("eins", "fisch", [{ ...stroke("aaaa-1"), pts: [-100, -100, 1700, 1300, 5, 7] }, stroke("aaaa-2")], "", 1);
  a.put("zwei", "fisch", [stroke("aaaa-3")], "", 2);
  a.put("leer", "dino", [], "", 3);
  a.last = "eins"; a.save();
  const b = make(); b.load(text);
  expect([b.last, b.list.map((x) => x.id)]).toEqual(["eins", ["zwei", "eins"]]);
  expect(strokesOf(b.arts.get("eins")!)).toEqual([{ ...stroke("aaaa-1"), pts: [-100, -100, 1700, 1300, 5, 7], done: true }, { ...stroke("aaaa-2"), done: true }]);
  for (const bad of ["", "{", "null", "[[\"quatsch\",[]]]", "{\"arts\":[null,{\"id\":1}]}"]) { const c = make(); c.load(bad); expect(c.list).toEqual([]); }
  // Früheres Format: ein Bild je Blatt
  const old = make(); old.load(JSON.stringify([["fisch", [stroke("aaaa-1")]]]));
  expect(old.list.map((x) => x.sheet)).toEqual(["fisch"]);
  // Aufgehobenes auf den Tisch legen, weitermalen, zurücknehmen
  const { room, tablet } = table(), x = tablet("anna");
  room.lay(x.c, "fisch", [null, { id: 1 }, ...strokesOf(b.arts.get("eins")!)]);
  x.send({ t: "open", sheet: "fisch" });
  expect(x.sheet().strokes).toMatchObject([{ id: "aaaa-1", done: true }, { id: "aaaa-2", done: true }]);
  x.send({ t: "undo" });
  expect(room.take("fisch").map((s) => s.id)).toEqual(["aaaa-1"]);
  room.lay(x.c, "fisch", []);
  expect(room.take("fisch")).toEqual([]);
});

test("Jede Figur verweist auf Formen, die es gibt, und jedes Ausmalbild wird lebendig", () => {
  for (const id of SHEETS) {
    const p = PICTURES[id];
    if (!p.areas.length) continue;
    // Die Bilder aus benannten Teilen (client/more/) gibt es nur auf der großen Bühne
    if (id in PAGES) { expect(STAGED.has(id)).toBe(true); continue; }
    expect(ACTORS[id]?.length).toBeGreaterThan(0);
    for (const part of ACTORS[id]!.flatMap((a) => a.parts)) {
      for (const i of [...part.areas, ...(part.solid ?? []), ...(part.cut ?? [])]) expect(p.areas[i]).toBeString();
      for (const i of part.ink ?? []) expect(p.ink?.[i]).toBeString();
      for (const i of part.black ?? []) expect(p.black?.[i]).toBeString();
    }
  }
});

test("Freie Striche kommen bei den anderen auch als freie an", () => {
  const { tablet } = table(), a = tablet("anna", "fisch"), b = tablet("bennu", "fisch");
  a.send({ t: "begin", stroke: stroke("aaaa-1", { region: FREE }) });
  expect(b.of("begin")[0].stroke.region).toBe(FREE);
});

test("Zauberstab: erst die typische Bewegung, dann gewürfelt, nie zweimal gleich und für alle dieselbe", () => {
  const { tablet } = table(), a = tablet("anna", "bagger"), b = tablet("bennu", "bagger");
  for (let i = 0; i < 200; i++) { a.send({ t: "play", on: true }); a.send({ t: "play", on: false }); }
  const seen = b.of("play").filter((m) => m.on).map((m) => m.variant);
  expect(seen[0]).toBe(0);
  const n = SHOWS.bagger!;
  // Wie aus einem Beutel: in den ersten Runden kommt alles einmal dran, bevor sich etwas wiederholt
  expect(new Set(seen.slice(0, n)).size).toBe(n);
  expect(new Set(seen).size).toBe(n);
  expect(seen.every((v, i) => !i || v !== seen[i - 1])).toBe(true);
  expect(a.of("play")).toEqual(b.of("play"));
});

test("Allein: Der Fernseher zeigt das Tablet, das zuletzt gezaubert hat, Gemeinsames geht vor", () => {
  const { tablet } = table(), a = tablet("anna", null), b = tablet("bennu", null);
  a.send({ t: "solo", wand: false });
  b.send({ t: "solo", wand: true });
  expect([...a.of("mirror"), ...b.of("mirror")]).toEqual([]); // kein Fernseher, keine Übertragung
  const tv = tablet("tv-1", null, true);
  expect(b.of("mirror")).toEqual([{ t: "mirror", on: true }]);
  a.send({ t: "mirror", m: { t: "play", on: true, variant: 1 } });
  expect(tv.of("play")).toEqual([]);
  a.send({ t: "solo", wand: true });
  expect([a.of("mirror").at(-1), b.of("mirror").at(-1)]).toEqual([{ t: "mirror", on: true }, { t: "mirror", on: false }]);
  a.send({ t: "mirror", m: { t: "sheet", sheet: "bus", strokes: [stroke("aaaa-1"), { id: 1 }] } });
  a.send({ t: "mirror", m: { t: "play", on: true, variant: 3 } });
  expect(tv.sheet()).toMatchObject({ sheet: "bus", strokes: [{ id: "aaaa-1" }] });
  expect(tv.of("play")).toEqual([{ t: "play", on: true, variant: 3 }]);
  const before = tv.got.length;
  for (const m of [null, 1, { t: "quit" }, { t: "sheet", sheet: "x", strokes: [] }, { t: "play", on: true, variant: 99 }, { t: "more", id: "aaaa-1", pts: ["x", 1] }, { t: "end", id: "<b>" }]) a.send({ t: "mirror", m });
  expect(tv.got).toHaveLength(before);
  const c = tablet("cleo", "fisch");
  expect(tv.sheet().sheet).toBe("fisch");
  expect(a.of("mirror").at(-1)).toEqual({ t: "mirror", on: false });
  c.send({ t: "solo", wand: false }); // Cleo malt jetzt auch allein, Anna hat zuletzt gezaubert
  expect(a.of("mirror").at(-1)).toEqual({ t: "mirror", on: true });
});

test("Jedes Bild mit eigenen Nummern hat mindestens drei, und der Raum kennt die richtige Anzahl", () => {
  for (const [id, n] of Object.entries(SHOWS)) {
    const list = ACTS[id as keyof typeof ACTS]!;
    expect(list).toHaveLength(n);
    expect(n).toBeGreaterThanOrEqual(3);
    expect(n).toBeLessThanOrEqual(VARIANTS);
    expect(new Set(list.map((s) => s.name)).size).toBe(n);
  }
  expect(Object.keys(ACTS).toSorted()).toEqual(Object.keys(SHOWS).toSorted());
});

test("Album: nur die Striche gesichert, Vorschau später nachgereicht, beides übersteht einen Neustart", () => {
  let text = "";
  const a = new Album((t) => { text = t; return true; }, () => "neu"), again = () => { const b = new Album(() => true, () => "neu"); b.load(text); return b; };
  a.put("alt", "katze", [stroke("aaaa-1")], "bild"); a.put("eins", "dino", [stroke("aaaa-2")], ""); a.last = "eins"; a.save();
  expect(again().arts.get("eins")!.thumb).toBe("");
  expect(again().last).toBe("eins");
  a.put("eins", "dino", [stroke("aaaa-2"), stroke("aaaa-3")], ""); a.save();
  expect(strokesOf(again().arts.get("eins")!).map((s) => s.id)).toEqual(["aaaa-2", "aaaa-3"]);
  a.arts.get("eins")!.thumb = "vorschau"; a.save();
  expect([...again().arts.values()].map((q) => q.thumb)).toEqual(["bild", "vorschau"]);
});
