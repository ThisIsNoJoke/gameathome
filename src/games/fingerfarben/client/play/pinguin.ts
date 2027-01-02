// client/play/pinguin.ts — Der Hut läuft weg: Darunter friert ein Fisch, und der darf ihn behalten
import * as sound from "../sound";
import { GROUND, hang, Jobs, lim, mix, Sky, sunPieces, toss, twirl, once } from "./kit";
import type { Act, Script } from "./script";
import type { Theater } from "./theater";
import type { Thing } from "./thing";

const { sin, abs, min, max, hypot, PI } = Math, S = 0.48;
export const pinguin: Script = {
  scale: S,
  land: { ridge: 1, floor: 1, band: [1010, 1188] },
  pieces: {
    ...sunPieces(0, [270, 220]),
    berg: { areas: [2, 3], pivot: [1345, 940], thick: 70 },
    pinguin: { pivot: [770, 700], kind: "walk" },
    fussL: { areas: [4], pivot: [650, 1060], on: "pinguin", deep: 20, thick: 60 }, fussR: { areas: [5], pivot: [890, 1060], on: "pinguin", deep: 20, thick: 60 },
    armL: { areas: [6], pivot: [535, 590], on: "pinguin", deep: -14, thick: 40 }, armR: { areas: [7], pivot: [1005, 590], on: "pinguin", deep: -14, thick: 40 },
    rumpf: { areas: [8, 9, 10, 11, 12, 13], black: [0, 1], pivot: [770, 1060], on: "pinguin", thick: 90 },
    schal: { areas: [14, 15], pivot: [770, 590], on: "pinguin", deep: 50, thick: 30 },
    hut: { areas: [16, 17, 18], pivot: [770, 292], on: "pinguin", deep: 24, thick: 90 },
    fisch: { areas: [19], black: [2], pivot: [270, 1090], thick: 50 },
  },
  setup(st: Theater) {
    const pen = st.get("pinguin"), feet = [st.get("fussL"), st.get("fussR")], arms = [st.get("armL"), st.get("armR")], hat = st.get("hut"), scarf = st.get("schal"), fish = st.get("fisch"), hill = st.get("berg"), sun = st.get("sonne"), rays = st.get("strahlen"), jobs = new Jobs(), edge = () => st.half(0);
    const sky = new Sky(st); sky.add(sun, hang(st, sun, -0.3, 0.9, 200, -300));
    hill.x = edge() * 0.62; hill.y = GROUND - 4; hill.z = -420; hill.s = 0.85; hill.grab = false;
    for (const t of [pen, hat, scarf, fish]) { t.grab = true; t.upright = false; }
    for (const t of [hat, scarf]) t.peel = true;
    pen.x = -edge() * 0.72; pen.y = GROUND + 436 * S; pen.rest = 436; pen.reach = 300; fish.s = S; fish.rest = 70; fish.x = edge() * 0.42; fish.y = GROUND + 70 * S; fish.z = 60; fish.reach = 120; hat.rest = 6; scarf.rest = 40; hat.bounce = 0.3;
    /** lie: soll liegen. down: liegt schon so weit. v: Rutschtempo. drag: So griffig ist das Eis. */
    let lie = 0, down = 0, way = 1, v = 0, drag = 0.9, step = 0, walking = 0, pair = false, cover = 0, still = 0, cold = 0, film = true;
    const tall = () => GROUND + mix(436, 300, down) * S;
    const worn = (t: Thing) => t.parent === hat.parent;
    /** Der Hut passt allen */
    function wear(t: Thing): void {
      if (t === pen) hat.join(pen);
      else { st.stick(hat, t); hat.s = t === fish ? 0.62 : S / t.s; hat.r = t === fish ? 0.16 : t === sun ? -0.12 : 0.05; hat.x = t === fish ? -84 : t === hill ? 75 : 0; hat.y = t === fish ? 48 : t === hill ? 372 : 88; hat.z = t === fish ? 12 : 20; }
      hat.upright = false; hat.plop(4); t.plop(2); sound.blip("plop", 3); cover = 0;
    }
    /** Der Hut steht über dem Fisch, man sieht nur noch den Hut */
    function hide(): void { st.stick(hat, fish); hat.s = 0.98; hat.x = 0; hat.y = -68; hat.z = 40; hat.r = 0; hat.plop(3); sound.blip("plop"); cover = 0.01; }
    const wrap = () => { st.stick(scarf, fish); Object.assign(scarf, { s: 0.4, x: 26, y: -4, z: 26, r: 1.5, upright: false }); scarf.plop(4); fish.plop(3); sound.blip("plop", 4); };
    function* waddle(to: () => number, speed = 260): Act {
      lie = 0;
      for (let n = 0; n < 8 && !pen.grip; n += st.dt) { const d = to() - pen.x; if (abs(d) < 6) break; pen.x += Math.sign(d) * min(abs(d), speed * st.dt); walking = 1; yield; }
      walking = 0;
    }
    function slip(speed: number, grip = 0.9): void { lie = 1; way = Math.sign(speed) || 1; v = speed; drag = grip; sound.blip("whoosh"); }
    function* hopAway(d: number): Act { const x = fish.x, to = lim(x + d, -edge() + 130, edge() - 130); sound.blip("boing"); yield* st.tween(0.45, (k, a) => { if (fish.grip) return; fish.x = mix(x, to, k); fish.lift = sin(a * PI) * 95; fish.r = sin(a * PI * 2) * 0.16; }); fish.r = fish.lift = 0; fish.plop(3); }
    const above = () => ({ x: pen.x, y: pen.y + 560 * S, z: 60, s: S });

    return {
      lead: pen,
      *film() {
        yield* waddle(() => -edge() * 0.42, 300);
        // Hoppla! Auf dem Bauch weiter, und der Hut fliegt davon
        for (const a of arms) a.plop(4);
        slip(560, 1.25); sound.blip("boing");
        st.loosen(hat); hat.upright = false;
        yield* toss(st, hat, () => ({ x: fish.x, y: GROUND + 4, z: 100, s: S }), 0.85, 330, -PI * 2);
        if (!hat.grip) { hat.r = 0; hide(); }
        while (lie) yield;
        yield* st.wait(0.35); hat.parent && arms.forEach((a) => a.plop(3)); sound.blip("sniff");
        yield* waddle(() => fish.x - 300); yield* st.wait(0.3);
        if (hat.parent === fish) yield* hopAway(150);
        yield* st.wait(0.45);
        yield* waddle(() => fish.x - 290, 230); yield* st.wait(0.2);
        if (hat.parent === fish) yield* hopAway(150);
        yield* st.wait(0.3);
        yield* waddle(() => fish.x - 270, 420);
        if (hat.parent === fish) {
          // Hab ihn! Oh. Da sitzt ja einer und friert.
          st.loosen(hat); hat.upright = false; cover = 0; cold = 1;
          yield* toss(st, hat, above, 0.35, 60); sound.blip("plop", 2);
          for (let a = 0; a < 1.3 && !hat.grip; a += st.dt) { Object.assign(hat, above()); pen.r = -0.1 * min(1, a * 3); yield; }
          if (!hat.grip) { yield* toss(st, hat, () => { const p = st.point(fish, [208, 1056]); return { x: p.x, y: p.y, z: p.z + 12, s: S * 0.62 }; }, 0.5, 80, 0); if (!hat.grip) wear(fish); }
          yield* st.wait(0.3);
          if (scarf.parent === pen && !scarf.grip) { st.loosen(scarf); scarf.upright = false; yield* toss(st, scarf, () => ({ x: fish.x + 12, y: fish.y, z: fish.z + 26, s: S * 0.4 }), 0.6, 150, 1.5); if (!scarf.grip) wrap(); }
          cold = 0; sound.blip("chime", 3);
          yield* st.hop(fish, 70, 0.4); yield* st.hop(pen, 50, 0.35);
        }
        // Zusammen auf dem Bauch davon
        yield* together();
        film = false;
      },
      update(dt) {
        jobs.run(); sky.update(dt);
        down += (lie - down) * min(1, dt * (lie ? 13 : 7));
        if (pen.grip || pen.mode !== "rest") { lie = 0; v = 0; walking = 0; for (const [i, a] of arms.entries()) a.r = (i ? 1 : -1) * (-0.5 - sin(st.t * 16) * 0.35); pen.r += (sin(st.t * 9) * 0.06 - pen.r) * min(1, dt * 9); }
        else {
          if (lie) {
            pen.x += v * dt; v *= 1 - min(1, dt * drag);
            const far = edge() + 360; if (abs(pen.x) > far) { pen.x = -far * Math.sign(pen.x); if (pair) fish.x = pen.x + way * 290; }
            if (abs(v) < 70 && abs(pen.x) < edge() - 120) { lie = 0; v = 0; pair = false; pen.plop(3); sound.blip("plop"); } else if (abs(v) < 70) v = 260 * way;
          }
          step += walking * dt * 12;
          const sway = walking * sin(step) * 0.1;
          pen.r += (mix(sway, -way * 1.45, down) - pen.r) * min(1, dt * 16);
          pen.y = tall(); pen.z += (0 - pen.z) * min(1, dt * 6);
          feet.forEach((f, i) => { f.lift = walking * max(0, sin(step + i * PI)) * 46; f.r = lie ? sin(st.t * 20 + i * PI) * 0.2 * min(1, abs(v) / 300) : 0; });
          arms.forEach((a, i) => { const s = i ? 1 : -1; a.r += (s * (lie ? 0.75 : walking * 0.3 + sin(st.t * 2) * 0.03) - a.r) * min(1, dt * 12); });
        }
        if (pair && !fish.grip) { const d = pen.x + way * 290 - fish.x; fish.x += abs(d) > edge() ? d : d * min(1, dt * 9); fish.r = sin(st.t * 9) * 0.05; if (!lie) pair = false; }
        // Wer friert, zittert
        fish.wx = 1 + (cold ? sin(st.t * 60) * 0.035 : 0);
        if (cover && !fish.grip) cover += dt;
        const lost = !hat.parent && !hat.grip && hat.mode === "rest"; still = lost ? still + dt : 0;
      },
      watch() {
        if (jobs.busy || pen.grip || lie) return null;
        // Liegt der Hut über dem Fisch, läuft er davon
        if (cover > 0.7 && !fish.grip && hat.parent === fish) { cover = 0.01; return hopAway((fish.x > 0 ? -1 : 1) * (150 + Math.random() * 130)); }
        if (!film && !hat.parent && !hat.grip && hat.mode === "rest" && !fish.grip && fish.mode === "rest" && abs(hat.x - fish.x) < 70 && hat.y < GROUND + 60) { hide(); return null; }
        // Vergessen wird er nicht
        if (still > 3.5) { still = 0; return fetch(); }
        return null;
      },
      *idle() { if (hat.parent === fish && cover === 0) yield* together(); else { yield* waddle(once((pen.x > 0 ? -1 : 1) * edge() * 0.35)); } },
      taken(t) { if (t === hat || t === fish) cover = 0; cold = 0; if (t === fish) pair = false; if (t === hat || t === scarf) { t.upright = true; still = 0; } },
      drop(t) {
        if (t === sun) return true;
        if (t === pen) { const speed = pen.vx; if (abs(speed) > 260 && pen.y < GROUND + 620 * S) { pen.mode = "rest"; slip(lim(speed * 1.1, -1500, 1500), 0.8); return true; } return false; }
        if (t === fish) return false;
        const head = st.point(pen, [770, 292]), nose = st.point(fish, [208, 1056]), neck = st.point(pen, [770, 590]);
        if (t === scarf) { if (hypot(t.x - fish.x, t.y - fish.y) < 120) { wrap(); return true; } if (hypot(t.x - neck.x, t.y - neck.y) < 170) { t.join(pen); t.upright = false; t.plop(4); sound.blip("plop", 2); return true; } return false; }
        if (hypot(t.x - head.x, t.y - head.y) < 150) { wear(pen); return true; }
        if (hypot(t.x - nose.x, t.y - nose.y) < 105) { if (t.y < nose.y - 6) hide(); else wear(fish); return true; }
        for (const q of [hill, sun]) {
          const z = t.z, p = q === hill ? st.point(hill, [1420, 560]) : sun;
          st.slide(t, q.z);
          if (hypot(t.x - p.x, t.y - p.y) < (q === hill ? 240 : 150)) { wear(q); return true; }
          st.slide(t, z);
        }
        return false;
      },
      floor: (t) => t === pen ? tall() : undefined,
      landed(t) { sound.blip(t === pen ? "thud" : "plop"); if (t === fish) fish.r = 0; },
      tap(t) {
        if (t === pen) { if (hat.parent === fish) return together(); slip((pen.x > 0 ? -1 : 1) * 900, 0.8); return; }
        if (t === fish || (t === hat && worn(fish))) return hopAway((fish.x > 0 ? -1 : 1) * 160);
        t.plop(4); if (t === sun) twirl(st, jobs, rays);
      },
    };
    /** Seite an Seite einmal rechts hinaus und links wieder herein */
    function* together(): Act {
      if (fish.grip || pen.grip) return;
      const d = fish.x > pen.x ? 1 : -1;
      pair = true; slip(d * 1000, 0.05); const from = pen.x;
      let round = false;
      for (let n = 0; n < 6 && lie; n += st.dt) { if ((pen.x - from) * d < -20) round = true; if (round && pen.x * d > -edge() * 0.55) drag = 1.9; yield; }
      yield* st.wait(0.3);
    }
    /** Holt den Hut und setzt ihn wieder auf */
    function* fetch(): Act {
      yield* waddle(() => lim(hat.x, -edge() + 150, edge() - 150) - 190 * Math.sign(hat.x - pen.x));
      if (hat.grip || hat.parent) return;
      yield* toss(st, hat, () => { const p = st.point(pen, [770, 292]); return { x: p.x, y: p.y, z: p.z + 24, s: S }; }, 0.5, 160, 0);
      if (!hat.grip && !hat.parent) wear(pen);
    }
  },
};
