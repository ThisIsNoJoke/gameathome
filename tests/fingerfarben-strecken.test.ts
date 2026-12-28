import { expect, test } from "bun:test";
import { Object3D } from "three";
import { ACTORS } from "../src/games/fingerfarben/client/figures";
import { drive, TRACKS, trip } from "../src/games/fingerfarben/client/tracks";
import { VARIANTS } from "../src/games/fingerfarben/shared";

const vehicles = Object.entries(ACTORS).flatMap(([id, list]) => list!.filter((a) => a.drive).map((a) => ({ id, d: a.drive! })));

test("Jede Bewegung des Zauberstabs hat eine Strecke, und es gibt genug Fahrzeuge", () => {
  expect(TRACKS).toHaveLength(VARIANTS);
  expect(new Set(vehicles.map((v) => v.id)).size).toBeGreaterThanOrEqual(17);
});

test("Fahrzeuge fahren vorwärts in Blickrichtung, bleiben auf der Straße und hüpfen nie", () => {
  const o = new Object3D(), home = { x: 0, y: 0 };
  for (const track of TRACKS) for (const { d } of vehicles) {
    let last: { x: number; y: number; z: number; way: number } | null = null;
    for (let t = 0; t < 30; t += 1 / 30) {
      const { way } = drive(o, track, d, t, 1, home), p = o.position, now = { x: p.x, y: p.y, z: p.z, way };
      const near = Math.min(...track.points.filter((_, i) => !(i % 4)).map((q) => Math.hypot(q.x - p.x, q.z - p.z) + Math.abs(q.h + 4 - p.y) * 0.2));
      expect(near).toBeLessThan(track.width / 2);
      if (last) {
        const step = Math.hypot(now.x - last.x, now.z - last.z);
        expect(now.way).toBeGreaterThanOrEqual(last.way - 1e-6);
        if (step > 1 && step < 300) { // größer: draußen vom Ende an den Anfang
          expect(((now.x - last.x) * Math.cos(o.rotation.y) - (now.z - last.z) * Math.sin(o.rotation.y)) / step).toBeGreaterThan(0.85);
          expect(Math.abs(now.y - last.y)).toBeLessThan(step);
        }
      }
      last = now;
    }
  }
}, 60_000);

test("Am Anfang liegt jedes Fahrzeug genau auf seinem Platz", () => {
  const o = new Object3D();
  for (const track of TRACKS) for (const { d } of vehicles) {
    drive(o, track, d, 5, 0, { x: 120, y: 30 });
    expect([o.position.x, o.position.y, Math.abs(o.position.z), o.scale.x]).toEqual([120, 30, 0, 1]);
    expect(Math.abs(o.rotation.x) + Math.abs(o.rotation.y) + Math.abs(o.rotation.z)).toBe(0);
  }
});

test("Wer arbeitet, hält dafür nach jeder Runde an derselben Stelle", () => {
  const d = { speed: 500, base: 500, work: 4 }, track = TRACKS[0], round = 4 + track.len / 500;
  expect(trip(track, d, 2)).toEqual({ dist: 0, job: 2 });
  expect(trip(track, d, round + 1).dist).toBeCloseTo(track.len, 3);
});
