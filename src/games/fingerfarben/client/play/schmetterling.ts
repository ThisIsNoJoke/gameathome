// client/play/schmetterling.ts — Die Herzen fliegen mit: Gefaltet ist jedes gemalte Herz selbst ein kleiner Schmetterling
import * as sound from "../sound";
import { Jobs, lim, mix } from "./kit";
import type { Act, Piece, Script } from "./script";
import type { Theater } from "./theater";
import type { Thing } from "./thing";

const { sin, cos, abs, hypot, PI, min, max } = Math, S = 0.53;
const heart = (n: string, i: number, x: number, on: string): Record<string, Piece> => ({
  [n]: { pivot: [x, 880], on, deep: 0, kind: "sky" },
  [`${n}-l`]: { areas: [i], half: -1, pivot: [x, 880], on: n, thick: 24, step: 4 }, [`${n}-r`]: { areas: [i], half: 1, pivot: [x, 880], on: n, thick: 24, step: 4 },
});
const spot = (i: number, pivot: [number, number], on: string): Piece => ({ areas: [i], pivot, on, thick: 24, kind: "sky", step: 5 });
type Flyer = { t: Thing; halves: Thing[]; out: boolean; vx: number; vy: number; seed: number; hold: number; edge: number };
export const schmetterling: Script = {
  scale: S,
  pieces: {
    falter: { pivot: [800, 700], kind: "sky" },
    obenL: { areas: [0], pivot: [788, 590], on: "falter", thick: 14, deep: -4 }, obenR: { areas: [1], pivot: [812, 590], on: "falter", thick: 14, deep: -4 },
    untenL: { areas: [2], pivot: [784, 640], on: "falter", thick: 14, deep: 10 }, untenR: { areas: [3], pivot: [816, 640], on: "falter", thick: 14, deep: 10 },
    s4: spot(4, [360, 350], "obenL"), s5: spot(5, [1240, 350], "obenR"), s6: spot(6, [570, 470], "obenL"), s7: spot(7, [1030, 470], "obenR"), s10: spot(10, [660, 740], "untenL"), s11: spot(11, [940, 740], "untenR"),
    ...heart("herzL", 8, 520, "untenL"), ...heart("herzR", 9, 1080, "untenR"),
    koerper: { areas: [12, 13, 14, 15], ink: [2], black: [2, 3], pivot: [800, 700], on: "falter", deep: 8, thick: 54 },
    fuehlerL: { line: 0, pivot: [760, 304], on: "koerper", thick: 9 }, fuehlerR: { line: 1, pivot: [840, 304], on: "koerper", thick: 9 },
    knopfL: { dark: 0, pivot: [760, 304], on: "fuehlerL", thick: 16 }, knopfR: { dark: 1, pivot: [840, 304], on: "fuehlerR", thick: 16 },
  },
  setup(st: Theater) {
    const fly = st.get("falter"), up = [st.get("obenL"), st.get("obenR")], low = [st.get("untenL"), st.get("untenR")], feel = [st.get("fuehlerL"), st.get("fuehlerR")], jobs = new Jobs();
    const flyers: Flyer[] = ["herzL", "herzR", "s4", "s5", "s6", "s7", "s10", "s11"].map((n, i) => ({ t: st.get(n), halves: i < 2 ? [st.get(`${n}-l`), st.get(`${n}-r`)] : [], out: false, vx: 0, vy: 0, seed: i * 1.7, hold: 0, edge: 0 }));
    fly.grab = true; fly.reach = 640; fly.upright = true; fly.rest = 360;
    for (const f of flyers) { f.t.grab = f.t.peel = true; f.t.upright = false; f.t.reach = 90; }
    fly.x = 0; fly.y = -20;
    /** fold: 0 offen, 1 zusammengeklappt. beat: wie kräftig es schlägt. */
    let fold = 0, beat = 0, phase = 0, vx = 0, vy = 0, free = false, perch = false, sit = 0, near = 0;
    const want = { x: 0, y: 0 }, room = () => st.half(0) - 300, top = () => st.ceiling(0) - 290, trail: [number, number][] = [];
    const home = (f: Flyer) => st.point(f.t.origin!, f.t.home);
    function loose(f: Flyer, hold: number): void { if (f.t.parent) st.loosen(f.t); f.t.upright = false; f.out = true; f.hold = hold; f.vx = 0; f.vy = 130; f.edge = 0; f.t.z = max(f.t.z, 60); sound.blip("plop", flyers.indexOf(f) % 5); }
    function back(f: Flyer): void { f.t.join(f.t.origin!); f.t.upright = false; f.out = false; f.edge = 0; f.t.plop(3); (f.t.origin!).plop(1); sound.blip("chime", flyers.indexOf(f) % 5); for (const h of f.halves) h.ry = 0; f.t.wx = 1; }
    /** Eine Runde zu dritt */
    function* dance(s: number): Act {
      const x0 = fly.x, y0 = fly.y, w = min(room(), 430), h = min(top(), 190), d = x0 > 0 ? -1 : 1;
      free = false;
      yield* st.tween(s, (k, a) => {
        const u = a * PI * 2, in_ = min(1, a * 5, (1 - a) * 5);
        const x = mix(mix(x0, 0, a), sin(u) * w * d, in_), y = mix(mix(y0, 0, a), sin(u * 2) * h, in_), dx = x - fly.x;
        fly.r = lim(-dx / max(0.001, st.dt) * 0.0004, -0.3, 0.3); fly.x = x; fly.y = y; beat = 1;
      });
      want.x = fly.x; want.y = fly.y; free = true; vx = vy = 0;
    }

    return {
      lead: fly,
      *film() {
        // Zum ersten Mal die Flügel öffnen
        yield* st.tween(0.5, (k) => { fold = 0.95 * k; });
        yield* st.wait(0.35);
        yield* st.tween(1.3, (k) => { fold = 0.95 - 0.95 * k; });
        yield* st.tween(0.35, (_, a) => { fold = abs(sin(a * PI * 2)) * 0.3; }); fold = 0;
        yield* st.wait(0.2);
        sound.blip("whoosh");
        yield* st.tween(0.9, (k, a) => { beat = 1; fly.y = mix(-20, 70, k) + sin(a * PI) * 30; });
        // An einem Herz flattern die Ränder
        const [l, r] = flyers;
        for (const [f, s] of [[l, 1], [r, 0.55]] as const) {
          if (!f.out && !f.t.grip) { yield* st.tween(s, (_, a) => { beat = 0.35; f.edge = a; }); if (!f.t.grip && f.t.parent) loose(f, 99); }
          yield* st.wait(0.35);
        }
        yield* dance(4.2);
        for (const f of flyers) f.hold = 0;
        yield* st.wait(0.6);
      },
      update(dt) {
        jobs.run();
        const grip = Boolean(fly.grip), on = free && !grip ? st.touch(0) : null;
        // Frei: schwebt, oder setzt sich auf den ruhigen Finger
        if (on) { want.x = lim(on.x, -room() - 120, room() + 120); want.y = min(on.y + 185, top() + 60); }
        perch = Boolean(on) && hypot(fly.x - want.x, fly.y - want.y) < 24;
        sit = perch ? sit + dt : 0;
        if (free && !grip) {
          const bx = on ? 0 : sin(st.t * 0.9) * 34, by = on ? 0 : sin(st.t * 2.3) * 16, dx = want.x + bx - fly.x, dy = want.y + by - fly.y, q = min(1, dt * 3.4);
          vx += (lim(dx * 2.6, -620, 620) - vx) * q; vy += (lim(dy * 2.6, -520, 520) - vy) * q;
          fly.x += vx * dt; fly.y += vy * dt; fly.r += (lim(-vx * 0.0005, -0.3, 0.3) - fly.r) * min(1, dt * 7);
          beat = perch ? 0 : max(beat, 0.3 + min(0.7, hypot(vx, vy) / 300));
          if (perch) { fold = 0.42 - 0.42 * cos(sit * 2.1); fly.sq = sin(st.t * 3) * 0.006; if (sit < dt * 1.5) { fly.plop(1.6); sound.blip("chime", 2); } } else fold += (0 - fold) * min(1, dt * 6);
        }
        if (grip) { beat = 1; fold = 0; }
        near += (beat - near) * min(1, dt * 8);
        beat = max(0, beat - dt * 3);
        phase += dt * (5 + 10 * near);
        const a = lim(fold + near * (0.42 - 0.42 * cos(phase)), 0, 1) * 1.28, b = lim(fold + near * (0.36 - 0.36 * cos(phase - 0.5)), 0, 1) * 1.28;
        for (const [i, s] of [1, -1].entries()) { up[i].ry = s * a; low[i].ry = s * b; feel[i].r = sin(st.t * 2.2 + i) * 0.05 - s * 0.1 * near * cos(phase); }
        // Die Kleinen
        trail.unshift([fly.x, fly.y]); trail.length = min(trail.length, 60);
        for (const [i, f] of flyers.entries()) {
          const { t } = f, flap = abs(sin(st.t * (11 + i % 3) + f.seed)) * 1.15;
          const show = (v: number) => { if (f.halves.length) { f.halves[0].ry = v; f.halves[1].ry = -v; } else t.wx = f.out ? 0.3 + 0.7 * cos(v) : 1; };
          if (t.grip) { f.out = true; f.hold = 0; show(flap * 0.7); continue; }
          if (!f.out) { show(f.edge ? abs(sin(st.t * 17)) * f.edge * 0.9 : 0); continue; }
          f.hold -= dt;
          const h = home(f), old = trail[min(trail.length - 1, 14 + i * 9)] ?? [fly.x, fly.y], stay = f.hold > 0;
          const gx = stay ? old[0] + (i % 2 ? 1 : -1) * 250 : h.x, gy = stay ? old[1] + 120 + sin(st.t * 3 + f.seed) * 60 : h.y, dx = gx - t.x, dy = gy - t.y, far = hypot(dx, dy), v = stay ? 760 : 430, q = min(1, dt * (far < 120 ? 9 : 4));
          f.vx += (lim(dx * 3.4, -v, v) + sin(st.t * 5 + f.seed) * min(130, far) - f.vx) * q; f.vy += (lim(dy * 3.4, -v, v) + cos(st.t * 6.3 + f.seed) * min(150, far) - f.vy) * q;
          t.x += f.vx * dt; t.y += f.vy * dt; t.z += ((stay || far > 90 ? 120 : h.z + 20) - t.z) * min(1, dt * 5);
          t.r += (lim(-f.vx * 0.0012, -0.6, 0.6) - t.r) * min(1, dt * 6);
          t.s += (S * (!stay && far < 110 ? 1 : 1.5) - t.s) * min(1, dt * 5);
          show(flap);
          if (!stay && far < 26) back(f);
        }
      },
      *idle() {
        const list = flyers.filter((f) => !f.out && !f.t.grip), f = list[Math.floor(Math.random() * 2)];
        if (!f) return;
        for (let a = 0; a < 0.7; a += st.dt) { f.edge = a; yield; }
        if (!f.out && f.t.parent) loose(f, 2.2);
      },
      taken(t) { if (t === fly) return; const f = flyers.find((q) => q.t === t); if (f) { f.out = true; f.edge = 0; f.vx = f.vy = 0; } },
      drop(t) {
        if (t === fly) { want.x = lim(fly.x, -room(), room()); want.y = lim(fly.y, -top(), top()); free = true; vx = vy = 0; return true; }
        const f = flyers.find((q) => q.t === t)!; f.hold = 0.5; f.vy = 220; t.mode = "rest";
        return true;
      },
      tap(t) {
        if (t === fly) { for (const f of flyers.slice(0, 2)) if (!f.out) loose(f, 3.6); return dance(4); }
        const f = flyers.find((q) => q.t === t); if (f) { f.out = true; f.hold = 1.8; f.vy = 320; t.mode = "rest"; }
      },
    };
  },
};
