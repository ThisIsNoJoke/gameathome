// client/play/traktor.ts — Ein Feld voller Sonnen: In der Furche wachsen kleine Sonnen, und alle schauen zur großen
import * as sound from "../sound";
import { bob, drive, GROUND, hang, heldNear, Jobs, lim, mix, sunPieces, vehicle, wheels } from "./kit";
import type { Act, Script } from "./script";
import type { Theater } from "./theater";
import type { Thing } from "./thing";

const { sin, abs, atan2, hypot, min, max, PI } = Math, S = 0.56, MANY = 10, SMALL = 0.37;
type Sprout = { t: Thing; rays: Thing; x: number; z: number; age: number; look: number; here: boolean };
export const traktor: Script = {
  scale: S,
  land: { ridge: 1, floor: 2, band: [1020, 1186] },
  pieces: {
    ...sunPieces(0, [1370, 200]),
    traktor: { pivot: [755, 1008], kind: "walk" },
    korpus: { areas: [3, 4, 5, 6, 7, 8, 9, 10], ink: [0], pivot: [755, 820], on: "traktor", thick: 100 },
    rad1: { areas: [11, 13, 15], pivot: [470, 800], on: "traktor", thick: 150 }, rad2: { areas: [12, 14], pivot: [1120, 885], on: "traktor", thick: 140 },
  },
  setup(st: Theater) {
    const { car, edge } = vehicle(st, "traktor", ["rad1"], 208, 500, 0, -60), rolls = [wheels(car, [st.get("rad1")], 208), wheels(car, [st.get("rad2")], 122)], sun = st.get("sonne"), rays = st.get("strahlen"), jobs = new Jobs();
    const home = hang(st, sun, 0.6, 0.92, 205), furrow = st.trail("floor", true, 40, 0.3), spark = st.shine("sonne", 130);
    sun.reach = 160; spark.hidden = true;
    const field: Sprout[] = Array.from({ length: MANY }, () => { const q = st.twin("sonne"), t = q.sonne; t.hidden = true; t.grab = true; t.reach = 160; t.z = 130; return { t, rays: q.strahlen, x: 0, z: 0, age: 0, look: 0, here: false }; });
    /** plough: Der Pflug ist unten. */
    let plough = false, next = 0, px = 0, pz = 0, far = 0, shine = 0;
    const tail = () => ({ x: car.x + (470 - 755) * S * car.dir, z: car.z + 46 });
    /** Hier soll eine kleine Sonne wachsen */
    function sow(x: number, z: number, wait = 0): void {
      const q = field[next++ % MANY];
      if (q.t.grip) return;
      q.x = lim(x, -st.half(z) + 60, st.half(z) - 60); q.z = z; q.age = -wait; q.here = true; q.t.hidden = true;
    }
    function* row(to: number, z: number, speed: number): Act {
      yield* st.face(car, () => to - car.x);
      // Erst an die richtige Stelle, dann Pflug hinunter
      plough = true; furrow.lift();
      yield* drive(st, car, () => to, speed, z);
      plough = false; furrow.lift();
    }
    function* bow(v: number, s: number): Act { const a = car.r; car.upright = false; yield* st.tween(s, (k) => { car.r = mix(a, -v * car.dir, k); car.stretch = -abs(v) * k; }); }

    return {
      lead: car,
      *film() {
        const z = 90, left = -edge();
        yield* st.face(car, () => -1);
        yield* drive(st, car, () => left, 760, z);
        yield* st.face(car, () => 1);
        yield* row(edge() * 0.92, z, 470);
        // Die Sonne beugt sich herunter, ein bisschen Glanz fällt hinein
        const x = -st.half(z) * 0.05, y = home.y, x0 = home.x;
        yield* st.all(drive(st, car, () => edge() * 0.92, 300, -150), st.tween(0.7, (k) => { if (sun.grip) return; home.y = mix(y, GROUND + 560, k); home.x = mix(x0, x + 120, k); sun.x = home.x; }));
        sound.blip("chime", 3); shine = 1; spark.hidden = false;
        yield* st.tween(0.65, (k, a) => { spark.x = mix(sun.x, x, k); spark.y = mix(sun.y - 60, GROUND + 14, a * a); spark.z = mix(sun.z, z + 46, k); spark.s = mix(0.9, 0.5, k); });
        spark.hidden = true; sound.blip("plop", 1);
        jobs.add(st.tween(0.9, (k) => { if (!sun.grip) { home.y = mix(GROUND + 560, y, k); home.x = mix(x + 120, x0, k); sun.x = home.x; } }));
        // Nichts. Ganz nah heran.
        yield* st.wait(0.55);
        yield* st.face(car, () => -1);
        yield* drive(st, car, () => lim(x + 420, -edge(), edge()), 330, -150);
        yield* bow(0.07, 0.4); yield* st.wait(0.75);
        sow(x, z + 46);
        yield* st.wait(0.12);
        car.upright = true; car.stretch = 0; car.plop(-3); yield* st.hop(car, 60, 0.32);
        const gap = st.half(0) < 700 ? 190 : 215;
        for (let i = 1; i < 4; i++) for (const d of [-1, 1]) if (abs(x + d * i * gap) < st.half(z) - 60) sow(x + d * i * gap, z + 46, i * 0.24);
        yield* st.wait(1.3);
        // Alle schauen ihr nach
        yield* st.tween(1.9, (k) => { if (!sun.grip) { home.x = sun.x = mix(x0, -st.half(-170) * 0.32, k); } });
        yield* st.wait(0.25);
        yield* st.tween(1.5, (k) => { if (!sun.grip) { home.x = sun.x = mix(-st.half(-170) * 0.32, st.half(-170) * 0.12, k); } });
        sound.blip("horn"); yield* st.hop(car, 70, 0.4);
      },
      update(dt) {
        jobs.run(); for (const r of rolls) r(dt);
        heldNear(st, sun, home); if (sun.grip) { home.x = sun.x; home.y = sun.y; } else bob(st, sun, home, 0);
        shine = max(0, shine - dt * 0.8); st.glow(sun, shine * 0.5); st.glow(rays, shine * 0.5); st.beam(spark, spark.hidden ? 0 : 0.95);
        // Von Hand gezogen pflügt er auch
        const pull = (car.grip && car.y < GROUND + 34) || car.mode === "glide", p = tail();
        if (plough || pull) {
          if (pull) { const d = hypot(p.x - px, p.z - pz); far += d < 120 ? d : 0; if (far > 165) { far = 0; sow(p.x - car.dir * 60, p.z, 0.5); } if (car.grip && abs(car.grip.vx) > 60) st.look(car, car.grip.vx); }
          furrow.add(p.x, GROUND + 2.5, p.z, 34);
        } else furrow.lift();
        px = p.x; pz = p.z;
        furrow.update(dt);
        for (const [i, q] of field.entries()) {
          const t = q.t;
          if (!q.here || t.grip) { if (t.grip) { t.s += (SMALL * 1.15 - t.s) * min(1, dt * 9); } continue; }
          const was = q.age; q.age += dt;
          if (q.age < 0) continue;
          if (was <= 0) { t.hidden = false; sound.blip("plop", i % 6); t.plop(-5); }
          const k = min(1, q.age / 0.35), up = k * (2 - k) + sin(min(1, q.age / 0.7) * PI) * 0.35;
          // Hals recken: neigt und dreht sich zur großen Sonne
          const want = lim(atan2(sun.x - q.x, sun.y + 100 - GROUND), -1.1, 1.1);
          q.look += (want - q.look) * min(1, dt * (3 + i % 3)); t.r = -q.look * 0.45; t.ry = q.look * 0.95; t.upright = false;
          t.s = SMALL * k; t.z = q.z; t.x = q.x + sin(q.look) * 34 * k; t.y = GROUND + 150 * SMALL * up + sin(st.t * 2 + i) * 1.5; q.rays.r = sin(st.t * 1.2 + i * 2) * 0.12;
        }
        for (const q of field) { st.glow(q.t, 0.35); st.glow(q.rays, 0.35); }
      },
      watch: () => null,
      *idle() {
        if (Math.random() < 0.5) { const to = car.x > 0 ? -edge() : edge(); yield* st.face(car, () => to - car.x); yield* drive(st, car, () => to, 420, -150); }
        else { const x = home.x; yield* st.tween(2.4, (k) => { if (!sun.grip) home.x = sun.x = mix(x, (x > 0 ? -0.55 : 0.55) * st.half(-170), k); }); }
      },
      taken(t) { if (t === car) { car.upright = true; car.stretch = 0; furrow.lift(); far = 0; } },
      drop(t) {
        if (t === sun) return true;
        const q = field.find((f) => f.t === t);
        if (q) { q.x = t.x; q.z = lim(t.z, -400, 250); q.age = 0.001; sound.blip("plop", 3); t.plop(3); return true; }
        return false;
      },
      tap(t) {
        if (t === car) { sound.blip("horn"); return st.hop(car, 70, 0.4); }
        if (t === sun) { shine = 1; const a = rays.r; jobs.add(st.tween(0.9, (k) => { rays.r = a + k * PI / 2; })); for (const q of field) if (q.here) q.t.plop(-4); sound.blip("chime", 4); return; }
        const q = field.find((f) => f.t === t); if (q) { q.age = 0.15; sound.blip("chime", field.indexOf(q)); t.plop(4); }
      },
    };
  },
};
