// client/play/haus.ts — Das Haus hat Hunger: Es steht auf, schleicht zum Baum und nascht eine Frucht
import * as sound from "../sound";
import { GROUND, hang, Jobs, lim, mix, Sky, sunPieces, twirl } from "./kit";
import type { Act, Script } from "./script";
import type { Theater } from "./theater";
import type { Thing } from "./thing";

const { sin, abs, min, max, hypot, PI } = Math, S = 0.5;
export const haus: Script = {
  scale: S,
  land: { ridge: 2, floor: 2, band: [1030, 1188] },
  pieces: {
    ...sunPieces(0, [1390, 200]),
    wolke: { areas: [1], pivot: [348, 229], kind: "sky", thick: 60 },
    baum: { pivot: [260, 1040], kind: "walk" },
    stamm: { areas: [10, 11], pivot: [260, 1040], on: "baum", thick: 70, step: 12 },
    f1: { areas: [12], pivot: [190, 600], on: "baum", deep: 42, thick: 40, step: 6 }, f2: { areas: [13], pivot: [310, 540], on: "baum", deep: 42, thick: 40, step: 6 }, f3: { areas: [14], pivot: [290, 710], on: "baum", deep: 42, thick: 40, step: 6 },
    haus: { pivot: [830, 1020], kind: "walk" },
    kamin: { areas: [3], pivot: [1050, 470], on: "haus", deep: -30, thick: 60 },
    wand: { areas: [4], pivot: [830, 1020], on: "haus", thick: 130 },
    dach: { areas: [5, 6], pivot: [830, 560], on: "haus", deep: 8, thick: 150 },
    schlund: { areas: [7], pivot: [830, 1020], on: "haus", deep: 66, thick: 4 },
    tuer: { areas: [7], black: [0], pivot: [742, 1020], on: "haus", deep: 74, thick: 12 },
    fensterL: { areas: [8], pivot: [620, 715], on: "haus", deep: 62, thick: 20 }, fensterR: { areas: [9], pivot: [1040, 715], on: "haus", deep: 62, thick: 20 },
    kreuzL: { line: 0, bit: [0, 1], pivot: [620, 715], on: "fensterL", deep: 11, thick: 8 }, kreuzR: { line: 0, bit: [2, 3], pivot: [1040, 715], on: "fensterR", deep: 11, thick: 8 },
    weg: { areas: [15], pivot: [830, 1020], thick: 6 },
    blume: { areas: [16, 17, 18, 19, 20, 21], ink: [1], pivot: [1370, 1160], thick: 26 },
  },
  setup(st: Theater) {
    const house = st.get("haus"), roof = st.get("dach"), pipe = st.get("kamin"), wall = st.get("wand"), door = st.get("tuer"), throat = st.get("schlund"), panes = [st.get("fensterL"), st.get("fensterR")], tree = st.get("baum"), fruits = [st.get("f1"), st.get("f2"), st.get("f3")], flower = st.get("blume"), path = st.get("weg"), sun = st.get("sonne"), rays = st.get("strahlen"), cloud = st.get("wolke"), jobs = new Jobs(), edge = () => st.half(0);
    const K = S * min(1, edge() / 620), eaten = new Set<Thing>(), sky = new Sky(st, (t) => eaten.has(t)); sky.add(sun, hang(st, sun, 0.6, 0.9, 195, -200)); sky.add(cloud, hang(st, cloud, -0.12, 1.1, 190, -200));
    const HOME = edge() * 0.16; house.s = K; house.grab = true; house.faces = 1; house.reach = 420; house.upright = false; house.x = HOME; house.y = GROUND; house.bounce = 0.12;
    tree.s = K * 1.2; tree.x = -edge() * 0.62; tree.y = GROUND; tree.z = -30; tree.grab = true; tree.reach = 200; flower.s = K * 1.15; flower.x = edge() * 0.74; flower.y = GROUND; flower.z = 110; flower.grab = true; flower.reach = 120; flower.upright = true;
    for (const f of fruits) { f.grab = f.peel = true; f.reach = 70; f.rest = 32; f.bounce = 0.35; f.upright = false; }
    path.s = K; path.rx = -PI / 2; path.x = HOME; path.y = GROUND + 3; path.z = 12; path.grab = false; path.upright = false; st.shade(throat, 0.25);
    /** open: Tür. chew: kaut. hot: zu heiß. lid: Fensterläden. tip: schleicht auf Zehenspitzen. */
    let open = 0, openTo = 0, chew = 0, hot = 0, lid = 1, lidTo = 1, tip = 0, step = 0, lean = 0, up = 0, gaze: { x: number; y: number } | null = null, film = true, away = 0;
    const smoke = [0, 1, 2].map(() => { const q = st.copy("wolke"); q.grab = false; q.upright = false; return { t: q, a: 9 }; });
    const mouth = () => { const p = st.point(house, [830, 880]); return { x: p.x, y: p.y, z: p.z + 60 }; };
    const blink = function* (s = 0.1): Act { lidTo = 0.08; yield* st.wait(s); lidTo = 1; yield* st.wait(0.12); };
    /** Kauen, schlucken, und nach einer Weile hängt alles wieder an seinem Platz */
    function* munch(t: Thing): Act {
      const fruit = fruits.includes(t), s0 = t.s; openTo = 1; eaten.add(t); t.mode = "rest";
      if (t.parent) st.loosen(t); t.upright = false; const from = { x: t.x, y: t.y, z: t.z }, r0 = t.r;
      yield* st.tween(0.32, (k, a) => { if (t.grip) return; const p = mouth(); t.x = mix(from.x, p.x, k); t.y = mix(from.y, p.y, k) + sin(a * PI) * 50; t.z = mix(from.z, p.z + 30, k); t.s = mix(s0, min(s0, t === sun ? 0.42 : t === cloud ? 0.5 : s0), k); t.r = mix(r0, 0, k); });
      if (t.grip) { eaten.delete(t); openTo = 0; return; }
      t.hidden = true; openTo = 0; house.plop(3); sound.blip("plop"); yield* st.wait(0.2);
      for (let i = 0; i < (fruit ? 4 : 2); i++) { chew = 1; sound.blip("thud"); jobs.add(st.tween(0.1, (k) => { open = 0.35 * (1 - k); })); yield* st.wait(0.2); }
      chew = 0; house.plop(-2); sound.blip("plop", 3);
      if (t === sun) {
        // Viel zu heiß!
        sound.blip("inhale"); yield* st.tween(0.7, (k) => { hot = k; }); openTo = 1; yield* st.wait(0.12); spit(t, 520); yield* st.tween(0.5, (k) => { hot = 1 - k; }); hot = 0; openTo = 0; return;
      }
      if (t === cloud) { roof.plop(4); for (let i = 0; i < 3; i++) { smoke[i].a = 0; pipe.plop(5); sound.blip("whoosh"); yield* st.wait(0.34); } yield* st.wait(0.9); eaten.delete(t); sky.reset(t); const p = st.point(house, [1050, 230]); Object.assign(t, { x: p.x, y: p.y, z: -40, s: 0.1, hidden: false }); return; }
      if (t === flower) { yield* st.wait(0.3); openTo = 1; yield* st.wait(0.12); spit(t, 300); yield* st.wait(0.3); openTo = 0; return; }
      // Am Baum wächst gleich eine neue
      jobs.add((function* (): Act { yield* st.wait(3.2); eaten.delete(t); t.join(tree); t.hidden = false; t.upright = false; yield* st.tween(0.7, (k) => { t.s = max(0.02, k); }); t.plop(4); sound.blip("plop", 4); })());
    }
    function spit(t: Thing, v: number): void { const p = mouth(); eaten.delete(t); Object.assign(t, { x: p.x, y: p.y, z: p.z + 40, hidden: false }); sound.blip("boing"); house.plop(-5); if (t === sun) { const h = sky.reset(t); h.x = lim(h.x, -edge(), edge()); t.s = 0.42; } else { t.s = K * 1.15; t.mode = "fall"; t.vx = edge() * 1.1; t.vy = v * 1.8; } }
    /** Aufstehen und auf Zehenspitzen hin */
    function* sneak(to: () => number, v: number): Act { for (let n = 0; n < 7 && !house.grip; n += st.dt) { const d = to() - house.x; if (abs(d) < 5) break; house.x += Math.sign(d) * min(abs(d), v * st.dt) * (0.35 + abs(sin(step)) * 0.9); tip = 1; yield; } tip = 0; }
    function* snack(): Act {
      const f = fruits.find((q) => q.parent === tree && !q.hidden && !q.grip); if (!f) return;
      away = 1; up = 1; sound.blip("boing"); yield* st.wait(0.4); gaze = tree;
      yield* sneak(() => tree.x + 470 * K, 210); yield* st.wait(0.2);
      yield* st.tween(0.5, (k) => { lean = k * 0.2; }); tree.sway(1.2); yield* st.wait(0.25);
      if (!f.grip && f.parent) yield* jobs.wait(munch(f));
      yield* st.tween(0.35, (k) => { lean = 0.2 * (1 - k); }); lidTo = 0.5; yield* st.wait(0.3); lidTo = 1; gaze = null;
      yield* sneak(() => HOME, 330); up = 0; away = 0; yield* st.wait(0.15); house.plop(5); sound.blip("thud"); yield* st.wait(0.2);
      roofJump = 1; sound.blip("boing"); yield* st.wait(0.5);
    }
    let roofJump = 0, rj = 0;

    return {
      lead: house,
      *film() {
        lid = lidTo = 0.08; yield* st.wait(0.35); lidTo = 0.55; yield* st.wait(0.3); yield* blink(); yield* st.wait(0.15); yield* blink();
        // Gähnen und strecken
        openTo = 1; sound.blip("inhale"); lidTo = 0.3; yield* st.tween(0.7, (k) => { house.stretch = k * 0.13; }); roofJump = 0.7; yield* st.wait(0.3); openTo = 0; lidTo = 1; yield* st.tween(0.25, (k) => { house.stretch = 0.13 * (1 - k); }); roofJump = 0.6; sound.blip("plop"); pipe.plop(5);
        yield* st.wait(0.5);
        // Da knurrt etwas
        chew = 0.8; sound.blip("purr"); yield* st.wait(0.75); chew = 0; yield* st.wait(0.25); gaze = tree; yield* st.wait(0.35); house.plop(2); yield* st.wait(0.45);
        yield* snack(); yield* blink(); gaze = null; film = false;
      },
      update(dt) {
        jobs.run(); sky.update(dt);
        open += (openTo - open) * min(1, dt * 16); lid += (lidTo - lid) * min(1, dt * 18);
        door.ry = -open * 1.75; throat.hidden = open < 0.03;
        // Die Fenster schauen hinterher
        const held = [...fruits, sun, cloud, flower].find((t) => t.grip), f = st.where(0), at = held ?? f ?? gaze, c = st.point(house, [830, 715]), dx = at ? at.x - c.x : 0, dy = at ? at.y - c.y : 0, d = hypot(dx, dy) || 1, q = min(1, dt * 10);
        panes.forEach((p) => { p.x += (p.spot.x + dx / d * 30 * min(1, d / 100) - p.x) * q; p.y += (p.spot.y + dy / d * 24 * min(1, d / 100) - p.y) * q; p.wy = max(0.07, lid) * (1 + hot * 0.15); });
        if (!film && held && hypot(held.x - mouth().x, held.y - mouth().y) < 330) openTo = 1; else if (!film && held) openTo = 0;
        step += tip * dt * 11; rj += (roofJump - rj) * min(1, dt * 22); roofJump *= 1 - min(1, dt * 7);
        const shake = (chew + hot * 1.4) * sin(st.t * 42);
        wall.wx = 1 + shake * 0.012; roof.lift = rj * 62 + abs(shake) * 7; roof.r = shake * 0.012; pipe.lift = rj * 95 + hot * abs(sin(st.t * 31)) * 26; st.glow(wall, hot * 0.22); st.glow(roof, hot * 0.22);
        if (!house.grip && house.mode === "rest") {
          house.lift += ((up ? 26 + tip * abs(sin(step)) * 26 : 0) - house.lift) * min(1, dt * 14); house.r += (lean + tip * sin(step) * 0.055 - house.r) * min(1, dt * 14); house.z += ((away ? 40 : 0) - house.z) * min(1, dt * 5); house.y += (GROUND - house.y) * min(1, dt * 15);
          if (!away && abs(house.x - HOME) > 4 && !film) house.r += sin(st.t * 12) * 0.002;
        } else { house.lift = 0; lean = 0; up = 0; away = 0; tip = 0; }
        for (const s of smoke) { s.a += dt; const u = s.a / 1.7; s.t.hidden = u > 1; if (u > 1) continue; if (s.a < dt * 1.5) { const p = st.point(house, [1050, 225]); Object.assign(s.t, { x: p.x, y: p.y, z: -30 }); } s.t.y += 150 * dt; s.t.x += sin(s.a * 4) * 40 * dt + 20 * dt; s.t.s = 0.16 + u * 0.4; if (u > 0.75) s.t.s *= (1 - u) * 4; }
      },
      watch: () => null,
      *idle() { if (fruits.some((f) => f.parent === tree)) yield* snack(); else yield* blink(); },
      taken(t) { film = false; gaze = null; if (t === house) { lidTo = 1; house.stretch = 0; } if (t === tree) lidTo = 1; },
      drop(t) {
        if (t === house || t === tree) return false;
        const p = mouth(); openTo = 0;
        if (hypot(t.x - p.x, t.y - p.y) < 190 && !eaten.has(t)) { jobs.add(munch(t)); return true; }
        if (fruits.includes(t)) { const h = st.point(tree, t.home); if (hypot(t.x - h.x, t.y - h.y) < 130) { t.join(tree); t.upright = false; t.plop(4); sound.blip("plop", 2); return true; } return false; }
        return t !== flower;
      },
      landed: (t) => sound.blip(t === house ? "thud" : "plop"),
      tap(t) {
        if (fruits.includes(t)) { if (!t.parent) { t.mode = "fall"; t.vy = 500; } else t.plop(5); return; }
        if (t === house) { roofJump = 1; sound.blip("boing"); pipe.plop(5); return blink(); }
        if (t === tree) { tree.sway(2); sound.blip("plop"); const f = fruits.find((q) => q.parent === tree && !q.hidden); if (f) { st.loosen(f); f.upright = false; f.z += 60; f.mode = "fall"; } return; }
        t.plop(4); if (t === sun) twirl(st, jobs, rays);
      },
    };
  },
};
