import { expect, test } from "bun:test";
import { slower } from "../src/games/fingerfarben/client/play/glide";

/** Rollt aus. Zurück kommen Strecke und Dauer. */
function roll(v: number, rolls = 1, dt = 1 / 60) {
  let x = 0, t = 0;
  while (v && t < 60) { v = slower(v, dt, rolls); x += v * dt; t += dt; }
  return { x, t };
}

test("Ein geschubstes Fahrzeug rollt weiter und bleibt dann stehen", () => {
  for (const v of [150, 700, 2000, -2000]) {
    const { x, t } = roll(v);
    expect(Math.sign(x)).toBe(Math.sign(v));
    expect(t).toBeGreaterThan(0.3);
    expect(t).toBeLessThan(5);
  }
});

test("Fester geschubst kommt es weiter, schwere Fahrzeuge kommen weniger weit", () => {
  expect(roll(1200).x).toBeGreaterThan(roll(600).x * 2);
  expect(roll(1200, 0.6).x).toBeLessThan(roll(1200).x);
});

test("Auf langsamen Geräten rollt es ungefähr gleich weit", () => {
  const a = roll(1200, 1, 1 / 120).x, b = roll(1200, 1, 1 / 20).x;
  expect(Math.abs(a - b) / a).toBeLessThan(0.08);
});
