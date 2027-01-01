// src/games/breitseite/bots.ts — Computerkapitäne: hinter den eigenen Truppen kämpfen, angeschlagen heimkehren, einkaufen
import type { Level } from "../../kit/rooms";
import { BAY, BEACON, BEAST, CARGO, ERUPTION, FOG_SIGHT, GEAR, gearPrice, hullOpen, HULLS, hullPrice, isBig, MAX_LEVEL, TICK_RATE, TOWER_LEVELS, towerStats } from "./defs";
import { HARBOR_ID, RAIDERS, TOWER_ID, TROOP_ID, WILD, type Boat, type Breitseite, type Fort, type Hero, type Unit } from "./engine";
import { laneGap, laneProgress } from "./maps";

export type Mind = { think: number; lane: number; wish: { gear?: number; /** Meisterstufe */ way?: number; hull?: number; /** Turm ausbauen */ tower?: number } | null; back: boolean; /** Bucht, zu der er gerade will */ bay: number; x: number; y: number };

const gap = (a: { x: number; y: number }, b: { x: number; y: number }) => Math.hypot(a.x - b.x, a.y - b.y);

/** Abstand eines Punkts q von der Strecke a bis b */
function aside(a: { x: number; y: number }, b: { x: number; y: number }, q: { x: number; y: number }): number {
  const dx = b.x - a.x, dy = b.y - a.y, t = Math.max(0, Math.min(1, ((q.x - a.x) * dx + (q.y - a.y) * dy) / (dx * dx + dy * dy || 1)));
  return gap(q, { x: a.x + dx * t, y: a.y + dy * t });
}

/** Nächster Kauf: erst Plätze füllen, dann größerer Rumpf, sonst verbessern. null = alles fertig */
function wish(g: Breitseite, h: Hero): Mind["wish"] {
  const free = HULLS[h.hull].slots - h.slots.length, pick = <T>(list: T[]) => list[Math.floor(g.random() * list.length)];
  if (free > 0) {
    const guns = h.slots.filter((s) => GEAR[s.g].gun).length, wantGun = guns < 2 || g.random() < 0.55;
    const list = GEAR.map((_, k) => k).filter((k) => !h.slots.some((s) => s.g === k) && !!GEAR[k].gun === wantGun);
    if (list.length) return { gear: pick(list) };
  }
  // Ab und zu einen Turm der eigenen Straße, gegen die See öfter: Dort hängt alles an ihnen
  if (g.random() < (g.tide ? 0.25 : 0.12)) {
    const mine = g.towers.flatMap((t, k) => (t.team === h.team && t.hp > t.max * 0.4 && TOWER_LEVELS[t.level] ? [k] : [])), near = mine.filter((k) => g.towers[k].lane === h.mind.lane);
    if (mine.length) return { tower: pick(near.length ? near : mine) };
  }
  const bigger = HULLS.map((_, k) => k).filter((k) => hullOpen(h.hull, k) && HULLS[k].from === h.hull), up = h.slots.filter((s) => s.level <= MAX_LEVEL);
  if (bigger.length && (!up.length || g.random() < 0.6)) return { hull: pick(bigger) };
  return up.length ? { gear: pick(up).g, way: Math.floor(g.random() * 2) } : null;
}
function price(g: Breitseite, h: Hero, w: NonNullable<Mind["wish"]>): number {
  if (w.tower !== undefined) return TOWER_LEVELS[g.towers[w.tower].level]?.price ?? 0;
  return w.hull !== undefined ? hullPrice(h.hull, w.hull) : gearPrice(w.gear!, Math.min(MAX_LEVEL + 1, (h.slots.find((s) => s.g === w.gear)?.level ?? 0) + 1));
}
function shop(g: Breitseite, h: Hero): void {
  for (let n = 0; n < 8; n++) {
    const w = (h.mind.wish ??= wish(g, h));
    if (!w || h.gold < price(g, h, w)) return;
    if (w.tower !== undefined) g.buyTower(h, w.tower); else if (w.hull !== undefined) g.buyHull(h, w.hull); else g.buyGear(h, w.gear!, w.way);
    h.mind.wish = null;
  }
}

export function captain(g: Breitseite, h: Hero, level: Level): void {
  const m = h.mind;
  if (g.out[h.team]) return;
  if (!h.alive) { shop(g, h); m.back = false; m.bay = -1; m.think = 0; h.mx = h.my = 0; m.lane = -1; return; }
  if ((m.think -= 1 / TICK_RATE) <= 0) {
    m.think = [0, 0.6, 0.35, 0.2][level];
    if (g.docked(h)) shop(g, h);
    const lanes = g.lanesOf(h.team);
    if (!lanes.includes(m.lane) || (g.docked(h) && g.random() < 0.05)) {
      // Dorthin, wo der Gegner am weitesten vorn ist und noch kein Mitspieler hilft
      const need = lanes.map((k) => {
        const deep = Math.min(g.map.lanes[k].length, ...g.boats.filter((b) => b.lane === k && b.team !== h.team).map((b) => g.progress(h.team, k, b)));
        return deep + g.heroes.filter((q) => q !== h && q.team === h.team && q.alive && q.mind.lane === k).length * 30 + g.random() * 12;
      });
      m.lane = lanes[need.indexOf(Math.min(...need))];
    }
    decide(g, h, level, [...g.foes(h.team)]);
    // Glut fliegt heran oder Lava brennt: weg von der Stelle
    if (level > 1) for (const q of [...g.bombs, ...g.lava]) { const d = gap(h, q); if (d < ERUPTION.r + 1.5) { m.x = h.x + ((h.x - q.x) / (d || 1)) * 4; m.y = h.y + ((h.y - q.y) / (d || 1)) * 4; break; } }
  }
  const d = gap(h, m), k = d < 0.6 ? 0 : Math.min(1, d / 2);
  h.mx = h.recall ? 0 : ((m.x - h.x) / (d || 1)) * k; h.my = h.recall ? 0 : ((m.y - h.y) / (d || 1)) * k;
}

/** Lohnt sich ein Abstecher? Nur ein Computer je Team und Bucht, für den Kraken gern drei */
function pickBay(g: Breitseite, h: Hero, level: Level): number {
  let best = -1, near = 24;
  g.map.bays.forEach((b, k) => {
    const q = g.quests[k], crew = g.heroes.filter((o) => o !== h && o.team === h.team && o.alive && o.mind.bay === k).length;
    if (q.kind < 0 || q.kind === CARGO || crew >= (q.kind === BEAST ? 3 : 1) || (q.kind === BEAST && h.hull < 2)) return;
    const lane = g.map.lanes[h.mind.lane], d = gap(h, b);
    if (d < near && laneGap(lane, b.x, b.y) <= Math.min(...g.lanesOf(h.team).map((l) => laneGap(g.map.lanes[l], b.x, b.y))) + 0.5) { near = d; best = k; }
  });
  return g.random() < [0, 0.05, 0.15, 0.3][level] ? best : -1;
}

function decide(g: Breitseite, h: Hero, level: Level, foes: Unit[]): void {
  const m = h.mind, share = h.hp / h.max, lane = g.map.lanes[m.lane], here = g.progress(h.team, m.lane, h);
  const close = foes.filter((f) => gap(h, f) - f.r < ((f as Hero).hidden ? FOG_SIGHT : 9)), rivals = close.filter((f) => f.id < HARBOR_ID);
  if (share < [0, 0.25, 0.35, 0.4][level]) m.back = true;
  if (m.back && share > 0.92) m.back = false;
  // Nebenauftrag: bis zur Höhe der Bucht in der Rinne bleiben, dann geradewegs hinein
  if (m.bay >= 0 && (m.back || g.quests[m.bay].kind < 0 || g.quests[m.bay].kind === CARGO)) m.bay = -1;
  if (m.bay < 0 && !m.back && share > 0.6 && !close.length && !g.docked(h)) m.bay = pickBay(g, h, level);
  if (m.bay >= 0) {
    const b = g.map.bays[m.bay], raw = laneProgress(lane, b.x, b.y), at = g.back(h.team, m.lane) ? lane.length - raw : raw, kind = g.quests[m.bay].kind;
    if (Math.abs(at - here) < 2.5 || gap(h, b) < gap(b, g.lanePoint(h.team, m.lane, at)) + 0.5) {
      const stay = kind === 0 || kind === BEACON ? BAY * 0.4 : 5.5;
      if (gap(h, b) > stay) { m.x = b.x; m.y = b.y; } else { m.x = h.x; m.y = h.y; }
      if (close.length || g.boats.some((q) => q.team === WILD && q.bay === m.bay)) h.use = true;
    } else { const p = g.lanePoint(h.team, m.lane, here + Math.sign(at - here) * Math.min(5, Math.abs(at - here))); m.x = p.x; m.y = p.y; }
    return;
  }
  // Strudelgold und Treibgut in kleinen Strudeln: wer gerade Luft hat und freie Fahrt, holt es. Einer je Team genügt
  const prize = level > 1 && !m.back && share > 0.6 && !close.length ? g.loot.find((l) => l.kind === 2 || (l.till && gap(h, l) < 13)) : undefined;
  if (prize && gap(h, prize) < 26 && !g.heroes.some((q) => q !== h && q.team === h.team && q.alive && gap(q, prize) < gap(h, prize)) && g.map.isles.every((q) => aside(h, prize, q) > q.r + 1.4)) { m.x = prize.x; m.y = prize.y; return; }
  const rich = !!m.wish && h.gold > price(g, h, m.wish) * 1.15;
  const reach = Math.max(...h.slots.filter((s) => GEAR[s.g].gun).map((s) => Math.min(9, g.gunRange(h, s))));
  let s: number;
  // Gegen die See: vorderster Angreifer dieser Straße. Ist hier Ruhe und anderswo nicht, geht es über die Festung dorthin
  const front = (k: number) => Math.min(Infinity, ...g.boats.filter((b) => b.team === RAIDERS && b.lane === k).map((b) => g.progress(h.team, k, b)));
  if (g.tide && front(m.lane) === Infinity) {
    const busy = g.lanesOf(h.team).filter((k) => front(k) < Infinity);
    if (busy.length && here < 14) m.lane = busy.sort((a, b) => front(a) - front(b) || g.random() - 0.5)[h.i % busy.length];
    else if (busy.length) { const p = g.lanePoint(h.team, m.lane, Math.max(0, here - 5)); m.x = p.x; m.y = p.y; return; }
  }
  if (m.back || (rich && !close.length)) {
    s = 0;
    if (!close.length && !g.docked(h) && level > 1) h.home = true;
    if (m.back && rivals.length && HULLS[h.hull].ability !== "salve") h.use = true;
  } else if (g.tide) {
    const guard = g.guard(m.lane), near = front(m.lane);
    s = near === Infinity ? guard : Math.max(3, Math.min(guard + 20, near - reach + 1.5));
    if (level > 1 && (close.length > 3 || close.some((f) => f.id >= TROOP_ID && isBig((f as Boat).kind)))) h.use = HULLS[h.hull].ability !== "segel";
  } else {
    const own = g.boats.filter((b) => b.team === h.team && b.lane === m.lane).map((b) => b.s);
    const hold = Math.max(4, ...g.towers.filter((t) => t.team === h.team && t.lane === m.lane && t.hp > 0).map((t) => g.progress(h.team, m.lane, t)));
    s = own.length ? Math.max(hold, Math.max(...own) - 1) : hold;
    // Türme nur angreifen, wenn eigene Truppen das Feuer abfangen
    for (const f of foes) if (f.id >= HARBOR_ID && f.id < TROOP_ID) {
      const at = f.id < TOWER_ID && f.team === g.rival(h.team, m.lane) ? lane.length : g.progress(h.team, m.lane, f);
      if (gap(f, g.lanePoint(h.team, m.lane, at)) > 9) continue;
      const wide = towerStats((f as Fort).level).range, cover = g.boats.filter((b) => b.team === h.team && gap(b, f) - f.r < wide).length;
      s = Math.min(s, at - (cover >= 2 && share > 0.5 ? Math.max(3, reach - 1) : wide + 3));
    }
    if (level > 1) for (const f of close) if (gap(h, f) - f.r < reach * 0.5) { s = Math.min(s, here - 3); break; }
    if (rivals.length && level > 1 && (HULLS[h.hull].ability === "salve" || HULLS[h.hull].ability === "eisen" || HULLS[h.hull].ability === "ramme" || HULLS[h.hull].ability === "befehl" || (HULLS[h.hull].ability === "welle" && gap(h, rivals[0]) < 6))) h.use = true;
  }
  if (HULLS[h.hull].ability === "heilung" && close.length && (share < 0.75 || g.heroes.some((q) => q !== h && q.team === h.team && q.alive && q.hp < q.max * 0.6 && gap(q, h) < 8))) h.use = true;
  s = Math.max(0, Math.min(lane.length, s));
  // Von weit her erst zurück in die Fahrrinne, dann ihr folgen
  if (laneGap(lane, h.x, h.y) > 5) { const p = g.lanePoint(h.team, m.lane, here); m.x = p.x; m.y = p.y; return; }
  const step = Math.abs(s - here) > 5 ? here + Math.sign(s - here) * 5 : s, p = g.lanePoint(h.team, m.lane, step), side = ((h.i >> 1) % 3 - 1) * 1.4;
  m.x = p.x; m.y = p.y + side;
}
