// src/kit/burg/bot.ts — GEMEINSAM (Nashornalarm, Alte Mauern). Der Computer arbeitet eine Liste von Bauzielen ab: das erste offene zählt, dafür wird gespart.
import { canPay, type Build, type Hero, price, type World } from "./world";

export type Step =
  /** n Gebäude dieser Art */
  | { b: string; n: number }
  /** alle dieser Art mindestens auf Stufe to (ab 0) */
  | { up: string; to: number }
  | { tech: number; to: number }
  /** alle ausgewachsenen dieser Art auf einen Ausbaupfad bringen, reihum */
  | { path: string; as: string[] };

/** site nennt den besten freien Platz für ein Gebäude, null = keiner (das Ziel wird übersprungen) */
export function follow(w: World, h: Hero, i: number, steps: readonly Step[], site: (id: string) => [number, number] | null): void {
  if (h.queue.length) return;
  // Was im Überfluss da ist, gegen das Knappste tauschen
  const most = h.goods.indexOf(Math.max(...h.goods)), least = h.goods.indexOf(Math.min(...h.goods));
  if (h.goods[most] > 220 && h.goods[most] > h.goods[least] * 3) w.trade(h, i, most, least);
  for (const s of steps) {
    if ("b" in s) {
      if (w.own(i, s.b).length >= s.n) continue;
      const at = site(s.b), k = w.kind(s.b);
      if (!at || !w.allowed(h, i, k, at[0], at[1])) continue;
      if (canPay(h.goods, price(w.defs.builds[k], 0)!)) h.queue.push([k, at[0], at[1]]);
      return;
    }
    if ("up" in s) {
      const k = w.kind(s.up), low = w.own(i, s.up).filter((b) => b.k === k && b.ready && b.lv < s.to && w.def(b).cost[b.lv + 1]).sort((a, b) => a.lv - b.lv || a.id - b.id);
      if (!low.length) continue;
      if (low.every((b) => b.left > 0)) continue;
      w.upgrade(h, low.find((b) => b.left <= 0)!);
      return;
    }
    if ("path" in s) {
      const k = w.kind(s.path), low = w.own(i, s.path).filter((b) => b.k === k && b.ready && !w.def(b).cost[b.lv + 1] && b.left <= 0);
      if (!low.length) continue;
      w.upgrade(h, low[0], w.kind(s.as[low[0].id % s.as.length]));
      return;
    }
    if (h.tech[s.tech] >= s.to || !w.defs.techs[s.tech].cost[h.tech[s.tech]]) continue;
    w.learn(h, i, s.tech);
    return;
  }
}
/** Mitte der eigenen Gebäude */
export function centre(list: readonly Build[]): [number, number] | null { return list.length ? [list.reduce((n, b) => n + b.x, 0) / list.length, list.reduce((n, b) => n + b.y, 0) / list.length] : null; }
