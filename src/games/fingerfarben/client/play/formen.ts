// client/play/formen.ts — Was man bauen kann: Aus einem Haufen Formen wird jemand, der winkt und losläuft
import * as sound from "../sound";
import { GROUND, Jobs, mix } from "./kit";
import type { Act, Script } from "./script";
import type { Theater } from "./theater";
import type { Thing } from "./thing";

const { sin, cos, abs, min, max, hypot, PI } = Math, S = 0.46;
type Kind = "rollt" | "läuft" | "rad" | "rutscht" | "hüpft";
type Shape = { t: Thing; r: number; kind: Kind };
export const formen: Script = {
  scale: S,
  land: { ridge: -1, floor: -1, band: [700, 1150] },
  pieces: {
    kreis: { areas: [0, 1, 2], pivot: [300, 310], thick: 80 }, quadrat: { areas: [3, 4], pivot: [800, 310], thick: 80 }, stern: { areas: [5, 6], pivot: [1300, 330], thick: 70 },
    dreieck: { areas: [7, 8], pivot: [300, 900], thick: 80 }, herz: { areas: [9, 10], pivot: [800, 860], thick: 70 }, blume: { areas: [11, 12, 13, 14, 15, 16, 17], pivot: [1300, 860], thick: 60 },
  },
  setup(st: Theater) {
    const jobs = new Jobs(), edge = () => st.half(0), K = S * min(1, edge() / 560), LOW = GROUND;
    const shape = (n: string, r: number, kind: Kind, x: number, y: number): Shape => { const t = st.get(n); t.grab = t.peel = true; t.upright = false; t.rest = r; t.reach = r; t.s = K; t.bounce = 0.3; t.x = edge() * x; t.y = y; t.z = 0; return { t, r, kind }; };
    const ring = shape("kreis", 200, "rollt", -0.62, 200), block = shape("quadrat", 200, "läuft", 0.02, 210), star = shape("stern", 188, "rad", 0.64, 200), cone = shape("dreieck", 160, "rutscht", -0.6, -210), heart = shape("herz", 205, "hüpft", 0, -190), daisy = shape("blume", 215, "rollt", 0.62, -200), all = [ring, block, star, cone, heart, daisy];
    const of = (t: Thing) => all.find((q) => q.t === t)!, floor = (q: Shape) => LOW + q.r * K;
    const kids = (t: Thing) => all.filter((q) => q.t !== t && q.t.root === t);
    /** Alles unter dieser Form liegt auf dem Boden: wie tief die Figur reicht */
    const deep = (root: Shape) => { let d = root.r * K; for (const q of kids(root.t)) { const p = st.point(q.t, q.t.home); d = max(d, root.t.y - p.y + q.r * K * 0.9); } return d; };
    let film = true, mover: Shape | null = null, left = 0, way = 1, step = 0, wave = 0, home = true;
    /** Kleben, wo es ist, und so gedreht, wie es ist */
    function glue(a: Shape, b: Shape): void {
      const { t } = a, r = t.r, turn = (() => { let s = 0; for (let q: Thing | null = b.t; q; q = q.parent) s += q.r; return s; })();
      const own = kids(t).map((q) => q); st.stick(t, b.t); t.s = 1; t.r = r - turn; t.z = 24 + own.length; t.upright = false; t.plop(4); b.t.root.plop(2); sound.blip("plop", all.indexOf(a));
    }
    const fall = (q: Shape, vx = 0) => { q.t.mode = "fall"; q.t.vx = vx; q.t.vy = 0; };
    const ready = (q: Shape) => !q.t.grip && !q.t.parent;
    /** An eine Stelle der Figur setzen */
    function* join(a: Shape, b: Shape, x: number, y: number, r: number, secs = 0.5, h = 150, z = 24): Act {
      if (!ready(a) || b.t.grip) return;
      const t = a.t, { x: x0, y: y0, r: r0 } = t; t.mode = "rest"; sound.blip("boing");
      yield* st.tween(secs, (k, u) => { if (t.grip) return; const p = st.point(b.t, [b.t.home[0] + x, b.t.home[1] - y]); t.x = mix(x0, p.x, k); t.y = mix(y0, p.y, k) + sin(u * PI) * h; t.r = mix(r0, r, k); });
      if (!ready(a)) return; glue(a, b); t.x = x; t.y = y; t.r = r; t.z = z;
    }
    /** Los geht es, je nachdem, was unten ist */
    function go(q: Shape, secs = 4): void { mover = q; left = secs; way = q.t.x > 0 ? -1 : 1; step = 0; sound.blip("chime", 2); }

    return {
      lead: block.t,
      *film() {
        // Jeder kommt auf seine Art herunter
        for (const q of [heart, daisy, cone]) fall(q); yield* st.wait(0.35); for (const q of [ring, star, block]) { fall(q); yield* st.wait(0.12); }
        yield* st.wait(0.75);
        const spin = (q: Shape, to: number, secs: number): Act => { const x = q.t.x, r = q.t.r; return st.tween(secs, (k) => { if (!ready(q)) return; q.t.x = mix(x, to, k); q.t.y = floor(q); q.t.r = r - (q.t.x - x) / (q.r * K); }); };
        jobs.add(spin(ring, -200, 1.1)); jobs.add(spin(star, 235, 1.15)); yield* st.wait(0.15);
        jobs.add((function* (): Act { const x = cone.t.x; yield* st.tween(1, (k) => { if (ready(cone)) { cone.t.x = mix(x, -430, k); cone.t.r = sin(k * 9) * 0.05; } }); })());
        // Das Quadrat kippt über die Kante
        for (let i = 0; i < 2; i++) { const d = i ? 1 : -1, x = block.t.x; yield* st.tween(0.42, (k) => { if (!ready(block)) return; const a = k * PI / 2; block.t.r = -d * a; block.t.x = x + d * (200 * K - Math.SQRT2 * 200 * K * cos(a + PI / 4)) ; block.t.y = LOW + Math.SQRT2 * 200 * K * sin(a + PI / 4); }); if (ready(block)) { block.t.r = 0; block.t.x = x + d * 400 * K; } block.t.plop(3); sound.blip("thud"); yield* st.wait(0.12); }
        while (jobs.busy) yield;
        // Rums! Alle auf einen Haufen.
        st.shake(0.5); sound.blip("thud"); for (const q of all) if (ready(q)) { q.t.plop(4); q.t.mode = "fall"; q.t.vy = 620 + q.r; q.t.vx = -q.t.x * 0.5; }
        yield* st.wait(0.3); home = false;
        for (const q of all) if (ready(q) && q !== block) q.t.mode = "rest";
        if (ready(block)) { block.t.mode = "rest"; const { x, y } = block.t; yield* st.tween(0.25, (k) => { if (ready(block)) { block.t.x = mix(x, 0, k); block.t.y = mix(y, floor(block), k); block.t.r = 0; } }); }
        jobs.add(join(ring, block, 0, 345, 0, 0.42, 40)); yield* st.wait(0.12); jobs.add(join(heart, block, 0, -5, 0, 0.5, 60, 34)); yield* st.wait(0.1); jobs.add(join(star, block, 330, 150, 0, 0.5, 90)); yield* st.wait(0.08); jobs.add(join(daisy, block, -335, 120, 0, 0.55, 90)); yield* st.wait(0.15); yield* join(cone, block, 0, 620, 0, 0.6, 160, 30);
        while (jobs.busy) yield;
        // Da schau her, das ist ja jemand!
        yield* st.wait(0.45); block.t.plop(-4); sound.blip("chime", 3); yield* st.wait(0.25); wave = 1; yield* st.wait(1.5); wave = 0; yield* st.wait(0.15);
        go(block, 5.2); while (mover) yield; film = false;
      },
      update(dt) {
        jobs.run();
        for (const q of all) {
          const t = q.t;
          if (t.parent) { const base = t === star.t && wave ? sin(st.t * 12) * 0.3 * wave : 0; if (t === star.t) t.lift = wave * abs(sin(st.t * 6)) * 40; t.stretch = base * 0.1; if (wave && t === star.t) t.r = base; continue; }
          if (home && film && t.mode === "rest") t.lift = sin(st.t * 2 + q.r) * 4; else if (!mover || mover !== q) t.lift = 0;
        }
        if (!mover) return;
        const q = mover, t = q.t;
        if (t.grip || t.parent) { mover = null; return; }
        left -= dt; step += dt * 8; const wide = edge() - 210, d = deep(q);
        if (t.x * way > wide) { way = -way; t.plop(3); sound.blip("plop"); }
        const v = q.kind === "läuft" ? 150 : q.kind === "hüpft" ? 190 : q.kind === "rutscht" ? 260 : 230, dx = v * way * min(1, left * 2) * dt; t.x += dx;
        if (q.kind === "rollt" || q.kind === "rad") { t.r -= dx / (q.r * K); t.y += (LOW + deep(q) - t.y) * min(1, dt * 16); if (q.kind === "rad") t.lift = abs(sin(t.r * 2.5)) * 14; }
        else { t.y += (LOW + d - t.y) * min(1, dt * 14); if (q.kind === "läuft") { t.r = sin(step) * 0.085; t.lift = abs(sin(step)) * 22; } else if (q.kind === "hüpft") { t.lift = abs(sin(step * 0.75)) * 75; t.r = sin(step * 0.75) * 0.06; } else t.r = -way * 0.07 + sin(step * 2) * 0.015; }
        if (left <= 0) { mover = null; t.lift = 0; if (q.kind === "läuft" || q.kind === "hüpft" || q.kind === "rutscht") jobs.add((function* (): Act { const r = t.r; yield* st.tween(0.2, (k) => { if (!t.grip) t.r = r * (1 - k); }); t.plop(2); })()); else if (kids(t).length) jobs.add((function* (): Act { const r = t.r, to = Math.round(r / (PI * 2)) * PI * 2; yield* st.tween(0.7, (k) => { if (t.grip || t.parent) return; t.r = mix(r, to, k); t.y = LOW + deep(q); }); })()); }
      },
      watch: () => null,
      *idle() { const roots = all.filter((q) => !q.t.parent), q = roots.sort((a, b) => kids(b.t).length - kids(a.t).length)[0]; wave = star.t.parent ? 1 : 0; yield* st.wait(0.9); wave = 0; go(q, 3.5); while (mover) yield; },
      taken() {
        film = false; home = false; wave = 0; mover = null;
        // Was jetzt nirgends mehr anliegt, fällt herunter
        for (const root of all) {
          const list = kids(root.t); if (!list.length || root.t.parent) continue;
          const at = new Map([root, ...list].map((q) => [q, st.point(q.t, q.t.home)] as const)), held = new Set<Shape>([root]);
          for (const b of held) for (const q of list) { const p = at.get(q)!, o = at.get(b)!; if (!held.has(q) && hypot(p.x - o.x, p.y - o.y) < (q.r + b.r) * K + 20) held.add(q); }
          for (const q of list) if (!held.has(q)) { const near = list.find((b) => b !== q && !held.has(b) && q.t.parent === b.t); if (!near) { st.loosen(q.t); q.t.upright = false; fall(q); } }
        }
      },
      drop(t) {
        const a = of(t); let best: Shape | null = null, gap = 1e9;
        for (const b of all) { if (b === a || b.t.root === t) continue; const p = st.point(b.t, b.t.home), d = hypot(p.x - t.x, p.y - t.y) - (a.r + b.r) * K; if (d < gap) { gap = d; best = b; } }
        // Berühren sie sich, kleben sie aneinander. Wer unten ist, trägt.
        if (best && gap < 14) {
          const root = of(best.t.root), lower = t.y < root.t.y - 60 && best === root && !kids(t).length;
          if (lower) { t.mode = "rest"; glue(root, a); } else glue(a, best);
          const r = lower ? a : root; jobs.add((function* (): Act { yield* st.wait(0.55); if (!r.t.grip && !r.t.parent) { const y = r.t.y; yield* st.tween(0.18, (k) => { r.t.y = mix(y, LOW + deep(r), k * k); }); r.t.plop(2); go(r, 2.6 + kids(r.t).length * 0.5); } })());
          return true;
        }
        return false;
      },
      floor: (t) => { const q = all.find((u) => u.t === t); return q ? LOW + (kids(t).length ? deep(q) : q.r * K) : undefined; },
      landed(t) { sound.blip("thud"); const q = of(t); if (!film && !kids(t).length && abs(t.vx) < 5) { const r = t.r, n = q.kind === "rollt" ? 0 : PI * 2; if (n) jobs.add(st.tween(0.3, (k) => { if (!t.grip && !t.parent) t.r = mix(r, Math.round(r / n) * n, k); })); } },
      tap(t) { const q = of(t.root); if (st.touched && st.touched !== t.root) st.touched.plop(5); go(q, kids(q.t).length ? 4 : 2.2); },
    };
  },
};
