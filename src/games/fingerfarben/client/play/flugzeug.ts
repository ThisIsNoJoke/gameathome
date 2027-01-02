// client/play/flugzeug.ts — Ein Gesicht am Himmel: Das Flugzeug malt mit seiner Spur, und die Wolken machen daraus ein Lächeln
import * as sound from "../sound";
import { hang, heldNear, Jobs, lim, mix, sunPieces, twirl, type Spot } from "./kit";
import type { Act, Script } from "./script";
import { NUDGE } from "./glide";
import type { Theater } from "./theater";
import type { Thing } from "./thing";

const { sin, cos, atan2, hypot, abs, min, max, PI } = Math, S = 0.4;
type At = { x: number; y: number };
export const flugzeug: Script = {
  scale: S,
  pieces: {
    ...sunPieces(0, [220, 210]),
    wolke1: { areas: [1], pivot: [1349, 268], kind: "sky", thick: 60 }, wolke2: { areas: [2], pivot: [349, 968], kind: "sky", thick: 60 }, wolke3: { areas: [3], pivot: [1196, 1037], kind: "sky", thick: 60 },
    flieger: { pivot: [800, 610], kind: "sky" },
    heck: { areas: [4, 7], pivot: [330, 560], on: "flieger", thick: 50 },
    rumpf: { areas: [5, 6, 8, 9, 10, 11, 12], ink: [0], pivot: [800, 610], on: "flieger", thick: 130 },
    fluegel: { areas: [13], pivot: [1010, 655], on: "flieger", thick: 190 },
    propeller: { areas: [14, 15, 16], pivot: [1412, 620], on: "flieger", thick: 40 },
  },
  setup(st: Theater) {
    const ship = st.get("flieger"), prop = st.get("propeller"), tail = st.get("heck"), sun = st.get("sonne"), rays = st.get("strahlen"), jobs = new Jobs(), wide = () => st.half(0), high = () => st.ceiling(0), fit = min(1, wide() / 700);
    const clouds = [1, 2, 3].map((n) => st.get(`wolke${n}`)), at: [number, number][] = [[0.66, 0.55], [-0.62, -0.62], [0.55, -0.7]], homes = new Map<Thing, Spot>(clouds.map((t, i) => [t, hang(st, t, at[i][0], 0.85, 0, -120)]));
    clouds.forEach((t, i) => { const h = homes.get(t)!; h.y = t.y = at[i][1] * high(); });
    homes.set(sun, hang(st, sun, -0.42, 0.85, 190, -120));
    // Im Hochformat sitzt oben links der Knopf, dort wäre die Sonne im Weg
    if (wide() < 620) { const h = homes.get(sun)!; h.y = sun.y = high() - 330; }
    const first = new Map([...homes].map(([t, h]) => [t, { ...h }]));
    for (const t of [prop, tail, ship, ...clouds, sun]) t.upright = false;
    ship.grab = true; ship.faces = 1; ship.reach = 300; ship.s = S; ship.x = -wide() * 0.35; ship.y = 60;
    // In der Farbe des Flugzeugs. Ist daran noch nichts ausgemalt, wird es ein Bleistiftstrich, sonst wäre die Spur auf dem Papier kaum zu sehen.
    const tone = ["rumpf", "fluegel", "heck", "propeller"].find((n) => { const c = st.color(n); return min(c.r, c.g, c.b) < 0.5; });
    const trail = st.trail(tone ?? "rumpf", false, 9, 1, 0.92); if (!tone) trail.mesh.material.color.set("#4a423b");
    /** Blickrichtung in der Luft und Wende: 1 fliegt nach rechts, -1 nach links und damit auf den Kopf gedreht, darum gespiegelt */
    let head = 0, way = 1, draw = false, spin = 1, px = ship.x, py = ship.y, face = 0;
    const path: At[] = [];
    let writing = false;
    /** Wo es war: Die Spur kommt hinten aus dem Heck und folgt genau dem geflogenen Weg */
    const flown: { x: number; y: number; d: boolean; way: number }[] = [];
    let gone = 0, climb = 0, inked = false;
    /** Fliegt Punkt für Punkt die Linie ab. f bekommt 0 bis 1. */
    function* along(f: (k: number) => At, secs: number): Act {
      draw = true;
      for (let a = 0; a < secs; a += st.dt) { const p = f(min(1, a / secs)); ship.x = p.x; ship.y = p.y; yield; }
      const p = f(1); ship.x = p.x; ship.y = p.y;
    }
    /** Steuert in Bögen irgendwohin */
    function* fly(to: () => At, v: number, near = 70, secs = 5): Act {
      let now = v * 0.5;
      for (let n = 0; n < secs; n += st.dt) {
        const p = to(), d = hypot(p.x - ship.x, p.y - ship.y);
        if (d < near) break;
        const a = atan2(p.y - ship.y, p.x - ship.x), da = atan2(sin(a - head), cos(a - head)), h = head + lim(da * 5, -4.4, 4.4) * st.dt;
        now += (v * lim(1 - abs(da) / 2.6, 0.35, 1) - now) * min(1, st.dt * 4);
        ship.x += cos(h) * now * st.dt; ship.y += sin(h) * now * st.dt; head = h;
        yield;
      }
    }
    const fade = (s: number) => { for (const d of trail.dots) d.age = max(d.age, 9 - s); };
    const glide = (t: Thing, to: At, s: number): Act => { const h = homes.get(t)!, x = h.x, y = h.y; return st.tween(s, (k) => { if (!t.grip) { h.x = mix(x, to.x, k); h.y = mix(y, to.y, k); } }); };
    const back = () => { face = 0; for (const [t, h] of first) jobs.add(glide(t, h, 1.4)); };

    /** Mund, Augen, Nase, und einmal rundherum */
    function* smile(): Act {
      const w = 250 * fit, start = { x: -w, y: -60 * fit };
      draw = false;
      yield* fly(() => ({ x: start.x - 190, y: start.y + 150 }), 900, 60, 2.5);
      yield* fly(() => start, 620, 70, 1.5);
      const x0 = ship.x, y0 = ship.y;
      // Ganz ordentlich geradeaus. Ach, es wird eine Kurve.
      yield* along((k) => ({ x: mix(x0, w, k), y: mix(y0, start.y, k) - sin(k * PI) * 185 * fit }), 1.5);
      draw = false;
      jobs.add(fly(() => ({ x: w + 260 * fit, y: 190 * fit }), 620, 60, 1.3));
      const eyes = [clouds[1], clouds[0]];
      yield* st.all(glide(eyes[0], { x: -175 * fit, y: 175 * fit }, 1.1), glide(eyes[1], { x: 175 * fit, y: 175 * fit }, 1.1), st.after(0.2, glide(clouds[2], { x: -max(0, min(wide() * 0.74, wide() - 130)), y: -high() * 0.78 }, 1)));
      for (const t of eyes) t.plop(3.5); sound.blip("plop", 3);
      yield* glide(sun, { x: 0, y: 35 * fit }, 0.8); sun.plop(3); twirl(st, jobs, rays); sound.blip("chime", 4);
      for (const t of eyes) t.plop(-3);
      face = 1;
      while (jobs.busy && draw) yield;
      // Stolze Ehrenrunde: Das wird der Kopf
      const rx = min(wide() - 160, 470 * fit), ry = min(high() - 105, 425 * fit), a0 = -0.5;
      yield* fly(() => ({ x: cos(a0) * rx, y: sin(a0) * ry }), 800, 90, 2);
      const sx = ship.x - cos(a0) * rx, sy = ship.y - sin(a0) * ry;
      sound.blip("whoosh");
      yield* along((k) => { const a = a0 + k * PI * 2.04, e = (1 - min(1, k * 6)); return { x: cos(a) * rx + sx * e, y: sin(a) * ry + sy * e }; }, 3.3);
      draw = false;
      jobs.add((function* (): Act { yield* st.wait(0.5); for (const t of eyes) t.plop(4); sun.plop(3); sound.blip("chime", 5); })());
      // Daneben bleibt es stehen und schaut sich das Bild an
      yield* fly(() => ({ x: wide() * 0.3, y: high() * 0.86 }), 700, 90, 1.6);
      yield* fly(() => ({ x: wide() * 0.72, y: -high() * 0.66 }), 620, 50, 2.5);
    }

    return {
      lead: ship,
      *film() {
        const y = ship.y, x0 = ship.x, x1 = wide() * 0.3;
        // Schön gerade
        yield* along((k) => ({ x: mix(x0, x1, k), y }), 1.5);
        // Hatschi!
        draw = false; ship.stretch = 0.08; sound.blip("inhale"); yield* st.wait(0.35);
        ship.stretch = 0; ship.plop(-5); sound.blip("sneeze");
        const c = { x: ship.x, y: ship.y }, r = 150 * fit;
        yield* along((k) => { const a = k * PI * 2; return { x: c.x - sin(a * 2.5) * r * 1.3 - k * 330 * fit, y: c.y + sin(a * 3.5) * r * (0.5 + k * 0.5) + sin(a) * 50 }; }, 1.9);
        draw = false;
        yield* fly(() => ({ x: -wide() * 0.52, y: -high() * 0.2 }), 480, 80, 1.2);
        // Wie peinlich. Das wischt es lieber weg.
        ship.plop(2.5); sound.blip("sniff"); fade(0.2);
        yield* smile();
      },
      update(dt) {
        jobs.run();
        for (const [t, h] of homes) { heldNear(st, t, h); if (t.grip) { h.x = t.x; h.y = t.y; face = 0; } else { t.x += (h.x - t.x) * min(1, dt * 12); t.y += (h.y + sin(st.t * 1.2 + h.x) * 6 - t.y) * min(1, dt * 12); } }
        // Der Finger malt vor, das Flugzeug fliegt nach
        const f = st.where(0);
        if (f) {
          const l = path.at(-1), d = l ? hypot(f.x - l.x, f.y - l.y) : 1e9;
          if (!writing) { path.length = 0; writing = true; face = 0; }
          if (d > 26) path.push({ x: lim(f.x, -wide() + 60, wide() - 60), y: lim(f.y, -high() + 60, high() - 60) });
        } else writing = false;
        if (path.length && !ship.grip) {
          const v = lim(420 + path.length * 42, 420, 1500);
          let go = v * dt;
          while (path.length && go > 0) { const p = path[0], d = hypot(p.x - ship.x, p.y - ship.y); if (d <= go) { ship.x = p.x; ship.y = p.y; go -= d; path.shift(); draw = d < 90; } else { ship.x += (p.x - ship.x) / d * go; ship.y += (p.y - ship.y) / d * go; draw = d < 90; go = 0; } }
          if (!path.length && !writing) { draw = false; }
        }
        if (ship.grip) { path.length = 0; draw = true; climb = lim(ship.grip.vy, -900, 900); }
        if (path.length && ship.mode === "coast") ship.mode = "rest";
        const dx = ship.x - px, dy = ship.y - py, far = hypot(dx, dy); px = ship.x; py = ship.y;
        const idle = far < 20 * dt;
        if (!idle && far < 400) { const a = atan2(dy, dx), d = atan2(sin(a - head), cos(a - head)); head += d * min(1, dt * 13); }
        // In der Luft stehend richtet es sich wieder gerade
        if (idle) { const flat = cos(head) < 0 ? PI * Math.sign(sin(head) || 1) : 0; head += atan2(sin(flat - head), cos(flat - head)) * min(1, dt * 3); ship.lift = sin(st.t * 1.8) * 8; } else ship.lift *= 1 - min(1, dt * 6);
        way += ((cos(head) < -0.05 ? -1 : cos(head) > 0.05 ? 1 : Math.sign(way)) - way) * min(1, dt * 7);
        ship.r = head; ship.wy = abs(way) < 0.06 ? 0.06 : way;
        spin += ((idle ? 10 : 34) - spin) * min(1, dt * 4); prop.wy = sin(st.t * 31) * 0.5 + 0.55 * cos(st.t * spin * 0.5); if (abs(prop.wy) < 0.05) prop.wy = 0.05;
        gone += far;
        if (!idle) flown.push({ x: ship.x, y: ship.y, d: draw, way: gone });
        while (flown.length && gone - flown[0].way > 200) { const e = flown.shift()!; if (e.d) trail.add(e.x, e.y, -70, 21 * fit); else if (inked) trail.lift(); inked = e.d; }
        trail.update(dt);
        if (face) for (const d of trail.dots) d.age = min(d.age, 4);
      },
      watch: () => null,
      *idle() {
        if (path.length) return;
        if (face) { back(); fade(1); yield* fly(() => ({ x: -wide() * 0.4, y: 40 }), 520, 80, 3); return; }
        if (Math.random() < 0.4) { yield* smile(); return; }
        draw = true; const a = { x: (ship.x > 0 ? -1 : 1) * wide() * 0.55, y: (Math.random() - 0.5) * high() }; yield* fly(() => a, 560, 80, 4); draw = false;
      },
      taken() {},
      drop(t) { if (t === ship) { draw = false; // Angeschubst segelt es weiter
        if (hypot(t.push, climb) > NUDGE) { t.vx = lim(t.push, -1400, 1400); t.vy = climb; t.mode = "coast"; sound.blip("whoosh"); } } return true; },
      tap(t) {
        if (t === ship) { path.length = 0; const c = { x: ship.x, y: ship.y }, r = 130 * fit, a0 = cos(head) < 0 ? 1 : -1; sound.blip("whoosh"); return (function* (): Act { yield* along((k) => ({ x: c.x - a0 * sin(k * PI * 2) * r, y: c.y + (1 - cos(k * PI * 2)) * r * (c.y > 0 ? -1 : 1) }), 1.1); draw = false; })(); }
        t.plop(4); if (t === sun) twirl(st, jobs, rays);
      },
    };
  },
};
