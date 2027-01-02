// client/play/kit.ts — Was mehrere Geschichten brauchen: Sonne, Räder, Nebenherläufer, Fahrten
import * as sound from "../sound";
import type { Act, Piece } from "./script";
import { ease, GROUND, lim, mix, type Theater } from "./theater";
import type { Thing } from "./thing";

const { sin, abs, min, max, PI } = Math;

/** Kleine Bewegungen neben der Geschichte her */
export class Jobs {
  private readonly list: Act[] = [];
  get busy(): boolean { return this.list.length > 0; }
  add(a: Act): void { this.list.push(a); }
  /** Darauf warten, aber zu Ende geht es auch dann, wenn ein Tipp die Geschichte abbricht: für alles, was sonst halb verschluckt liegen bliebe */
  *wait(a: Act): Act { let on = true; this.add((function* (): Act { yield* a; on = false; })()); while (on) yield; }
  run(): void { for (const a of [...this.list]) if (a.next().done) this.list.splice(this.list.indexOf(a), 1); }
}
export const sunPieces = (i: number, pivot: [number, number]): Record<string, Piece> => ({ sonne: { areas: [i], part: "first", pivot, kind: "sky" }, strahlen: { areas: [i], part: "rest", pivot, on: "sonne", thick: 30, step: 5 } });
/** Sonne weit hinten am Himmel. side: wo auf dem Schirm (-1 bis 1). Antippen dreht die Strahlen, wer sie verschiebt, verschiebt die Schatten. */
export function sunny(st: Theater, jobs: Jobs, side: number, s = 1.22) {
  const sun = st.get("sonne"), rays = st.get("strahlen"), home = { x: lim(st.half(-850) * side * 0.62, -700, 700), y: min(410, st.ceiling(-850) - 235), z: -850 };
  sun.grab = true; sun.s = s;
  Object.assign(sun, home);
  const spin = (s = 0.9) => jobs.add((function* (): Act { const a = rays.r; yield* st.tween(s, (k) => { rays.r = a + k * PI / 2; }); })());
  return { sun, rays, home, s, spin, update: (dt: number) => { st.light((sun.x - home.x) * 0.9); if (sun.grip) rays.r -= sun.grip.vx * dt * 0.003; } };
}
/** Räder drehen sich mit dem Weg, den der Wagen macht */
export function wheels(car: Thing, list: Thing[], radius: number): (dt: number) => void {
  let x = car.x;
  return (dt) => {
    const d = (car.x - x) * car.dir * car.faces;
    x = car.x;
    for (const w of list) if (w.parent) w.r -= car.grip && car.y > GROUND + car.rest * car.s + 15 ? dt * 2.5 * car.faces : abs(d) < 400 ? d * car.faces / (radius * car.s) : 0;
  };
}
/** Wagen fährt zu einer Stelle, wippt beim Anfahren und Bremsen */
export function* drive(st: Theater, t: Thing, to: () => number, speed: number, z?: number): Act {
  let v = 0;
  for (let n = 0; n < 8; n += st.dt) {
    const d = to() - t.x;
    if (abs(d) < 4) break;
    const want = Math.sign(d) * speed * lim(abs(d) / 150, 0.12, 1), was = v;
    v += lim(want - v, -speed * 3.5 * st.dt, speed * 3.5 * st.dt);
    const go = v * st.dt;
    t.x += abs(go) > abs(d) && Math.sign(go) === Math.sign(d) ? d : go;
    if (z !== undefined) t.z += (z - t.z) * min(1, st.dt * 2);
    t.r += (lim((v - was) / max(0.001, st.dt) * 0.00004, -0.07, 0.07) * t.dir * t.faces - t.r) * min(1, st.dt * 9);
    t.lift = abs(sin(t.x / 38)) * 3 * min(1, abs(v) / 300);
    yield;
  }
  t.lift = 0; t.sway(Math.sign(v) * -0.5);
}
/** Rechts hinaus und links wieder herein */
export function* lap(st: Theater, t: Thing, speed: number, pass?: () => void): Act {
  const out = () => st.half(t.z) + t.reach * t.s + 230;
  sound.blip("whoosh");
  for (let v = speed * 0.35; t.x < out();) { v = min(speed, v + speed * 2.4 * st.dt); t.x += v * st.dt; t.lift = abs(sin(t.x / 30)) * 4; t.stretch = -0.05; yield; }
  t.lift = 0; t.stretch = 0;
  pass?.();
  t.x = -out();
}
/** Zurückgezogen wie ein Spielzeugauto: je weiter, desto schneller. Dreht eine Runde und rollt aus. */
export function* windUp(st: Theater, t: Thing, pull: number, home: number): Act {
  const power = lim(pull / 400, 0.25, 1);
  yield* st.tween(0.18, (k) => { t.stretch = 0.1 * k; });
  t.stretch = 0;
  if (power > 0.4) { yield* lap(st, t, 900 + 1700 * power); if (power > 0.85) yield* lap(st, t, 2600); }
  yield* drive(st, t, () => home, 500 + 700 * power);
  yield* st.hop(t, 40, 0.3);
}
/** Ziel, das beim Losfahren feststeht. Hinge es davon ab, wo jemand gerade ist, pendelte er um die Mitte. */
export const once = (x: number) => () => x;
/** Steht auf dem Boden */
export const stand = (t: Thing, x: number, z = 0): void => { t.x = x; t.y = GROUND + t.rest * t.s; t.z = z; };
/** Ein Platz auf der Bühne */
export type Spot = { x: number; y: number; z: number; s: number };
/** Im Bogen zu einem Platz und dabei in die passende Größe. Wer unterwegs zugreift, hält es auf. */
export function* toss(st: Theater, t: Thing, to: () => Spot, secs: number, h: number, spin = 0): Act {
  const s = t.s;
  yield* st.all(st.fly(t, to, secs, h, spin), (function* (): Act { for (let a = 0; a < secs && !t.grip; a += st.dt) { t.s = mix(s, to().s, ease(a / secs)); yield; } if (!t.grip) t.s = to().s; })());
}
/** Sonne oder Wolke weit vorn, in Reichweite der Figur. side: wo auf dem Schirm (-1 bis 1), up: wie weit unter dem oberen Rand. */
export function hang(st: Theater, t: Thing, side: number, s: number, up = 190, z = -170): Spot {
  // Was weit oben hängt, wirft seinen Schatten sonst als dunklen Fleck auf den Himmel dahinter
  t.g.traverse((o) => { o.castShadow = false; });
  const home = { x: st.half(z) * side, y: st.ceiling(z) - up, z, s };
  Object.assign(t, home); t.grab = true;
  return home;
}
/** Kommt nach vorn in Reichweite, solange ein Finger es hält, und wird wieder so groß wie an seinem Platz */
export const heldNear = (st: Theater, t: Thing, home: Spot, front = home.z): void => { if (t.grip) { const k = min(1, st.dt * 9); t.z = mix(t.z, front, k); t.s = mix(t.s, home.s, k); } };
/** Ein Wagen mit Rädern, schaut nach rechts */
export function vehicle(st: Theater, name: string, tires: string[], radius: number, reach: number, x = 0, z = 0) {
  const car = st.get(name), list = tires.map((n) => st.get(n)), roll = wheels(car, list, radius);
  car.grab = true; car.faces = 1; car.reach = reach; car.bounce = 0.15; car.rolls = 1;
  stand(car, x, z);
  /** So weit darf er nach links und rechts, ohne aus dem Bild zu fahren */
  return { car, tires: list, roll, edge: () => max(40, st.half(car.z) - reach * car.s) };
}
/** Atmen und leises Wiegen am Himmel */
export const bob = (st: Theater, t: Thing, home: Spot, n: number): void => { if (!t.grip && t.mode === "rest") t.y = home.y + sin(st.t * 1.3 + n) * 7; };
/** Sonne und Wolken an ihren Plätzen: Wer sie verschiebt, gibt ihnen einen neuen, auf dem Boden bleiben sie nicht liegen. */
export class Sky {
  readonly list: { t: Thing; home: Spot; first: Spot; n: number; low: number }[] = [];
  /** away: Gerade bestimmt die Geschichte, wo es ist */
  constructor(private readonly st: Theater, private readonly away: (t: Thing) => boolean = () => false, /** Tiefe in der Hand */ private readonly front?: number) {}
  /** low: So hoch über dem Boden bleibt es mindestens */
  add(t: Thing, home: Spot, low = 330): Spot { this.list.push({ t, home, first: { ...home }, n: this.list.length * 2, low }); return home; }
  /** Dahin gehört es */
  home(t: Thing): Spot { return this.list.find((q) => q.t === t)!.home; }
  has(t: Thing): boolean { return this.list.some((q) => q.t === t); }
  /** Zurück an den allerersten Platz */
  reset(t: Thing): Spot { const q = this.list.find((u) => u.t === t)!; return Object.assign(q.home, q.first); }
  update(dt: number): void {
    for (const { t, home, n, low } of this.list) {
      if (this.away(t)) continue;
      heldNear(this.st, t, home, this.front);
      if (t.grip) { home.x = t.x; home.y = t.y; t.upright = true; continue; }
      const k = min(1, dt * 4);
      t.z += (home.z - t.z) * k; t.s += (home.s - t.s) * k; t.x += (home.x - t.x) * k;
      if (home.y < GROUND + low) home.y += (GROUND + low + 10 - home.y) * min(1, dt * 3);
      t.y += (home.y + sin(this.st.t * 1.3 + n) * 7 - t.y) * k;
    }
  }
}
/** Merkt sich, wen die Geschichte gerade führt. Bricht sie ab, vergisst es das von selbst wieder. */
export class Leash {
  private readonly seen = new Map<Thing, number>();
  constructor(private readonly st: Theater) {}
  has(t: Thing): boolean { return this.st.t - (this.seen.get(t) ?? -9) < 0.12; }
  *on(t: Thing, a: Act): Act { while (!a.next().done) { this.seen.set(t, this.st.t); yield; } this.seen.delete(t); }
}
/** Einmal eine Vierteldrehung mit den Strahlen */
export const twirl = (st: Theater, jobs: Jobs, rays: Thing): void => { const a = rays.r; jobs.add(st.tween(0.9, (k) => { rays.r = a + k * PI / 2; })); };
export { ease, GROUND, lim, mix };
