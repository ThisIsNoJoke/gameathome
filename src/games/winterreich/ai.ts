// src/games/winterreich/ai.ts — Computergegner. Spielt mit denselben Befehlen wie Menschen und schummelt nicht.
import { heroesOf, heroCost, buildCost, trainsOf, unitAge, unitCost, pathsFor, techCost, WALL_CAP, BUILDINGS, MAX_AGE, NODES, POP_CAP, TECHS, UNITS, type BotLevel, type BuildingType, type ResKind, type TechType, type UnitType } from "./defs";
import type { Building, Game, Player, Unit } from "./sim";

type Skill = {
  /** Denkt alle so viele Takte nach */ every: number;
  /** Anteil der Gelegenheiten zum Ausbilden, die er verschläft */ idle: number;
  vils: number;
  maxAge: number;
  /** Dorfbewohner, ab denen er aufs zweite Zeitalter spart */ ageAt: number;
  /** Höchstens so viele Kämpfer */ maxArmy: number;
  /** Erster Angriff frühestens nach Sekunden (bei vollem Tempo), danach mindestens rest Sekunden Pause */ firstRaid: number; rest: number;
  /** Truppgröße beim ersten Angriff und Zuwachs je Welle */ army: number; grow: number;
  towers: number;
  /** Waffen und Rüstung erforschen */ forge: boolean;
  /** Zweiter Stall */ stables: boolean;
  /** Wer Geschenke holt. Sie bringen auch Kämpfer, deshalb lassen leichte Stufen sie liegen */ gifts: "none" | "scout" | "army";
  /** Mauerring um das Dorf */ walls: boolean; castle: boolean;
  /** Händler */ traders: number;
  /** Wählt Truppen passend zum Gegner */ counter: boolean;
  wonder: boolean;
};
const LEVEL: Record<BotLevel, Skill> = {
  1: { every: 60, idle: 0.8, vils: 8, maxAge: 1, ageAt: 17, maxArmy: 0, firstRaid: Infinity, rest: 0, army: 0, grow: 0, towers: 0, forge: false, stables: false, gifts: "none", walls: false, castle: false, traders: 0, counter: false, wonder: false },
  2: { every: 45, idle: 0.75, vils: 12, maxAge: 2, ageAt: 17, maxArmy: 6, firstRaid: 900, rest: 240, army: 3, grow: 1, towers: 0, forge: false, stables: false, gifts: "none", walls: false, castle: false, traders: 0, counter: false, wonder: false },
  3: { every: 36, idle: 0.65, vils: 18, maxAge: 3, ageAt: 15, maxArmy: 12, firstRaid: 760, rest: 150, army: 5, grow: 2, towers: 1, forge: false, stables: false, gifts: "none", walls: false, castle: false, traders: 0, counter: false, wonder: false },
  4: { every: 30, idle: 0.55, vils: 24, maxAge: 5, ageAt: 17, maxArmy: Infinity, firstRaid: 640, rest: 0, army: 8, grow: 3, towers: 1, forge: true, stables: false, gifts: "scout", walls: true, castle: false, traders: 2, counter: false, wonder: false },
  5: { every: 14, idle: 0.1, vils: 34, maxAge: 5, ageAt: 17, maxArmy: Infinity, firstRaid: 520, rest: 0, army: 10, grow: 5, towers: 2, forge: true, stables: true, gifts: "army", walls: true, castle: true, traders: 4, counter: true, wonder: true },
  6: { every: 6, idle: 0, vils: 42, maxAge: 5, ageAt: 20, maxArmy: Infinity, firstRaid: 400, rest: 0, army: 11, grow: 8, towers: 2, forge: true, stables: true, gifts: "army", walls: true, castle: true, traders: 6, counter: true, wonder: true },
};

const fort = (b: Building) => b.t === "wall" || b.t === "gate";

export class Bot {
  private wave = 0;
  private raiding = false;
  private raidStart = 0;
  private raidEnd = -Infinity;
  private target = -1;
  private bellAt = 0;
  private scoutLeg = 0;
  private ringAt = 0;
  constructor(private g: Game, private i: number, private level: BotLevel) {}

  step(): void {
    const L = LEVEL[this.level], g = this.g, p = g.players[this.i];
    if (!p.alive || g.winner >= 0 || (g.tick + this.i * 3) % L.every !== 0) return;
    const mine = g.units.filter((u) => u.o === this.i);
    const vils = mine.filter((u) => u.t === "villager" && !u.inside);
    const army = mine.filter((u) => UNITS[u.t].military && u.t !== "scout" && !(L.wonder && u.tier >= 0 && heroesOf(p.faction)[u.tier].power === "peace")); // Friederike bleibt im Dorf
    const blds = g.buildings.filter((b) => b.o === this.i);
    const tc = blds.find((b) => b.t === "tc" && b.prog >= 1);
    if (!tc) return;
    this.economy(p, vils, blds, tc, L.vils);
    this.build(p, vils, blds, tc);
    this.train(p, vils, army, blds, L.vils);
    this.war(p, army, blds, tc, L);
    if (g.powerWorth(this.i)) g.command(this.i, { c: "power" });
    this.scout(mine);
    this.gifts(army);
  }

  private count(blds: Building[], t: BuildingType, done = false): number { return blds.filter((b) => b.t === t && (!done || b.prog >= 1)).length; }

  private economy(p: Player, vils: Unit[], blds: Building[], tc: Building, want: number): void {
    const g = this.g;
    g.countWorkers();
    const n = { food: 0, wood: 0, gold: 0 };
    for (const v of vils) if (v.order === "gather" && v.job) n[v.job]++;
    // Zielverteilung je nach Zeitalter
    const base = p.age === 1 ? { food: 0.58, wood: 0.38, gold: 0.04 } : p.age === 2 ? { food: 0.48, wood: 0.3, gold: 0.22 } : { food: 0.4, wood: 0.27, gold: 0.33 };
    // Wovon genug da ist, wird weniger gesammelt
    const share = { ...base };
    for (const r of ["food", "wood", "gold"] as ResKind[]) if (p[r] > 550) share[r] *= 0.45;
    const need = (): ResKind => {
      let best: ResKind = "food", bs = -1e9;
      for (const r of ["food", "wood", "gold"] as ResKind[]) {
        const s = share[r] * (vils.length + 1) - n[r] - Math.max(0, p[r] - 500) / 120;
        if (s > bs) { bs = s; best = r; }
      }
      return best;
    };
    for (const v of vils) {
      if (v.order !== "idle") continue;
      const open = blds.find((b) => b.prog < 1 && !fort(b) && b.workers + b.builders < 2);
      if (open) { g.command(this.i, { c: "target", ids: [v.id], id: open.id }); continue; }
      const r = need();
      n[r]++;
      if (!g.assignJob(v, r)) g.assignJob(v, r === "wood" ? "food" : "wood");
    }
    // Umverteilen, wenn sich etwas stark staut
    if (g.tick % 40 < LEVEL[this.level].every) {
      const r = need();
      const rich = (["food", "wood", "gold"] as ResKind[]).filter((q) => q !== r).sort((a, b) => n[b] - share[b] * vils.length - (n[a] - share[a] * vils.length))[0];
      if (n[rich] > share[rich] * vils.length + 2) {
        const v = vils.find((u) => u.job === rich && u.order === "gather" && u.carry < 2);
        if (v) g.assignJob(v, r);
      }
    }
    void tc; void want;
  }

  private place(t: BuildingType, near: { x: number; y: number }, vils: Unit[], min: number, max: number, helpers = 1): boolean {
    const g = this.g, d = BUILDINGS[t], p = g.players[this.i];
    if (p.age < d.age || !g.canPay(p, buildCost(t, p.mod, p.walls))) return false;
    const s = g.map.size;
    let best: { x: number; y: number } | null = null, bs = 1e9;
    for (let ty = Math.floor(near.y - max); ty <= near.y + max; ty++) for (let tx = Math.floor(near.x - max); tx <= near.x + max; tx++) {
      const cx = tx + d.size / 2, cy = ty + d.size / 2;
      const r = Math.hypot(cx - near.x, cy - near.y);
      if (r < min || r > max || r + ((tx * 7 + ty * 13) % 5) * 0.4 >= bs || !g.canPlace(this.i, t, tx, ty)) continue;
      // Rand frei lassen, damit niemand eingemauert wird
      let ok = true;
      if (t !== "farm") for (let y = ty - 1; ok && y <= ty + d.size; y++) for (let x = tx - 1; x <= tx + d.size; x++) {
        const o = g.occ[y * s + x];
        if (o && (t !== "depot" || g.building(o))) { ok = false; break; }
      }
      if (!ok) continue;
      bs = r + ((tx * 7 + ty * 13) % 5) * 0.4;
      best = { x: tx, y: ty };
    }
    if (!best) return false;
    const b = best;
    const who = vils.filter((v) => v.order !== "build").sort((a, c) => Math.hypot(a.x - b.x, a.y - b.y) - Math.hypot(c.x - b.x, c.y - b.y)).slice(0, helpers);
    if (!who.length) return false;
    g.command(this.i, { c: "place", ids: who.map((u) => u.id), b: t, x: b.x, y: b.y });
    return true;
  }

  private build(p: Player, vils: Unit[], blds: Building[], tc: Building): void {
    const g = this.g;
    const open = blds.filter((b) => b.prog < 1 && !fort(b));
    this.fence(p, vils, blds, tc);
    for (const b of open) if (!g.units.some((u) => u.o === this.i && u.order === "build" && u.target === b.id)) {
      const v = vils.filter((u) => u.order !== "build").sort((a, c) => Math.hypot(a.x - b.x, a.y - b.y) - Math.hypot(c.x - b.x, c.y - b.y))[0];
      if (v) g.command(this.i, { c: "target", ids: [v.id], id: b.id });
    }
    if (open.length >= 3) return;
    const has = (t: BuildingType) => this.count(blds, t) > 0;
    const pending = open.some((b) => b.t === "house") ? 8 : 0;
    if (p.cap + pending < POP_CAP && p.pop + 4 + Math.floor(p.pop / 10) > p.cap + pending) { if (this.place("house", tc, vils, 5, 13)) return; }

    // Lager neben Wald und Gold, sobald die Wege lang werden
    for (const r of ["wood", "gold", "food"] as ResKind[]) {
      const workers = vils.filter((v) => v.job === r && v.order === "gather");
      if (workers.length < 3) continue;
      const nodes = workers.map((v) => g.node(v.target)).filter((n) => !!n);
      const far = nodes.filter((n) => !blds.some((b) => BUILDINGS[b.t].drop && Math.hypot(b.x - n!.x, b.y - n!.y) < 5.5 + b.size / 2));
      if (far.length >= 3) { if (this.place("depot", far[0]!, vils, 0, 4.5)) return; }
    }
    // Felder, wenn die Beeren knapp werden
    const berries = g.nodes.filter((n) => NODES[n.t].kind === "food" && Math.hypot(n.x - tc.x, n.y - tc.y) < 17).reduce((a, n) => a + n.amt, 0);
    const farmers = vils.filter((v) => v.job === "food").length;
    const farms = this.count(blds, "farm");
    if (berries < 700 && farms < Math.min(16, farmers + 1) && open.filter((b) => b.t === "farm").length < 2) { if (this.place("farm", tc, vils, 3, 9)) return; }

    if (p.pop >= 12 && !has("barracks")) { this.place("barracks", tc, vils, 6, 14, 2); return; }
    if (p.age >= 2 && p.pop >= 18 && !has("range")) { this.place("range", tc, vils, 6, 15, 2); return; }
    if (p.age >= 2 && p.pop >= 20 && !has("smithy")) { this.place("smithy", tc, vils, 6, 15); return; }
    if (p.age >= 2) {
      if (p.age >= 3 && !has("stable")) { this.place("stable", tc, vils, 6, 16, 2); return; }
      const c = g.map.size / 2, a = Math.atan2(c - tc.y, c - tc.x);
      if (p.age >= 3 && LEVEL[this.level].forge && !has("workshop")) { if (this.place("workshop", tc, vils, 6, 17, 2)) return; }
      if (LEVEL[this.level].traders && !has("market") && p.wood > 320) { if (this.place("market", tc, vils, 7, 13)) return; }
      if (p.age >= 3 && LEVEL[this.level].castle && !has("temple") && p.wood > 320) { if (this.place("temple", tc, vils, 6, 13)) return; }
      if (this.count(blds, "tower") < LEVEL[this.level].towers && p.wood > 200) { if (this.place("tower", { x: tc.x + Math.cos(a) * 9, y: tc.y + Math.sin(a) * 9 }, vils, 0, 5)) return; }
      if (p.wood > 450 && this.count(blds, "barracks") < 2) { if (this.place("barracks", tc, vils, 6, 17, 2)) return; }
      if (p.age >= 3 && p.wood > 450 && this.count(blds, "stable") < 2 && LEVEL[this.level].stables) { if (this.place("stable", tc, vils, 6, 17, 2)) return; }
    }
    if (p.age >= 4) {
      if (LEVEL[this.level].castle && !has("castle")) { if (this.place("castle", tc, vils, 6, 22, 4)) return; }
      if (LEVEL[this.level].wonder && p.age >= MAX_AGE && !has("wonder") && g.time * g.eco > 1150) this.place("wonder", tc, vils, 6, 24, 6);
    }
  }

  /** Mauerring: erst bauen, wenn die Wirtschaft läuft, später Lücken schließen */
  private fence(p: Player, vils: Unit[], blds: Building[], tc: Building): void {
    const g = this.g;
    if (!LEVEL[this.level].walls || vils.length < 14) return;
    const sites = blds.filter((b) => fort(b) && b.prog < 1), crew = vils.filter((v) => v.order === "build" && sites.some((b) => b.id === v.target));
    const near = vils.filter((v) => v.order !== "build" && v.carry < 5).sort((a, b) => Math.hypot(a.x - tc.x, a.y - tc.y) - Math.hypot(b.x - tc.x, b.y - tc.y));
    if (sites.length) {
      if (crew.length < 2 && near.length) {
        const v = near[0], b = sites.sort((a, c) => Math.hypot(a.x - v.x, a.y - v.y) - Math.hypot(c.x - v.x, c.y - v.y))[0];
        g.command(this.i, { c: "target", ids: [v.id], id: b.id });
      }
      return;
    }
    if (p.age < 2 || this.raiding || p.wood < (this.ringAt ? 300 : 380) || (this.ringAt && g.time - this.ringAt < 150) || blds.filter((b) => b.t === "wall").length > WALL_CAP * 0.6) return;
    this.ringAt = g.time;
    g.command(this.i, { c: "ring", ids: near.slice(0, 3).map((v) => v.id) });
  }

  /** Was der Gegner aufstellt, soweit man es gerade sieht */
  private foes(): { horse: number; shot: number; foot: number } {
    const g = this.g, n = { horse: 0, shot: 0, foot: 0 }, v = g.vis[this.i], S = g.map.size;
    for (const u of g.units) {
      if (!UNITS[u.t].military || u.t === "scout" || !g.enemy(this.i, u.o) || !v[(u.y | 0) * S + (u.x | 0)]) continue;
      if (UNITS[u.t].mounted || u.t === "elephant") n.horse++; else if (UNITS[u.t].projectile === "arrow") n.shot++; else n.foot++;
    }
    return n;
  }

  private choose(b: Building, p: Player, army: Unit[]): UnitType | null {
    const n = (t: UnitType) => army.filter((u) => u.t === t).length, k = LEVEL[this.level].counter ? this.foes() : { horse: 0, shot: 0, foot: 0 };
    const top = Math.max(k.horse, k.shot, k.foot), can = (t: UnitType) => p.age >= unitAge(t, p.faction);
    switch (b.t) {
      case "barracks": return !can("sword") || (top > 2 && k.horse === top) || n("spear") <= n("sword") ? "spear" : "sword";
      case "range": return top > 2 && k.shot === top ? "skirm" : can("crossbow") && (k.horse > 2 || n("crossbow") < n("archer")) ? "crossbow" : "archer";
      case "stable": return trainsOf("stable", p.faction).includes("elephant") && can("elephant") && n("elephant") * 3 < n("knight") + 1 ? "elephant" : can("horsearcher") && n("horsearcher") * 2 < n("knight") ? "horsearcher" : "knight";
      case "workshop": return n("ram") < 3 ? "ram" : can("catapult") && n("catapult") < 4 ? "catapult" : null;
      case "castle": return n("elephant") < 6 ? "elephant" : null;
      default: return null;
    }
  }

  private train(p: Player, vils: Unit[], army: Unit[], blds: Building[], want: number): void {
    const g = this.g, L = LEVEL[this.level];
    if (L.idle && (g.tick * 7 + this.i * 13) % 100 < L.idle * 100) return;
    const total = g.units.filter((u) => u.o === this.i && u.t === "villager").length;
    // Fürs nächste Zeitalter sparen
    const ageAt = Math.min([0, L.ageAt, 22, 25, 28][p.age] ?? 99, want - 1);
    const saving = p.age < Math.min(L.maxAge, MAX_AGE) && total >= ageAt && !g.researching(this.i, "age") && (army.length >= 4 || p.age === 1);
    let fighters = army.length + blds.reduce((a, b) => a + (b.t === "tc" ? 0 : b.queue.length), 0);
    for (const b of blds) {
      if (b.prog < 1) continue;
      if (b.t === "tc") {
        // Ein Held führt die Armee an, sobald sie sich lohnt
        if (L.forge && p.age >= 2 && !saving && army.length >= 5 && !b.queue.length && g.time > p.heroAt && !g.heroOf(this.i)) {
          // Meist der stärkste eigene, manchmal jemand aus der Familie
          const l = heroesOf(p.faction), best = Math.min(p.age, 4), can = l.map((h, k) => k).filter((k) => l[k].age === best), n = can[(this.wave + this.i + g.map.seed) % can.length];
          if (g.canPay(p, heroCost(l[n]))) g.command(this.i, { c: "hero", id: b.id, n });
        }
        if (saving) { const w = pathsFor(p.age + 1, p.faction); g.command(this.i, { c: "tech", id: b.id, k: "age", path: w[(this.i + p.age + g.map.seed) % w.length] }); }
        if (b.queue.length < 1 && total < want && p.food >= 50 && !(saving && total > ageAt + 3)) g.command(this.i, { c: "train", id: b.id, u: "villager" });
      }
      if (b.t !== "tc" && !b.queue.length && (!saving || p.food > 600)) {
        for (const k of Object.keys(TECHS) as TechType[]) {
          if (k === "age" || !TECHS[k].at.includes(b.t) || (k !== "tools" && !L.forge) || g.researching(this.i, k)) continue;
          const at = g.techLevel(p, k), l = TECHS[k].levels[at], useful = k === "tools" || k === "plough" || k === "cart" || army.length > 5;
          if (l && p.age >= l.age && useful && g.canPay(p, techCost(k, at, p.mod))) { g.command(this.i, { c: "tech", id: b.id, k }); break; }
        }
      }
      if (b.t === "market") {
        // Überschuss zu Gold machen, Engpässe ausgleichen
        for (const q of ["food", "wood"] as const) {
          if (p[q] > 900 && g.rates[q] > 55) g.command(this.i, { c: "trade", r: q, buy: false });
          else if (p[q] < 60 && p.gold > 600) g.command(this.i, { c: "trade", r: q, buy: true });
        }
        const carts = g.units.filter((u) => u.o === this.i && u.t === "trader").length;
        if (carts < L.traders && !saving && !b.queue.length && p.pop < p.cap && p.wood > 250) g.command(this.i, { c: "train", id: b.id, u: "trader" });
      }
      if (b.t === "temple" && !b.queue.length && p.gold > 250 && g.units.filter((u) => u.o === this.i && u.t === "healer").length < 2) g.command(this.i, { c: "train", id: b.id, u: "healer" });
      if (!BUILDINGS[b.t].trains || b.t === "tc" || b.t === "market" || b.t === "temple" || b.queue.length >= 2 || fighters >= L.maxArmy) continue;
      if (saving && army.length >= 5 && p.food < 900) continue;
      const u = this.choose(b, p, army);
      if (u && p.age >= unitAge(u, p.faction) && p.pop < p.cap && g.canPay(p, unitCost(u, p.mod))) { g.command(this.i, { c: "train", id: b.id, u }); fighters++; }
    }
  }

  private war(p: Player, army: Unit[], blds: Building[], tc: Building, L: Skill): void {
    const g = this.g;
    // Verteidigen
    let intruder: Unit | null = null, close = 0;
    for (const u of g.units) {
      if (!g.enemy(this.i, u.o) || u.inside || !UNITS[u.t].military || u.t === "scout") continue;
      if (!g.vis[this.i][(u.y | 0) * g.map.size + (u.x | 0)]) continue;
      if (blds.some((b) => Math.hypot(b.x - u.x, b.y - u.y) < 9)) { intruder ??= u; if (Math.hypot(tc.x - u.x, tc.y - u.y) < 11) close++; }
    }
    if (intruder && !this.raiding) {
      const ids = army.filter((u) => u.order === "idle").map((u) => u.id);
      if (ids.length) g.command(this.i, { c: "move", ids, x: (intruder as Unit).x, y: (intruder as Unit).y });
    }
    const danger = close >= 4 && army.length < close;
    if (!p.bell && danger && g.time - this.bellAt > 40) { this.bellAt = g.time; g.command(this.i, { c: "bell" }); }
    else if (p.bell && (!close || g.time - this.bellAt > 30)) { this.bellAt = g.time; g.command(this.i, { c: "bell" }); }

    // Gleich siegt Friederike: alles auf sie
    const dove = g.players.find((q) => q.finale > 0 && g.enemy(this.i, q.i)), her = dove && g.heroOf(dove.i);
    if (her && army.length) {
      if (g.tick % 20 < L.every) g.command(this.i, { c: "target", ids: army.map((u) => u.id), id: her.id });
      return;
    }

    // Ein fremder Weihnachtsbaum hat Vorrang
    const wonder = g.buildings.find((b) => b.t === "wonder" && b.prog >= 1 && g.enemy(this.i, b.o));
    if (wonder && army.length > 3) {
      const ids = army.filter((u) => u.order === "idle" || u.order === "move").map((u) => u.id);
      if (ids.length) g.command(this.i, { c: "move", ids, x: wonder.x, y: wonder.y });
      return;
    }

    const size = Math.min(34, L.maxArmy, L.army + this.wave * L.grow);
    if (!this.raiding && g.time * g.eco > L.firstRaid && g.time - this.raidEnd >= L.rest && army.length >= size && !intruder) {
      const foes = g.buildings.filter((b) => b.t === "tc" && g.enemy(this.i, b.o));
      if (!foes.length) return;
      // Nächster Gegner, aber mit etwas Abwechslung
      foes.sort((a, b) => Math.hypot(a.x - tc.x, a.y - tc.y) - Math.hypot(b.x - tc.x, b.y - tc.y));
      this.target = foes[this.wave % Math.min(2, foes.length)].id;
      this.raiding = true; this.raidStart = g.time; this.wave++;
    }
    if (this.raiding) {
      let t = g.building(this.target);
      if (!t) {
        const foes = g.buildings.filter((b) => b.t === "tc" && g.enemy(this.i, b.o)).sort((a, b) => Math.hypot(a.x - tc.x, a.y - tc.y) - Math.hypot(b.x - tc.x, b.y - tc.y));
        t = foes[0];
        this.target = t?.id ?? -1;
      }
      // Auf großen Karten dauert der Anmarsch länger
      if (!t || army.length < size * 0.3 || g.time - this.raidStart > (170 + g.map.size * 0.8) / g.mv) {
        this.raiding = false; this.raidEnd = g.time;
        if (army.length) g.command(this.i, { c: "retreat", ids: army.map((u) => u.id) });
        return;
      }
      const lazy = army.filter((u) => u.order === "idle" && !u.target);
      if (lazy.length) {
        const there = lazy.filter((u) => Math.hypot(u.x - t.x, u.y - t.y) < 6);
        const go = lazy.filter((u) => !there.includes(u));
        if (there.length) g.command(this.i, { c: "target", ids: there.map((u) => u.id), id: t.id });
        if (go.length) g.command(this.i, { c: "move", ids: go.map((u) => u.id), x: t.x, y: t.y });
      }
    } else if (!intruder) {
      const c = g.map.size / 2, a = Math.atan2(c - tc.y, c - tc.x);
      const hx = tc.x + Math.cos(a) * 7, hy = tc.y + Math.sin(a) * 7;
      const stray = army.filter((u) => u.order === "idle" && !u.target && Math.hypot(u.x - hx, u.y - hy) > 6).map((u) => u.id);
      if (stray.length) g.command(this.i, { c: "move", ids: stray, x: hx, y: hy });
    }
  }

  private scout(mine: Unit[]): void {
    const g = this.g;
    const s = mine.find((u) => u.t === "scout" && u.order === "idle");
    if (!s) return;
    const gift = g.gifts[0];
    if (gift && LEVEL[this.level].gifts !== "none") { g.command(this.i, { c: "target", ids: [s.id], id: gift.id }); return; }
    if (this.scoutLeg > 14) return;
    const st = g.map.starts[this.i], leg = this.scoutLeg++;
    const near = leg < 7, r = near ? 14 : g.map.size * 0.25, a = leg * 0.95 + this.i;
    const c = near ? st : { x: g.map.size / 2, y: g.map.size / 2 };
    g.command(this.i, { c: "move", ids: [s.id], x: c.x + Math.cos(a) * r, y: c.y + Math.sin(a) * r });
  }

  private gifts(army: Unit[]): void {
    const g = this.g;
    if (LEVEL[this.level].gifts !== "army" || !g.gifts.length || this.raiding) return;
    const idle = army.filter((u) => u.order === "idle" && !u.target);
    if (idle.length < 4) return;
    const gift = g.gifts[(this.i + g.tick) % g.gifts.length];
    g.command(this.i, { c: "move", ids: idle.slice(0, 5).map((u) => u.id), x: gift.x, y: gift.y });
  }
}
