// client/play/krankenwagen.ts — Ein Pflaster für alle: Das Kreuz löst sich vom Krankenwagen und klebt, wo es gebraucht wird
import * as sound from "../sound";
import { bob, drive, GROUND, hang, heldNear, Jobs, lim, mix, sunPieces, toss, vehicle, type Spot } from "./kit";
import type { Act, Script } from "./script";
import type { P2 } from "./cut";
import type { Theater } from "./theater";
import type { Thing } from "./thing";

const { sin, abs, min, max, PI } = Math, S = 0.54, MOST = 9, SIZE = 0.42;
export const krankenwagen: Script = {
  scale: S,
  land: { ridge: 2, floor: 2, band: [1020, 1186] },
  pieces: {
    ...sunPieces(0, [220, 170]),
    wolke: { areas: [1], pivot: [1356, 222], kind: "sky", thick: 60 },
    wagen: { pivot: [790, 1007], kind: "walk" },
    licht: { areas: [3], pivot: [865, 350], on: "wagen", thick: 60 },
    korpus: { areas: [4, 5, 6, 7, 9, 10, 11], ink: [0], pivot: [790, 880], on: "wagen", thick: 100 },
    kreuz: { areas: [8], pivot: [575, 550], on: "wagen", thick: 26, deep: 62 },
    rad1: { areas: [12, 14], pivot: [400, 885], on: "wagen", thick: 130 }, rad2: { areas: [13, 15], pivot: [1180, 885], on: "wagen", thick: 130 },
  },
  setup(st: Theater) {
    const { car, roll, edge } = vehicle(st, "wagen", ["rad1", "rad2"], 122, 640, 0, -20), sun = st.get("sonne"), rays = st.get("strahlen"), cloud = st.get("wolke"), lamp = st.get("licht"), first = st.get("kreuz"), jobs = new Jobs();
    const suns = hang(st, sun, -0.12, 0.85, 200), clouds = hang(st, cloud, 0.62, 1, 230), homes = [[sun, suns, 0], [cloud, clouds, 2]] as [Thing, Spot, number][];
    sun.reach = 150; cloud.reach = 130;
    /** dent: So sehr ist die Wolke eingedellt. alarm: Blaulicht. */
    let dent = 0, sore = false, alarm = 0, mine = first;
    /** Alle geklebten Kreuze, das älteste zuerst */
    const stuck: Thing[] = [], set = (t: Thing) => { t.grab = t.peel = true; t.rest = 125; t.reach = 90; t.bounce = 0.3; };
    set(first);
    /** Am Wagen wächst gleich das nächste nach */
    function fresh(): void {
      const old = stuck.length >= MOST ? stuck.shift() : undefined, t = old ?? st.copy("kreuz");
      set(t); t.join(car); Object.assign(t, first.spot, { s: 0.01, r: 0, hidden: false, upright: true }); mine = t;
      jobs.add((function* (): Act { yield* st.wait(0.25); sound.blip("plop", 3); yield* st.tween(0.4, (k, a) => { if (t.parent === car) t.s = max(0.01, k * (1 + 0.25 * sin(a * PI))); }); if (t === mine && t.parent) t.s = 1; })());
    }
    const face = (u: Thing) => u === car ? 64 : u === cloud ? 46 : 36;
    function glad(u: Thing): void {
      sound.blip("chime", stuck.length);
      if (u === cloud && sore) { sore = false; sound.blip("boing"); cloud.plop(-5); }
      if (u === car) { car.plop(2); jobs.add((function* (): Act { yield* st.tween(0.4, (_, a) => { if (!car.grip) car.lift = sin(a * PI) * 60; }); car.lift = 0; car.plop(2); })()); return; }
      u.plop(4);
      jobs.add((function* (): Act { yield* st.wait(0.15); yield* st.tween(0.45, (_, a) => { if (!u.grip) u.lift = sin(a * PI) * 46; }); u.lift = 0; u.plop(2.4); })());
      if (u === sun) { const a = rays.r; jobs.add(st.tween(1, (k) => { rays.r = a + k * PI / 2; })); }
    }
    function glue(t: Thing, u: Thing): void { st.stick(t, u); t.s = SIZE / u.s; t.z = face(u); t.upright = false; stuck.push(t); t.plop(3); sound.blip("plop"); glad(u); }
    /** Das Kreuz fliegt vom Wagen zu einer Stelle. at: Blattkoordinaten am Ziel. */
    function* plaster(u: Thing, at: P2, h: number): Act {
      const t = mine;
      // Es löst sich an einer Ecke, dann ist es ab
      yield* st.tween(0.3, (k) => { if (t.parent) { t.r = 0.16 * k; t.stretch = -0.1 * k; } });
      if (!t.parent || t.grip) return;
      st.loosen(t); t.upright = false; t.stretch = 0; sound.blip("whoosh"); fresh();
      yield* toss(st, t, () => { const p = st.point(u, at); return { x: p.x, y: p.y, z: p.z + face(u) * u.s, s: SIZE }; }, 0.7, h, 1.2);
      if (!t.grip) glue(t, u);
    }
    const under = (t: Thing, d: number) => lim(t.x + d, -edge(), edge());
    function* visit(to: () => number, speed = 620): Act { if (abs(to() - car.x) > 30) yield* st.face(car, () => to() - car.x); yield* drive(st, car, to, speed, -20); }

    return {
      lead: car,
      *film() {
        // Rums: Die Wolke hat nicht aufgepasst
        const back = clouds.x;
        sound.blip("whoosh");
        yield* st.tween(0.7, (k, a) => { if (!cloud.grip) clouds.x = cloud.x = mix(back, sun.x + 205, a * a); });
        sound.blip("thud"); sore = true; cloud.plop(5); sun.plop(3); st.shake(0.5); sun.sway(3); cloud.sway(-3);
        yield* st.tween(1.1, (k) => { if (cloud.grip) return; clouds.x = cloud.x = mix(sun.x + 205, st.half(0) * 0.42, k); clouds.y = mix(clouds.y, GROUND + 560, k * 0.1); });
        alarm = 4; sound.blip("horn");
        yield* visit(() => under(cloud, -330), 900);
        yield* st.wait(0.25);
        yield* visit(() => under(cloud, 90), 560);
        yield* st.face(car, () => -1); yield* st.wait(0.35); yield* st.face(car, () => 1);
        yield* visit(() => under(cloud, -250), 500); yield* st.face(car, () => 1);
        yield* plaster(cloud, [1340, 215], 90);
        jobs.add((function* (): Act { const y = clouds.y, top = st.ceiling(-170) - 230; yield* st.tween(1.2, (k) => { if (!cloud.grip) clouds.y = mix(y, top, k); }); })());
        yield* st.wait(0.9);
        // Die Sonne hat gar nichts, will aber auch eins
        for (let i = 0; i < 2; i++) { sun.plop(-3); sun.sway(i ? 3 : -3); sound.blip("sniff"); yield* st.wait(0.4); }
        yield* visit(() => under(sun, 40), 520); yield* st.face(car, () => 1);
        yield* plaster(sun, [222, 172], 60);
        yield* st.wait(0.9);
        car.sway(0.6); yield* st.wait(0.7);
        yield* plaster(car, [1180, 590], 230);
        yield* st.wait(0.4);
      },
      update(dt) {
        jobs.run(); roll(dt); alarm = max(0, alarm - dt);
        st.glow(lamp, alarm ? 0.5 + 0.5 * Math.sign(sin(st.t * 11)) : 0);
        for (const [t, h, n] of homes) { heldNear(st, t, h); if (t.grip) { h.x = t.x; h.y = t.y; } else bob(st, t, h, n); }
        // Am Wagen kleben sie immer auf der Seite, die man sieht
        for (const t of [mine, ...stuck]) if (t.parent === car) t.z = Math.cos(car.ry) < 0 ? -64 : 64;
        dent += ((sore ? 1 : 0) - dent) * min(1, dt * (sore ? 9 : 14));
        cloud.wy = 1 - 0.34 * dent; cloud.wx = 1 + 0.1 * dent; if (sore && !cloud.grip) cloud.r = -0.16 * dent;
      },
      watch: () => null,
      *idle() {
        // Jemand stupst sich wieder an und lässt sich verarzten
        const [u] = homes[Math.random() * 2 | 0];
        u.plop(-3); sound.blip("sniff"); yield* st.wait(0.4); alarm = 2;
        yield* visit(() => under(u, -230), 620); yield* st.face(car, () => 1);
        if (stuck.some((t) => t.parent === u)) yield* st.hop(car, 60, 0.35);
        else yield* plaster(u, u === sun ? [222, 172] : [1340, 215], 80);
      },
      taken(t) { if (t === mine) fresh(); const i = stuck.indexOf(t); if (i >= 0) stuck.splice(i, 1); },
      drop(t) {
        if (t === sun || t === cloud) return true;
        if (t === car) return false;
        const u = st.under(t)?.root;
        if (!u || (u !== car && u !== sun && u !== cloud)) { stuck.push(t); t.upright = true; return false; }
        st.slide(t, u.z + face(u) * u.s);
        glue(t, u);
        return true;
      },
      tap(t) {
        if (t === car) { alarm = 1.8; sound.blip("horn"); return st.hop(car, 70, 0.4); }
        t.plop(4); if (t === sun) { const a = rays.r; jobs.add(st.tween(0.9, (k) => { rays.r = a + k * PI / 2; })); }
      },
    };
  },
};
