// client/play/monstertruck.ts — Noch ein bisschen größer: Die Räder werden aufgepumpt, bis der Truck davonzischt wie ein Ballon
import * as sound from "../sound";
import { drive, GROUND, hang, Jobs, lim, mix, Sky, sunPieces, twirl, once } from "./kit";
import type { Act, Script } from "./script";
import type { Theater } from "./theater";

const { sin, abs, min, atan2, hypot, PI } = Math, S = 0.37, TOP = 2.15;
export const monstertruck: Script = {
  scale: S,
  land: { ridge: 2, floor: 2, band: [1020, 1188] },
  pieces: {
    ...sunPieces(0, [210, 180]),
    wolke: { areas: [1], pivot: [1374, 198], kind: "sky", thick: 60 },
    truck: { pivot: [785, 790], kind: "walk" },
    aufbau: { areas: [3, 4, 5, 6, 7, 8, 9], ink: [0, 1], pivot: [785, 700], on: "truck", thick: 150, step: 8 },
    radH: { areas: [10, 12], pivot: [420, 790], on: "truck", deep: 20, thick: 190, step: 9 }, radV: { areas: [11, 13], pivot: [1150, 790], on: "truck", deep: 20, thick: 190, step: 9 },
  },
  setup(st: Theater) {
    const truck = st.get("truck"), body = st.get("aufbau"), tires = [st.get("radH"), st.get("radV")], cloud = st.get("wolke"), sun = st.get("sonne"), rays = st.get("strahlen"), jobs = new Jobs(), edge = () => st.half(0), K = S;
    const sky = new Sky(st); sky.add(sun, hang(st, sun, -0.18, 0.95, 185, -300)); const over = sky.add(cloud, hang(st, cloud, 0.3, 1.2, 190, -40)); over.y = cloud.y = min(over.y, GROUND + 590);
    truck.s = K; truck.faces = 1; truck.grab = true; truck.upright = false; truck.rest = 215; truck.reach = 660; truck.rolls = 0.9; truck.x = -edge() * 0.45; truck.bounce = 0.25; for (const t of tires) t.grab = true;
    /** Radgröße: soll, ist, Tempo. soft: So schlapp ist der Reifen. */
    const to = [1, 1], big = [1, 1], bv = [0, 0]; let soft = 0, px = truck.x, flying = false, bumped = 0, jolt = 0;
    const low = () => GROUND + 215 * min(big[0], big[1]) * (1 - soft * 0.25) * K;
    truck.y = low();
    function pump(i: number, by = 0.3): void { to[i] += by; bv[i] += 4; tires[i].plop(3); soft = 0; sound.blip("plop", Math.round(to[i] * 3)); }
    /** Pffft! Kreuz und quer über den Himmel, bis die Luft raus ist */
    function* whizz(): Act {
      flying = true; sound.blip("inhale"); yield* st.tween(0.3, (k) => { jolt = k; }); jolt = 0; sound.blip("whoosh");
      const x0 = truck.x, y0 = truck.y, W = edge() * 0.66, H = st.ceiling(0) - GROUND - 250, f0 = [...to], secs = 2.9; let px = x0, py = y0, lean = 0;
      for (let a = 0; a < secs && !truck.grip; a += st.dt) {
        const u = a / secs, k = lim(a * 2), x = mix(x0, -Math.cos(u * PI * 3) * W * (1 - u * 0.75), k), y = mix(y0, GROUND + 140 + H * (0.5 + 0.5 * sin(u * PI * 5 + 0.3)) * (1 - u * 0.55), k);
        truck.x = x; truck.y = y; const d = atan2(y - py, x - px), turn = atan2(sin(d - lean), Math.cos(d - lean)); lean += turn * min(1, st.dt * 9); truck.r = lean + sin(a * 45) * 0.06; px = x; py = y;
        for (const i of [0, 1]) { to[i] = mix(f0[i], 0.38, u); big[i] = to[i] + sin(a * 50 + i) * 0.05; }
        if (Math.random() < st.dt * 3) sound.blip("whoosh"); yield;
      }
      if (truck.grip) { flying = false; return; }
      soft = 1; to[0] = to[1] = 0.38;
      const y = truck.y, r0 = atan2(sin(truck.r), Math.cos(truck.r)); yield* st.tween(0.45, (k, a) => { if (!truck.grip) { truck.y = mix(y, low(), a * a); truck.r = mix(r0, 0, k); } });
      truck.r = 0; flying = false; truck.plop(6); sound.blip("thud"); st.shake(0.5);
    }

    return {
      lead: truck,
      *film() {
        yield* drive(st, truck, () => -edge() * 0.02, 480); yield* st.wait(0.15);
        // Größer. Noch größer.
        for (const [n, i] of [0, 1, 0, 1, 0, 1].entries()) { pump(i, 0.3); yield* st.wait(n < 2 ? 0.48 : 0.34); }
        yield* st.wait(0.25);
        jobs.add(glide(() => truck.x + 30)); yield* st.wait(0.55);
        // So hoch wie die Wolke! Stups.
        yield* st.hop(truck, 45, 0.4); cloud.plop(5); over.y += 45; sound.blip("plop", 5); yield* st.wait(0.5);
        pump(1, 0.25); yield* st.wait(0.3); pump(0, 0.25); yield* st.wait(0.45);
        yield* whizz();
        yield* st.wait(0.8); sound.blip("sniff"); yield* st.wait(0.45);
        // Aber einmal noch
        pump(0, 0.5); yield* st.wait(0.4); pump(1, 0.5); yield* st.wait(0.45); pump(0, 0.3); pump(1, 0.3); yield* st.wait(0.4);
        sound.blip("horn"); yield* st.hop(truck, 90, 0.5);
      },
      update(dt) {
        jobs.run(); sky.update(dt);
        for (const i of [0, 1]) {
          if (!flying) { bv[i] += ((to[i] - big[i]) * 190 - bv[i] * 11) * dt; big[i] += bv[i] * dt; }
          const t = tires[i], flat = soft * 0.25, base = 215 * (big[i] - min(big[0], big[1]));
          t.s = big[i]; t.wy = 1 - flat; t.wx = 1 + flat * 0.9; t.y = t.spot.y + base * (1 - flat) + jolt * sin(st.t * 70 + i) * 8; t.z = 20 + (i ? 14 : 0);
        }
        // Die Karosserie liegt auf den Achsen: verschieden große Räder kippen sie
        const h = (big[0] + big[1]) / 2 - min(big[0], big[1]);
        body.y = body.spot.y + 215 * (h + Math.max(0, min(big[0], big[1]) - 1) * 0.62) + jolt * sin(st.t * 60) * 10 + sin(st.t * 2) * 2; body.r = atan2(215 * (big[1] - big[0]), 730);
        if (!truck.grip && truck.mode === "rest" && !flying) { truck.y += (low() - truck.y) * min(1, dt * 25); truck.z += (0 - truck.z) * min(1, dt * 5); truck.r *= 1 - min(1, dt * 8); }
        const d = truck.grip && truck.y > low() + 15 ? dt * 260 : flying ? dt * 500 : truck.x - px; px = truck.x; if (abs(d) < 300) for (const i of [0, 1]) tires[i].r -= d / (215 * big[i] * K);
        // Wer so groß ist, stößt an die Wolke
        bumped -= dt; const top = st.point(body, [840, 250]);
        if (!flying && !cloud.grip && bumped < 0 && hypot(top.x - cloud.x, top.y - cloud.y) < 95) { bumped = 0.7; cloud.plop(4); over.y += 40; over.x += (cloud.x > truck.x ? 1 : -1) * 60; sound.blip("plop", 4); }
      },
      watch: () => !flying && !truck.grip && truck.mode === "rest" && Math.max(...to) > TOP ? whizz() : null,
      *idle() { const i = to[0] > to[1] ? 1 : 0; pump(i); yield* st.wait(0.5); pump(1 - i); yield* st.wait(0.4); yield* drive(st, truck, once((truck.x > 0 ? -1 : 1) * edge() * 0.35), 420); },
      taken(t) { if (t === truck) { flying = false; jolt = 0; } },
      drop: (t) => t !== truck,
      floor: (t) => t === truck ? low() : undefined,
      landed: () => { sound.blip("thud"); for (const i of [0, 1]) bv[i] -= 3; },
      tap(t) {
        if (t === truck) { const i = tires.indexOf(st.touched!); if (i >= 0 && !flying) { pump(i, soft ? 0.5 : 0.25); return; } sound.blip("horn"); return st.hop(truck, 110, 0.5); }
        t.plop(4); if (t === sun) twirl(st, jobs, rays);
      },
    };
    function* glide(x: () => number): Act { const a = truck.x, b = x(); yield* st.tween(0.5, (k) => { if (!truck.grip) truck.x = mix(a, b, k); }); }
  },
};
