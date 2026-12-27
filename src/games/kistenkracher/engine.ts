// src/games/kistenkracher/engine.ts — Spielregeln, ohne Browser und Netzwerk lauffähig
import { driver, type Match, type Seat, type Settings } from "../../kit/rooms";
import { buildArena, DIRS, type Arena } from "./arena";
import { think, type Mind } from "./bots";

export const TICK_RATE = 30;
const DT = 1 / TICK_RATE;
export const FLAME = 0.45;
export const ROUND_SECONDS = 110;
/** So lange dauert es höchstens, bis die Mauern ganz zusammengerückt sind, egal wie groß das Feld ist */
const CLOSE_SECONDS = 36;
const PUSH_SECONDS = 0.14;

/** Bomben: 0 ist die normale, der Rest kommt aus Kisten und reicht für drei Würfe */
export type BombKind = 0 | 1 | 2 | 3 | 4 | 5;
export const BOMBS: { name: string; info: string; fuse: number }[] = [
  { name: "Knaller", info: "explodiert über Kreuz", fuse: 2.4 },
  { name: "Sternbombe", info: "trifft auch schräg", fuse: 2.4 },
  { name: "Frostbombe", info: "friert Gegner ein", fuse: 1.5 },
  { name: "Rollbombe", info: "rollt los, bis etwas im Weg ist", fuse: 3 },
  { name: "Bohrbombe", info: "sprengt sich durch alle Kisten", fuse: 2.4 },
  { name: "Fernzünder", info: "noch mal drücken zum Zünden", fuse: 25 },
];
/** Fundstücke: 1 bis 5 sind Bomben, danach Verbesserungen */
export const ITEMS = ["", "Sternbombe", "Frostbombe", "Rollbombe", "Bohrbombe", "Fernzünder", "Mehr Bomben", "Mehr Reichweite", "Schneller", "Stiefel: Bomben wegtreten", "Schild"];
const ITEM_WEIGHTS = [0, 3, 3, 3, 3, 2, 8, 8, 5, 3, 3];

export type Player = {
  x: number; y: number; dir: number; moving: boolean; alive: boolean; wins: number; kills: number;
  bombs: number; range: number; speed: number; boots: boolean; shield: boolean; special: BombKind; ammo: number;
  frozen: number; safe: number; push: number; dx: number; dy: number; wantBomb: boolean; wantSpecial: boolean; mind: Mind;
};
export type Bomb = { id: number; x: number; y: number; kind: BombKind; owner: number; range: number; fuse: number; roll: number };
type Phase = "ready" | "play" | "end";

export class Kistenkracher implements Match {
  over = false;
  phase: Phase = "ready";
  timer = 3;
  time = 0;
  round = 0;
  winner = -1;
  arena!: Arena;
  players: Player[] = [];
  bombs: Bomb[] = [];
  items = new Map<number, number>();
  /** Feld -> Restzeit, Art (0 Feuer, 1 Frost), Verursacher */
  flames = new Map<number, { left: number; ice: boolean; owner: number }>();
  /** Enden der Runde: Wände rücken von außen nach innen */
  private spiral: number[] = [];
  private closing = 0;
  private nextId = 1;
  private changed = true;
  private events: (string | number)[][] = [];

  constructor(readonly seats: readonly Seat[], private readonly settings: Settings, readonly random: () => number = Math.random) {
    this.players = seats.map(() => ({ wins: 0, kills: 0 }) as Player);
    this.newRound();
  }

  private newRound(): void {
    this.arena = buildArena(this.settings.map, this.seats.length, Math.floor(this.random() * 1e9));
    const order = this.arena.spawns.map((s) => ({ s, r: this.random() })).sort((a, b) => a.r - b.r).map((q) => q.s);
    this.players.forEach((p, i) => Object.assign(p, {
      ...order[i], dir: 1, moving: false, alive: true, bombs: 1, range: 2, speed: 3.6, boots: false, shield: false, special: 0, ammo: 0,
      frozen: 0, safe: 0, push: 0, dx: 0, dy: 0, wantBomb: false, wantSpecial: false, mind: { at: 0, path: [], bomb: false, special: false },
    }));
    this.bombs = []; this.items.clear(); this.flames.clear();
    this.spiral = []; this.closing = 0;
    const { w, h } = this.arena;
    for (let r = 1; r < Math.min(w, h) / 2 - 1.5; r++) {
      for (let x = r; x < w - r; x++) this.spiral.push(r * w + x);
      for (let y = r + 1; y < h - r; y++) this.spiral.push(y * w + w - 1 - r);
      for (let x = w - 2 - r; x >= r; x--) this.spiral.push((h - 1 - r) * w + x);
      for (let y = h - 2 - r; y > r; y--) this.spiral.push(y * w + r);
    }
    this.phase = "ready"; this.timer = 3; this.time = 0; this.winner = -1; this.round++; this.changed = true;
  }

  // ---------- Feld ----------
  at(x: number, y: number): number { return y * this.arena.w + x; }
  cellOf(p: { x: number; y: number }): number { return this.at(Math.round(p.x), Math.round(p.y)); }
  bombAt(c: number): Bomb | undefined { return this.bombs.find((b) => this.cellOf(b) === c); }
  free(c: number): boolean { return this.arena.grid[c] === " " && !this.bombAt(c); }

  // ---------- Eingaben ----------
  input(i: number, m: Record<string, unknown>): void {
    const p = this.players[i], x = Number(m.x), y = Number(m.y);
    if (Number.isFinite(x) && Number.isFinite(y)) { p.dx = Math.max(-1, Math.min(1, x)); p.dy = Math.max(-1, Math.min(1, y)); }
    if (m.a === 1) p.wantBomb = true;
    if (m.b === 1) p.wantSpecial = true;
  }

  // ---------- Bewegung: immer auf den Gängen, um Ecken wird geschoben ----------
  private walk(p: Player, d: number, dist: number): boolean {
    const [dx, dy] = DIRS[d], cx = Math.round(p.x), cy = Math.round(p.y), c = this.at(cx, cy);
    const ahead = (cx - p.x) * dx + (cy - p.y) * dy, off = dx ? p.y - cy : p.x - cx;
    const go = (along: number) => { p.x += dx * along; p.y += dy * along; };
    const slide = (v: number) => { if (dx) p.y += v; else p.x += v; };
    const open = this.free(c + dx + dy * this.arena.w);
    if (ahead > 1e-6 && Math.abs(off) < 1e-6) { go(open ? dist : Math.min(dist, ahead)); return true; }
    if (open) {
      const s = Math.min(dist, Math.abs(off));
      slide(-Math.sign(off) * s);
      go(dist - s);
      return true;
    }
    if (ahead > 1e-6) { // erst bis zur Feldmitte aufrücken
      const s = Math.min(dist, Math.abs(off));
      slide(-Math.sign(off) * s);
      go(Math.min(dist - s, ahead));
      return true;
    }
    if (Math.abs(off) > 0.12) {
      const side = c + Math.sign(off) * (dx ? this.arena.w : 1);
      if (this.free(side) && this.free(side + dx + dy * this.arena.w)) { slide(Math.sign(off) * dist); return true; }
      slide(-Math.sign(off) * Math.min(dist, Math.abs(off)));
    }
    return false;
  }

  /** Vor einer Rollkiste oder Bombe weiterdrücken schiebt sie an */
  private shove(p: Player, d: number): void {
    const [dx, dy] = DIRS[d], step = dx + dy * this.arena.w, c = this.cellOf(p) + step, k = this.arena.grid[c];
    const bomb = this.bombAt(c);
    if (bomb && p.boots) { bomb.roll = d; this.events.push(["kick"]); return; }
    if ((k !== "o" && k !== "c") || Math.abs(dx ? p.y - Math.round(p.y) : p.x - Math.round(p.x)) > 0.25) { p.push = 0; return; }
    p.push += DT;
    if (p.push < PUSH_SECONDS) return;
    p.push = 0;
    const to = c + step;
    if (!this.free(to) || this.flames.has(to) || this.players.some((q) => q.alive && this.cellOf(q) === to)) return;
    this.arena.grid[to] = k;
    this.arena.grid[c] = " ";
    this.items.delete(to);
    this.changed = true;
    this.events.push(["push", c, to]);
  }

  // ---------- Bomben ----------
  drop(i: number, special: boolean): boolean {
    const p = this.players[i], c = this.cellOf(p);
    if (special) {
      const remote = this.bombs.filter((b) => b.owner === i && b.kind === 5);
      if (remote.length) { for (const b of remote) b.fuse = 0; return true; }
      if (!p.ammo) return false;
    } else if (this.bombs.filter((b) => b.owner === i && b.kind === 0).length >= p.bombs) return false;
    if (this.arena.grid[c] !== " " || this.bombAt(c)) return false;
    const kind = special ? p.special : 0;
    if (special && --p.ammo === 0 && kind !== 5) p.special = 0;
    this.bombs.push({ id: this.nextId++, x: c % this.arena.w, y: Math.floor(c / this.arena.w), kind, owner: i, range: p.range, fuse: BOMBS[kind].fuse, roll: kind === 3 ? p.dir : -1 });
    this.events.push(["drop", kind]);
    return true;
  }

  /** Felder, die eine Bombe trifft; Kisten halten die Druckwelle auf (außer bei der Bohrbombe) */
  blast(b: { kind: BombKind; range: number }, c: number): number[] {
    const w = this.arena.w, out = [c];
    const rays: number[] = DIRS.map(([dx, dy]) => dx + dy * w);
    if (b.kind === 1) rays.push(1 + w, w - 1, -w - 1, 1 - w);
    const range = b.kind === 4 ? 9 : b.kind === 2 ? b.range + 1 : b.range;
    for (const step of rays) for (let k = 1, q = c + step; k <= range; k++, q += step) {
      const cell = this.arena.grid[q];
      if (cell === undefined || cell === "#") break;
      out.push(q);
      if (cell !== " " && b.kind !== 4) break;
    }
    return out;
  }

  private explode(b: Bomb): void {
    this.bombs.splice(this.bombs.indexOf(b), 1);
    if (b.kind === 5 && !this.players[b.owner].ammo && !this.bombs.some((q) => q.owner === b.owner && q.kind === 5)) this.players[b.owner].special = 0;
    const ice = b.kind === 2, cells = this.blast(b, this.cellOf(b));
    for (const c of cells) {
      const k = this.arena.grid[c];
      this.items.delete(c);
      const next = this.bombAt(c);
      if (next && !ice) next.fuse = Math.min(next.fuse, 0.07); // Kettenreaktion
      if (k !== " ") {
        if (ice) continue; // Frost zerlegt keine Kisten
        this.changed = true;
        this.arena.grid[c] = k === "o" && b.kind !== 4 ? "c" : " ";
        if (k === "o" && b.kind !== 4) continue;
        this.events.push(["crate", c]);
        if (k === "x" && this.random() < 0.45) this.items.set(c, this.pickItem());
      }
      const old = this.flames.get(c);
      if (!ice || !old || old.ice) this.flames.set(c, { left: FLAME, ice, owner: b.owner });
    }
    this.events.push(["boom", b.kind, this.cellOf(b)]);
  }
  private pickItem(): number {
    let r = this.random() * ITEM_WEIGHTS.reduce((a, b) => a + b);
    return Math.max(1, ITEM_WEIGHTS.findIndex((w) => (r -= w) < 0));
  }

  private take(p: Player, i: number, item: number): void {
    if (item <= 5) { p.ammo = p.special === item ? Math.min(6, p.ammo + 3) : 3; p.special = item as BombKind; }
    else if (item === 6) p.bombs = Math.min(6, p.bombs + 1);
    else if (item === 7) p.range = Math.min(7, p.range + 1);
    else if (item === 8) p.speed = Math.min(5.6, p.speed + 0.5);
    else if (item === 9) p.boots = true;
    else p.shield = true;
    this.events.push(["item", i, item]);
  }

  private kill(i: number, by: number): void {
    const p = this.players[i];
    p.alive = false;
    if (by === i) { // eigene Bombe, aber jemand hat den Fluchtweg versperrt: Treffer für den Fallensteller
      const c = this.cellOf(p), trap = DIRS.map(([dx, dy]) => this.bombAt(c + dx + dy * this.arena.w)).find((b) => b && b.owner !== i);
      if (trap) by = trap.owner;
    }
    if (by >= 0 && by !== i) this.players[by].kills++;
    this.events.push(["die", i, by]);
  }

  // ---------- Takt ----------
  step(): void {
    this.time += DT;
    if (this.phase === "ready") {
      if ((this.timer -= DT) <= 0) { this.phase = "play"; this.time = 0; }
      return;
    }
    if (this.phase === "end" && (this.timer -= DT) <= 0 && !this.over) { this.newRound(); return; }

    this.players.forEach((p, i) => {
      if (!p.alive) return;
      const level = driver(this.seats[i]);
      if (level) think(this, i, level);
      p.safe = Math.max(0, p.safe - DT);
      p.moving = false;
      if (p.frozen > 0) { p.frozen -= DT; if (p.frozen <= 0) p.safe = Math.max(p.safe, 0.8); p.wantBomb = p.wantSpecial = false; return; }
      if (Math.hypot(p.dx, p.dy) > 0.3) {
        // Hauptrichtung zuerst, klemmt sie, die andere
        const h = p.dx > 0 ? 0 : 2, v = p.dy > 0 ? 1 : 3, wide = Math.abs(p.dx) > Math.abs(p.dy), main = wide ? h : v, minor = wide ? v : h;
        p.dir = main;
        const dist = p.speed * DT;
        if (this.walk(p, main, dist)) { p.moving = true; p.push = 0; }
        else if (Math.min(Math.abs(p.dx), Math.abs(p.dy)) > 0.35 && this.walk(p, minor, dist)) { p.dir = minor; p.moving = true; p.push = 0; }
        else this.shove(p, main);
      } else p.push = 0;
      if (p.wantBomb) this.drop(i, false);
      if (p.wantSpecial) this.drop(i, true);
      p.wantBomb = p.wantSpecial = false;
      const c = this.cellOf(p), item = this.items.get(c);
      if (item) { this.items.delete(c); this.take(p, i, item); }
    });

    for (const b of this.bombs) if (b.roll >= 0) this.rollBomb(b);
    for (const f of this.flames.values()) f.left -= DT;
    for (const [c, f] of this.flames) if (f.left <= 0) this.flames.delete(c);
    for (const b of this.bombs) b.fuse -= DT;
    for (let b; (b = this.bombs.find((q) => q.fuse <= 0));) this.explode(b);
    if (this.phase === "play" && this.time > ROUND_SECONDS) this.close();

    this.players.forEach((p, i) => {
      const f = p.alive && this.phase === "play" ? this.flames.get(this.cellOf(p)) : undefined;
      if (!f || p.safe > 0) return;
      if (f.ice) { if (p.frozen <= 0) { p.frozen = 2.2; this.events.push(["freeze", i]); } }
      else if (p.shield) { p.shield = false; p.safe = 1.3; this.events.push(["shield", i]); }
      else this.kill(i, f.owner);
    });

    const alive = this.players.flatMap((p, i) => (p.alive ? [i] : []));
    if (this.phase === "play" && alive.length <= 1) {
      this.phase = "end"; this.timer = 3.2; this.winner = alive[0] ?? -1;
      if (alive.length && ++this.players[alive[0]].wins >= Number(this.settings.wins)) this.over = true;
      this.events.push(["win", this.winner]);
    }
  }

  private rollBomb(b: Bomb): void {
    const [dx, dy] = DIRS[b.roll], cx = Math.round(b.x), cy = Math.round(b.y), step = 7.5 * DT;
    const next = this.at(cx + dx, cy + dy), ahead = (cx - b.x) * dx + (cy - b.y) * dy;
    const open = this.free(next) && !this.players.some((p) => p.alive && this.cellOf(p) === next);
    b.x += dx * (open ? step : Math.min(step, Math.max(0, ahead)));
    b.y += dy * (open ? step : Math.min(step, Math.max(0, ahead)));
    if (!open && ahead <= 1e-6) { b.x = cx; b.y = cy; b.roll = -1; if (b.kind === 3) b.fuse = Math.min(b.fuse, 0.45); }
  }

  private close(): void {
    const n = Math.min(this.spiral.length, Math.floor((this.time - ROUND_SECONDS) / Math.min(0.22, CLOSE_SECONDS / this.spiral.length)));
    for (; this.closing < n; this.closing++) {
      const c = this.spiral[this.closing];
      this.arena.grid[c] = "#"; this.changed = true; this.items.delete(c);
      const b = this.bombAt(c);
      if (b) this.bombs.splice(this.bombs.indexOf(b), 1);
      this.events.push(["wall", c]);
      this.players.forEach((p, i) => { if (p.alive && this.cellOf(p) === c) this.kill(i, -1); });
    }
  }

  // ---------- Nachrichten ----------
  private board(): object { const { w, h, grid } = this.arena; return { w, h, g: grid.join("") }; }
  intro(): object { return this.board(); }
  snapshot(): object {
    const r = (v: number) => Math.round(v * 100) / 100, ev = this.events, board = this.changed ? this.board() : {};
    this.events = []; this.changed = false;
    return {
      ...board, ph: this.phase, tm: r(this.phase === "play" ? ROUND_SECONDS - this.time : this.timer), rd: this.round, win: this.winner, over: this.over,
      p: this.players.map((p) => [r(p.x), r(p.y), p.dir, p.moving ? 1 : 0, p.alive ? 1 : 0, p.frozen > 0 ? 1 : 0, p.safe > 0 ? 1 : 0, p.shield ? 1 : 0, p.special, p.ammo, p.wins, p.kills, p.bombs, p.range, p.boots ? 1 : 0]),
      b: this.bombs.map((b) => [b.id, r(b.x), r(b.y), b.kind, r(b.fuse), b.owner]),
      f: [...this.flames].map(([c, f]) => [c, f.ice ? 1 : 0, r(f.left / FLAME)]),
      i: [...this.items].flat(),
      x: this.phase === "play" && this.time > ROUND_SECONDS - 2 ? this.spiral.slice(this.closing, this.closing + 5) : [],
      ev,
    };
  }
}
