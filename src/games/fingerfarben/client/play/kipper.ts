// client/play/kipper.ts — Noch mal, noch mal! Die Ladung rutscht herunter und klettert gleich wieder hinein
import * as sound from "../sound";
import { drive, GROUND, hang, Jobs, lim, mix, Sky, sunPieces, toss, twirl, vehicle, once } from "./kit";
import type { Act, Script } from "./script";
import type { Theater } from "./theater";
import type { Thing } from "./thing";

const { sin, cos, abs, atan2, max, min } = Math, S = 0.55;
/** wait: am Himmel oder am Boden. in: auf der Mulde. gone: fällt gerade oder ist unterwegs. */
type Rider = { t: Thing; is: "wait" | "in" | "gone"; u: number; v: number; up: number; /** Mitte über der Kante */ tall: number; size: number; still: number };
export const kipper: Script = {
  scale: S,
  land: { ridge: 2, floor: 2, band: [1020, 1186] },
  pieces: {
    ...sunPieces(0, [200, 190]),
    wolke: { areas: [1], pivot: [1346, 215], kind: "sky", thick: 60 },
    wagen: { pivot: [790, 1007], kind: "walk" },
    unten: { areas: [3], pivot: [790, 845], on: "wagen", thick: 80 },
    mulde: { areas: [5, 6, 7, 8], pivot: [300, 800], on: "wagen", thick: 112 },
    ladung: { areas: [4], pivot: [605, 490], thick: 84 },
    haus: { areas: [9, 10, 11], ink: [0], pivot: [1225, 860], on: "wagen", thick: 92 },
    rad1: { areas: [12, 15], pivot: [400, 895], on: "wagen", thick: 130 }, rad2: { areas: [13, 16], pivot: [665, 895], on: "wagen", thick: 130 }, rad3: { areas: [14, 17], pivot: [1225, 895], on: "wagen", thick: 130 },
  },
  setup(st: Theater) {
    const { car, roll, edge } = vehicle(st, "wagen", ["rad1", "rad2", "rad3"], 112, 620, 0, -40), bed = st.get("mulde"), load = st.get("ladung"), sun = st.get("sonne"), rays = st.get("strahlen"), cloud = st.get("wolke"), jobs = new Jobs();
    const riders: Rider[] = [{ t: load, is: "in", u: 605, v: 0, up: 0, tall: -4, size: 1, still: 0 }, { t: sun, is: "wait", u: 0, v: 0, up: 0, tall: 86, size: 0.78 / S, still: 0 }, { t: cloud, is: "wait", u: 0, v: 0, up: 0, tall: 44, size: 0.9 / S, still: 0 }], heap = riders[0];
    const sky = new Sky(st, (t) => riders.find((r) => r.t === t)!.is !== "wait", 120);
    sky.add(sun, hang(st, sun, 0.05, 0.78, 190)); sky.add(cloud, hang(st, cloud, 0.62, 0.95, 240));
    bed.grab = bed.handle = true; bed.upright = car.upright = false; load.grab = true; load.bounce = 0.2; load.reach = 330; sun.reach = 150; cloud.reach = 130; sun.rest = 120; cloud.rest = 45;
    /** tilt: So schräg soll die Mulde stehen. sit: So weit sitzt der Wagen auf dem Hintern. */
    let tilt = 0, sit = 0, pulled = 0, trips = 0;
    /** In die Mulde setzen. Hinter die vordere Wand, damit man sieht, dass es drin ist. */
    function seat(r: Rider): void {
      const t = r.t; if (t.parent) st.loosen(t);
      t.join(bed); r.is = "in"; r.v = 0; r.still = 0;
      r.up = r !== heap && heap.is === "in" ? 130 : 0;
      r.u = r === heap ? 605 : riders.some((q) => q !== r && q !== heap && q.is === "in") ? 440 : 720;
      t.mode = "rest"; t.upright = false; place(r); bed.plop(1.5); car.plop(1.6);
    }
    function place(r: Rider): void { const t = r.t; t.x = r.u - 300; t.y = 800 - 480 + r.tall + r.up; t.z = -6; t.r = r === heap ? 0 : t.r; t.s = r.size; t.ry = 0; t.lift = 0; }
    seat(heap);
    const top = (u = 620) => { const p = st.point(bed, [u, 430]); return { x: p.x, y: p.y, z: p.z - 4 }; };
    /** Um den Wagen herum gehüpft und wieder hinein */
    function* climb(r: Rider): Act {
      if (r.is === "in") return;
      const t = r.t;
      r.is = "gone"; t.upright = false;
      if (r === heap) { for (let i = 0; i < 2; i++) { t.plop(-2.4); sound.blip("plop", i); const x = t.x, z = t.z, to = mix(x, car.x - 30, 0.55 + i * 0.45); yield* st.tween(0.3, (k, a) => { if (t.grip) return; t.x = mix(x, to, k); t.z = mix(z, 130, k); t.y = GROUND + sin(a * Math.PI) * 120; }); if (t.grip) { r.is = "wait"; return; } t.plop(2); } }
      sound.blip("boing");
      yield* toss(st, t, () => ({ ...top(), s: r.size * S }), 0.5, 170, r === heap ? 0 : 1);
      if (t.grip) { r.is = "wait"; return; }
      seat(r); sound.blip("plop", 2);
    }
    const tip = (to: number, s: number) => { const a = tilt; return st.tween(s, (k) => { tilt = mix(a, to, k); }); };
    /** Kippen, bis alle unten sind */
    function* dump(steep: number, s: number): Act {
      yield* tip(steep, s);
      for (let n = 0; n < 2.5 && riders.some((r) => r.is === "in"); n += st.dt) yield;
      yield* st.wait(0.25);
      yield* tip(0, 0.4);
    }
    const ground = (r: Rider) => r.is === "gone" && !r.t.grip && r.t.mode === "rest" && !r.t.parent;

    return {
      lead: car,
      *film() {
        yield* drive(st, car, () => edge() * 0.9, 460, -40);
        yield* st.wait(0.15);
        yield* dump(0.66, 0.9);
        yield* st.wait(0.2);
        // Die Ladung schüttelt sich. Noch mal!
        yield* st.tween(0.4, (_, a) => { load.r = sin(a * 26) * 0.05; }); load.r = 0;
        yield* climb(heap);
        yield* st.wait(0.15);
        yield* dump(0.86, 0.45);
        // Jetzt stehen Sonne und Wolke an
        yield* st.wait(0.1);
        sound.blip("chime", 2); sun.plop(-3); cloud.plop(-3);
        yield* st.all(climb(riders[1]), st.after(0.3, climb(riders[2])));
        yield* st.wait(0.3);
        jobs.add((function* (): Act { yield* st.wait(1.1); yield* climb(heap); })());
        yield* dump(0.8, 0.5);
        while (jobs.busy) yield;
        // So steil, dass er sich hinsetzt
        yield* tip(0.95, 0.45);
        yield* st.tween(0.35, (k) => { sit = 0.34 * k; }); car.plop(4); sound.blip("thud"); st.shake(0.5);
        yield* st.wait(1);
        yield* st.tween(0.4, (k) => { sit = 0.34 * (1 - k); }); car.plop(2.4);
        yield* tip(0, 0.4);
        yield* climb(heap);
      },
      update(dt) {
        jobs.run(); roll(dt); sky.update(dt);
        if (st.pull?.t === bed) {
          const p = st.aim(car.z)!, o = st.point(car, [300, 800]), a = atan2(p.y - o.y, p.x - o.x);
          tilt += (lim(a - 0.28, 0, 1.05) - tilt) * min(1, dt * 16); pulled = 0.6;
        } else if (pulled > 0) { pulled -= dt; if (pulled <= 0 && !riders.some((r) => r.is === "in" && r.v > 0)) jobs.add(tip(0, 0.5)); }
        bed.r = tilt; 
        if (!car.grip) { car.r += (sit + tilt * 0.035 - car.r) * min(1, dt * 12); car.lift = max(car.lift * (sit ? 0 : 1), sin(max(0, car.r)) * 390 * S); }
        for (const r of riders) {
          const t = r.t;
          if (r.is === "in") {
            const a = tilt + car.r;
            r.still += dt;
            if (a > 0.2 || r.v > 0) { r.v = max(0, r.v + (sin(a) * 2500 - 330) * dt); r.u -= r.v * dt; if (r !== heap) t.r += r.v * dt * 0.006; if (r.v > 30 && r.v < 90) sound.blip("whoosh"); }
            place(r);
            // Über die Kante
            if (r.u < (r === heap ? 300 : 190)) {
              st.loosen(t); r.is = "gone"; t.mode = "fall"; t.vx = -cos(a) * r.v * S * 0.55; t.vy = -sin(a) * r.v * S * 0.6; t.z = car.z + 50; t.upright = true; t.rest = r === heap ? 0 : t.rest; r.still = 0;
            }
          } else if (ground(r)) {
            r.still += dt;
            if (r !== heap && r.still > 0.45) { r.is = "wait"; t.plop(-3); sky.reset(t); }
          }
        }
      },
      watch() {
        if (jobs.busy || st.pull || pulled > 0) return null;
        if (riders.some((r) => r !== heap && r.is === "in" && r.still > 0.5)) { trips++; return dump(trips % 3 === 2 ? 0.95 : 0.75, 0.55); }
        if (ground(heap) && heap.still > 0.9) return climb(heap);
        return null;
      },
      *idle() { if (Math.random() < 0.6) yield* dump(0.75, 0.6); else yield* drive(st, car, once((car.x > 0 ? -0.6 : 0.8) * edge()), 380, -40); },
      taken(t) { const r = riders.find((q) => q.t === t); if (r) { r.is = r === heap ? "gone" : "wait"; r.still = 0; } if (t === car) { car.upright = true; sit = 0; } },
      drop(t) {
        if (t === bed) return true;
        if (t === car) { car.upright = false; return false; }
        const r = riders.find((q) => q.t === t)!, p = top(560);
        if (abs(t.x - p.x) < 260 && t.y > p.y - 190 && t.y < p.y + 330) { r.is = "gone"; jobs.add((function* (): Act { yield* toss(st, t, () => ({ ...top(), s: r.size * S }), 0.25, 30); if (!t.grip) { seat(r); sound.blip("plop", 2); } })()); return true; }
        if (r === heap) { r.still = 0; return false; }
        return true;
      },
      landed(t) { if (t === load || t === sun || t === cloud) { sound.blip("plop"); if (t === load) st.shake(0.25); } },
      tap(t) {
        if (t === car) { sound.blip("horn"); return riders.some((r) => r.is === "in") ? dump(0.8, 0.5) : st.hop(car, 60, 0.4); }
        t.plop(4); if (t === sun) twirl(st, jobs, rays);
      },
    };
  },
};
