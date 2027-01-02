// client/play/krake.ts — Der Arm, der die Blasen zerplatzen lässt: Am Ende bekommt er die größte
import * as sound from "../sound";
import { GROUND, Jobs, lim, mix } from "./kit";
import type { Act, Script } from "./script";
import type { P2 } from "./cut";
import type { Theater } from "./theater";
import type { Thing } from "./thing";

const { sin, min, hypot, atan2, PI } = Math, S = 0.58;
/** Ein Arm: Spitze auf dem Blatt, wohin er sich gerade dreht, wie lang er ist */
type Arm = { t: Thing; tip: P2; to: number; len: number; ball: Bubble | null; held: boolean };
type Bubble = { t: Thing; r: number; arm: Arm | null; busy: boolean; free: boolean; wait: number };
export const krake: Script = {
  scale: S,
  land: { ridge: 0, floor: 0, band: [1120, 1188] },
  pieces: {
    krake: { pivot: [800, 1060], kind: "walk" },
    a1: { areas: [1], pivot: [620, 640], on: "krake", deep: -16, thick: 44 }, a2: { areas: [2], pivot: [665, 665], on: "krake", deep: -8, thick: 44 }, a3: { areas: [3], pivot: [750, 690], on: "krake", deep: -2, thick: 44 },
    a4: { areas: [4], pivot: [980, 640], on: "krake", deep: -16, thick: 44 }, a5: { areas: [5], pivot: [935, 665], on: "krake", deep: -8, thick: 44 }, a6: { areas: [6], pivot: [850, 690], on: "krake", deep: -2, thick: 44 },
    kopf: { areas: [7, 8, 9, 10, 11, 12, 13, 14], ink: [0], pivot: [800, 690], on: "krake", deep: 14, thick: 110 },
    pupL: { dark: 0, pivot: [700, 445], on: "kopf", deep: 4, thick: 116 }, pupR: { dark: 1, pivot: [900, 445], on: "kopf", deep: 4, thick: 116 },
    b1: { areas: [15], pivot: [180, 330], kind: "sky", thick: 30 }, b2: { areas: [16], pivot: [260, 200], kind: "sky", thick: 30 }, b3: { areas: [17], pivot: [1410, 300], kind: "sky", thick: 30 }, b4: { areas: [18], pivot: [1330, 170], kind: "sky", thick: 30 }, b5: { areas: [19], pivot: [1450, 160], kind: "sky", thick: 30 },
  },
  setup(st: Theater) {
    const kit = st.get("krake"), head = st.get("kopf"), pups = [st.get("pupL"), st.get("pupR")], jobs = new Jobs(), edge = () => st.half(0);
    const TIPS: P2[] = [[235, 560], [290, 880], [560, 1020], [1365, 560], [1310, 880], [1040, 1020]];
    const arms: Arm[] = TIPS.map((tip, i) => ({ t: st.get(`a${i + 1}`), tip, to: 0, len: 1, ball: null, held: false }));
    const balls: Bubble[] = [44, 28, 48, 26, 20].map((r, i) => ({ t: st.get(`b${i + 1}`), r, arm: null, busy: false, free: true, wait: 0 })), big = balls[2], size = 1.05;
    kit.grab = true; kit.reach = 420; kit.s = S; kit.x = 0; kit.y = GROUND + 25; kit.z = -20; kit.upright = false;
    for (const a of arms) { a.t.grab = a.t.handle = true; a.t.reach = 90; }
    balls.forEach((b, i) => { b.t.s = size; b.t.grab = true; b.t.upright = false; b.t.reach = 75; b.t.x = edge() * [-0.72, -0.6, 0.72, 0.6, 0.8][i]; b.t.y = mix(GROUND, st.ceiling(0), [0.55, 0.82, 0.5, 0.8, 0.9][i]); b.t.z = 40; });
    /** naughty: der Arm, der alles zerplatzen lässt. look: wohin sie schaut. */
    const rogue = arms[3]; let look: { x: number; y: number } | null = null, sway = 1, bow = 0, film = true, shakes: Arm | null = null, sulk = 0;
    /** Spitze eines Arms auf der Bühne */
    const end = (a: Arm) => st.point(a.t, a.tip);
    const seat = (a: Arm, b: Bubble) => { const p = end(a), up = b.r * b.t.s + 26 * S; return { x: p.x, y: p.y + up, z: p.z + 40 }; };
    /** So weit muss er sich drehen, um dorthin zu zeigen */
    const aimAt = (a: Arm, p: { x: number; y: number }) => { const o = st.point(kit, a.t.home), d = atan2(a.t.home[1] - a.tip[1], a.tip[0] - a.t.home[0]), w = atan2(p.y - o.y, p.x - o.x) - d; return atan2(sin(w), Math.cos(w)); };
    function put(b: Bubble, a: Arm): void { if (b.arm) b.arm.ball = null; b.arm = a; a.ball = b; b.free = false; b.busy = false; a.t.plop(2); b.t.plop(3); }
    function* pass(b: Bubble, a: Arm, h = 190, s = 0.72): Act {
      if (b.t.grip || b.t.hidden) return;
      if (b.arm) b.arm.ball = null; b.arm = null; b.busy = true; b.free = false; a.ball = b;
      const { x, y, z } = b.t; sound.blip("plop", balls.indexOf(b));
      yield* st.tween(s, (k, u) => { if (b.t.grip || b.t.hidden) return; const p = seat(a, b); b.t.x = mix(x, p.x, k); b.t.y = mix(y, p.y, k) + sin(u * PI) * h; b.t.z = mix(z, p.z, k); });
      b.busy = false; if (b.t.grip || b.t.hidden) { if (a.ball === b) a.ball = null; } else put(b, a);
    }
    /** Plopp! Nach einer Weile steigt eine neue auf. */
    function* burst(b: Bubble, back = 2.4): Act {
      b.busy = true; if (b.arm) { b.arm.ball = null; b.arm = null; }
      yield* st.tween(0.09, (k) => { b.t.s = size * (1 + k * 0.5); st.sheer(b.t, 1 - k * 0.7); });
      b.t.hidden = true; sound.blip("plop", 6); st.sheer(b.t, 1); b.t.s = size;
      yield* st.wait(back); rise(b);
    }
    function rise(b: Bubble): void { b.t.hidden = false; b.t.s = size; b.t.x = (Math.random() < 0.5 ? -1 : 1) * edge() * (0.5 + Math.random() * 0.3); b.t.y = GROUND - 40; b.t.z = 50; b.busy = false; b.free = true; b.wait = 0; }
    /** Alle Arme werfen im Kreis */
    function* juggle(rounds: number): Act {
      const order = [0, 1, 2, 5, 4, 3];
      for (let n = 0; n < rounds; n++) {
        for (const b of balls) if (!b.t.grip && !b.t.hidden && !b.busy && !b.free) { const i = order.indexOf(arms.indexOf(b.arm!)), a = arms[order[(i + 1) % 6]]; jobs.add(pass(b, a, 250 + b.r * 3.5)); }
        yield* st.wait(0.78);
      }
    }
    function* poke(a: Arm, b: Bubble): Act { const o = a.to; for (let n = 0; n < 0.3; n += st.dt) { a.to = aimAt(a, b.t); a.len = 1.12; yield; } jobs.add(burst(b)); yield* st.wait(0.12); a.to = o; a.len = 1; }

    return {
      lead: kit,
      *film() {
        for (const [i, a] of [0, 2, 1, 5, 4].entries()) jobs.add(pass(balls[i], arms[a], 90, 0.7));
        yield* st.wait(0.85);
        yield* juggle(3);
        // Plopp. Wer war das?
        const near = (not: Bubble[] = []) => balls.filter((b) => !b.t.hidden && !b.t.grip && !b.busy && b !== big && !not.includes(b))[0];
        let b = near(); if (b) yield* poke(rogue, b);
        sway = 0.2; look = { x: 0, y: st.ceiling(0) }; yield* st.wait(0.75);
        sway = 1; look = null; yield* juggle(1);
        b = near(); if (b) yield* poke(rogue, b);
        // Der hier tut, als wäre nichts
        sway = 0.1; rogue.to = 0.25; yield* st.wait(0.35);
        look = end(rogue); head.plop(2); sound.blip("sniff"); yield* st.wait(0.9);
        jobs.add(st.tween(0.7, (k) => { sulk = k; })); yield* st.wait(1);
        // Ach komm her
        for (const a of arms) if (a !== rogue) { a.to = aimAt(a, end(rogue)) * 0.55; a.len = 1.08; }
        sound.blip("purr"); yield* st.wait(1.15);
        for (const a of arms) { a.to = 0; a.len = 1; }
        jobs.add(st.tween(0.5, (k) => { sulk = 1 - k; }));
        if (big.t.hidden) rise(big);
        if (!big.t.grip) { if (rogue.ball && rogue.ball !== big) { rogue.ball.free = true; rogue.ball.arm = null; rogue.ball = null; } yield* pass(big, rogue, 260, 0.9); sound.blip("chime", 4); }
        look = end(rogue); rogue.to = -0.25; yield* st.wait(0.3); rogue.t.plop(4); rogue.to = 0.1; yield* st.wait(0.5);
        look = null; sway = 1; film = false;
      },
      update(dt) {
        jobs.run();
        const pulled = st.pull?.t, aim = pulled && arms.find((a) => a.t === pulled), p = aim ? st.aim(0) : null;
        arms.forEach((a, i) => {
          const t = a.t, s = i < 3 ? 1 : -1, curl = a === rogue ? sulk : 0;
          let to = a.to - s * [0.2, 0.75, 0.6][i % 3] * (1 - curl) + sin(st.t * 2.1 + i * 1.3) * 0.09 * sway + curl * -0.55, len = a.len * (1 - curl * 0.3);
          if (aim === a && p) { to = lim(aimAt(a, p), -1.7, 1.7); const o = st.point(kit, t.home); len = lim(hypot(p.x - o.x, p.y - o.y) / (hypot(a.tip[0] - t.home[0], a.tip[1] - t.home[1]) * S), 0.7, 1.35); if (!a.held) { a.held = true; } }
          else if (a.held) { a.held = false; }
          if (kit.grip) to += s * sin(st.t * 13 + i) * 0.3;
          if (bow) to += s * bow * 0.35;
          t.r += (to - t.r) * min(1, dt * (aim === a ? 22 : 9)); t.s += (len - t.s) * min(1, dt * 10);
        });
        // Wer eine Hand hält, schüttelt sie
        if (aim && !shakes) { shakes = aim; }
        if (!aim) shakes = null;
        if (shakes && p && st.finger === null) head.r += sin(st.t * 15) * 0.004;
        for (const b of balls) {
          const t = b.t;
          if (t.grip || t.hidden) { if (b.arm) { b.arm.ball = null; b.arm = null; } b.free = true; b.wait = 0; continue; }
          if (b.busy) continue;
          if (b.arm) { const q = seat(b.arm, b), k = min(1, dt * 20); t.x += (q.x - t.x) * k; t.y += (q.y - t.y) * k; t.z += (q.z - t.z) * k; }
          else { b.wait += dt; t.y += (sin(st.t * 1.4 + b.r) * 14 + (t.y < GROUND + 330 ? 70 : t.y > st.ceiling(0) - 130 ? -50 : 0)) * dt; t.x = lim(t.x + sin(st.t * 0.9 + b.r) * 10 * dt, -edge() + 60, edge() - 60); }
          t.stretch = sin(st.t * 3 + b.r) * 0.025;
        }
        const held = balls.find((b) => b.t.grip), at = held?.t ?? (p ? { x: p.x, y: p.y } : look) ?? balls.find((b) => b.busy && !b.t.hidden)?.t, c = st.point(head, [800, 440]), dx = at ? at.x - c.x : 0, dy = at ? at.y - c.y : -40, d = hypot(dx, dy) || 1, k = min(1, dt * 10);
        for (const q of pups) { q.x += (q.spot.x + dx / d * 24 * min(1, d / 100) - q.x) * k; q.y += (q.spot.y + dy / d * 26 * min(1, d / 100) - q.y) * k; }
        head.r += ((at ? lim(-dx / 900, -0.13, 0.13) : 0) + sin(st.t * 1.3) * 0.02 - head.r) * min(1, dt * 5); head.lift = sin(st.t * 2.1) * 6 - bow * 60; head.stretch = bow * 0.12;
        if (!kit.grip && kit.mode === "rest") { kit.z += (-20 - kit.z) * min(1, dt * 5); kit.r += (0 - kit.r) * min(1, dt * 6); }
      },
      watch() {
        if (film || jobs.busy) return null;
        // Was lose schwebt, holt sich ein freier Arm
        const b = balls.find((u) => u.free && !u.t.grip && !u.t.hidden && u.wait > 1.6), a = b && arms.filter((u) => !u.ball && !u.held).sort((u, v) => hypot(end(u).x - b.t.x, end(u).y - b.t.y) - hypot(end(v).x - b.t.x, end(v).y - b.t.y))[0];
        if (b && a) jobs.add(pass(b, a, 60, 0.7));
        return null;
      },
      *idle() { film = false; sway = 1; yield* juggle(4); },
      taken(t) { film = false; look = null; sulk = 0; sway = 1; for (const a of arms) { a.to = 0; a.len = 1; } void t; },
      drop(t) {
        const b = balls.find((u) => u.t === t);
        if (!b) return false;
        const a = arms.filter((u) => hypot(end(u).x - t.x, end(u).y - t.y) < 120).sort((u, v) => hypot(end(u).x - t.x, end(u).y - t.y) - hypot(end(v).x - t.x, end(v).y - t.y))[0];
        b.free = true; b.wait = 0;
        if (a) { const old = a.ball; put(b, a); sound.blip("plop", 3); if (old && old !== b) { const next = arms[(arms.indexOf(a) + 1) % 6]; jobs.add(pass(old, next, 180)); if (next.ball && next.ball !== old) next.ball.free = true; } }
        return true;
      },
      landed: () => sound.blip("plop"),
      tap(t) {
        const b = balls.find((u) => u.t === t);
        if (b) { jobs.add(burst(b, 1.6)); return; }
        const a = arms.find((u) => u.t === t || u.t === st.touched);
        // Angetippter Arm gibt die Hand, angetippter Kopf verbeugt sich
        if (a) return (function* (): Act { sound.blip("boing"); for (let n = 0; n < 0.9; n += st.dt) { a.to = sin(n * 24) * 0.22; yield; } a.to = 0; })();
        return (function* (): Act { sound.blip("plop"); yield* st.tween(0.4, (k) => { bow = k; }); yield* st.wait(0.35); yield* st.tween(0.35, (k) => { bow = 1 - k; }); bow = 0; head.plop(3); })();
      },
    };
  },
};
