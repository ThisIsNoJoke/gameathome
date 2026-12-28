// tests/zappelbude.test.ts
import { afterEach, expect, setSystemTime, test } from "bun:test";
import { X509Certificate, createPrivateKey } from "node:crypto";
import type { Conn } from "../src/games/types";
import { choreograph, judge, MAX_POINTS, MOVE, tapTempo, worth, type Gesture } from "../src/games/zappelbude/choreo";
import { findBeat } from "../src/games/zappelbude/client/beat";
import { Shake, Swipe, type Hit } from "../src/games/zappelbude/client/motion";
import { RATE, render } from "../src/games/zappelbude/client/synth";
import { selfSigned } from "../src/games/zappelbude/cert";
import { VideoClock } from "../src/games/zappelbude/client/video";
import { videoId } from "../src/games/zappelbude/youtube";
import { MOVES, poseAt } from "../src/games/zappelbude/moves";
import game, { MAX_PLAYERS, type State } from "../src/games/zappelbude/server";
import { parseMelody, SONGS } from "../src/games/zappelbude/songs";

afterEach(() => { setSystemTime(); });

test("Tänze: gleich bei gleichem Lied, passend zur Stufe, höchstens 10 000 Punkte", () => {
  for (const level of [0, 1, 2] as const) for (const bars of [8, 40, 100]) {
    const d = choreograph("lied", bars, level);
    expect(d.length).toBe(bars);
    expect(d).toEqual(choreograph("lied", bars, level));
    expect(d.every((b) => b.m === "wippen" || MOVE.get(b.m)!.level <= level)).toBe(true);
    expect(d.reduce((n, _, i) => n + worth(d, i), 0)).toBeCloseTo(MAX_POINTS, 3);
  }
  expect(choreograph("a", 40, 1)).not.toEqual(choreograph("b", 40, 1));
});

test("Haltungen: auf jedem Schlag erreicht, nirgends Sprünge", () => {
  const bars = MOVES.map((m) => ({ m: m.id }));
  for (let b = 0; b < bars.length * 4; b += 0.02) {
    const p = poseAt(bars, b), q = poseAt(bars, b + 0.02);
    for (const k of ["rh", "lh", "rf", "lf"] as const) expect(Math.hypot(p[k][0] - q[k][0], p[k][1] - q[k][1])).toBeLessThan(0.16);
    expect(Math.abs(p.y - q.y)).toBeLessThan(0.1);
  }
  expect(poseAt([{ m: "hoch" }], 2).rh).toEqual([0.32, -0.56]);
});

test("Wertung: im Takt besser als daneben, falsche Richtung und Dauerschütteln kosten", () => {
  const m = MOVE.get("hampel")!, on = (d: number, k: "v" | "h" = "v"): Gesture[] => m.hits.map((h) => ({ beat: h + d, k, p: 0.8 }));
  const q = (g: Gesture[]) => judge(m, g, 500, 1).quality;
  expect(q(on(0))).toBeGreaterThan(0.9);
  expect(q(on(0.3))).toBeLessThan(q(on(0)) - 0.1);
  expect(q(on(0, "h"))).toBeLessThan(0.6);
  expect(q([])).toBe(0);
  expect(judge(m, on(0.2), 500, 1).offset).toBeCloseTo(100);
  const spam = Array.from({ length: 20 }, (_, i): Gesture => ({ beat: i / 5, k: "v", p: 1 }));
  expect(q(spam)).toBeLessThan(0.5);
  const still = MOVE.get("statue")!;
  expect([judge(still, [], 500, 1).quality, judge(still, on(0), 500, 1).quality < 0.3]).toEqual([1, true]);
});

test("Takt klopfen: Tempo trotz Zittern genau, Unfug wird abgelehnt", () => {
  const jitter = [12, -18, 5, 20, -9, -14, 17, 3, -20, 8, 11, -6, 15, -12, 2, -5];
  expect(tapTempo(jitter.map((j, i) => 5000 + i * (60_000 / 124) + j))!.bpm).toBe(124);
  expect(tapTempo(jitter.map((j, i) => i * (60_000 / 60) + j))!.bpm).toBe(120);
  expect(tapTempo(jitter.map((j, i) => i * 500 + j * 12))).toBeNull();
  expect(tapTempo([1, 2, 3])).toBeNull();
});

test("Lieder: Melodien passen in ihre Takte", () => {
  for (const s of SONGS) {
    expect(s.bass.length).toBe(16);
    for (const text of [s.verse, s.chorus]) {
      for (const bar of text.split("|")) expect(bar.trim().split(/\s+/).length).toBe(16);
      expect(parseMelody(text).every((n) => Number.isFinite(n.note))).toBe(true);
    }
  }
});

test("Klang: ausgesteuert, und die Takterkennung findet das Tempo der eigenen Lieder", async () => {
  for (const s of SONGS) {
    const out = await render(s);
    let peak = 0, sum = 0;
    for (const v of out.l) { peak = Math.max(peak, Math.abs(v)); sum += v * v; }
    expect(peak).toBeLessThanOrEqual(1);
    expect(Math.sqrt(sum / out.l.length)).toBeGreaterThan(0.1);
    // Datei mit 0,7 s Vorlauf und Rauschen
    const pad = Math.round(0.7 * RATE), x = new Float32Array(out.l.length + pad);
    for (let i = 0; i < x.length; i++) x[i] = (i >= pad ? out.l[i - pad] : 0) + (Math.random() - 0.5) * 0.02;
    const b = findBeat(x, RATE)!, beat = 60 / s.bpm, off = (((b.first - 0.7) % beat) + beat) % beat;
    expect(b.bpm).toBeCloseTo(s.bpm, 1);
    expect(Math.min(off, beat - off)).toBeLessThan(0.04);
  }
  expect(findBeat(new Float32Array(RATE * 30), RATE)).toBeNull();
}, 60_000);

test("Sensor: Richtung unabhängig davon, wie das Handy gehalten wird; Ruhe ergibt nichts", () => {
  const run = (down: number[], move: number[]) => {
    const s = new Shake(), out: Hit[] = [];
    for (let t = 0; t < 6000; t += 16) {
      const a = t > 1000 ? 14 * Math.sin((t / 1000) * 2 * Math.PI) ** 7 : 0; // zwei Stöße je Sekunde
      const h = s.push(down[0] * 9.8 + move[0] * a, down[1] * 9.8 + move[1] * a, down[2] * 9.8 + move[2] * a, t);
      if (h) out.push(h);
    }
    return out;
  };
  for (const [d, side] of [[[0, 1, 0], [1, 0, 0]], [[0, 0, 1], [0, 1, 0]], [[0.6, 0.8, 0], [0.8, -0.6, 0]]]) {
    const v = run(d, d), h = run(d, side);
    expect(v.length).toBeGreaterThanOrEqual(9); expect(v.length).toBeLessThanOrEqual(11);
    expect(v.every((x) => x.k === "v")).toBe(true); expect(h.every((x) => x.k === "h")).toBe(true);
  }
  expect(run([0, 1, 0], [0, 0, 0])).toEqual([]);
});

test("Wischen: jede Umkehr zählt einmal", () => {
  const s = new Swipe(), got: Hit[] = [];
  s.down(100, 100, 0);
  let t = 0;
  for (const to of [200, 100, 200]) for (let i = 0, from = to === 100 ? 200 : 100; i <= 10; i++) { const h = s.move(from + ((to - from) * i) / 10, 100, (t += 16)); if (h) got.push(h); }
  expect(got.map((h) => h.k)).toEqual(["h", "h", "h"]);
});

function device(room: string, pid: string, watch = false) {
  let last: State | null = null;
  const got: { t: string }[] = [], c: Conn = { pid, room, name: pid, watch, send: (d) => { const m = JSON.parse(d as string); got.push(m); if (m.t === "state") last = m; } };
  game.open(c);
  return { c, got, send: (m: unknown) => game.message(c, typeof m === "string" ? m : JSON.stringify(m)), get s() { return last!; } };
}

test("Ganzer Tanz: wer mitmacht, sammelt Punkte, wer steht, keine", () => {
  let now = 1_800_000_000_000;
  setSystemTime(now);
  const a = device("ZAP1", "anna"), b = device("ZAP1", "bert"), tv = device("ZAP1", "tv-1", true);
  a.send({ t: "start" });
  expect([a.s.phase, a.s.error !== ""]).toEqual(["lobby", true]); // Bühne darf noch keinen Ton machen
  tv.send({ t: "audio", on: true });
  b.send({ t: "song", v: "autoscooter" }); expect(a.s.song).toBe("zuckerwatte"); // nur wer leitet, wählt
  for (const bad of ["", "null", "[]", "{", '{"t":"song","v":"__proto__"}', '{"t":"song","v":"datei"}', '{"t":"level","v":7}', '{"t":"g","at":"x"}']) a.send(bad);
  b.send({ t: "dancer", v: "hops" }); a.send({ t: "dancer", v: "quatsch" }); expect(b.s.dancer).toBe("auto");
  a.send({ t: "dancer", v: "hops" }); expect(b.s.dancer).toBe("hops");
  a.send({ t: "level", v: 1 }); a.send({ t: "start" });
  expect(tv.s.phase).toBe("load");
  tv.send({ t: "ready", song: "zuckerwatte" });
  const run = a.s.run!, beat = 60_000 / run.bpm;
  expect(run.startAt).toBeGreaterThan(now);
  const hits = run.bars.flatMap((bar, i) => MOVE.get(bar.m)!.hits.map((h) => ({ at: run.startAt + (i * 4 + h) * beat + 90, k: MOVE.get(bar.m)!.axis === "h" ? "h" : "v" })));
  while (a.s.phase === "play") {
    now += 50; setSystemTime(now);
    while (hits.length && hits[0].at <= now) a.send({ t: "g", ...hits.shift()!, p: 0.9 });
    game.tick();
  }
  expect(a.s.phase).toBe("result");
  expect(a.s.players[0].points).toBeGreaterThan(8_000); // 90 ms Verzug gleicht der Server aus
  expect(a.s.players[1].points).toBe(0);
  a.send({ t: "lobby" });
  expect(b.s.phase).toBe("lobby");
});

test("Musik von woanders: Klopfen startet den Tanz auf einem Taktanfang, ganz ohne Bildschirmton", () => {
  let now = 1_800_000_000_000;
  setSystemTime(now);
  const a = device("ZAP2", "anna");
  a.send({ t: "song", v: "extern" }); a.send({ t: "start" });
  expect(a.s.phase).toBe("tap");
  const first = now;
  for (let i = 0; i < 16; i++) { setSystemTime(now); a.send({ t: "tap", at: now }); now += 500; }
  expect(a.s.phase).toBe("play");
  expect(a.s.run!.bpm).toBe(120);
  expect((a.s.run!.startAt - first) % 2000).toBeCloseTo(0, 3);
});

test("Plätze: neunter Mensch wartet, Rückkehrer behält Punkte, verschwundene Datei beendet den Tanz", () => {
  let now = 1_800_000_000_000;
  setSystemTime(now);
  const all = Array.from({ length: MAX_PLAYERS + 1 }, (_, i) => device("ZAP3", "spieler" + i));
  expect(all[MAX_PLAYERS].s.you).toBe(-1);
  game.close(all[2].c); now += 16_000; setSystemTime(now); game.tick();
  expect(all[MAX_PLAYERS].s.you).toBeGreaterThanOrEqual(0);
  const tv = device("ZAP3", "tv-1", true);
  tv.send({ t: "audio", on: true });
  tv.send({ t: "file", name: "x", bpm: 9999, first: 0, bars: 20 }); expect(tv.s.file).toBeNull();
  tv.send({ t: "file", name: "Lied", bpm: 121.5, first: 0.4, bars: 20 }); expect(all[0].s.song).toBe("datei");
  all[0].send({ t: "start" }); tv.send({ t: "ready", song: "datei" });
  expect(all[0].s.run!.bars.length).toBe(20);
  const again = device("ZAP3", "spieler0");
  game.close(all[0].c); // alte Verbindung zählt nicht
  expect(again.s.players[again.s.you].on).toBe(true);
  game.close(tv.c);
  expect([again.s.phase, again.s.song]).toEqual(["lobby", "zuckerwatte"]);
});

test("Zertifikat ohne openssl: gültig, selbst unterschrieben, passender Schlüssel", () => {
  for (let i = 0; i < 20; i++) {
    const { key, cert } = selfSigned(397), x = new X509Certificate(cert);
    expect(x.verify(x.publicKey)).toBe(true);
    expect(x.checkPrivateKey(createPrivateKey(key))).toBe(true);
    expect(x.subjectAltName).toBe("DNS:gameathome.local");
    expect(x.ca).toBe(false);
    expect(new Date(x.validTo).getTime()).toBeGreaterThan(Date.now() + 390 * 24 * 3600_000);
  }
});

test("YouTube-Links: alle üblichen Formen, nichts Fremdes", () => {
  const id = "abcDEF_-123";
  for (const l of [id, `https://youtu.be/${id}?si=xyz`, `https://www.youtube.com/watch?v=${id}&t=10s`, `https://m.youtube.com/watch?app=desktop&v=${id}`, `https://music.youtube.com/watch?v=${id}`, `youtube.com/shorts/${id}`, `Tolles Lied https://youtu.be/${id}`]) expect(videoId(l)).toBe(id);
  for (const l of ["", "hallo", "https://example.com/watch?v=" + id, `https://youtube.com.boese.de/watch?v=${id}`, "https://youtu.be/kurz", "https://www.youtube.com/playlist?list=PL1"]) expect(videoId(l)).toBeNull();
});

test("Videouhr: genau trotz seltener, verspäteter Meldungen; merkt Stillstand", () => {
  const c = new VideoClock(), lag = [60, 5, 90, 20, 40, 110, 8, 70];
  let zero: number | null = null, shown = 0;
  for (let t = 0; t < 3000; t += 40) { const k = Math.floor(t / 250); if (t % 250 >= lag[k % 8]) shown = k * 0.25; zero = c.sample(10_000 + t, shown, true); }
  expect(Math.abs(zero! - 10_000)).toBeLessThan(50);
  for (let t = 3000; t < 4200; t += 40) zero = c.sample(10_000 + t, shown, true);
  expect(zero).toBeNull();
});

test("YouTube: klopfen, merken, bei Werbung warten, danach am Video weitertanzen", () => {
  let now = 1_800_000_000_000;
  setSystemTime(now);
  const a = device("ZAP4", "anna"), tv = device("ZAP4", "tv-1", true), id = "abcDEF_-123";
  const go = (ms: number) => { now += ms; setSystemTime(now); };
  let zero = 0;
  const clock = () => tv.send({ t: "clock", playing: true, at: now, pos: (now - zero) / 1000, duration: 200 });
  tv.send({ t: "audio", on: true });
  a.send({ t: "yt", v: "javascript:x" }); expect(a.s.yt).toBeNull();
  a.send({ t: "yt", v: id }); expect([a.s.song, a.s.yt!.id]).toEqual(["youtube", id]);
  a.send({ t: "start" }); expect(a.s.phase).toBe("lobby"); // noch nicht geladen
  tv.send({ t: "ytinfo", id, title: "Lied" });
  a.send({ t: "start" }); expect(a.s.phase).toBe("tap");
  a.send({ t: "tap", at: now }); expect(a.s.taps).toBe(0); // Video läuft noch nicht
  zero = now; go(3000);
  for (let i = 0; i < 16; i++) { clock(); a.send({ t: "tap", at: now }); go(500); }
  expect([a.s.phase, a.s.run!.bpm, a.s.run!.bars.length]).toEqual(["play", 120, 64]);
  expect(a.s.yt!.first).toBeCloseTo(1, 3);
  const pos = (a.s.run!.startAt - zero) / 1000;
  go(5000); clock(); tv.send({ t: "clock", playing: false, ended: false });
  expect(a.s.run!.paused).toBe(now);
  go(20_000); game.tick(); zero += 20_000; clock();
  expect(a.s.run!.paused).toBeUndefined();
  expect((a.s.run!.startAt - zero) / 1000).toBeCloseTo(pos, 3);
  go(3500); game.tick(); expect(a.s.run!.paused).toBe(now); // Bühne schweigt
  a.send({ t: "lobby" }); a.send({ t: "start" }); expect(a.s.phase).toBe("load"); // Takt ist gemerkt
  zero = now; go(1500); clock();
  expect(a.s.phase).toBe("play");
  expect((((a.s.run!.startAt - zero) / 1000 - 1) % 2 + 2) % 2).toBeCloseTo(0, 3);
  tv.send({ t: "clock", playing: false, ended: true }); expect(a.s.phase).toBe("result");
  a.send({ t: "lobby" }); a.send({ t: "retap" }); tv.send({ t: "ytinfo", id, error: "gesperrt" }); a.send({ t: "start" });
  expect([a.s.phase, a.s.error, a.s.yt!.bpm]).toEqual(["lobby", "gesperrt", null]);
});
