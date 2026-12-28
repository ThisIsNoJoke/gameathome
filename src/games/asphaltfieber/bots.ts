// src/games/asphaltfieber/bots.ts — Computerfahrer. Dieselbe Rechnung liefert am Handy die Fahrhilfe.
import { type Car, grip, type Input } from "./physics";
import { at, clamp, headingAt, place, type Track, wrap } from "./track";

/** pace: Anteil am möglichen Kurventempo, wander: Unruhe auf der Linie */
export const SKILL = [{ pace: 0.84, gas: 0.9, wander: 0.5 }, { pace: 0.8, gas: 0.84, wander: 0.8 }, { pace: 0.89, gas: 0.94, wander: 0.45 }, { pace: 0.97, gas: 1, wander: 0.15 }];

/** Lenkeinschlag, um den Punkt (s voraus, Querversatz d) zu treffen */
export function aim(t: Track, c: Car, d: number): number {
  const look = clamp(7 + Math.abs(c.u) * 0.42, 9, 38), p = place(t, c.s + look, d);
  const dx = p.x - c.x, dz = p.z - c.z, a = wrap(Math.atan2(dx, dz) - c.h - Math.atan2(c.v, Math.max(3, c.u)) * 0.3), l = Math.hypot(dx, dz);
  const curve = (2 * Math.sin(a)) / Math.max(3, l), speed = Math.abs(c.u), lock = 0.42 / (1 + (speed / 17) ** 1.55) + 0.012;
  return clamp((-curve * 2.8) / lock, -1, 1);
}
/** So schnell darf man hier sein, damit die nächste Kurve noch passt */
export const allowed = (t: Track, c: Car): number => at(t.speed, t, c.s + 2 + c.u * 0.06);

/** Fahrhilfe am Handy. viel: folgt der Ideallinie, der Daumen verschiebt sie. etwas: hält die Spur und bremst, wenn es zu schnell wird */
export function assist(t: Track, c: Car, q: Input, help: "viel" | "etwas"): Input {
  if (c.u <= 6 || Math.abs(wrap(c.h - t.h[c.i])) > 1.2) return q;
  const much = help === "viel", room = t.half - 1.2, d = much ? at(t.line, t, c.s + c.u * 0.4) * 0.8 : clamp(c.d, -room, room), a = aim(t, c, clamp(d + q.steer * (much ? 3.4 : 0), -room, room));
  const steer = much ? clamp(a * 0.8 + q.steer * 0.55, -1, 1) : clamp(q.steer + a * (1 - Math.abs(q.steer) * 0.8), -1, 1), over = c.u - allowed(t, c) * (much ? 0.93 : 1);
  return over > 0 ? { steer, gas: 0, brake: Math.max(q.brake, clamp(over * 0.3, 0, much ? 1 : 0.85)) } : { ...q, steer };
}

export function botInput(t: Track, cars: readonly Car[], me: number, level: number, time: number): Input {
  const c = cars[me], k = SKILL[level] ?? SKILL[2];
  let d = at(t.line, t, c.s + 8 + c.u * 0.35) * 0.94 + Math.sin(time * 0.31 + me * 2.1) * k.wander, cap = 99;
  for (let j = 0; j < cars.length; j++) if (j !== me) {
    const o = cars[j], dh = headingAt(t, c.s), dx = o.x - c.x, dz = o.z - c.z;
    const ahead = dx * Math.sin(dh) + dz * Math.cos(dh), side = o.d - c.d, gain = c.u - o.u;
    if (ahead > -4.5 && ahead < 6 && Math.abs(side) < 3.4) d = side > 0 ? Math.min(d, o.d - 2.75) : Math.max(d, o.d + 2.75);
    else if (ahead >= 6 && ahead < 10 + Math.max(0, gain) * 1.9 + c.u * 0.12 && Math.abs(o.d - d) < 2.5) {
      // Vorbei auf der Seite mit mehr Platz, sonst dahinter bleiben
      const rightRoom = t.half - o.d, go = rightRoom > t.half + o.d ? 1 : -1;
      if (Math.max(rightRoom, t.half + o.d) > 3.6) d = o.d + go * 2.8;
      if (Math.abs(side) < 2.2) cap = Math.min(cap, o.u + Math.max(0, ahead - 8) * 0.55);
    }
  }
  d = clamp(d, -t.half + 1.1, t.half - 1.1);
  const target = Math.min(allowed(t, c) * Math.sqrt(k.pace) * (0.94 + 0.06 * k.pace), cap), over = c.u - target;
  const steer = aim(t, c, d), free = 1 - clamp((Math.abs(c.u * c.r) / grip(c.u) - 0.85) * 3, 0, 0.6);
  return { steer, gas: over > 0.3 ? 0 : clamp(-over * 0.7, 0.15, 1) * k.gas * free, brake: over > 1 ? clamp((over - 0.6) * 0.35, 0, 1) : 0 };
}
