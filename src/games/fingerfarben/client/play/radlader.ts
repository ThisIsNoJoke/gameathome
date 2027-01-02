// client/play/radlader.ts — Pst, die Wolke schläft: In der großen Schaufel wird jeder müde, der gewiegt wird
import * as sound from "../sound";
import { drive, GROUND, hang, Jobs, Leash, lim, mix, Sky, sunPieces, toss, twirl, vehicle } from "./kit";
import type { Act, Script } from "./script";
import type { Theater } from "./theater";
import type { Thing } from "./thing";

const { sin, abs, atan2, hypot, min, max, PI } = Math, S = 0.6;
export const radlader: Script = {
  scale: S,
  land: { ridge: 2, floor: 2, band: [1020, 1186] },
  pieces: {
    ...sunPieces(0, [1370, 210]),
    wolke: { areas: [1], pivot: [346, 250], kind: "sky", thick: 60 },
    lader: { pivot: [780, 1008], kind: "walk" },
    korpus: { areas: [3, 4, 5, 6, 7, 14], ink: [0], pivot: [625, 870], on: "lader", thick: 100 },
    arm: { areas: [8], pivot: [850, 730], on: "lader", thick: 118 },
    schaufel: { areas: [9], pivot: [1150, 860], on: "arm", thick: 134 },
    rad1: { areas: [10, 12], pivot: [370, 870], on: "lader", thick: 140 }, rad2: { areas: [11, 13], pivot: [880, 870], on: "lader", thick: 140 },
  },
  setup(st: Theater) {
    const { car, roll } = vehicle(st, "lader", ["rad1", "rad2"], 138, 620, 0, -30), arm = st.get("arm"), scoop = st.get("schaufel"), body = st.get("korpus"), sun = st.get("sonne"), rays = st.get("strahlen"), cloud = st.get("wolke"), jobs = new Jobs();
    /** in der Schaufel, wie müde (0 bis 1), wie hoch der Arm, wie weit die Schaufel gekippt ist */
    let guest: Thing | null = null, tired = 0, up = 0, dip = 0, calm = 0, nap = false, px = 0, pr = 0, stir = 0;
    const leash = new Leash(st);
    /** lag in der Schaufel, als der Finger kam */
    let held: Thing | null = null;
    const sky = new Sky(st, (t) => (t === guest || leash.has(t)) && !t.grip, 90);
    const suns = sky.add(sun, hang(st, sun, -0.05, 0.8, 195)), clouds = sky.add(cloud, hang(st, cloud, 0.55, 0.95, 240));
    arm.grab = arm.handle = scoop.grab = scoop.handle = true; arm.upright = scoop.upright = body.upright = false; cloud.reach = 130; sun.reach = 150;
    const edgeL = () => -st.half(0) + 590 * S, edgeR = () => st.half(0) - 660 * S;
    const lap = () => { const p = st.point(scoop, guest === sun ? [1300, 800] : [1305, 880]); return { x: p.x, y: p.y, z: p.z + 2, s: 0.82 }; };
    const pose = (a: number, b: number, s: number) => { const a0 = up, b0 = dip; return st.tween(s, (k) => { up = mix(a0, a, k); dip = mix(b0, b, k); }); };
    function settle(t: Thing): void { guest = t; tired = 0; calm = 0; stir = 0; t.mode = "rest"; t.upright = false; t.plop(4); scoop.plop(2); car.plop(1.4); sound.blip("plop"); }
    /** Aufgewacht! Einmal hoch in die Luft */
    function wake(): void {
      if (!guest) return;
      const t = guest; tired = 0; nap = false; stir = 0; t.stretch = 0; t.plop(-6); sound.blip("boing");
      jobs.add(st.tween(0.5, (_, a) => { if (t === guest) t.lift = sin(a * PI) * 110; else if (!t.grip) t.lift *= 0.8; }));
    }
    /** Wiegen, hin und her */
    function* rock(times: number, wide: number, slow: number): Act {
      const a = up;
      for (let i = 0; i < times && guest; i++) {
        if (i % 2 === 0) sound.blip("purr");
        yield* st.tween(slow, (_, q) => { up = a + sin(q * PI * 2) * 0.07 * wide; dip = sin(q * PI * 2 + 0.5) * 0.16 * wide; car.stretch = sin(q * PI * 2) * 0.012 * wide; tired = min(1, tired + st.dt / (slow * times) * 1.15); });
      }
      dip = 0; car.stretch = 0;
    }
    function* away(): Act { if (!guest) return; const t = guest; guest = null; t.stretch = 0; t.lift = 0; t.upright = true; sky.reset(t); sound.blip("chime", 2); }

    return {
      lead: car,
      *film() {
        // Die Wolke ist müde und sinkt immer tiefer
        const x0 = cloud.x, y0 = cloud.y;
        jobs.add(leash.on(cloud, (function* (): Act {
          yield* st.tween(3.1, (k, a) => { if (cloud.grip) return; cloud.y = mix(y0, GROUND + 430, a) + sin(a * PI * 5) * 26 * (1 - a); cloud.stretch = 0.1 * a + sin(a * PI * 5) * 0.03; cloud.x = x0 + sin(a * 7) * 16; cloud.z = mix(-170, 0, k); });
          for (let n = 0; n < 2 && !guest && !cloud.grip; n += st.dt) yield;
        })()));
        yield* st.wait(0.6);
        yield* pose(0.5, -0.1, 0.5);
        yield* drive(st, car, () => lim(x0 - (1305 - 780) * S, edgeL(), edgeR()), 420);
        yield* st.wait(0.25);
        for (let n = 0; n < 3 && cloud.y > GROUND + 440 && !cloud.grip; n += st.dt) yield;
        cloud.stretch = 0;
        if (!cloud.grip) { yield* leash.on(cloud, toss(st, cloud, lap, 0.45, 0)); if (!cloud.grip) settle(cloud); }
        yield* pose(0.3, 0, 0.6);
        yield* rock(2, 1, 1.25);
        yield* st.wait(0.4);
        // Auf Zehenspitzen davon, und dann ruckelt es
        yield* drive(st, car, () => max(edgeL(), car.x - 200), 120);
        car.plop(5); sound.blip("thud"); st.shake(0.4); wake();
        yield* st.wait(0.9);
        yield* rock(2, 0.7, 1.45);
        // Jetzt schläft auch der Radlader
        yield* pose(0.06, 0, 0.9);
        nap = true; calm = 0;
        yield* st.wait(1);
      },
      update(dt) {
        jobs.run(); roll(dt);
        if (st.pull) {
          const p = st.aim(car.z)!, o = st.point(car, [850, 730]), a = atan2(p.y - o.y, p.x - o.x) + 0.42;
          up += (lim(a, -0.03, 1.1) - up) * min(1, dt * 14); nap = false;
        }
        arm.r = up; scoop.r = -up * 0.86 + 0.1 * min(1, up * 3) + dip;
        if (guest && guest.grip) guest = null;
        if (guest) {
          const t = guest, p = lap(), still = t.lift < 2;
          t.x = p.x; t.y = p.y; t.z = p.z; t.s += (p.s - t.s) * min(1, dt * 8); t.r = (arm.r + scoop.r) * 0.6;
          // Sanft hin und her macht müde, heftig macht wach
          const v = (hypot(p.x - px, 0) + abs(arm.r - pr) * 500) / max(0.001, dt);
          if (car.grip || st.pull) { if (v > 60) { stir += (v - stir) * min(1, dt * 5); if (stir < 900) tired = min(1, tired + dt * 0.35); } if (stir > 1900 && tired > 0.3 && still) wake(); } else stir *= 1 - min(1, dt * 3);
          px = p.x; pr = arm.r;
          calm += dt;
          // Atmen
          if (tired > 0.6 && still) { const b = sin(st.t * 2.1); t.stretch = -0.07 * b * tired; if (t === cloud) t.wx = 1 + 0.045 * b * tired; if (b > 0.995) sound.blip("sniff"); } else t.stretch *= 1 - min(1, dt * 6);
        } else tired = max(0, tired - dt);
        if (!guest && cloud.wx !== 1) cloud.wx += (1 - cloud.wx) * min(1, dt * 5);
        body.stretch += ((nap ? 0.035 + sin(st.t * 1.6) * 0.022 : 0) - body.stretch) * min(1, dt * 3);
        // Alle werden leise, auch das Licht
        const quiet = guest ? lim((tired - 0.45) / 0.5) : 0;
        st.day = mix(1, 0.25, quiet);
        if (guest !== sun && !sun.grip) { sun.s = suns.s * (1 - 0.1 * quiet); }
        sky.update(dt);
      },
      watch() {
        if (jobs.busy || st.pull || !guest) return null;
        if (tired < 0.95 && calm > 0.6) return (function* (): Act { yield* pose(0.3, 0, 0.5); yield* rock(3, 0.9, 1.3); yield* pose(0.06, 0, 0.8); nap = true; calm = 0; })();
        if (nap && calm > 14) { nap = false; return (function* (): Act { wake(); yield* st.wait(0.5); yield* away(); })(); }
        return null;
      },
      *idle() {
        if (guest) return;
        nap = false;
        const t = cloud, home = clouds;
        yield* drive(st, car, () => lim(home.x - (1305 - 780) * S, edgeL(), edgeR()), 420);
        yield* pose(0.75, 0, 0.5); yield* st.wait(0.3);
        if (!t.grip) { yield* leash.on(t, toss(st, t, lap, 0.7, 30)); if (!t.grip) settle(t); }
      },
      taken(t) { held = t === guest ? t : null; if (t === guest) { guest = null; t.stretch = 0; t.lift = 0; nap = false; } if (t === car) nap = false; },
      drop(t) {
        if (t.handle) return true;
        if (t === car) return false;
        const p = st.point(scoop, [1290, 850]);
        if (hypot(t.x - p.x, t.y - p.y) < 230) { const was = guest; if (was) { guest = null; was.stretch = 0; was.lift = 0; sky.reset(was); } jobs.add((function* (): Act { yield* leash.on(t, toss(st, t, lap, 0.2, 0)); if (!t.grip) settle(t); })()); }
        return true;
      },
      landed(t) { if (t === car && guest) wake(); },
      tap(t) {
        if (t === car) { nap = false; if (guest && tired > 0.3) { car.plop(4); wake(); return; } sound.blip("horn"); return st.hop(car, 50, 0.4); }
        if (t === held) { guest = t; t.mode = "rest"; t.upright = false; tired = 1; wake(); return; }
        t.plop(4); if (t === sun) twirl(st, jobs, rays);
      },
    };
  },
};
