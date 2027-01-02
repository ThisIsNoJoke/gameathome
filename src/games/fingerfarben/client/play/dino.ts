// client/play/dino.ts — Das große Niesen: Das Blatt kitzelt, und alle Punkte fliegen davon
import * as sound from "../sound";
import type { Act, Script } from "./script";
import { GROUND, lim, mix, type Theater } from "./theater";
import type { Thing } from "./thing";

const { sin, PI, abs, max, min } = Math;
const SPOTS = ["p1", "p2", "p3"];
/** Dasselbe Blatt noch einmal, weiter weg oder näher: [Seite, Tiefe, Größe] */
const GROVE: [number, number, number][] = [[-0.42, -560, 0.95], [0.5, -600, 0.8], [0.72, -430, 1.15], [1.0, -170, 1.5]];

export const dino: Script = {
  scale: 0.6,
  land: { ridge: 1, floor: 1, band: [1010, 1186] },
  pieces: {
    sonne: { areas: [0], part: "first", pivot: [1330, 210], kind: "sky" },
    strahlen: { areas: [0], part: "rest", pivot: [1330, 210], on: "sonne", thick: 30, step: 5 },
    dino: { pivot: [790, 1088], kind: "walk" },
    hl: { areas: [7], pivot: [680, 852], on: "dino", deep: -60, thick: 44 }, hr: { areas: [8], pivot: [1040, 852], on: "dino", deep: -60, thick: 44 },
    rumpf: { areas: [2, 3, 4, 5, 6, 9, 10, 16], ink: [0], black: [0, 1], pivot: [750, 860], on: "dino", thick: 64 },
    vl: { areas: [11], ink: [2], pivot: [565, 862], on: "dino", deep: 60, thick: 44 }, vr: { areas: [12], ink: [3], pivot: [925, 872], on: "dino", deep: 60, thick: 44 },
    p1: { areas: [13], pivot: [720, 650], on: "rumpf", thick: 80 }, p2: { areas: [14], pivot: [870, 620], on: "rumpf", thick: 80 }, p3: { areas: [15], pivot: [1010, 690], on: "rumpf", thick: 80 },
    blatt: { areas: [17], ink: [1], pivot: [210, 1130], kind: "plant", thick: 44 },
  },
  setup(st: Theater) {
    const d = st.get("dino"), body = st.get("rumpf"), sun = st.get("sonne"), rays = st.get("strahlen"), legs = ["vl", "hr", "vr", "hl"].map((n) => st.get(n)), spots = SPOTS.map((n) => st.get(n));
    const leaf = st.get("blatt"), leaves = [leaf];
    /** Was nebenher läuft */
    const jobs: Act[] = [];
    d.grab = true; d.reach = 560; d.x = 0; d.y = GROUND;
    sun.grab = leaf.grab = true;
    sun.s = 1.22; sun.x = min(700, st.half(-850) * 0.62); sun.y = min(410, st.ceiling(-850) - 235); sun.z = -850;
    const sunHome = sun.x;
    const near = st.half(120);
    leaf.s = 1.3; leaf.x = -min(800, near * 0.9); leaf.y = GROUND; leaf.z = 120;
    for (const [i, [x, z, s]] of GROVE.entries()) {
      const t = st.copy("blatt");
      t.x = x * min(900, st.half(0)); t.y = GROUND; t.z = z; t.grab = true; t.s = 0.01;
      leaves.push(t);
      grow(t, s, 0.3 + i * 0.08);
    }
    for (const p of spots) { p.grab = p.peel = true; p.rest = 48; p.bounce = 0.2; }
    for (const t of leaves) t.bounce = 0;
    function grow(t: Thing, s: number, after: number): void { jobs.push(st.after(after, (function* () { t.hidden = false; yield* st.tween(0.45, (k) => { t.s = s * (k + sin(k * PI) * 0.18); }); })())); }

    const nose = () => st.point(body, [215, 405]), snout: [number, number] = [215, 405];
    const tipOf = (t: Thing) => st.point(t, [210, 900]);
    /** Wo es stehen muss, damit die Nase beim Bücken ans Blatt reicht */
    const beside = (t: Thing): [number, number] => {
      const gap = 425, room = max(120, st.half(t.z) - 300), left = t.x + gap, right = t.x - gap;
      const cost = (x: number) => abs(x - d.x) * 0.3 + max(0, abs(x) - room) * 3;
      return [lim(cost(left) <= cost(right) ? left : right, -room, room), lim(t.z - 130, -560, 200)];
    };
    const busy = () => jobs.length > 0;
    let cool = 0, tickled: Thing | null = null, last: Thing | null = null, onNose: Thing | null = null;

    function* nod(to: number, s: number): Act { const a = body.r; yield* st.tween(s, (k) => { body.r = mix(a, to, k); }); }
    function* sniff(t: Thing, tickle: boolean): Act {
      yield* st.face(d, () => t.x - d.x);
      yield* nod(0.3, 0.4);
      for (let i = 0; i < 2; i++) { sound.blip("sniff"); yield* st.tween(0.2, (_, a) => { body.r = 0.3 + sin(a * PI) * 0.06; if (!t.grip) t.r += side(t) * st.dt * (tickle ? 0.6 : 2.2); }); }
      if (!tickle) { yield* nod(0.02, 0.3); t.sway(side(t) * -3); yield* st.wait(0.35); }
    }
    /** Weg vom Dino */
    const side = (t: Thing) => t.x < d.x ? 1 : -1;
    function* sneeze(t: Thing | null): Act {
      // Kitzel, Luft holen, Stille, Hatschi
      yield* st.tween(0.55, (_, a) => { body.r = 0.28 + sin(a * 50) * 0.025; if (t && !t.grip) t.r = sin(a * 26) * 0.16; });
      sound.blip("inhale");
      for (let i = 1; i <= 3; i++) yield* st.tween(0.24, (k) => { body.r = mix(body.r, 0.2 - i * 0.17, k); d.stretch = -0.03 * i * k; });
      yield* st.wait(0.75);
      sound.blip("sneeze");
      st.shake(1);
      const dir = Math.cos(d.ry), far = st.half(d.z) - 330;
      for (const [i, p] of spots.entries()) {
        if (p.grip) continue;
        st.loosen(p);
        p.mode = "drift"; p.slim = 0.35;
        const a = i / 2, up = 360 + i * 70, x = p.x, y = p.y, to = lim(x + (i - 1) * 430 + dir * 90, -st.half(0) + 70, st.half(0) - 70);
        p.mode = "rest";
        jobs.push((function* () { yield* st.tween(0.5 + a * 0.1, (_, q) => { const k = 1 - (1 - q) ** 2; p.x = mix(x, to, k); p.y = min(y + up * k, st.ceiling(p.z) - 60); p.z = mix(p.z, 120, k * 0.1); p.r += st.dt * 6 * (i % 2 ? 1 : -1); if (p.grip) return; }); if (!p.grip) p.mode = "drift"; })());
      }
      onNose = null;
      for (const l of leaves) if (!l.grip) l.sway((l.x < d.x ? 1 : -1) * 5 * lim(1.3 - abs(l.x - d.x) / 1600, 0.4, 1));
      jobs.push(st.tween(1.2, (k) => { rays.r = k * PI / 2; }));
      const x0 = d.x;
      yield* st.tween(0.12, (k) => { body.r = mix(-0.31, 0.42, k); d.stretch = mix(-0.09, 0.16, k); });
      yield* st.tween(0.4, (k) => { d.x = lim(x0 + dir * 110 * k, -far - 60, far + 60); body.r = mix(0.42, 0.05, k); d.stretch = 0.16 * (1 - k); });
      cool = 2.5;
      yield* st.wait(1.1);
      yield* gather();
    }
    /** Schütteln, und die Punkte hüpfen zurück. Einer landet auf der Nase. */
    function* gather(): Act {
      const lost = spots.filter((p) => p.parent !== body && !p.grip);
      const ry = d.ry;
      yield* st.tween(0.6, (_, a) => { d.ry = ry + sin(a * 34) * 0.3 * (1 - a); });
      d.ry = ry;
      yield* st.all(...lost.map((p, i) => st.after(i * 0.24, (function* (): Act {
        const joke = i === lost.length - 1 && lost.length > 1;
        if (p.parent) st.loosen(p);
        p.z = max(p.z, 60);
        yield* st.fly(p, () => { const q = st.point(body, joke ? snout : p.home); return { x: q.x, y: q.y, z: q.z + 20 }; }, 0.6, 170, (i % 2 ? 1 : -1) * 1.5);
        if (p.grip) return;
        st.stick(p, body);
        if (joke) { [p.x, p.y] = [snout[0] - body.home[0], body.home[1] - snout[1]]; onNose = p; } else Object.assign(p, p.spot);
        p.s = 1; p.r = 0; p.plop(4); sound.blip("plop", i);
      })())));
      if (onNose) { yield* nod(-0.14, 0.3); yield* st.wait(0.5); yield* nod(0, 0.25); yield* st.hop(d, 90); yield* st.hop(d, 60, 0.35); }
    }

    return {
      lead: d,
      *film() {
        yield* st.go(d, () => beside(leaf), 330);
        yield* sniff(leaf, false);
        yield* sniff(leaf, true);
        yield* sneeze(leaf);
      },
      update(dt) {
        for (let i = jobs.length - 1; i >= 0; i--) if (jobs[i].next().done) jobs.splice(i, 1);
        cool = max(0, cool - dt);
        const held = d.grip, air = held || d.mode !== "rest";
        // Läuft es, schreiten die Beine. Hängt es am Finger, paddeln sie.
        for (const [i, l] of legs.entries()) {
          const sign = i < 2 ? 1 : -1, want = air ? sin(st.t * 15 + i * 1.7) * 0.42 - d.r * 0.8 : (d.walk * sin(d.way / 30) * 0.36 + lim(d.lift / 130) * 0.25) * sign;
          l.r += (want - l.r) * min(1, dt * 22);
        }
        if (d.walk > 0.02) { d.lift = d.walk * abs(sin(d.way / 30)) * 7; }
        if (held) body.r += (0.06 * sin(st.t * 5) - body.r) * min(1, dt * 6);
        for (const p of spots) p.slim = p.parent ? 1 : 0.35;
        st.light((sun.x - sunHome) * 0.9);
        if (sun.grip) rays.r -= sun.grip.vx * dt * 0.003;
      },
      watch() {
        if (cool || busy()) return null;
        // Ein Blatt an der Nase, und schon kitzelt es
        const n = nose();
        tickled = leaves.find((l) => { const q = tipOf(l); return Math.hypot(q.x - n.x, q.y - n.y) < 130 && abs(l.z - d.z) < 420; }) ?? null;
        if (tickled) return sneeze(tickled);
        // Das Kind hält ein Blatt: neugierig hinterher
        const wave = leaves.find((l) => l.grip && !l.grip.root && abs(beside(l)[0] - d.x) > 60);
        if (wave) return (function* () { yield* st.go(d, () => wave.grip ? [beside(wave)[0], lim(wave.z - 60, -560, 250)] : [d.x, d.z], 420); if (wave.grip) { yield* st.face(d, () => wave.x - d.x); } })();
        if (spots.some((p) => !p.parent && !p.grip && p.mode === "rest") && !spots.some((p) => p.grip)) { cool = 1; return st.after(1.6, gather()); }
        return null;
      },
      *idle() {
        const free = leaves.filter((l) => l !== last && !l.grip && abs(l.x) < st.half(l.z) - 60);
        const t = last = free[Math.floor(Math.random() * free.length)] ?? leaf;
        yield* st.go(d, () => beside(t), 300);
        yield* sniff(t, false);
        yield* st.hop(d, 50, 0.35);
      },
      drop(t) {
        if (!spots.includes(t)) return false;
        const on = st.under(t);
        if (on && !spots.includes(on)) { st.stick(t, on === d ? body : on); t.z = on === d ? 0 : 20; t.plop(4); sound.blip("plop"); if (on === d) cool = 1; return true; }
        t.mode = "drift";
        return true;
      },
      taken(t) { if (t === onNose) onNose = null; cool = max(cool, 0.6); },
      tap(t) {
        if (t === d) return (function* () { yield* st.hop(d, 110); yield* st.hop(d, 70, 0.35); })();
        if (t === sun) jobs.push(st.tween(0.9, (k) => { rays.r = k * PI / 2; }));
        if (spots.includes(t)) { t.mode = "drift"; }
      },
    };
  },
};
