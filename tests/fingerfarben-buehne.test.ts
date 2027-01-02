import { expect, test } from "bun:test";
import { STAGED } from "../src/games/fingerfarben/client/play/list";
import { spread } from "../src/games/fingerfarben/client/play/spread";
import { PICTURES } from "../src/games/fingerfarben/client/pictures";
import { openSheets } from "../src/games/fingerfarben/packs";
import { Room } from "../src/games/fingerfarben/room";
import { TEXTURES, type ServerMsg, type SheetId, type Stroke } from "../src/games/fingerfarben/shared";
import type { Conn } from "../src/games/types";

// Die App-Brücke greift beim Laden auf window zu; hier genügt ein leeres Fenster
const world = globalThis as { window?: unknown }, had = "window" in world;
if (!had) world.window = {};
const { lines } = await import("../src/games/fingerfarben/client/play/cut");
const { SCRIPTS } = await import("../src/games/fingerfarben/client/play");
const { PAGES } = await import("../src/games/fingerfarben/client/more");
const { Jobs, once } = await import("../src/games/fingerfarben/client/play/kit");
if (!had) delete world.window;

test("Jedes freie Bild hat eine Geschichte auf der großen Bühne", () => {
  expect(Object.keys(SCRIPTS).sort()).toEqual([...STAGED].sort());
  for (const id of openSheets([])) if (PICTURES[id].areas.length) expect(STAGED.has(id)).toBe(true);
});

test("Die Stücke einer Bühne zeigen auf Flächen, die es im Bild gibt, und hängen an Stücken, die es gibt", () => {
  for (const [id, script] of Object.entries(SCRIPTS)) {
    const { areas } = PICTURES[id as SheetId];
    for (const [name, piece] of Object.entries(script!.pieces)) {
      for (const a of piece.areas ?? []) expect(areas[a], `${id}: ${name} sucht Fläche ${a}`).toBeString();
      if (piece.on) expect(script!.pieces[piece.on], `${id}: ${name} hängt an ${piece.on}`).toBeDefined();
    }
  }
});

test("Bilder aus benannten Teilen: jeder Name einmal, das Gegenstück auf dem Blatt, und was hängt, hängt an einem Teil", () => {
  for (const [id, page] of Object.entries(PAGES)) {
    const names = page.bits.map((b) => b.name);
    expect(new Set(names).size, id).toBe(names.length);
    for (const b of page.bits) if (b.on) expect(names, `${id}: ${b.name}`).toContain(b.on);
    // Nur Spielzeug zerfällt in Teile, alle anderen spielen mit etwas
    expect(Boolean(page.thing), id).toBe(page.gait !== "toy");
    for (const [x, y] of page.thing ? [page.thing.at, page.at] : [page.at]) expect(x >= 0 && x <= 1600 && y >= 0 && y <= 1200, id).toBe(true);
    if (page.plot === "lift") expect(page.spot, id).toBeDefined();
  }
});

test("Der eigene Linienleser versteht jede Form der Bühnenbilder", () => {
  for (const id of STAGED) for (const d of PICTURES[id].areas) {
    const pts = lines(d).flat();
    expect(pts.length).toBeGreaterThan(2);
    expect(pts.flat().every(Number.isFinite)).toBe(true);
  }
  // Viertelkreis mit Radius 100 um den Ursprung
  for (const [x, y] of lines("M100 0A100 100 0 0 1 0 100").flat()) expect(Math.hypot(x, y)).toBeCloseTo(100, 0);
});

test("Der Raum nimmt Wasserfarbe und Fingerfarbe an, Erfundenes nicht", () => {
  const room = new Room("TEST", () => 0), got: ServerMsg[] = [];
  const c: Conn = { pid: "anna", room: "TEST", name: "anna", watch: false, send: (d) => void got.push(JSON.parse(d as string) as ServerMsg) };
  const send = (m: unknown) => room.receive(c, JSON.stringify(m));
  const stroke = (id: string, tex: number): Stroke => ({ id, tex, color: 1, size: 1, region: -1, pts: [10, 10], done: false });
  room.join(c); send({ t: "open", sheet: "dino" });
  [13, 14, 15, -1].forEach((tex, i) => { send({ t: "begin", stroke: stroke(`aaaa-${i}`, tex) }); send({ t: "end", id: `aaaa-${i}` }); });
  send({ t: "open", sheet: "katze" }); send({ t: "open", sheet: "dino" });
  const sheet = got.filter((m) => m.t === "sheet").at(-1)! as Extract<ServerMsg, { t: "sheet" }>;
  expect(sheet.strokes.map((s) => s.tex)).toEqual([13, 14]);
  expect(TEXTURES.length).toBe(12);
});

test("Himmel wird mit dem eigenen Muster zu Ende gemalt, fast leere Blätter bleiben Papier", () => {
  const w = 800, h = 600, paper = [255, 253, 247], tone = (x: number, y: number) => ((x >> 5) + (y >> 5)) % 2 ? [70, 120, 180] : [150, 180, 220];
  const make = (painted: (x: number, y: number) => boolean, known = false) => {
    const px = new Uint8ClampedArray(w * h * 4), seen = new Uint8ClampedArray(w * h * 4);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { px.set([...(painted(x, y) ? tone(x, y) : paper), 255], (y * w + x) * 4); seen[(y * w + x) * 4 + 3] = Math.hypot(x - 400, y - 400) < 120 ? 0 : 255; }
    const real = new Uint32Array(px.slice().buffer);
    for (let k = 0; k < w * h; k++) if (!seen[k * 4 + 3]) px[k * 4] = px[k * 4 + 1] = 0; // dort steht die Figur
    spread(px, seen, w, h, known ? (k) => real[k] : null);
    return (x: number, y: number) => [...px.subarray((y * w + x) * 4, (y * w + x) * 4 + 3)];
  };
  const full = make((x, y) => x > 50 && x < 750 && y > 30);
  // Rand und Loch: dasselbe Karo an derselben Stelle
  for (const [x, y] of [[16, 304], [784, 304], [400, 400], [432, 400], [400, 16]]) expect(full(x, y)).toEqual(tone(x, y));
  const empty = make((x, y) => x < 200 && y < 200);
  expect(empty(700, 500)).toEqual(paper);
  expect(empty(400, 400)).toEqual(paper);
  // Ein paar Striche: hinter der Figur genau das, was dort wirklich gemalt ist
  const line = (x: number, y: number) => x > 60 && x < 740 && y > 380 && y < 420, few = make(line, true);
  for (let x = 24; x < 800; x += 8) for (let y = 300; y < 500; y += 8) expect(few(x, y)).toEqual(line(x, y) ? tone(x, y) : paper);
});

test("Was läuft, geht zu Ende, auch wenn ein Tipp die Geschichte abbricht", () => {
  const jobs = new Jobs();
  let eaten = false, after = false;
  const munch = function* () { eaten = true; yield; yield; eaten = false; };
  const story = (function* () { yield* jobs.wait(munch()); after = true; })();
  story.next(); jobs.run();
  expect(eaten).toBe(true);
  // Ab hier führt niemand die Geschichte weiter
  for (let i = 0; i < 4; i++) jobs.run();
  expect(eaten).toBe(false); expect(jobs.busy).toBe(false);
  // Ohne Tipp wartet sie, bis es fertig ist
  story.next();
  expect(after).toBe(true);
});

test("Ein Ziel bleibt, wo es beim Losfahren war", () => {
  const car = { x: 5 }, to = once(car.x > 0 ? -100 : 100);
  car.x = -5;
  expect(to()).toBe(-100);
});
