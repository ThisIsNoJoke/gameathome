// client/play/mischer.ts — Ganz schwindelig: Die Trommel dreht sich immer schneller, und dann dreht sich alles
import * as sound from "../sound";
import { drive, GROUND, hang, Jobs, lim, mix, Sky, sunPieces, twirl, vehicle, once } from "./kit";
import type { Act, Script } from "./script";
import type { Theater } from "./theater";

const { sin, cos, abs, min, max, sign, PI } = Math, S = 0.55;
export const mischer: Script = {
  scale: S,
  land: { ridge: 2, floor: 2, band: [1020, 1186] },
  pieces: {
    ...sunPieces(0, [1400, 190]),
    wolke: { areas: [1], pivot: [344, 175], kind: "sky", thick: 60 },
    wagen: { pivot: [760, 1007], kind: "walk" },
    unten: { areas: [3, 4, 5, 6], pivot: [760, 845], on: "wagen", thick: 76 },
    trommel: { areas: [7, 8, 9], pivot: [600, 540], on: "wagen", thick: 60 },
    trichter: { areas: [10], pivot: [250, 490], on: "wagen", thick: 100 },
    haus: { areas: [11, 12, 13], ink: [0], pivot: [1225, 860], on: "wagen", thick: 92 },
    rad1: { areas: [14, 17], pivot: [380, 895], on: "wagen", thick: 130 }, rad2: { areas: [15, 18], pivot: [640, 895], on: "wagen", thick: 130 }, rad3: { areas: [16, 19], pivot: [1225, 895], on: "wagen", thick: 130 },
  },
  setup(st: Theater) {
    const { car, roll, edge } = vehicle(st, "wagen", ["rad1", "rad2", "rad3"], 112, 650, 0, -40), drum = st.get("trommel"), cab = st.get("haus"), sun = st.get("sonne"), rays = st.get("strahlen"), cloud = st.get("wolke"), jobs = new Jobs();
    /** leaning: Die Wolke ist gerade ein Kissen. round: So sehr kreisen Sonne und Wolke. */
    let leaning = false, round = 0, turn = 0, spin = 0, want: number | null = 1.1, dizzy = 0, last: { x: number; y: number } | null = null, zig = 0, a = 0;
    const sky = new Sky(st, (t) => (round > 0.02 && !t.grip) || (t === cloud && leaning && !t.grip));
    const suns = sky.add(sun, hang(st, sun, 0.62, 0.8, 195)), clouds = sky.add(cloud, hang(st, cloud, 0.1, 0.95, 240));
    const rotate = st.drum(drum, [245, 556], [960, 545], 0.42);
    drum.grab = drum.handle = true; drum.upright = cab.upright = car.upright = false;
    const revs = (to: number, s: number) => { const b = want ?? spin; return st.tween(s, (k) => { want = mix(b, to, k); }); };
    /** In Schlangenlinien fahren */
    function* wobbly(to: number): Act {
      zig = 1;
      yield* drive(st, car, () => to, 330);
      zig = 0;
    }
    function* cushion(): Act {
      // Die Wolke ist weich, daran lehnt er sich
      leaning = true;
      const side = () => ({ x: car.x + 640 * S + 95, y: GROUND + 190 });
      yield* st.tween(0.6, (k) => { if (cloud.grip) return; cloud.x += (side().x - cloud.x) * k; cloud.y += (side().y - cloud.y) * k; cloud.z += (-50 - cloud.z) * k; cloud.s += (1.1 - cloud.s) * k; });
      cloud.plop(3.5); car.plop(1.5); sound.blip("plop");
      for (let n = 0; n < 1.5 && !cloud.grip; n += st.dt) { dizzy = max(0, dizzy - st.dt * 0.9); yield; }
    }
    function* off(): Act { leaning = false; const x = cloud.x, y = cloud.y, top = { ...sky.reset(cloud) }; yield* st.tween(1.1, (k) => { if (!cloud.grip) { clouds.x = mix(x, top.x, k); clouds.y = mix(y, top.y, k); } }); }

    return {
      lead: car,
      *film() {
        want = 1.2;
        yield* drive(st, car, () => -edge() * 0.35, 380);
        yield* st.wait(0.5);
        // Das macht Spaß! Schneller!
        yield* st.hop(car, 34, 0.3);
        sound.blip("purr"); yield* revs(7, 1.1);
        sound.blip("whoosh"); yield* revs(17, 1.5);
        yield* st.wait(0.9);
        want = 0; spin = 0; car.plop(3); sound.blip("thud"); st.shake(0.35);
        yield* st.wait(1.5);
        yield* wobbly(edge() * 0.9); yield* wobbly(-edge() * 0.7); yield* wobbly(edge() * 0.1);
        yield* st.wait(0.3);
        yield* cushion();
        yield* st.wait(0.9);
        // Ganz heimlich geht es wieder los
        want = 0; yield* revs(1.5, 1.2); sound.blip("sniff");
        yield* st.wait(0.7);
        jobs.add(off()); yield* revs(1.1, 0.4);
        yield* st.hop(car, 30, 0.3);
      },
      update(dt) {
        jobs.run(); roll(dt);
        // Mit dem Finger angedreht
        if (st.pull?.t === drum) {
          const p = st.aim(car.z)!;
          if (last) { const v = (last.y - p.y + (p.x - last.x) * 0.5) / 75 / max(0.001, dt); spin += (lim(v, -24, 24) - spin) * min(1, dt * 12); }
          last = { x: p.x, y: p.y }; want = null;
        } else {
          last = null;
          if (want === null) { spin *= 1 - min(1, dt * 0.55); if (abs(spin) < 1.1) want = 1.1 * (sign(spin) || 1); } else spin += (want - spin) * min(1, dt * 5);
        }
        turn += spin * dt; rotate(turn);
        if (abs(spin) > 3) { dizzy = min(1.6, dizzy + (abs(spin) - 3) * dt * 0.05); drum.stretch = sin(st.t * 50) * 0.008; } else { dizzy = max(0, dizzy - dt * (zig ? 0.03 : 0.13)); drum.stretch = 0; }
        // Schwindelig ist man erst, wenn es aufhört
        const reel = dizzy * lim(1 - (abs(spin) - 3) / 5);
        if (!car.grip) {
          const lean = leaning ? -0.07 : sin(st.t * 3.1) * 0.11 * min(1, reel);
          car.r += (lean - car.r) * min(1, dt * 7); car.lift = max(car.lift, abs(sin(car.r)) * 330 * S * 0.9);
          if (abs(car.r) < 0.002) car.lift = 0;
          car.z += (-40 + (zig ? sin(st.t * 4.2) * 190 : 0) - car.z) * min(1, dt * 4); car.ry += ((zig ? cos(st.t * 4.2) * -0.35 : 0) - car.ry) * min(1, dt * 5);
        }
        cab.r = sin(st.t * 3.1 + 1) * 0.04 * min(1, reel);
        round += ((reel > 0.35 && !leaning ? 1 : 0) - round) * min(1, dt * 2.2);
        a += dt * (2.2 + reel * 1.4);
        if (round > 0.02) for (const [i, t, h] of [[0, sun, suns], [1, cloud, clouds]] as const) {
          if (t.grip || (t === cloud && leaning)) continue;
          const w = a + i * PI, x = lim(car.x + 120, -st.half(0) + 430, st.half(0) - 430) + cos(w) * 330, y = min(GROUND + 560, st.ceiling(0) - 130) + sin(w) * 34;
          t.x += (mix(h.x, x, round) - t.x) * min(1, dt * 7); t.y += (mix(h.y, y, round) - t.y) * min(1, dt * 7); t.z = mix(h.z, sin(w) * 230 - 40, round); t.s = mix(h.s, 0.62, round);
        }
        sky.update(dt);
      },
      watch() {
        if (jobs.busy || st.pull) return null;
        if (leaning) return off();
        if (dizzy > 0.45 && abs(spin) < 3.5) return (function* (): Act { yield* st.wait(0.5); yield* wobbly((car.x > 0 ? -0.8 : 0.8) * edge()); yield* wobbly((car.x > 0 ? -0.5 : 0.5) * edge()); if (dizzy > 0.8) { yield* wobbly(edge() * 0.1); yield* cushion(); yield* st.wait(0.4); yield* off(); } dizzy = min(dizzy, 0.3); })();
        return null;
      },
      *idle() { if (Math.random() < 0.5) { yield* revs(11, 1.2); yield* st.wait(0.8); yield* revs(1.1, 0.3); } else yield* drive(st, car, once((car.x > 0 ? -0.7 : 0.7) * edge()), 380); },
      taken(t) { if (t === car) { car.upright = true; zig = 0; if (leaning) jobs.add(off()); } },
      drop(t) { if (t === drum) { sound.blip("whoosh"); return true; } if (t === car) { car.upright = false; return false; } return true; },
      tap(t) {
        if (t === car) { sound.blip("horn"); return st.hop(car, 60, 0.4); }
        t.plop(4); if (t === sun) twirl(st, jobs, rays);
      },
    };
  },
};
