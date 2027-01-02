// client/play/boot.ts — Die Welle spielt Fangen: Sie wirft das Boot in die Luft und fängt es wieder auf
import * as sound from "../sound";
import { hang, heldNear, Jobs, lim, mix, sunPieces, twirl, type Spot } from "./kit";
import type { Act, Script } from "./script";
import type { Theater } from "./theater";
import type { Thing } from "./thing";

const { sin, atan2, abs, min, max, exp, PI } = Math, S = 0.46;
type Wave = { x: number; h: number; to: number; w: number; v: number; age: number; held: boolean; quick: number };
type Float = { t: Thing; home: Spot; on: boolean; /** so tief taucht es ein */ dip: number };
export const boot: Script = {
  scale: S,
  pieces: {
    ...sunPieces(0, [240, 230]),
    wolke: { areas: [1], pivot: [1299, 258], kind: "sky", thick: 60 },
    vogel: { line: 0, pivot: [1350, 500], kind: "sky", thick: 12 },
    hinten: { areas: [12], pivot: [800, 980], kind: "sky", thick: 10, step: 20 },
    boot: { pivot: [790, 960], kind: "sky" },
    mast: { areas: [2], pivot: [750, 760], on: "boot", thick: 50 },
    segelR: { areas: [3, 5], pivot: [790, 740], on: "boot", thick: 40 }, segelL: { areas: [4], pivot: [710, 740], on: "boot", thick: 40 },
    flagge: { areas: [6], pivot: [752, 110], on: "boot", thick: 34 },
    rumpf: { areas: [7, 8, 9, 10, 11], pivot: [790, 900], on: "boot", thick: 120 },
    vorn: { areas: [13], pivot: [800, 1100], kind: "sky", thick: 10, step: 20 },
  },
  setup(st: Theater) {
    const ship = st.get("boot"), flag = st.get("flagge"), sails = [st.get("segelL"), st.get("segelR")], sun = st.get("sonne"), rays = st.get("strahlen"), cloud = st.get("wolke"), bird = st.get("vogel"), jobs = new Jobs(), wide = () => st.half(0), high = () => st.ceiling(0);
    const sea = -high() + min(270, high() * 0.5), back = st.get("hinten"), front = st.get("vorn");
    back.s = front.s = 1; back.x = front.x = 0; back.y = sea; back.z = -90; front.y = sea - 62; front.z = 95; back.upright = front.upright = false;
    const rear = st.sheet(back, sea + high() + 420), fore = st.sheet(front, sea + high() + 420);
    const floats: Float[] = [{ t: sun, home: hang(st, sun, -0.38, 0.9, wide() < 620 ? 350 : 195, -40), on: false, dip: -60 }, { t: cloud, home: hang(st, cloud, 0.52, 1, 250, -40), on: false, dip: -25 }];
    bird.x = wide() * 0.18; bird.y = high() * 0.42; bird.z = -260; bird.s = 1; bird.grab = true;
    for (const t of [ship, flag, ...sails]) t.upright = false;
    ship.grab = true; flag.grab = flag.peel = true; ship.reach = 500; ship.faces = 1; ship.x = -wide() * 0.3; ship.z = 0;
    const waves: Wave[] = [];
    /** air: Das Boot fliegt. sway: So sehr schaukelt es aus eigenem Antrieb. */
    let air = false, wet = 1, vy = 0, way = 0, rock = 0, calm = 0, mine: Wave | null = null, fx = 0, fy = 0, lost = false, lastTop = 0, level = 0;
    const gauss = (x: number, c: number, w: number) => exp(-(((x - c) / w) ** 2));
    const high2 = (x: number) => { let y = sin(x * 0.0042 + st.t * 1.15) * 15 + sin(x * 0.009 - st.t * 0.8) * 7; for (const q of waves) y += q.h * gauss(x, q.x, q.w); return y; };
    /** Wasseroberfläche in der Mitte zwischen den beiden Reihen */
    const water = (x: number) => sea - 20 + high2(x);
    function swell(x: number, h: number, w = 220): Wave { const q: Wave = { x, h: 0, to: h, w, v: 0, age: 0, held: true, quick: 7 }; waves.push(q); return q; }
    function calmDown(q: Wave, v = 0): void { q.held = false; q.to = 0; q.v = v; q.quick = 2.2; }
    /** Die Welle hebt das Boot hoch und schleudert es, h: so hoch über dem Wasser */
    function* toss(h: number): Act {
      const q = swell(ship.x, -55, 250); q.quick = 6;
      yield* st.wait(0.38);
      q.to = 130; q.quick = 13; sound.blip("whoosh");
      yield* st.wait(0.2);
      vy = Math.sqrt(2 * 1500 * h); air = true; ship.plop(-3);
      for (const s of sails) s.plop(-2);
      yield* st.wait(0.25); q.to = 60; q.quick = 3;
      // Sie wartet mit offenen Armen
      while (air && !ship.grip) { q.x = ship.x; q.to = vy < -200 ? 150 : 60; yield; }
      q.to = -90; q.quick = 6; yield* st.wait(0.3); q.to = 40; yield* st.wait(0.3); calmDown(q);
    }
    /** Die Flagge fällt langsamer als das Boot */
    function* flutter(): Act {
      yield* st.wait(0.25);
      for (let n = 0; n < 6 && !flag.grip; n += st.dt) {
        const p = st.point(ship, [752, 110]), d = p.y - flag.y;
        if (!air && d > -30 && abs(p.x - flag.x) < 90) break;
        flag.y -= (air ? 60 : 300) * st.dt; flag.x += (p.x - flag.x) * min(1, st.dt * 2.2) + sin(n * 6) * 60 * st.dt; flag.r = sin(n * 6) * 0.3;
        yield;
      }
      if (!flag.grip) pin();
    }
    function pin(): void { flag.join(ship); flag.upright = false; flag.plop(4); lost = false; sound.blip("plop", 4); }
    function splash(v: number): void { sound.blip("thud"); const a = swell(ship.x, 0, 200); calmDown(a); for (const d of [-1, 1]) waves.push({ x: ship.x + d * 120, h: 0, to: lim(v * 0.12, 25, 100), w: 130, v: d * 430, age: 0, held: false, quick: 6 }); ship.plop(lim(v / 300, 1, 5)); }

    return {
      lead: ship,
      *film() {
        yield* st.tween(2, (k) => { if (!ship.grip) ship.x = mix(-wide() * 0.3, 0, k); rock = 0.4; });
        // Huch! Was war das?
        const q = swell(ship.x, 130, 280); q.quick = 3; yield* st.wait(0.8); ship.plop(-4); for (const s of sails) s.plop(-3); sound.blip("sniff"); yield* st.wait(0.55);
        q.to = 0; q.quick = 2; yield* st.wait(0.9); calmDown(q);
        rock = 0; yield* st.wait(0.7);
        // Noch mal!
        for (let i = 0; i < 2; i++) { rock = 1.6; sound.blip("plop", i + 2); yield* st.wait(0.5); }
        rock = 0.3; yield* toss(170);
        rock = 1.8; yield* st.wait(0.75); rock = 0.3;
        jobs.add((function* (): Act {
          for (let n = 0; n < 3 && !(air && vy < 120); n += st.dt) yield;
          if (flag.parent && !flag.grip) { st.loosen(flag); flag.upright = false; lost = true; yield* flutter(); }
        })());
        yield* toss(310);
        while (jobs.busy) yield;
        rock = 0.7; yield* st.wait(1.2); rock = 0.35;
      },
      update(dt) {
        jobs.run();
        // Der Finger streicht das Wasser hoch
        const f = st.where(60);
        if (f && (mine || f.y < water(f.x) + 110)) {
          const top = f.y - (sea - 20);
          if (!mine) { mine = swell(f.x, 0, 210); fx = f.x; fy = f.y; }
          const v = (f.x - fx) / max(0.001, dt); mine.v = 0; mine.x += (f.x - mine.x) * min(1, dt * 14); mine.to = lim(top + 40 + abs(v) * 0.05, -130, 330); mine.quick = 12; fx = f.x; fy = f.y; level = lim(v, -700, 700);
          calm = 0;
        } else if (mine) { calmDown(mine, level * 0.7); mine.quick = 1.1; if (abs(mine.h) > 90) sound.blip("whoosh"); mine = null; }
        for (let i = waves.length - 1; i >= 0; i--) { const q = waves[i]; q.age += dt; if (!q.held) q.to *= 1 - min(1, dt * 1.6); q.h += (q.to - q.h) * min(1, dt * q.quick); q.x += q.v * dt; q.v *= 1 - min(1, dt * 0.5); if (!q.held && abs(q.h) < 2 && abs(q.to) < 2) waves.splice(i, 1); }
        if (waves.length > 14) waves.splice(0, waves.length - 14);
        rear.shape((x) => high2(x + 40)); fore.shape((x) => high2(x - 30) * 0.96);
        const top = water(ship.x), rise = (top - lastTop) / max(0.001, dt); lastTop = top;
        calm += dt; wet = air ? 0 : wet + dt;
        if (ship.grip) { air = true; vy = lim(ship.grip.vy, -900, 800) * 0.5; way = lim(ship.grip.vx, -1100, 1100); }
        else {
          // Angeschubst gleitet es weiter, das Wasser bremst es
          ship.x += way * dt; way *= 1 - min(1, dt * (air ? 0.3 : 0.9)); if (abs(way) < 8) way = 0;
          if (abs(ship.x) > wide() - 190 && ship.x * way > 0) way *= -0.4;
          if (air) { vy -= 1500 * dt; ship.y += vy * dt; ship.r += (-ship.r * 0.6) * min(1, dt * 3); if (vy < 0 && ship.y <= top) { air = false; ship.y = top; if (vy < -260) splash(-vy); vy = 0; } }
          else {
            // Hebt sich das Wasser schnell und sackt dann weg, fliegt das Boot
            const next = ship.y + vy * dt - 750 * dt * dt;
            if (vy > 480 && wet > 0.6 && next > top + 3) { air = true; ship.y = next; sound.blip("whoosh"); } else { ship.y = top; vy = lim(rise, -1200, 1500); }
          }
          const slope = atan2(water(ship.x + 150) - water(ship.x - 150), 300);
          const want = air ? 0 : lim(slope * 0.8, -0.5, 0.5) + sin(st.t * 2.6) * 0.075 * rock; ship.r += (want - ship.r) * min(1, dt * (air ? 2 : 7));
          if (!air && abs(slope) > 0.12) ship.x -= slope * 260 * dt;
          if (abs(ship.x) > wide() - 190) ship.x -= Math.sign(ship.x) * min(1, dt) * 90;
        }
        for (const [i, s] of sails.entries()) { s.wx = 1 + sin(st.t * 1.9 + i) * 0.03 + (air ? 0.05 : 0); }
        if (flag.parent) { flag.r = sin(st.t * 4.2) * 0.07 + (air ? lim(-vy * 0.0006, -0.4, 0.4) : 0); flag.wx = 1 + sin(st.t * 5) * 0.06; }
        else if (!lost && !flag.grip) { flag.y += (water(flag.x) + 26 - flag.y) * min(1, dt * 3); flag.r = atan2(water(flag.x + 50) - water(flag.x - 50), 100) + 0.1; }
        for (const q of floats) {
          const t = q.t; heldNear(st, t, { ...q.home, z: 30 });
          if (t.grip) { q.on = false; q.home.x = t.x; q.home.y = t.y; continue; }
          t.upright = false; t.z += ((q.on ? 20 : q.home.z) - t.z) * min(1, dt * 4);
          if (q.on) { const y = water(t.x) - q.dip * t.s; t.y += (y - t.y) * min(1, dt * (t.y > y ? 5 : 16)); t.r += (atan2(water(t.x + 90) - water(t.x - 90), 180) - t.r) * min(1, dt * 7); t.x -= t.r * 130 * dt; } else { t.x += (q.home.x - t.x) * min(1, dt * 4); t.y += (q.home.y + sin(st.t * 1.3 + q.dip) * 7 - t.y) * min(1, dt * 4); t.r *= 1 - min(1, dt * 5); }
        }
        if (!bird.grip) { bird.wy = 1 + sin(st.t * 5) * 0.22; bird.x += dt * 26; bird.lift = sin(st.t * 1.1) * 14; if (bird.x > st.half(-260) + 160) bird.x = -st.half(-260) - 160; }
      },
      watch: () => null,
      *idle() { rock = 1.3; yield* st.wait(0.8); rock = 0.35; yield* toss(Math.random() < 0.5 ? 160 : 280); },
      taken(t) { calm = 0; if (t === flag) lost = false; if (t === ship) for (const q of waves) if (q !== mine) calmDown(q); },
      drop(t) {
        if (t === flag) { const p = st.point(ship, [752, 110]); if (Math.hypot(p.x - t.x, p.y - t.y) < 170) pin(); else { lost = true; jobs.add((function* (): Act { for (let n = 0; n < 4 && !flag.grip && flag.y > water(flag.x) + 30; n += st.dt) { flag.y -= 210 * st.dt; flag.x += sin(n * 5) * 90 * st.dt; flag.r = sin(n * 5 + 1) * 0.35; yield; } lost = false; if (flag.grip) return; yield* st.wait(3); if (flag.grip || flag.parent) return; const x = flag.x, y = flag.y; lost = true; yield* st.tween(0.7, (k, a) => { if (flag.grip || flag.parent) return; const q = st.point(ship, [752, 110]); flag.x = mix(x, q.x, k); flag.y = mix(y, q.y, k) + sin(a * PI) * 120; }); if (!flag.grip && !flag.parent) pin(); })()); } return true; }
        const q = floats.find((u) => u.t === t);
        if (q) { q.on = t.y < sea + 230; if (q.on) { sound.blip("plop"); waves.push({ x: t.x, h: 0, to: -80, w: 120, v: 0, age: 0, held: false, quick: 7 }); } return true; }
        return true;
      },
      tap(t) {
        if (t === ship || st.touched === flag) { sound.blip("plop", 2); return toss(230); }
        const q = floats.find((u) => u.t === t);
        t.plop(4);
        if (q?.on) { q.on = false; q.home.y = high() - 210; sound.blip("boing"); }
        if (t === sun) twirl(st, jobs, rays);
      },
    };
  },
};
