// client/play/gueterzug.ts — Wenn keiner hinschaut: Hinter dem Rücken der Lok tanzt die Ladung
import * as sound from "../sound";
import { GROUND, Jobs, lim, mix, sunny, sunPieces } from "./kit";
import type { Act, Script } from "./script";
import { NUDGE } from "./glide";
import type { Theater } from "./theater";
import type { Thing } from "./thing";

const { sin, abs, min, max, hypot, PI, ceil, floor } = Math;
/** Plätze in den beiden Wagen, und wie hoch ihr Boden ist */
const SEATS = [180, 290, 400, 680, 790, 900], BED = 776;
type Box = { t: Thing; seat: number; half: number; away: boolean; wob: number; still: number };
export const gueterzug: Script = {
  scale: 0.62,
  land: { ridge: 2, floor: 4, band: [1060, 1188] },
  pieces: {
    ...sunPieces(0, [230, 180]),
    wolke: { areas: [1], pivot: [818, 215], kind: "sky" },
    schiene: { areas: [3], pivot: [800, 1022], kind: "sky", thick: 60, step: 16 },
    zug: { pivot: [840, 1000], kind: "walk" },
    rund1: { areas: [5], pivot: [170, 700], on: "zug", thick: 64 }, rund2: { areas: [6], pivot: [290, 680], on: "zug", thick: 64 }, rund3: { areas: [7], pivot: [410, 700], on: "zug", thick: 64 },
    eck1: { areas: [14], pivot: [665, 660], on: "zug", thick: 64 }, eck2: { areas: [15], pivot: [790, 680], on: "zug", thick: 64 }, eck3: { areas: [16], pivot: [915, 650], on: "zug", thick: 64 },
    wagen1: { areas: [8, 9], pivot: [290, 900], on: "zug", thick: 110 }, wagen2: { areas: [17, 18], pivot: [790, 900], on: "zug", thick: 110 },
    lok: { areas: [23, 24, 25, 26, 27, 28, 29, 30], pivot: [1300, 890], on: "zug", thick: 110 },
    r1: { areas: [10, 12], pivot: [180, 940], on: "zug", thick: 130, step: 8 }, r2: { areas: [11, 13], pivot: [400, 940], on: "zug", thick: 130, step: 8 }, r3: { areas: [19, 21], pivot: [680, 940], on: "zug", thick: 130, step: 8 }, r4: { areas: [20, 22], pivot: [900, 940], on: "zug", thick: 130, step: 8 },
    r5: { areas: [31, 34], pivot: [1170, 935], on: "zug", thick: 130, step: 8 }, r6: { areas: [32, 35], pivot: [1300, 935], on: "zug", thick: 130, step: 8 }, r7: { areas: [33, 36], pivot: [1430, 935], on: "zug", thick: 130, step: 8 },
  },
  setup(st: Theater) {
    const train = st.get("zug"), loco = st.get("lok"), cars = [st.get("wagen1"), st.get("wagen2")], cloud = st.get("wolke"), rail = st.get("schiene"), jobs = new Jobs(), sky = sunny(st, jobs, -0.25), S = min(0.66, st.half(0) * 2 / 1640), high = GROUND + 20;
    rail.y = GROUND + 9; rail.s = 0.5; rail.x = 0; rail.z = 0;
    for (let i = 1, n = ceil((st.half(0) + 300) / 800); i <= n; i++) for (const d of [-1, 1]) { const q = st.copy("schiene"); q.hidden = false; Object.assign(q, { x: d * i * 812, y: rail.y, z: d * 0.2, s: 0.5 }); }
    cloud.grab = true; cloud.x = st.half(-850) * 0.4; cloud.y = sky.home.y; cloud.z = -850; cloud.s = 1.2;
    train.s = S; train.y = high; train.x = -st.half(0) * 0.16; train.z = 0; train.grab = true; train.faces = 1; train.reach = 760; train.bounce = 0; loco.upright = false;
    const rolls = [1, 2, 3, 4, 5, 6, 7].map((n) => [st.get(`r${n}`), n < 5 ? 60 : 65] as const);
    const load: Box[] = [["rund1", 72], ["rund2", 84], ["rund3", 70], ["eck1", 100], ["eck2", 80], ["eck3", 110]].map(([n, half], i) => { const t = st.get(n as string); t.grab = t.peel = true; t.upright = false; t.reach = 90; t.rest = half as number; t.bounce = 0.3; if (i < 3) t.round = half as number; return { t, seat: i, half: half as number, away: false, wob: 0, still: 0 }; });
    /** v: Tempo. party: So wild tanzen sie. look: Die Lok schaut zurück. */
    let v = 0, want = 0, party = 0, look = 0, going = false, knows = 0, free = false;
    function roll(k: number): void { if (abs(train.push) < NUDGE) return; v = lim(train.push, -1300, 1300) * k; free = true; sound.blip("whoosh"); }
    const edge = () => st.half(0), out = () => edge() + 780 * S, place = (q: Box) => ({ x: SEATS[q.seat] - 840, y: 1000 - BED + q.half });
    function* run(to: () => number, speed: number): Act { for (let n = 0; n < 25; n += st.dt) { const d = to() - train.x; if (abs(d) < 4) break; want = Math.sign(d) * speed * lim(abs(d) / 150, 0.12, 1); yield; } want = 0; }
    /** Alle stehen auf einmal still. Aber eins wackelt noch. */
    function* peek(wobble?: Box): Act {
      want = 0; for (let n = 0; n < 0.8 && abs(v) > 30; n += st.dt) yield;
      v = 0; party = 0; sound.blip("sniff");
      if (wobble) wobble.wob = 1;
      yield* st.tween(0.32, (k) => { look = k; }); yield* st.wait(wobble ? 1.25 : 0.75); yield* st.tween(0.32, (k) => { look = 1 - k; });
    }
    /** Im Bogen auf einen anderen Platz */
    function swap(a: Box, b: Box): void { const q = a.seat; a.seat = b.seat; b.seat = q; for (const [u, h] of [[a, 240], [b, 150]] as const) jobs.add(leap(u, h)); }
    function* leap(q: Box, h: number, s = 0.55): Act {
      const t = q.t; q.away = true;
      const x = t.x, y = t.y; sound.blip("boing");
      yield* st.tween(s, (k, a) => { if (t.grip || t.parent !== train) return; const p = place(q); t.x = mix(x, p.x, k); t.y = mix(y, p.y, k) + sin(a * PI) * h; t.r = (q.half < 90 && t.round ? -k * PI * 2 : 0); });
      if (!t.grip && t.parent === train) { t.r = 0; q.away = false; t.plop(3); }
    }
    /** Von draußen zurück in den Wagen */
    function* home(q: Box): Act {
      const t = q.t;
      if (t.parent) return;
      q.away = true; t.mode = "rest"; t.upright = false;
      const to = () => { const p = place(q), w = st.point(train, [p.x + 840, 1000 - p.y]); return { x: w.x, y: w.y, z: w.z - 2 }; };
      const s0 = t.s; sound.blip("boing");
      yield* st.all(st.fly(t, to, 0.5, 210, 0), st.tween(0.5, (k) => { if (!t.grip) t.s = mix(s0, S, k); }));
      if (t.grip) return;
      t.join(train); const p = place(q); Object.assign(t, { x: p.x, y: p.y, z: 0, s: 1, r: 0, lift: 0 }); q.away = false; q.still = 0; t.plop(4); cars[q.seat < 3 ? 0 : 1].plop(2); sound.blip("plop", q.seat);
    }
    /** Eine Runde, und alle tanzen */
    function* lap(speed = 460): Act {
      going = true; sound.blip("horn"); yield* st.wait(0.2);
      while (train.x < out()) { want = speed; yield; }
      v = want = speed; train.x = -out();
      yield* run(() => 0, speed);
      going = false;
    }

    return {
      lead: train,
      *film() {
        yield* run(() => -edge() * 0.1, 150);
        jobs.add(run(() => edge() * 0.06, 110)); yield* st.wait(1.3);
        yield* peek();
        // Kaum schaut sie nach vorn, tauschen die Runden mit den Eckigen
        jobs.add(run(() => edge() * 0.18, 110)); yield* st.wait(0.45);
        for (let i = 0; i < 3; i++) { swap(load[i], load[i + 3]); yield* st.wait(0.28); }
        yield* st.wait(0.45);
        yield* peek(load[1]);
        yield* st.wait(0.15);
        // Sie weiß es längst und hüpft mit
        knows = 1; sound.blip("horn");
        yield* lap(520);
      },
      update(dt) {
        jobs.run(); sky.update(dt);
        // Angeschubst rollt er aus, am Rand prallt er sanft zurück
        if (want) free = false;
        const brake = free ? 190 + abs(v) * 0.4 : 1100; v += lim(want - v, -brake * dt, brake * dt);
        if (free && train.x * v > 0 && abs(train.x) > edge() * 0.5) { if (abs(v) > 150) { sound.blip("thud"); train.plop(2); } v *= -0.4; } if (!want && abs(v) < 15) v = 0;
        const was = train.x; if (!train.grip) train.x += v * dt;
        const d = train.grip ? dt * 200 : train.x - was; if (abs(d) < 200) for (const [w, r] of rolls) w.r -= d / (r * S);
        // Getanzt wird nur, solange der Zug fährt
        const on = (abs(v) > 35 || (train.grip && abs(train.grip.vx) > 90)) && look < 0.05;
        party = on ? min(1, party + dt * 3) : 0;
        const beat = st.t * 5.2;
        if (party > 0.5 && floor(beat) > floor(beat - 5.2 * dt) && floor(beat) % 2 === 0) sound.blip("plop", floor(beat / 2) % 5);
        for (const [i, q] of load.entries()) {
          const t = q.t;
          q.wob = max(0, q.wob - dt * 0.75);
          if (t.parent !== train) { if (!t.grip && t.mode === "rest") q.still += dt; continue; }
          if (q.away) continue;
          const p = place(q), k = beat * PI / 2 * 2 + i * 1.25, up = party * max(0, sin(k));
          t.x = p.x; t.y = p.y; t.z = 0; t.lift = up * (52 + (i % 3) * 16); t.r = party * sin(k * 0.5) * 0.2 + q.wob * sin(st.t * 21) * 0.15; t.stretch = party ? -0.09 * sin(k) : 0;
        }
        loco.ry = look * PI; loco.lift = knows * party * abs(sin(beat * PI / 2)) * 26; loco.r = knows * party * sin(beat * PI / 2) * 0.03;
        cars.forEach((c, i) => { c.lift = party * abs(sin(beat * PI / 2 + i)) * 5; });
        if (cloud.grip) return;
      },
      watch() {
        if (jobs.busy) return null;
        const q = load.find((u) => !u.t.parent && !u.t.grip && u.t.mode === "rest" && u.still > 0.7);
        if (q) return home(q);
        return going ? lap() : null;
      },
      *idle() { if (Math.random() < 0.6) yield* lap(); else { jobs.add(run(() => train.x + 90, 120)); yield* st.wait(1); yield* peek(load[Math.random() * 6 | 0]); } },
      taken(t) { const q = load.find((u) => u.t === t); if (q) { q.still = 0; q.away = true; t.lift = 0; t.upright = true; } if (t === train) { want = v = 0; going = false; } },
      drop(t) {
        const q = load.find((u) => u.t === t);
        if (q) {
          // Auf den nächsten Platz, wer dort saß, rückt auf den freien
          const at = SEATS.map((x) => st.point(train, [x, BED - 90])), near = at.map((p) => hypot(p.x - t.x, (p.y - t.y) * 0.7)), k = near.indexOf(min(...near));
          if (near[k] < 190) { const other = load.find((u) => u.seat === k && u !== q); if (other) { other.seat = q.seat; if (other.t.parent === train) jobs.add(leap(other, 170)); } q.seat = k; jobs.add(home(q)); return true; }
          q.still = 0; t.upright = !t.round; return false;
        }
        if (t === train) { if (t.y > high + 8) return false; roll(1); return true; }
        if (t === sky.sun) { sky.home.x = lim(t.x, -700, 700); }
        return true;
      },
      floor: (t) => t === train ? high : undefined,
      landed(t) { sound.blip(t === train ? "thud" : "plop"); if (t === train) roll(0.8); },
      tap(t) {
        const q = load.find((u) => u.t === st.touched);
        if (q && q.t.parent === null && t === q.t) { q.still = 1; t.mode = "rest"; jobs.add(home(q)); return; }
        if (t === train) { if (going || abs(v) > 30) { going = false; want = 0; return peek(load[Math.random() * 6 | 0]); } return lap(); }
        t.plop(3); if (t === sky.sun) sky.spin();
      },
    };
  },
};
