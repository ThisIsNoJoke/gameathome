// client/play/fisch.ts — Verstecken spielen: Der Fisch hält sich für unsichtbar, kommt dann ganz nah und schenkt eine Blase
import * as sound from "../sound";
import { GROUND, Jobs, lim, mix, stand } from "./kit";
import type { Act, Script } from "./script";
import type { Theater } from "./theater";
import type { Thing } from "./thing";

const { sin, cos, abs, hypot, PI, min, max } = Math, S = 0.4;
type Spot = { x: number; y: number; z: number };
const BUBBLES: [number, number, number][] = [[190, 330, 42], [270, 210, 30], [160, 130, 22], [1240, 180, 34], [1330, 100, 22]];
export const fisch: Script = {
  scale: S,
  land: { ridge: 0, floor: 0, band: [1066, 1190] },
  pieces: {
    fisch: { pivot: [720, 600], kind: "sky" },
    schwanz: { areas: [3], pivot: [1110, 600], on: "fisch", thick: 30 },
    flosseO: { areas: [4], pivot: [780, 400], on: "fisch", thick: 24 }, flosseU: { areas: [5], pivot: [770, 810], on: "fisch", thick: 24 },
    rumpf: { areas: [6, 7, 8, 9], pivot: [720, 600], on: "fisch", thick: 90 },
    seite: { areas: [10], pivot: [600, 610], on: "fisch", thick: 112 },
    auge: { areas: [11], pivot: [385, 545], on: "fisch", thick: 104 }, pupille: { dark: 0, pivot: [375, 548], on: "auge", thick: 112 },
    mund: { line: 0, pivot: [320, 655], on: "fisch", thick: 102 },
    pflanzeL: { areas: [1], pivot: [225, 1088], kind: "plant", thick: 34 }, pflanzeR: { areas: [2], pivot: [1440, 1088], kind: "plant", thick: 34 },
    ...Object.fromEntries(BUBBLES.map(([x, y], i) => [`blase${i}`, { areas: [12 + i], pivot: [x, y] as [number, number], kind: "sky" as const, thick: 12, step: 3, pen: 0.4 }])),
  },
  setup(st: Theater) {
    const fish = st.get("fisch"), tail = st.get("schwanz"), fins = [st.get("flosseO"), st.get("flosseU")], side = st.get("seite"), eye = st.get("auge"), pupil = st.get("pupille"), mouth = st.get("mund"), plants = [st.get("pflanzeL"), st.get("pflanzeR")], jobs = new Jobs();
    fish.grab = true; fish.faces = -1; fish.reach = 560; fish.rest = 250;
    for (const t of [tail, ...fins, side, eye, pupil, mouth]) t.upright = false;
    fish.x = 0; fish.y = GROUND + 520; fish.z = -40;
    const half = () => st.half(0);
    // Jede Pflanze ist ein kleines Dickicht aus dem gemalten Halm
    const leaves: { t: Thing; seed: number; on: Thing }[] = [];
    for (const [i, p] of plants.entries()) {
      p.grab = true; p.s = 0.96; p.reach = 130;
      stand(p, (i ? 1 : -1) * min(half() * 0.62, 520), 60);
      for (const [x, s, z] of [[-165, 0.82, -24], [150, 0.9, -12]]) { const c = st.copy(p.name); c.hidden = false; c.join(p); c.x = x; c.y = 0; c.z = z; c.s = s; c.r = 0; c.upright = false; leaves.push({ t: c, seed: x + i, on: p }); }
    }
    type Bubble = { t: Thing; size: number; s: number; vx: number; vy: number; rise: number; seed: number; on: boolean };
    const bubbles: Bubble[] = BUBBLES.map(([x, , r], i) => ({ t: st.get(`blase${i}`), size: 1, s: r, vx: 0, vy: 0, rise: 26 + i * 5, seed: i * 2.3, on: (x > 0) }));
    for (const b of bubbles) { b.t.grab = true; b.t.upright = false; b.t.s = 0.9; b.size = 0.9; st.sheer(b.t, 0.78); b.t.z = 20; b.t.x = (b.t.home[0] - 800) * half() / 860; b.t.y = mix(-150, st.ceiling(0) - 60, (600 - b.t.home[1]) / 520); }
    let speed = 0, scare = 0, shy = 0, wriggle = 0, close = false, next = 1.5, held = 0, hide: Thing | null = null, hush = 0, look: [number, number] = [0, 0], big: Bubble | null = null;
    const lips = (): Spot => st.point(fish, [236, 612]);

    function blow(size: number, at: Spot, from: Bubble | null = null): Bubble | null {
      // Große aus der größten gemalten Blase, sonst wird ihr Rand zu dick
      const large = size > 1.4, k = large ? 0 : bubbles.length % 5;
      let b = bubbles.find((q) => !q.on && (!large || q.s > 40));
      if (!b) { if (bubbles.length >= 22) return null; const t = st.copy(`blase${k}`); st.sheer(t, 0.78); t.grab = true; t.upright = false; b = { t, size, s: BUBBLES[k][2], vx: 0, vy: 0, rise: 40, seed: bubbles.length * 1.3, on: true }; bubbles.push(b); }
      b.on = true; b.t.hidden = false; b.size = size * 42 / b.s; b.t.s = from ? b.size * 0.7 : 0.05; b.vx = b.vy = 0; b.rise = 34 + Math.random() * 22;
      b.t.x = at.x; b.t.y = at.y; b.t.z = at.z; b.t.r = 0;
      return b;
    }
    /** Zerplatzt in kleinere */
    function split(b: Bubble): void {
      const r = b.size * b.s / 42, { x, y, z } = b.t;
      b.on = false; b.t.hidden = true;
      sound.blip("plop", r > 1.6 ? 0 : r > 0.8 ? 2 : 4);
      if (r < 0.42) return;
      const n = r > 2 ? 5 : r > 1 ? 3 : 2;
      for (let i = 0; i < n; i++) { const a = i / n * PI * 2 + 0.6, c = blow(r * (n > 3 ? 0.42 : 0.56), { x: x + cos(a) * r * 22, y: y + sin(a) * r * 22, z }, b); if (c) { c.vx = cos(a) * 260; c.vy = sin(a) * 260; } }
    }
    /** Schwimmen: wird schneller, bremst vor dem Ziel, die Flosse schlägt im Takt */
    function* swim(to: () => Spot, v: number, turn = true): Act {
      let now = 0;
      for (let n = 0; n < 7; n += st.dt) {
        const p = to(), dx = p.x - fish.x, dy = p.y - fish.y, dz = p.z - fish.z, d = hypot(dx, dy, dz);
        if (d < 12) break;
        now += (v * lim(d / 190, 0.16, 1) - now) * min(1, st.dt * 5);
        const q = min(1, now * st.dt / d);
        fish.x += dx * q; fish.y += dy * q; fish.z += dz * q; speed = now;
        if (turn && abs(dx) > 20) st.look(fish, dx);
        fish.r += (lim(dy / max(60, abs(dx)) * 0.4, -0.35, 0.35) * fish.dir * (d > 60 ? 1 : 0) - fish.r) * min(1, st.dt * 6);
        yield;
      }
    }
    const turn = (dx: () => number): Act => st.face(fish, dx);
    const rustle = (p: Thing, v = 2.4) => { p.sway(v); sound.blip("sniff"); };
    /** Hinter die Pflanze. Der Schwanz schaut immer heraus. d: wohin der Kopf zeigt. */
    const behind = (p: Thing, d: number): Spot => ({ x: p.x - d * 62, y: GROUND + 178, z: p.z - 130 });
    function* duck(p: Thing, v = 900): Act {
      const d = p.x < 0 ? -1 : 1;
      hide = p;
      sound.blip("whoosh");
      yield* swim(() => behind(p, d), v);
      rustle(p);
      yield* turn(() => d);
      for (let a = 0; a < 0.9; a += st.dt) { speed = 120 * (1 - a); yield; }
    }
    function* peek(p: Thing): Act {
      const d = p.x < 0 ? -1 : 1, y = fish.y;
      yield* st.tween(0.5, (k) => { fish.x = p.x - d * (62 - 0) + d * 120 * k; fish.y = y + 30 * k; look = [0, 0]; });
      yield* st.wait(0.6);
    }
    /** Ganz nah ans Glas: ein Kuss, eine große Blase, und davon in einer Schleife */
    function* kiss(from: number): Act {
      const z = 1180, side = st.half(z);
      hide = null; close = true;
      fish.x = from * (side + 330); fish.y = 190; fish.z = z; fish.ry = from > 0 ? 0 : PI; fish.r = 0;
      yield* swim(() => ({ x: from * 95, y: 205, z }), 620);
      look = [0, 0];
      yield* st.wait(0.45);
      // Nase ans Glas
      yield* st.tween(0.22, (k) => { fish.stretch = -0.1 * k; fish.z = z + 50 * k; mouth.wx = 1 - 0.55 * k; mouth.wy = 1 + 0.9 * k; });
      sound.blip("plop"); fish.stretch = 0; fish.plop(1.6);
      yield* st.wait(0.5);
      const l = lips(), b = blow(3.1, { x: l.x, y: l.y, z: l.z });
      big = b;
      if (b) { b.t.s = 0.1; b.rise = 0; b.size = 2.2; sound.blip("inhale"); for (let a = 0; a < 1; a += st.dt) { const q = lips(), r = b.t.s * b.s; b.t.x = q.x - from * (r + 12) * 1; b.t.y = q.y; b.t.z = q.z; yield; } }
      mouth.wx = mouth.wy = 1;
      if (b) { jobs.add(st.tween(1.2, (k) => { if (!b.t.grip && b.on) { b.t.z = mix(z, 40, k); b.size = mix(2.2, 3.4, k); b.t.x = mix(b.t.x, 0, k * 0.1); b.t.y = mix(b.t.y, 230, k * 0.12); if (k === 1) b.rise = 22; } })); sound.blip("boing"); }
      yield* st.wait(0.15);
      close = false; sound.blip("whoosh");
      // Fröhliche Schleife zurück in die Tiefe
      const x0 = fish.x, y0 = fish.y, w = min(half() - 260, 420);
      let px = x0;
      yield* st.tween(2.6, (k, a) => {
        const u = a * PI * 2, e = min(1, a * 2.2), x = mix(x0, sin(u) * w * from, e), y = mix(y0, GROUND + 470 + sin(u * 2) * 130, e);
        fish.x = x; fish.y = y; fish.z = mix(z, -60, min(1, k * 1.25)); speed = 700; st.look(fish, x - px || 1); fish.r = lim(cos(u * 2) * 0.3, -0.3, 0.3) * fish.dir * -1 * (1 - a) * -1; px = x;
      });
      fish.r = 0;
    }

    return {
      lead: fish,
      *film() {
        // Er sieht das Kind und erschrickt
        yield* st.tween(0.25, () => { look = [0, 0]; });
        scare = 1; fish.plop(-5); sound.blip("boing");
        yield* st.tween(0.3, (_, a) => { fish.lift = sin(a * PI) * 50; }); fish.lift = 0;
        yield* st.wait(0.2);
        yield* duck(plants[0], 1100);
        yield* peek(plants[0]);
        scare = 0.7;
        yield* duck(plants[1], 1250);
        // Eine Blase verrät ihn
        const p = plants[1]; blow(0.9, { x: p.x + 20, y: GROUND + 330, z: p.z + 20 }); sound.blip("plop", 3);
        yield* st.wait(0.9);
        // Weg. Nur die Pflanzen schaukeln noch.
        hide = null;
        yield* swim(() => ({ x: half() + 420, y: GROUND + 230, z: -260 }), 1500);
        rustle(plants[1], 1.6); plants[0].sway(1);
        yield* st.wait(0.85);
        yield* kiss(1);
      },
      update(dt) {
        jobs.run();
        // Flossen
        const v = lim(speed / 600) + (fish.grip ? 0.9 : 0) + wriggle;
        const beat = st.t * (5 + 9 * min(1, v));
        tail.ry = sin(beat) * (0.3 + 0.5 * min(1, v)); tail.r = sin(beat) * 0.05;
        side.r = sin(st.t * 4) * 0.16 - 0.1; side.wy = 0.85 + 0.15 * sin(st.t * 4);
        fins[0].r = sin(st.t * 2.4) * 0.05 + 0.1 * min(1, v); fins[1].r = sin(st.t * 2.7) * 0.07;
        speed *= 1 - min(1, dt * 2.5);
        if (fish.mode === "rest" && !fish.grip && !close) fish.sq = sin(st.t * 2) * 0.006;
        // Die Augen: groß vor Schreck, sonst dahin, wo es hingeht
        scare = max(0, scare - dt * 0.5);
        const wide = 1 + 0.35 * scare + (close ? 0.12 : 0), e = min(1, dt * 14);
        eye.wx += (wide - eye.wx) * e; eye.wy += ((wide * (sin(st.t * 1.1) > 0.985 ? 0.12 : 1)) - eye.wy) * e;
        const at = st.finger ? st.touch(0) : null;
        if (at) { const c = st.point(fish, [385, 545]); look = [lim((at.x - c.x) / 200, -1, 1) * (fish.dir === fish.faces ? 1 : -1), lim((at.y - c.y) / 200, -1, 1)]; } else if (!close && !scare) { const d = hide ? 0 : -1; look = [look[0] + (d * 0.7 - look[0]) * min(1, dt * 3), look[1] * (1 - min(1, dt * 3))]; }
        pupil.x += (pupil.spot.x + 10 + look[0] * 15 - pupil.x) * e; pupil.y += (pupil.spot.y + look[1] * 15 - pupil.y) * e;
        // Pflanzen wiegen sich
        for (const [i, p] of plants.entries()) if (!p.grip && p.y <= GROUND + 4) p.rv += sin(st.t * 1.3 + i * 2) * 0.55 * dt;
        for (const { t, seed, on } of leaves) t.r = -on.r * 0.25 + sin(st.t * 1.5 + seed) * 0.05;
        // Blasen steigen, oben zerplatzen sie und kommen unten neu
        for (const b of bubbles) {
          if (!b.on) continue;
          const { t } = b;
          t.s += (b.size - t.s) * min(1, dt * (b === big && close ? 1.9 : 6));
          t.wx = 1 + sin(st.t * 3.1 + b.seed) * 0.035; t.wy = 1 - sin(st.t * 3.1 + b.seed) * 0.035;
          if (t.grip || (b === big && close)) continue;
          b.vx *= 1 - min(1, dt * 1.6); b.vy += (b.rise - b.vy) * min(1, dt * 1.8);
          t.x = lim(t.x + (b.vx + sin(st.t * 1.4 + b.seed) * 16) * dt, -half() + 40, half() - 40); t.y = max(GROUND + 30, t.y + b.vy * dt);
          const r = t.s * b.s;
          if (b.rise === 0 || r > 90) t.y = min(t.y, st.ceiling(0) - r - 30);
          else if (t.y > st.ceiling(t.z) + r + 10) { b.on = false; t.hidden = true; }
        }
        next -= dt;
        if (next < 0) { next = 2.2 + Math.random() * 2; if (bubbles.filter((b) => b.on).length < 6) { if (st.open && !hide && !fish.grip && Math.random() < 0.6) blow(0.35 + Math.random() * 0.4, lips()); else blow(0.4 + Math.random() * 0.5, { x: (Math.random() - 0.5) * half() * 1.6, y: GROUND + 40, z: -120 }); } }
        // Festgehalten zappelt er sich frei
        held = fish.grip ? held + dt : 0;
        wriggle = held > 0.35 ? min(1, held) : max(0, wriggle - dt * 3);
        if (fish.grip) { fish.rv += sin(st.t * 21) * 26 * wriggle * dt; fish.stretch = sin(st.t * 24) * 0.05 * wriggle; scare = max(scare, 0.3); }
        if (held > 1.7) { st.slip(fish); held = 0; fish.mode = "rest"; fish.stretch = 0; sound.blip("boing"); scare = 1; for (let i = 0; i < 3; i++) blow(0.4, lips()); st.begin(duck(plants.reduce((a, b) => (abs(a.x - fish.x) > abs(b.x - fish.x) ? a : b)), 1100)); hush = 2.2; }
        shy = max(0, shy - dt); hush = max(0, hush - dt);
      },
      watch() {
        const moving = plants.find((p) => p.grip) ?? null;
        if (moving && hide !== moving) { shy = 2.5; return duck(moving, 1000); }
        if (hide) {
          const p = hide, d = p.x < 0 ? -1 : 1, b = behind(p, d);
          if (moving === p || shy > 0 || hush > 0) { shy = moving ? 2.5 : shy; if (hypot(b.x - fish.x, b.z - fish.z) > 30) return swim(() => behind(p, p.x < 0 ? -1 : 1), 900); return null; }
          return (function* (): Act { yield* peek(p); hide = null; yield* swim(() => ({ x: d * -150, y: GROUND + 480, z: -40 }), 420); })();
        }
        const at = st.touch(0);
        // Neugierig: kommt zum ruhigen Finger
        if (at) { const d = at.x < fish.x ? -1 : 1; const goal = { x: at.x - d * 215, y: max(GROUND + 190, at.y + 4), z: 0 }; return hypot(goal.x - fish.x, goal.y - fish.y) > 40 ? swim(() => goal, 620) : (function* (): Act { yield* turn(() => d); yield* st.tween(0.4, (_, a) => { fish.stretch = -0.06 * sin(a * PI); }); fish.stretch = 0; sound.blip("plop", 3); yield* st.wait(0.5); })(); }
        if (abs(fish.x) > half() - 180 || abs(fish.z) > 400) return swim(() => ({ x: lim(fish.x, -half() + 260, half() - 260), y: GROUND + 430, z: -40 }), 500);
        return null;
      },
      *idle() {
        if (Math.random() < 0.35) { const d = fish.x > 0 ? 1 : -1; yield* swim(() => ({ x: d * (half() + 420), y: GROUND + 420, z: -200 }), 900); yield* st.wait(0.5); yield* kiss(d); return; }
        const w = half() - 280, d = fish.x > 0 ? -1 : 1;
        yield* swim(() => ({ x: d * w * 0.8, y: GROUND + 560, z: -240 }), 330); yield* swim(() => ({ x: -d * w * 0.3, y: GROUND + 380, z: -20 }), 330);
      },
      taken(t) { const b = bubbles.find((q) => q.t === t); if (b) { b.rise = max(b.rise, 24); if (b === big && b.t.s > 1) b.rise = 0; } if (t === fish) hide = null; },
      drop(t) {
        const b = bubbles.find((q) => q.t === t);
        if (b) { b.vx = lim(t.vx, -400, 400); b.vy = 60; return true; }
        if (t === fish) { fish.z = min(fish.z, 0); scare = 0.5; return true; }
        return false;
      },
      tap(t) {
        const b = bubbles.find((q) => q.t === t);
        if (b) { split(b); return; }
        if (t === fish) { scare = 1; sound.blip("boing"); return duck(plants.reduce((a, b) => (abs(a.x - fish.x) < abs(b.x - fish.x) ? a : b)), 1100); }
        rustle(t, 3.5);
      },
    };
  },
};
