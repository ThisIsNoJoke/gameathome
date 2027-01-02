// client/play/bagger.ts — Der winzige Bagger: Im Erdhügel steckt ein ganz kleiner, der alles nachmacht
import * as sound from "../sound";
import { drive, GROUND, Jobs, lim, mix, stand, sunny, sunPieces } from "./kit";
import type { Act, Script } from "./script";
import type { Theater } from "./theater";
import type { Thing } from "./thing";

const { sin, cos, abs, acos, atan2, hypot, PI, min, max } = Math, S = 0.52, TINY = 0.2;
/** Arm: Ausleger und Stiel, vom gemalten Gelenk aus. Die Schaufel wird zu einem Punkt geführt. */
const A0 = atan2(456, 231), L1 = hypot(231, 456), B0 = atan2(-504, 107), L2 = hypot(107, 504);
type Pose = { x: number; y: number; c: number };
const REST: Pose = { x: 338, y: -48, c: 0 }, DIG: Pose = { x: 430, y: -140, c: 0.25 }, FULL: Pose = { x: 400, y: 190, c: -0.75 }, WAVE: Pose = { x: 330, y: 820, c: -0.3 };
export const bagger: Script = {
  scale: S,
  land: { ridge: 1, floor: 1, band: [1046, 1188] },
  pieces: {
    ...sunPieces(0, [210, 200]),
    bagger: { pivot: [540, 1030], kind: "walk" },
    kette: { areas: [3, 4, 5, 6], pivot: [540, 1030], on: "bagger", thick: 130 },
    haus: { areas: [7, 8, 9, 10, 11, 12], ink: [0], pivot: [480, 880], on: "bagger", thick: 104 },
    ausleger: { areas: [13, 16], pivot: [812, 802], on: "haus", thick: 50 },
    stiel: { areas: [14, 17], pivot: [1043, 346], on: "ausleger", thick: 62 },
    schaufel: { areas: [15, 18], ink: [1], pivot: [1184, 756], on: "stiel", thick: 76 },
    huegel: { areas: [2], pivot: [1430, 1002], thick: 76 },
  },
  setup(st: Theater) {
    const big = st.get("bagger"), house = st.get("haus"), mound = st.get("huegel"), jobs = new Jobs(), sky = sunny(st, jobs, 0.9, 1.15), small = st.twin("bagger"), tiny = small.bagger;
    const arm = (q: (n: string) => Thing) => ({ boom: q("ausleger"), stick: q("stiel"), scoop: q("schaufel"), house: q("haus") });
    const mine = arm((n) => st.get(n)), yours = arm((n) => small[n]);
    for (const a of [mine, yours]) for (const t of Object.values(a)) t.upright = false;
    for (const t of [mine.stick, mine.scoop]) t.grab = t.handle = true;
    big.grab = mound.grab = true; big.faces = tiny.faces = 1; big.reach = 430; big.rolls = 0.6; big.bounce = tiny.bounce = 0.12; mound.bounce = 0; mound.reach = 190;
    const edge = () => st.half(0), far = () => edge() - 250;
    stand(big, -min(320, edge() * 0.42), -30); stand(mound, min(330, edge() * 0.5), 10); mound.s = 0.84;
    stand(tiny, mound.x, -60); tiny.s = TINY; tiny.reach = 620; tiny.hidden = true;
    /** Erdklumpen in der Schaufel */
    const clod = st.copy("huegel"); clod.rest = 0;
    const want: Pose = { ...REST }, now: Pose = { ...REST }, its: Pose = { ...REST };
    const past: (Pose & { t: number; lift: number })[] = [];
    let found = false, buried = false, ahead = 0, calm = 0, pulled = false, near = 1;
    const pose = (p: Pose, s = 0.5): Act => { const a = { ...want }; return st.tween(s, (k) => { want.x = mix(a.x, p.x, k); want.y = mix(a.y, p.y, k); want.c = mix(a.c, p.c, k); }); };
    /** Arm so biegen, dass die Schaufel an der Stelle ist */
    function bend(a: typeof mine, p: Pose): void {
      const d = lim(hypot(p.x, p.y), 230, L1 + L2 - 12), base = atan2(p.y, p.x), boom = base + acos(lim((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1)), x = cos(base) * d - cos(boom) * L1, y = sin(base) * d - sin(boom) * L1;
      let b = atan2(y, x) - B0;
      a.boom.r = boom - A0;
      b -= a.boom.r;
      a.stick.r = atan2(sin(b), cos(b));
      a.scoop.r = -(a.boom.r + a.stick.r) + p.c;
    }
    const tip = () => st.point(mine.scoop, [1150, 850]);
    /** So steht der große, damit die Schaufel bei x ist */
    const beside = (x: number, reach = 430) => x - (272 + reach) * S;
    function fill(): void { clod.hidden = false; if (clod.parent) st.loosen(clod); const p = tip(); clod.x = p.x; clod.y = p.y + 8; clod.z = 0; st.stick(clod, mine.scoop); clod.s = 0.36; clod.upright = false; clod.plop(3); mound.plop(3); sound.blip("thud"); }
    function spill(): void { if (!clod.parent) return; st.loosen(clod); clod.s = 0.36 * S; clod.mode = "fall"; clod.vx = clod.vy = 0; clod.upright = true; }
    function* shiver(): Act { sound.blip("sniff"); yield* st.tween(0.7, (_, a) => { mound.r = sin(a * PI * 9) * 0.05 * sin(a * PI); mound.stretch = -0.1 * abs(sin(a * PI * 4)) * sin(a * PI); }); mound.stretch = mound.r = 0; }
    /** Ganz vorsichtig zur Seite schieben, und da sitzt er */
    function* uncover(): Act {
      const x0 = mound.x;
      yield* drive(st, big, () => lim(beside(x0 - 130, 440), -edge() + 200, far()), 230, -30);
      yield* pose({ x: 440, y: -138, c: 0.5 }, 0.5);
      const c0 = big.x, m0 = mound.x, room = edge() - 120 - m0, way = room > 200 ? 240 : 190;
      yield* st.tween(1.5, (k, a) => { if (mound.grip) return; big.x = c0 + way * k * 0.75; mound.x = lim(m0 + way * k, -edge(), edge() - 90); mound.r = sin(a * 18) * 0.012; mound.z = mix(10, -190, k); });
      mound.r = 0;
      tiny.hidden = false; tiny.stretch = 0.3; buried = false;
      yield* st.wait(0.35);
      // Hinausgehüpft
      sound.blip("boing"); tiny.stretch = 0;
      found = true;
      const z = tiny.z, x = tiny.x, to = lim(x0 - 20, -far(), far());
      yield* st.tween(0.5, (k, a) => { tiny.x = mix(x, to, k); tiny.z = mix(z, 130, k); tiny.lift = sin(a * PI) * 130; });
      tiny.lift = 0; tiny.plop(4); sound.blip("plop", 3);
      big.plop(-2);
    }
    function* hello(): Act {
      yield* st.wait(0.35);
      yield* pose(WAVE, 0.55); yield* st.wait(0.65);
      yield* pose({ x: 620, y: 420, c: 0.6 }, 0.4); yield* st.wait(0.15); yield* pose(WAVE, 0.4); yield* st.wait(0.5);
      yield* st.hop(big, 60, 0.35); yield* st.wait(0.3);
      yield* pose({ x: 360, y: 120, c: -0.4 }, 0.5);
    }
    /** Gemeinsam ein Stück fahren */
    function* stroll(): Act {
      sound.blip("horn");
      const to = big.x > 0 ? -far() * 0.55 : far() * 0.5;
      yield* st.face(big, () => to - big.x);
      yield* drive(st, big, () => to, 340, -30);
      yield* st.face(big, () => 1);
      yield* pose(REST, 0.4);
    }
    const cover = () => abs(mound.x - tiny.x) < 95 && abs(mound.z - tiny.z) < 260;

    return {
      lead: big,
      *film() {
        yield* drive(st, big, () => beside(mound.x - 50), 420, -30);
        yield* pose({ x: 480, y: 60, c: 0.5 }, 0.35); yield* pose(DIG, 0.3); fill(); yield* pose(FULL, 0.6);
        yield* st.wait(0.25);
        // Der Hügel wackelt ganz von selbst
        yield* shiver();
        spill(); sound.blip("boing");
        yield* st.tween(0.12, (k) => { big.stretch = -0.08 * k; }); big.stretch = 0;
        yield* st.all(drive(st, big, () => max(-edge() + 190, beside(mound.x - 50) - 190), 620, -30), pose({ x: 300, y: 120, c: 0 }, 0.3));
        yield* st.wait(0.4);
        yield* shiver();
        yield* st.wait(0.25);
        yield* uncover();
        yield* hello();
        yield* stroll();
      },
      update(dt) {
        jobs.run(); sky.update(dt);
        if (st.pull) {
          // Das Kind führt die Schaufel
          const p = st.aim(big.z)!, o = st.point(house, [812, 802]), x = (p.x - o.x) / S * big.dir, y = (p.y - o.y) / S;
          want.x = lim(x, 190, 980); want.y = lim(y, -150, 930); want.c = lim(0.3 - want.y / 700, -0.8, 0.4);
          pulled = true;
          const q = tip();
          if (!clod.parent && abs(q.x - mound.x) < 95 && q.y < GROUND + 105 && !mound.grip) { want.c = -0.7; fill(); }
          if (clod.parent) want.c = -0.7;
        }
        const k = min(1, dt * (st.pull ? 16 : 22));
        now.x += (want.x - now.x) * k; now.y += (want.y - now.y) * k; now.c += (want.c - now.c) * min(1, dt * 10);
        bend(mine, now);
        past.push({ ...now, t: st.t, lift: big.lift + max(0, big.y - GROUND) });
        while (past.length > 2 && past[1].t < st.t - 0.38) past.shift();
        const then = past[0];
        // Der Kleine macht alles nach, nur ein bisschen später
        const was = buried;
        buried = found && !mound.grip && mound.mode === "rest" && cover();
        if (buried && !was) { tiny.plop(5); calm = 0; }
        if (buried) calm += dt;
        if (found && !buried) {
          its.x = then.x; its.y = then.y; its.c = then.c;
          const up = then.lift;
          tiny.lift = max(0, tiny.lift + (min(190, up * 0.45 + (up > 70 ? abs(sin(st.t * 7)) * 60 : 0)) - tiny.lift) * min(1, dt * 14));
          {
            if (abs(big.x + near * 330 - tiny.x) > 620 || abs(big.x + near * 330) > edge() - 70) near = big.x > 0 ? -1 : 1;
            const to = lim(big.x + near * 330, -edge() + 80, edge() - 80), d = to - tiny.x, v = abs(d) < 30 ? 0 : lim(d * 2.4, -430, 430);
            ahead += (v - ahead) * min(1, dt * 3.4);
            tiny.x += ahead * dt;
            st.look(tiny, abs(ahead) > 60 ? ahead : big.dir);
            tiny.r = lim(-ahead * 0.0001, -0.05, 0.05);
            if (abs(ahead) > 60) tiny.lift += abs(sin(tiny.x / 14)) * 4;
          }
        } else its.y += (-150 - its.y) * min(1, dt * 5);
        bend(yours, its);
      },
      watch() {
        if (buried && calm > 0.7) return (function* (): Act {
          yield* shiver();
          yield* st.face(big, () => 1);
          yield* uncover(); yield* st.hop(big, 50, 0.35); yield* pose(REST, 0.5);
        })();
        if (pulled && !st.pull && !clod.parent) { pulled = false; return null; }
        return null;
      },
      *idle() { if (Math.random() < 0.5) { yield* pose(WAVE, 0.6); yield* st.wait(0.5); yield* pose(REST, 0.6); } else yield* stroll(); },
      drop(t) {
        if (t.handle) { spill(); return true; }
        if (t === mound) { mound.x = lim(mound.x, -edge() + 110, edge() - 110); if (found && abs(mound.x - tiny.x) < 95) { mound.z = tiny.z + 40; } else mound.z = min(mound.z, 60); mound.mode = "fall"; mound.vx = mound.vy = 0; return true; }
        return false;
      },
      landed(t) { if (t === big || t === mound) { sound.blip("thud"); if (t === big) tiny.plop(3); } },
      tap(t) {
        if (t === mound) { jobs.add(shiver()); return; }
        if (t === big) return (function* (): Act { sound.blip("horn"); yield* st.hop(big, 80, 0.4); })();
        sky.spin();
      },
    };
  },
};
