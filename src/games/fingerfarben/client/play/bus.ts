// client/play/bus.ts — Einer geht noch rein: Sonne und Wolke fahren mit, und dann tragen sie den Bus
import * as sound from "../sound";
import { once, drive, GROUND, hang, Jobs, lim, mix, sunPieces, twirl, vehicle, type Spot } from "./kit";
import type { Act, Script } from "./script";
import type { Theater } from "./theater";
import type { Thing } from "./thing";

const { sin, abs, min, hypot, PI } = Math, S = 0.5, WINDOWS = [285, 510, 735, 960];
type Guest = { t: Thing; home: Spot; first: Spot; aboard: boolean; busy: boolean; /** schaut gerade aus diesem Fenster */ at: number; out: number };
export const bus: Script = {
  scale: S,
  land: { ridge: 2, floor: 2, band: [1020, 1188] },
  pieces: {
    ...sunPieces(0, [200, 160]),
    wolke: { areas: [1], pivot: [1308, 168], kind: "sky", thick: 60 },
    bus: { pivot: [790, 1007], kind: "walk" },
    karosse: { areas: [3, 9, 10, 11, 12], pivot: [790, 880], on: "bus", thick: 120, step: 8 },
    f1: { areas: [4], pivot: [285, 465], on: "bus", thick: 126, step: 8 }, f2: { areas: [5], pivot: [510, 465], on: "bus", thick: 126, step: 8 }, f3: { areas: [6], pivot: [735, 465], on: "bus", thick: 126, step: 8 }, f4: { areas: [7], pivot: [960, 465], on: "bus", thick: 126, step: 8 },
    tuer: { areas: [8], ink: [0], pivot: [1102, 605], on: "bus", deep: 64, thick: 14 },
    r1: { areas: [13, 15], pivot: [420, 885], on: "bus", thick: 150, step: 7 }, r2: { areas: [14, 16], pivot: [930, 885], on: "bus", thick: 150, step: 7 },
  },
  setup(st: Theater) {
    const { car, roll, edge } = vehicle(st, "bus", ["r1", "r2"], 122, 690), body = st.get("karosse"), panes = [1, 2, 3, 4].map((n) => st.get(`f${n}`)), door = st.get("tuer"), sun = st.get("sonne"), rays = st.get("strahlen"), cloud = st.get("wolke"), jobs = new Jobs();
    car.s = S * min(1, st.half(0) / 560); car.upright = false; car.x = -st.half(0) * 0.35;
    const guest = (t: Thing, side: number, s: number, up: number): Guest => { const home = hang(st, t, side, s, up, -170); return { t, home, first: { ...home }, aboard: false, busy: false, at: -1, out: 0 }; };
    const sol = guest(sun, 0.05, 0.95, 175), puff = guest(cloud, 0.62, 1.15, 185), guests = [sol, puff];
    const halos = panes.map((p) => { const h = st.shine("sonne", 210, car); h.x = p.x; h.y = p.y; h.z = 70; return h; }), puffs = panes.map(() => { const q = st.copy("wolke"); q.grab = false; q.upright = false; return q; });
    for (const p of panes) p.grab = true;
    /** light: je Fenster. fat: wie voll er ist. open: Tür. air: So hoch wird er getragen. */
    const light = [0, 0, 0, 0]; let fat = 0, open = 0, wobble = 0, air = 0, airTo = 0, film = true, puffed = 0;
    const entry = () => { const p = st.point(car, [1170, 690]); return { x: p.x, y: p.y, z: 96 }; };
    const pane = (i: number, up = 0) => { const p = st.point(car, [WINDOWS[i], 470 - up]); return { x: p.x, y: p.y, z: 92 }; };
    /** Quetscht sich durch die Tür */
    function* board(g: Guest): Act {
      if (g.busy || g.aboard) return;
      const t = g.t; g.busy = true; t.mode = "rest"; t.upright = false;
      const shut = () => jobs.add(st.tween(0.25, (k) => { open = 1 - k; }));
      /** Jemand hat es wieder herausgeholt */
      const caught = () => { if (!t.grip) return false; g.busy = false; t.wx = t.wy = 1; shut(); return true; };
      jobs.add(st.tween(0.3, (k) => { open = k; })); sound.blip("whoosh");
      const s0 = t.s, { x, y, z } = t;
      yield* st.tween(0.75, (k, a) => { if (t.grip) return; const p = entry(); t.x = mix(x, p.x + 70, k); t.y = mix(y, p.y, k) + sin(a * PI) * 70; t.z = mix(z, p.z, k); t.s = mix(s0, 0.62, k); });
      if (caught()) return;
      // Passt nicht ganz. Doch!
      for (let i = 0; i < 2; i++) { yield* st.tween(0.16, (k, a) => { if (t.grip) return; const p = entry(); t.x = p.x + 70 - sin(a * PI) * 40; t.wx = 1 - sin(a * PI) * 0.25; }); if (caught()) return; car.plop(1.5); sound.blip("plop"); }
      yield* st.tween(0.3, (k) => { if (t.grip) return; const p = entry(); t.x = mix(p.x + 70, p.x, k); t.y = p.y; t.wx = mix(1, 0.35, k); t.wy = mix(1, 1.15, k); t.s = mix(0.62, 0.5, k); });
      if (caught()) return;
      t.hidden = true; t.wx = t.wy = 1; g.aboard = true; g.busy = false; g.at = -1; g.out = 0; car.plop(4); sound.blip("plop", 3);
      shut();
      if (g === sol) jobs.add((function* (): Act { for (const i of [3, 2, 1, 0]) { jobs.add(st.tween(0.25, (k) => { light[i] = k; })); panes[i].plop(3); sound.blip("chime", 3 - i); yield* st.wait(0.17); } })());
      else jobs.add((function* (): Act { yield* st.wait(0.15); yield* st.tween(0.5, (k) => { puffed = k; }); })());
    }
    function* leave(g: Guest, to: () => { x: number; y: number; z: number; s: number }, secs = 0.7): Act {
      if (!g.aboard) return;
      const t = g.t; g.busy = true; g.aboard = false;
      jobs.add(st.tween(0.2, (k) => { open = k; }));
      if (g === sol) jobs.add(st.tween(0.5, (k) => { for (const i of [0, 1, 2, 3]) light[i] = min(light[i], 1 - k); })); else jobs.add(st.tween(0.3, (k) => { puffed = min(puffed, 1 - k); }));
      const p = entry(); Object.assign(t, p); t.s = 0.45; t.hidden = false; t.upright = false; sound.blip("plop", 4); car.plop(-3);
      yield* st.tween(secs, (k, a) => { if (t.grip) return; const q = to(); t.x = mix(p.x, q.x, k); t.y = mix(p.y, q.y, k) + sin(a * PI) * 60; t.z = mix(p.z, q.z, k); t.s = mix(0.45, q.s, k); });
      g.busy = false; jobs.add(st.tween(0.25, (k) => { open = 1 - k; }));
    }
    const under = (g: Guest) => { const p = st.point(car, [g === sol ? 420 : 1060, 1085]); return { x: p.x, y: p.y, z: 20, s: g === sol ? 0.8 : 1.05 }; };
    /** Alle raus und den Bus tragen */
    function* carry(): Act {
      if (!guests.every((g) => g.aboard)) return;
      wobble = 1; yield* st.wait(0.4);
      jobs.add(leave(puff, () => under(puff), 0.6)); yield* st.wait(0.35); yield* leave(sol, () => under(sol), 0.6);
      wobble = 0; carried = true; airTo = 125; sound.blip("boing"); yield* st.wait(0.7); sound.blip("horn");
      const d = st.half(0) + 420;
      for (let v = 0; car.x < d && !car.grip && carried; v = min(520, v + 420 * st.dt)) { car.x += v * st.dt; yield; }
      if (!car.grip && carried) { car.x = -d; yield* drive(st, car, () => -st.half(0) * 0.12, 420); }
      carried = false; airTo = 0; yield* st.wait(0.3); sound.blip("thud");
      for (const g of guests) { g.home.x = g.first.x; g.home.y = g.first.y; }
    }
    let carried = false;

    return {
      lead: car,
      *film() {
        yield* drive(st, car, () => -st.half(0) * 0.14, 420); sound.blip("horn"); yield* st.wait(0.15);
        if (!sun.grip) yield* jobs.wait(board(sol));
        yield* st.wait(0.75);
        jobs.add(drive(st, car, () => st.half(0) * 0.02, 260)); yield* st.wait(0.7);
        if (!cloud.grip) yield* jobs.wait(board(puff));
        yield* st.wait(0.9);
        // So voll! Er schwankt und bleibt stehen.
        wobble = 1; yield* drive(st, car, () => st.half(0) * 0.14, 110); sound.blip("thud"); yield* st.wait(0.25);
        yield* jobs.wait(carry()); film = false;
      },
      update(dt) {
        jobs.run(); roll(dt);
        fat += ((guests.filter((g) => g.aboard).length * 0.5) - fat) * min(1, dt * 5);
        body.wx = 1 + fat * 0.02; body.wy = 1 + fat * 0.05 + sin(st.t * 7) * 0.012 * fat * (wobble + 0.3);
        car.r += (wobble * sin(st.t * 8) * 0.035 + (air > 20 ? sin(st.t * 3.2) * 0.035 : 0) - car.r) * min(1, dt * 10);
        air += (airTo - air) * min(1, dt * 5); if (!car.grip && car.mode === "rest") { car.lift = air + (air > 20 ? abs(sin(st.t * 6)) * 12 : 0); car.z += (0 - car.z) * min(1, dt * 5); }
        door.ry = -open * 1.25;
        panes.forEach((p, i) => { const f = light[i] * (0.85 + sin(st.t * 5 + i) * 0.15); st.glow(p, f * 0.55); st.beam(halos[i], f * 0.6); });
        puffs.forEach((q, i) => { q.hidden = puffed < 0.04 || (puff.at === i && puff.out > 0.3); const p = pane(i, 30 + sin(st.t * 2.2 + i * 1.4) * 10); Object.assign(q, { x: p.x, y: p.y, z: p.z, s: puffed * 0.52 * (1 + sin(st.t * 3 + i) * 0.05), r: sin(st.t * 1.7 + i) * 0.08 }); });
        for (const g of guests) {
          const t = g.t, h = g.home;
          if (t.grip) { h.x = t.x; h.y = t.y; t.s += (h.s - t.s) * min(1, dt * 9); t.z += (60 - t.z) * min(1, dt * 6); continue; }
          if (g.busy) continue;
          if (g.aboard) {
            // Wer drin ist, schaut aus dem angetippten Fenster
            g.out += ((g.at >= 0 ? 1 : 0) - g.out) * min(1, dt * 10); t.hidden = g.out < 0.05;
            if (!t.hidden) { const p = pane(g.at < 0 ? 0 : g.at, 30 * g.out); Object.assign(t, { x: p.x, y: p.y, z: p.z + 6, s: g.out * (g === sol ? 0.5 : 0.62), r: sin(st.t * 3) * 0.1 }); }
            continue;
          }
          if (carried) { const u = under(g); t.x = u.x; t.y = u.y + sin(st.t * 6 + (g === sol ? 0 : 2)) * 8; t.z = u.z; t.s = u.s; if (g === sol) rays.r -= dt * 2; continue; }
          const k = min(1, dt * 4); t.x += (h.x - t.x) * k; t.y += (h.y + sin(st.t * 1.3 + h.s * 9) * 7 - t.y) * k; t.z += (h.z - t.z) * k; t.s += (h.s - t.s) * k; if (h.y < GROUND + 380) h.y += (GROUND + 390 - h.y) * min(1, dt * 3);
        }
      },
      watch: () => null,
      *idle() { if (guests.every((g) => g.aboard)) yield* jobs.wait(carry()); else { const g = guests.find((u) => !u.aboard && !u.busy); if (g) yield* jobs.wait(board(g)); yield* drive(st, car, once((car.x > 0 ? -1 : 1) * edge() * 0.4), 300); } },
      taken(t) { film = false; if (t === car) { carried = false; wobble = 0; airTo = 0; air = 0; car.lift = 0; } for (const g of guests) if (g.t === t) { if (g.aboard) { g.aboard = false; g.at = -1; if (g === sol) jobs.add(st.tween(0.4, (k) => { for (const i of [0, 1, 2, 3]) light[i] = min(light[i], 1 - k); })); else jobs.add(st.tween(0.3, (k) => { puffed = min(puffed, 1 - k); })); } carried = false; airTo = 0; t.wx = t.wy = 1; } },
      drop(t) {
        const g = guests.find((u) => u.t === t);
        if (!g) return false;
        const p = entry();
        if (hypot(t.x - p.x, t.y - p.y) < 190) { jobs.add((function* (): Act { yield* board(g); if (guests.every((u) => u.aboard)) { yield* st.wait(1.6); if (guests.every((u) => u.aboard && u.at < 0) && !car.grip) yield* carry(); } })()); return true; }
        return true;
      },
      landed: () => sound.blip("thud"),
      tap(t) {
        if (t === car) {
          const i = panes.indexOf(st.touched!), g = guests.filter((u) => u.aboard);
          if (i >= 0) { panes[i].plop(3); const q = g.find((u) => u.at < 0) ?? g[0]; if (q) { q.at = q.at === i ? -1 : i; q.out = 0; sound.blip("plop", i + 1); } else { light[i] = 1; jobs.add(st.tween(0.8, (k) => { light[i] = 1 - k; })); sound.blip("chime", i); } return; }
          sound.blip("horn"); car.plop(3);
          if (g.length) { g.forEach((u, k) => jobs.add(st.after(k * 0.25, leave(u, () => u.first)))); for (const u of g) Object.assign(u.home, u.first); return; }
          return drive(st, car, once(lim(car.x > 0 ? -edge() * 0.5 : edge() * 0.5, -edge(), edge())), 380);
        }
        const g = guests.find((u) => u.t === t); if (g?.aboard) { g.at = -1; return; }
        t.plop(4); if (t === sun) twirl(st, jobs, rays);
      },
    };
  },
};
