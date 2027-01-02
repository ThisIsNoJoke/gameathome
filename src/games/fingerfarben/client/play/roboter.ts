// client/play/roboter.ts — Er lernt tanzen: Der Roboter merkt sich, wie ihn das Kind bewegt, und macht daraus seinen Tanz
import * as sound from "../sound";
import { hang, Jobs, lim, mix, Sky, stand, sunPieces, twirl } from "./kit";
import type { Act, Script } from "./script";
import type { Theater } from "./theater";
import type { Thing } from "./thing";

const { sin, cos, abs, min, max, atan2, hypot, PI } = Math, S = 0.5;
/** Ein Gelenk: wohin es soll, wie weit es geht, und was sich der Roboter davon gemerkt hat */
type Joint = { t: Thing; to: number; lo: number; hi: number; tape: [number, number][] | null; fresh: boolean; side: number };
export const roboter: Script = {
  scale: S,
  land: { ridge: 2, floor: 2, band: [1045, 1188] },
  pieces: {
    ...sunPieces(0, [230, 230]),
    stern: { areas: [1], pivot: [1370, 250], kind: "sky", thick: 40 },
    robo: { pivot: [800, 1090], kind: "walk" },
    beinL: { areas: [9, 11], pivot: [665, 885], on: "robo", deep: -6, thick: 70 }, beinR: { areas: [10, 12], pivot: [935, 885], on: "robo", deep: -6, thick: 70 },
    armL: { areas: [5, 6], pivot: [492, 600], on: "robo", deep: 6, thick: 60 }, armR: { areas: [7, 8], pivot: [1108, 600], on: "robo", deep: 6, thick: 60 },
    rumpf: { areas: [13, 14, 19, 20, 21, 23], pivot: [800, 890], on: "robo", thick: 110 },
    zacke: { line: 1, pivot: [685, 675], on: "rumpf", deep: 58, thick: 8 },
    herz: { areas: [22], pivot: [955, 770], on: "rumpf", deep: 50, thick: 30 },
    kopf: { areas: [15, 16, 17, 18, 24, 25], ink: [0], black: [0, 1], pivot: [800, 485], on: "robo", deep: 10, thick: 100 },
    antenne: { areas: [3, 4], pivot: [800, 212], on: "kopf", deep: -10, thick: 30 },
  },
  setup(st: Theater) {
    const robo = st.get("robo"), trunk = st.get("rumpf"), head = st.get("kopf"), feeler = st.get("antenne"), heart = st.get("herz"), zig = st.get("zacke"), sun = st.get("sonne"), rays = st.get("strahlen"), star = st.get("stern"), jobs = new Jobs();
    const sky = new Sky(st); sky.add(sun, hang(st, sun, -0.36, 0.9, 205, -200)); sky.add(star, hang(st, star, 0.62, 1, 205, -200));
    const joint = (n: string, lo: number, hi: number, side: number): Joint => { const t = st.get(n); t.grab = t.handle = true; t.reach = 130; return { t, to: 0, lo, hi, tape: null, fresh: false, side }; };
    const armL = joint("armL", -3.3, 0.9, -1), armR = joint("armR", -0.9, 3.3, 1), legL = joint("beinL", -1.1, 0.5, -1), legR = joint("beinR", -0.5, 1.1, 1), neck = joint("kopf", -9, 9, 0), all = [armL, armR, legL, legR, neck];
    robo.grab = true; robo.faces = 1; robo.reach = 420; stand(robo, 0, 0); robo.upright = true;
    const halo = st.shine("herz", 230, trunk); halo.x = heart.x; halo.y = heart.y; halo.z = 90;
    /** pulse: wie stark das Herz schlägt. groove: wie sehr alle mitwippen. t0: Beginn des Tanzes. */
    let pulse = 0, groove = 0, grooveTo = 0, spin = 0, slip = 0, bow = 0, film = true, quiet = 0, pullA = 0, pullT = 0, clock = 0, dancing = false;
    const BEAT = 0.46;
    const rest = () => { for (const j of all) j.to = 0; };
    /** Kopf einmal ganz herum */
    function* around(s = 0.7): Act { sound.blip("whoosh"); yield* st.tween(s, (k) => { spin = k * PI * 2; }); spin = 0; head.plop(3); }
    function* bowDown(): Act {
      grooveTo = 0; rest(); yield* st.wait(0.25);
      armL.to = 0.35; armR.to = -0.35; yield* st.tween(0.45, (k) => { bow = k; }); yield* st.wait(0.15);
      // Huch, der Kopf!
      sound.blip("boing"); yield* st.tween(0.35, (k) => { slip = k; }); head.plop(3); yield* st.wait(0.45);
      armR.to = 2.55; yield* st.wait(0.25); sound.blip("plop", 3); yield* st.tween(0.25, (k) => { slip = 1 - k; }); slip = 0; head.plop(4); yield* st.wait(0.25);
      rest(); yield* st.tween(0.4, (k) => { bow = 1 - k; }); bow = 0;
    }
    /** Der eingebaute Tanz, n Takte */
    function* routine(n: number): Act {
      grooveTo = 1; const t0 = st.t;
      for (let b = 0; b < n; b++) {
        const s = b % 2 ? 1 : -1, k = b % 8; sound.blip("beat"); sound.blip("plop", [0, 2, 4, 2, 5, 4, 2, 0][k]);
        armL.to = k < 4 ? (s < 0 ? -2.5 : -0.4) : -1.5 - s * 0.9; armR.to = k < 4 ? (s > 0 ? 2.5 : 0.4) : 1.5 - s * 0.9;
        legL.to = s < 0 ? -0.5 : 0; legR.to = s > 0 ? 0.5 : 0; neck.to = s * 0.16;
        if (k === 6) jobs.add(around());
        while (st.t - t0 < (b + 1) * BEAT) yield;
      }
      grooveTo = 0; rest();
    }
    /** Spielt ab, was das Kind ihm beigebracht hat, zweimal und mit allen zusammen */
    function* replay(): Act {
      const list = all.filter((j) => j.tape?.length).map((j) => ({ j, tape: j.tape! })); if (!list.length) return;
      const long = max(1.2, ...list.map((q) => q.tape.at(-1)![0])), loop = Math.ceil(long / BEAT / 2) * BEAT * 2, rounds = loop < 2.2 ? 3 : 2;
      for (const j of all) j.fresh = false;
      robo.plop(-3); sound.blip("chime", 3); yield* st.wait(0.3); grooveTo = 1; dancing = true; let beat = -1;
      // Greift jemand hinein, hört er auf und lernt neu
      for (let a = 0; a < loop * rounds && dancing; a += st.dt) {
        const u = a % loop; for (const { j, tape } of list) { let i = 0; while (i < tape.length - 1 && tape[i + 1][0] < u) i++; const [t0, r0] = tape[i], [t1, r1] = tape[min(i + 1, tape.length - 1)]; j.to = u > t1 ? r1 * max(0, 1 - (u - t1) * 3) : mix(r0, r1, lim((u - t0) / (t1 - t0 || 1))); }
        const b = Math.floor(a / BEAT); if (b !== beat) { beat = b; sound.blip("beat"); sound.blip("plop", [0, 2, 4, 2, 5, 4, 2, 0][b % 8]); if (!list.some((q) => q.j === legL)) legL.to = b % 2 ? 0 : -0.35; if (!list.some((q) => q.j === legR)) legR.to = b % 2 ? 0.35 : 0; }
        yield;
      }
      if (!dancing) return;
      dancing = false; grooveTo = 0; rest(); neck.to = 0; yield* st.wait(0.3); yield* st.hop(robo, 70, 0.4);
    }

    return {
      lead: robo,
      *film() {
        head.r = 0.12; neck.to = 0.14; yield* st.wait(0.35);
        armL.to = -2.3; sound.blip("boing"); neck.to = -0.1; yield* st.wait(0.55); armR.to = 2.3; sound.blip("boing"); neck.to = 0.1; yield* st.wait(0.6);
        rest(); yield* st.wait(0.35);
        // Da klopft etwas
        pulse = 1; neck.to = -0.16; for (let i = 0; i < 3; i++) { sound.blip("beat"); yield* st.wait(BEAT); }
        for (let i = 0; i < 4; i++) { legR.to = 0.42; neck.to = -0.2; yield* st.wait(BEAT / 2); legR.to = 0; sound.blip("beat"); yield* st.wait(BEAT / 2); }
        head.plop(4); neck.to = 0; sound.blip("sniff"); yield* st.wait(0.4);
        yield* routine(14);
        yield* bowDown(); pulse = 0.5; film = false;
      },
      update(dt) {
        jobs.run(); sky.update(dt); clock += dt;
        const j = all.find((q) => q.t === st.pull?.t), p = j && st.aim(0);
        if (j && p) {
          // Finger führt das Gelenk, auch mehrmals herum
          const o = st.point(robo, j.t.home), a = atan2(p.y - o.y, p.x - o.x), d = atan2(sin(a - pullA), cos(a - pullA)); pullA = a; if (hypot(p.x - o.x, p.y - o.y) > 24) j.to = lim(j.to + d, j.lo, j.hi);
          pullT += dt; const tape = j.tape!; if (!tape.length || pullT - tape.at(-1)![0] > 0.05) tape.push([pullT, j.to]); if (tape.length > 120) tape.shift();
          quiet = 0;
        } else if (all.some((q) => q.fresh)) quiet += dt;
        groove += (grooveTo - groove) * min(1, dt * 6);
        const w = clock * PI / BEAT, up = abs(sin(w)) * groove;
        for (const q of all) { const t = q.t, own = q === neck ? 0 : q.side * groove * sin(w) * 0.05; t.r += (q.to + own - t.r) * min(1, dt * (q === j ? 26 : 15)); }
        head.ry = spin; head.x = head.spot.x + slip * 150; head.y = head.spot.y - bow * 46 - slip * 20 + up * 12; if (slip) head.r = -slip * 0.95;
        if (robo.grip || robo.mode !== "rest") { armL.t.r = -1.9 + sin(st.t * 17) * 0.5; armR.t.r = 1.9 - sin(st.t * 17) * 0.5; legL.t.r = sin(st.t * 15) * 0.3; legR.t.r = -sin(st.t * 15) * 0.3; }
        trunk.stretch = bow * 0.07 + up * -0.03; robo.lift = robo.mode === "rest" && !robo.grip ? up * 16 : 0;
        feeler.r = sin(w * 1) * 0.3 * groove + sin(st.t * 2) * 0.03 - head.r * 0.3;
        // Herz und Zackenlinie schlagen zusammen
        const beat = pulse * max(0, sin(w * 2 - 0.5)) ** 6; heart.s = 1 + beat * 0.42; st.glow(heart, beat * 0.45); st.beam(halo, beat * 0.6); zig.wy = 1 + beat * 0.75 - pulse * 0.1; zig.wx = 1 + beat * 0.06;
        for (const [i, t] of [sun, star].entries()) if (!t.grip) { t.lift = groove * abs(sin(w + i)) * 34; t.r = groove * sin(w + i * 1.5) * 0.22; } else t.lift = 0;
        if (film === false && !dancing && grooveTo === 0) pulse += (0.55 - pulse) * min(1, dt);
      },
      watch: () => !st.pull && quiet > 1 && all.some((q) => q.fresh) ? replay() : null,
      *idle() { if (all.some((q) => q.tape)) yield* replay(); else { yield* routine(8); } },
      taken(t) {
        film = false; grooveTo = 0; spin = slip = bow = 0; dancing = false; pulse = max(pulse, 0.5);
        const j = all.find((q) => q.t === t);
        if (!j) return;
        for (const q of all) if (q !== j) q.to = 0;
        const p = st.aim(0)!, o = st.point(robo, t.home); pullA = atan2(p.y - o.y, p.x - o.x); pullT = 0; j.tape = []; j.fresh = true; quiet = 0; j.to = atan2(sin(t.r), cos(t.r)); if (j === neck) t.r = j.to; sound.blip("plop", all.indexOf(j));
      },
      drop(t) { const j = all.find((q) => q.t === t); if (j) { quiet = 0; if ((j.tape?.length ?? 0) < 4) { j.tape = null; j.fresh = false; j.to = 0; return true; } j.to = 0; if (j === neck) { const turns = Math.round(t.r / (PI * 2)); t.r -= turns * PI * 2; } return true; } return t !== robo; },
      landed: () => sound.blip("thud"),
      tap(t) {
        const j = all.find((q) => q.t === t);
        if (j) { jobs.add(j === neck ? around() : (function* (): Act { j.to = j === armL || j === armR ? j.side * 2.4 : j.side * 0.6; sound.blip("boing"); yield* st.wait(0.45); j.to = 0; })()); return; }
        if (t === robo) return st.touched === robo ? routine(8) : undefined;
        t.plop(4); sound.blip("chime", 2); if (t === sun) twirl(st, jobs, rays);
      },
    };
  },
};
