// src/games/breitseite/bots.ts — Computerkapitäne: hinter den eigenen Truppen kämpfen, angeschlagen heimkehren, einkaufen
import type { Level } from "../../kit/rooms";
import { GEAR, gearPrice, HULLS, hullPrice, MAX_LEVEL, TICK_RATE, TOWER } from "./defs";
import { HARBOR_ID, TROOP_ID, type Breitseite, type Hero, type Unit } from "./engine";

export type Mind = { think: number; lane: number; wish: { gear?: number; hull?: number } | null; back: boolean; x: number; y: number };

const gap = (a: { x: number; y: number }, b: { x: number; y: number }) => Math.hypot(a.x - b.x, a.y - b.y);

/** Nächster Kauf: erst Plätze füllen, dann größerer Rumpf, sonst verbessern. null = alles fertig */
function wish(g: Breitseite, h: Hero): Mind["wish"] {
  const free = HULLS[h.hull].slots - h.slots.length, pick = <T>(list: T[]) => list[Math.floor(g.random() * list.length)];
  if (free > 0) {
    const guns = h.slots.filter((s) => GEAR[s.g].gun).length, wantGun = guns < 2 || g.random() < 0.55;
    const list = GEAR.map((_, k) => k).filter((k) => !h.slots.some((s) => s.g === k) && !!GEAR[k].gun === wantGun);
    if (list.length) return { gear: pick(list) };
  }
  const bigger = HULLS.map((_, k) => k).filter((k) => HULLS[k].slots > HULLS[h.hull].slots), up = h.slots.filter((s) => s.level < MAX_LEVEL);
  if (bigger.length && (!up.length || g.random() < 0.6)) return { hull: bigger[Math.floor(g.random() * Math.min(2, bigger.length))] };
  return up.length ? { gear: pick(up).g } : null;
}
function price(h: Hero, w: NonNullable<Mind["wish"]>): number {
  return w.hull !== undefined ? hullPrice(h.hull, w.hull) : gearPrice(w.gear!, Math.min(MAX_LEVEL, (h.slots.find((s) => s.g === w.gear)?.level ?? 0) + 1));
}
function shop(g: Breitseite, h: Hero): void {
  for (let n = 0; n < 8; n++) {
    const w = (h.mind.wish ??= wish(g, h));
    if (!w || h.gold < price(h, w)) return;
    if (w.hull !== undefined) g.buyHull(h, w.hull); else g.buyGear(h, w.gear!);
    h.mind.wish = null;
  }
}

export function captain(g: Breitseite, h: Hero, level: Level): void {
  const m = h.mind;
  if (!h.alive) { shop(g, h); m.back = false; m.think = 0; h.mx = h.my = 0; m.lane = -1; return; }
  const foes = [...g.targets(1 - h.team)];
  if ((m.think -= 1 / TICK_RATE) <= 0) {
    m.think = [0, 0.6, 0.35, 0.2][level];
    if (g.docked(h)) shop(g, h);
    if (m.lane < 0 || !g.map.lanes[m.lane] || (g.docked(h) && g.random() < 0.05)) {
      // Dorthin, wo der Gegner am weitesten vorn ist und noch kein Mitspieler hilft
      const need = g.map.lanes.map((_, k) => {
        const deep = Math.min(g.map.lanes[k].length, ...g.boats.filter((b) => b.lane === k && b.team !== h.team).map((b) => g.progress(h.team, k, b)));
        return deep + g.heroes.filter((q) => q !== h && q.team === h.team && q.alive && q.mind.lane === k).length * 30 + g.random() * 12;
      });
      m.lane = need.indexOf(Math.min(...need));
    }
    decide(g, h, level, foes);
  }
  const d = gap(h, m), k = d < 0.6 ? 0 : Math.min(1, d / 2);
  h.mx = h.recall ? 0 : ((m.x - h.x) / (d || 1)) * k; h.my = h.recall ? 0 : ((m.y - h.y) / (d || 1)) * k;
}

function decide(g: Breitseite, h: Hero, level: Level, foes: Unit[]): void {
  const m = h.mind, share = h.hp / h.max, lane = g.map.lanes[m.lane], here = g.progress(h.team, m.lane, h);
  const close = foes.filter((f) => gap(h, f) - f.r < 9), rivals = close.filter((f) => f.id < HARBOR_ID);
  if (share < [0, 0.25, 0.35, 0.4][level]) m.back = true;
  if (m.back && share > 0.92) m.back = false;
  const rich = !!m.wish && h.gold > price(h, m.wish) * 1.15;
  const reach = Math.max(...h.slots.filter((s) => GEAR[s.g].gun).map((s) => Math.min(9, g.gunRange(h, s.g))));
  let s: number;
  if (m.back || (rich && !close.length)) {
    s = 0;
    if (!close.length && !g.docked(h) && level > 1) h.home = true;
    if (m.back && rivals.length && HULLS[h.hull].ability !== "salve") h.use = true;
  } else {
    const own = g.boats.filter((b) => b.team === h.team && b.lane === m.lane).map((b) => b.s);
    const hold = Math.max(4, ...g.towers.filter((t) => t.team === h.team && t.lane === m.lane && t.hp > 0).map((t) => g.progress(h.team, m.lane, t)));
    s = own.length ? Math.max(hold, Math.max(...own) - 1) : hold;
    // Türme nur angreifen, wenn eigene Truppen das Feuer abfangen
    for (const f of foes) if (f.id >= HARBOR_ID && f.id < TROOP_ID) {
      const at = f.id < HARBOR_ID + 2 ? lane.length : g.progress(h.team, m.lane, f);
      if (gap(f, g.lanePoint(h.team, m.lane, at)) > 9) continue;
      const cover = g.boats.filter((b) => b.team === h.team && gap(b, f) - f.r < TOWER.range).length;
      s = Math.min(s, at - (cover >= 2 && share > 0.5 ? Math.max(3, reach - 1) : TOWER.range + 3));
    }
    if (level > 1) for (const f of close) if (gap(h, f) - f.r < reach * 0.5) { s = Math.min(s, here - 3); break; }
    if (rivals.length && level > 1 && (HULLS[h.hull].ability === "salve" || HULLS[h.hull].ability === "eisen" || (HULLS[h.hull].ability === "welle" && gap(h, rivals[0]) < 6))) h.use = true;
  }
  s = Math.max(0, Math.min(lane.length, s));
  // Von weit her erst zurück in die Fahrrinne, dann ihr folgen
  const step = Math.abs(s - here) > 5 ? here + Math.sign(s - here) * 5 : s, p = g.lanePoint(h.team, m.lane, step), side = ((h.i >> 1) % 3 - 1) * 1.4;
  m.x = p.x; m.y = p.y + side;
}
