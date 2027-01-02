// client/play/auto.ts — Die Wolke kommt mit: Sie folgt dem Auto wie ein kleiner Hund und nimmt es mit in die Luft
import * as sound from "../sound";
import { drive, GROUND, Jobs, lim, mix, stand, sunny, sunPieces, wheels, windUp, once } from "./kit";
import type { Act, Script } from "./script";
import { NUDGE } from "./glide";
import type { Theater } from "./theater";
import type { Thing } from "./thing";

const { sin, abs, PI, min } = Math;
export const auto: Script = {
  scale: 0.5,
  land: { ridge: 2, floor: 3, marks: [4, 5, 6, 7], band: [900, 1200], rows: 1, fold: true },
  pieces: {
    ...sunPieces(0, [230, 220]),
    wolke: { areas: [1], pivot: [1140, 262], kind: "sky", thick: 70 },
    auto: { pivot: [815, 1020], kind: "walk" },
    korpus: { areas: [8, 9, 10, 11, 12, 13, 14, 19], ink: [0, 1], pivot: [815, 880], on: "auto", thick: 110 },
    rad1: { areas: [15, 17], pivot: [500, 890], on: "auto", thick: 150 }, rad2: { areas: [16, 18], pivot: [1130, 890], on: "auto", thick: 150 },
  },
  setup(st: Theater) {
    const car = st.get("auto"), cloud = st.get("wolke"), jobs = new Jobs(), sky = sunny(st, jobs, -0.35), roll = wheels(car, [st.get("rad1"), st.get("rad2")], 130), tires = [st.get("rad1"), st.get("rad2")];
    car.grab = cloud.grab = cloud.peel = true; car.faces = 1; car.reach = 575; car.rolls = 1.1; car.bounce = 0.15;
    stand(car, 0, 60);
    cloud.s = 0.72; cloud.x = st.half(0) * 0.3; cloud.y = 250; cloud.z = -60;
    /** tame: Die Wolke geht mit. flying: Sie trägt gerade. */
    let tame = true, flying = false, start = 0, from = 0, hover = 0, home = 0;
    const edge = () => st.half(car.z) - 300, riding = () => cloud.parent === car;
    const roof = () => st.point(car, [800, 372]);

    function sit(): void { st.stick(cloud, car); cloud.s = 0.72 / 0.5; cloud.x = -15; cloud.y = 1020 - 372; cloud.z = 0; cloud.plop(4); car.plop(2); sound.blip("plop"); }
    function* snuggle(): Act {
      tame = false;
      yield* st.fly(cloud, () => { const p = roof(); return { x: p.x, y: p.y, z: p.z }; }, 1, 40);
      if (!cloud.grip) sit();
      tame = true;
    }
    /** Leicht wie eine Feder, einmal über die Hügel und zurück */
    function* flight(): Act {
      if (!riding()) return;
      flying = true;
      const x0 = car.x, z0 = car.z, dir = x0 > 0 ? -1 : 1, wide = min(edge(), 420), top = min(330, st.ceiling(-200) - GROUND - 470);
      yield* st.tween(0.5, (_, a) => { car.stretch = -0.07 * sin(a * PI); car.lift = a * 22; });
      const y0 = car.y; car.lift = 0;
      sound.blip("whoosh");
      yield* st.tween(5.2, (k, a) => {
        if (!riding()) return;
        const up = Math.min(1, a * 3.2, (1 - a) * 2.6), h = up * up * (3 - 2 * up);
        car.y = y0 + h * top + 22 * (1 - a) + sin(st.t * 2.6) * 12 * h;
        car.x = mix(x0, home, k) + sin(k * PI * 2) * wide * dir * 0.9; car.z = mix(z0, 60, k) - sin(k * PI) * 260;
        car.r = Math.cos(k * PI * 2) * 0.09 * dir * h;
      });
      flying = false;
      car.r = 0;
      if (!riding()) { down(); return; }
      car.y = GROUND; car.plop(2.5); sound.blip("thud");
      yield* st.wait(0.5);
      // Sie steigt ab und bleibt dicht daneben
      if (riding()) { st.loosen(cloud); tame = false; yield* st.fly(cloud, () => beside(), 0.9, 120); tame = true; }
      yield* st.hop(car, 45, 0.3);
    }
    function down(): void { if (car.y > GROUND + 4) { car.mode = "float"; car.vx = 0; } }
    const beside = () => ({ x: lim(car.x + (car.x > 0 ? -1 : 1) * 60, -st.half(-60) + 190, st.half(-60) - 190), y: GROUND + 480, z: -70 });

    return {
      lead: car,
      *film() {
        cloud.y = GROUND + 560;
        yield* drive(st, car, () => edge() * 0.95, 520);
        yield* st.wait(0.75);
        yield* st.tween(0.25, (_, a) => { car.r = sin(a * PI) * 0.04; });
        yield* drive(st, car, () => edge() * 0.95 - 210, 300);
        yield* st.wait(0.7);
        yield* snuggle();
        yield* st.wait(0.4);
        yield* flight();
      },
      update(dt) {
        jobs.run(); sky.update(dt);
        if (flying || car.y > GROUND + 30) for (const w of tires) w.r -= dt * 3.2; else roll(dt);
        if (flying && !riding()) down();
        if (!riding() && !cloud.grip && tame && cloud.mode === "rest") {
          // Folgt dem Auto, ein wenig verspätet, und schwingt beim Anhalten nach
          const p = beside(), far = p.x - cloud.x;
          hover += (lim(far * 2.6, -560, 560) - hover) * min(1, dt * 2.6);
          cloud.x += hover * dt; cloud.y += (p.y + sin(st.t * 1.7) * 9 - cloud.y) * min(1, dt * 1.6); cloud.z += (p.z - cloud.z) * min(1, dt * 2);
          cloud.r += (lim(-hover * 0.00035, -0.2, 0.2) - cloud.r) * min(1, dt * 6);
        }
        if (car.grip && start === 0) { start = 1; from = car.x; }
        if (!car.grip) start = 0;
      },
      watch() { return riding() && !cloud.grip ? flight() : null; },
      *idle() {
        if (Math.random() < 0.5) yield* drive(st, car, once((car.x > 0 ? -0.5 : 0.5) * edge()), 330);
        else { tame = false; yield* st.fly(cloud, () => { const p = roof(); return { x: p.x, y: p.y + 20, z: p.z }; }, 0.8, 30); cloud.plop(3); car.plop(1.2); yield* st.fly(cloud, () => beside(), 0.8, 90); tame = true; yield* st.hop(car, 30, 0.3); }
      },
      drop(t: Thing) {
        if (t === cloud) { const p = roof(); if (abs(cloud.x - p.x) < 260 && cloud.y > p.y - 190 && cloud.y < p.y + 330) { sit(); return true; } hover = 0; return true; }
        if (t === car && car.y < GROUND + 70 && !riding()) {
          // Wie ein Spielzeugauto zurückgezogen
          const pull = from - car.x;
          car.y = GROUND; car.r = 0; car.mode = "rest";
          if (abs(t.push) > (pull > 70 ? 420 : NUDGE)) { st.shove(t); return true; }
          if (pull > 70) st.begin(windUp(st, car, pull, lim(from, -edge() * 0.5, edge() * 0.5)));
          return true;
        }
        if (t === car && riding()) { car.mode = "float"; return true; }
        return false;
      },
      tap(t) {
        if (t === cloud) { cloud.plop(4); return; }
        if (t === car) { sound.blip("horn"); return st.hop(car, 70, 0.4); }
        sky.spin();
      },
    };
  },
};
