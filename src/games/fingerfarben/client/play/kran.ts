// client/play/kran.ts — Die federnde Wolke: Was der Kran fallen lässt, hüpft auf ihr wie auf einem Trampolin
import * as sound from "../sound";
import { GROUND, hang, Jobs, lim, mix, Sky, sunPieces, twirl } from "./kit";
import type { Act, Script } from "./script";
import type { Theater } from "./theater";
import type { Thing } from "./thing";

const { sin, cos, abs, hypot, min, max } = Math, S = 0.84, JIB = 330, MAST = 670;
/** top: Aufhängung über dem Drehpunkt. low: Unterkante darunter. hop: So hoch federt es. */
type Load = { t: Thing; top: number; low: number; hop: number; home: number; /** wie oft schon gefedert */ still: number; /** fällt jetzt vorn an der Wolke vorbei */ past: boolean };
export const kran: Script = {
  scale: S,
  land: { ridge: 2, floor: 2, band: [1040, 1188] },
  pieces: {
    ...sunPieces(0, [1400, 130]),
    wolke: { areas: [1], pivot: [277, 695], kind: "sky", thick: 90 },
    kran: { pivot: [MAST, 1030] },
    mast: { areas: [3, 4, 5], ink: [0], pivot: [MAST, 1030], on: "kran", thick: 70 },
    arm: { areas: [6, 7, 8, 9], ink: [1], pivot: [MAST, 290], on: "kran", thick: 56 },
    seil: { line: 2, pivot: [1235, JIB], on: "kran", thick: 8, deep: 6 },
    haken: { areas: [11], pivot: [1235, 645], on: "kran", thick: 50, deep: 6 },
    kiste: { areas: [10], ink: [3], pivot: [1235, 780], thick: 100 },
    huette: { areas: [12, 13, 14], pivot: [1240, 952], thick: 110 },
  },
  setup(st: Theater) {
    const crane = st.get("kran"), arm = st.get("arm"), rope = st.get("seil"), hook = st.get("haken"), box = st.get("kiste"), hut = st.get("huette"), sun = st.get("sonne"), rays = st.get("strahlen"), cloud = st.get("wolke"), jobs = new Jobs();
    const lift = min(S, st.half(0) * 2 / 1290);
    crane.s = lift; crane.x = -205 * lift; crane.y = GROUND; crane.z = -60; crane.upright = arm.upright = rope.upright = hook.upright = false;
    const loads: Load[] = [{ t: box, top: 90, low: 90, hop: 470, home: 1425, still: 0, past: false }, { t: hut, top: 74, low: 74, hop: 190, home: 1085, still: 0, past: false }, { t: sun, top: 120, low: 110, hop: 560, home: 0, still: 0, past: false }], [crate, house, ball] = loads;
    const world = (sx: number) => crane.x + (sx - MAST) * lift, sheet = (x: number) => (x - crane.x) / lift + MAST, deck = GROUND + (1030 - JIB) * lift;
    /** Katze am Ausleger und Seillänge (Blatteinheiten), dazu das Pendeln */
    let trolley = 1330, want = 1330, rope0 = 200, long = 200, swing = 0, swingV = 0, hung: Load | null = crate, calm = 0, grabV = 0, film = true, boost = 0;
    const sky = new Sky(st, (t) => t === sun && (hung === ball || sun.mode !== "rest") && !sun.grip);
    sky.add(sun, hang(st, sun, 0.74, 0.72, 165, -170)); const clouds = sky.add(cloud, hang(st, cloud, 0, 1.15, 0, -140), 130);
    clouds.y = GROUND + 175; clouds.x = world(880) - 260; cloud.y = clouds.y; cloud.x = clouds.x; cloud.reach = 130; sun.reach = 130; sun.bounce = 0.5;
    for (const q of loads) { q.t.grab = true; if (q !== ball) { q.t.s = lift; q.t.z = -50; } } box.reach = 105; hut.reach = 200; hook.grab = hook.handle = rope.grab = rope.handle = true; box.bounce = 0.18; hut.bounce = 0.08;
    crate.home = min(crate.home, sheet(st.half(0) - 130 * lift));
    hut.x = world(house.home); hut.y = GROUND + 74 * lift;
    const surface = () => cloud.y + 44 * cloud.s;
    const above = (q: Load) => !q.past && !cloud.grip && abs(q.t.x - cloud.x) < 165 * cloud.s && q.t.y - q.low * q.t.s > surface() - 70;
    const bottom = (q: Load, over: boolean) => (over ? surface() : GROUND) + q.low * q.t.s;
    /** Hakenspitze auf der Bühne */
    const tip = () => st.point(hook, [1235, 690]);
    function attach(q: Load): void { if (hung || q.t.grip) return; hung = q; q.past = false; q.t.mode = "rest"; q.t.vx = q.t.vy = 0; q.t.upright = false; calm = 0; hook.plop(1.5); sound.blip("plop", 2); swingV += lim(grabV, -2, 2); }
    function release(): void { if (!hung) return; const q = hung; hung = null; q.t.mode = "fall"; q.t.vx = swingV * 60; q.t.vy = 0; q.t.r = 0; q.still = q === house && film ? 7 : 0; hook.plop(-3); sound.blip("plop"); }
    const to = (x: number, l: number, s: number): Act => { const a = want, b = long; return st.tween(s, (k) => { want = mix(a, x, k); long = mix(b, l, k); }); };
    /** Länge, bei der der Haken das Ding berührt */
    const reach = (q: Load) => lim((deck - (q.t.y + q.top * q.t.s)) / lift - 50, 40, 640);
    function* fetch(q: Load, secs = 0.8): Act { yield* to(lim(sheet(q.t.x), 790, 1460), max(60, reach(q) - 150), secs); for (let n = 0; n < 0.9 && !hung; n += st.dt) { want = lim(sheet(q.t.x), 790, 1460); long += (reach(q) - long) * min(1, st.dt * 9); if (abs(long - reach(q)) < 9 && abs(rope0 - long) < 14 && abs(tip().x - q.t.x) < 60) break; yield; } if (abs(tip().x - q.t.x) < 220) attach(q); }
    /** Im Flug auffangen, sobald es wieder herunterkommt */
    function* snatch(q: Load, secs = 3): Act {
      for (let n = 0; n < secs && !hung && !q.t.grip; n += st.dt) {
        want = lim(sheet(q.t.x), 790, 1460); long += (90 - long) * min(1, st.dt * 7);
        const p = tip(), d = q.t.y + q.top * q.t.s - p.y;
        if (q.t.vy < 0 && abs(d) < 60 && abs(q.t.x - p.x) < 130) { attach(q); return; }
        yield;
      }
    }

    return {
      lead: crane,
      *film() {
        // Ganz vorsichtig
        yield* st.all(to(1000, 90, 2.2), (function* (): Act { const x = clouds.x; yield* st.tween(2.2, (k) => { if (!cloud.grip) clouds.x = mix(x, world(985), k); }); })());
        clouds.x = world(1000);
        yield* st.tween(0.35, (_, a) => { hook.r = sin(a * 20) * 0.12; }); hook.r = 0;
        boost = 1.35; release();
        yield* st.wait(0.7);
        yield* snatch(crate);
        yield* st.wait(0.8);
        // Und jetzt mit Absicht
        arm.sway(0); hook.plop(-2); yield* st.wait(0.25);
        release(); yield* st.wait(1.2); boost = 1; yield* snatch(crate, 4);
        yield* to(crate.home, 120, 0.9); yield* to(crate.home, 430, 0.45);
        release(); yield* st.wait(0.3);
        // Sogar die schwere Hütte
        yield* fetch(house, 0.6);
        yield* to(sheet(house.t.x), 70, 0.7); yield* to(sheet(cloud.x), 70, 0.7); yield* st.wait(0.35);
        release(); yield* st.wait(1.15);
        // Zweimal gefedert, dann steht sie wieder da, wo sie hingehört
        for (let n = 0; n < 2.5 && house.t.mode === "fall"; n += st.dt) yield;
        yield* to(1200, 150, 0.9);
      },
      update(dt) {
        jobs.run(); film = !st.open;
        if (st.pull) { const p = st.aim(crane.z)!; want = lim(sheet(p.x), 780, 1460); long = lim((deck - p.y) / lift - 20, 40, 640); calm = 0; }
        // Die Katze fährt, das Seil pendelt nach
        const was = trolley; trolley += (want - trolley) * min(1, dt * 7); rope0 += (long - rope0) * min(1, dt * 10);
        const acc = (trolley - was) / max(0.001, dt);
        swingV += (-swing * 26 - swingV * 1.5 - (acc - grabV * 100) * 0.0035) * dt * 1; swingV -= (acc * 0.00045 - swing * 0) * dt * 26; grabV = acc / 100; swing = lim(swing + swingV * dt, -0.5, 0.5);
        rope.x = trolley - MAST; rope.r = swing; rope.wy = max(0.05, rope0 / 310);
        hook.x = trolley - MAST + sin(swing) * rope0; hook.y = 1030 - JIB - cos(swing) * rope0 - 4; if (!hung) hook.r += (swing * 1.4 - hook.r) * min(1, dt * 9);
        arm.r += ((hung ? -0.006 - 0.004 * (hung === house ? 2 : 1) : 0) - arm.r) * min(1, dt * 7);
        sky.update(dt);
        for (const q of loads) {
          const t = q.t;
          if (q === hung) {
            if (t.grip) { hung = null; continue; }
            const p = tip(), k = min(1, dt * 24); t.r += (swing * 1.2 - t.r) * k; t.x += (p.x - sin(-t.r) * 0 - t.x + sin(t.r) * q.top * t.s) * k; t.y += (p.y - cos(t.r) * q.top * t.s - t.y) * k; t.z += (crane.z + 8 - t.z) * k; t.lift = 0;
            continue;
          }
          if (t.grip || t.mode === "roll") continue;
          if (t.mode === "fall") {
            // Trampolin: je schwerer, desto niedriger
            if (t.vy < 0 && above(q) && t.y + t.vy * dt <= bottom(q, true) + 4) {
              const hit = -t.vy; cloud.plop(min(9, 2.5 + hit / 260)); sound.blip("boing");
              if (q.still++ < (film ? 9 : 5)) { t.y = bottom(q, true) + 5; t.vy = Math.sqrt(2 * 3400 * q.hop * boostOnce()) * (film ? 1 : mix(1, 0.72, q.still / 6)); t.plop(-3); t.vx = t.vx * 0.5 + (cloud.x - t.x) * 0.8; }
              else if (q === ball) { t.mode = "rest"; t.vx = t.vy = 0; sky.reset(sun); }
              else { q.past = true; t.y = bottom(q, true) + 5; t.vy = 1000; t.vx = (world(q.home) - t.x) * 1.1; t.plop(-3); }
            }
          } else if (q !== ball && t.mode === "rest" && t.y > bottom(q, false) + 9) { t.mode = "fall"; t.vy = 0; }
          if (q.past) t.z += (70 - t.z) * min(1, dt * 5);
        }
        calm += dt;
      },
      watch() {
        if (jobs.busy || st.pull || calm < 2.4) return null;
        // Hängt etwas über der Wolke, kann er nicht widerstehen
        if (hung) { const q = hung; return (function* (): Act { yield* to(lim(sheet(cloud.x), 790, 1460), 90, 0.8); yield* st.wait(0.35); release(); q.still = 0; yield* st.wait(0.9); calm = 0; if (q !== house) { yield* snatch(q, 2.5); } })(); }
        return null;
      },
      *idle() { const q = loads[Math.random() * 2 | 0]; q.still = 0; yield* fetch(q); yield* to(want, 90, 0.7); calm = 1; },
      floor(t) { const q = loads.find((u) => u.t === t); return q ? bottom(q, false) : undefined; },
      taken(t) { const q = loads.find((u) => u.t === t); if (q) { if (hung === q) hung = null; q.still = 0; q.past = false; q.t.r = 0; } calm = 0; },
      drop(t) {
        calm = 0;
        if (t.handle) { if (hung && !st.pull) return true; const p = tip(), q = loads.find((u) => hypot(u.t.x - p.x, u.t.y + u.top * u.t.s - p.y) < 130); if (q) attach(q); return true; }
        if (t === cloud) return true;
        const q = loads.find((u) => u.t === t);
        if (!q) return false;
        const p = tip();
        if (hypot(t.x - p.x, t.y + q.top * t.s * 0.6 - p.y) < 150) { attach(q); return true; }
        q.still = 0;
        if (q === ball) { if (above(q) && t.y < surface() + 600 && abs(t.x - cloud.x) < 150) { t.mode = "fall"; t.vy = 0; } return true; }
        return false;
      },
      landed(t) { const q = loads.find((u) => u.t === t); if (q) q.past = false; if (t === hut || t === box) sound.blip("thud"); },
      tap(t) {
        if (t === crane || t === hook || t === rope) { if (hung) release(); else hook.plop(3); calm = 0; return; }
        const q = loads.find((u) => u.t === t);
        if (q && q === hung) { release(); return; }
        if (t === sun) { twirl(st, jobs, rays); t.plop(4); return; }
        t.plop(4);
        if (q && q.t.mode !== "fall") { q.t.mode = "fall"; q.t.vy = 900; q.still = 0; }
      },
    };
    function boostOnce(): number { const b = boost || 1; boost = 1; return b; }
  },
};
