// client/play/rennwagen.ts — Das Rad ist schneller: Es fährt alleine weiter, das Auto hüpft hinterher
import * as sound from "../sound";
import { drive, GROUND, Jobs, lap, lim, mix, stand, sunny, sunPieces, wheels, windUp } from "./kit";
import type { Act, Script } from "./script";
import { NUDGE } from "./glide";
import type { Theater } from "./theater";
import type { Thing } from "./thing";

const { sin, abs, PI, min } = Math, S = 0.47;
export const rennwagen: Script = {
  scale: S,
  land: { ridge: 2, floor: 2, band: [1018, 1188] },
  pieces: {
    ...sunPieces(0, [230, 200]),
    wolke: { areas: [1], pivot: [1290, 230], kind: "sky" },
    wagen: { pivot: [735, 1005], kind: "walk" },
    fahrer: { areas: [3, 4], pivot: [745, 700], on: "wagen", thick: 64 },
    korpus: { areas: [5, 6, 7, 8, 9, 10], ink: [0], pivot: [735, 905], on: "wagen", thick: 96 },
    radH: { areas: [11, 13], pivot: [335, 865], on: "wagen", thick: 130 }, radV: { areas: [12, 14], pivot: [1130, 865], on: "wagen", thick: 130 },
  },
  setup(st: Theater) {
    const car = st.get("wagen"), driver = st.get("fahrer"), body = st.get("korpus"), cloud = st.get("wolke"), back = st.get("radH"), front = st.get("radV"), tires = [back, front], jobs = new Jobs(), sky = sunny(st, jobs, 1), roll = wheels(car, tires, 140);
    car.grab = cloud.grab = true; car.faces = 1; car.reach = 690; car.rolls = 1.3; car.bounce = 0.15; driver.upright = false;
    for (const w of tires) { w.grab = w.peel = true; w.upright = false; w.rest = w.round = 140; w.bounce = 0.55; }
    stand(car, 0, 20);
    cloud.x = -st.half(-850) * 0.2; cloud.y = sky.home.y; cloud.z = -850; cloud.s = 1.1;
    let start = 0, from = 0, wobble = 0, tilt = 0, nod = 0, rested = 0;
    const room = () => st.half(0) - 330, lost = () => tires.filter((w) => !w.parent), axle = (w: Thing) => st.point(car, w.home);

    /** Das Rad springt wieder an seinen Platz */
    function* refit(w: Thing): Act {
      if (w.grip || w.parent) return;
      yield* st.tween(0.16, (k) => { w.stretch = 0.16 * k; });
      w.stretch = 0; sound.blip("boing");
      yield* st.fly(w, () => { const p = axle(w); return { x: p.x, y: p.y, z: p.z + 10 }; }, 0.5, 150, 4);
      if (w.grip) return;
      w.join(car); w.upright = false; w.vx = 0;
      car.plop(3); body.plop(1.5); sound.blip("plop", 2);
    }
    /** Auf drei Rädern hinterher, bis es neben dem Ausreißer steht */
    function* chase(): Act {
      const w = lost().find((q) => !q.grip);
      if (!w) return;
      const goal = () => lim(w.x - (w.home[0] - 735) * S * car.dir, -room() - 120, room() + 120);
      for (let i = 0; i < 9 && !w.grip && !w.parent && abs(goal() - car.x) > 20; i++) {
        const x0 = car.x, d = lim(goal() - x0, -210, 210);
        if (i % 2 === 0) sound.blip("boing");
        yield* st.tween(0.3, (_, a) => { car.x = x0 + d * a; car.lift = sin(a * PI) * 46; car.stretch = -0.05 * sin(a * PI); });
        car.lift = car.stretch = 0; car.plop(1.8);
      }
      if (w.grip || w.parent) return;
      yield* st.wait(0.3);
      // Es hat gewartet
      yield* st.tween(0.4, (_, a) => { w.r += sin(a * PI * 4) * 0.02; w.lift = abs(sin(a * PI * 2)) * 24; });
      w.lift = 0;
      yield* refit(w);
      if (lost().length) return;
      yield* st.wait(0.15);
      yield* st.tween(0.6, (_, a) => { nod = -abs(sin(a * PI * 2)) * 0.28; });
      nod = 0;
      sound.blip("horn");
      const home = lim(car.x, -room() * 0.4, room() * 0.4);
      yield* lap(st, car, 2000);
      yield* drive(st, car, () => home, 900);
      yield* st.hop(car, 60, 0.35);
    }

    return {
      lead: car,
      *film() {
        yield* st.tween(0.3, (k) => { car.stretch = 0.07 * k; });
        yield* lap(st, car, 2100);
        yield* st.wait(0.3);
        // Zweite Runde, da eiert etwas
        wobble = 1;
        yield* lap(st, car, 2500);
        yield* st.wait(0.55);
        wobble = 0;
        if (front.parent && !front.grip) {
          // Als Nächstes kommt nur das Rad
          st.loosen(front); front.upright = false; front.s = S; front.z = 60; front.r = 0;
          front.x = -st.half(60) - 90; front.y = GROUND + 140 * S; front.vx = 0;
          sound.blip("whoosh"); front.slim = 0.55;
          const a = front.x, b = min(room() * 0.72, 330);
          yield* st.tween(1.5, (_, q) => { if (front.grip || front.parent) return; const k = 1 - (1 - q) ** 2; front.r -= ((mix(a, b, k) - front.x)) / (140 * S); front.x = mix(a, b, k); front.y = GROUND + 140 * S + abs(sin(q * 11)) * 46 * (1 - q); });
        }
        yield* st.wait(0.35);
        yield* chase();
      },
      update(dt) {
        jobs.run(); sky.update(dt); roll(dt);
        for (const w of tires) if (w.parent) { const k = wobble * (w === front ? 1 : 0.2); w.x = w.spot.x + sin(st.t * 31) * 13 * k; w.y = w.spot.y + sin(st.t * 27) * 15 * k; }
        // Wo ein Rad fehlt, sinkt das Auto ein
        const h = !back.parent, v = !front.parent, air = car.grip || car.mode !== "rest";
        tilt += ((air ? 0 : ((h ? 1 : 0) - (v ? 1 : 0)) * 0.13) - tilt) * min(1, dt * 12);
        body.r = tilt; driver.r += (tilt + nod + lim(-car.rv * 0.1, -0.2, 0.2) - driver.r) * min(1, dt * 14);
        for (const t of [body, driver]) t.y = t.spot.y + (!air && (h || v) ? (h && v ? -95 : -42) : 0);
        for (const w of tires) if (w.parent && (h !== v)) w.y = w.spot.y;
        rested = lost().some((w) => !w.grip) && !lost().some((w) => w.grip || w.mode !== "rest") ? rested + dt : 0;
        if (car.grip && start === 0) { start = 1; from = car.x; }
        if (!car.grip) start = 0;
      },
      watch() { return rested > 0.5 ? chase() : null; },
      *idle() {
        if (Math.random() < 0.5) { yield* st.tween(0.8, (_, a) => { nod = -abs(sin(a * PI * 2)) * 0.25; }); nod = 0; sound.blip("horn"); }
        else { const x = car.x; yield* lap(st, car, 1900); yield* drive(st, car, () => x, 900); }
      },
      drop(t) {
        if (t !== car && tires.includes(t)) {
          t.slim = 0.55;
          const p = axle(t);
          if (!car.grip && Math.hypot(t.x - p.x, t.y - p.y) < 75) { t.join(car); t.upright = false; car.plop(2.5); sound.blip("plop", 2); return true; }
          // Rollt davon
          const v = lim(t.vx, -800, 800);
          t.vx = abs(v) < 320 ? (t.x < car.x ? -1 : 1) * 480 : v; t.vy = 120; t.mode = "fall";
          return true;
        }
        if (t === car && car.y < GROUND + 70) {
          const pull = from - car.x;
          // Ein Schubs. Langsam zurückgezogen ist es aufgezogen.
          if (!lost().length && abs(t.push) > (pull > 60 ? 420 : NUDGE)) { st.shove(t); return true; }
          car.y = GROUND; car.r = 0; car.mode = "rest";
          if (pull > 60 && !lost().length) st.begin(windUp(st, car, pull * 1.25, lim(from, -room() * 0.5, room() * 0.5)));
          return true;
        }
        return false;
      },
      landed(t) { if (t === car) sound.blip("thud"); else sound.blip("boing"); },
      tap(t) {
        if (t === car) { if (lost().length) return; sound.blip("horn"); return (function* (): Act { const x = lim(car.x, -room() * 0.5, room() * 0.5); yield* lap(st, car, 2200); yield* drive(st, car, () => x, 1000); yield* st.hop(car, 50, 0.3); })(); }
        if (tires.includes(t)) { t.vx = (t.x < car.x ? -1 : 1) * 520; t.vy = 500; }
        if (t === sky.sun) sky.spin();
        if (t === cloud) cloud.plop(4);
      },
    };
  },
};
