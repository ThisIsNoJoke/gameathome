import { expect, test } from "bun:test";
import { existsSync } from "node:fs";
import { Box3, type BufferAttribute } from "three";
import type { Conn } from "../src/games/types";
import game from "../src/games/asphaltfieber/server";
import { assist, botInput } from "../src/games/asphaltfieber/bots";
import { CARS, STOCK } from "../src/games/asphaltfieber/cars";
import type { CarKit } from "../src/games/asphaltfieber/client/car";
import { stockKit } from "../src/games/asphaltfieber/client/stock";
import { Drive, Feed } from "../src/games/asphaltfieber/client/drive";
import { LENGTH, makeCar, putOn, stepCars, WIDTH } from "../src/games/asphaltfieber/physics";
import { COUNTDOWN, Race, type Snap } from "../src/games/asphaltfieber/race";
import { at, CURB, getTrack, PIT, place, project, TRACKS } from "../src/games/asphaltfieber/track";
import type { Seat } from "../src/kit/rooms";

const bot = (i: number, level: 1 | 2 | 3 = 2): Seat => ({ pid: null, name: `Bot ${i}`, color: i, team: 0, bot: level, on: true, offAt: 0 });
const human = (i: number): Seat => ({ ...bot(i), pid: `p${i}`, bot: 0 });
const set = (track = "nebeltal", laps = "1", help = "aus") => ({ track, laps, help });
const step = { steer: 0, gas: 1, brake: 0 };

test("Strecken sind geschlossen, breit genug und kreuzen sich nicht", () => {
  for (const { id } of TRACKS) {
    const t = getTrack(id);
    expect(t.length).toBeGreaterThan(2000);
    expect(1 / Math.max(...t.k.map(Math.abs))).toBeGreaterThan(25);
    for (let i = 0; i < t.n; i++) {
      expect(Math.min(t.left[i], t.right[i])).toBeGreaterThan(t.half + CURB);
      expect(Math.abs(t.line[i])).toBeLessThan(t.half);
      expect(Math.hypot(t.x[(i + 1) % t.n] - t.x[i], t.z[(i + 1) % t.n] - t.z[i])).toBeLessThan(t.step * 1.2);
      for (let j = i + 40; j < t.n; j++) if (t.n - j + i > 40) expect(Math.hypot(t.x[i] - t.x[j], t.z[i] - t.z[j])).toBeGreaterThan(50);
    }
  }
});

test("Das Boxengebäude steht auf keiner Strecke im Weg", () => {
  for (const { id } of TRACKS) {
    const t = getTrack(id), c = place(t, PIT.s, at(t.right, t, PIT.s) + PIT.off), o = { i: 0, s: 0, d: 0 };
    for (let a = -PIT.long; a <= PIT.long; a++) for (const b of [-PIT.deep, 0, PIT.deep]) {
      project(t, c.x + Math.sin(c.h) * a - Math.cos(c.h) * b, c.z + Math.cos(c.h) * a + Math.sin(c.h) * b, -1, o);
      expect(o.d - t.right[o.i]).toBeGreaterThan(4);
    }
  }
});

test("project ist die Umkehrung von place", () => {
  const t = getTrack("steinheide"), o = { i: 0, s: 0, d: 0 };
  for (let s = 5; s < t.length - 5; s += 37) for (const d of [-5, 0, 5]) { const p = place(t, s, d); project(t, p.x, p.z, -1, o); expect(Math.abs(o.s - s)).toBeLessThan(0.8); expect(Math.abs(o.d - d)).toBeLessThan(0.3); }
});

for (const { id } of TRACKS) test(`Computer fahren ${id} zu Ende, stärkere sind schneller`, () => {
  const best: number[] = [];
  for (const level of [1, 3] as const) {
    const r = new Race(Array.from({ length: 8 }, (_, i) => bot(i, level)), set(id), null);
    let back = 0;
    for (let k = 0; k < 30 * 200 && !r.over; k++) { r.step(); back += r.snapshot().ev.filter((e) => e[0] === "back").length; }
    expect(r.over).toBe(true); expect(back).toBe(0);
    expect(new Set(r.racers.map((x) => x.rank)).size).toBe(8);
    best.push(Math.min(...r.racers.map((x) => x.best)));
  }
  expect(best[1]).toBeLessThan(best[0]);
});

test("Leitplanke hält jedes Auto auf der Strecke, auch bei Vollgas geradeaus", () => {
  const t = getTrack("steinheide"), c = makeCar(t, 0, 0); c.in = step;
  for (let k = 0; k < 60 * 40; k++) { stepCars(t, [c], false); expect(Number.isFinite(c.x + c.u + c.h)).toBe(true); expect(Math.abs(c.d)).toBeLessThan(Math.max(t.left[c.i], t.right[c.i])); }
});

test("Lenken nach rechts dreht nach rechts, Gras bremst, Bremse hält an", () => {
  const t = getTrack("nebeltal"), a = makeCar(t, 100, 0), b = makeCar(t, 100, 0), g = makeCar(t, 100, t.half + 5);
  for (const c of [a, b, g]) c.u = 40;
  a.in = { steer: 0.3, gas: 0, brake: 0 }; b.in = g.in = { steer: 0, gas: 0, brake: 0 };
  for (let k = 0; k < 30; k++) for (const c of [a, b, g]) stepCars(t, [c], false);
  expect(a.d).toBeGreaterThan(b.d + 0.5); expect(g.u).toBeLessThan(b.u - 1);
  b.in = { steer: 0, gas: 0, brake: 1 }; for (let k = 0; k < 200; k++) stepCars(t, [b], false);
  expect(b.u).toBeLessThan(1);
});

test("Berührung trennt Autos und erhält den Schwung", () => {
  const t = getTrack("nebeltal"), a = makeCar(t, 100, 0), b = makeCar(t, 105.2, 0); a.u = 40; b.u = 20;
  const sum = a.u + b.u; for (let k = 0; k < 20; k++) stepCars(t, [a, b], false);
  expect(b.s - a.s).toBeGreaterThan(3); expect(b.u).toBeGreaterThan(a.u); expect(Math.abs(a.u + b.u - sum)).toBeLessThan(4);
});

test("vor dem Start steht alles, danach zählt der Server Runden nur vorwärts", () => {
  const r = new Race([bot(0), bot(1)], set(), null), x = r.racers.map((q) => q.car.x);
  while (r.time < -0.1) r.step();
  r.racers.forEach((q, i) => expect(Math.abs(q.car.x - x[i])).toBeLessThan(0.01));
  const c = r.racers[0].car, t = r.track;
  putOn(t, c, 4, 0); r.step(); putOn(t, c, t.length - 4, 0); r.step(); putOn(t, c, 4, 0); for (let k = 0; k < 30; k++) r.step();
  expect(r.racers[0].lap).toBe(0);
});

test("ungültige Eingaben werden begrenzt oder verworfen", () => {
  const r = new Race([human(0), bot(1)], set(), null), q = r.racers[0];
  r.input(0, { k: "a", q: 0, l: [[99, -4, "x"], [NaN, 5, 0.5], "nix", null] });
  expect(q.queue).toEqual([{ steer: 1, gas: 0, brake: 0 }, { steer: 0, gas: 1, brake: 0.5 }]);
  r.input(0, { k: 5, q: 0, l: [[0, 0, 0]] }); r.input(0, { k: "a", q: 0, l: Array(500).fill([0, 0, 0]) }); r.input(7, { k: "a", q: 0, l: [] });
  expect(q.queue.length).toBe(2);
});

test("Fahrhilfe hält das Auto ohne Daumen auf der Straße, auf jeder Strecke eine ganze Runde", () => {
  for (const { id } of TRACKS) for (const help of ["viel", "etwas"] as const) {
    const t = getTrack(id), c = makeCar(t, 5, 0); let off = 0, way = 0;
    for (let k = 0; k < 60 * 100 && way < t.length; k++) { const s = c.s; c.in = assist(t, c, step, help); stepCars(t, [c], false); way += (((c.s - s) % t.length) + 1.5 * t.length) % t.length - t.length / 2; if (Math.abs(c.d) > t.half + CURB) off++; }
    expect(way).toBeGreaterThanOrEqual(t.length);
    expect(off).toBe(0);
  }
});

test("solange vom Handy nichts kommt, fährt ein Computer, danach sofort wieder der Mensch", () => {
  const r = new Race([human(0), bot(1)], set(), null), q = r.racers[0];
  while (r.time < 25) r.step();
  expect(q.car.u).toBeGreaterThan(15); expect(Math.abs(q.car.d)).toBeLessThan(r.track.half + CURB);
  r.input(0, { k: "a", q: 0, l: [[1, 0, 1], [1, 0, 1]] }); r.step(); expect(q.car.in).toEqual({ steer: 1, gas: 0, brake: 1 });
});

/** Handy und Server mit Laufzeit in beide Richtungen, beide rechnen mit 60 Schritten je Sekunde */
function network(delay: number) {
  const seats = [human(0), bot(1), bot(2), bot(3)], race = new Race(seats, set("nebeltal", "3"), null), up: [number, string][] = [], down: [number, string][] = [];
  let frame = 0, worst = 0, jump = 0, last: { x: number; z: number } | null = null;
  const drive = new Drive(race.track, 0, 4, (m) => up.push([frame + delay, JSON.stringify(m)])), out = { x: 0, z: 0, h: 0 };
  for (; frame < 60 * 40; frame++) {
    while (up.length && up[0][0] <= frame) race.input(0, JSON.parse(up.shift()![1]));
    if (frame % 2 === 0) { race.step(); down.push([frame + delay, JSON.stringify(race.snapshot())]); }
    while (down.length && down[0][0] <= frame) drive.snap(JSON.parse(down.shift()![1]) as Snap);
    drive.run(1 / 60, () => botInput(race.track, drive.cars, 0, 2, 0));
    const p = drive.pose(0, out), v = drive.cars[0].u / 60;
    if (last && drive.time > 0.5) { jump = Math.max(jump, Math.hypot(p.x - last.x, p.z - last.z) - v); worst = Math.max(worst, Math.hypot(drive.err[0].x, drive.err[0].z)); }
    last = { x: p.x, z: p.z };
  }
  return { race, drive, worst, jump };
}
test("Vorausrechnen am Handy bleibt bei 50 ms je Richtung nah am Server und ruckelt nicht", () => {
  const { race, drive, worst, jump } = network(3);
  expect(race.racers[0].way).toBeGreaterThan(1000);
  expect(worst).toBeLessThan(1.5);
  expect(jump).toBeLessThan(0.25);
  expect(drive.cars[0].s - race.racers[0].car.s).toBeGreaterThan(0);
});

test("Wer weg ist, wird vertreten, und der neue Start beginnt bei null", () => {
  const got: Record<string, any[]> = {}, conn = (pid: string, watch = false): Conn => ({ pid, room: "AFTS", name: pid, watch, send: (d) => { (got[pid] ??= []).push(JSON.parse(d as string)); } });
  const a = conn("anna1"), tv = conn("tv123", true); game.open(tv); game.open(a);
  game.message(a, JSON.stringify({ t: "set", key: "track", v: "kap-brise" })); game.message(a, JSON.stringify({ t: "set", key: "laps", v: "1" })); game.message(a, JSON.stringify({ t: "start" }));
  const start = got.tv123.find((m) => m.t === "start"); expect(start.track).toBe("kap-brise"); expect(start.seats).toHaveLength(6);
  game.tick(); const first = got.anna1.at(-1); expect(first.t).toBe("s"); const s = first.s as Snap; expect(s.c).toHaveLength(6); expect(s.n / 60).toBeLessThan(COUNTDOWN);
  expect(JSON.stringify(s).length).toBeLessThan(1200);
  // Genau der Weg am Handy: aus dem ersten Stand und den Änderungen wird immer ein vollständiger Stand
  for (const who of ["anna1", "tv123"]) got[who] = got[who].slice(-1);
  for (let i = 0; i < 5; i++) game.tick();
  for (const who of ["anna1", "tv123"]) {
    const feed = new Feed(), all = got[who].map((m) => feed.take(m)), drive = new Drive(getTrack("kap-brise"), 0, 6, () => {});
    expect(got[who].slice(1).every((m) => m.t === "d")).toBe(true);
    for (const x of all) { expect(x!.c).toHaveLength(6); expect(x!.c.every((c) => c.length === 18 && c.every(Number.isFinite))).toBe(true); expect(Array.isArray(x!.ev)).toBe(true); drive.snap(x!); }
  }
  expect(new Feed().take({ t: "d", d: {} })).toBeNull();
  game.close(a); game.close(tv);
});

test("Ein Fernseher an zu dünner Leitung bleibt am Rennen dran, statt immer weiter zurückzufallen", () => {
  // Je Takt kommt nur ein halber Stand durch, der Rest wartet in der Schlange
  const line: string[] = [], feed = new Feed(); let worst = 0, shown = 0;
  const tv: Conn = { pid: "tvslow", room: "DUENN", name: "", watch: true, send: (d) => { line.push(d as string); } };
  const a: Conn = { pid: "anna2", room: "DUENN", name: "Anna", watch: false, send: () => {} };
  game.open(tv); game.open(a); game.message(a, JSON.stringify({ t: "start" })); line.length = 0;
  for (let k = 0; k < 30 * 60; k++) {
    game.tick();
    if (k % 2 || !line.length) continue;
    const m = JSON.parse(line.shift()!), s = feed.take(m); if (!s) continue;
    shown = s.n; game.message(tv, JSON.stringify({ t: "got", got: m.n }));
    if (k > 300) worst = Math.max(worst, line.length);
  }
  expect(shown).toBeGreaterThan(0);
  expect(worst).toBeLessThan(30);
  game.close(a); game.close(tv);
});

test("alle Bilder und Netze liegen im Repo, nichts kommt aus dem Internet", async () => {
  for (const f of ["car.bin", "cars-top.webp", "asphalt.webp", "grass.webp", "gravel.webp", "forest.webp", "trees-hd.webp", "noise.webp", "tufts.webp", "trees.webp", "trees-n.webp", "trees-top.webp", "sky-morgen.webp", "sky-nachmittag.webp", "sky-kueste.webp"]) expect(existsSync(`public/games/asphaltfieber/assets/${f}`)).toBe(true);
  for (const f of ["index.html", "style.css"]) expect((await Bun.file(`public/games/asphaltfieber/${f}`).text()).replace(/http:\/\/www\.w3\.org\S*/g, "")).not.toMatch(/https?:\/\//);
});

test("Autowahl: Menschen behalten ihre, auch über einen Verbindungswechsel, Computer fahren Stock Cars", () => {
  const got: any[] = [], conn = (pid: string): Conn => ({ pid, room: "AFAUTO", name: pid, watch: false, send: (d) => { got.push(JSON.parse(d as string)); } });
  const old = conn("wahl1"), a = conn("wahl1"), say = (m: object) => game.message(a, JSON.stringify(m)); game.open(old); game.open(a);
  say({ t: "car", v: "komet" }); say({ t: "car", v: "gibtsnicht" }); say({ t: "car" }); game.close(old); say({ t: "start" });
  const start = got.find((m) => m.t === "start"), you = got.findLast((m) => m.t === "lobby").you;
  start.seats.forEach((s: { car: number; bot: number }, i: number) => i === you ? expect(CARS[s.car].id).toBe("komet") : expect(s.car).toBeLessThan(STOCK));
  expect(new Set(start.seats.map((s: { car: number }) => s.car)).size).toBeGreaterThan(3);
  game.close(a);
});

test("Stock Cars haben saubere Netze in der Größe, mit der gerechnet wird", () => {
  const base = { geo: {}, wheels: { WheelFrontL: [0.97, 0.38, 1.48], WheelRearR: [-0.98, 0.38, -1.31] }, blob: null } as unknown as CarKit;
  for (let m = 0; m < STOCK; m++) {
    const { geo } = stockKit(m, base);
    for (const [name, g] of Object.entries(geo)) if (g) for (const a of ["position", "normal"]) expect([name, a, Array.from(g.getAttribute(a).array).every(Number.isFinite)]).toEqual([name, a, true]);
    const b = new Box3().setFromBufferAttribute(geo.body0.getAttribute("position") as BufferAttribute);
    expect(b.max.z - b.min.z).toBeGreaterThan(LENGTH - 0.1); expect(b.max.z - b.min.z).toBeLessThan(LENGTH + 0.5); expect(b.max.x - b.min.x).toBeLessThan(WIDTH + 0.3); expect(b.min.y).toBeGreaterThan(0.05);
    expect(geo.body2.getAttribute("position").count).toBeLessThan(geo.body1.getAttribute("position").count); expect(geo.body1.getAttribute("position").count).toBeLessThan(geo.body0.getAttribute("position").count);
  }
});
