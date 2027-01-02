// client/play/zug.ts — Halt, da kommt noch einer! Hinter der Dampflok fahren immer kleinere, und die kleinste kommt zu spät
import * as sound from "../sound";
import { GROUND, Jobs, lim, mix, sunny, sunPieces } from "./kit";
import type { Act, Script } from "./script";
import { NUDGE } from "./glide";
import type { Theater } from "./theater";
import type { Thing } from "./thing";

const { sin, abs, min, max, PI, ceil } = Math, LONG = 1235, SIZES = [0.46, 0.29, 0.215, 0.165, 0.125, 0.09];
type Loco = { t: Thing; wheels: [Thing, number][]; s: number; /** wo sie fährt und wie schnell sie dort hingeht */ x: number; on: boolean; still: number; hop: number };
export const zug: Script = {
  scale: 0.46,
  land: { ridge: 1, floor: 3, band: [1060, 1188] },
  pieces: {
    ...sunPieces(0, [1400, 190]),
    schiene: { areas: [2], pivot: [800, 1022], kind: "sky", thick: 60, step: 16 },
    lok: { pivot: [812, 1000], kind: "walk" },
    korpus: { areas: [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14], ink: [0], pivot: [812, 870], on: "lok", thick: 120, step: 7 },
    rad1: { areas: [15, 17], pivot: [400, 870], on: "lok", thick: 170, step: 8 }, rad2: { areas: [16, 18], pivot: [700, 870], on: "lok", thick: 170, step: 8 },
    rad3: { areas: [19, 21], pivot: [960, 910], on: "lok", thick: 160, step: 8 }, rad4: { areas: [20, 22], pivot: [1155, 910], on: "lok", thick: 160, step: 8 },
  },
  setup(st: Theater) {
    const rail = st.get("schiene"), jobs = new Jobs(), sky = sunny(st, jobs, 0.72), fit = min(1, st.half(0) * 2 / 1640), high = GROUND + 20, R: [string, number][] = [["rad1", 130], ["rad2", 130], ["rad3", 90], ["rad4", 90]];
    rail.y = GROUND + 9; rail.z = 0; rail.s = 0.5; rail.x = 0;
    for (let i = 1, n = ceil((st.half(0) + 300) / 800); i <= n; i++) for (const d of [-1, 1]) { const q = st.copy("schiene"); q.hidden = false; Object.assign(q, { x: d * i * 812, y: rail.y, z: d * 0.2, s: 0.5 }); }
    const locos: Loco[] = SIZES.map((s, i) => {
      const all = i ? st.twin("lok") : null, get = (n: string) => all ? all[n] : st.get(n), t = get("lok");
      t.s = s * fit; t.y = high; t.z = 0; t.faces = 1; t.grab = true; t.reach = 615; t.upright = true; t.hidden = i > 0; t.bounce = 0;
      return { t, wheels: R.map(([n, r]) => [get(n), r] as [Thing, number]), s: s * fit, x: 0, on: i === 0, still: 0, hop: 0 };
    }), first = locos[0], late = locos[5];
    /** Der Zug von vorn nach hinten. nose: wo vorne ist. v: so schnell fährt er. */
    let train: Loco[] = [first], nose = -st.half(0) * 0.1, v = 0, want = 0, lapping = false, calm = 0, changed = false, film = true, free = false;
    const len = (q: Loco) => LONG * q.s, total = () => train.reduce((a, q) => a + len(q), 0), edge = () => st.half(0);
    /** Mitte jeder Lok im Zug */
    const slot = (k: number) => { let x = nose; for (let i = 0; i < k; i++) x -= len(train[i]); return x - len(train[k]) / 2; };
    const snap = () => train.forEach((q, k) => { q.x = q.t.x = slot(k); });
    /** Je kleiner die Erste, desto langsamer und stolzer */
    const pace = () => mix(150, 640, lim(((train[0] ?? first).s / fit - 0.09) / 0.36));
    function* run(to: number, speed: number): Act {
      for (let n = 0; n < 30; n += st.dt) { const d = to - nose; if (abs(d) < 4) break; want = Math.sign(d) * speed * lim(abs(d) / 190, 0.12, 1); yield; }
      want = 0;
    }
    /** Rechts hinaus, links wieder herein und in der Mitte stehen bleiben */
    const park = () => min(edge() - 40, total() / 2);
    function* lap(): Act {
      if (!train.length) return;
      lapping = true; toot(train[0]); yield* st.wait(0.25);
      yield* leave(pace());
      // Unterwegs heruntergenommen: Es fährt niemand mehr, watch holt sie zurück
      if (!train.length) { lapping = false; return; }
      nose = -edge() - 60; snap();
      yield* run(park(), pace());
      lapping = false; calm = 0;
      yield* ripple();
    }
    function* leave(speed: number): Act { while (train.length && nose - total() < edge() + 40) { want = speed; yield; } want = v = 0; }
    function toot(q: Loco): void { sound.blip("horn"); q.t.plop(-3); }
    /** Ein Hüpfer läuft durch den ganzen Zug */
    function* ripple(): Act { for (const q of train) { q.hop = 1; sound.blip("plop", locos.indexOf(q)); yield* st.wait(0.12); } yield* st.wait(0.4); }
    function couple(q: Loco, at?: number): void {
      if (train.includes(q)) return;
      let k = at ?? train.findIndex((_, i) => slot(i) < q.t.x); if (k < 0) k = train.length;
      if (k === 0) nose += train.length ? (len(q)) / 2 : 0;
      train.splice(k, 0, q); q.on = true; q.x = q.t.x; q.still = 0; q.t.upright = true;
      if (train.length === 1) nose = q.t.x + len(q) / 2;
      q.hop = 1; q.t.plop(3); sound.blip("plop", 3); calm = 0;
    }

    return {
      lead: first.t,
      *film() {
        nose = first.t.x + len(first) / 2;
        // Ganz allein
        toot(first); yield* leave(1000);
        const more = (list: Loco[]) => { for (const q of list) { q.t.hidden = false; train.push(q); q.on = true; } nose = -edge() - 60; snap(); };
        yield* st.wait(0.25);
        more([locos[1]]); yield* leave(1050);
        yield* st.wait(0.25);
        more(locos.slice(2, 5)); yield* leave(1150);
        // Die Schienen sind leer. Da kommt noch eine, viel zu spät.
        yield* st.wait(0.7);
        const q = late.t; q.hidden = false; late.on = false; late.x = q.x = -edge() - 80; q.y = high;
        const stop = -total() / 2 - len(late) * 0.2;
        for (let u = 0; q.x < stop && !q.grip && !late.on; u += st.dt) { const d = stop - q.x; q.x += min(d, max(40, 560 * lim(d / 130, 0.1, 1)) * st.dt); q.lift = abs(sin(u * 17)) * 9; if (d < 3) break; yield; }
        q.lift = 0;
        yield* st.wait(0.45); q.plop(3); sound.blip("sniff"); yield* st.wait(0.7);
        // Alle kommen zurück und warten
        sound.blip("horn");
        yield* run(nose = edge() + total() + 60, 1); snap();
        const back = () => late.on ? park() : (q.grip ? -edge() + 200 : q.x) + len(late) / 2 + total() + 4;
        for (let n = 0; n < 8; n += st.dt) { const d = back() - nose; if (abs(d) < 5) break; want = Math.sign(d) * 720 * lim(abs(d) / 260, 0.09, 1); yield; }
        want = 0; v = 0;
        yield* st.wait(0.35);
        if (!q.grip && !late.on) { yield* st.tween(0.35, (_, a) => { q.lift = sin(a * PI) * 46; }); q.lift = 0; couple(late, train.length); }
        yield* st.wait(0.35); yield* ripple();
        // Und gleich geht die große Runde los
        changed = true; calm = 0.9; film = false;
      },
      update(dt) {
        jobs.run(); sky.update(dt);
        // Angeschubst rollt der Zug aus, am Rand prallt er sanft zurück
        if (want || lapping) free = false;
        const brake = free ? 190 + abs(v) * 0.4 : 1500; v += lim(want - v, -brake * dt, brake * dt); nose += v * dt;
        if (free && ((v > 0 && nose > edge()) || (v < 0 && nose - total() < -edge()))) { if (abs(v) > 150) { sound.blip("thud"); for (const q of train) q.t.plop(2); } v *= -0.4; }
        if (!want && abs(v) < 20) v = 0;
        for (const q of locos) {
          const t = q.t, was = q.x;
          if (t.hidden) continue;
          if (t.grip) { if (q.on) { train.splice(train.indexOf(q), 1); q.on = false; } q.still = 0; for (const [w, r] of q.wheels) w.r -= dt * 300 / r; q.x = t.x; continue; }
          if (q.on) { const k = train.indexOf(q), x = slot(k); q.x += v * dt; q.x += (x - q.x) * min(1, dt * 9); t.x = q.x; t.y += (high - t.y) * min(1, dt * 14); t.z += (0 - t.z) * min(1, dt * 10); t.ry += (0 - t.ry) * min(1, dt * 8); }
          else { q.x = t.x; if (t.mode === "rest") q.still += dt; }
          q.hop = max(0, q.hop - dt * 2.8);
          if (q.on) t.lift = sin(q.hop * PI) * 34 * (0.4 + q.s / fit * 1.4) + (abs(v) > 60 ? abs(sin(st.t * 15 + q.s * 40)) * 2.5 : 0);
          const d = q.x - was; if (abs(d) < 260) for (const [w, r] of q.wheels) w.r -= d / (r * t.s);
        }
        if (!v && !lapping) calm += dt;
      },
      watch() {
        if (jobs.busy) return null;
        // Wer allein herumsteht, hüpft zurück zu den anderen
        const q = locos.find((u) => !u.on && !u.t.grip && !u.t.hidden && u.t.mode === "rest" && u.still > 0.5);
        if (q) return (function* (): Act { q.t.plop(-3); const x = q.t.x, y = q.t.y, z = q.t.z; sound.blip("boing"); yield* st.tween(0.4, (k, a) => { if (q.t.grip) return; q.t.y = mix(y, high, k) + sin(a * PI) * 90; q.t.x = x; q.t.z = mix(z, 0, k); }); if (!q.t.grip) couple(q); })();
        if (lapping) { lapping = false; return lap(); }
        // Wieder alle beisammen: eine Runde
        return calm > 1.1 && train.length > 1 && changed ? (changed = false, lap()) : null;
      },
      idle: lap,
      taken(t) { const q = locos.find((u) => u.t === t); if (q) { changed = true; calm = 0; want = 0; lapping = false; } },
      drop(t) {
        const q = locos.find((u) => u.t === t);
        if (!q) { sky.home.x = lim(sky.sun.x, -700, 700); return true; }
        calm = 0; changed = true;
        if (t.y < high + 190 && abs(t.z) < 260) { couple(q); if (abs(t.push) > NUDGE) { v = lim(t.push, -1300, 1300) * mix(0.5, 1, len(q) / total()); free = true; sound.blip("whoosh"); } return true; }
        return false;
      },
      floor: (t) => locos.some((q) => q.t === t) ? high : undefined,
      landed: () => sound.blip("thud"),
      tap(t) {
        const q = locos.find((u) => u.t === t);
        if (!q) { sky.spin(); return; }
        // Im Film hüpft sie nur: Eine Runde bräche ihn ab, und die übrigen Loks kämen nie
        if (film) { if (q !== late) couple(q); toot(q); q.hop = 1; return; }
        changed = false; couple(q); toot(q); q.hop = 1;
        return lap();
      },
    };
  },
};
