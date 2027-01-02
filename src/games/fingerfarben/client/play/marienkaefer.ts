// client/play/marienkaefer.ts — Fliegen ist schwer: Die Blume hilft und schleudert den Käfer in die Luft
import * as sound from "../sound";
import { GROUND, Jobs, lim, mix, once } from "./kit";
import type { Act, Script } from "./script";
import { Stalk } from "./stalk";
import type { Theater } from "./theater";

const { sin, cos, abs, min, max, hypot, atan2, PI } = Math, S = 0.34;
export const marienkaefer: Script = {
  scale: S,
  land: { ridge: 0, floor: 0, band: [1070, 1188] },
  pieces: {
    blume: { pivot: [270, 260], kind: "sky" },
    blueten: { areas: [1, 2, 3, 4, 5, 6, 7], pivot: [270, 260], on: "blume", thick: 30 }, mitte: { areas: [8], pivot: [270, 260], on: "blume", deep: 14, thick: 44 },
    kaefer: { pivot: [800, 660], kind: "walk" },
    beineL: { line: 3, pivot: [500, 700], on: "kaefer", deep: -20, thick: 14 }, beineR: { line: 4, pivot: [1100, 700], on: "kaefer", deep: -20, thick: 14 },
    rumpf: { areas: [9], pivot: [800, 660], on: "kaefer", thick: 60 },
    kopf: { areas: [10, 19, 20], ink: [0, 1, 2], black: [0, 1, 2, 3], pivot: [800, 370], on: "kaefer", deep: 8, thick: 70 },
    deckL: { areas: [11, 13, 14, 15], pivot: [780, 375], on: "kaefer", deep: 20, thick: 64 }, deckR: { areas: [12, 16, 17, 18], pivot: [820, 375], on: "kaefer", deep: 20, thick: 64 },
  },
  setup(st: Theater) {
    const bug = st.get("kaefer"), caps = [st.get("deckL"), st.get("deckR")], legs = [st.get("beineL"), st.get("beineR")], head = st.get("kopf"), bloom = st.get("blume"), petals = st.get("blueten"), jobs = new Jobs(), edge = () => st.half(0);
    const stem = st.grow(new Stalk(st.color("ridge").multiplyScalar(0.62), "#2b2622", 25)), foot = { x: edge() * 0.5, z: -40 }, tall = min(430, st.ceiling(0) * 0.72 - GROUND), head0 = { x: foot.x + 15, y: GROUND + tall };
    bloom.s = 0.78; bloom.grab = true; bloom.upright = false; bloom.reach = 165; bloom.z = foot.z + 14;
    const LOW = 355; bug.rest = LOW; bug.s = S; bug.grab = true; bug.reach = 360; bug.upright = false; bug.faces = 1; bug.x = -edge() * 0.35; bug.y = GROUND + LOW * S; bug.z = 30;
    /** Blüte federt: Ort und Tempo. pull: Dorthin biegt sie sich selbst. */
    const at = { x: head0.x, y: head0.y, vx: 0, vy: 0 }; let pull: { x: number; y: number } | null = null;
    /** wing: wie weit offen. buzz: schlagen sie. on: sitzt auf der Blume. air: fliegt von selbst. */
    let wing = 0, wingTo = 0, buzz = 0, on = false, air: { vx: number; vy: number; t: number; seed: number } | null = null, step = 0, walking = 0, tipsy = 0, sat = 0;
    const seat = () => ({ x: at.x - 4, y: at.y + 92 * bloom.s + LOW * S * 0.42, z: 46 });
    function sit(): void { on = true; air = null; sat = 0; bug.mode = "rest"; at.vy -= 480; bug.plop(3); bloom.plop(3); wingTo = 0; buzz = 0; sound.blip("plop", 3); }
    function fling(vx: number, vy: number): void { on = false; air = { vx, vy, t: 0, seed: Math.random() * 6 }; wingTo = 1; buzz = 1; bug.mode = "rest"; sound.blip("whoosh"); }
    function* crawl(to: () => number, v: number): Act { for (let n = 0; n < 6 && !bug.grip && !on && !air; n += st.dt) { const d = to() - bug.x; if (abs(d) < 6) break; bug.x += Math.sign(d) * min(abs(d), v * st.dt); walking = Math.sign(d) * v / 200; yield; } walking = 0; }
    /** Hüpft hoch, kommt nicht weit und plumpst */
    function* tryFly(h: number, dx: number, s: number): Act {
      const x = bug.x; wingTo = 1; yield* st.wait(0.25); buzz = 1; sound.blip("purr"); yield* st.wait(0.2);
      yield* st.tween(s, (_, a) => { if (bug.grip) return; const k = a < 0.72 ? sin(a / 0.72 * PI / 2) : 1 - ((a - 0.72) / 0.28) ** 2; bug.lift = k * h; bug.x = lim(x + dx * a, -edge() + 130, edge() - 130); tipsy = sin(a * 22) * 0.13; });
      bug.lift = 0; tipsy = 0; buzz = 0; wingTo = 0; bug.plop(5); sound.blip("thud"); yield* st.wait(0.35);
    }

    return {
      lead: bug,
      *film() {
        yield* st.wait(0.25);
        yield* tryFly(95, 20, 1); yield* st.wait(0.3);
        // Noch mal mit ganz viel Anlauf
        yield* crawl(() => -edge() + 150, 330); yield* st.wait(0.3);
        yield* crawl(() => -edge() * 0.15, 620);
        yield* tryFly(190, 170, 0.95); head.plop(3); sound.blip("sniff"); yield* st.wait(0.55);
        if (bug.grip) return;
        // Die Blume beugt sich herunter
        const down = () => ({ x: bug.x + 230, y: GROUND + 105 });
        pull = down(); sound.blip("whoosh"); for (let n = 0; n < 1.5; n += st.dt) { pull = down(); yield; }
        bloom.plop(3); yield* st.wait(0.2);
        if (!bug.grip && !on) { const x = bug.x, y = bug.y; yield* st.tween(0.5, (k, a) => { if (bug.grip) return; const p = seat(); bug.x = mix(x, p.x, k); bug.y = mix(y, p.y, k) + sin(a * PI) * 50; }); if (!bug.grip) sit(); }
        yield* st.wait(0.45);
        pull = { x: at.x + 25, y: at.y - 45 }; yield* st.wait(0.4);
        // Hui!
        pull = null; at.vx = 300; at.vy = 1400; yield* st.wait(0.16);
        if (on) fling(-230, 900);
        while (air) yield;
        yield* st.wait(1);
      },
      update(dt) {
        jobs.run();
        if (bloom.grip) { at.x = bloom.x; at.y = bloom.y; at.vx = bloom.grip.vx; at.vy = bloom.grip.vy; }
        else {
          const to = pull ?? { x: head0.x + sin(st.t * 1.1) * 8, y: head0.y - (on ? 62 : 0) }, k = pull ? 42 : 105, c = pull ? 9 : 5.2;
          at.vx += ((to.x - at.x) * k - at.vx * c) * dt; at.vy += ((to.y - at.y) * k - at.vy * c) * dt; at.x += at.vx * dt; at.y = max(GROUND + 70, at.y + at.vy * dt);
        }
        const dx = at.x - foot.x, bend = atan2(at.x - head0.x, tall * 0.9);
        bloom.x = at.x; bloom.y = at.y; bloom.z += (foot.z + 14 - bloom.z) * min(1, dt * 9); bloom.r = -bend * 0.75 + (at.y < GROUND + tall * 0.55 ? -Math.sign(dx) * 0.25 : 0); petals.r = sin(st.t * 0.7) * 0.06;
        const up = lim((st.t - 0.9) * 4); stem.mesh.visible = up > 0.02; stem.shape(foot.x, GROUND + 2, mix(foot.x, at.x, up), mix(GROUND, at.y, up), foot.z, tall * 0.62);
        // Wer auf der Blüte sitzt, wird beim Zurückschnellen geschleudert
        if (on && !bug.grip) { const p = seat(), k = min(1, dt * 18); bug.x += (p.x - bug.x) * k; bug.y += (p.y - bug.y) * k; bug.z += (p.z - bug.z) * k; sat += dt; if (!bloom.grip && !pull && sat > 0.3 && at.vy > 560) fling(lim(at.vx * 0.5, -620, 620), lim(at.vy * 0.85, 620, 1300)); }
        if (air && !bug.grip) {
          const q = air; q.t += dt;
          const wander = q.t < 2.9, top = st.ceiling(0) - 150, to = wander ? { x: cos(q.t * 2.1 + q.seed) * edge() * 0.55, y: mix(GROUND, top, 0.62) + sin(q.t * 4.2 + q.seed) * 150 } : seat();
          if (q.t > 0.45) { const d = hypot(to.x - bug.x, to.y - bug.y) || 1, v = wander ? 620 : min(560, 120 + d * 2.2); q.vx += ((to.x - bug.x) / d * v - q.vx) * min(1, dt * 3.2); q.vy += ((to.y - bug.y) / d * v - q.vy) * min(1, dt * 3.2); if (!wander && d < 26) sit(); } else q.vy -= 1100 * dt;
          if (air) { bug.x = lim(bug.x + q.vx * dt, -edge() + 90, edge() - 90); bug.y = lim(bug.y + q.vy * dt, GROUND + LOW * S, top); bug.z += (60 - bug.z) * min(1, dt * 4); tipsy = lim(-q.vx * 0.0008, -0.55, 0.55) + sin(st.t * 9) * 0.1; if (q.t < 1.25 && q.t > 0.35) tipsy -= (q.t - 0.35) / 0.9 * PI * 2; }
        }
        if (!air && !buzz) tipsy *= 1 - min(1, dt * 8);
        if (bug.grip) { wingTo = 1; buzz = 1; bug.lift = 0; tipsy = 0; }
        wing += (wingTo - wing) * min(1, dt * 12);
        caps.forEach((c, i) => { const s = i ? 1 : -1, f = buzz * sin(st.t * 58) * 0.17; c.r = s * (wing * 0.62 + f * wing); });
        step += walking * dt * 14; legs.forEach((l, i) => { l.r = sin(step + i * PI) * 0.12 * min(1, abs(walking)) + buzz * sin(st.t * 21 + i) * 0.1; });
        bug.r += (tipsy + sin(step) * 0.04 * min(1, abs(walking)) - (walking ? walking * 0.05 : 0) - bug.r) * (air ? 1 : min(1, dt * 14));
        head.r = sin(st.t * 1.9) * 0.05;
        if (!bug.grip && !on && !air && bug.mode === "rest") { bug.y += (GROUND + LOW * S - bug.y) * min(1, dt * 12); bug.z += (30 - bug.z) * min(1, dt * 4); }
      },
      watch: () => null,
      *idle() { if (on) { at.vy = -900; yield* st.wait(0.3); if (on) { at.vy = 1500; } } else { yield* crawl(once((bug.x > 0 ? -0.4 : 0.15) * edge()), 200); } },
      taken(t) { pull = null; if (t === bug) { on = false; air = null; walking = 0; } },
      drop(t) {
        if (t === bloom) { const d = hypot(bloom.x - head0.x, bloom.y - head0.y); at.vx = (head0.x - bloom.x) * 9; at.vy = (head0.y - bloom.y) * 9; if (on && d > 110) fling(lim(at.vx * 0.55, -900, 900), lim(at.vy * 0.5 + 300, 500, 1500)); sound.blip(d > 110 ? "boing" : "plop"); return true; }
        const p = seat();
        if (hypot(bug.x - p.x, bug.y - p.y) < 150) { sit(); return true; }
        // In der Luft losgelassen: Es fliegt!
        if (bug.y > GROUND + 250) { fling(lim(bug.vx, -700, 700), lim(bug.vy, -100, 700)); return true; }
        wingTo = 0; buzz = 0; return false;
      },
      floor: (t) => t === bug ? GROUND + LOW * S : undefined,
      landed() { sound.blip("thud"); wingTo = 0; buzz = 0; },
      tap(t) { if (t === bloom) { at.vx += (at.x > foot.x ? -1 : 1) * 500; bloom.plop(4); if (on) { at.vy = 1500; sat = 1; } sound.blip("boing"); return; } if (air) return; if (on) { fling((Math.random() - 0.5) * 500, 900); return; } return tryFly(120 + Math.random() * 90, (bug.x > 0 ? -1 : 1) * 120, 0.9); },
    };
  },
};
