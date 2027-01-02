// client/play/feuerwehr.ts — Die Sonne fällt herunter: Sie nickt ein, und die Feuerwehr bringt sie zurück an den Himmel
import * as sound from "../sound";
import { drive, GROUND, Jobs, lim, mix, stand, sunny, sunPieces, wheels, once } from "./kit";
import type { Act, Script } from "./script";
import type { Theater } from "./theater";
import type { Thing } from "./thing";

const { sin, abs, PI, min } = Math;
export const feuerwehr: Script = {
  scale: 0.52,
  land: { ridge: 2, floor: 2, band: [1020, 1186] },
  pieces: {
    wolke: { areas: [0], pivot: [320, 200], kind: "sky" },
    ...sunPieces(1, [1390, 180]),
    wagen: { pivot: [780, 1008], kind: "walk" },
    korb: { areas: [3], ink: [0], pivot: [185, 430], on: "wagen", thick: 24 },
    leiter: { areas: [3], ink: [0], pivot: [185, 430], on: "wagen", thick: 34 },
    korpus: { areas: [4, 5, 6, 7, 8, 9, 10, 11, 13], ink: [1], pivot: [780, 880], on: "wagen", thick: 90 },
    licht: { areas: [12], pivot: [1180, 480], on: "wagen", thick: 60 },
    rad1: { areas: [14, 16], pivot: [370, 890], on: "wagen", thick: 120 }, rad2: { areas: [15, 17], pivot: [1190, 890], on: "wagen", thick: 120 },
  },
  setup(st: Theater) {
    const car = st.get("wagen"), ladder = st.get("leiter"), more = st.get("korb"), lamp = st.get("licht"), cloud = st.get("wolke"), jobs = new Jobs(), sky = sunny(st, jobs, 1, 1.1), { sun, rays } = sky;
    const roll = wheels(car, [st.get("rad1"), st.get("rad2")], 118);
    car.grab = cloud.grab = sun.peel = true; car.faces = 1; car.reach = 640; car.rolls = 0.9; ladder.upright = more.upright = false;
    stand(car, 0, -40);
    cloud.x = -st.half(-850) * 0.22; cloud.y = sky.home.y + 20; cloud.z = -850; cloud.s = 1.1;
    sun.bounce = 0.55; sun.rest = 118; sun.round = 88;
    const room = () => st.half(0);
    let alarm = 0, first = true, glad = 0, shine = 0;
    /** Die Sonne ist unten, sobald sie nicht mehr oben hängt */
    const fallen = () => !sun.parent && !sun.grip && (sun.mode !== "rest" || sun.y < GROUND + 430);
    const mine = () => sun.parent === ladder;
    const low = (v: number) => v < GROUND + 470;

    function* drop(vx: number): Act {
      // Vom Himmel nach vorn auf die Wiese
      const z = sun.z, s = sun.s;
      sun.upright = false; sun.mode = "fall"; sun.vx = vx; sun.vy = 120;
      yield* st.tween(0.5, (k) => { if (sun.grip) return; sun.z = mix(z, -30, k); sun.s = mix(s, 0.62, k); });
    }
    function* lift(to: number, out: number, s: number, wobble = 0): Act {
      const a = ladder.r, b = more.x - more.spot.x;
      yield* st.tween(s, (k, q) => {
        ladder.r = mix(a, to, k) + sin(q * 24) * wobble * sin(q * PI);
        const far = mix(b, out, k);
        more.r = ladder.r; more.x = more.spot.x + Math.cos(ladder.r) * far; more.y = more.spot.y + sin(ladder.r) * far;
      });
    }
    /** Wohin die Sonne auf der Leiter gehört: weit vorn oder hinten */
    const seat = (x: number) => { const q = st.point(ladder, [x, 275]); return { x: q.x, y: q.y + 8, z: q.z }; };
    function* load(x: number): Act {
      const front = () => { const d = sun.x < car.x ? -1 : 1, want = sun.x - d * 390; return abs(want) < room() - 200 ? want : sun.x + d * 390; };
      yield* drive(st, car, front, 620, -40);
      if (!fallen()) return;
      yield* st.face(car, () => sun.x - car.x);
      // Anstupsen: Sie hüpft auf die Leiter
      yield* st.tween(0.16, (k) => { car.stretch = 0.08 * k; });
      car.stretch = 0; car.plop(-2); sound.blip("boing");
      sun.mode = "rest"; sun.vx = 0;
      yield* st.fly(sun, () => seat(x), 0.6, 190, car.dir * -2);
      if (sun.grip) return;
      st.stick(sun, ladder); sun.y += 0; sun.upright = false; sun.s = 0.62 / 0.52; ladder.plop(1.5); car.plop(2); sound.blip("plop");
    }
    function* rescue(): Act {
      alarm = 99; sound.blip("horn");
      if (first) {
        first = false;
        yield* load(620);
        if (mine()) {
          // Zu rund: Sie kullert hinten wieder hinunter
          yield* st.wait(0.25);
          yield* st.tween(0.7, (k) => { if (!mine()) return; sun.x = mix(435, -60, k); sun.r += st.dt * 7; });
          if (mine()) { st.loosen(sun); sun.upright = false; sun.mode = "fall"; sun.vx = -car.dir * 190; sun.vy = 80; }
          yield* st.wait(0.9);
        }
      }
      for (let i = 0; i < 3 && fallen(); i++) yield* load(960);
      if (mine()) {
        yield* drive(st, car, () => lim(car.x, -room() * 0.35, room() * 0.35), 500, -40);
        yield* lift(0.95, 560, 2.4, 0.05);
        // Ganz oben trägt sie das ausgefahrene Stück
        const a = sun.x, b = sun.y;
        yield* st.tween(0.7, (k) => { if (mine()) { sun.x = mix(a, a + 480, k); sun.y = mix(b, b, k); } });
        yield* st.wait(0.25);
        if (mine()) {
          st.loosen(sun);
          yield* st.all(st.fly(sun, () => sky.home, 0.8, 90), (function* () { const s = sun.s; yield* st.tween(0.8, (k) => { sun.s = mix(s, sky.s, k); }); })());
          if (!sun.grip) home();
        }
      }
      alarm = 0;
      yield* lift(0, 0, 0.9);
      if (glad) yield* joy();
    }
    function home(): void { Object.assign(sun, sky.home); sun.s = sky.s; sun.mode = "rest"; sun.upright = true; sun.r = 0; st.day = 1; glad = 1; shine = 1; sound.blip("chime", 4); sky.spin(1.1); sun.plop(-3); }
    function* joy(): Act { glad = 0; sound.blip("horn"); yield* st.hop(car, 80); yield* st.hop(car, 45, 0.3); }

    return {
      lead: car,
      *film() {
        // Erst nickt die Sonne ein
        jobs.add((function* (): Act {
          yield* st.tween(0.7, (k) => { sun.y = sky.home.y - 26 * k; rays.r = -0.25 * k; sun.stretch = 0.08 * k; });
          yield* st.tween(0.4, (k) => { sun.y = sky.home.y - 26 + 14 * k; sun.stretch = 0.08 * (1 - k); });
          yield* st.tween(0.7, (k) => { sun.y = sky.home.y - 12 - 60 * k; sun.stretch = 0.12 * k; });
          sun.stretch = 0; if (!sun.grip) { sound.blip("whoosh"); yield* drop(-60); }
        })());
        yield* drive(st, car, () => -room() * 0.42, 560, -40);
        yield* st.wait(0.5);
        while (jobs.busy) yield;
        yield* st.hop(car, 50, 0.3);
        yield* st.wait(0.35);
        yield* rescue();
      },
      update(dt) {
        jobs.run(); roll(dt); sky.update(dt);
        st.day = sun.y < GROUND + 430 && !sun.parent ? 0.45 : mine() ? 0.45 + 0.35 * lim(ladder.r) : 1;
        alarm = alarm > 90 ? alarm : Math.max(0, alarm - dt);
        st.glow(lamp, alarm ? 0.5 + 0.5 * Math.sign(sin(st.t * 11)) : 0);
        shine = Math.max(0, shine - dt * 0.35);
        st.glow(sun, shine * 0.55); st.glow(rays, shine * 0.55);
        if (sun.grip) { const k = min(1, dt * 7), down = low(sun.y); sun.z = mix(sun.z, down ? -30 : -850, k * 0.8); sun.s = mix(sun.s, down ? 0.62 : sky.s, k); sun.upright = true; }
      },
      watch() {
        if (jobs.busy) return null;
        if (glad) return joy();
        return fallen() && sun.mode === "rest" && low(sun.y) ? rescue() : null;
      },
      *idle() {
        if (Math.random() < 0.5) { yield* drive(st, car, once((car.x > 0 ? -1 : 1) * room() * 0.3), 380, -40); alarm = 1.2; }
        else { sun.stretch = 0; yield* st.tween(0.9, (_, a) => { if (!sun.grip) { sun.r = sin(a * PI * 3) * 0.16; } }); alarm = 0.8; yield* st.hop(car, 40, 0.3); }
      },
      drop(t: Thing) {
        if (t !== sun) return false;
        if (low(sun.y)) { jobs.add(drop(lim(sun.vx, -300, 300))); return true; }
        // Oben losgelassen: wieder am Himmel, wo das Kind sie haben will
        sky.home.x = lim(sun.x, -700, 700); sky.home.y = Math.max(sun.y, GROUND + 560); home();
        return true;
      },
      tap(t) {
        if (t === car) { alarm = 1.6; return joy(); }
        if (t === sun) sky.spin();
      },
    };
  },
};
