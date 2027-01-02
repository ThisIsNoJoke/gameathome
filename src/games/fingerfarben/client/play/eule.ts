// client/play/eule.ts — Die Eule kann nicht schlafen: Der Mond ist zu hell, bis er sich selbst die Decke überzieht
import * as sound from "../sound";
import { heldNear, Jobs, lim, mix, toss, type Spot } from "./kit";
import type { Act, Script } from "./script";
import type { Theater } from "./theater";
import type { Thing } from "./thing";

const { sin, hypot, min, max, PI } = Math, S = 0.6, BIG = 1.15;
export const eule: Script = {
  scale: S,
  pieces: {
    mond: { areas: [0], pivot: [1350, 230], kind: "sky", thick: 50 },
    stern1: { areas: [1], pivot: [230, 180], kind: "sky", thick: 30 }, stern2: { areas: [2], pivot: [480, 100], kind: "sky", thick: 30 }, stern3: { areas: [3], pivot: [1130, 110], kind: "sky", thick: 30 }, stern4: { areas: [4], pivot: [1480, 520], kind: "sky", thick: 30 }, stern5: { areas: [5], pivot: [150, 560], kind: "sky", thick: 30 },
    ast: { areas: [6], pivot: [800, 990], kind: "sky", thick: 70 },
    blattR: { areas: [7], pivot: [1255, 935], on: "ast", deep: 30, thick: 24 }, blattL: { areas: [8], pivot: [160, 1045], on: "ast", deep: 30, thick: 24 },
    eule: { pivot: [800, 970], kind: "sky" },
    rumpf: { areas: [11, 12, 13, 14, 17], ink: [0, 1], pivot: [800, 950], on: "eule", thick: 100 },
    augeL: { areas: [15], pivot: [670, 440], on: "eule", deep: 8, thick: 104 }, augeR: { areas: [16], pivot: [930, 440], on: "eule", deep: 8, thick: 104 },
    pupL: { dark: 0, pivot: [680, 445], on: "eule", deep: 12, thick: 108 }, pupR: { dark: 1, pivot: [920, 445], on: "eule", deep: 12, thick: 108 },
    fluegelL: { areas: [9], pivot: [535, 580], on: "eule", deep: 50, thick: 40 }, fluegelR: { areas: [10], pivot: [1065, 580], on: "eule", deep: 50, thick: 40 },
    fussL: { areas: [18], pivot: [690, 960], on: "eule", deep: 60, thick: 50 }, fussR: { areas: [19], pivot: [910, 960], on: "eule", deep: 60, thick: 50 },
  },
  setup(st: Theater) {
    const owl = st.get("eule"), branch = st.get("ast"), moon = st.get("mond"), stars = [1, 2, 3, 4, 5].map((n) => st.get(`stern${n}`)), leaves = [st.get("blattR"), st.get("blattL")], eyes = [st.get("augeL"), st.get("augeR")], pups = [st.get("pupL"), st.get("pupR")], wings = [st.get("fluegelL"), st.get("fluegelR")], jobs = new Jobs(), wide = (z = 0) => st.half(z), high = (z = 0) => st.ceiling(z);
    const perch = -high() + 190;
    branch.y = perch; branch.x = 0; branch.z = -40; branch.upright = owl.upright = false;
    // Der Ast geht an beiden Seiten gespiegelt weiter
    for (const d of [-1, 1]) { const q = st.copy("ast"); q.hidden = false; q.upright = false; Object.assign(q, { x: d * 1638 * S, y: perch, z: -40, wx: -1 }); }
    owl.x = -wide() * 0.08; owl.y = perch + 14; owl.z = 0; owl.grab = true; owl.reach = 380; owl.rest = 0;
    const halo = st.shine("mond", 330, moon), homes = new Map<Thing, Spot>(), glints = stars.map((t) => st.shine(t.name, 120, t));
    for (const q of [halo, ...glints]) { q.x = q.y = 0; q.z = -4; }
    const put = (t: Thing, x: number, y: number, s: number, z = -160) => { const h = { x: wide(z) * x, y: high(z) * y, z, s }; homes.set(t, h); Object.assign(t, h); t.grab = true; t.upright = false; return h; };
    const sky = put(moon, 0.62, 0.52, 0.85); moon.reach = 150;
    [[-0.34, 0.8, 0.95], [0.16, 0.86, 0.85], [0.86, 0.8, 0.85], [0.84, -0.12, 0.9], [-0.8, -0.1, 0.9]].forEach(([x, y, s], i) => { put(stars[i], x, y, s); stars[i].reach = 70; });
    for (const t of leaves) { t.grab = t.peel = true; t.upright = false; t.reach = 130; }
    st.day = -0.1;
    /** lid: wie weit jedes Auge offen ist. bright: So hell scheint der Mond. cover: Flügel vor den Augen, je Seite. */
    const lid = [1, 1], lidTo = [1, 1], cover = [0, 0], coverTo = [0, 0];
    let bright = 1, twinkle = 0.25, gaze: { x: number; y: number } | null = null, film = true, sleepy = 0, asleep = false, flap = 0;
    const open = (l: number, r = l) => { lidTo[0] = l; lidTo[1] = r; };
    const pop = (i: number) => { eyes[i].plop(4); sound.blip("plop", 3 + i); };
    /** Liegt etwas vor dem Mond? */
    const hidden = () => [...leaves, ...stars, owl].some((t) => !t.parent && (t !== owl || owl.grip) && (leaves.includes(t) ? hypot(mid(t).x - moon.x, mid(t).y - moon.y) < 100 : hypot(t.x - moon.x, t.y - moon.y) < 90));
    /** Mitte eines Blatts */
    const mid = (t: Thing) => st.point(t, t === leaves[0] ? [1372, 872] : [265, 1090]);
    const settle = (t: Thing, h: Spot) => homes.set(t, h);

    return {
      lead: owl,
      *film() {
        gaze = { x: owl.x, y: owl.y }; yield* st.wait(0.4);
        // Ein Auge zu. Da springt das andere auf.
        open(0.5, 0.5); yield* st.wait(0.8);
        open(0.08, 1); pop(1); yield* st.wait(0.65);
        open(1, 0.08); pop(0); yield* st.wait(0.55);
        open(0.08, 1); pop(1); yield* st.wait(0.45);
        open(1); pop(0); pop(1); gaze = moon; yield* st.wait(0.45);
        open(0.55); halo.plop(3); sound.blip("sniff"); yield* st.wait(0.95);
        // Ein Blatt davor!
        const leaf = leaves[0];
        if (leaf.parent && !leaf.grip) {
          flap = 1; yield* st.tween(0.4, (_, a) => { owl.lift = sin(a * PI) * 60; }); owl.lift = 0;
          st.loosen(leaf); leaf.upright = false; sound.blip("whoosh");
          const to = { x: moon.x - 165, y: moon.y - 235, z: -110, s: BIG };
          yield* toss(st, leaf, () => to, 0.75, 130, 0.5); flap = 0;
          if (!leaf.grip) { settle(leaf, to); leaf.plop(4); sound.blip("plop", 2); }
        }
        // Jetzt funkeln die Sterne erst recht
        twinkle = 1; for (const [i, t] of stars.entries()) { t.plop(5); sound.blip("chime", i); yield* st.wait(0.09); }
        open(1); pop(0); pop(1); gaze = stars[1]; yield* st.wait(0.4); gaze = stars[0]; yield* st.wait(0.35); gaze = stars[3]; yield* st.wait(0.35);
        open(0.5); coverTo[0] = coverTo[1] = 1; sound.blip("whoosh"); yield* st.wait(1.1);
        open(1); gaze = moon; coverTo[1] = 0.55; yield* st.wait(1);
        // Der Mond hat verstanden
        moon.plop(3); sound.blip("chime", 2); yield* st.wait(0.4);
        if (!leaf.grip && !leaf.parent && !moon.grip) {
          const x = sky.x, y = sky.y;
          yield* st.tween(1.3, (k) => { bright = 1 - k * 0.95; twinkle = mix(1, 0.1, k); if (!moon.grip) { sky.x = mix(x, mid(leaf).x, k); sky.y = mix(y, mid(leaf).y, k); } });
          leaf.plop(3);
        }
        twinkle = 0.1; yield* st.wait(0.3);
        coverTo[0] = coverTo[1] = 0; gaze = null; yield* st.wait(0.5);
        open(0.45); yield* st.wait(0.5); open(0.08); asleep = true; sound.blip("purr"); yield* st.wait(0.6);
        film = false;
      },
      update(dt) {
        jobs.run();
        const q = min(1, dt * 12), dark = hidden() || Boolean(moon.y < perch);
        bright += ((dark ? 0.06 : 1) - bright) * min(1, dt * (film ? 0 : 3));
        if (!film) {
          twinkle += ((dark ? 0.15 : 0.4) - twinkle) * min(1, dt * 2);
          sleepy = dark ? sleepy + dt : 0;
          if (owl.grip) { open(1); asleep = false; }
          else if (dark && sleepy > 0.3 && !asleep) { const k = lim(1 - (sleepy - 0.3) / 1.8, 0.08, 1); open(k * (sin(st.t * 3) > 0.3 ? 0.9 : 1)); if (k <= 0.08) { asleep = true; open(0.08); sound.blip("purr"); } }
          else if (!dark && lidTo[0] < 0.9) { asleep = false; open(1); pop(0); pop(1); owl.plop(-2.5); }
        }
        st.day += ((mix(-0.32, 0.02, bright)) - st.day) * min(1, dt * 3);
        st.beam(halo, bright * 0.75); st.glow(moon, 0.1 + bright * 0.5); halo.s = 1 + sin(st.t * 1.4) * 0.03;
        stars.forEach((t, i) => { const v = twinkle * (0.6 + 0.4 * sin(st.t * (2.4 + i * 0.5) + i * 2)); st.glow(t, 0.1 + v * 0.55); st.beam(glints[i], v * 0.7); t.r = sin(st.t * 0.8 + i) * 0.1 * (1 + twinkle); });
        for (const [t, h] of homes) { heldNear(st, t, h); if (t.grip) { h.x = t.x; h.y = t.y; } else if (!t.parent) { const k = min(1, dt * 10); t.x += (h.x - t.x) * k; t.y += (h.y + sin(st.t * 1.1 + h.x) * 4 - t.y) * k; t.z += (h.z - t.z) * k; t.s += (h.s - t.s) * k; } }
        // Die Augen gehen allem nach, was sich bewegt
        const held = [moon, ...stars, ...leaves].find((t) => t.grip), at = held ?? gaze ?? (film || asleep ? null : moon), c = st.point(owl, [800, 440]), dx = at ? at.x - c.x : 0, dy = at ? at.y - c.y : 0, d = hypot(dx, dy) || 1;
        for (const i of [0, 1]) {
          lid[i] += (lidTo[i] - lid[i]) * min(1, dt * (lidTo[i] > lid[i] ? 20 : 9));
          const e = eyes[i], p = pups[i], k = at ? min(1, d / 120) : 0; e.wy = max(0.07, lid[i]); e.wx = 1 + (1 - lid[i]) * 0.06;
          p.wy = max(0.07, lid[i]); p.x += (p.spot.x + (i ? 10 : -10) * (at ? 1 : 0) + dx / d * 32 * k - p.x) * q; p.y += (p.spot.y + dy / d * 32 * k * lid[i] - p.y) * q;
          cover[i] += (coverTo[i] - cover[i]) * min(1, dt * 9);
          const w = wings[i], s = i ? -1 : 1, beat = owl.grip || flap ? (0.5 + 0.5 * sin(st.t * 19)) * 0.9 : 0;
          w.r = s * (cover[i] * 2.62 - beat); w.z = w.spot.z + cover[i] * 50; w.x = w.spot.x + s * cover[i] * 25;
        }
        if (!owl.grip && owl.mode === "rest") { owl.y += (perch + 14 - owl.y) * min(1, dt * 8); owl.x = lim(owl.x, -wide() + 200, wide() - 200); owl.z += (0 - owl.z) * min(1, dt * 6); owl.r += (0 - owl.r) * min(1, dt * 6); owl.stretch = asleep ? 0.03 + sin(st.t * 1.7) * 0.018 : 0; }
      },
      watch: () => null,
      *idle() { if (asleep) { owl.plop(1); for (const t of stars) { t.plop(2); yield* st.wait(0.2); } } else { open(0.08, 1); yield* st.wait(0.5); open(1, 0.08); yield* st.wait(0.5); open(1); } },
      taken(t) { film = false; coverTo[0] = coverTo[1] = 0; gaze = null; flap = 0; if (leaves.includes(t)) homes.delete(t); },
      drop(t) {
        if (t === owl) return false;
        if (leaves.includes(t)) {
          const p = st.point(branch, t.home);
          if (hypot(t.x - p.x, t.y - p.y) < 130) { t.join(branch); t.upright = false; t.plop(4); sound.blip("plop"); } else settle(t, { x: t.x, y: t.y, z: -110, s: BIG });
        }
        return true;
      },
      floor: (t) => t === owl ? perch + 14 : undefined,
      landed: () => sound.blip("plop"),
      tap(t) {
        if (t === owl) { asleep = false; sleepy = 0; open(1); pop(0); pop(1); flap = 1; return (function* (): Act { yield* st.hop(owl, 90, 0.5); flap = 0; })(); }
        t.plop(5); sound.blip("chime", stars.indexOf(t) + 1);
      },
    };
  },
};
