import { describe, expect, test } from "bun:test";
import {
  addRacer, createKartState, KART_TICK_RATE, LAPS, MAX_RACERS, MIN_FIELD, removeRacer, setInput, startRace, stepKartEngine, type KartState,
} from "../src/games/turbo-kartel/engine";
import { Rooms } from "../src/games/turbo-kartel/host";
import type { Conn } from "../src/games/types";
import { inRange, pointAt, project, TRACKS } from "../src/games/turbo-kartel/track";

function rng(seed: number) {
  return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
}

function race(trackIndex: number, seed = 7): KartState {
  const s = createKartState(rng(seed));
  s.trackIndex = trackIndex;
  s.track = TRACKS[trackIndex];
  addRacer(s, "p1", "Test");
  startRace(s);
  return s;
}

for (const [i, t] of TRACKS.entries()) {
  describe(t.name, () => {
    test("Geometrie: fahrbare Kurven, kein Überlappen auf gleicher Höhe", () => {
      expect(Math.max(...t.k.map(Math.abs))).toBeLessThan(1 / 30);
      const n = t.x.length;
      for (let a = 0; a < n; a++) {
        for (let b = a + 20; b < n && n - (b - a) >= 20; b++) {
          const flat = Math.hypot(t.x[a] - t.x[b], t.z[a] - t.z[b]);
          if (flat < t.edge * 2 + 4) expect(Math.abs(t.y[a] - t.y[b])).toBeGreaterThan(8);
        }
      }
      for (const sp of t.sparks) expect(Math.abs(sp.d)).toBeLessThan(t.edge - 1);
    });

    test("pointAt und project sind invers", () => {
      for (let s = 1; s < t.length; s += 17) {
        const p = pointAt(t, s, 4);
        const q = project(t, p.x, p.z, Math.floor(s / t.step));
        expect(Math.abs(q.d - 4)).toBeLessThan(0.3);
        expect(Math.abs(q.s - s)).toBeLessThan(1);
      }
    });

    test("alle Bots kommen in vernünftiger Zeit ins Ziel", () => {
      const s = race(i);
      let falls = 0;
      let bumps = 0;
      let ticks = 0;
      const used = new Set<unknown>();
      while (s.phase !== "finished" && ticks++ < 240 * KART_TICK_RATE) {
        stepKartEngine(s);
        falls += s.events.filter((e) => e.t === "fall").length;
        bumps += s.events.filter((e) => e.t === "bump").length;
        for (const e of s.events) if (e.t === "item") used.add(e.v);
        for (const k of s.karts.values()) expect(Number.isFinite(k.x + k.y + k.z + k.v)).toBe(true);
      }
      expect(s.phase).toBe("finished");
      const time = s.raceTick / KART_TICK_RATE;
      expect(time).toBeGreaterThan(60);
      expect(time).toBeLessThan(150);
      expect(falls).toBeLessThan(12);
      expect(new Set([...s.karts.values()].map((k) => k.place)).size).toBe(s.karts.size);
    });

    test("ohne Lenken bleibt man auf der Strecke bzw. wird zurückgesetzt", () => {
      const s = race(i);
      for (let n = 0; n < 60 * KART_TICK_RATE; n++) {
        setInput(s, "p1", { steer: 0, drift: false, brake: false, item: false });
        stepKartEngine(s);
      }
      const k = s.karts.get("p1")!;
      expect(k.dist).toBeGreaterThan(t.length * 0.5);
      if (!inRange(t.open, k.s)) expect(Math.abs(k.d)).toBeLessThanOrEqual(t.edge);
    });
  });
}

test("Feld auffüllen, Einstieg im Rennen, Ausstieg, voller Raum", () => {
  const s = race(0);
  expect(s.karts.size).toBe(MIN_FIELD);
  addRacer(s, "p2", "Zwei");
  expect(s.karts.size).toBe(MIN_FIELD);
  expect(s.karts.get("p2")!.bot).toBe(false);
  removeRacer(s, "p2");
  expect(s.karts.size).toBe(MIN_FIELD);

  const full = createKartState(rng(1));
  for (let i = 0; i < MAX_RACERS; i++) expect(addRacer(full, `x${i}`)).not.toBeNull();
  expect(new Set([...full.karts.values()].map((k) => k.color)).size).toBe(MAX_RACERS);
  expect(addRacer(full, "zuviel")).toBeNull();
});

test("Module wirken; Schild fängt Treffer ab", () => {
  const s = race(0);
  while (s.phase === "countdown") stepKartEngine(s);
  const me = s.karts.get("p1")!;
  const bot = [...s.karts.values()].find((k) => k.bot)!;
  const use = (item: typeof me.item) => {
    me.item = item;
    setInput(s, "p1", { steer: 0, drift: false, brake: false, item: false });
    stepKartEngine(s);
    setInput(s, "p1", { steer: 0, drift: false, brake: false, item: true });
    stepKartEngine(s);
  };
  bot.shield = 5;
  for (const k of s.karts.values()) k.safe = k === bot ? 0 : 9;
  use("welle");
  expect(bot.spin).toBe(0);
  expect(bot.shield).toBe(0);
  bot.safe = 0;
  use("welle");
  expect(bot.spin).toBeGreaterThan(0);
  use("falle");
  expect(s.traps.length).toBe(1);
  use("haken");
  expect(me.hookTarget).not.toBeNull();
  use("turbo");
  expect(me.boost).toBeGreaterThan(2);
});

test("nächstes Rennen wechselt die Strecke und behält Punkte", () => {
  const s = race(0);
  for (const k of s.karts.values()) k.dist += TRACKS[0].length * LAPS;
  while (s.phase !== "finished") stepKartEngine(s);
  const pts = s.karts.get("p1")!.points;
  expect(pts).toBeGreaterThan(0);
  expect(startRace(s)).toBe(true);
  expect(s.trackIndex).toBe(1);
  expect(s.karts.get("p1")!.points).toBe(pts);
});

test("Räume: Reconnect behält den Platz, kaputte Eingaben schaden nicht, leere Räume verfallen", () => {
  let now = 0;
  const rooms = new Rooms(() => now);
  const got: Record<string, unknown>[] = [];
  const conn = (pid: string, watch = false): Conn => ({
    pid, room: "ABCD", name: pid, watch, send: (d) => void got.push(JSON.parse(String(d))),
  });
  const tv = conn("tv-1", true);
  const old = conn("anna");
  rooms.join(tv);
  rooms.join(old);
  const again = conn("anna");
  rooms.join(again);
  rooms.leave(old); // kommt nach dem Reconnect an
  for (const bad of ["", "null", "[]", "{", '{"dx":"x","drift":1}', '{"type":"track","index":"__proto__"}', '{"type":"pilot","pilot":99}']) rooms.receive(again, bad);
  rooms.receive(again, '{"type":"start_round"}');
  now = 20_000;
  rooms.tick();
  expect(rooms.open()).toEqual([{ code: "ABCD", players: ["anna"], running: true }]);
  expect(got.at(-1)).toMatchObject({ type: "pad_state", phase: "countdown", name: "anna" });
  rooms.leave(again);
  rooms.leave(tv);
  now += 61_000;
  rooms.tick();
  rooms.join(tv);
  expect(rooms.open()[0].players).toEqual([]);
});
