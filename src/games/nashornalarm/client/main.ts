// src/games/nashornalarm/client/main.ts — Anzeige: Herde, Gefangene, Hinweise. Bild, Bauen und Auswahl kommen aus src/kit/burg/client.
import { buzz, COLOR, layer, runGame, sound } from "../../../kit/client";
import { BurgView, type Game, paintLand } from "../../../kit/burg/client/view";
import type { Snap } from "../../../kit/burg/world";
import { DEFS, URHORN } from "../defs";
import type { Extra } from "../engine";
import { buildLand, PIT } from "../map";
import { buildModel, FLIES, RHINOS, theme } from "./models";

type S = Snap & Extra; type V = BurgView<S>;
const MAPS: Record<string, string[]> = { savanne: ["#c9ab5e", "#b0a450", "#e6cc92"], schlucht: ["#c98350", "#bb7442", "#e4c08c"], oase: ["#b3b356", "#96ab4d", "#e2ce98"] };
const kind = (id: string) => DEFS.builds.findIndex((b) => b.id === id);
const own = (s: S, v: V, id: string) => { const k = kind(id); return Object.values(s.b).filter((b) => (b[0] === k || DEFS.builds[b[0]].from === id) && b[5] === v.you); };
const left = (s: S) => (s.dead ? `${s.h.filter((h) => !h[5]).length} von ${s.h.length} dabei` : `${s.lives} Leben`);
const clock = (n: number) => (n >= 60 ? `${Math.floor(n / 60)}:${String(n % 60).padStart(2, "0")}` : `${n} s`);

/** Nischen, in denen noch niemand baut, die nächste zuerst */
function nooks(s: S, v: V): { x: number; y: number; gates: number[]; d: number }[] {
  const h = s.h[v.you]; if (!h) return [];
  return v.land.spots.filter((p) => !Object.values(s.b).some((b) => b[5] !== v.you && Math.hypot(b[1] - p.x, b[2] - p.y) < 6)).map((p) => ({ ...p, d: Math.hypot(p.x - h[0], p.y - h[1]) })).sort((a, b) => a.d - b.d);
}
const game: Game<S> = {
  defs: DEFS, hat: "stroh", muddy: true, theme, build: buildModel, mobs: RHINOS, map: MAPS.savanne,
  fly: { sling: ["stone", 0.5, 1], mud: ["mud", 1.1, 1], cata: ["boulder", 2.2, 1.1], spear: ["spear", 0.25, 1], rapid: ["stone", 0.35, 0.8], shard: ["stone", 0.6, 1.5], glue: ["mud", 1.1, 1.2], slide: ["mud", 1.6, 1.9], fire: ["fire", 2.2, 1.7], crush: ["boulder", 2, 1.7], harpoon: ["spear", 0.2, 1.4], volley: ["spear", 0.3, 0.8], bees: ["bees", 0.5, 1], hornet: ["bees", 0.4, 1.3], swarm: ["bees", 0.6, 1.6], pitch: ["fire", 0.8, 0.8], blaze: ["fire", 1, 1.3], ember: ["fire", 0.5, 1] },
  more: FLIES, spark: ["255,190,40", "255,240,170"], burn: "Brand je Sekunde",
  info: (s) => ({ title: s.final ? "Das Urhorn ist da" : s.herd ? `Herde ${s.herd} von ${s.herds}` : "Die Suhle ist ruhig", text: s.herd >= s.herds ? `noch ${clock(s.next)} durchhalten, ${left(s)}` : `${s.herd ? "nächste" : "erste Herde"} in ${clock(s.next)}, ${left(s)}` }),
  lab: (s, v) => own(s, v, "shop").some((b) => b[7]),
  tip(s, v) {
    if (s.h[v.you][5] === 2) return "Du bist raus, deine Burg kämpft weiter. Du kannst sie ausbauen und Vorräte verschenken.";
    const caught = s.dead ? -1 : s.h.findIndex((h, i) => h[5] && i !== v.you);
    if (caught >= 0) return `${v.name(caught)} sitzt in der Suhle. Stell dich 2 Sekunden in den hellen Kreis daneben.`;
    if (!own(s, v, "wall").length) return own(s, v, "mine").length || nooks(s, v)[0]?.d < 5 ? "Gute Stelle. Mauer jetzt den Eingang zu: Bauen, dann Mauer." : "Lauf zu einer Nische mit Goldader, dort kannst du dich einmauern.";
    if (!own(s, v, "mine").length) return "Setz eine Goldmine auf die Ader. Ohne Gold keine Burg.";
    if (!own(s, v, "sling").length) return "Jetzt eine Steinschleuder hinter die Mauer, in die Nähe des Eingangs.";
    if (!own(s, v, "saw").length) return s.r[v.you][1] < 40 ? "Holz wird knapp. Tipp auf einen Baum oder bau ein Sägewerk." : "Ein Sägewerk bringt laufend Holz.";
    if (v.panel.ups.length && Object.values(s.b).every((b) => b[5] !== v.you || !b[3])) return "Du kannst etwas ausbauen: Tipp das Gebäude an, oder Bauen und dann Ausbauen.";
    if (s.herd >= 2 && own(s, v, "wall").some((b) => b[3] === 0)) return "Tipp auf deine Mauer und bau sie aus. Die Nashörner werden stärker.";
    if (s.herd >= 4 && !own(s, v, "shop").length) return "Die Werkstatt schaltet Katapult, Speerturm, Gong, Trommel und Forschung frei.";
    if (own(s, v, "sling").some((b) => DEFS.builds[b[0]].into && b[3] === 2)) return "Deine Schleuder ist ausgewachsen. Tipp sie an und wähl einen Ausbaupfad.";
    return "";
  },
  may: (s, v, _k, x, y) => { const m = v.land.w / 2; return Math.hypot(x + 0.5 - m, y + 0.5 - m) > PIT + 1 && Math.hypot(x + 0.5 - s.ring[0], y + 0.5 - s.ring[1]) > 2.2; },
  grab: (s, v) => (s.h[v.you][5] === 1 ? { text: "Tippen zum Ausbrechen", done: s.taps[v.you] / 100, c: "tap" } : null),
  marks: (s, v) => (v.you >= 0 && !own(s, v, "wall").length ? nooks(s, v).slice(0, 2).map((n) => ({ x: n.x, y: n.y, c: "#a8f0ff" })) : !s.dead && s.h.some((h) => h[5]) ? [{ x: s.ring[0], y: s.ring[1], c: "#fff2a8" }] : []),
  overlay(s, v, g) {
    const caught = !s.dead && s.h.some((h) => h[5]), [rx, ry] = s.ring, t = performance.now() / 1000;
    if (caught) {
      v.ring(g, rx, ry, 1.5, "#fff2a8", `rgba(255,236,140,${0.2 + Math.sin(t * 4) * 0.08})`, 4);
      if (s.help > 0) v.ring(g, rx, ry, 1.5 * s.help, "#8dff8a", "rgba(120,255,120,.35)", 3);
      if (v.you >= 0 && !s.h[v.you][5]) v.guide(g, rx, ry, "Befreien", "#fff2a8", 0.3);
    }
    if (v.you >= 0 && !s.h[v.you][5] && !own(s, v, "wall").length && s.herd < 3) for (const n of nooks(s, v).slice(0, 2)) {
      if (n.d > 4) v.guide(g, n.x, n.y, "Nische", "#a8f0ff", 0.4);
      else for (const c of n.gates) if (!v.taken[c]) v.ring(g, (c % v.land.w) + 0.5, Math.floor(c / v.land.w) + 0.5, 0.42, "#a8f0ff", "rgba(150,230,255,.25)", 2);
    }
    for (const id in s.m) if (s.m[id][0] === URHORN && v.you >= 0) v.guide(g, s.m[id][1], s.m[id][2], "", "#ff7a2a", 3);
  },
  event(e, s, v) {
    const [k, a, b] = e as [string, number, number], me = v.you;
    if (k === "herd") {
      const news = a === s.herds || a < 4 || (s.herds <= 30 ? true : a % 10 === 0) || [4, 6, 9].includes(a);
      if (news) v.panel.toast(a === s.herds ? "Das Urhorn kommt" : `Herde ${a}`, a === s.herds ? "Erlegt es oder haltet durch" : a === 1 ? "Ab hinter die Mauer!" : a === 4 ? "Rammböcke nehmen Anlauf auf Mauern" : a === 6 ? "Panzerbullen: Katapulte helfen" : a === 9 ? "Kolosse sind unterwegs" : "");
      sound("sawtooth", a === s.herds ? 70 : 105, a === s.herds ? 38 : 62, 1.3, 0.22); sound("sawtooth", 158, 90, 1.1, 0.12, 0.08); v.stage.shake = Math.max(v.stage.shake, 0.7);
    }
    else if (k === "dash") { const m = s.m[a]; if (m) { v.float(m[1], m[2], "!", "#ff5a3c", 1.6); v.play(m[1], m[2], "sawtooth", 130, 260, 0.3, 0.16); } }
    else if (k === "crash") { v.stage.burst(a, 0.4, b, 16, 3.4, ["#d8c29a", "#a98a5c", "#8a8276"], 0.18, 0.9); v.stage.shake = Math.min(1, v.stage.shake + 0.7 * v.near(a, b)); v.play(a, b, "noise", 500, 50, 0.4, 0.3); }
    else if (k === "bite") { const h = s.h[a]; v.stage.burst(h[0], 0.7, h[1], 10, 2.6, ["#ff5470", "#ffd0d8"], 0.09, 0.6); if (a === me) { buzz(90); v.stage.shake = 1; sound("square", 210, 70, 0.25, 0.14); } }
    else if (k === "boss") v.panel.toast("Ein Urhorn kommt", "Es ist noch jung. Türme und Gong bremsen es");
    else if (k === "life") v.panel.toast(`Herde ${s.herd}`, `${a} Leben zurück, ihr habt ${s.lives}`);
    else if (k === "all") { v.panel.toast("Alle gefangen", `Ihr kommt frei, aber das kostet ${a} Leben extra`); sound("triangle", 300, 90, 0.8, 0.18); }
    else if (k === "caught" && s.dead) { v.panel.toast(a === me ? "Du bist raus" : `${v.name(a)} ist raus`, a === me ? "Deine Burg kämpft weiter, du kannst sie noch ausbauen" : `${s.h.filter((h) => !h[5]).length} sind noch dabei`); sound("triangle", 420, 80, 0.9, 0.18); if (a === me) buzz(400); }
    else if (k === "caught") { v.panel.toast(a === me ? "Gefangen" : `${v.name(a)} ist gefangen`, a === me ? "Die anderen können dich befreien" : "Der helle Kreis neben der Suhle befreit"); sound("triangle", 420, 110, 0.6, 0.16); if (a === me) buzz(250); }
    else if (k === "rescue") { v.panel.toast("Befreit", `von ${v.name(a)}`); [523, 659, 784].forEach((f, i) => sound("triangle", f, f, 0.16, 0.12, i * 0.09)); }
    else if (k === "escape") { v.panel.toast(a === me ? "Ausgebrochen" : `${v.name(a)} ist ausgebrochen`, a === me ? "Lauf!" : ""); sound("triangle", 400, 900, 0.3, 0.12); }
    else if (k === "run") { const h = s.h[a]; v.stage.burst(h[0], 0.1, h[1], 8, 1.8, ["#e8d6ae"], 0.16, 0.5, 2); v.play(h[0], h[1], "noise", 1400, 500, 0.18, 0.08); }
    else if (k === "end") (a ? [392, 523, 659, 784] : [330, 277, 220, 165]).forEach((f, i) => sound("triangle", f, f, 0.3, 0.16, i * 0.16));
  },
  result(s, v) {
    const order = s.h.map((_, i) => i).sort((a, b) => s.k[b][0] + s.k[b][2] * 5 - s.k[a][0] - s.k[a][2] * 5), min = Math.floor(s.time / 60);
    return {
      title: s.win ? "Die Burg steht" : "Überrannt", text: s.win ? `${s.herds} Herden überstanden. Das Urhorn sucht sich eine andere Suhle.` : `Nach ${min} Minuten in Herde ${s.herd} war keiner mehr übrig.`,
      rows: order.map((i) => ({ name: v.name(i), color: COLOR[v.lobby.seats[i]?.color ?? 7], value: `${s.k[i][0]} erlegt${s.k[i][2] ? `, ${s.k[i][2]} befreit` : ""}` })),
    };
  },
};

const pictures = new Map<string, HTMLCanvasElement>();
/** Kartenbild aus einer echten Karte */
function preview(key: string, style: string): HTMLCanvasElement | null {
  if (key !== "map") return null;
  let p = pictures.get(style); if (!p) { const l = buildLand(style, 4, 7), full = paintLand(l, MAPS[style]); pictures.set(style, (p = layer(120, 72, (g) => g.drawImage(full, (full.width - 120) / 2, (full.height - 72) / 2, 120, 72, 0, 0, 120, 72)))); }
  return layer(120, 72, (g) => g.drawImage(p!, 0, 0));
}
const view = new BurgView<S>(game), start = view.start.bind(view);
view.start = (i, l) => { game.map = MAPS[l.settings.map] ?? MAPS.savanne; start(i, l); };
runGame<S>({
  id: "nashornalarm", title: "Nashornalarm", right: "buttons", view, preview,
  how: [
    "<b>Gemeinsam:</b> In der Mitte liegt eine Suhle, aus der immer größere Nashörner kommen. Haltet alle Herden durch oder erlegt am Ende das Urhorn.",
    "<b>Einmauern:</b> Such dir eine Nische mit Goldader und mauere den Eingang zu. Ihr Siedler klettert über Mauern, Nashörner nicht.",
    "<b>Laufen:</b> Links den Daumen auflegen und ziehen, oder auf den Boden tippen. Ein Tipp auf einen Baum fällt ihn.",
    "<b>Bauen:</b> Baumenü öffnen, Gebäude wählen, Felder antippen. Mauern lassen sich als Linie ziehen.",
    "<b>Ausbauen:</b> Auf ein eigenes Gebäude tippen, oder „Bauen“ und dann „Ausbauen“. Nach der letzten Grundstufe wählst du einen von zwei Wegen mit fünf weiteren Stufen. Wer in der Nähe steht, repariert von selbst.",
    "<b>Gold und Holz</b> kommen aus Minen, Sägewerken und erlegten Nashörnern. Oben auf die Vorräte tippen, um etwas zu verschenken.",
    `<b>Gefangen:</b> Wer keine Herzen mehr hat, landet in der Suhle. Ein Mitspieler befreit dich im hellen Kreis daneben, oder du brichst mit viel Tippen selbst aus. Ist „endgültig raus“ eingestellt, kommt niemand mehr frei, die Burg lässt sich aber weiter ausbauen.`,
    "<b>Tastatur:</b> WASD laufen, Leertaste Baumenü, 1 bis 9 Gebäude, E Sprint, U ausbauen, Esc zurück.",
  ],
});
