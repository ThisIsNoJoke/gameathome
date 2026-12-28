import { describe, expect, test } from "bun:test";
import {
  addRacer, BOT_LEVELS, createKartState, humans, KART_TICK_RATE, LAPS, MAX_RACERS, MIN_FIELD, removeRacer, selectBotLevel, setInput, startRace, stepKartEngine, type KartState,
} from "../src/games/turbo-kartel/engine";
import { Rooms } from "../src/games/turbo-kartel/host";
import type { Conn } from "../src/games/types";
import { inRange, pointAt, project, TRACKS } from "../src/games/turbo-kartel/track";

function rng(seed: number) {
  return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
}

function race(trackIndex: number, seed = 7, level = 4): KartState {
  const s = createKartState(rng(seed));
  s.botLevel = level;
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
  expect(got.at(-1)).toMatchObject({ type: "pad_state", phase: "countdown", name: "anna", ride: "car", air: false, drift: false });
  rooms.leave(again);
  rooms.leave(tv);
  now += 61_000;
  rooms.tick();
  rooms.join(tv);
  expect(rooms.open()[0].players).toEqual([]);
});

test("Bots werden von Stufe zu Stufe schneller und kommen auch langsam über jede Lücke", () => {
  for (const i of TRACKS.keys()) {
    let before = 0;
    for (const level of BOT_LEVELS.keys()) {
      const s = race(i, 7, level);
      let falls = 0;
      while (s.phase !== "finished") {
        stepKartEngine(s);
        falls += s.events.filter((e) => e.t === "fall" && s.karts.get(e.id)!.bot).length;
      }
      const bots = [...s.karts.values()].filter((k) => k.bot);
      const share = bots.reduce((a, k) => a + k.dist, 0) / bots.length / (TRACKS[i].length * LAPS);
      expect(falls).toBeLessThan(4);
      if (level < 3) {
        expect(share).toBeGreaterThan(before + 0.03);
        expect(humans(s)[0].place).toBe(1);
      }
      before = share;
    }
  }
});

test("Stärke der Bots lässt sich nur zwischen den Rennen und nur gültig wählen", () => {
  const s = createKartState(rng(1));
  for (const bad of [-1, 99, NaN, 1.5]) selectBotLevel(s, bad);
  expect(BOT_LEVELS[s.botLevel]).toBe("Leicht");
  selectBotLevel(s, 0);
  addRacer(s, "p1");
  startRace(s);
  selectBotLevel(s, 5);
  expect(s.botLevel).toBe(0);
});

test("Lenkung: Zucken am Daumen kommt gedämpft an, voller Einschlag bleibt möglich", () => {
  const s = race(0);
  while (s.phase === "countdown") stepKartEngine(s);
  const me = s.karts.get("p1")!;
  const steer = (v: number, ticks: number) => {
    for (let i = 0; i < ticks; i++) {
      setInput(s, "p1", { steer: v, drift: false, brake: false, item: false });
      stepKartEngine(s);
    }
  };
  let most = 0;
  for (let i = 0; i < 30; i++) {
    steer(i % 2 ? 0.6 : -0.6, 1);
    most = Math.max(most, Math.abs(me.wheel));
  }
  expect(most).toBeLessThan(0.3);
  steer(1, 12);
  expect(me.wheel).toBeGreaterThan(0.95);
  steer(0, 9);
  expect(Math.abs(me.wheel)).toBeLessThan(0.05);
});

describe("Drift", () => {
  /** Fährt ab Streckenmeter from eine Weile mit DRIFT; thumb liefert die Lenkung nach der ersten Zehntelsekunde */
  const slide = (track: number, from: number, dir: number, thumb: number, seconds: number, drift = true) => {
    const s = race(track);
    while (s.phase === "countdown") stepKartEngine(s);
    for (const id of [...s.karts.keys()]) if (id !== "p1") s.karts.delete(id);
    const me = s.karts.get("p1")!, p = pointAt(s.track, from, 0);
    Object.assign(me, { x: p.x, y: p.y, z: p.z, h: p.h, v: 38, s: from, d: 0, dist: from, seg: Math.floor(from / s.track.step), wheel: 0, sparks: 0 });
    let out = -Infinity, turned = 0, boost = 0;
    for (let i = 0; i < seconds * KART_TICK_RATE; i++) {
      const h = me.h;
      setInput(s, "p1", { steer: i < 3 ? dir * 0.3 : dir * thumb, drift, brake: false, item: false });
      stepKartEngine(s);
      turned += Math.atan2(Math.sin(h - me.h), Math.cos(h - me.h)) * dir;
      out = Math.max(out, Math.abs(me.d) - s.track.halfWidth);
    }
    setInput(s, "p1", { steer: 0, drift: false, brake: false, item: false });
    stepKartEngine(s);
    boost = me.boost;
    return { turned, out, boost };
  };
  const bend = (t: (typeof TRACKS)[number], at: number) => { const a = pointAt(t, at + 25).h - pointAt(t, at).h; return -Math.atan2(Math.sin(a), Math.cos(a)); };

  test("dreht nie stärker als normales Lenken, Gegenlenken hebt ihn auf", () => {
    const t = TRACKS[7], straight = Array.from({ length: 200 }, (_, i) => i * 6).find((s) => [0, 15, 30].every((d) => Math.abs(bend(t, s + d)) < 0.05))!;
    for (const dir of [-1, 1]) {
      expect(slide(7, straight, dir, 1, 0.5).turned).toBeLessThanOrEqual(slide(7, straight, dir, 1, 0.5, false).turned + 0.02);
      expect(slide(7, straight, dir, 0, 0.5).turned).toBeLessThan(0.2);
      expect(Math.abs(slide(7, straight, dir, -1, 0.5).turned)).toBeLessThan(0.1);
    }
  });

  test("hält auf jeder Strecke die Kurve fast von selbst und bringt Schub", () => {
    let curves = 0;
    for (const [i, t] of TRACKS.entries()) for (let s = 20; s < t.length - 80; s += 20) {
      const a = bend(t, s), b = bend(t, s + 25), calm = !t.gaps.some(([from, to]) => s + 80 > from && s < to + 20);
      if (!calm || Math.abs(a) < 0.3 || Math.abs(b) < 0.3 || a * b < 0) continue;
      const r = slide(i, s, Math.sign(a), 0.15, 1.2);
      curves++;
      expect(r.out).toBeLessThan(0);
      expect(r.boost).toBeGreaterThan(0.5);
    }
    expect(curves).toBeGreaterThan(40);
  });
});

test("Wer trifft, erfährt wen; eigene Fallen zählen nicht", () => {
  const s = race(0);
  while (s.phase === "countdown") stepKartEngine(s);
  const me = s.karts.get("p1")!;
  const bot = [...s.karts.values()].find((k) => k.bot)!;
  const lay = (owner: string, on: typeof me) => {
    for (const k of s.karts.values()) k.safe = 9;
    on.safe = on.shield = 0;
    s.traps = [{ id: 99, owner, x: on.x, y: on.y, z: on.z, armed: 0 }];
    stepKartEngine(s);
    return s.events.filter((e) => e.t === "strike");
  };
  expect(lay("p1", bot)).toEqual([{ t: "strike", id: "p1", v: bot.name }]);
  expect(lay("p1", me)).toEqual([]);
  expect(me.spin).toBeGreaterThan(0);
});

test("Bolzen treffen geradeaus, prallen ab und verschwinden; Öl bleibt liegen und lässt rutschen", () => {
  const s = race(0);
  while (s.phase === "countdown") stepKartEngine(s);
  const me = s.karts.get("p1")!;
  const bot = [...s.karts.values()].find((k) => k.bot)!;
  const at = (k: typeof me, along: number, d: number) => {
    const p = pointAt(s.track, along, d);
    Object.assign(k, { x: p.x, y: p.y, z: p.z, h: p.h, s: along, d, dist: along, v: 0, spin: 0, safe: 0, shield: 0, air: false });
    k.seg = Math.floor(along / s.track.step) % s.track.x.length;
  };
  const use = (item: typeof me.item) => {
    me.item = item;
    me.itemHeld = false;
    setInput(s, "p1", { steer: 0, drift: false, brake: false, item: true });
    stepKartEngine(s);
  };
  const others = [...s.karts.values()].filter((k) => k !== me && k !== bot);
  others.forEach((k, i) => at(k, s.track.length * 0.5 + i * 8, 0));

  at(me, 20, 0);
  at(bot, 50, 0);
  use("bolzen");
  expect(s.shots.length).toBe(1);
  const seen: string[] = [];
  for (let i = 0; i < 25; i++) { stepKartEngine(s); seen.push(...s.events.filter((e) => e.id === bot.id || e.t === "strike").map((e) => e.t)); }
  expect(seen).toContain("hit");
  expect(seen).toContain("strike");
  expect(s.shots.length).toBe(0);

  at(me, 20, 0);
  at(bot, s.track.length * 0.7, 0);
  use("dreier");
  expect(s.shots.length).toBe(3);
  const turned = new Set<number>();
  for (let i = 0; i < 90; i++) {
    stepKartEngine(s);
    for (const x of s.shots) { turned.add(x.bounces); expect(Number.isFinite(x.x + x.y + x.z + x.h)).toBe(true); }
  }
  expect(turned.size).toBeGreaterThan(1);
  expect(s.shots.length).toBe(0);

  s.traps = [];
  at(me, 40, 0);
  use("oel");
  const oil = s.traps[0];
  expect(oil.oil).toBeDefined();
  for (let i = 0; i < 12; i++) stepKartEngine(s);
  at(bot, oil.oil!.s, oil.oil!.d);
  stepKartEngine(s);
  expect(s.events.some((e) => e.t === "hit" && e.id === bot.id && e.v === "oel")).toBe(true);
  expect(s.traps).toContain(oil);
});

test("Mitspieler der Runde bekommen auf jedem Gerät den Controller, Bildschirme nie", async () => {
  const html = await Bun.file("public/games/turbo-kartel/index.html").text();
  const script = html.match(/<script>([\s\S]*?)<\/script>/)![1]!;
  const opens = (search: string, coarse: boolean, width: number, height: number) => {
    let to = "tv";
    new Function("location", "matchMedia", "screen", script)({ search, replace: (u: string) => (to = u) }, () => ({ matches: coarse }), { width, height });
    return to;
  };
  const player = "?room=ABCD&party=1&partyPid=p1";
  expect(opens(player, true, 820, 1180)).toBe("pad.html" + player); // iPad
  expect(opens(player, false, 1440, 900)).toBe("pad.html" + player); // Laptop
  expect(opens("?room=ABCD", true, 390, 844)).toBe("pad.html?room=ABCD"); // Handy ohne Runde
  expect(opens("?watch=1&room=ABCD&party=1", true, 820, 1180)).toBe("tv");
  expect(opens("?watch=1&room=ABCD&party=1", true, 390, 844)).toBe("tv");
  expect(opens("", false, 1920, 1080)).toBe("tv");
});
