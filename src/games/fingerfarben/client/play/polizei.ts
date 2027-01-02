// client/play/polizei.ts — Wer blinkt denn da? Das Polizeiauto jagt einen Lichtfleck, und es ist sein eigenes Blaulicht
import * as sound from "../sound";
import { bob, drive, GROUND, hang, heldNear, Jobs, lim, sunPieces, vehicle } from "./kit";
import type { Act, Script } from "./script";
import type { Theater } from "./theater";

const { sin, abs, min, max, floor } = Math;
export const polizei: Script = {
  scale: 0.54,
  land: { ridge: 2, floor: 2, band: [1020, 1186] },
  pieces: {
    ...sunPieces(0, [230, 200]),
    wolke: { areas: [1], pivot: [1297, 205], kind: "sky", thick: 60 },
    wagen: { pivot: [805, 1006], kind: "walk" },
    licht1: { areas: [3], pivot: [700, 440], on: "wagen", thick: 66 }, licht2: { areas: [4], pivot: [785, 440], on: "wagen", thick: 66 },
    korpus: { areas: [5, 6, 7, 8, 9, 10, 11], ink: [0, 1], pivot: [805, 880], on: "wagen", thick: 104 },
    rad1: { areas: [12, 14], pivot: [440, 880], on: "wagen", thick: 140 }, rad2: { areas: [13, 15], pivot: [1170, 880], on: "wagen", thick: 140 },
  },
  setup(st: Theater) {
    const { car, roll, edge } = vehicle(st, "wagen", ["rad1", "rad2"], 126, 640, 0, -30), sun = st.get("sonne"), rays = st.get("strahlen"), cloud = st.get("wolke"), jobs = new Jobs(), lamps = [st.get("licht1"), st.get("licht2")];
    const suns = hang(st, sun, -0.2, 0.85, 200), clouds = hang(st, cloud, 0.45, 1, 250);
    // Zwei Lampen, zwei Farben, ein Fleck
    const spots = [st.shine("licht1", 250), st.shine("licht2", 250)], spot = spots[0], lit = lamps.map((_, i) => { const h = st.shine(`licht${i + 1}`, 210, car); h.x = lamps[i].x; h.y = lamps[i].y; h.z = 60; return h; });
    spot.grab = true;
    /** on: Blaulicht an. goal: wohin der Fleck gerade huscht. wink: wer gerade dem anderen zublinkt. */
    let on = true, goal = { x: cloud.x, y: cloud.y }, power = 1, wink = 0, answer = 0, late = 0, near = 0;
    const low = () => GROUND + 46;
    function dart(x: number, y: number): void { goal = { x: lim(x, -st.half(0) + 110, st.half(0) - 110), y }; sound.blip("whoosh"); }
    const onCloud = () => dart(cloud.x, cloud.y), onSun = () => dart(sun.x, sun.y);
    Object.assign(spot, goal);
    function* chase(to: () => number, speed: number): Act {
      const x = () => lim(to(), -edge(), edge());
      if (abs(x() - car.x) > 60) yield* st.face(car, () => x() - car.x);
      yield* drive(st, car, x, speed, -30);
    }
    function* flash(who: "ich" | "du", n: number): Act { for (let i = 0; i < n; i++) { if (who === "ich") { wink = 1; car.plop(0.9); } else answer = 1; sound.blip("plop", who === "ich" ? i : 3 + i); yield* st.wait(0.24); } }
    function* hello(): Act {
      yield* flash("ich", 2); yield* st.wait(0.25);
      if (on) yield* flash("du", 2);
    }
    const toggle = () => { on = !on; late = 0; sound.blip("plop", on ? 4 : 0); car.plop(1.4); if (on) { power = 1.2; answer = 0.6; } };

    return {
      lead: car,
      *film() {
        // Auf Streife. Etwas huscht über die Wolke.
        yield* drive(st, car, () => -edge() * 0.5, 380, -30);
        dart(cloud.x - 60, cloud.y + 10); yield* st.wait(0.35); dart(cloud.x + 60, cloud.y - 10); yield* st.wait(0.45);
        car.plop(-3); sound.blip("horn");
        yield* st.wait(0.25);
        jobs.add((function* (): Act { yield* st.wait(0.55); dart(st.half(0) - 190, low()); yield* st.wait(0.7); onSun(); })());
        yield* chase(() => cloud.x, 900);
        yield* chase(() => edge(), 900);
        yield* chase(() => sun.x + 60, 1050);
        yield* st.hop(car, 120, 0.42);
        onCloud(); yield* st.wait(0.3);
        yield* chase(() => cloud.x - 120, 1100);
        dart(cloud.x - 330, low());
        yield* st.wait(0.35);
        // Ratlos. Licht aus, und der Fleck ist weg.
        yield* chase(() => 120, 420);
        yield* st.face(car, () => -1);
        yield* st.wait(0.5); car.sway(0.5);
        on = false; sound.blip("plop"); yield* st.wait(1);
        car.sway(-0.5); yield* st.wait(0.4);
        on = true; goal = { x: car.x - 430, y: low() }; Object.assign(spot, goal); answer = 1; sound.blip("plop", 4); yield* st.wait(0.75);
        on = false; sound.blip("plop"); yield* st.wait(0.5);
        on = true; answer = 1; sound.blip("plop", 4); yield* st.wait(0.7);
        // Ach so, das bin ja ich!
        yield* hello(); yield* hello();
        yield* st.hop(car, 90, 0.4);
      },
      update(dt) {
        jobs.run(); roll(dt);
        heldNear(st, sun, suns); heldNear(st, cloud, clouds);
        for (const [t, h, n] of [[sun, suns, 0], [cloud, clouds, 2]] as const) if (t.grip) { h.x = t.x; h.y = t.y; } else bob(st, t, h, n);
        power += ((on ? 1 : 0) - power) * min(1, dt * 16); wink = max(0, wink - dt * 5.5); answer = max(0, answer - dt * 5.5);
        const turn = floor(st.t * 3.4) % 2;
        if (spot.grip) goal = { x: spot.x, y: max(low(), spot.y) };
        else {
          const k = min(1, dt * 7), wild = 14 + 10 * sin(st.t * 0.9);
          spot.x += (goal.x + sin(st.t * 3.1) * wild - spot.x) * k; spot.y += (goal.y + sin(st.t * 4.3) * wild * 0.4 - spot.y) * k;
        }
        // Auf dem Boden liegt er flach, an Wolke und Sonne ist er rund
        const flat = lim((spot.y - low()) / 130); spot.wy = 0.42 + 0.58 * flat; spot.z = 90 - 190 * flat;
        spot.hidden = !on && power < 0.05;
        Object.assign(spots[1], { x: spot.x, y: spot.y, z: spot.z + 1, wy: spot.wy, hidden: spot.hidden });
        for (const i of [0, 1]) {
          const v = power * (turn === i ? 1 : 0.16);
          st.glow(lamps[i], min(1, v * 0.55 + wink * 0.5)); st.beam(lit[i], min(1, v * 0.6 + wink * 0.5)); lit[i].s = 1 + wink * 0.8;
          spots[i].s = 0.54 * (1 + answer * 0.35); st.beam(spots[i], power * min(1, (turn === i ? 0.8 : 0.12) + answer * 0.3));
        }
        late += dt; if (abs(spot.x - car.x) < 260) near += dt; else near = 0;
      },
      watch() {
        if (!on || jobs.busy) return null;
        const x = lim(spot.x, -edge(), edge());
        if (abs(x - car.x) > 150) return chase(() => spot.x, 820);
        if (late > 3.5 && !spot.grip && near > 0.3) { late = -6; return hello(); }
        return null;
      },
      *idle() {
        if (!on) { toggle(); yield* st.wait(0.6); }
        if (Math.random() < 0.34) onCloud(); else if (Math.random() < 0.5) onSun(); else dart(-car.x + (car.x > 0 ? -200 : 200), low());
        yield* st.wait(0.3);
      },
      drop(t) {
        if (t === spot) { goal = { x: spot.x, y: spot.y < GROUND + 190 ? low() : spot.y }; late = 2.6; return true; }
        return t === sun || t === cloud;
      },
      tap(t) {
        if (t === car) { toggle(); return; }
        if (t === spot) { answer = 1; sound.blip("plop", 5); const x = spot.x; dart(x + (x > 0 ? -1 : 1) * 420, t.y < GROUND + 190 ? low() : spot.y); return; }
        t.plop(4); if (t === sun) { const a = rays.r; jobs.add(st.tween(0.9, (k) => { rays.r = a + k * Math.PI / 2; })); }
      },
    };
  },
};
