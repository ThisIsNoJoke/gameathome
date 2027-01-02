// src/games/alte-mauern/client/main.ts — Anzeige: Wellen, Ruinen mit ihren Vorteilen, Fundstücke. Bild, Bauen und Auswahl kommen aus src/kit/burg/client.
import * as THREE from "three";
import { buzz, COLOR, layer, runGame, sound } from "../../../kit/client";
import { BurgView, type Game, paintLand } from "../../../kit/burg/client/view";
import type { Snap } from "../../../kit/burg/world";
import { ARCHIV, DEFS, DOMAIN, KING, RUINS, SCHMIEDE, ZONES } from "../defs";
import type { Extra } from "../engine";
import { buildLand } from "../map";
import { buildModel, MOBS, MORE, theme } from "./models";

type S = Snap & Extra; type V = BurgView<S>;
const MAP = ["#6f7d42", "#dfe7ee", "#d9b272", "#5b6634", "#a3a886"], FIRE = DEFS.builds.findIndex((b) => b.id === "fire");
const own = (s: S, v: V, id: string) => { const k = DEFS.builds.findIndex((b) => b.id === id); return Object.values(s.b).filter((b) => b[0] === k && b[5] === v.you); };
const clock = (n: number) => (n >= 60 ? `${Math.floor(n / 60)}:${String(n % 60).padStart(2, "0")}` : `${n} s`);
/** Herdfeuer in dieser Ruine, sonst undefined */
const fireAt = (s: S, v: V, n: number) => { const p = v.land.spots[n], b = s.b[v.taken[Math.floor(p.y) * v.land.w + Math.floor(p.x)]]; return b?.[0] === FIRE ? b : undefined; };
/** Ruine, zu der diese Stelle gehört: wie am Server */
function domain(s: S, v: V, x: number, y: number): number { let best = -1, low = DOMAIN; v.land.spots.forEach((p, n) => { if (!fireAt(s, v, n)?.[7]) return; const d = Math.hypot(p.x - x, p.y - y); if (d < low) { low = d; best = n; } }); return best; }
const archive = (s: S, v: V) => v.land.spots.some((p, n) => { const b = fireAt(s, v, n); return p.kind === ARCHIV && b?.[5] === v.you && b[7]; });
const lands = (l: number[]) => l.map((z, i) => (i === 0 ? "" : i === l.length - 1 ? " und " : ", ") + ZONES[z]).join("");
let lit = false; const quiet = new THREE.Color("#ffffff");

const game: Game<S> = {
  defs: DEFS, hat: "kapuze", theme, build: buildModel, mobs: MOBS, more: MORE, map: MAP, lies: true,
  fly: { bow: ["arrow", 0.35, 1], mortar: ["boulder", 2.4, 1], frost: ["frost", 0.5, 1], rune: null, kettle: ["poison", 1.5, 1], bolt: ["spear", 0.15, 1] },
  info: (s) => ({ title: s.final ? "Der Steinkönig ist da" : s.wave ? `Welle ${s.wave} von ${s.waves}` : "Noch ist es still", text: s.final ? `noch ${clock(s.next)} durchhalten` : `in ${clock(s.next)} aus ${s.from.length === 4 ? "allen Landen" : lands(s.from)}` }),
  lab: (s, v) => own(s, v, "shop").some((b) => b[7]) || archive(s, v),
  study: (s, v) => (archive(s, v) ? "Im Archiv bekommst du die Hälfte der Kosten zurück." : ""),
  tip(s, v) {
    if (!own(s, v, "fire").length) return "Such dir eine Ruine aus. Jede hat einen Vorteil. Dort Bauen, dann Herdfeuer: Das erste ist umsonst.";
    if (!own(s, v, "fire").some((b) => b[7])) return "Bleib beim Herdfeuer, bis es brennt.";
    if (!own(s, v, "mine").length) return "Setz eine Goldmine auf die Ader in deiner Ruine.";
    if (!own(s, v, "bow").length) return "Ein Bogenturm neben ein Tor: Dort müssen die Gegner durch.";
    if (own(s, v, "wall").length < 2) return "Mauer Lücken zu. Lass einen Weg offen, dann laufen sie dort an deinen Türmen vorbei.";
    if (!own(s, v, "quarry").length && s.r[v.you][2] < 40) return "Stein wird knapp. Ein Steinmetz trägt Schutthaufen ab, oder tipp selbst auf einen.";
    if (s.wave >= 2 && own(s, v, "bow").every((b) => b[3] === 0)) return "Tipp auf einen Turm und bau ihn aus.";
    if (s.wave >= 4 && !own(s, v, "shop").length) return "Die Werkstatt schaltet die Balliste und die Forschung frei.";
    if (s.wave >= 5 && own(s, v, "fire").length < 2 && v.land.spots.some((_, n) => !fireAt(s, v, n))) return "Genug Vorräte? Erobere mit einem zweiten Herdfeuer eine weitere Ruine.";
    return "";
  },
  may: (s, v, k, x, y) => k === FIRE || domain(s, v, x + 0.5, y + 0.5) >= 0,
  cost(s, v, k, lv, x, y) { if (k === FIRE && lv === 0 && !lit) return 0; const n = domain(s, v, x, y); return n >= 0 && v.land.spots[n].kind === SCHMIEDE ? 0.8 : 1; },
  note(s, v, id) { const b = s.b[id]; if (b[0] !== FIRE) return ""; const n = v.land.spots.findIndex((p) => Math.floor(p.x) === b[1] + 1 && Math.floor(p.y) === b[2] + 1), r = RUINS[v.land.spots[n]?.kind]; return !r ? "" : r.id === "archiv" && b[5] === v.you ? "lab" : `${r.name}: ${r.perk}`; },
  grab: (s, v) => (s.down[v.you] ? { text: `Gleich wieder auf den Beinen: ${s.down[v.you]} s`, done: 1 - s.down[v.you] / 10, c: "" } : null),
  marks: (s, v) => s.from.map((z) => ({ x: v.land.doors[z][0], y: v.land.doors[z][1], c: "#ff6ae0" })),
  props(s, v) {
    v.land.spots.forEach((p, n) => { if (fireAt(s, v, n)) return; const h = v.stage.height(p.x, p.y); v.stage.at("hearth").add(p.x, h, p.y, 0, 1, quiet); if (s.chest[n]) v.stage.at("chest").add(p.x, h + 0.12, p.y, n * 1.3, 1, quiet); });
    for (const [x, y] of v.land.doors) v.stage.at("gate").add(x + 0.5, 0, y + 0.5, -Math.atan2(v.land.h / 2 - y, v.land.w / 2 - x), 1, quiet);
  },
  overlay(s, v, g) {
    const me = s.h[v.you], free = v.you >= 0 && !own(s, v, "fire").length;
    v.land.spots.forEach((p, n) => {
      const r = RUINS[p.kind], b = fireAt(s, v, n), d = me ? Math.hypot(p.x - me[0], p.y - me[1]) : 0;
      // Gebiet zeigen, solange gebaut wird
      if (b?.[7] && v.placing >= 0 && v.placing !== FIRE && d < 24) v.ring(g, p.x, p.y, DOMAIN, "rgba(255,190,90,.85)", "", 3, [12, 8]);
      if (b) return;
      const q = v.at(p.x, p.y, 1.1); if (q.on && (v.you < 0 || d < 14)) label(g, q.x, q.y, r.name, r.perk, v.you < 0 ? 1.15 : 1);
    });
    if (free && v.placing < 0) { const near = v.land.spots.map((p, n) => ({ p, n, d: Math.hypot(p.x - me[0], p.y - me[1]) })).filter((q) => !fireAt(s, v, q.n)).sort((a, b) => a.d - b.d); for (const q of near.slice(0, 3)) if (q.d > 9) v.guide(g, q.p.x, q.p.y, RUINS[q.p.kind].name, "#ffcf7a", 0.3); }
    for (const id in s.m) if (s.m[id][0] === KING && v.you >= 0) v.guide(g, s.m[id][1], s.m[id][2], "", "#7ff0c8", 3.4);
  },
  event(e, s, v) {
    const [k, a, b, c] = e as [string, number, number, number], me = v.you;
    if (k === "wave") {
      const last = a === s.waves, from = e.slice(2) as number[];
      v.panel.toast(last ? "Der Steinkönig kommt" : `Welle ${a}`, last ? "Erlegt ihn oder haltet durch" : from.length === 4 ? "aus allen Landen" : `aus ${lands(from)}`);
      [0, 0.22].forEach((t, i) => { sound("sawtooth", last ? 92 : 147, last ? 90 : 145, 0.7, 0.1, t); sound("triangle", (last ? 92 : 147) * (i ? 1.5 : 1), (last ? 92 : 147) * (i ? 1.49 : 1), 0.9, 0.16, t); });
    }
    else if (k === "lit") { if (a === me) lit = true; const p = v.land.spots[b]; if (!p) return; v.stage.burst(p.x, 0.8, p.y, 26, 3.2, ["#ff9326", "#ffe27a", "#ff5a1e"], 0.12, 1.1, 2); if (a === me) v.panel.toast(RUINS[p.kind].name, RUINS[p.kind].perk); [392, 494, 587].forEach((f, i) => sound("triangle", f, f, 0.24, a === me ? 0.13 : 0.05, i * 0.1)); }
    else if (k === "lost") { v.panel.toast("Herdfeuer erloschen", a === me ? "Deine Ruine ist gefallen" : `Die Ruine von ${v.name(a)} ist gefallen`); [330, 262, 196].forEach((f, i) => sound("triangle", f, f * 0.97, 0.32, 0.14, i * 0.16)); }
    else if (k === "loot") { v.stage.burst(b, 0.5, c, 16, 2.6, ["#ffd75a", "#fff0b0"], 0.1, 0.9); if (a === me) { v.float(b, c, `+${e[4]} Gold, Holz und Stein`, "#ffd75a", 1.6); [660, 880, 990].forEach((f, i) => sound("triangle", f, f, 0.12, 0.1, i * 0.06)); } }
    else if (k === "bow") { const h = s.h[a]; if (!h) return; v.stage.flights.push({ kind: "arrow", x0: h[0], y0: 0.7 + v.stage.height(h[0], h[1]), z0: h[1], to: () => [b, 0.5, c], arc: 0.15, t: 0, time: Math.max(60, Math.hypot(b - h[0], c - h[1]) * 60), size: 0.8 }); v.play(h[0], h[1], "triangle", 620, 260, 0.06, 0.05); }
    else if (k === "bite") { const h = s.h[a]; v.stage.burst(h[0], 0.7, h[1], 8, 2.4, ["#ff5470", "#ffd0d8"], 0.09, 0.6); if (a === me) { buzz(90); v.stage.shake = 0.9; sound("square", 210, 70, 0.25, 0.14); } }
    else if (k === "down") { if (a === me) { v.panel.toast("Niedergeschlagen", "Gleich stehst du wieder am Herdfeuer"); buzz(250); sound("triangle", 420, 110, 0.6, 0.16); } }
    else if (k === "run") { const h = s.h[a]; v.stage.burst(h[0], 0.1, h[1], 8, 1.8, ["#d8d0b8"], 0.16, 0.5, 2); v.play(h[0], h[1], "noise", 1400, 500, 0.18, 0.08); }
    else if (k === "end") (a ? [392, 494, 587, 784] : [330, 277, 220, 165]).forEach((f, i) => sound("triangle", f, f, 0.34, 0.16, i * 0.17));
  },
  result(s, v) {
    const order = s.h.map((_, i) => i).sort((a, b) => s.k[b][0] - s.k[a][0]);
    return {
      title: s.win ? "Die Mauern halten" : "Das letzte Feuer ist aus", text: s.win ? `${s.waves} Wellen überstanden, der Morgen graut.` : `In Welle ${s.wave} von ${s.waves} fiel die letzte Ruine.`,
      rows: order.map((i) => ({ name: v.name(i), color: COLOR[v.lobby.seats[i]?.color ?? 7], value: `${s.k[i][0]} erlegt, ${s.k[i][4]} gebaut` })),
    };
  },
};
function label(g: CanvasRenderingContext2D, x: number, y: number, a: string, b: string, k: number): void {
  g.textAlign = "center"; g.textBaseline = "middle"; g.font = `400 ${17 * k}px "New Rocker", serif`; const w1 = g.measureText(a).width; g.font = `600 ${12.5 * k}px system-ui, sans-serif`; const w = Math.max(w1, g.measureText(b).width) + 20 * k;
  g.fillStyle = "rgba(24,26,34,.82)"; g.beginPath(); g.roundRect(x - w / 2, y - 21 * k, w, 42 * k, 9 * k); g.fill(); g.fillStyle = "#dfe3ea"; g.fillText(b, x, y + 9 * k); g.font = `400 ${17 * k}px "New Rocker", serif`; g.fillStyle = "#ffcf7a"; g.fillText(a, x, y - 8 * k);
}

const pictures = new Map<string, HTMLCanvasElement>();
/** Kartenbild aus einer echten Karte */
function preview(key: string, style: string): HTMLCanvasElement | null {
  if (key !== "map") return null;
  let p = pictures.get(style); if (!p) { const full = paintLand(buildLand(style, 4, 5), MAP); pictures.set(style, (p = layer(148, 92, (g) => g.drawImage(full, 0, 28, 148, 92, 0, 0, 148, 92)))); }
  return layer(148, 92, (g) => g.drawImage(p!, 0, 0));
}
const view = new BurgView<S>(game), start = view.start.bind(view);
view.start = (i, l) => { lit = false; start(i, l); };
runGame<S>({
  id: "alte-mauern", title: "Alte Mauern", right: "buttons", view, preview,
  how: [
    "<b>Gemeinsam:</b> Aus Moor, Frosthang, Wüste und Dornwald kommen Wellen und wollen eure Herdfeuer löschen. Solange eins brennt, seid ihr im Spiel.",
    "<b>Ruine wählen:</b> Acht Ruinen, jede mit eigenem Grundriss und Vorteil. Ein Herdfeuer macht sie zu deiner, das erste ist umsonst. Gebaut wird nur im Umkreis.",
    "<b>Gegner lenken:</b> Sie nehmen den kürzesten offenen Weg. Mauer Lücken zu, lass ein Tor frei und stell dort die Türme auf. Ist alles dicht, brechen sie durch.",
    "<b>Türme mischen:</b> Panzerkäfer brauchen Mörser, Geister brauchen Magie, und nur Bogen, Balliste, Frost und Runen treffen in die Luft.",
    "<b>Gold, Holz, Stein:</b> Goldmine auf eine Ader, Sägewerk an den Wald, Steinmetz zu den Schutthaufen. In leeren Ruinen stehen Kisten.",
    "<b>Laufen und Bauen:</b> Links ziehen oder auf den Boden tippen. Auf ein eigenes Gebäude tippen, um es auszubauen. Anhöhen geben Türmen mehr Reichweite.",
    "<b>Tastatur:</b> WASD laufen, Leertaste Baumenü, 1 bis 9 Gebäude, E Sprint, U ausbauen, Esc zurück.",
  ],
});
