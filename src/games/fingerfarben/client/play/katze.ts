// client/play/katze.ts — Wo ist der Ball? Die Katze sucht überall, nur nicht auf dem eigenen Kopf
import * as sound from "../sound";
import { GROUND, Jobs, lim, mix, stand } from "./kit";
import type { Act, Script } from "./script";
import type { Theater } from "./theater";
import type { Thing } from "./thing";

const { sin, abs, PI, min, max } = Math;
export const katze: Script = {
  scale: 0.52,
  land: { ridge: 0, floor: 0, band: [1012, 1188] },
  pieces: {
    katze: { pivot: [800, 1135], kind: "walk" },
    schwanz: { areas: [1], pivot: [1045, 925], on: "katze", deep: -46, thick: 36 },
    rumpf: { areas: [2, 3], pivot: [800, 1080], on: "katze", thick: 60 },
    kopf: { areas: [4, 5, 6, 7, 8, 9, 12], ink: [0], pivot: [800, 720], on: "katze", deep: 26, thick: 76 },
    bart: { line: 1, pivot: [800, 600], on: "kopf", deep: 42, thick: 6 },
    augeL: { areas: [10], pivot: [650, 460], on: "kopf", thick: 84 }, augeR: { areas: [11], pivot: [950, 460], on: "kopf", thick: 84 },
    pupL: { dark: 0, pivot: [655, 468], on: "kopf", thick: 92 }, pupR: { dark: 1, pivot: [945, 468], on: "kopf", thick: 92 },
    pfoteL: { areas: [13], ink: [2], pivot: [660, 1130], on: "katze", deep: 62, thick: 48 }, pfoteR: { areas: [14], ink: [2], pivot: [940, 1130], on: "katze", deep: 62, thick: 48 },
    ball: { areas: [15, 16], pivot: [250, 990], thick: 110 },
  },
  setup(st: Theater) {
    const cat = st.get("katze"), body = st.get("rumpf"), head = st.get("kopf"), tail = st.get("schwanz"), ball = st.get("ball"), eyes = ["augeL", "augeR"].map((n) => st.get(n)), pups = ["pupL", "pupR"].map((n) => st.get(n)), paws = ["pfoteL", "pfoteR"].map((n) => st.get(n)), jobs = new Jobs();
    cat.grab = ball.grab = ball.peel = true; cat.reach = 480;
    ball.rest = ball.round = 120; ball.upright = false; ball.bounce = 0.5; ball.s = 0.42;
    stand(cat, 0, -60); stand(ball, -st.half(160) * 0.72, 160);
    /** Wohin sie schaut (null: dem Ball nach), wie weit die Augen offen sind, wohin der Kopf will */
    let gaze: [number, number] | null = null, open = 1, nod = 0, wag = 0.25, onHead = 0, tired = false, cool = 0;
    const top = () => st.point(head, [800, 118]), lap = () => st.point(cat, [800, 1010]);
    const held = () => Boolean(ball.grip), edge = () => st.half(0) - 230;

    function put(): void { st.stick(ball, head); ball.s = 0.42 / 0.52; ball.x = 0; ball.y = 720 - 118; ball.z = 0; ball.r = 0; head.plop(3); cat.plop(1.5); onHead = 0.01; sound.blip("plop"); }
    /** Ducken, mit dem Po wackeln, springen */
    function* pounce(miss: boolean): Act {
      tired = false;
      yield* st.tween(0.3, (k) => { cat.stretch = 0.2 * k; nod = -0.02; });
      wag = 1;
      yield* st.tween(0.75, (_, a) => { body.r = sin(a * PI * 7) * 0.075; cat.r = sin(a * PI * 7) * 0.02; });
      body.r = 0;
      const x0 = cat.x, z0 = cat.z;
      const to = () => lim(ball.x, -edge(), edge());
      sound.blip("boing");
      yield* st.tween(0.5, (k, a) => { cat.x = mix(x0, to(), k); cat.z = mix(z0, min(60, ball.z - 130), k); cat.lift = sin(a * PI) * 230; cat.stretch = a < 0.2 ? 0.2 - a * 1.6 : -0.12 * (1 - a); for (const p of paws) p.r = -sin(a * PI) * 0.5 * (p === paws[0] ? 1 : -1); });
      cat.lift = cat.stretch = 0; cat.plop(3.5); wag = 0.3; sound.blip("thud");
      if (held() || ball.parent) return;
      if (miss) {
        // Der Ball flutscht weg, hoch hinaus
        ball.mode = "rest";
        yield* st.fly(ball, () => ({ x: cat.x + 20, y: st.ceiling(0) + 190, z: 0 }), 0.5, 40, -5);
      } else { ball.vx = (ball.x < 0 ? 1 : -1) * (380 + Math.random() * 260); ball.vy = 620; ball.mode = "fall"; }
    }
    /** Links, rechts, unter den Pfoten. Währenddessen landet er weich auf dem Kopf. */
    function* search(): Act {
      for (const s of [-1, 1]) { gaze = [s, 0]; yield* st.tween(0.25, (k) => { nod = mix(nod, s * 0.11, k); }); yield* st.wait(0.35); }
      gaze = [0, -1];
      yield* st.tween(0.3, (k) => { nod = mix(nod, 0, k); cat.stretch = 0.1 * k; });
      for (const p of paws) { yield* st.tween(0.4, (_, a) => { p.lift = sin(a * PI) * 85; p.r = sin(a * PI) * (p === paws[0] ? 0.35 : -0.35); }); p.lift = p.r = 0; }
      yield* st.tween(0.2, (k) => { cat.stretch = 0.1 * (1 - k); });
      if (!ball.parent && !held()) { ball.x = top().x; yield* st.fly(ball, () => top(), 0.55, 0); if (!held()) put(); }
      if (ball.parent !== head) { gaze = null; return; }
      // Da war doch was
      yield* st.wait(0.45);
      gaze = [0, 1];
      yield* st.wait(0.8);
      yield* tip();
    }
    /** Kopf neigen: Er rollt herunter in die Pfoten */
    function* tip(): Act {
      if (ball.parent !== head) return;
      yield* st.tween(0.35, (k) => { nod = 0.24 * k; });
      if (ball.parent !== head) return;
      st.loosen(ball); ball.upright = false;
      gaze = null;
      jobs.add(st.tween(0.4, (k) => { nod = 0.24 * (1 - k); }));
      yield* st.fly(ball, () => { const p = lap(); return { x: p.x, y: GROUND + ball.rest * ball.s, z: p.z + 110 }; }, 0.6, 60, 4);
      ball.vx = 0; onHead = 0; cat.plop(1.5); sound.blip("plop", 2);
    }
    function* cuddle(): Act {
      tired = true; gaze = null; sound.blip("purr");
      yield* st.tween(0.8, (k) => { tail.r = 0.5 * k; tail.stretch = 0.1 * k; for (const p of paws) p.x = p.spot.x + (p === paws[0] ? 38 : -38) * k; cat.stretch = 0.05 * k; });
      yield* st.tween(0.7, (k) => { open = 1 - k; nod = 0.07 * k; });
    }
    function wake(): void {
      if (!tired) return;
      tired = false;
      jobs.add((function* (): Act { const t = tail.r, s = tail.stretch; yield* st.tween(0.3, (k) => { open = k; nod = mix(nod, 0, k); tail.r = t * (1 - k); tail.stretch = s * (1 - k); cat.stretch = 0; for (const p of paws) p.x = mix(p.x, p.spot.x, k); }); })());
    }

    return {
      lead: cat,
      *film() {
        // Er rollt ganz langsam vorbei, nur die Augen gehen mit
        const end = st.half(160) * 0.62, v = (end - ball.x) / 2.4;
        for (let a = 0; a < 2.4 && !held(); a += st.dt) { ball.x += v * st.dt; ball.r -= v * st.dt / (120 * 0.42); yield; }
        yield* st.wait(0.25);
        if (!held()) yield* pounce(true);
        yield* st.wait(0.25);
        if (!held()) yield* search();
        if (!held() && !ball.parent) yield* cuddle();
      },
      update(dt) {
        jobs.run();
        cool = max(0, cool - dt);
        if (held()) wake();
        // Augen und Kopf folgen dem Ball
        const c = st.point(head, [800, 460]), b = ball.parent === head ? { x: c.x, y: c.y + 300 } : ball, d = Math.hypot(b.x - c.x, b.y - c.y) || 1, look: [number, number] = gaze ?? [lim((b.x - c.x) / 260, -1, 1), lim((b.y - c.y) / 260, -1, 1)], q = min(1, dt * 12);
        for (const p of pups) { p.x += (p.spot.x + look[0] * 24 - p.x) * q; p.y += (p.spot.y + look[1] * 20 - p.y) * q; p.wy += (max(0.1, open) - p.wy) * q; p.wx += ((cat.stretch > 0.15 ? 1.45 : 1) - p.wx) * q; }
        for (const e of eyes) e.wy += (max(0.12, open) - e.wy) * q;
        head.r += (nod - (gaze || tired || !held() ? 0 : lim((b.x - c.x) / d * 0.14, -0.14, 0.14)) - head.r) * min(1, dt * 9);
        if (ball.parent === head) { onHead += dt; head.r += sin(st.t * 3.3) * 0.0035; ball.r = sin(st.t * 3.3) * 0.12; }
        if (!tired) tail.r += (sin(st.t * (wag > 0.5 ? 13 : 2.1)) * wag * 0.32 - tail.r) * min(1, dt * 8);
        if (cat.grip || cat.mode !== "rest") { wake(); for (const [i, p] of paws.entries()) p.r = sin(st.t * 12 + i * 2) * 0.35; } else if (!cat.lift) for (const p of paws) p.r *= 1 - min(1, dt * 8);
        if (tired) cat.sq = sin(st.t * 1.8) * 0.012;
      },
      watch() {
        if (jobs.busy || held() || cool) return null;
        // Auf dem Kopf balanciert sie ganz vorsichtig, irgendwann kullert er herunter
        if (ball.parent === head) return onHead > 6 ? (function* () { gaze = null; yield* tip(); cool = 2; })() : null;
        if (ball.parent) return null;
        if (!tired && ball.mode === "rest") { cool = 2.5; const near = abs(ball.x - cat.x) < 90; return near ? cuddle() : (function* (): Act { const miss = Math.random() < 0.35; yield* pounce(miss); if (miss && !held()) yield* search(); })(); }
        return null;
      },
      *idle() {
        if (ball.parent === head) return;
        if (tired) { yield* st.tween(0.5, (_, a) => { open = sin(a * PI); }); open = 0; return; }
        ball.sway(1); wag = 1; yield* st.wait(0.8); wag = 0.25;
      },
      drop(t: Thing) {
        if (t !== ball) return false;
        cool = 0.9;
        const p = top();
        if (abs(ball.x - p.x) < 130 && ball.y > p.y - 110 && ball.y < p.y + 260) { gaze = [0, 1]; put(); return true; }
        gaze = null;
        return false;
      },
      taken(t) { if (t === ball) { ball.upright = false; onHead = 0; gaze = null; nod = 0; wake(); } },
      tap(t) {
        if (t === cat) { wake(); sound.blip("purr"); return (function* () { yield* st.tween(0.25, (k) => { open = 1 - k; }); yield* st.wait(0.5); yield* st.tween(0.2, (k) => { open = k; }); yield* st.hop(cat, 60, 0.35); })(); }
        ball.vx = (ball.x < cat.x ? 1 : -1) * 420; ball.vy = 700; cool = 1.5;
      },
    };
  },
};
