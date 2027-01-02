// client/play/rennen.ts — Gewonnen wird zusammen: Einer bleibt liegen, die anderen kehren um und schieben ihn ins Ziel
import * as sound from "../sound";
import { drive, GROUND, hang, Jobs, lim, Sky, stand, sunPieces, twirl, wheels, windUp } from "./kit";
import type { Act, Piece, Script } from "./script";
import type { Theater } from "./theater";
import type { Thing } from "./thing";

const { sin, abs, max, min } = Math;
/** Ein Rennwagen aus zehn Flächen ab i, steht bei x auf y */
const racer = (n: number, i: number, x: number, y: number, s: number): Record<string, Piece> => ({
  [`auto${n}`]: { pivot: [x, y], kind: "walk" },
  [`blech${n}`]: { areas: [i, i + 1, i + 2, i + 3, i + 4, i + 5], pivot: [x, y - 66 * s], on: `auto${n}`, thick: 90 },
  [`hinten${n}`]: { areas: [i + 6, i + 8], pivot: [x - 190 * s, y - 66 * s], on: `auto${n}`, thick: 120, step: 7 }, [`vorn${n}`]: { areas: [i + 7, i + 9], pivot: [x + 185 * s, y - 66 * s], on: `auto${n}`, thick: 120, step: 7 },
});
export const rennen: Script = {
  scale: 0.5,
  land: { ridge: 2, sink: 560, floor: 3, band: [450, 1180] },
  pieces: {
    ...sunPieces(0, [1440, 120]),
    wolke: { areas: [1], pivot: [242, 134], kind: "sky", thick: 60 },
    fahne1: { pivot: [620, 330], kind: "walk" }, stange1: { areas: [4], pivot: [620, 330], on: "fahne1", thick: 24 }, tuch1: { areas: [5], pivot: [630, 127], on: "fahne1", thick: 14 },
    fahne2: { pivot: [1070, 330], kind: "walk" }, stange2: { areas: [6], pivot: [1070, 330], on: "fahne2", thick: 24 }, tuch2: { areas: [7], pivot: [1080, 127], on: "fahne2", thick: 14 },
    ...racer(1, 8, 430, 670, 1), ...racer(2, 18, 1110, 880, 1.05), ...racer(3, 28, 480, 1130, 1.1),
  },
  setup(st: Theater) {
    const edge = () => st.half(0), jobs = new Jobs(), sun = st.get("sonne"), rays = st.get("strahlen"), cloud = st.get("wolke"), sky = new Sky(st), half = 345;
    sky.add(sun, hang(st, sun, 0.62, 0.95, 180, -300)); sky.add(cloud, hang(st, cloud, 0.02, 1.25, 190, -300));
    const LANES = [-330, -90, 150], S = [0.66, 0.62, 0.57].map((s) => s * min(1, edge() / 620));
    const cars = [1, 2, 3].map((n, i) => {
      const t = st.get(`auto${n}`), list = [st.get(`hinten${n}`), st.get(`vorn${n}`)];
      t.s = S[i]; t.faces = 1; t.grab = true; t.reach = half; t.rolls = 1.2; t.bounce = 0.15; stand(t, -edge() * 0.5 - i * 30, LANES[i]);
      return { t, body: st.get(`blech${n}`), roll: wheels(t, list, 66 * (1 + i * 0.05)), home: -edge() * [0.36, 0.44, 0.52][i], last: t.x, from: 0, rough: 0, busy: false };
    });
    type Car = typeof cars[number];
    const flags = [1, 2].map((n) => ({ t: st.get(`fahne${n}`), cloth: st.get(`tuch${n}`) })), goal = () => edge() * 0.5;
    flags.forEach((f, i) => { f.t.s = 1.35; f.t.x = goal() * 1.05 + (i ? 130 : -130) + 60; f.t.y = GROUND; f.t.z = -400; f.t.grab = true; f.t.reach = 120; });
    /** So wild wehen die Fahnen */
    let wild = 0.15, film = true, cheer = 0;
    const win = (c: Car) => { if (cheer > 0) return; cheer = 1.6; wild = 1; sound.blip("chime", 4); c.t.plop(-3); for (const f of flags) f.t.plop(4); };
    /** Fährt und merkt sich, dass er gerade fährt */
    function* ride(c: Car, to: () => number, v: number): Act { c.busy = true; yield* drive(st, c.t, to, v); c.busy = false; }
    /** Einmal gemeinsam rechts hinaus und links wieder herein */
    function* parade(v: number): Act {
      const out = () => edge() + 420;
      for (let n = 0; n < 6 && cars.some((c) => c.t.x < out() && !c.t.grip); n += st.dt) { for (const c of cars) if (!c.t.grip) c.t.x += v * st.dt; yield; }
      for (const [i, c] of cars.entries()) if (!c.t.grip) { c.t.x = -out() - i * 60; c.last = c.t.x; }
      yield* st.all(...cars.map((c) => ride(c, () => c.home, v * 1.1)));
    }
    /** Alle um die Wette, mal gewinnt der, mal der */
    function* race(): Act {
      sound.blip("horn"); for (const c of cars) c.t.plop(3);
      yield* st.tween(0.4, (k) => { for (const c of cars) c.t.stretch = 0.08 * k; }); for (const c of cars) c.t.stretch = 0;
      const out = () => edge() + 420, v = cars.map(() => 620 + Math.random() * 380); sound.blip("whoosh");
      for (let n = 0; n < 5 && cars.some((c) => c.t.x < out() && !c.t.grip); n += st.dt) { cars.forEach((c, i) => { if (!c.t.grip && c.t.x < out()) c.t.x += v[i] * min(1, 0.3 + n * 1.6) * st.dt; }); yield; }
      for (const c of cars) if (!c.t.grip) c.t.x = c.last = -out();
      yield* st.all(...cars.map((c) => ride(c, () => c.home, 600)));
    }

    return {
      lead: cars[1].t,
      *film() {
        const [a, b, c] = cars;
        yield* st.wait(0.2); sound.blip("horn");
        for (let i = 0; i < 2; i++) { for (const q of cars) q.t.plop(2.5); yield* st.wait(0.22); }
        sound.blip("whoosh");
        // Nebeneinander los. Der in der Mitte stottert.
        const stop = -edge() * 0.02;
        jobs.add(ride(a, () => goal() - 200, 640)); jobs.add(ride(c, () => goal() - 260, 600));
        yield* ride(b, () => stop - 120, 560);
        for (let i = 0; i < 3; i++) { b.rough = 1; b.t.plop(-3); sound.blip("thud"); const x = b.t.x; yield* st.tween(0.26, (k) => { if (!b.t.grip) b.t.x = x + 34 * k; }); b.rough = 0; yield* st.wait(0.1); }
        b.t.r = -0.03; yield* st.tween(0.4, (k) => { b.t.stretch = 0.07 * k; });
        while (jobs.busy) yield;
        // Die anderen halten an. Wo bleibt er denn?
        yield* st.wait(0.3);
        yield* st.all(st.face(a.t, () => -1), st.after(0.1, st.face(c.t, () => -1))); sound.blip("sniff"); yield* st.wait(0.35);
        yield* st.all(ride(a, () => b.t.x + 420, 560), ride(c, () => b.t.x - 430, 640));
        yield* st.all(st.face(a.t, () => 1), st.face(c.t, () => 1));
        sound.blip("horn");
        // Einer schiebt, einer fährt langsam voraus
        yield* ride(c, () => b.t.x - 385, 120); b.t.plop(3); c.t.plop(3); b.t.stretch = 0; b.t.r = 0; sound.blip("plop", 3);
        for (let n = 0; n < 8 && b.t.x < goal() + 260 && !b.t.grip; n += st.dt) { const v = min(210, 60 + n * 130); b.t.x += v * st.dt; if (!c.t.grip) { c.t.x = b.t.x - 385; c.t.lift = abs(sin(st.t * 14)) * 5; } if (!a.t.grip) a.t.x += (b.t.x + 410 - a.t.x) * min(1, st.dt * 2); yield; }
        c.t.lift = 0; cheer = 0; win(b); cheer = 3; for (const q of cars) { jobs.add(st.hop(q.t, 55, 0.4)); yield* st.wait(0.1); }
        yield* st.wait(0.6);
        yield* parade(430); film = false;
      },
      update(dt) {
        jobs.run(); sky.update(dt);
        cheer = max(0, cheer - dt); wild += ((cheer > 0 ? 1 : 0.15) - wild) * min(1, dt * 3);
        for (const [i, f] of flags.entries()) { const w = f.cloth, k = st.t * (2.5 + wild * 15) + i; w.r = sin(k) * (0.05 + wild * 0.16); w.wx = 1 + sin(k * 1.3) * (0.03 + wild * 0.12); w.ry = sin(k * 0.8) * (0.1 + wild * 0.5); f.t.r = cheer > 0 ? sin(st.t * 11 + i) * 0.07 : f.t.r * (1 - min(1, dt * 5)); }
        for (const c of cars) {
          c.roll(dt);
          c.body.lift = c.rough * abs(sin(st.t * 40)) * 14; c.body.r = c.rough * sin(st.t * 33) * 0.03;
          if (!c.t.grip && !film && c.last < goal() && c.t.x >= goal() && c.t.x - c.last < 200) win(c);
          c.last = c.t.x;
          if (!c.t.grip && c.t.mode === "rest") { const z = LANES[cars.indexOf(c)]; c.t.z += (z - c.t.z) * min(1, dt * 4); if (abs(c.t.r) > 0.001 && !c.busy && !film) c.t.r *= 1 - min(1, dt * 6); }
        }
      },
      watch() {
        if (film || jobs.busy || cars.some((c) => c.t.grip || c.t.mode !== "rest" || c.busy)) return null;
        // Wer zurückbleibt, bekommt Hilfe
        const last = [...cars].sort((a, b) => a.t.x - b.t.x)[0], mate = cars.filter((c) => c !== last).sort((a, b) => a.t.x - b.t.x)[0];
        if (mate.t.x - last.t.x > edge() * 0.62) return help(last, mate);
        const lost = cars.find((c) => abs(c.t.x - c.home) > 60);
        return lost && !film ? st.all(...cars.map((c) => ride(c, () => c.home, 420))) : null;
      },
      idle: race,
      taken(t) { const c = cars.find((q) => q.t === t); film = false; if (c) { c.from = t.x; c.rough = 0; t.stretch = 0; } },
      drop(t) {
        const c = cars.find((q) => q.t === t);
        if (!c) { if (flags.some((f) => f.t === t)) return false; return true; }
        // Zurückgezogen und losgelassen
        if (t.y < GROUND + 90) { const pull = c.from - t.x; if (pull > 40 && abs(t.push) < 420) { stand(t, t.x, t.z); c.busy = true; jobs.add((function* (): Act { sound.blip("whoosh"); yield* windUp(st, t, lim(pull * 1.5, 120, 400), c.home); c.busy = false; })()); return true; } }
        return false;
      },
      landed() { sound.blip("thud"); },
      tap(t) { if (cars.some((c) => c.t === t)) return race(); if (flags.some((f) => f.t === t)) { cheer = 2; sound.blip("chime", 2); return; } t.plop(4); if (t === sun) twirl(st, jobs, rays); },
    };
    function* help(last: Car, mate: Car): Act {
      sound.blip("horn"); yield* st.face(mate.t, () => -1); yield* ride(mate, () => last.t.x - 430, 760); yield* st.face(mate.t, () => 1);
      mate.t.plop(3); last.t.plop(3); sound.blip("plop", 3);
      for (let n = 0; n < 6 && last.t.x < last.home && !last.t.grip && !mate.t.grip; n += st.dt) { last.t.x += min(300, 80 + n * 200) * st.dt; mate.t.x = last.t.x - 385; yield; }
    }
  },
};
