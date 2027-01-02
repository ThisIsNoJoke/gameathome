// client/play/motorrad.ts — Die Maschine fährt allein weiter, und der Fahrer sitzt noch in der Luft
import * as sound from "../sound";
import { GROUND, hang, Jobs, lim, mix, Sky, sunPieces, twirl } from "./kit";
import type { Act, Script } from "./script";
import type { Theater } from "./theater";

const { sin, abs, min, hypot, atan2, PI } = Math, S = 0.5;
export const motorrad: Script = {
  scale: S,
  land: { ridge: 2, floor: 2, band: [1020, 1188] },
  pieces: {
    ...sunPieces(0, [230, 200]),
    wolke: { areas: [1], pivot: [1345, 218], kind: "sky", thick: 70 },
    maschine: { pivot: [380, 850], kind: "walk" },
    hinten: { areas: [3, 5], pivot: [380, 850], on: "maschine", thick: 60, step: 7 }, vorn: { areas: [4, 6], pivot: [1210, 850], on: "maschine", thick: 60, step: 7 },
    gabel: { areas: [7, 13], pivot: [1210, 850], on: "maschine", deep: 10, thick: 80, step: 8 },
    rahmen: { areas: [8, 9, 10, 11, 12], pivot: [760, 800], on: "maschine", deep: 12, thick: 90, step: 8 },
    fahrer: { pivot: [660, 690], on: "maschine", deep: 30 },
    koerper: { areas: [14, 15, 16], pivot: [660, 690], on: "fahrer", thick: 60 },
    helm: { areas: [17, 18], pivot: [745, 370], on: "fahrer", deep: 8, thick: 80 },
  },
  setup(st: Theater) {
    const bike = st.get("maschine"), rear = st.get("hinten"), front = st.get("vorn"), rider = st.get("fahrer"), helmet = st.get("helm"), frame = st.get("rahmen"), cloud = st.get("wolke"), sun = st.get("sonne"), rays = st.get("strahlen"), jobs = new Jobs(), edge = () => st.half(0), K = S * min(1, edge() / 590), MID = 415 * K, R = 155;
    const sky = new Sky(st, (t) => t === cloud && pillow); sky.add(sun, hang(st, sun, -0.18, 0.95, 190, -300)); const spot = sky.add(cloud, hang(st, cloud, 0.5, 1.25, 260, -60));
    bike.s = K; bike.faces = 1; bike.grab = true; bike.upright = false; bike.rest = R; bike.reach = 420; bike.rolls = 1.1; bike.y = GROUND + R * K; bike.x = -edge() * 0.55 - MID; bike.bounce = 0.12;
    const fork = st.get("gabel"); for (const t of [front, fork]) { t.grab = t.handle = true; t.reach = 170; } rider.grab = rider.peel = true; rider.upright = false; rider.reach = 260; rider.rest = 245; rider.bounce = 0.15;
    /** tilt: wie hoch das Vorderrad ist. v: Tempo. pillow: Die Wolke fängt gerade auf. */
    let tilt = 0, tiltTo = 0, tv = 0, v = 0, want = 0, rev = 0, pillow = false, film = true, seen = 0, glance = 0, riding = false, lonely = 0;
    const grips = [front, fork], on = () => rider.parent === bike, mid = () => bike.x + MID;
    const seat = () => { const p = st.point(bike, [660, 690]); return { x: p.x, y: p.y, z: p.z + 30 * K }; };
    function mount(): void { rider.join(bike); rider.upright = false; rider.s = 1; rider.plop(4); bike.plop(2); sound.blip("plop", 3); pillow = false; lonely = 0; }
    function* run(to: () => number, speed: number, secs = 6): Act { for (let n = 0; n < secs && !bike.grip; n += st.dt) { const d = to() - mid(); if (abs(d) < 8) break; want = Math.sign(d) * speed * lim(abs(d) / 170, 0.12, 1); yield; } want = 0; }
    function* wheelie(a: number, s: number): Act { rev = 1; sound.blip("purr"); yield* st.wait(0.25); rev = 0; tiltTo = a; yield* st.wait(s); }
    const drop = () => { tiltTo = 0; };
    /** Auf einem Rad rechts hinaus und links wieder herein */
    function* lap(speed: number, stop: () => number): Act {
      riding = true; const out = edge() + 420 * K + MID; sound.blip("whoosh");
      while (mid() < out && !bike.grip) { want = speed; yield; }
      if (!bike.grip) bike.x = -out - MID;
      yield* run(stop, speed); riding = false;
    }
    /** Hinfahren und aufsammeln */
    function* collect(): Act {
      const r = rider; yield* run(() => lim(r.x + 60 * K, -edge() + 200, edge() - 200), 620); if (r.grip || on()) return;
      const { x, y, z } = r, s = r.s, a = r.r; sound.blip("boing");
      yield* st.tween(0.5, (k, u) => { if (r.grip) return; const p = seat(); r.x = mix(x, p.x, k); r.y = mix(y, p.y, k) + sin(u * PI) * 110; r.z = mix(z, p.z, k); r.s = mix(s, K, k); r.r = mix(a, 0, k); });
      if (!r.grip) mount();
    }

    return {
      // Der Blick bleibt beim Fahrer, auch wenn die Maschine davonfährt
      get lead() { return on() ? bike : rider; },
      *film() {
        yield* run(() => -edge() * 0.25, 420);
        // Vorderrad hoch. Plumps.
        yield* wheelie(0.42, 0.55); drop(); yield* st.wait(0.65);
        // Höher! Fast hintenüber.
        yield* wheelie(1.22, 0.75); for (let n = 0; n < 0.8; n += st.dt) { tiltTo = 1.2 + sin(n * 15) * 0.1; yield; } drop(); yield* st.wait(0.8);
        sound.blip("sniff"); helmet.plop(3); yield* st.wait(0.4);
        // Jetzt klappt es. Nur der Fahrer bleibt sitzen, wo er war.
        yield* wheelie(0.85, 0.45);
        if (on() && !rider.grip) { st.loosen(rider); rider.upright = false; rider.mode = "rest"; }
        const hover = { x: rider.x, y: rider.y + 30 };
        want = 760; riding = true; sound.blip("whoosh");
        for (let n = 0; n < 1.5; n += st.dt) { if (!rider.grip && !on()) { rider.x = hover.x; rider.y = hover.y + sin(n * 5) * 6; rider.r += (0 - rider.r) * min(1, st.dt * 6); } if (n > 0.85) glance = 1; if (mid() > edge() + 420) want = 0; yield; }
        sound.blip("sniff"); yield* st.wait(0.35);
        // Die Wolke ist schon da
        if (!cloud.grip && !rider.grip && !on()) {
          pillow = true; const x = cloud.x, y = cloud.y, z = cloud.z;
          yield* st.tween(0.45, (k) => { cloud.x = mix(x, hover.x - 10, k); cloud.y = mix(y, GROUND + 175, k); cloud.z = mix(z, -20, k); rider.y = hover.y; });
          const y0 = rider.y; yield* st.tween(0.3, (_, a) => { if (!rider.grip) rider.y = mix(y0, cloud.y + 118 * K / S, a * a); }); cloud.plop(5); rider.plop(4); sound.blip("plop", 4); glance = 0;
          yield* st.wait(0.9);
        }
        glance = 0;
        want = 0; bike.x = -edge() - 420 - MID; v = 0; tiltTo = tilt = 0.8; riding = true;
        // Da kommt sie wieder, auf einem Rad
        const meet = () => (on() ? 0 : rider.x + 40 * K); sound.blip("horn");
        for (let n = 0; n < 5 && !bike.grip; n += st.dt) { const d = meet() - mid(); if (d < 90) break; want = 700; yield; }
        if (!rider.grip && !on()) { const { x, y } = rider; yield* st.tween(0.28, (k, a) => { if (rider.grip) return; const p = seat(); rider.x = mix(x, p.x, k); rider.y = mix(y, p.y, k) + sin(a * PI) * 70; rider.z = mix(rider.z, p.z, k); }); if (!rider.grip) mount(); }
        pillow = false; spot.x = st.half(-60) * 0.5;
        yield* run(() => edge() * 0.3, 620); riding = false; drop(); yield* st.wait(0.55);
        sound.blip("horn"); helmet.plop(3); film = false;
      },
      update(dt) {
        jobs.run(); sky.update(dt);
        v += lim(want - v, -1500 * dt, 1500 * dt); if (!want && abs(v) < 12) v = 0;
        const pull = st.pull && grips.includes(st.pull.t) ? st.aim(0) : null;
        if (pull) { const a = atan2(pull.y - bike.y, pull.x - bike.x); tilt += (lim(a, -0.02, 1.35) - tilt) * min(1, dt * 18); tv = 0; tiltTo = tilt; seen = tilt; want = 0; }
        else {
          const a = (tiltTo - tilt) * (tiltTo > tilt ? 110 : 75) - tv * (tiltTo > tilt ? 15 : 6); tv += a * dt; tilt += tv * dt;
          if (tilt < 0) { if (tv < -1.2) { sound.blip("thud"); bike.plop(3.5); helmet.plop(2); } tilt = 0; tv = tv < -1.6 ? -tv * 0.22 : 0; }
        }
        if (bike.grip || bike.mode !== "rest") { want = v = 0; const turn = bike.mode === "glide" ? bike.vx * dt / (R * K) : dt * 9; rear.r -= turn; front.r -= turn; if (bike.mode !== "glide") bike.r += (sin(st.t * 5) * 0.06 - bike.r) * min(1, dt * 8); tilt = tiltTo = 0; riding = false; }
        else { bike.x += v * dt; bike.y += (GROUND + R * K - bike.y) * min(1, dt * 16); bike.z += (0 - bike.z) * min(1, dt * 5); bike.r = tilt + rev * sin(st.t * 60) * 0.008; rear.r -= v * dt / (R * K) + rev * dt * 20; front.r -= tilt > 0.05 ? dt * 3 : v * dt / (R * K); frame.lift = rev * abs(sin(st.t * 50)) * 6; }
        helmet.r += ((glance ? -0.55 : lim(-v * 0.0002, -0.12, 0.12) + (on() ? tilt * -0.35 : 0)) - helmet.r) * min(1, dt * 9);
        // Die Wolke sinkt unter seinem Gewicht
        if (!film && !on() && !rider.grip && rider.mode === "rest" && rider.y > GROUND + 245 * K + 20) { spot.y += (min(spot.y, st.ceiling(0) - 400) - spot.y) * min(1, dt * 3); rider.y += (cloud.y + 118 * K / S - rider.y) * min(1, dt * 15); }
        if (!film && !on() && !rider.grip && rider.mode === "rest") lonely += dt; else lonely = 0;
      },
      watch() { return !film && lonely > 0.7 && !bike.grip ? collect() : null; },
      *idle() { yield* wheelie(0.8, 0.4); yield* lap(700, () => 0); drop(); },
      taken(t) { film = false; glance = 0; if (pillow) { pillow = false; } if (t === rider) { rider.s = K; } if (t === bike) { tiltTo = 0; want = 0; } },
      drop(t) {
        if (grips.includes(t)) { if (seen > 0.45) { tiltTo = lim(seen, 0.6, 0.95); const speed = 420 + seen * 420; jobs.add((function* (): Act { yield* lap(speed, () => edge() * 0.05); drop(); })()); } else tiltTo = 0; return true; }
        if (t === rider) { const p = seat(); if (hypot(t.x - p.x, t.y - p.y) < 130) { mount(); return true; } return false; }
        return t !== bike;
      },
      // Auch auf der Wolke sitzt man gut
      floor: (t) => t === rider && !cloud.grip && abs(rider.x - cloud.x) < 120 * cloud.s && rider.y > cloud.y + 40 ? cloud.y + 118 * K / S : t === bike ? GROUND + R * K : undefined,
      landed(t) { sound.blip("thud"); if (t === rider) { rider.r = 0; if (rider.y > GROUND + 245 * K + 20) { cloud.plop(5); sound.blip("plop", 4); } } },
      tap(t) {
        if (t === bike || t === rider) { if (!on()) { lonely = 9; return; } if (riding) return; return (function* (): Act { yield* wheelie(1, 0.5); drop(); yield* st.wait(0.4); })(); }
        t.plop(4); if (t === sun) twirl(st, jobs, rays);
      },
    };
  },
};
