// client/play/muellauto.ts — Sonne verschluckt: Das Müllauto frisst die Wolke und die Sonne, dann ist es dunkel und sein Herz leuchtet
import * as sound from "../sound";
import { once, bob, drive, GROUND, hang, heldNear, Jobs, lim, mix, sunPieces, toss, vehicle, type Spot } from "./kit";
import type { Act, Script } from "./script";
import type { Theater } from "./theater";
import type { Thing } from "./thing";

const { sin, hypot, PI, min, max } = Math, S = 0.52;
export const muellauto: Script = {
  scale: S,
  land: { ridge: 2, floor: 2, band: [1020, 1186] },
  pieces: {
    ...sunPieces(0, [1410, 190]),
    wolke: { areas: [1], pivot: [1142, 175], kind: "sky", thick: 60 },
    wagen: { pivot: [760, 1007], kind: "walk" },
    rachen: { areas: [5], pivot: [330, 300], on: "wagen", thick: 20, deep: -78 },
    unten: { areas: [3], pivot: [760, 845], on: "wagen", thick: 84 },
    kasten: { areas: [4, 6], pivot: [655, 810], on: "wagen", thick: 96 },
    klappe: { areas: [5, 7], pivot: [322, 312], on: "wagen", thick: 90 },
    herz: { areas: [8], pivot: [655, 600], on: "kasten", thick: 118 },
    haus: { areas: [9, 10, 11, 12], ink: [0], pivot: [1200, 860], on: "wagen", thick: 92 },
    rad1: { areas: [13, 16], pivot: [420, 895], on: "wagen", thick: 130 }, rad2: { areas: [14, 17], pivot: [680, 895], on: "wagen", thick: 130 }, rad3: { areas: [15, 18], pivot: [1215, 895], on: "wagen", thick: 130 },
  },
  setup(st: Theater) {
    const { car, roll, edge } = vehicle(st, "wagen", ["rad1", "rad2", "rad3"], 112, 650), lid = st.get("klappe"), box = st.get("kasten"), heart = st.get("herz"), cab = st.get("haus"), sun = st.get("sonne"), rays = st.get("strahlen"), cloud = st.get("wolke"), jobs = new Jobs();
    const halo = st.shine("herz", 430, box), far = st.shine("herz", 1000, box), homes = new Map<Thing, Spot>([[sun, hang(st, sun, 0.1, 0.78, 185)], [cloud, hang(st, cloud, 0.66, 0.95, 250)]]);
    /** Dahin kommen sie zurück, wenn sie wieder draußen sind */
    const sky = new Map([...homes].map(([t, h]) => [t, { ...h }]));
    for (const t of [lid, box, cab]) t.upright = false;
    st.shade(st.get("rachen"), 0.38);
    halo.x = 0; halo.y = 210; halo.z = 62; far.x = 0; far.y = 210; far.z = 130; far.grab = false;
    sun.reach = 150; cloud.reach = 130;
    /** Was im Bauch ist, in dieser Reihenfolge, und was gerade fliegt */
    const inside: Thing[] = [], moving = new Set<Thing>();
    let want = 0, open = 0, rumble = 0, light = 0, beat = 0, hiccup = false;
    const mouth = (): Spot => { const p = st.point(car, [225, 590]); return { x: p.x, y: p.y, z: p.z - 52 * S, s: 0.3 }; }, belly = (): Spot => { const p = st.point(car, [560, 590]); return { x: p.x, y: p.y, z: p.z - 52 * S, s: 0.3 }; };

    /** Mit einem Schlürfen hinein */
    function* eat(t: Thing): Act {
      if (moving.has(t) || inside.includes(t)) return;
      moving.add(t);
      t.mode = "rest"; t.upright = false;
      // Erst wird sie nur lang gezogen
      yield* st.tween(0.35, (k) => { if (t.grip) return; t.stretch = -0.12 * k; t.r = (t.x > mouth().x ? 0.2 : -0.2) * k; });
      sound.blip("inhale");
      yield* toss(st, t, mouth, 0.55, t.x > car.x - 150 ? 130 : 20, 1.4);
      if (!t.grip) {
        yield* toss(st, t, belly, 0.16, 0);
        t.stretch = 0; t.hidden = true; inside.push(t); t.r = 0;
        sound.blip("plop"); box.plop(3.4); car.plop(1.8); Object.assign(homes.get(t)!, sky.get(t));
      }
      t.stretch = 0; moving.delete(t);
    }
    /** Hicks, und etwas kommt wieder heraus */
    function* burp(): Act {
      const t = inside[0];
      if (!t) return;
      hiccup = true;
      yield* st.tween(0.22, (k) => { box.stretch = 0.1 * k; cab.r = 0.05 * k; });
      box.stretch = 0; cab.r = 0; car.plop(-3.4); box.plop(-3); sound.blip("boing");
      jobs.add((function* (): Act { yield* st.tween(0.26, (_, a) => { car.lift = sin(a * PI) * 42; }); car.lift = 0; })());
      inside.shift(); moving.add(t);
      Object.assign(t, belly()); t.hidden = false; open = 1;
      yield* toss(st, t, mouth, 0.1, 0);
      const h = homes.get(t)!;
      yield* toss(st, t, () => h, 0.75, 290, -3);
      moving.delete(t); hiccup = false; t.upright = true; t.r = 0;
      if (!t.grip) { t.plop(-3); if (t === sun) { sound.blip("chime", 4); const a = rays.r; jobs.add(st.tween(0.9, (k) => { rays.r = a + k * PI / 2; })); } else sound.blip("plop", 2); }
    }
    function* empty(): Act {
      while (inside.length) { yield* burp(); yield* st.wait(0.12); }
      yield* st.hop(car, 60, 0.35);
    }
    const settle = function* (): Act { while (moving.size) yield; };
    /** Kleiner Hicks, bei dem noch nichts passiert */
    function* hick(): Act { box.plop(-2); cab.sway(0); car.plop(-1.6); open = 0.45; sound.blip("sniff"); yield* st.tween(0.22, (_, a) => { car.lift = sin(a * PI) * 18; }); car.lift = 0; yield* st.wait(0.45); }

    return {
      lead: car,
      *film() {
        // Der Bauch knurrt
        yield* drive(st, car, () => -edge() * 0.3, 420);
        rumble = 1; sound.blip("purr");
        yield* st.wait(0.75);
        want = 1; yield* st.wait(0.45); want = 0; yield* st.wait(0.22); want = 0.6; yield* st.wait(0.25); want = 0;
        yield* drive(st, car, () => edge() * 0.75, 420);
        // Die Wolke kommt zu nah
        const h = homes.get(cloud)!;
        sound.blip("whoosh");
        jobs.add((function* (): Act { const x = cloud.x, y = cloud.y; yield* st.tween(1, (k) => { if (!cloud.grip && !moving.has(cloud)) { cloud.x = mix(x, mouth().x + 20, k); cloud.y = mix(y, min(h.y, GROUND + 520), k); } }); })());
        yield* st.wait(1.05);
        if (!cloud.grip) { jobs.add(eat(cloud)); yield; yield* settle(); }
        yield* st.wait(0.45);
        want = 0.5; yield* st.wait(0.3);
        if (!sun.grip) { want = 0; jobs.add(eat(sun)); yield; yield* settle(); }
        // Dunkel. Nur das Herz leuchtet.
        yield* st.wait(1.2);
        yield* drive(st, car, () => edge() * 0.1, 260);
        yield* st.wait(0.5);
        yield* hick(); yield* hick();
        yield* empty();
      },
      update(dt) {
        jobs.run(); roll(dt);
        for (const [t, h] of homes) {
          if (moving.has(t) || inside.includes(t)) continue;
          heldNear(st, t, h, 110);
          if (t.grip) { h.x = t.x; h.y = t.y; t.upright = true; continue; }
          t.z += (h.z - t.z) * min(1, dt * 4);
          if (t.y < GROUND + 330) t.y = h.y += (GROUND + 340 - h.y) * min(1, dt * 3); else bob(st, t, h, t === sun ? 0 : 2);
        }
        // Maul auf, wenn etwas kommt
        const m = mouth(), close = [...homes.keys()].some((t) => t.grip && hypot(t.x - m.x, t.y - m.y) < 330), wide = max(want, close ? 1 : 0, moving.size ? 1.15 : 0);
        open += (wide - open) * min(1, dt * (wide > open ? 13 : 9));
        lid.r = -open * 1.25 + (rumble > 0 ? sin(st.t * 40) * 0.02 : 0);
        rumble = max(0, rumble - dt);
        if (rumble) { box.stretch = sin(st.t * 34) * 0.018; if (rumble <= dt) box.stretch = 0; }
        // Die Sonne scheint drinnen: draußen Nacht, und das Herz schlägt
        const on = inside.includes(sun);
        light += ((on ? 1 : 0) - light) * min(1, dt * (on ? 2.6 : 9));
        st.day = on ? -0.62 : 1;
        const was = beat; beat += dt * 1.15;
        const k = beat % 1, pump = k < 0.14 ? sin(k / 0.14 * PI) : k > 0.24 && k < 0.42 ? sin((k - 0.24) / 0.18 * PI) * 0.6 : 0;
        if (on && light > 0.5 && Math.floor(beat) > Math.floor(was)) sound.blip("beat");
        heart.wx = heart.wy = 1 + light * pump * 0.16;
        st.glow(heart, light * (0.42 + pump * 0.3)); st.beam(halo, light * (0.5 + pump * 0.3)); halo.s = 0.9 + pump * 0.22 * light; st.beam(far, light * (0.2 + pump * 0.08));
      },
      watch: () => null,
      *idle() {
        if (inside.length) { yield* hick(); yield* empty(); return; }
        if (Math.random() < 0.5) { rumble = 0.9; sound.blip("purr"); yield* st.wait(0.9); want = 1; yield* st.wait(0.4); want = 0; yield* st.wait(0.3); } else yield* drive(st, car, once((car.x > 0 ? -0.6 : 0.6) * edge()), 360);
      },
      drop(t) {
        if (!homes.has(t)) return false;
        const m = mouth(), q = st.point(car, [640, 560]);
        if (hypot(t.x - m.x, t.y - m.y) < 230 || (Math.abs(t.x - q.x) < 200 && Math.abs(t.y - q.y) < 190)) { jobs.add(eat(t)); return true; }
        const h = homes.get(t)!; h.x = t.x; h.y = lim(t.y, GROUND + 180, 900);
        return true;
      },
      tap(t) {
        if (t === car) { if (hiccup || moving.size) return; if (inside.length) return empty(); rumble = 0.7; sound.blip("purr"); want = 1; return (function* (): Act { yield* st.wait(0.35); want = 0; yield* st.hop(car, 50, 0.35); })(); }
        t.plop(4); if (t === sun) { const a = rays.r; jobs.add(st.tween(0.9, (k) => { rays.r = a + k * PI / 2; })); sound.blip("chime", 2); }
      },
    };
  },
};
