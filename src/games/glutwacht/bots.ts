// src/games/glutwacht/bots.ts — einfache Mitspieler zum Prüfen der Balance (Tests). Im Spiel selbst gibt es keine Computer.
import { BEACON, BEASTS, LEASH, PLAYER } from "./defs";
import type { Player, Wilds } from "./engine";

/** Entscheidet wie ein durchschnittlicher Mensch und bedient dieselben Knöpfe */
export class Troop {
  private route: number[] = [];
  private stuck = new Map<number, { x: number; y: number; n: number }>();
  constructor(private readonly w: Wilds, private readonly size: number) {}

  /** Wegfindung nur für die Prüfung: Breitensuche, Bäume gelten als teuer begehbar */
  private path(from: Player, tx: number, ty: number): number[] {
    const s = this.size, prev = new Int32Array(s * s).fill(-1), start = Math.floor(from.y) * s + Math.floor(from.x), end = Math.floor(ty) * s + Math.floor(tx);
    let q = [start];
    prev[start] = start;
    while (q.length) {
      const next: number[] = [];
      for (const i of q) for (const j of [i + 1, i - 1, i + s, i - s]) {
        const x = j % s, y = (j / s) | 0;
        if (x < 1 || y < 1 || x >= s - 1 || y >= s - 1 || prev[j] >= 0 || (this.w.solid[j] && this.w.solid[j] !== 3 && j !== end)) continue;
        prev[j] = i; next.push(j);
        if (j === end) { const out: number[] = []; for (let k = j; k !== start; k = prev[k]) out.push(k); return out.reverse(); }
      }
      q = next;
    }
    return [];
  }

  step(): void {
    const w = this.w, up = w.players.filter((p) => p.on && !p.down);
    if (!up.length) return;
    const lead = up[0], next = w.beacons.find((s) => s.known && !s.done);
    if (w.tick % 20 === 1 || !this.route.length) {
      const fire = [...w.structures.filter((q) => q.kind === "fire" && q.fuel > 0), ...w.sites.filter((q) => q.done && (q.kind === "hut" || q.kind === "beacon"))].sort((a, b) => Math.hypot(a.x - lead.x, a.y - lead.y) - Math.hypot(b.x - lead.x, b.y - lead.y))[0];
      const rest = up.some((p) => p.warm < 35 || p.hp < 45) || (w.night && up.some((p) => p.warm < 90));
      if (rest && !(fire && Math.hypot(fire.x - lead.x, fire.y - lead.y) < 14)) w.build(lead.pid, "fire");
      const ready = w.stock.wood >= BEACON.cost(w.lit).wood! + 6 && w.stock.stone >= BEACON.cost(w.lit).stone! && w.stock.food >= 2, away = fire && rest;
      const goal = away ? fire : w.night && fire && Math.hypot(fire.x - lead.x, fire.y - lead.y) < 14 ? fire : ready && next ? next : this.supply(lead);
      this.route = goal ? this.path(lead, goal.x, goal.y) : [];
      for (const u of ["blade", "coat", "bow", "blade", "coat"]) if (w.stock.wood > 14 || u !== "bow") w.upgrade(lead.pid, u);
    }
    for (const p of up) this.drive(p, lead);
  }
  /** Nächster Vorrat: Holz oder Nahrung, was knapper ist */
  private supply(p: Player): { x: number; y: number } | null {
    const want = this.w.stock.food < 4 ? 1 : this.w.stock.wood < BEACON.cost(this.w.lit).wood! + 6 ? 0 : 2;
    let best: { x: number; y: number } | null = null, d = 1e9;
    for (const [id, n] of this.w.nodes) if (n.t === want || (want === 1 && n.t === 0 && this.w.stock.wood < 8)) { const x = (id % this.size) + 0.5, y = Math.floor(id / this.size) + 0.5, q = Math.hypot(x - p.x, y - p.y); if (q < d && this.w.explored[id]) { d = q; best = { x, y }; } }
    if (want === 1) for (const b of this.w.beasts) if (BEASTS[b.kind].shy && Math.hypot(b.x - p.x, b.y - p.y) < Math.min(d, 12)) { best = b; d = Math.hypot(b.x - p.x, b.y - p.y); }
    if (best) return best;
    // Nichts Bekanntes mehr da: an den Rand des Entdeckten gehen
    for (let i = 0; i < this.w.explored.length; i += 3) if (this.w.explored[i] && !this.w.solid[i] && [i + 1, i - 1, i + this.size, i - this.size].some((j) => this.w.explored[j] === 0)) { const x = (i % this.size) + 0.5, y = Math.floor(i / this.size) + 0.5, q = Math.hypot(x - p.x, y - p.y); if (q > 6 && q < d && x > 3 && y > 3 && x < this.size - 3 && y < this.size - 3) { d = q; best = { x, y }; } }
    return best;
  }
  private drive(p: Player, lead: Player): void {
    const w = this.w;
    let tx = p.x, ty = p.y, a = false, b = w.up.bow > 0;
    const foe = w.beasts.filter((q) => !BEASTS[q.kind].shy).map((q) => ({ q, d: Math.hypot(q.x - p.x, q.y - p.y) })).sort((x, y) => x.d - y.d)[0];
    const down = w.players.find((q) => q.on && q.down > 0 && Math.hypot(q.x - p.x, q.y - p.y) < 12), t = w.target(p), blast = w.blasts.find((q) => Math.hypot(q.x - p.x, q.y - p.y) < q.r + 0.5);
    if (blast) { tx = p.x * 2 - blast.x + 0.01; ty = p.y * 2 - blast.y; }
    else if (foe && foe.q.stomp < 0 && foe.d < 4.4) { tx = p.x * 2 - foe.q.x; ty = p.y * 2 - foe.q.y; }
    else if (foe && foe.d < 6 && foe.q.air < 0.35) { tx = foe.q.x; ty = foe.q.y; a = foe.d < PLAYER.reach + 1; if (foe.d < PLAYER.reach) { tx = p.x; ty = p.y; } }
    else if (down) { tx = down.x; ty = down.y; a = true; if (t?.k === "ally") { tx = p.x; ty = p.y; } }
    else if (t && (t.k !== "node" || w.stock.wood < 60) && !(t.k === "site" && w.verb(p).startsWith("Braucht"))) a = true;
    else if (p === lead) {
      while (this.route.length && Math.hypot((this.route[0] % this.size) + 0.5 - p.x, Math.floor(this.route[0] / this.size) + 0.5 - p.y) < 0.35) this.route.shift();
      if (this.route.length) { tx = (this.route[0] % this.size) + 0.5; ty = Math.floor(this.route[0] / this.size) + 0.5; }
      a = !!t;
    } else if (Math.hypot(lead.x - p.x, lead.y - p.y) > Math.min(2.2, LEASH.v)) { const r = this.path(p, lead.x, lead.y)[0]; if (r) { tx = (r % this.size) + 0.5; ty = Math.floor(r / this.size) + 0.5; } }
    // Wer hängen bleibt, macht einen Schritt zur Seite
    const s = this.stuck.get(p.id) ?? { x: p.x, y: p.y, n: 0 };
    s.n = Math.hypot(s.x - p.x, s.y - p.y) < 0.02 && Math.hypot(tx - p.x, ty - p.y) > 0.4 ? s.n + 1 : 0;
    s.x = p.x; s.y = p.y;
    this.stuck.set(p.id, s);
    let dx = tx - p.x, dy = ty - p.y;
    if (s.n > 8) { [dx, dy] = [dy, -dx]; a = true; if (s.n > 14) s.n = 0; }
    const l = Math.hypot(dx, dy);
    if (l > 0.05) { dx /= l; dy /= l; } else dx = dy = 0;
    // Karte → Bildschirm, wie am Daumen
    w.input(p.pid, { x: (dx - dy) * Math.SQRT1_2, y: (dx + dy) * Math.SQRT1_2, a, b });
  }
}
