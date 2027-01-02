// client/play/hubschrauber.ts — Zu viel Wind: Sein Rotor pustet alle Wolken weg. Erst als er ausgeht, kommen sie und fangen ihn auf.
import * as sound from "../sound";
import { hang, heldNear, Jobs, lim, mix, sunPieces } from "./kit";
import type { Act, Script } from "./script";
import type { Theater } from "./theater";
import type { Thing } from "./thing";

const { sin, hypot, min, max, abs, PI } = Math, S = 0.6, FOOT = 320 * S;
type Puff = { t: Thing; x: number; y: number; vx: number; vy: number };
export const hubschrauber: Script = {
  scale: S,
  pieces: {
    ...sunPieces(0, [1400, 190]),
    wolke1: { areas: [1], pivot: [1012, 126], kind: "sky", thick: 60 }, wolke2: { areas: [2], pivot: [1298, 1020], kind: "sky", thick: 60 }, wolke3: { areas: [3], pivot: [314, 1058], kind: "sky", thick: 60 },
    heli: { pivot: [800, 600], kind: "sky" },
    korpus: { areas: [4, 5, 6, 7, 8, 9, 10, 11, 12], pivot: [800, 600], on: "heli", thick: 96 },
    rotor: { areas: [13], pivot: [787, 252], on: "heli", thick: 26 }, nabe: { areas: [14], pivot: [787, 252], on: "heli", thick: 60 },
    heck: { areas: [15, 16], pivot: [180, 340], on: "heli", thick: 130 },
  },
  setup(st: Theater) {
    const ship = st.get("heli"), rotor = st.get("rotor"), tail = st.get("heck"), sun = st.get("sonne"), rays = st.get("strahlen"), jobs = new Jobs(), wide = () => st.half(0), high = () => st.ceiling(0);
    const home = hang(st, sun, 0.72, 1, 190, -300);
    for (const t of [rotor, tail, ship]) t.upright = false;
    ship.grab = rotor.grab = true; ship.faces = 1; ship.reach = 480; ship.x = -wide() * 0.3; ship.y = 0;
    const size = [1.15, 1, 1.15], place = [[0.5, 0.35], [0.55, -0.5], [-0.62, -0.58]];
    const puffs: Puff[] = [1, 2, 3].map((n, i) => { const t = st.get(`wolke${n}`), x = place[i][0] * wide(), y = place[i][1] * high(); t.grab = true; t.reach = 150; t.x = x; t.y = y; t.z = -60; t.s = size[i]; return { t, x, y, vx: 0, vy: 0 }; });
    /** on: Rotor soll laufen. power: So schnell dreht er. goal: wohin er fliegt. bed: Höhe des Wolkenkissens. */
    let on = true, power = 1, goal = { x: ship.x, y: 60 }, speed = 2, vx = 0, vy = 0, bed = -200, caught = false, down = 0, turn = 0;
    function stop(): void { if (!on) return; on = false; caught = false; down = 0; bed = max(-high() + 190, min(ship.y - 250, 60)); sound.blip("sneeze"); }
    function go(): void { if (on) return; on = true; caught = false; goal = { x: ship.x, y: min(high() - 260, ship.y + 190) }; speed = 1.6; sound.blip("whoosh"); }
    function* fly(to: () => { x: number; y: number }, v: number, s: number): Act { speed = v; for (let a = 0; a < s && on; a += st.dt) { goal = to(); yield; } }
    const at = (p: Puff, dx: number, dy = 0) => ({ x: lim(p.t.x + dx, -wide() + 250, wide() - 250), y: lim(p.t.y + dy, -high() + 260, high() - 270) });
    const nearest = () => [...puffs].sort((a, b) => hypot(a.t.x - ship.x, a.t.y - ship.y) - hypot(b.t.x - ship.x, b.t.y - ship.y))[0];

    return {
      lead: ship,
      *film() {
        // Hallo Wolke! Und weg ist sie.
        yield* fly(() => at(puffs[0], -260, -40), 2.1, 1.9);
        yield* st.wait(0.5);
        // Die zweite ganz, ganz langsam
        yield* fly(() => at(puffs[1], -420, 60), 1.3, 1.5);
        yield* fly(() => at(puffs[1], -160, 40), 0.55, 2.2);
        yield* st.wait(0.4);
        yield* fly(() => ({ x: 0, y: 110 }), 1.1, 1.5);
        yield* st.wait(0.35);
        stop();
        for (let a = 0; a < 3.2 && !on; a += st.dt) yield;
      },
      update(dt) {
        jobs.run();
        heldNear(st, sun, home); if (sun.grip) { home.x = sun.x; home.y = sun.y; }
        power += ((on ? 1 : 0) - power) * min(1, dt * (on ? 1.5 : 2.4));
        rotor.ry += dt * 17 * power; tail.r -= dt * 15 * power;
        if (!on && power < 0.06) { rotor.ry += (Math.round(rotor.ry / PI) * PI - rotor.ry) * min(1, dt * 3); }
        const x0 = ship.x;
        if (ship.grip) { vx = ship.grip.vx * 0.4; vy = ship.grip.vy * 0.4; goal = { x: ship.x, y: ship.y }; if (!on) bed = max(-high() + 190, ship.y - FOOT - 70); if (abs(ship.grip.vx) > 160) turn = Math.sign(ship.grip.vx); }
        else if (power > 0.3 && on) {
          // Schwebt zum Ziel, nickt beim Beschleunigen
          vx += ((goal.x - ship.x) * speed - vx) * min(1, dt * 3.2); vy += ((goal.y + sin(st.t * 2.1) * 10 - ship.y) * speed - vy) * min(1, dt * 3.2);
          ship.x += vx * dt; ship.y += vy * dt;
          if (abs(goal.x - ship.x) > 90) turn = Math.sign(goal.x - ship.x);
        } else {
          // Ohne Rotor fällt er, auf dem Kissen federt er
          const floor = bed + FOOT + 40, deep = floor - ship.y;
          vy -= 760 * dt * (1 - power); vx *= 1 - min(1, dt * 1.6);
          if (deep > 0) { vy += deep * 42 * dt; vy *= 1 - min(1, dt * 3.4); if (!caught && vy > -60) { caught = true; } if (down === 0) { sound.blip("boing"); for (const p of puffs) p.t.plop(4); } down += dt; }
          ship.x += vx * dt; ship.y += vy * dt;
        }
        ship.x = lim(ship.x, -wide() + 150, wide() - 150); ship.y = lim(ship.y, -high() + 230, high() - 255);
        if (turn) { st.look(ship, turn); if (abs(ship.ry - (turn < 0 ? PI : 0)) < 0.02) turn = 0; }
        const lean = on || ship.grip ? lim(-(ship.x - x0) / max(0.001, dt) * 0.00045, -0.24, 0.24) : sin(st.t * 1.6) * 0.03 * (1 - power) + (down ? 0 : 0.12);
        ship.r += (lean - ship.r) * min(1, dt * 5);
        for (const [i, p] of puffs.entries()) {
          const t = p.t;
          if (t.grip) { p.x = t.x; p.y = t.y; p.vx = t.grip.vx * 0.3; p.vy = t.grip.vy * 0.3; continue; }
          const dx = t.x - ship.x, dy = t.y - ship.y, d = hypot(dx, dy) || 1, calm = !on && power < 0.75, m = { x: wide() - 90, y: high() - 90 };
          // Der Wind drückt, das Zuhause zieht nur schwach. Ohne Wind kommen sie alle.
          const to = calm ? { x: ship.x + [-215, 15, 235][i] * (down ? 0.82 : 1), y: bed + [14, -26, 20][i], k: 26, drag: 8 } : { x: p.x, y: p.y, k: 1.5, drag: 1.7 };
          p.vx += (to.x - t.x) * to.k * dt; p.vy += (to.y - t.y) * to.k * dt;
          const wind = calm ? 0 : max(0, 560 - d) * power * 6.5;
          p.vx += (dx / d || 1) * wind * dt; p.vy += (dy / d) * wind * dt * 0.8;
          p.vx *= 1 - min(1, dt * to.drag); p.vy *= 1 - min(1, dt * to.drag);
          t.x += p.vx * dt; t.y += p.vy * dt;
          if (abs(t.x) > m.x) { t.x = m.x * Math.sign(t.x); p.vx *= -0.5; p.vy += (t.y > 0 ? -90 : 90); } if (abs(t.y) > m.y) { t.y = m.y * Math.sign(t.y); p.vy *= -0.5; }
          // Vorn liegen sie, wenn er einsinkt, sonst dahinter
          t.z += ((calm ? [80, 120, 60][i] : -60) - t.z) * min(1, dt * 5);
          t.stretch += (lim(-wind * 0.00006 * 2, -0.14, 0) - t.stretch) * min(1, dt * 6); t.r += (lim(-p.vx * 0.0006, -0.3, 0.3) - t.r) * min(1, dt * 6); t.upright = false;
          if (calm && down) t.stretch = sin(st.t * 1.6 + i) * 0.03;
        }
      },
      watch: () => null,
      *idle() {
        if (!on) { go(); yield* st.wait(1.2); return; }
        const p = nearest();
        yield* fly(() => at(p, p.t.x > ship.x ? -220 : 220), 0.9, 2.4);
        if (Math.random() < 0.6) { stop(); yield* st.wait(2.4); }
      },
      drop(t) { if (t === ship) { goal = { x: lim(ship.x + ship.push * 0.45, -wide() + 200, wide() - 200), y: ship.y }; speed = 1.5; if (!on) { caught = false; down = 0; bed = max(-high() + 190, ship.y - FOOT - 120); } } return true; },
      tap(t) {
        if (t === ship) { if (on) stop(); else go(); ship.plop(1.5); return; }
        if (t === sun) { t.plop(4); const a = rays.r; jobs.add(st.tween(0.9, (k) => { rays.r = a + k * PI / 2; })); sound.blip("chime", 2); return; }
        t.plop(5); sound.blip("plop");
      },
    };
  },
};
