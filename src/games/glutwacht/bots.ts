// src/games/glutwacht/bots.ts — einfache Mitspieler zum Prüfen der Balance (Tests). Im Spiel selbst gibt es keine Computer.
import { BEACON, BEASTS, BUILDS, canPay, GOODS, LEASH, NODE, PLAYER, UPGRADES, type Upgrade } from "./defs";
import type { Player, Wilds } from "./engine";

/** Entscheidet wie ein durchschnittlicher Mensch und bedient dieselben Knöpfe */
export class Troop {
  private route: number[] = [];
  private tried = new Set<string>();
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
      const fire = [...w.structures.filter((q) => q.fuel > 0), ...w.sites.filter((q) => q.done && (q.kind === "hut" || q.kind === "beacon"))].sort((a, b) => Math.hypot(a.x - lead.x, a.y - lead.y) - Math.hypot(b.x - lead.x, b.y - lead.y))[0];
      const rest = up.some((p) => p.warm < 35 || p.hp < 45) || (w.night && up.some((p) => p.warm < 90));
      if (rest && !(fire && Math.hypot(fire.x - lead.x, fire.y - lead.y) < 14)) w.build(lead.pid, "fire");
      const ready = w.stock.wood >= BEACON.cost(w.lit).wood! + 6 && w.stock.stone >= BEACON.cost(w.lit).stone! && w.stock.food >= 2, away = fire && rest;
      const oven = this.oven, smelt = oven && w.stock.ore > 2 && w.stock.wood > 8 && Math.hypot(oven.x - lead.x, oven.y - lead.y) < 30;
      const goal = away ? fire : w.night && fire && Math.hypot(fire.x - lead.x, fire.y - lead.y) < 14 ? fire : smelt ? oven : ready && next ? next : this.supply(lead);
      this.route = goal ? this.path(lead, goal.x, goal.y) : [];
      if (w.tick % 120 === 1) this.tinker(lead);
      if (!this.oven && w.stock.wood > 12 && !w.night) w.build(lead.pid, "oven");
      for (const u of ["axe", "blade", "pick", "coat", "bow", "torch"] as Upgrade[]) { const c = UPGRADES[u][w.up[u]]?.cost; if (c && canPay(w.stock, c) && (w.stock.wood > 14 || !c.wood)) w.upgrade(lead.pid, u); }
      // Rast in der Nacht: ein paar Stacheln rund ums Feuer
      if (w.night && fire && w.stock.wood > 16 && w.stock.stone > 4 && w.structures.filter((q) => q.kind === "spikes" && Math.hypot(q.x - lead.x, q.y - lead.y) < 6).length < 6) w.build(up[w.tick % up.length].pid, "spikes");
      if (up.some((p) => p.hp < 50)) w.craft(lead.pid, "salve");
    }
    for (const p of up) this.drive(p, lead);
  }
  /** Alle paar Sekunden eine neue Kombination ausprobieren, zwei Sorten vor drei */
  private tinker(p: Player): void {
    const had = GOODS.filter((g) => this.w.had.has(g)), sets = had.flatMap((a, i) => [[a], ...had.slice(i + 1).map((b) => [a, b])]);
    sets.push(...had.flatMap((a, i) => had.slice(i + 1).flatMap((b, j) => had.slice(i + j + 2).map((c) => [a, b, c]))));
    const next = sets.sort((a, b) => a.length - b.length).find((s) => !this.tried.has(s.join()));
    if (next) { this.tried.add(next.join()); this.w.mix(p.pid, next); }
  }
  private get oven() { return this.w.structures.find((s) => s.kind === "oven"); }
  /** Nächster Vorrat: Holz, Nahrung, Stein oder Lehm, was gerade fehlt */
  private supply(p: Player): { x: number; y: number } | null {
    const k = this.w.stock, want = k.food < 4 ? NODE.bush : k.wood < BEACON.cost(this.w.lit).wood! + 6 ? NODE.tree : k.stone >= 8 && k.clay < BUILDS.oven.cost.clay! && !this.oven && [...this.w.nodes].some(([id, n]) => n.t === NODE.clay && this.w.explored[id] && Math.hypot((id % this.size) - p.x, id / this.size - p.y) < 25) ? NODE.clay : NODE.mine;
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
