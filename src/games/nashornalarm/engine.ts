// src/games/nashornalarm/engine.ts — Herden, Jagd, Gefangenschaft und Rettung. Bauen, Türme und Wege kommen aus src/kit/burg.
import { follow, centre, type Step } from "../../kit/burg/bot";
import { rng, SHUT, T } from "../../kit/burg/land";
import { type Build, type Hero, type Mob, World } from "../../kit/burg/world";
import type { Level, Seat, Settings } from "../../kit/rooms";
import { DEFS, ESCAPE_TAPS, FEW, HARD, KALB, KOLOSS, MOST_MOBS, NASHORN, PANZER, PAUSE, RAMME, RESCUE_SECONDS, URHORN } from "./defs";
import { buildLand, PIT } from "./map";

export type Extra = { herd: number; herds: number; next: number; lives: number; help: number; taps: number[]; ring: [number, number]; final: boolean };
/** So viel Platz in der Herde kostet jede Art, und ab welcher Herde sie kommt */
const MIX: [kind: number, points: number, from: number, weight: number][] = [[KALB, 1, 1, 5], [NASHORN, 2, 2, 5], [RAMME, 3, 4, 3], [PANZER, 5, 6, 3], [KOLOSS, 13, 9, 1.6]];
type Field = { f: Int32Array; until: number };

export class Nashornalarm extends World {
  readonly hard; readonly herds: number;
  herd = 0; lives: number;
  /** Platz neben der Suhle: Wer hier kurz steht, befreit alle Gefangenen */
  readonly ring: [number, number];
  private next: number;
  private due: { k: number; at: number }[] = [];
  private help = 0;
  private readonly taps: number[]; private readonly lastTap: number[];
  /** Kurze Partie: Das Urhorn trifft auf eine halb fertige Burg und ist darum schwächer */
  private get early(): number { return Math.min(1, 0.25 + this.herds / 16); }
  private boss = -1; private bossAt = 0;
  private fields = new Map<string, Field>();

  constructor(seats: readonly Seat[], settings: Settings, rnd: () => number = Math.random) {
    super(seats, DEFS, buildLand(settings.map, seats.length, Math.floor(rnd() * 1e9)), rng(Math.floor(rnd() * 1e9)));
    this.hard = HARD[settings.hard as keyof typeof HARD] ?? HARD.mittel;
    this.herds = Number(settings.herds) || 12;
    this.lives = this.hard.lives * seats.length;
    this.next = this.hard.first;
    const mid = this.land.w / 2;
    this.ring = [mid, mid + PIT + 2];
    this.taps = seats.map(() => 0); this.lastTap = seats.map(() => 0);
  }

  // ---------- Forschung ----------
  protected override boost(b: Build) { return { dmg: 1 + 0.18 * (this.heroes[b.who]?.tech[0] ?? 0), range: 1, rate: 1 }; }
  protected override tough(who: number): number { return 1 + 0.22 * (this.heroes[who]?.tech[1] ?? 0); }
  protected override yieldOf(b: Build): number { return 1 + 0.2 * (this.heroes[b.who]?.tech[2] ?? 0); }
  protected override walk(h: Hero): number { return 1 + 0.09 * h.tech[3]; }
  protected override mayLearn(i: number): boolean { return this.own(i, "shop").some((b) => b.ready); }
  /** In der Suhle und im Rettungskreis wird nicht gebaut */
  protected override mayBuild(_h: Hero, _k: number, x: number, y: number): boolean { const mid = this.land.w / 2; return Math.hypot(x + 0.5 - mid, y + 0.5 - mid) > PIT + 1 && Math.hypot(x + 0.5 - this.ring[0], y + 0.5 - this.ring[1]) > 2.2; }

  // ---------- Herden ----------
  protected rules(): void {
    this.next -= this.dt;
    if (this.next <= 0 && this.herd < this.herds) {
      this.herd++;
      this.next = this.herd < this.herds ? PAUSE : 150;
      this.gatherHerd();
      this.tell("herd", this.herd);
    }
    while (this.due.length && this.due[0].at <= this.time && this.mobs.size < MOST_MOBS) this.release(this.due.shift()!.k);
    this.rescue();
    // Zu dritt und mehr ist Schluss, wenn alle sitzen. Allein, zu zweit und auf „gemütlich“ kann man sich noch selbst freitippen
    if (this.lives < 0 || (!this.hard.mild && this.heroes.length > 2 && this.heroes.every((h) => h.out))) this.end(false);
    // Sieg: das Urhorn liegt, oder ihr habt bis zum Morgen durchgehalten
    else if (this.herd >= this.herds && !this.due.length && ((this.boss > 0 && !this.mobs.has(this.boss)) || this.next <= 0)) this.end(true);
  }
  private end(win: boolean): void { this.over = true; this.win = win; this.tell("end", win ? 1 : 0); }
  /** Lange Partien wachsen langsamer, kurze schneller: verglichen mit 12 Herden */
  private stage(): number { return 1 + (this.herd - 1) * Math.sqrt(12 / this.herds); }
  private gatherHerd(): void {
    const n = this.stage(), last = this.herd === this.herds, people = this.seats.length;
    let points = people * this.hard.count * (1.3 + n * 0.85);
    const at = () => this.time + this.rnd() * (8 + n * 0.5);
    if (last) { this.due.push({ k: URHORN, at: this.time + 1 }); points *= 0.7; }
    const mix = MIX.filter((m) => m[2] <= n);
    while (points > 0) {
      let pick = this.rnd() * mix.reduce((s, m) => s + m[3], 0), m = mix[0];
      for (const q of mix) { if ((pick -= q[3]) <= 0) { m = q; break; } }
      if (m[1] > points + 1) m = mix[0];
      this.due.push({ k: m[0], at: at() });
      points -= m[1];
    }
    this.due.sort((a, b) => a.at - b.at);
  }
  private release(k: number): void {
    const mid = this.land.w / 2, a = this.rnd() * 6.28, d = 1.5 + this.rnd() * (PIT - 2), grow = this.hard.grow ** (this.stage() - 1);
    const m = this.spawn(k, mid + Math.cos(a) * d, mid + Math.sin(a) * d, this.hard.hp * FEW[Math.min(4, this.seats.length)] * grow * (k === URHORN ? (0.35 + this.seats.length * 0.22) * this.early : 1), 1.11 ** (this.stage() - 1) * (k === URHORN ? this.hard.boss * this.early : 1), 1 + Math.min(0.2, this.herd * 0.012));
    if (k === URHORN) { this.boss = m.id; this.bossAt = this.time; }
  }
  protected override slain(m: Mob, who: number): void {
    const gold = this.defs.mobs[m.k].gold * (1 + this.herd * 0.05);
    this.heroes.forEach((_, i) => this.earn(i, 0, i === who ? gold : gold * 0.25));
  }

  // ---------- Jagd ----------
  /** Weg zu einem Ziel, für kurze Zeit gemerkt. Alle Gegner mit demselben Ziel teilen ihn */
  private way(key: string, goals: () => number[], big: boolean): Int32Array {
    const k = key + (big ? "b" : ""), had = this.fields.get(k);
    if (had && had.until > this.time) return had.f;
    const f = this.field(goals(), big, had?.f);
    this.fields.set(k, { f, until: this.time + 0.7 + this.rnd() * 0.4 });
    return f;
  }
  private toHero(i: number, big: boolean): Int32Array {
    return this.way("h" + i, () => { const h = this.heroes[i], c = this.cell(h.x, h.y); return [this.cost[c] >= 0 ? c : this.freeCell(h.x, h.y)]; }, big);
  }
  private sees(m: { x: number; y: number }, x: number, y: number): boolean {
    const d = Math.hypot(x - m.x, y - m.y), n = Math.ceil(d * 2.5);
    for (let i = 1; i < n; i++) { const v = this.cost[this.cell(m.x + ((x - m.x) * i) / n, m.y + ((y - m.y) * i) / n)]; if (v < 0 || v >= SHUT) return false; }
    return true;
  }
  protected move(m: Mob): void {
    const d = this.defs.mobs[m.k], big = !!d.big, here = this.cell(m.x, m.y);
    m.seen -= this.dt; m.dashCd -= this.dt;
    if (m.dash > 0) return this.charge(m);
    // Wer direkt daneben steht, bekommt es ab, auch wenn es eigentlich hinter jemand anderem her ist
    if (m.cd <= 0) { const near = this.heroes.findIndex((h) => !h.out && !h.safe && Math.hypot(h.x - m.x, h.y - m.y) < d.size + 0.42 && (this.at[this.cell(h.x, h.y)] !== 0 || this.sees(m, h.x, h.y))); if (near >= 0) { const h = this.heroes[near]; m.cd = 1; m.act = 0.4; m.a = Math.atan2(h.y - m.y, h.x - m.x); this.bite(m, near, d.bite); return; } }
    if (m.goal < 0 || m.seen <= 0 || this.heroes[m.goal]?.out) {
      // Jedes Nashorn hat einen Liebling, aber wer draußen herumläuft, ist leichter zu kriegen
      m.seen = 1.2 + this.rnd(); m.goal = -1;
      let low = Infinity;
      this.heroes.forEach((h, i) => { if (h.out) return; const v = (this.toHero(i, big)[here] + 30) * (m.id % this.heroes.length === i ? 0.55 : 1) * (i === m.goal ? 0.8 : 1); if (v < low) { low = v; m.goal = i; } });
      if (m.goal < 0) return;
    }
    const h = this.heroes[m.goal], gap = Math.hypot(h.x - m.x, h.y - m.y), on = this.at[this.cell(h.x, h.y)] !== 0;
    if (gap < d.size + 0.42 && m.cd <= 0 && (on || this.sees(m, h.x, h.y))) { m.cd = 1; m.act = 0.4; m.a = Math.atan2(h.y - m.y, h.x - m.x); this.bite(m, m.goal, d.bite); return; }
    if (!d.boss || gap > 5) {
      const salt = this.salt(m);
      if (salt) { const f = this.way("s" + salt.id, () => [this.cell(...this.mid(salt))], big); if (this.nextTo(m, salt) || !this.march(m, f)) this.ram(m, salt); return; }
    }
    if (gap < 7 && this.sees(m, h.x, h.y)) {
      if ((m.k === RAMME || m.k === URHORN) && m.dashCd <= 0 && gap > 2.5) { m.dash = 1.5; m.a = Math.atan2(h.y - m.y, h.x - m.x); m.dashCd = 6 + this.rnd() * 3; this.tell("dash", m.id); return; }
      if (gap > d.size + 0.2) this.stepTo(m, h.x, h.y);
      return;
    }
    if (!this.march(m, this.toHero(m.goal, big)) && gap > d.size + 0.3) this.stepTo(m, (here % this.land.w) + 0.5, Math.floor(here / this.land.w) + 0.5);
  }
  private nextTo(m: Mob, b: Build): boolean { const [x, y] = this.mid(b); return Math.max(Math.abs(x - m.x), Math.abs(y - m.y)) < this.defs.mobs[m.k].size * 0.7 + 1; }
  private salt(m: Mob): Build | null {
    let best: Build | null = null, low = Infinity;
    for (const b of this.builds.values()) { const r = this.def(b).lure; if (!r || !b.ready) continue; const q = Math.hypot(b.x + 0.5 - m.x, b.y + 0.5 - m.y); if (q < r && q < low) { low = q; best = b; } }
    return best;
  }
  /** Anlauf: schnell und geradeaus, bis etwas im Weg steht. Danach ist das Nashorn kurz benommen */
  private charge(m: Mob): void {
    m.dash -= this.dt;
    const d = this.defs.mobs[m.k], v = (m.k === URHORN ? 7.5 : 9) * (m.slowFor > 0 ? m.slow : 1) * this.dt, x = m.x + Math.cos(m.a) * v, y = m.y + Math.sin(m.a) * v, front = this.cell(x + Math.cos(m.a) * d.size * 0.6, y + Math.sin(m.a) * d.size * 0.6);
    for (let i = 0; i < this.heroes.length; i++) { const h = this.heroes[i]; if (!h.out && !h.safe && Math.hypot(h.x - x, h.y - y) < d.size + 0.4) this.bite(m, i, d.bite); }
    if (this.at[front]) { const b = this.builds.get(this.at[front])!; this.smash(b, d.dmg * m.power * 2.5); m.dash = 0; m.stun = m.k === URHORN ? 0.8 : 1.6; m.act = 0.4; this.tell("crash", Math.round(x * 50) / 50, Math.round(y * 50) / 50); return; }
    if (this.cost[front] < 0) { m.dash = 0; m.stun = 1.6; this.tell("crash", Math.round(x * 50) / 50, Math.round(y * 50) / 50); return; }
    m.x = x; m.y = y;
  }
  private bite(m: Mob, i: number, n: number): void {
    const h = this.heroes[i];
    if (h.safe || h.out) return;
    h.hp -= n; h.safe = 1.3;
    const a = Math.atan2(h.y - m.y, h.x - m.x);
    for (let k = 0; k < 6; k++) this.shove(h, Math.cos(a) * 0.25, Math.sin(a) * 0.25);
    this.tell("bite", i, m.k);
    if (h.hp > 0.01) return;
    const mid = this.land.w / 2;
    Object.assign(h, { out: 1, hp: 0, way: null, queue: [], job: -1, falls: h.falls + 1, x: mid + Math.cos(i) * 0.6, y: mid + Math.sin(i) * 0.6 });
    this.taps[i] = 0; this.lives--;
    this.tell("caught", i);
  }
  private shove(h: Hero, dx: number, dy: number): void { const ok = (x: number, y: number) => this.cost[this.cell(x, y)] >= 0; if (ok(h.x + dx * 1.5, h.y)) h.x += dx; if (ok(h.x, h.y + dy * 1.5)) h.y += dy; }

  // ---------- Gefangen und befreit ----------
  need(i: number): number { return Math.min(260, ESCAPE_TAPS * 2 + this.heroes[i].falls * 30); }
  private rescue(): void {
    const caught = this.heroes.some((h) => h.out), at = this.heroes.findIndex((h) => !h.out && Math.hypot(h.x - this.ring[0], h.y - this.ring[1]) < 1.5);
    this.help = caught && at >= 0 ? this.help + this.dt / RESCUE_SECONDS : 0;
    if (this.help >= 1) { let n = 0; this.heroes.forEach((h, i) => { if (h.out) { this.free(i); n++; } }); this.heroes[at].rescues += n; this.help = 0; this.tell("rescue", at, n); }
    this.heroes.forEach((h, i) => { if (h.out && this.taps[i] >= this.need(i)) { this.free(i); this.tell("escape", i); } });
  }
  private free(i: number): void { const h = this.heroes[i], a = i * 2.4; Object.assign(h, { out: 0, hp: 3, safe: 4, run: 2, x: this.ring[0] + Math.cos(a) * 0.8, y: this.ring[1] + Math.sin(a) * 0.8 }); }
  protected override command(h: Hero, i: number, m: Record<string, unknown>): void {
    if (m.c !== "tap" || !h.out || this.time - this.lastTap[i] < 0.09) return;
    this.lastTap[i] = this.time; this.taps[i]++;
  }

  protected extra(): Extra {
    return { herd: this.herd, herds: this.herds, next: Math.max(0, Math.ceil(this.next)), lives: Math.max(0, this.lives), help: Math.round(this.help * 20) / 20, taps: this.heroes.map((h, i) => (h.out ? Math.floor((this.taps[i] / this.need(i)) * 100) : 0)), ring: this.ring, final: this.bossAt > 0 };
  }

  // ---------- Computer ----------
  protected play(h: Hero, i: number, level: Level): void {
    h.ix = h.iy = 0;
    if (h.out) { this.taps[i] += h.think * [0, 1.5, 2.5, 3.5][level]; return; }
    const spot = this.home(h, i), danger = this.nearest(h.x, h.y), w = this.land.w, [gx, gy] = this.gate(spot);
    const inside = Math.hypot(h.x - spot.x, h.y - spot.y) < spot.r + 0.3;
    // Unterwegs und verfolgt: rennen
    if (danger.d < 4.5 && !inside) { if (h.runCd <= 0) { h.run = 2; h.runCd = 11; } if (!h.way) this.send(h, spot.x, spot.y); return; }
    // Sie sind drin: nichts wie weg, dorthin, wo am wenigsten los ist
    if (danger.d < 2.6 && danger.m && this.sees(danger.m, h.x, h.y)) {
      if (h.runCd <= 0 && level > 1) { h.run = 2; h.runCd = 11; }
      let best = -1, far = danger.d, can = this.reach(this.cell(h.x, h.y));
      for (let n = 0; n < 14; n++) { const a = (n / 14) * 6.28, x = h.x + Math.cos(a) * 6, y = h.y + Math.sin(a) * 6, c = this.cell(x, y), q = this.nearest(x, y).d - can[c] / 100; if (can[c] < 200 && q > far) { far = q; best = c; } }
      if (best >= 0) { h.queue = []; h.job = -1; this.send(h, best % w, Math.floor(best / w)); return; }
    }
    if (this.saviour(h, i, level, danger.d)) return;
    if (!inside && !h.queue.length) { if (!h.way) this.send(h, spot.x, spot.y); return; }
    follow(this, h, i, this.plan(spot.gates.length, level), (id) => this.site(h, i, id, spot));
    if (h.queue.length || h.way) return;
    // Zwischendurch: bei Gefahr hinter die Mauer zum Flicken, sonst sammeln
    const wall = this.own(i).filter((b) => b.ready && b.hp < b.max * 0.97).sort((a, b) => a.hp / a.max - b.hp / b.max)[0];
    if (wall && level > 1) {
      if (Math.hypot(wall.x + 0.5 - h.x, wall.y + 0.5 - h.y) > 2.3) { const c = spot.inner.filter((q) => !this.at[q]).map((q) => [q, Math.hypot((q % w) - wall.x, Math.floor(q / w) - wall.y)]).filter((q) => q[1] >= 1.4 && q[1] < 2.3).sort((a, b) => b[1] - a[1])[0]; if (c) this.send(h, c[0] % w, Math.floor(c[0] / w)); }
      return;
    }
    if (h.job >= 0 && (h.way || h.act)) return;
    h.job = -1;
    if (this.next < 5 && this.herd < this.herds && !inside) return this.send(h, spot.x, spot.y);
    const wood = h.goods[1] < h.goods[0] * 0.8, tree = wood || this.own(i, "mine").length ? this.nearTile(h, T.Tree, spot.x, spot.y, spot.r + 3.5) : -1;
    if (tree >= 0) { h.job = tree; this.send(h, tree % w, Math.floor(tree / w)); }
    else if (Math.hypot(h.x - gx, h.y - gy) < 2.5) this.send(h, spot.x, spot.y);
  }
  /** Nächste Kachel dieser Art, an die man auch herankommt */
  private nearTile(h: Hero, t: T, x: number, y: number, r: number): number {
    const w = this.land.w, can = this.reach(this.cell(h.x, h.y)); let best = -1, low = 400;
    for (let cy = Math.floor(y - r); cy <= y + r; cy++) for (let cx = Math.floor(x - r); cx <= x + r; cx++) { const c = cy * w + cx; if (this.land.tiles[c] !== t || Math.hypot(cx - x, cy - y) > r) continue; const q = Math.min(can[c - 1], can[c + 1], can[c - w], can[c + w]); if (q < low) { low = q; best = c; } }
    return best;
  }
  private nearest(x: number, y: number): { d: number; m: Mob | null } { let d = Infinity, near: Mob | null = null; for (const m of this.mobs.values()) { const q = Math.hypot(m.x - x, m.y - y) - this.defs.mobs[m.k].size; if (q < d) { d = q; near = m; } } return { d, m: near }; }
  private gate(s: { x: number; y: number; gates: number[] }): [number, number] { const w = this.land.w; return s.gates.length ? [s.gates.reduce((n, c) => n + (c % w) + 0.5, 0) / s.gates.length, s.gates.reduce((n, c) => n + Math.floor(c / w) + 0.5, 0) / s.gates.length] : [s.x, s.y]; }
  /** Eigene Nische: wo schon Gebäude stehen, sonst die nächste freie */
  private home(h: Hero, i: number) {
    const spots = this.land.spots;
    if (h.memo.spot !== undefined) return spots[h.memo.spot];
    const mine = centre(this.own(i)), from = mine ?? [h.x, h.y];
    const free = (n: number) => !this.heroes.some((o, j) => j !== i && (o.memo.spot === n || this.own(j).some((b) => Math.hypot(b.x - spots[n].x, b.y - spots[n].y) < spots[n].r + 2)));
    const order = spots.map((s, n) => ({ n, d: Math.hypot(s.x - from[0], s.y - from[1]) * (mine ? 1 : 0.7 + this.rnd() * 0.6) + (mine || free(n) ? 0 : 1000) })).sort((a, b) => a.d - b.d);
    h.memo.spot = order[0].n;
    return spots[order[0].n];
  }
  /** Gefangene befreien, wenn es an der Suhle gerade ruhig ist */
  private saviour(h: Hero, i: number, level: Level, danger: number): boolean {
    if (level < 2 || !this.heroes.some((o) => o.out) || (this.next < 9 && this.herd < this.herds) || this.nearest(...this.ring).d < 7 || danger < 6) { h.memo.save = 0; return false; }
    const others = this.heroes.some((o, j) => j !== i && o.memo.save === 1 && !o.out);
    if (!h.memo.save && (others || this.time < 30 || !this.own(i, "wall").length || Math.hypot(h.x - this.ring[0], h.y - this.ring[1]) > 30)) return false;
    h.memo.save = 1;
    if (Math.hypot(h.x - this.ring[0], h.y - this.ring[1]) > 0.8 && !h.way) { h.queue = []; h.job = -1; this.send(h, ...this.ring); if (h.runCd <= 0) { h.run = 2; h.runCd = 11; } }
    return true;
  }
  private plan(gates: number, level: Level): Step[] {
    const all: Step[] = [
      { b: "wall", n: gates }, { b: "mine", n: 1 }, { b: "sling", n: 1 }, { b: "saw", n: 1 }, { b: "sling", n: 2 }, { up: "mine", to: 1 }, { up: "wall", to: 1 }, { up: "sling", to: 1 }, { b: "sling", n: 3 }, { b: "shop", n: 1 }, { up: "sling", to: 1 }, { b: "mud", n: 1 }, { b: "hut", n: 1 }, { up: "wall", to: 2 }, { up: "mine", to: 2 },
      { b: "cata", n: 1 }, { tech: 0, to: 1 }, { tech: 1, to: 1 }, { up: "saw", to: 1 }, { up: "sling", to: 2 }, { up: "mine", to: 3 }, { up: "wall", to: 3 }, { up: "cata", to: 1 }, { b: "spear", n: 1 }, { tech: 0, to: 2 }, { tech: 2, to: 2 },
      { up: "mud", to: 1 }, { up: "hut", to: 1 }, { up: "spear", to: 1 }, { b: "cata", n: 2 }, { tech: 1, to: 2 }, { up: "cata", to: 2 }, { up: "sling", to: 3 }, { up: "wall", to: 4 }, { up: "spear", to: 2 }, { tech: 0, to: 3 }, { up: "mud", to: 2 }, { up: "cata", to: 3 }, { tech: 1, to: 3 }, { b: "spear", n: 2 }, { up: "spear", to: 3 }, { up: "sling", to: 4 }, { up: "hut", to: 2 }, { tech: 0, to: 4 },
    ];
    return level === 1 ? all.filter((s) => !("tech" in s) && !("b" in s && s.b === "hut")).slice(0, 22) : all;
  }
  private site(_h: Hero, i: number, id: string, spot: { x: number; y: number; r: number; gates: number[]; inner: number[] }): [number, number] | null {
    const w = this.land.w, k = this.kind(id), d = this.defs.builds[k], [gx, gy] = this.gate(spot), xy = (c: number): [number, number] => [c % w, Math.floor(c / w)];
    if (id === "wall") { const c = spot.gates.filter((q) => !this.at[q]).sort((a, b) => Math.hypot(a % w - gx, Math.floor(a / w) - gy) - Math.hypot(b % w - gx, Math.floor(b / w) - gy))[0]; return c === undefined ? null : xy(c); }
    if (d.vein) { const v = this.land.veins.filter(([x, y]) => !this.at[y * w + x]).sort((a, b) => Math.hypot(a[0] - spot.x, a[1] - spot.y) - Math.hypot(b[0] - spot.x, b[1] - spot.y))[0]; return v && Math.hypot(v[0] - spot.x, v[1] - spot.y) < spot.r + 2 ? v : null; }
    // Türme nah an den Eingang, Wirtschaft nach hinten
    const tower = !!d.shot, want = tower ? 1.6 : 99;
    const list = spot.inner.filter((c) => this.fits(k, ...xy(c)) && !spot.gates.includes(c)).map((c) => { const [x, y] = xy(c), q = Math.hypot(x + d.size / 2 - gx, y + d.size / 2 - gy); return { c, v: tower ? Math.abs(q - want) : -q }; }).sort((a, b) => a.v - b.v);
    return list.length > (i >= 0 ? 2 : 0) ? xy(list[0].c) : null;
  }
}
