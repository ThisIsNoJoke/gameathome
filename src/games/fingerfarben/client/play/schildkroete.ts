// client/play/schildkroete.ts — Wo kommt was heraus? Im Panzer gerät alles durcheinander
import * as sound from "../sound";
import { GROUND, hang, Jobs, lim, mix, Sky, sunPieces, twirl, once } from "./kit";
import type { Act, Script } from "./script";
import type { Theater } from "./theater";
import type { Thing } from "./thing";

const { sin, abs, min, PI } = Math, S = 0.55;
/** Ein Körperteil: out soll es draußen sein, e wie weit es ist, alt am falschen Loch */
type Limb = { t: Thing; to: { x: number; y: number; r: number; turn: boolean }; out: boolean; e: number; ev: number; alt: boolean };
export const schildkroete: Script = {
  scale: S,
  land: { ridge: 2, floor: 2, band: [1040, 1188] },
  pieces: {
    ...sunPieces(0, [1370, 200]),
    wolke: { areas: [1], pivot: [317, 227], kind: "sky", thick: 60 },
    kroete: { pivot: [620, 1060], kind: "walk" },
    schwanz: { areas: [3], pivot: [205, 865], on: "kroete", deep: -20, thick: 30 },
    b1: { areas: [4], pivot: [405, 870], on: "kroete", deep: -34, thick: 50 }, b2: { areas: [5], pivot: [925, 870], on: "kroete", deep: -34, thick: 50 },
    kopf: { areas: [6, 16, 17], ink: [0], black: [0], pivot: [1020, 850], on: "kroete", deep: -12, thick: 70 },
    panzer: { areas: [7, 8, 9, 10, 11, 12, 13], pivot: [620, 900], on: "kroete", thick: 120 },
    b3: { areas: [14], ink: [1], pivot: [530, 880], on: "kroete", deep: 44, thick: 50 }, b4: { areas: [15], ink: [2], pivot: [810, 880], on: "kroete", deep: 44, thick: 50 },
  },
  setup(st: Theater) {
    const kit = st.get("kroete"), shell = st.get("panzer"), head = st.get("kopf"), cloud = st.get("wolke"), sun = st.get("sonne"), rays = st.get("strahlen"), jobs = new Jobs(), edge = () => st.half(0) - 330;
    const sky = new Sky(st); sky.add(sun, hang(st, sun, 0.6, 0.95, 200, -300)); const over = sky.add(cloud, hang(st, cloud, -0.35, 1.2, 190, -200));
    const limb = (n: string, x: number, y: number, r: number, turn = false): Limb => ({ t: st.get(n), to: { x, y, r, turn }, out: true, e: 1, ev: 0, alt: false });
    const face = limb("kopf", -400, 205, 0, true), tail = limb("schwanz", 395, 215, 0, true), legs = [limb("b1", -275, 590, PI + 0.4), limb("b3", -95, 668, PI + 0.1), limb("b4", 95, 668, PI - 0.1), limb("b2", 275, 590, PI - 0.4)], all = [face, tail, ...legs];
    kit.grab = true; kit.faces = 1; kit.upright = false; kit.reach = 520; kit.s = S; kit.x = -edge() * 0.75; kit.y = GROUND;
    /** legs out → steht. over: liegt auf dem Rücken. */
    let pace = 0, step = 0, turned = 0, back = 0, spin = 0, rattle = 0, nod = 0, peer = 0, still = 0, stand = 1;
    const tuck = (list = all) => { for (const q of list) q.out = false; };
    const show = (list: Limb[], alt: boolean) => { if (back) { rattle = 0; return; } for (const q of list) { q.alt = alt; q.out = true; } };
    const low = () => GROUND + mix(-150 * (1 - stand), 668, turned) * S;
    function* walk(to: () => number, v = 150): Act { for (let n = 0; n < 9 && !kit.grip; n += st.dt) { const d = to() - kit.x; if (abs(d) < 5) break; kit.x += Math.sign(d) * min(abs(d), v * st.dt); pace = Math.sign(d) * v / 150; yield; } pace = 0; }
    function gulp(): void { tuck(); kit.plop(-3); sound.blip("plop"); }
    /** Irgendetwas kommt irgendwo heraus, meistens falsch */
    function* surprise(kind = Math.random() * 3 | 0): Act {
      gulp(); yield* st.wait(0.55); rattle = 1; yield* st.wait(0.5); rattle = 0;
      if (kind === 0) { show([face], true); sound.blip("plop", 3); yield* st.wait(1.1); tuck(); yield* st.wait(0.35); }
      else if (kind === 1) { for (const q of legs) { show([q], true); sound.blip("plop", legs.indexOf(q) + 1); yield* st.wait(0.09); } yield* st.wait(1.2); tuck(); yield* st.wait(0.35); }
      else { show([tail], true); show([face], true); sound.blip("plop", 2); yield* st.wait(1.2); tuck(); yield* st.wait(0.35); }
      yield* right();
    }
    /** Alles wieder da, wo es hingehört */
    function* right(): Act { for (const [i, q] of [legs, [face], [tail]].entries()) { show(q, false); kit.plop(2); sound.blip("plop", i + 1); yield* st.wait(0.16); } yield* st.wait(0.3); }
    function* recover(): Act { back = 0; sound.blip("boing"); yield* st.wait(0.55); sound.blip("thud"); kit.plop(3); yield* right(); }

    return {
      lead: kit,
      *film() {
        yield* walk(() => -edge() * 0.1, 190);
        // Ein Schatten! Schnell weg.
        const x = over.x; jobs.add(st.tween(1.3, (k) => { if (!cloud.grip) over.x = mix(x, kit.x - 20, k); }));
        st.day = 0.35; yield* st.wait(0.5); nod = 0.2; yield* st.wait(0.45);
        nod = 0; gulp(); sound.blip("thud");
        yield* st.wait(0.6);
        jobs.add(st.tween(1.6, (k) => { if (!cloud.grip) over.x = mix(kit.x - 20, -st.half(-200) * 0.05, k); }));
        st.day = 1; yield* st.wait(0.7); rattle = 0.6; yield* st.wait(0.6); rattle = 0; yield* st.wait(0.15);
        // Hinten ist falsch
        show([face], true); sound.blip("plop", 3); yield* st.wait(0.8); peer = 1; yield* st.wait(0.35); peer = 0; yield* st.wait(0.35); sound.blip("sniff"); tuck();
        yield* st.wait(0.35); rattle = 1; yield* st.wait(0.65); rattle = 0; yield* st.wait(0.15);
        // Oben auch
        for (const [i, q] of legs.entries()) { show([q], true); sound.blip("plop", i + 1); yield* st.wait(0.12); }
        yield* st.wait(1.5); tuck();
        yield* st.wait(0.35); rattle = 1.5; yield* st.wait(0.85); rattle = 0; yield* st.wait(0.2);
        yield* right();
        // Ist hinten auch alles richtig?
        peer = 1; yield* st.wait(0.75); tail.t.plop(4); sound.blip("chime", 3); yield* st.wait(0.6); peer = 0; yield* st.wait(0.3);
        yield* st.hop(kit, 60, 0.4); yield* walk(() => edge() * 0.35, 170);
      },
      update(dt) {
        jobs.run(); sky.update(dt);
        for (const q of all) {
          const a = ((q.out ? 1 : 0) - q.e) * 260 - q.ev * 19; q.ev += a * dt; q.e += q.ev * dt;
          if (!q.out && q.e < 0) { q.e = 0; q.ev = 0; }
          const t = q.t, s = t.spot, p = q.alt ? q.to : { x: s.x, y: s.y, r: 0, turn: false }, k = q.e, mid = { x: p.x * 0.5, y: mix(p.y, 380, 0.5) };
          t.x = mix(mid.x, p.x, k); t.y = mix(mid.y, p.y, k); t.s = mix(0.5, 1, lim(k)); t.hidden = false;
          t.z = (q.alt || k < 0.75) ? -36 : s.z; t.ry = p.turn ? PI : 0; t.r = p.r;
          if (q.alt && legs.includes(q)) t.r += sin(st.t * 13 + legs.indexOf(q) * 1.7) * 0.28 * lim(k);
        }
        if (face.out && !face.alt && peer) { head.ry = PI; head.z = 110; head.y += 30; } else if (face.out && face.alt && peer) head.ry = 0;
        head.r += nod + sin(st.t * 2) * 0.02; tail.t.r += sin(st.t * 5) * 0.12;
        const walkers = legs.filter((q) => !q.alt); stand = walkers.length ? lim(walkers.reduce((a, q) => a + lim(q.e), 0) / 4) : 0;
        step += pace * dt * 9; if (!kit.grip) legs.forEach((q, i) => { if (!q.alt && pace) q.t.r = sin(step + (i % 2) * PI) * 0.32; });
        else legs.forEach((q, i) => { if (!q.alt) q.t.r = sin(st.t * 15 + i * 2) * 0.3; });
        if (pace) st.look(kit, pace); 
        shell.r = rattle * sin(st.t * 34) * 0.05; shell.lift = rattle * abs(sin(st.t * 27)) * 14;
        // Auf dem Rücken kreiselt sie
        turned += lim(back - turned, -dt * 2.6, dt * 3.4);
        if (spin) { kit.ry += spin * dt; spin *= 1 - min(1, dt * 0.75); if (abs(spin) < 1.2 && abs(sin(kit.ry / 2)) < 0.15) { spin = 0; kit.ry = 0; } }
        kit.r = turned * PI + (turned > 0.9 && !spin ? sin(st.t * 3) * 0.05 : 0);
        if (!kit.grip && kit.mode === "rest") { kit.y = low() + sin(turned * PI) * 150 * (back ? 0 : 1); kit.z += (0 - kit.z) * min(1, dt * 5); }
        still = back && !spin && turned > 0.95 && !kit.grip ? still + dt : 0;
      },
      watch: () => still > 1.3 ? recover() : null,
      *idle() { if (back) return; yield* Math.random() < 0.5 ? surprise() : walk(once((kit.x > 0 ? -1 : 1) * edge() * 0.5)); },
      taken(t) { if (t === kit) { spin = 0; pace = 0; rattle = 0; if (!all.every((q) => q.out && !q.alt) && !back) show(all, false); } },
      drop(t) {
        if (t !== kit) return true;
        // Von hoch oben landet sie auf dem Rücken
        if (kit.y > GROUND + 190) { back = 1; tuck(); }
        return false;
      },
      floor: (t) => t === kit ? low() : undefined,
      landed(t) { sound.blip("thud"); if (t === kit && back) { spin = 15 * (Math.random() < 0.5 ? -1 : 1); sound.blip("whoosh"); } },
      tap(t) {
        if (t === kit) { if (back) { spin = 17; still = 0; sound.blip("whoosh"); return; } return surprise(); }
        t.plop(4); if (t === sun) twirl(st, jobs, rays);
      },
    };
  },
};
