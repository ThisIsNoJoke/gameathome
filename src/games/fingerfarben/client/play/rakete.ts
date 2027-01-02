// client/play/rakete.ts — Der letzte Stern: Jeder, an dem sie vorbeifliegt, geht an. Der kleinste hat sich versteckt.
import * as sound from "../sound";
import { Jobs, lim, mix } from "./kit";
import type { Act, Script } from "./script";
import type { Theater } from "./theater";
import type { Thing } from "./thing";

const { sin, cos, abs, atan2, hypot, PI, min, max } = Math, S = 0.4;
const STARS: [number, number][] = [[1240, 230], [1450, 440], [200, 720], [420, 1010], [1130, 1080], [560, 140]];
/** Plätze auf der Bühne: Anteil der halben Breite, Höhe */
const PLACE: [number, number][] = [[0.36, 430], [0.84, 250], [-0.78, -110], [-0.46, -390], [0.3, -430], [-0.14, 470]];
export const rakete: Script = {
  scale: S,
  pieces: {
    mond: { areas: [0, 1, 2, 3], pivot: [280, 290], kind: "sky", thick: 60 },
    planet: { pivot: [1330, 850], kind: "sky" },
    kugel: { areas: [4], pivot: [1330, 850], on: "planet", thick: 60 }, ring: { areas: [5], pivot: [1345, 855], on: "planet", thick: 84 },
    ...Object.fromEntries(STARS.map((pivot, i) => [`stern${i}`, { areas: [6 + i], pivot, kind: "sky" as const, thick: 34, step: 5 }])),
    rakete: { pivot: [800, 680], kind: "sky" },
    flammeA: { areas: [12], pivot: [800, 930], on: "rakete", deep: -8, thick: 30 }, flammeI: { areas: [13], pivot: [800, 935], on: "flammeA", thick: 44 },
    flosseL: { areas: [14], pivot: [650, 800], on: "rakete", deep: -4, thick: 40 }, flosseR: { areas: [15], pivot: [950, 800], on: "rakete", deep: -4, thick: 40 },
    rumpf: { areas: [16, 17, 20], ink: [0], pivot: [800, 680], on: "rakete", thick: 90 },
    fenster: { areas: [18, 19], pivot: [800, 480], on: "rakete", thick: 106 },
  },
  setup(st: Theater) {
    const ship = st.get("rakete"), fire = st.get("flammeA"), core = st.get("flammeI"), moon = st.get("mond"), planet = st.get("planet"), ball = st.get("kugel"), ring = st.get("ring"), stars = STARS.map((_, i) => st.get(`stern${i}`)), small = stars[5], jobs = new Jobs(), wide = () => st.half(0);
    for (const t of [ship, moon, planet, ...stars]) t.grab = true;
    for (const t of [fire, core, ball, ring, ship]) t.upright = false;
    moon.x = -wide() * 0.5; moon.y = min(205, st.ceiling(0) - 520); moon.z = -120; moon.s = 0.82; moon.reach = 150;
    planet.x = wide() * 0.64; planet.y = -215; planet.z = -60; planet.s = 0.92; planet.reach = 240;
    ship.x = 0; ship.y = -250; ship.reach = 300; ship.rest = 300;
    stars.forEach((t, i) => { t.x = PLACE[i][0] * wide(); t.y = PLACE[i][1]; t.z = -40; t.s = i === 5 ? 0.9 : 0.72; t.reach = 80; });
    /** thrust: Flamme. lit: wie hell jeder Stern leuchtet, glow ist sein Ziel. */
    let thrust = 0, want = 0, turnBy = 0, rest = false, seekable = false, ox = 0, oy = 0, beam = 0;
    const lit = stars.map(() => 0), goal = stars.map(() => 0);
    const den = () => ({ x: planet.x + 12, y: planet.y + 20, z: planet.z - 60 });
    Object.assign(small, den());
    /** Verdeckt vom Planeten? */
    const hidden = (t: Thing) => t.z < planet.z - 30 && hypot(t.x - planet.x, t.y - planet.y) < 75;
    function light(i: number): void { if (!goal[i]) { sound.blip("chime", i); stars[i].plop(-4); jobs.add(st.tween(0.6, (k) => { stars[i].r = k * PI * 0.4 * (i % 2 ? 1 : -1); if (k === 1) stars[i].r = 0; })); } goal[i] = 0.42; lit[i] = 1.1; }
    const pass = (r = 165) => stars.forEach((t, i) => { if (!hidden(t) && hypot(t.x - ship.x, t.y - ship.y) < r) light(i); });
    /** Fliegt in Bögen: dreht die Nase zum Ziel und gibt Schub */
    function* fly(to: () => { x: number; y: number }, v: number, near = 80): Act {
      let now = 120;
      for (let n = 0; n < 6; n += st.dt) {
        const p = to(), dx = p.x - ship.x, dy = p.y - ship.y, d = hypot(dx, dy);
        if (d < near) break;
        let da = atan2(dy, dx) - PI / 2 - ship.r; da = atan2(sin(da), cos(da));
        ship.r += lim(da * 5, -4.6, 4.6) * st.dt;
        now += (v * lim(1 - abs(da) / 2.2, 0.22, 1) * lim(d / 150, 0.45, 1) - now) * min(1, st.dt * 4);
        ship.x += -sin(ship.r) * now * st.dt; ship.y += cos(ship.r) * now * st.dt;
        want = 0.5 + now / v * 0.6;
        pass();
        yield;
      }
    }
    /** Richtet sich auf und schwebt zu einer Stelle */
    function* hover(to: () => { x: number; y: number }, s: number, tilt = 0): Act {
      const x = ship.x, y = ship.y, r = atan2(sin(ship.r), cos(ship.r));
      yield* st.tween(s, (k) => { const p = to(); ship.x = mix(x, p.x, k); ship.y = mix(y, p.y, k); ship.r = mix(r, tilt, k); want = 0.35; });
    }
    function* land(): Act {
      const top = () => ({ x: moon.x, y: moon.y + 148 * moon.s + 250 * S });
      yield* fly(() => ({ x: top().x + 60, y: top().y + 40 }), 820, 120);
      yield* hover(top, 0.6);
      want = 0; rest = true; ox = ship.x - moon.x; oy = ship.y - moon.y; ship.plop(2.5); moon.plop(1.5); sound.blip("thud");
    }
    /** Durch alle Sterne. Einer fehlt. */
    function* round(): Act {
      rest = false;
      sound.blip("whoosh"); want = 1.2;
      const order = ship.x > wide() * 0.3 ? [1, 0, 2, 3, 4] : [0, 1, 4, 3, 2];
      for (const i of order) if (!stars[i].grip) yield* fly(() => stars[i], 1250, 105);
    }
    const shy = () => stars.findIndex(hidden);
    /** Suchen: hinter dem Mond, hinter dem Planeten, und dann ganz leise warten */
    function* seek(i: number, moonToo: boolean): Act {
      const t = stars[i], away = () => (planet.x > 0 ? -1 : 1);
      if (moonToo) {
        yield* fly(() => ({ x: moon.x + 210, y: moon.y - 20 }), 900, 90);
        yield* hover(() => ({ x: moon.x + 175, y: moon.y - 30 }), 0.35, 0.3);
        const x = moon.x;
        yield* st.tween(0.5, (_, a) => { if (!moon.grip) moon.x = x - sin(a * PI) * 46; moon.r = sin(a * PI) * 0.12; });
        yield* st.wait(0.1);
      }
      yield* fly(() => ({ x: planet.x + away() * 260, y: planet.y + 30 }), 950, 90);
      yield* hover(() => ({ x: planet.x + away() * 225, y: planet.y + 25 }), 0.5, away() * -0.16);
      if (!hidden(t)) return;
      // Der Planet kichert
      yield* st.tween(0.4, (_, a) => { planet.r = sin(a * PI * 6) * 0.04; }); planet.r = 0;
      want = 0.08;
      const h = den();
      yield* st.wait(0.3);
      if (t.grip || !hidden(t)) return;
      const out = (k: number) => { if (t.grip) return; t.x = mix(h.x, planet.x + away() * 128, k); t.y = mix(h.y, planet.y + 116, k); };
      yield* st.tween(0.5, (k) => out(k * 0.55)); sound.blip("plop", 4);
      yield* st.wait(0.3);
      yield* st.tween(0.2, (k) => out(0.55 - 0.45 * k));
      yield* st.wait(0.35);
      yield* st.tween(0.5, (k) => out(0.1 + 0.9 * k));
      if (t.grip) return;
      const s = t.s;
      t.z = 30;
      beam = 1; light(i); lit[i] = 1.6; sound.blip("chime", 5);
      yield* st.tween(0.7, (k, a) => { t.s = s * (1 + 0.5 * sin(a * PI)); t.y = planet.y + 116 + 40 * k; ship.y += sin(a * PI * 2) * 2; }); t.s = s;
      // Zusammen zum Mond
      const side = () => ({ x: moon.x + 148, y: moon.y + 118, z: -30 });
      jobs.add((function* (): Act { for (let n = 0; n < 2.2 && !t.grip && !rest; n += st.dt) { const a = { x: ship.x + cos(ship.r - 0.4) * 120, y: ship.y + sin(ship.r - 0.4) * 120 }, q = min(1, st.dt * 5); t.x += (a.x - t.x) * q; t.y += (a.y - t.y) * q; yield; } if (!t.grip) yield* st.fly(t, side, 0.7, 50, 1); })());
      yield* land();
      while (jobs.busy) yield;
    }

    return {
      lead: ship,
      *film() {
        // Zwei Mal stottert sie nur
        for (const h of [34, 66]) {
          want = 0.8; sound.blip("sniff");
          const y = ship.y;
          yield* st.tween(0.42, (k, a) => { ship.y = y + h * k; ship.r = sin(a * 30) * 0.03; });
          want = 0;
          yield* st.tween(0.24, (_, a) => { ship.y = y + h * (1 - a * a); }); ship.y = y; ship.r = 0; ship.plop(2.4); sound.blip("thud");
          yield* st.wait(0.18);
        }
        yield* st.tween(0.3, (k) => { ship.stretch = 0.13 * k; }); ship.stretch = -0.07;
        st.shake(0.5);
        yield* round(); ship.stretch = 0;
        seekable = true;
        const i = shy();
        if (i >= 0) yield* seek(i, true); else yield* land();
      },
      update(dt) {
        jobs.run();
        if (ship.grip) { rest = false; want = lim(hypot(ship.grip.vx, ship.grip.vy) / 900, 0.15, 1.1); pass(150); const g = ship.grip, v = hypot(g.vx, g.vy); if (v > 160) { let d = atan2(g.vy, g.vx) - PI / 2 - ship.r; d = atan2(sin(d), cos(d)); ship.r += lim(d * 3, -3, 3) * dt * lim(v / 600); } }
        if (ship.mode === "coast") { want = lim(hypot(ship.vx, ship.vy) / 700, 0.1, 1); pass(150); let d = -ship.r; d = atan2(sin(d), cos(d)); ship.r += d * min(1, dt * 1.6); }
        if (rest && !moon.grip) { ship.x += (moon.x + ox - ship.x) * min(1, dt * 20); ship.y += (moon.y + oy - ship.y) * min(1, dt * 20); } else if (rest) { ship.x = moon.x + ox; ship.y = moon.y + oy; }
        if (rest) want = 0;
        thrust += (want - thrust) * min(1, dt * 11);
        fire.wy = max(0.02, thrust * (1 + sin(st.t * 37) * 0.1)); fire.wx = mix(0.5, 1, min(1, thrust * 1.5)); core.wy = 0.9 + sin(st.t * 51) * 0.1;
        st.glow(fire, 0.55); st.glow(core, 0.75);
        // Einmal angegangen, leuchten sie weiter und funkeln ab und zu
        stars.forEach((t, i) => {
          if (t.grip) goal[i] = 0.9;
          else if (goal[i] > 0.42) goal[i] = 0.42;
          lit[i] += (goal[i] * (0.85 + 0.15 * sin(st.t * 2.2 + i * 2)) - lit[i]) * min(1, dt * (lit[i] > goal[i] ? 1.3 : 9));
          st.glow(t, hidden(t) ? 0 : lit[i]);
          if (!t.grip && !hidden(t)) t.sq = sin(st.t * 2.2 + i * 2) * 0.01;
        });
        beam = max(0, beam - dt * 0.5);
        if (seekable && goal.every(Boolean)) st.glow(moon, 0.14 + beam * 0.3);
        turnBy *= 1 - min(1, dt * 0.9); ball.r += turnBy * dt; ring.r = sin(ball.r * 2) * 0.06 * min(1, abs(turnBy));
        if (planet.grip) turnBy += (-planet.grip.vx * 0.012 - turnBy) * min(1, dt * 4);
      },
      watch() { const i = shy(); return seekable && i >= 0 && !stars[i].grip && !planet.grip ? seek(i, false) : null; },
      *idle() { if (rest) { const i = Math.floor(Math.random() * 6); lit[i] = 1.1; sound.blip("chime", i); stars[i].plop(-3); return; } yield* land(); },
      taken(t) { if (t === ship) { rest = false; ship.stretch = 0; } const i = stars.indexOf(t); if (i >= 0) { t.z = max(t.z, -40); sound.blip("chime", i); } },
      drop(t) {
        if (t === ship) {
          // Landet auf dem Mond oder gleitet sanft davon
          const y = moon.y + 148 * moon.s + 250 * S;
          if (abs(ship.x - moon.x) < 110 && abs(ship.y - y) < 130 && hypot(ship.vx, ship.vy) < 500) { st.begin(land()); return true; }
          ship.vx = lim(ship.vx, -1100, 1100); ship.vy = lim(ship.vy, -1100, 1100); ship.mode = hypot(ship.vx, ship.vy) > 60 ? "coast" : "rest"; want = 0.25;
          if (ship.mode === "coast") sound.blip("whoosh"); else st.begin(hover(() => ({ x: ship.x, y: ship.y }), 0.5));
          return true;
        }
        const i = stars.indexOf(t);
        if (i >= 0) { goal[i] = 0.42; if (hypot(t.x - planet.x, t.y - planet.y) < 105) { const a = { x: t.x, y: t.y }, h = den(); t.z = h.z; jobs.add(st.tween(0.35, (k) => { if (!t.grip) { t.x = mix(a.x, h.x, k); t.y = mix(a.y, h.y, k); } })); sound.blip("plop", 2); } }
        return true;
      },
      tap(t) {
        if (t === planet) { turnBy += 7; sound.blip("whoosh"); return; }
        if (t === moon) { moon.plop(3); return; }
        if (t === ship) return (function* (): Act { yield* st.tween(0.25, (k) => { ship.stretch = 0.12 * k; }); ship.stretch = 0; yield* round(); const i = shy(); if (i >= 0) yield* seek(i, true); else yield* land(); })();
        const i = stars.indexOf(t); if (i >= 0) { goal[i] = 0; light(i); }
      },
    };
  },
};
