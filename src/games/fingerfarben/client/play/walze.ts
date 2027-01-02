// client/play/walze.ts — Flach wie Papier: Wer vor die Walze gerät, ist platt. Ein Stups, und plopp, ist er wieder rund.
import * as sound from "../sound";
import { drive, GROUND, hang, Jobs, lim, mix, Sky, sunPieces, toss, twirl, vehicle, wheels, once } from "./kit";
import type { Act, Script } from "./script";
import type { Theater } from "./theater";
import type { Thing } from "./thing";

const { sin, cos, abs, min, max } = Math, S = 0.56;
/** So liegt ein Blatt Papier da */
const LYING = -1.47;
/** air: So sehr stellt es sich im Flug auf. sky: am Himmel. lies: liegt vor der Walze. trip: unterwegs. */
type Guest = { t: Thing; is: "sky" | "lies" | "trip"; flat: number; want: number; tall: number; wide: number; since: number; air: number };
export const walze: Script = {
  scale: S,
  land: { ridge: 2, floor: 2, band: [1020, 1186] },
  pieces: {
    ...sunPieces(0, [220, 190]),
    wolke: { areas: [1], pivot: [1297, 235], kind: "sky", thick: 60 },
    walze: { pivot: [770, 1006], kind: "walk" },
    korpus: { areas: [3, 4, 5, 6, 7, 8, 14], ink: [0, 1], pivot: [680, 860], on: "walze", thick: 100 },
    rad: { areas: [9, 10], pivot: [430, 850], on: "walze", thick: 130 },
    trommel: { areas: [11, 12, 13], pivot: [1100, 835], on: "walze", thick: 170 },
  },
  setup(st: Theater) {
    const { car, edge } = vehicle(st, "walze", ["rad"], 155, 510, 0, -20), rolls = [wheels(car, [st.get("rad")], 155), wheels(car, [st.get("trommel")], 172)], sun = st.get("sonne"), rays = st.get("strahlen"), cloud = st.get("wolke"), jobs = new Jobs();
    const guests: Guest[] = [{ t: cloud, is: "sky", flat: 0, want: 0, tall: 54, wide: 150, since: 0, air: 0 }, { t: sun, is: "sky", flat: 0, want: 0, tall: 118, wide: 130, since: 0, air: 0 }], [puff, warm] = guests;
    const sky = new Sky(st, (t) => guests.find((g) => g.t === t)!.is !== "sky" && !t.grip, 60);
    sky.add(cloud, hang(st, cloud, 0.55, 1.05, 240)); sky.add(sun, hang(st, sun, 0.02, 0.82, 195));
    cloud.reach = 130; sun.reach = 150;
    const press = () => car.x + (1100 - 770) * S * car.dir, low = (g: Guest) => GROUND + g.tall * g.t.s * max(0.04, cos(LYING * g.flat));
    const clearOf = (x: number) => lim(x - (330 + 172) * S - 190, -st.half(0) + 300, edge());
    function lie(g: Guest, x: number, s = 0.5): Act {
      g.is = "trip"; g.since = 0; g.t.upright = false;
      const t = g.t;
      return (function* (): Act { yield* toss(st, t, () => ({ x, y: GROUND + g.tall * t.s, z: car.z + 4, s: g === warm ? 0.72 : 0.95 }), s, 0); if (t.grip) { g.is = "sky"; return; } g.is = "lies"; t.r = 0; t.plop(1.6); })();
    }
    /** Rund! Und hoch damit */
    function pop(g: Guest): void {
      if (g.want === 0 && g.is === "sky") return;
      g.want = 0; g.air = 0; g.is = "trip"; g.t.plop(-6); g.t.upright = false; sound.blip("boing"); sound.blip("plop", 4);
      const t = g.t, x = t.x, y = t.y;
      jobs.add((function* (): Act {
        // Hüpft vor Freude und steigt dann auf
        for (const h of [230, 130]) { yield* st.tween(0.5, (_, a) => { if (!t.grip) { t.y = max(y, low(g)) + sin(a * Math.PI) * h; t.x = x; } }); if (t.grip) { g.is = "sky"; return; } t.plop(3); sound.blip("plop"); }
        g.is = "sky"; t.upright = true; sky.reset(t); if (g === warm) twirl(st, jobs, rays);
      })());
    }
    /** Ein Stups: Flach segelt es hoch und wieder herunter */
    function* nudge(g: Guest, round: boolean): Act {
      const t = g.t;
      yield* drive(st, car, () => t.x - (330 + 172) * S - g.wide * t.s, 300);
      yield* st.tween(0.14, (k) => { car.stretch = 0.05 * k; }); car.stretch = 0; car.plop(-1.5);
      if (g.is !== "lies" || t.grip) return;
      if (round) { pop(g); return; }
      sound.blip("whoosh");
      const x = t.x;
      g.is = "trip";
      yield* st.tween(1.25, (k, a) => { if (t.grip) return; const up = a < 0.25 ? sin(a / 0.25 * Math.PI / 2) : 1 - ((a - 0.25) / 0.75) ** 1.3; t.y = low(g) + up * 250; g.air = up * (0.55 + 0.35 * sin(a * 11)); t.r = sin(a * 9) * 0.3 * up; t.x = x + sin(a * 9 + 1) * 46 * up; });
      if (t.grip) { g.is = "sky"; return; }
      t.r = 0; g.air = 0; t.x = x; g.is = "lies";
    }
    /** Darüber! */
    function* squash(g: Guest): Act {
      const to = () => lim(g.t.x + 60, -edge(), edge());
      if (press() > g.t.x - 190 * S) yield* drive(st, car, () => clearOf(g.t.x), 420);
      yield* drive(st, car, () => max(to() - 330 * S + 170, clearOf(g.t.x) + 60), 300);
    }

    return {
      lead: car,
      *film() {
        yield* st.all(drive(st, car, () => -edge() * 0.95, 420), st.after(0.3, (function* (): Act { yield* st.wait(0.1); })()));
        // Die Wolke schaut nicht, wohin sie schwebt
        sound.blip("whoosh");
        const x = st.half(0) * 0.28;
        jobs.add(lie(puff, x, 1.5));
        yield* st.wait(0.5);
        yield* drive(st, car, () => x - 330 * S + 180, 260);
        yield* st.wait(0.35);
        // Oje
        car.plop(-3); sound.blip("sniff");
        yield* drive(st, car, () => clearOf(x) - 30, 620);
        yield* st.wait(0.45);
        yield* nudge(puff, false);
        yield* st.wait(0.4);
        yield* drive(st, car, () => clearOf(x), 360);
        yield* nudge(puff, true);
        yield* st.wait(1.1);
        // Die Sonne will auch
        sun.plop(-3); sound.blip("chime", 3); yield* st.wait(0.35);
        yield* lie(warm, st.half(0) * 0.3, 0.8);
        yield* drive(st, car, () => clearOf(warm.t.x), 420);
        sun.plop(2); yield* st.wait(0.3);
        yield* squash(warm);
        yield* drive(st, car, () => clearOf(warm.t.x), 420);
        yield* st.wait(0.5);
        pop(warm);
        yield* st.hop(car, 40, 0.3);
      },
      update(dt) {
        jobs.run(); for (const r of rolls) r(dt);
        sky.update(dt);
        for (const g of guests) {
          const t = g.t;
          g.since += dt;
          if (g.is === "lies" && !t.grip) {
            // Solange die Trommel darüberrollt, wird es flacher und flacher
            const d = press() - (t.x - (g.wide * t.s * 0.75 + 20)), k = lim(d / (g.wide * t.s));
            if (!car.grip && k > g.flat && d < 420 && g.want < 1) { g.flat = k; g.want = k; if (k >= 1) { sound.blip("thud"); car.plop(1); } }
            t.y = low(g); t.ry = 0; g.air = 0;
          } else if (t.grip && g.want > 0) t.r += sin(st.t * 9) * 0.02;
          g.flat += (g.want - g.flat) * min(1, dt * (g.want < g.flat ? 22 : 12));
          t.slim = mix(1, 0.12, g.flat); t.wx = mix(1, 1.22, g.flat); t.wy = mix(1, 1.2, g.flat);
          g.air += ((t.grip ? 1 : 0) - g.air) * min(1, dt * (t.grip ? 9 : 0.01));
          t.rx = LYING * g.flat * (1 - g.air * 0.9);
        }
        if (!guests.some((g) => g.is === "lies" && g.want > 0.05 && abs(press() - g.t.x) < 130) && abs(car.r) < 0.001) car.r = 0;
      },
      watch() {
        if (jobs.busy) return null;
        const g = guests.find((q) => q.is === "lies" && !q.t.grip && q.since > 0.3 && q.want < 1);
        if (g) return squash(g);
        const f = guests.find((q) => q.is === "lies" && !q.t.grip && q.want >= 1 && q.since > 6);
        if (f) return (function* (): Act { yield* drive(st, car, () => clearOf(f.t.x), 420); yield* nudge(f, Math.random() < 0.6); f.since = 3; })();
        return null;
      },
      *idle() {
        if (Math.random() < 0.5) yield* drive(st, car, once((car.x > 0 ? -0.9 : 0.6) * edge()), 320);
        else { const g = guests[Math.random() * 2 | 0]; if (g.is === "sky" && !g.t.grip) yield* lie(g, st.half(0) * 0.3, 1); }
      },
      taken(t) { const g = guests.find((q) => q.t === t); if (g) { g.is = "sky"; g.since = 0; } },
      drop(t) {
        const g = guests.find((q) => q.t === t);
        if (!g) return false;
        // Unten losgelassen legt es sich hin, oben bleibt es. Flach segelt es immer herunter.
        if (g.want > 0.5 || t.y < GROUND + 300) {
          const x = lim(t.x, -st.half(0) + 330, st.half(0) - 110);
          if (g.want > 0.5 && t.y > GROUND + 120) { g.is = "trip"; const y = t.y, x0 = t.x, secs = lim((y - GROUND) / 330, 0.5, 2); jobs.add((function* (): Act { yield* st.tween(secs, (k, a) => { if (t.grip) return; t.y = mix(y, low(g), a); t.x = mix(x0, x, k) + sin(a * 10) * 60 * (1 - a); t.r = sin(a * 10 + 1) * 0.35 * (1 - a); g.air = (1 - a) * (0.7 + 0.3 * sin(a * 12)); t.z = mix(60, car.z + 4, k); }); if (!t.grip) { g.is = "lies"; t.r = 0; g.air = 0; g.since = 0; } else g.is = "sky"; })()); } else jobs.add(lie(g, x, 0.25));
        }
        return true;
      },
      tap(t) {
        const g = guests.find((q) => q.t === t);
        if (g) { if (g.want > 0.1 || g.is === "lies") pop(g); else { t.plop(4); if (t === sun) twirl(st, jobs, rays); } return; }
        sound.blip("horn"); return st.hop(car, 45, 0.4);
      },
    };
  },
};
