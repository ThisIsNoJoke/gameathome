// src/games/querschlaeger/engine.ts — Spielregeln, ohne Browser und Netzwerk lauffähig. 1 Einheit = 1 Feld.
import { driver, type Match, type Seat, type Settings } from "../../kit/rooms";
import { steer, type Mind } from "./bots";
import { MAPS, type BattleMap } from "./maps";

export const TICK_RATE = 30;
const DT = 1 / TICK_RATE;
export const TANK = 0.42; // halbe Breite
const HIT = 0.5;
const SPEED = 3.7;
const MAX_HP = 3;
const RESPAWN = 3;
/** Geschosse: 0 normal, danach Fundstücke. Abpraller gelten auch für den Schützen: Eigentreffer sind möglich */
export const SHOTS = [
  { name: "Granate", speed: 5.5, bounces: 2, damage: 1, reload: 1.1, live: 3, blast: 0 },
  { name: "Flummi", speed: 6.8, bounces: 6, damage: 1, reload: 0.8, live: 5, blast: 0 },
  { name: "Fächer", speed: 5.8, bounces: 1, damage: 1, reload: 1.4, live: 9, blast: 0 },
  { name: "Brocken", speed: 4.4, bounces: 1, damage: 2, reload: 1.5, live: 3, blast: 0 },
  { name: "Rakete", speed: 6, bounces: 0, damage: 2, reload: 1.6, live: 2, blast: 1.5 },
  { name: "Lenkrakete", speed: 4.3, bounces: 0, damage: 1, reload: 1.8, live: 2, blast: 1.1 },
  { name: "Mine", speed: 0, bounces: 0, damage: 2, reload: 1.2, live: 3, blast: 1.5 },
];
export const HOMING = 5, MINE = 6;
/** Fundstücke: erst die Munition wie in SHOTS, dann 7 Schild, 8 Turbo, 9 Reparatur */
export const PICKUPS = ["", "Flummi", "Fächer", "Brocken", "Rakete", "Lenkrakete", "Mine", "Schild", "Turbo", "Reparatur"];
export const SHIELD = 7, TURBO = 8, REPAIR = 9;
const AMMO = [0, 10, 6, 4, 3, 2, 3];
/** Wie oft etwas erscheint, Reihenfolge wie PICKUPS */
const PICK_WEIGHTS = [0, 2, 2, 2, 4, 3, 2, 2, 2, 2];
/** Lenkraketen: Drehung pro Sekunde und Sichtweite. Hinter Wänden verlieren sie ihr Ziel */
const TURN = 2.3, SEEK = 9, HOMING_LIFE = 6, MINE_ARM = 1, MINE_LIFE = 30;

export type Tank = {
  x: number; y: number; dir: number; aim: number; hp: number; alive: boolean; out: boolean; back: number; safe: number; reload: number; kills: number; deaths: number;
  shot: number; ammo: number; shield: boolean; turbo: number; hidden: boolean; mx: number; my: number; ax: number; ay: number; fire: boolean; mind: Mind;
};
export type Shell = { id: number; x: number; y: number; vx: number; vy: number; kind: number; left: number; owner: number; age: number };

export class Querschlaeger implements Match {
  over = false;
  winner = -1;
  time = -3; // Countdown
  readonly map: BattleMap;
  readonly w: number;
  readonly h: number;
  readonly cells: string[];
  readonly tanks: Tank[];
  shells: Shell[] = [];
  score = [0, 0];
  pads: { c: number; item: number; at: number }[] = [];
  readonly goal: number;
  readonly limit: number;
  readonly mode: string;
  private damage = new Map<number, number>();
  private starts: number[][] = [[], []];
  private nextId = 1;
  private changed = false;
  private events: (string | number)[][] = [];

  constructor(readonly seats: readonly Seat[], private readonly settings: Settings, readonly random: () => number = Math.random) {
    this.map = MAPS.find((m) => m.id === settings.map) ?? MAPS[Math.floor(random() * MAPS.length)];
    this.w = this.map.rows[0].length; this.h = this.map.rows.length;
    this.cells = this.map.rows.flatMap((row) => [...row]);
    this.cells.forEach((c, i) => {
      if (c === "A") this.starts[0].push(i);
      if (c === "B") this.starts[1].push(i);
      if (c === "+") this.pads.push({ c: i, item: 0, at: 4 + random() * 8 });
      if (c === "A" || c === "B" || c === "+") this.cells[i] = ".";
    });
    this.mode = settings.mode;
    this.goal = this.mode === "leben" ? 0 : Math.max(8, seats.length * 5);
    this.limit = Number(settings.time) * 60;
    this.tanks = seats.map(() => ({ kills: 0, deaths: 0, alive: false, out: false }) as Tank);
    this.tanks.forEach((_, i) => this.spawn(i));
  }

  // ---------- Feld ----------
  cell(x: number, y: number): string { return this.cells[Math.floor(y) * this.w + Math.floor(x)] ?? "#"; }
  wall(x: number, y: number): boolean { const c = this.cell(x, y); return c === "#" || c === "x"; }
  private blocked(x: number, y: number): boolean {
    for (const dx of [-TANK, TANK]) for (const dy of [-TANK, TANK]) { const c = this.cell(x + dx, y + dy); if (c === "#" || c === "x" || c === "~") return true; }
    return false;
  }
  team(i: number): number { return this.seats[i].team; }

  private spawn(i: number): void {
    // Der freie Startplatz mit dem größten Abstand zu Gegnern
    const spot = this.starts[this.team(i)].map((c) => {
      const x = (c % this.w) + 0.5, y = Math.floor(c / this.w) + 0.5;
      let near = 99;
      this.tanks.forEach((t, k) => { if (t.alive) { const d = Math.hypot(t.x - x, t.y - y); if (this.team(k) !== this.team(i)) near = Math.min(near, d); else if (d < 1.2) near = -1; } });
      return { x, y, near: near + this.random() * 0.5 };
    }).sort((a, b) => b.near - a.near)[0];
    const face = this.team(i) ? Math.PI : 0;
    Object.assign(this.tanks[i], {
      x: spot.x, y: spot.y, dir: face, aim: face, hp: MAX_HP, alive: true, back: 0, safe: 2, reload: 0.3, shot: 0, ammo: 0, shield: false, turbo: 0, hidden: false,
      mx: 0, my: 0, ax: 0, ay: 0, fire: false, mind: { at: 0, path: [], goal: -1, aim: face, fire: false, strafe: 1 },
    });
    this.events.push(["spawn", i]);
  }

  input(i: number, m: Record<string, unknown>): void {
    const t = this.tanks[i], n = (v: unknown) => { const q = Number(v); return Number.isFinite(q) ? Math.max(-1, Math.min(1, q)) : 0; };
    t.mx = n(m.x); t.my = n(m.y); t.ax = n(m.ax); t.ay = n(m.ay); t.fire = m.f === 1;
  }

  // ---------- Geschosse ----------
  /** Einen Schritt fliegen; prallt achsweise ab. false = Geschoss ist weg */
  advance(s: { x: number; y: number; vx: number; vy: number; left: number }, dt: number, onHit?: (x: number, y: number) => void): boolean {
    const n = Math.max(1, Math.ceil((Math.hypot(s.vx, s.vy) * dt) / 0.2)), d = dt / n;
    for (let k = 0; k < n; k++) {
      const nx = s.x + s.vx * d, ny = s.y + s.vy * d;
      if (!this.wall(nx, ny)) { s.x = nx; s.y = ny; continue; }
      const hx = this.wall(nx, s.y), hy = this.wall(s.x, ny);
      onHit?.(hx ? nx : hy ? s.x : nx, hx ? s.y : ny);
      if (s.left-- <= 0) return false;
      if (hx || !hy) s.vx = -s.vx;
      if (hy || !hx) s.vy = -s.vy;
    }
    return true;
  }

  private shoot(i: number): void {
    const t = this.tanks[i], kind = t.shot, type = SHOTS[kind];
    if (t.reload > 0 || this.shells.filter((s) => s.owner === i && s.kind === kind).length >= type.live) return;
    if (kind === MINE) {
      t.reload = type.reload; t.safe = 0;
      this.shells.push({ id: this.nextId++, x: t.x, y: t.y, vx: 0, vy: 0, kind, left: 0, owner: i, age: 0 });
      if (--t.ammo <= 0) t.shot = 0;
      this.events.push(["mine", i]);
      return;
    }
    // Rohr steckt in der Wand: nicht hindurchschießen
    const mx = t.x + Math.cos(t.aim) * 0.6, my = t.y + Math.sin(t.aim) * 0.6;
    if (this.wall(mx, my)) return;
    t.reload = type.reload; t.safe = 0;
    for (const off of kind === 2 ? [-0.22, 0, 0.22] : [0]) {
      const a = t.aim + off;
      this.shells.push({ id: this.nextId++, x: mx, y: my, vx: Math.cos(a) * type.speed, vy: Math.sin(a) * type.speed, kind, left: type.bounces, owner: i, age: 0 });
    }
    if (kind && --t.ammo <= 0) t.shot = 0;
    this.events.push(["shot", i, kind]);
  }

  /** Freie Sicht zwischen zwei Punkten */
  sees(x: number, y: number, u: number, v: number): boolean {
    const n = Math.ceil(Math.hypot(u - x, v - y) / 0.2);
    for (let k = 1; k < n; k++) if (this.wall(x + ((u - x) * k) / n, y + ((v - y) * k) / n)) return false;
    return true;
  }

  /** Lenkrakete dreht sich zum nächsten sichtbaren Gegner */
  private seek(s: Shell): void {
    let best = SEEK, to = NaN;
    this.tanks.forEach((t, i) => {
      const d = Math.hypot(t.x - s.x, t.y - s.y);
      if (!t.alive || t.hidden || t.safe > 0 || this.team(i) === this.team(s.owner) || d >= best || !this.sees(s.x, s.y, t.x, t.y)) return;
      best = d; to = Math.atan2(t.y - s.y, t.x - s.x);
    });
    if (Number.isNaN(to)) return;
    const now = Math.atan2(s.vy, s.vx), off = Math.atan2(Math.sin(to - now), Math.cos(to - now)), a = now + Math.max(-TURN * DT, Math.min(TURN * DT, off)), v = SHOTS[s.kind].speed;
    s.vx = Math.cos(a) * v; s.vy = Math.sin(a) * v;
  }

  /** Explosion: direkter Treffer voll, wer danebensteht einen Schaden. Wände schützen, Holz zerbricht */
  private explode(s: Shell, direct: number): void {
    const r = SHOTS[s.kind].blast, at = (v: number) => Math.round(v * 100) / 100;
    this.events.push(["boom", at(s.x), at(s.y), r]);
    this.tanks.forEach((t, i) => {
      if (!t.alive || t.safe > 0 || Math.hypot(t.x - s.x, t.y - s.y) > r || !this.sees(s.x, s.y, t.x, t.y)) return;
      if (i !== s.owner && this.team(i) === this.team(s.owner) && this.settings.friendly !== "an") return;
      this.hurt(i, s.owner, i === direct ? SHOTS[s.kind].damage : 1);
    });
    this.cells.forEach((c, k) => {
      if (c !== "x" || Math.hypot((k % this.w) + 0.5 - s.x, Math.floor(k / this.w) + 0.5 - s.y) > r) return;
      this.cells[k] = "."; this.changed = true; this.events.push(["wood", k]);
    });
  }

  private hurt(i: number, by: number, damage: number): void {
    const t = this.tanks[i];
    if (t.shield) { t.shield = false; this.events.push(["shield", i]); return; }
    t.hp -= damage;
    if (t.hp > 0) { this.events.push(["hit", i]); return; }
    t.alive = false; t.deaths++; t.back = RESPAWN; t.hp = 0;
    if (by !== i) this.tanks[by].kills++;
    // Auch ein Eigentor bringt dem Gegner den Punkt
    if (this.mode === "leben") { if (t.deaths >= 3) t.out = true; } else this.score[1 - this.team(i)]++;
    this.events.push(["die", i, by]);
  }

  // ---------- Takt ----------
  step(): void {
    this.time += DT;
    if (this.time < 0 || this.over) return;
    this.tanks.forEach((t, i) => {
      if (!t.alive) { if (!t.out && (t.back -= DT) <= 0) this.spawn(i); return; }
      const level = driver(this.seats[i]);
      if (level) steer(this, i, level);
      this.drive(t, i);
      t.reload -= DT; t.safe -= DT; t.turbo -= DT;
      if (Math.hypot(t.ax, t.ay) > 0.25) t.aim = Math.atan2(t.ay, t.ax);
      if (t.fire) this.shoot(i);
      t.hidden = this.cell(t.x, t.y) === "," && t.reload < -0.4;
      const pad = this.pads.find((p) => p.item && Math.hypot((p.c % this.w) + 0.5 - t.x, Math.floor(p.c / this.w) + 0.5 - t.y) < 0.75);
      if (pad) this.pick(t, i, pad);
    });
    for (const p of this.pads) if (!p.item && this.time >= p.at) p.item = this.roll();
    this.fly();
    this.finish();
  }

  private drive(t: Tank, i: number): void {
    const len = Math.hypot(t.mx, t.my);
    if (len < 0.2) return;
    const v = (SPEED * (t.turbo > 0 ? 1.45 : 1) * Math.min(1, len)) / len * DT, vx = t.mx * v, vy = t.my * v;
    const want = Math.atan2(vy, vx);
    let turn = Math.atan2(Math.sin(want - t.dir), Math.cos(want - t.dir));
    if (Math.abs(turn) > Math.PI / 2) turn -= Math.sign(turn) * Math.PI; // rückwärts fahren statt wenden
    t.dir += turn * Math.min(1, DT * 14);
    const stuck = (x: number, y: number) => this.blocked(x, y) || this.tanks.some((o, k) => k !== i && o.alive && Math.hypot(o.x - x, o.y - y) < 0.86 && Math.hypot(o.x - x, o.y - y) < Math.hypot(o.x - t.x, o.y - t.y));
    if (!stuck(t.x + vx, t.y)) t.x += vx;
    else if (Math.abs(vy) < Math.abs(vx) * 0.5) { // an Ecken seitlich vorbeirutschen
      const mid = Math.floor(t.y) + 0.5 - t.y, s = Math.sign(mid) * Math.min(Math.abs(mid), Math.abs(vx));
      if (s && !this.blocked(t.x + Math.sign(vx) * 0.3, Math.floor(t.y) + 0.5) && !stuck(t.x, t.y + s)) t.y += s;
    }
    if (!stuck(t.x, t.y + vy)) t.y += vy;
    else if (Math.abs(vx) < Math.abs(vy) * 0.5) {
      const mid = Math.floor(t.x) + 0.5 - t.x, s = Math.sign(mid) * Math.min(Math.abs(mid), Math.abs(vy));
      if (s && !this.blocked(Math.floor(t.x) + 0.5, t.y + Math.sign(vy) * 0.3) && !stuck(t.x + s, t.y)) t.x += s;
    }
  }

  private roll(): number {
    let r = this.random() * PICK_WEIGHTS.reduce((a, b) => a + b, 0);
    return Math.max(1, PICK_WEIGHTS.findIndex((w) => (r -= w) < 0));
  }

  private pick(t: Tank, i: number, pad: { item: number; at: number }): void {
    const k = pad.item;
    if (k < SHIELD) { t.shot = k; t.ammo = AMMO[k]; } else if (k === SHIELD) t.shield = true; else if (k === TURBO) t.turbo = 7; else t.hp = MAX_HP;
    pad.item = 0; pad.at = this.time + 9 + this.random() * 6;
    this.events.push(["item", i, k]);
  }

  private fly(): void {
    const gone = new Set<Shell>();
    for (const s of this.shells) {
      s.age += DT;
      if (s.kind === MINE) {
        const foot = this.tanks.findIndex((t, i) => t.alive && t.safe <= 0 && this.team(i) !== this.team(s.owner) && Math.hypot(t.x - s.x, t.y - s.y) < 0.75);
        if (s.age > MINE_LIFE) gone.add(s);
        else if (s.age > MINE_ARM && foot >= 0) { gone.add(s); this.explode(s, foot); }
        continue;
      }
      if (s.kind === HOMING) {
        if (s.age > HOMING_LIFE) { gone.add(s); this.explode(s, -1); continue; }
        this.seek(s);
      }
      const steps = 2;
      for (let k = 0; k < steps && !gone.has(s); k++) {
        const on = this.advance(s, DT / steps, (x, y) => {
          this.events.push(["wall", Math.round(s.x * 100) / 100, Math.round(s.y * 100) / 100]);
          const c = Math.floor(y) * this.w + Math.floor(x);
          if (this.cells[c] !== "x") return;
          const n = (this.damage.get(c) ?? 0) + SHOTS[s.kind].damage;
          this.damage.set(c, n);
          if (n >= 2) { this.cells[c] = "."; this.changed = true; this.events.push(["wood", c]); }
        });
        if (!on) { gone.add(s); if (SHOTS[s.kind].blast) this.explode(s, -1); break; }
        const hit = this.tanks.findIndex((t, i) => t.alive && (i !== s.owner || s.age > 0.18) && Math.hypot(t.x - s.x, t.y - s.y) < HIT);
        if (hit < 0) continue;
        const mate = hit !== s.owner && this.team(hit) === this.team(s.owner);
        if (mate && this.settings.friendly !== "an") continue; // fliegt durch Mitspieler hindurch
        gone.add(s);
        if (SHOTS[s.kind].blast) this.explode(s, hit);
        else if (this.tanks[hit].safe <= 0) this.hurt(hit, s.owner, SHOTS[s.kind].damage); else this.events.push(["wall", s.x, s.y]);
      }
    }
    // Geschosse verschiedener Teams heben sich auf; Raketen und Minen lassen sich so abschießen
    for (let a = 0; a < this.shells.length; a++) for (let b = a + 1; b < this.shells.length; b++) {
      const p = this.shells[a], q = this.shells[b];
      if (this.team(p.owner) !== this.team(q.owner) && !gone.has(p) && !gone.has(q) && Math.hypot(p.x - q.x, p.y - q.y) < 0.28) { gone.add(p); gone.add(q); this.events.push(["clash", Math.round(p.x * 100) / 100, Math.round(p.y * 100) / 100]); for (const s of [p, q]) if (SHOTS[s.kind].blast) this.explode(s, -1); }
    }
    if (gone.size) this.shells = this.shells.filter((s) => !gone.has(s));
  }

  /** Leben-Modus: übrige Leben je Team */
  lives(team: number): number { return this.tanks.reduce((n, t, i) => n + (this.team(i) === team ? Math.max(0, 3 - t.deaths) : 0), 0); }

  private finish(): void {
    const s = this.mode === "leben" ? [this.lives(0), this.lives(1)] : this.score, up = this.time >= this.limit;
    const done = this.mode === "leben" ? s[0] === 0 || s[1] === 0 : Math.max(s[0], s[1]) >= this.goal;
    if (!done && !up) return;
    this.over = true;
    this.winner = s[0] === s[1] ? -1 : s[0] > s[1] ? 0 : 1;
    this.events.push(["win", this.winner]);
  }

  // ---------- Nachrichten ----------
  intro(): object { return { w: this.w, h: this.h, g: this.cells.join(""), tint: this.map.tint, name: this.map.name, goal: this.goal, mode: this.mode }; }
  snapshot(): object {
    const r = (v: number) => Math.round(v * 100) / 100, ev = this.events, board = this.changed ? { g: this.cells.join("") } : {};
    this.events = []; this.changed = false;
    return {
      ...board, tm: r(this.time < 0 ? this.time : Math.max(0, this.limit - this.time)), sc: this.mode === "leben" ? [this.lives(0), this.lives(1)] : [...this.score], over: this.over, win: this.winner,
      p: this.tanks.map((t) => [r(t.x), r(t.y), r(t.dir), r(t.aim), t.alive ? t.hp : 0, t.safe > 0 ? 1 : 0, t.shield ? 1 : 0, t.turbo > 0 ? 1 : 0, t.hidden ? 1 : 0, t.shot, t.ammo, t.kills, t.deaths, t.alive || t.out ? 0 : r(t.back), t.out ? 1 : 0]),
      b: this.shells.map((s) => [s.id, r(s.x), r(s.y), s.kind, this.team(s.owner), r(Math.atan2(s.vy, s.vx))]),
      i: this.pads.flatMap((p) => (p.item ? [p.c, p.item] : [])), ev,
    };
  }
}
