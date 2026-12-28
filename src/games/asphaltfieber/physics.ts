// src/games/asphaltfieber/physics.ts — Fahrphysik in festen Schritten von 1/60 s.
// Der Server rechnet damit das Rennen, das Handy rechnet damit voraus. Deshalb: kein Zufall, keine Uhr, kein Zustand außerhalb von Car.
import { BRAKE, clamp, CURB, DOWN, GRIP, project, type Track, wrap } from "./track";

export const DT = 1 / 60;
export type Input = { steer: number; gas: number; brake: number };
export type Car = {
  x: number; z: number; h: number;
  /** Tempo vorwärts und zur Seite (links positiv) in m/s, Drehung in rad/s */
  u: number; v: number; r: number;
  /** Lenkeinschlag nach der Trägheit der Lenkung, rechts positiv */
  st: number;
  i: number; s: number; d: number;
  /** Mehrleistung durch die Aufholhilfe, 0 bis 0.12 */
  help: number;
  in: Input;
  // Nur für Bild und Ton, jeder Schritt schreibt sie neu
  slip: number; off: boolean; draft: number; hit: number;
};
export const LENGTH = 4.6, WIDTH = 2.05, TOP = 83;
const POWER = 330, DRAG = POWER / TOP ** 3, BASE = 2.8;

export const makeCar = (t: Track, s: number, d: number): Car => {
  const c: Car = { x: 0, z: 0, h: 0, u: 0, v: 0, r: 0, st: 0, i: 0, s: 0, d: 0, help: 0, in: { steer: 0, gas: 0, brake: 0 }, slip: 0, off: false, draft: 0, hit: 0 };
  putOn(t, c, s, d);
  return c;
};
export function putOn(t: Track, c: Car, s: number, d: number): void {
  const i = ((Math.round(s / t.step) % t.n) + t.n) % t.n, f = s - Math.round(s / t.step) * t.step;
  c.h = t.h[i]; c.x = t.x[i] + Math.sin(c.h) * f - Math.cos(c.h) * d; c.z = t.z[i] + Math.cos(c.h) * f + Math.sin(c.h) * d;
  c.u = c.v = c.r = c.st = 0; project(t, c.x, c.z, i, c);
}

/** Griff quer in m/s² bei diesem Tempo */
export const grip = (u: number) => GRIP + DOWN * u * u;

function drive(t: Track, c: Car, hold: boolean): void {
  const i = c.in, speed = Math.abs(c.u);
  const want = clamp(i.steer, -1, 1), rate = (Math.abs(want) < Math.abs(c.st) || want * c.st < 0 ? 5.5 : 3.6) * DT;
  c.st += clamp(want - c.st, -rate, rate);
  c.off = Math.abs(c.d) > t.half + CURB;
  const mu = c.off ? 0.5 : 1, G = grip(c.u) * mu;

  // Längs: Motor, Bremse, Luft, Steigung
  let ax = -DRAG * c.u * speed * (1 - 0.42 * c.draft) - 0.12 * Math.sign(c.u);
  const n = t.n, slope = (t.y[(c.i + 1) % n] - t.y[(c.i - 1 + n) % n]) / (2 * t.step);
  ax -= 9.8 * slope * Math.cos(wrap(c.h - t.h[c.i]));
  const brake = hold ? 1 : clamp(i.brake, 0, 1), gas = hold ? 0 : clamp(i.gas, 0, 1) * (1 - brake);
  ax += gas * Math.min(9.6 * mu, (POWER * (1 + c.help)) / Math.max(6, speed));
  if (c.off) ax -= Math.sign(c.u) * Math.min(speed * 2, 2.6 + speed * 0.1);
  // Gebremste Reifen halten quer weniger
  const used = brake * 0.42, stop = brake * (BRAKE + 0.0011 * c.u * c.u) * mu;
  if (stop > 0) {
    if (c.u > 0.4) ax -= stop;
    else if (!hold && c.u > -9 && brake > 0.5) ax -= 4.5; // rückwärts
    else if (hold) c.u *= 0.8;
  }

  // Quer: Die Räder geben eine Drehung vor, der Griff begrenzt sie
  const lock = 0.42 / (1 + (speed / 17) ** 1.55) + 0.012, yaw = (-c.st * lock * c.u) / BASE;
  const max = (G * 1.07) / Math.max(4, speed), goal = clamp(yaw, -max, max);
  c.r += (goal - c.r) * Math.min(1, DT * (c.off ? 5 : 9.5));
  const side = clamp(-c.v * 11, -1, 1) * Math.min(Math.abs(c.v * 11), G * (1 - used * 0.5));
  c.slip = clamp((Math.abs(c.u * c.r) + Math.abs(c.v) * 2.2) / Math.max(1, G) - 0.8, 0, 1) * (speed > 4 ? 1 : 0) + (brake > 0.85 && speed > 12 ? 0.18 : 0);
  // Rutschen kostet Tempo
  ax -= Math.sign(c.u) * Math.abs(c.v) * 0.55;
  const u = c.u + (ax + c.v * c.r * 0.5) * DT;
  c.v += (side - c.u * c.r) * DT;
  c.v = clamp(c.v, -14, 14);
  c.u = c.u > 0.4 && u < 0 ? 0 : u;
  c.h = wrap(c.h + c.r * DT);
  const sh = Math.sin(c.h), ch = Math.cos(c.h);
  c.x += (sh * c.u + ch * c.v) * DT; c.z += (ch * c.u - sh * c.v) * DT;
}

/** Leitplanke: Front und Heck dürfen nicht hindurch */
function rail(t: Track, c: Car): void {
  project(t, c.x, c.z, c.i, c);
  const th = t.h[c.i] + t.k[c.i] * (c.s - c.i * t.step), a = wrap(c.h - th);
  const reach = Math.abs(Math.sin(a)) * (LENGTH / 2) + Math.abs(Math.cos(a)) * (WIDTH / 2);
  const lim = c.d > 0 ? t.right[c.i] - reach : t.left[c.i] - reach, over = Math.abs(c.d) - lim;
  if (over <= 0) return;
  const sg = Math.sign(c.d), nx = -Math.cos(th) * sg, nz = Math.sin(th) * sg; // nach außen
  c.x -= nx * over; c.z -= nz * over; c.d -= sg * over;
  const sh = Math.sin(c.h), ch = Math.cos(c.h);
  let wx = sh * c.u + ch * c.v, wz = ch * c.u - sh * c.v;
  const out = wx * nx + wz * nz;
  if (out > 0) {
    wx -= nx * out * 1.25; wz -= nz * out * 1.25;
    const rub = 1 - clamp(out * 0.022, 0.0015, 0.45); wx *= rub; wz *= rub;
    c.u = sh * wx + ch * wz; c.v = ch * wx - sh * wz;
    c.hit = Math.max(c.hit, out);
    // Die Planke dreht das Auto parallel
    const along = Math.abs(a) < Math.PI / 2 ? -a : wrap(Math.PI - a);
    c.r += clamp(along * 5, -2.5, 2.5) * Math.min(1, 0.25 + out * 0.08);
  }
}

function touch(a: Car, b: Car): void {
  if ((a.x - b.x) ** 2 + (a.z - b.z) ** 2 > 30) return;
  const R = WIDTH / 2 + 0.03, spots = [-1.42, 0, 1.42];
  let deep = 0, nx = 0, nz = 0, pa = 0, pb = 0;
  for (const p of spots) for (const q of spots) {
    const dx = b.x + Math.sin(b.h) * q - a.x - Math.sin(a.h) * p, dz = b.z + Math.cos(b.h) * q - a.z - Math.cos(a.h) * p, l = Math.hypot(dx, dz) || 0.01;
    if (2 * R - l > deep) { deep = 2 * R - l; nx = dx / l; nz = dz / l; pa = p; pb = q; }
  }
  if (deep <= 0) return;
  a.x -= nx * deep * 0.5; a.z -= nz * deep * 0.5; b.x += nx * deep * 0.5; b.z += nz * deep * 0.5;
  const V = (c: Car) => [Math.sin(c.h) * c.u + Math.cos(c.h) * c.v, Math.cos(c.h) * c.u - Math.sin(c.h) * c.v];
  const va = V(a), vb = V(b), rel = (va[0] - vb[0]) * nx + (va[1] - vb[1]) * nz;
  if (rel <= 0) return;
  const j = rel * 0.6;
  for (const [c, w, sg, p] of [[a, va, -1, pa], [b, vb, 1, pb]] as const) {
    const wx = w[0] + nx * j * sg, wz = w[1] + nz * j * sg, s = Math.sin(c.h), k = Math.cos(c.h);
    c.u = s * wx + k * wz; c.v = k * wx - s * wz;
    c.r += clamp((nx * k - nz * s) * sg * p * j * 0.09, -0.5, 0.5);
    c.hit = Math.max(c.hit, rel);
  }
}

export function stepCars(t: Track, cars: readonly Car[], hold: boolean): void {
  for (const c of cars) {
    c.draft = 0; c.hit = 0;
    if (c.u > 30) for (const o of cars) if (o !== c) {
      const dx = o.x - c.x, dz = o.z - c.z, sh = Math.sin(c.h), ch = Math.cos(c.h), ahead = dx * sh + dz * ch, side = Math.abs(dx * ch - dz * sh);
      if (ahead > 4 && ahead < 42 && side < 1.2 + ahead * 0.03) c.draft = Math.max(c.draft, 1 - ahead / 46);
    }
  }
  for (const c of cars) drive(t, c, hold);
  for (let i = 0; i < cars.length; i++) for (let j = i + 1; j < cars.length; j++) touch(cars[i], cars[j]);
  for (const c of cars) rail(t, c);
}

/** Gang und Drehzahl (0 bis 1) nur für Anzeige und Klang */
const TOPS = [0, 17, 28, 40, 53, 67, 90];
export function gear(u: number, now: number): { g: number; rpm: number } {
  const v = Math.abs(u);
  let g = clamp(now || 1, 1, 6);
  while (g < 6 && v > TOPS[g] * 0.97) g++;
  while (g > 1 && v < TOPS[g - 1] * 0.8) g--;
  return { g, rpm: clamp(0.16 + 0.84 * (v / TOPS[g]), 0.16, 1) };
}
