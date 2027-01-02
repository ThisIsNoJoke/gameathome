// src/games/alte-mauern/engine.ts — Wellen aus vier Landschaften, Herdfeuer in Ruinen, Vorteile je Standort, Fundstücke. Bauen, Türme und Wege kommen aus src/kit/burg.
import { centre, follow, type Step } from "../../kit/burg/bot";
import { downhill, FAR, rng, SHUT, T } from "../../kit/burg/land";
import { type Build, HEARTS, type Hero, type Mob, World } from "../../kit/burg/world";
import type { Level, Seat, Settings } from "../../kit/rooms";
import { ARCHIV, ARENA, BERGWERK, BLOB, BOW, DEFS, DOMAIN, DOWN_SECONDS, FIRST, GHOST, FEW, HARD, HORDES, KING, KLOSTER, MOST_MOBS, PAUSE, SCHMIEDE, SLIME, TEMPEL, TURM, WASSER } from "./defs";
import { buildLand } from "./map";

export type Extra = { wave: number; waves: number; next: number; from: number[]; chest: number[]; down: number[]; final: boolean };

export class AlteMauern extends World {
  readonly hard; readonly waves: number;
  wave = 0;
  private next = FIRST;
  /** Landschaften der nächsten Welle */
  private from: number[] = [];
  private due: { k: number; at: number; door: number }[] = [];
  private king = -1;
  private readonly chest: number[];
  private fields = new Map<string, { f: Int32Array; until: number }>();
  private readonly fire = this.kind("fire");
  /** Herdfeuer je Ruine, für schnelle Abfragen */
  private held: (Build | null)[] = [];

  constructor(seats: readonly Seat[], settings: Settings, rnd: () => number = Math.random) {
    super(seats, DEFS, buildLand(settings.map, seats.length, Math.floor(rnd() * 1e9)), rng(Math.floor(rnd() * 1e9)));
    this.hard = HARD[settings.hard as keyof typeof HARD] ?? HARD.mittel;
    this.waves = Number(settings.waves) || 14;
    this.chest = this.land.spots.map(() => 1);
    this.held = this.land.spots.map(() => null);
    this.grit = 0.5;
    this.plot();
  }

  // ---------- Ruinen ----------
  private refreshHeld(): void { this.held = this.land.spots.map((s) => { const b = this.builds.get(this.at[this.cell(s.x, s.y)]); return b && b.k === this.fire && b.ready ? b : null; }); }
  /** Ruine, in deren Umkreis (mit brennendem Herdfeuer) diese Stelle liegt, sonst -1 */
  domain(x: number, y: number): number { let best = -1, low = DOMAIN; this.land.spots.forEach((s, i) => { if (!this.held[i]) return; const d = Math.hypot(s.x - x, s.y - y); if (d < low) { low = d; best = i; } }); return best; }
  private perk(b: Build): number { const [x, y] = this.mid(b), n = this.domain(x, y); return n < 0 ? -1 : this.land.spots[n].kind; }
  protected override boost(b: Build) {
    const p = this.perk(b), magic = this.def(b).shot?.[b.lv].way === "magie", hill = this.land.tiles[this.cell(b.x, b.y)] === T.Hill;
    return { dmg: (1 + 0.18 * (this.heroes[b.who]?.tech[0] ?? 0)) * (p === TEMPEL && magic ? 1.4 : 1), range: (p === TURM ? 1.25 : 1) * (hill ? 1.12 : 1), rate: 1 };
  }
  protected override tough(who: number): number { return 1 + 0.22 * (this.heroes[who]?.tech[1] ?? 0); }
  protected override yieldOf(b: Build): number { return (1 + 0.2 * (this.heroes[b.who]?.tech[2] ?? 0)) * (this.def(b).vein && this.perk(b) === BERGWERK ? 1.5 : 1); }
  protected override walk(h: Hero): number { return 1 + 0.06 * h.tech[3]; }
  protected override priceFactor(h: Hero, k: number, x: number, y: number): number {
    if (k === this.fire && !h.memo.lit && !this.builds.get(this.at[y * this.land.w + x])) return 0;
    const n = this.domain(x, y); return n >= 0 && this.land.spots[n].kind === SCHMIEDE ? 0.8 : 1;
  }
  protected override mayLearn(i: number): boolean { return this.own(i, "shop").some((b) => b.ready) || this.land.spots.some((s, n) => s.kind === ARCHIV && this.held[n]?.who === i); }
  override learn(h: Hero, i: number, n: number): boolean {
    const before = [...h.goods];
    if (!super.learn(h, i, n)) return false;
    if (this.land.spots.some((s, k) => s.kind === ARCHIV && this.held[k]?.who === i)) h.goods.forEach((v, g) => { h.goods[g] = v + Math.round((before[g] - v) / 2); });
    return true;
  }
  protected override mayBuild(_h: Hero, k: number, x: number, y: number): boolean { return k === this.fire || this.domain(x + 0.5, y + 0.5) >= 0; }
  override put(k: number, x: number, y: number, who: number, spent: number[] = [], ready = false): Build { if (k === this.fire && this.heroes[who]) this.heroes[who].memo.lit = 1; return super.put(k, x, y, who, spent, ready); }
  protected override done(b: Build): void { if (b.k === this.fire) { this.refreshHeld(); const s = this.land.spots.findIndex((q) => this.cell(q.x, q.y) === this.cell(...this.mid(b))); if (b.lv === 0) this.tell("lit", b.who, s); } }
  protected override razed(b: Build): void { if (b.k === this.fire) { this.refreshHeld(); this.tell("lost", b.who); for (const m of this.mobs.values()) m.goal = -1; } }
  override remove(b: Build): void { super.remove(b); if (b.k === this.fire) this.refreshHeld(); }
  /** Das letzte Herdfeuer kann man nicht verkaufen, alles andere schon */
  override input(i: number, m: Record<string, unknown>): void { if (m.c === "sell" && this.builds.get(Number(m.id))?.k === this.fire) return; super.input(i, m); }

  // ---------- Wellen ----------
  private stage(n: number): number { return 1 + (n - 1) * Math.sqrt(14 / this.waves); }
  /** Woher kommt die nächste Welle? Erst eine Landschaft, später mehrere */
  private plot(): void {
    const n = this.wave + 1, many = n >= this.waves ? 4 : Math.min(4, 1 + Math.floor(this.stage(n) / 3.2) + (this.seats.length > 4 ? 1 : 0));
    // Lieber dorthin, wo jemand wohnt: Sonst laufen die Gegner nur quer über die Karte
    const home = (z: number) => this.land.spots.some((_, i) => Math.floor(i / 2) === z && this.held[i]) ? 0.35 : 0;
    this.from = [0, 1, 2, 3].map((z) => ({ z, v: this.rnd() + home(z) - (this.from.includes(z) ? 0.3 : 0) })).sort((a, b) => b.v - a.v).slice(0, many).map((q) => q.z).sort();
  }
  protected rules(): void {
    const dt = this.dt;
    this.next -= dt;
    if (this.next <= 0 && this.wave < this.waves) {
      this.wave++;
      if (!this.held.some(Boolean)) this.settle();
      this.muster();
      this.next = this.wave < this.waves ? PAUSE : 170;
      this.tell("wave", this.wave, ...this.from);
      if (this.wave % 2 === 0) this.land.spots.forEach((_, i) => { if (!this.held[i] && !this.chest[i]) { this.chest[i] = 1; } });
      this.plot();
    }
    while (this.due.length && this.due[0].at <= this.time && this.mobs.size < MOST_MOBS) { const d = this.due.shift()!; this.release(d.k, d.door); }
    this.heroes.forEach((h, i) => this.hero(h, i));
    for (const b of this.builds.values()) if (b.ready && b.hp < b.max && this.perk(b) === KLOSTER) b.hp = Math.min(b.max, b.hp + b.max * 0.006 * dt);
    if (this.wave > 0 && !this.held.some(Boolean) && ![...this.builds.values()].some((b) => b.k === this.fire)) this.end(false);
    else if (this.wave >= this.waves && !this.due.length && ((this.king > 0 && !this.mobs.has(this.king)) || this.next <= 0)) this.end(true);
  }
  private end(win: boolean): void { this.over = true; this.win = win; this.tell("end", win ? 1 : 0); }
  /** Hat bis zur ersten Welle niemand ein Feuer, brennt es in der nächsten Ruine von selbst */
  private settle(): void {
    const h = this.heroes[0], s = this.land.spots.map((q, i) => ({ i, d: Math.hypot(q.x - h.x, q.y - h.y) })).sort((a, b) => a.d - b.d)[0].i, [x, y] = this.land.sockets[s];
    this.done(this.put(this.fire, x, y, 0, [], true));
  }
  private muster(): void {
    const n = this.stage(this.wave), last = this.wave === this.waves;
    let points = this.seats.length * this.hard.count * (2.2 + n * 1.15) * (last ? 0.8 : 1);
    if (last) this.due.push({ k: KING, at: this.time + 2, door: this.from[Math.floor(this.rnd() * this.from.length)] });
    for (let turn = 0; points > 0; turn++) {
      const door = this.from[turn % this.from.length], mix = HORDES[door].filter((m) => m[2] <= n);
      let pick = this.rnd() * mix.reduce((s, m) => s + m[3], 0), m = mix[0];
      for (const q of mix) if ((pick -= q[3]) <= 0) { m = q; break; }
      if (m[1] > points + 1.5) m = mix[0];
      this.due.push({ k: m[0], at: this.time + this.rnd() * (10 + n), door });
      points -= m[1];
    }
    this.due.sort((a, b) => a.at - b.at);
  }
  private release(k: number, door: number): void {
    const [x, y] = this.land.doors[door], n = this.stage(this.wave);
    const m = this.spawn(k, x + 0.5 + (this.rnd() - 0.5) * 3, y + 0.5 + (this.rnd() - 0.5) * 3, this.hard.hp * FEW[Math.min(4, this.seats.length)] * this.hard.grow ** (n - 1) * (k === KING ? 0.35 + this.seats.length * 0.22 : 1), 1.11 ** (n - 1), 1 + Math.min(0.15, n * 0.01));
    if (k === KING) this.king = m.id;
  }
  protected override slain(m: Mob, who: number): void {
    const [n] = [this.domain(m.x, m.y)], gold = this.defs.mobs[m.k].gold * (1 + this.wave * 0.05) * (n >= 0 && this.land.spots[n].kind === ARENA ? 1.6 : 1);
    this.heroes.forEach((_, i) => this.earn(i, 0, i === who ? gold : gold * 0.25));
    // Große Schlicklinge zerfallen in Tropfen
    if (m.k === SLIME) for (let i = 0; i < 2; i++) { const b = this.spawn(BLOB, m.x + (i ? 0.25 : -0.25), m.y, m.max / 78, m.power); b.goal = m.goal; }
  }

  // ---------- Helden ----------
  private hero(h: Hero, i: number): void {
    if (h.out) {
      h.out = Math.max(0, h.out - this.dt);
      if (!h.out) { const own = this.held.findIndex((b) => b?.who === i), n = own >= 0 ? own : this.held.findIndex(Boolean), at = n >= 0 ? this.land.spots[n] : { x: this.land.w / 2, y: this.land.h / 2 }; Object.assign(h, { hp: HEARTS, safe: 3, x: at.x + Math.cos(i) * 1.3, y: at.y + Math.sin(i) * 1.3 }); }
      return;
    }
    // Fundstücke: in jeder leeren Ruine liegt etwas
    this.land.spots.forEach((s, n) => { if (this.chest[n] && !this.held[n] && Math.hypot(s.x - h.x, s.y - h.y) < 1.7) { this.chest[n] = 0; const v = 45 + this.wave * 14; [v, Math.round(v * 0.6), Math.round(v * 0.6)].forEach((q, g) => this.earn(i, g, q)); this.tell("loot", i, s.x, s.y, v); } });
    h.memo.bow = (h.memo.bow ?? 0) - this.dt;
    if (h.memo.bow > 0 || h.act > 1) return;
    let aim: Mob | null = null, low = BOW.range;
    for (const m of this.mobs.values()) { const d = Math.hypot(m.x - h.x, m.y - h.y) - this.defs.mobs[m.k].size; if (d < low) { low = d; aim = m; } }
    if (!aim) return;
    h.memo.bow = BOW.every; h.a = Math.atan2(aim.y - h.y, aim.x - h.x);
    this.tell("bow", i, Math.round(aim.x * 50) / 50, Math.round(aim.y * 50) / 50);
    this.hurt(aim, BOW.dmg * (1 + 0.6 * h.tech[3]) * (this.defs.mobs[aim.k].soft?.pfeil ?? 1), i);
  }

  // ---------- Gegner ----------
  private toFire(n: number, big: boolean): Int32Array {
    const k = n + (big ? "b" : ""), had = this.fields.get(k);
    if (had && had.until > this.time) return had.f;
    const [x, y] = this.land.sockets[n], w = this.land.w, f = this.field([y * w + x, y * w + x + 1, (y + 1) * w + x, (y + 1) * w + x + 1], big, had?.f);
    this.fields.set(k, { f, until: this.time + 0.9 + this.rnd() * 0.5 });
    return f;
  }
  protected move(m: Mob): void {
    const d = this.defs.mobs[m.k], here = this.cell(m.x, m.y);
    if (m.goal < 0 || !this.held[m.goal]) {
      m.goal = -1;
      let low = Infinity;
      this.held.forEach((b, n) => { if (!b) return; const s = this.land.spots[n], v = (d.fly ? Math.hypot(s.x - m.x, s.y - m.y) * 10 : Math.min(3000, this.toFire(n, !!d.big)[here])) * (0.75 + this.rnd() * 0.7); if (v < low) { low = v; m.goal = n; } });
      if (m.goal < 0) return;
    }
    // Wer im Weg steht, bekommt etwas ab
    if (m.cd <= 0) for (let i = 0; i < this.heroes.length; i++) { const h = this.heroes[i]; if (h.out || h.safe || Math.hypot(h.x - m.x, h.y - m.y) > d.size + 0.5) continue; m.cd = d.every; m.act = 0.4; m.a = Math.atan2(h.y - m.y, h.x - m.x); this.bite(h, i, d.bite); return; }
    const b = this.held[m.goal]!, [x, y] = this.mid(b);
    if (Math.max(Math.abs(x - m.x), Math.abs(y - m.y)) < 1.4 + d.size * 0.7) return this.ram(m, b);
    if (d.fly) { this.stepTo(m, x, y); if (m.k === GHOST) m.seen = 0; return; }
    if (!this.march(m, this.toFire(m.goal, !!d.big))) { if (this.toFire(m.goal, false)[here] < FAR) this.stepTo(m, (here % this.land.w) + 0.5, Math.floor(here / this.land.w) + 0.5); else { const c = this.freeCell(m.x, m.y); m.x = (c % this.land.w) + 0.5; m.y = Math.floor(c / this.land.w) + 0.5; } }
  }
  private bite(h: Hero, i: number, n: number): void {
    h.hp -= n; h.safe = 1.2; this.tell("bite", i);
    if (h.hp > 0.01) return;
    Object.assign(h, { out: DOWN_SECONDS, hp: 0, way: null, job: -1, falls: h.falls + 1 });
    this.tell("down", i);
  }

  protected extra(): Extra { return { wave: this.wave, waves: this.waves, next: Math.max(0, Math.ceil(this.next)), from: this.wave < this.waves ? this.from : [], chest: [...this.chest], down: this.heroes.map((h) => Math.ceil(h.out)), final: this.wave >= this.waves }; }

  // ---------- Computer ----------
  protected play(h: Hero, i: number, level: Level): void {
    h.ix = h.iy = 0;
    if (h.out) return;
    const n = this.home(h, i), s = this.land.spots[n], [sx, sy] = this.land.sockets[n], far = Math.hypot(h.x - s.x, h.y - s.y), danger = this.threat(h.x, h.y);
    if (!this.held[n]) {
      if (h.queue.length) return;
      if (this.allowed(h, i, this.fire, sx, sy) && this.fits(this.fire, sx, sy)) h.queue.push([this.fire, sx, sy]);
      else if (far > 3 && !h.way) this.send(h, s.x, s.y);
      return;
    }
    if (danger < 1.4 && far > 2.5) { if (h.runCd <= 0) { h.run = 2; h.runCd = 11; } if (!h.way) this.send(h, s.x, s.y); return; }
    if (far > DOMAIN && !h.queue.length && h.memo.hunt !== 1) { if (!h.way) this.send(h, s.x, s.y); return; }
    follow(this, h, i, this.plan(s.gates.length, level), (id) => this.site(i, id, n));
    if (h.queue.length || h.way) return;
    h.memo.hunt = 0;
    const hurt = this.own(i).filter((b) => b.ready && b.hp < b.max * 0.95).sort((a, b) => a.hp / a.max - b.hp / b.max)[0];
    if (hurt && level > 1 && danger > 2) { if (Math.hypot(hurt.x + 0.5 - h.x, hurt.y + 0.5 - h.y) > 2.2) this.send(h, hurt.x + (s.x > hurt.x ? 1.4 : -0.6), hurt.y + (s.y > hurt.y ? 1.4 : -0.6)); return; }
    // Ruhige Zeit: Fundstücke holen, sonst sammeln, was fehlt
    if (level > 1 && this.next > 22 && !this.mobs.size) {
      const c = this.chest.map((v, k) => ({ k, d: v && !this.held[k] ? Math.hypot(this.land.spots[k].x - h.x, this.land.spots[k].y - h.y) : Infinity })).sort((a, b) => a.d - b.d)[0];
      if (c.d < 24) { h.memo.hunt = 1; this.send(h, this.land.spots[c.k].x, this.land.spots[c.k].y); return; }
    }
    if (h.job >= 0 && h.act) return;
    h.job = -1;
    const w = this.land.w, can = this.reach(this.cell(h.x, h.y)), want = h.goods[1] < h.goods[2] ? T.Tree : T.Rubble;
    let best = -1, low = 500;
    for (let y = -10; y <= 10; y++) for (let x = -10; x <= 10; x++) { const c = this.cell(s.x + x, s.y + y), t = this.land.tiles[c]; if (t !== T.Tree && t !== T.Rubble) continue; const q = Math.min(can[c - 1], can[c + 1], can[c - w], can[c + w]) + (t === want ? 0 : 60); if (q < low) { low = q; best = c; } }
    if (best >= 0) { h.job = best; this.send(h, best % w, Math.floor(best / w)); }
    else if (far > 4) this.send(h, s.x, s.y);
  }
  private threat(x: number, y: number): number { let d = Infinity; for (const m of this.mobs.values()) d = Math.min(d, Math.hypot(m.x - x, m.y - y) - this.defs.mobs[m.k].size); return d; }
  private home(h: Hero, i: number): number {
    const mine = this.held.findIndex((b) => b?.who === i);
    if (mine >= 0) return (h.memo.spot = mine);
    // Ruine verloren: zu einem Mitspieler ziehen, der noch steht
    if (h.memo.lit && !this.held[h.memo.spot]) { const other = this.held.findIndex(Boolean); if (other >= 0) return (h.memo.spot = other); }
    if (h.memo.spot !== undefined) return h.memo.spot;
    const from = centre(this.own(i)) ?? [h.x, h.y], open = (n: number) => !this.held[n] && !this.heroes.some((o, j) => j !== i && o.memo.spot === n);
    h.memo.spot = this.land.spots.map((s, n) => ({ n, v: Math.hypot(s.x - from[0], s.y - from[1]) * (0.6 + this.rnd() * 0.8) + s.gates.length * 2 + (open(n) ? 0 : 500) })).sort((a, b) => a.v - b.v)[0].n;
    return h.memo.spot;
  }
  private plan(gates: number, level: Level): Step[] {
    const all: Step[] = [
      { b: "bow", n: 1 }, { b: "mine", n: 1 }, { b: "bow", n: 2 }, { b: "wall", n: gates }, { b: "quarry", n: 1 }, { b: "saw", n: 1 }, { up: "mine", to: 1 }, { up: "bow", to: 1 }, { b: "mortar", n: 1 }, { b: "frost", n: 1 }, { up: "wall", to: 1 }, { b: "bow", n: 3 }, { b: "shop", n: 1 }, { up: "mine", to: 2 }, { b: "rune", n: 1 }, { up: "bow", to: 2 },
      { up: "wall", to: 2 }, { tech: 0, to: 1 }, { b: "hut", n: 1 }, { up: "fire", to: 1 }, { up: "mortar", to: 1 }, { up: "rune", to: 1 }, { b: "kettle", n: 1 }, { up: "mine", to: 3 }, { tech: 1, to: 1 }, { up: "frost", to: 1 }, { b: "bolt", n: 1 }, { up: "wall", to: 3 }, { b: "mortar", n: 2 }, { b: "rune", n: 2 }, { tech: 0, to: 2 }, { up: "mortar", to: 2 }, { up: "rune", to: 2 }, { tech: 2, to: 2 }, { up: "bow", to: 3 }, { up: "bolt", to: 1 }, { up: "fire", to: 2 }, { up: "kettle", to: 1 }, { up: "quarry", to: 1 },
      { tech: 1, to: 2 }, { up: "wall", to: 4 }, { up: "bolt", to: 2 }, { tech: 0, to: 3 }, { up: "mortar", to: 3 }, { up: "rune", to: 3 }, { up: "frost", to: 2 }, { up: "bow", to: 4 }, { b: "bolt", n: 2 }, { up: "bolt", to: 3 }, { tech: 0, to: 4 }, { up: "kettle", to: 2 },
    ];
    return level === 1 ? all.filter((q) => !("tech" in q)).slice(0, 26) : all;
  }
  private site(i: number, id: string, n: number): [number, number] | null {
    const s = this.land.spots[n], w = this.land.w, k = this.kind(id), d = this.defs.builds[k], xy = (c: number): [number, number] => [c % w, Math.floor(c / w)];
    if (id === "wall") { const c = s.gates.filter((q) => !this.at[q] && this.fits(k, ...xy(q))).sort((a, b) => a - b)[0]; return c === undefined ? null : xy(c); }
    if (d.vein) { const v = this.land.veins.find(([x, y]) => !this.at[y * w + x] && this.domain(x + 1, y + 1) === n); return v ?? null; }
    // Türme dorthin, wo die Gegner vorbeikommen: Wege von den Toren der Landschaften her verfolgen
    const hot = new Set<number>(), f = this.toFire(n, false);
    if (d.shot) for (const [x, y] of this.land.doors) for (let c = this.cell(x, y), q = 0; c >= 0 && q < 200; q++) { c = downhill(f, w, this.land.h, c, this.cost); if (c < 0) break; const e = Math.hypot((c % w) - s.x, Math.floor(c / w) - s.y); if (e < 7 && e > 2) hot.add(c); }
    const list: { c: number; v: number }[] = [], R = Math.ceil(DOMAIN);
    for (let y = -R; y <= R; y++) for (let x = -R; x <= R; x++) {
      const c = this.cell(s.x + x, s.y + y), [cx, cy] = xy(c), e = Math.hypot(x, y);
      if (e > DOMAIN - 1 || !this.fits(k, cx, cy) || s.gates.includes(c) || (d.size > 1 && [1, w, w + 1].some((o) => s.gates.includes(c + o)))) continue;
      const home = s.inner.includes(c) ? 0 : 5;
      let v: number;
      if (d.shot) { let near = 9; for (const q of hot) near = Math.min(near, Math.hypot((q % w) - cx, Math.floor(q / w) - cy)); v = Math.abs(near - 1.8) + e * 0.35 + home; }
      else if (d.take) { let m = 0; for (let oy = -6; oy <= 6; oy++) for (let ox = -6; ox <= 6; ox++) if (this.land.tiles[this.cell(cx + ox, cy + oy)] === d.take.tile) m++; if (!m) continue; v = -Math.min(m, 25) * 0.6 + home * 1.2 + e * 0.1; }
      else v = -e * 0.3 + home;
      list.push({ c, v: v + this.rnd() * 0.3 });
    }
    list.sort((a, b) => a.v - b.v);
    return list.length > 2 && i >= 0 ? xy(list[0].c) : null;
  }
}
