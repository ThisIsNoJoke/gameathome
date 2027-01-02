// src/kit/burg/client/ui.ts — GEMEINSAM (Nashornalarm, Alte Mauern). Anzeigen, Baumenü, Auswahl, Forschen, Tauschen, Verschenken.
import { buzz, COLOR, esc, sound } from "../../client";
import { canPay, type Goods, GIFT, HEARTS, price, type Snap, TRADE } from "../world";
import type { BurgView } from "./view";

const ICON = [
  `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#c98a12"/><circle cx="12" cy="11" r="9" fill="#ffc93c"/><path d="M12 5.5v11M9 8.3h4.6a2 2 0 0 1 0 4H10a2 2 0 0 0 0 4h5" transform="translate(0 -.8)" fill="none" stroke="#a66b08" stroke-width="1.7"/></svg>`,
  `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8 17 3l4 3.5-13 5.5z" fill="#b67c45"/><path d="m8 12 13-5.5v8L8 20z" fill="#8a5a2e"/><ellipse cx="5.8" cy="14" rx="4" ry="6" fill="#e6be86"/><ellipse cx="5.8" cy="14" rx="2" ry="3.2" fill="none" stroke="#a8713c" stroke-width="1.3"/></svg>`,
  `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 16 3-8 7-4 7 5 1 8-6 4H7z" fill="#8c94a0"/><path d="m6 8 7-4 7 5-8 2z" fill="#c3cad4"/><path d="m12 11 8-2 1 8-6 4z" fill="#6c7480"/></svg>`,
];
const HAMMER = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.2 18.3 12 9.5l2.6 2.6-8.8 8.8a1.84 1.84 0 0 1-2.6-2.6zM10.5 6.2l3-3 4.2 1.2L21.5 8l-3.7 3.8-1.6-1.6-1.3 1.3-3.3-3.3.6-1z"/></svg>`;
const RUN = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 6 6 6-6 6M13 6l6 6-6 6"/></svg>`;
export const goods = (c: Goods, have?: Goods): string => c.map((v, i) => (v ? `<span class="good${have && have[i] < v ? " miss" : ""}">${ICON[i]}${v}</span>` : "")).join("") || `<span class="good">umsonst</span>`;
const LOCK = `<svg viewBox="0 0 24 24" width="13" fill="currentColor" aria-hidden="true"><path d="M6 10V8a6 6 0 0 1 12 0v2h1a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1zm3 0h6V8a3 3 0 0 0-6 0z"/></svg>`;
const num = (v: number) => v.toLocaleString("de", { maximumFractionDigits: 1 });

export class Panel<S extends Snap> {
  /** Zusätzliche Höhe der oberen Leiste, wenn sie umbricht */
  inset = 0;
  /** Was sich gerade ausbauen lässt und bezahlbar ist: je Gebäudeart das nächste */ ups: number[] = [];
  private tab: "new" | "up" = "new"; /** Ein Finger liegt auf einem Fenster: nicht neu zeichnen, sonst geht das Tippen ins Leere */ private held = false; private groups: Group[] = [];
  private readonly root = document.createElement("div"); private open = ""; private s: S | null = null; private readonly html = new Map<Element, string>(); private gone = 0; private tipUntil = 0; private tipText = "";
  private el<T extends HTMLElement>(q: string): T { return this.root.querySelector<T>(q)!; }
  constructor(private readonly v: BurgView<S>) {
    this.root.innerHTML = `<div class="hud b-top" hidden></div><div class="hud b-tip" hidden></div><div class="hud b-toast off"></div><div class="hud b-list" hidden></div>
      <div class="hud b-acts" hidden><button class="run" data-b="run">${RUN}<span>Sprint</span></button><button class="main" data-b="menu">${HAMMER}<span>Bauen</span><em hidden></em></button></div>
      <div class="hud b-mode" hidden></div><div class="hud b-grab" hidden><button data-b="grab"></button></div><section class="b-build" hidden aria-label="Bauen"></section><section class="b-sheet" hidden></section>`;
    document.body.append(this.root);
    // Die Seite sperrt Wischen während der Partie, in den Fenstern soll man aber blättern können
    for (const q of [".b-build", ".b-sheet"]) for (const t of ["touchmove", "pointerdown", "pointermove"]) this.el(q).addEventListener(t, (e) => e.stopPropagation(), { passive: true });
    this.root.addEventListener("pointerdown", (e) => { const b = (e.target as Element).closest<HTMLElement>("[data-b=run],[data-b=grab]"); if (!b) return; e.preventDefault(); if (b.dataset.b === "run") { v.send({ c: "run" }); buzz(12); } else if (b.dataset.c) { v.send({ c: b.dataset.c }); buzz(8); b.animate([{ scale: 0.97 }, { scale: 1 }], 90); } });
    this.root.addEventListener("pointerdown", () => { this.held = true; }, true); for (const t of ["pointerup", "pointercancel"]) window.addEventListener(t, () => setTimeout(() => { this.held = false; }, 80));
    this.root.addEventListener("click", (e) => {
      this.held = false;
      const b = (e.target as Element).closest<HTMLElement>("[data-b]"); if (!b) return;
      const d = b.dataset, n = Number(d.n); if (d.b === "run" || d.b === "grab") return; sound("triangle", 640, 700, 0.04, 0.04);
      if (d.b === "menu") this.menu(); else if (d.b === "close" || d.b === "cancel") this.cancel(); else if (d.b === "pick") this.key(n); else if (d.b === "tab") { this.tab = d.t === "up" ? "up" : "new"; this.el(".b-build").scrollTop = 0; this.show("build"); } else if (d.b === "look") { v.picked = n; this.show("pick"); } else if (d.b === "grow") v.send({ c: "up", id: n, ...(d.all ? { all: 1 } : {}) }); else if (d.b === "path") v.send({ c: "path", id: v.picked, k: n, ...(d.all ? { all: 1 } : {}) }); else if (d.b === "goods") this.show(this.open === "goods" ? "" : "goods");
      else if (d.b === "up") v.send({ c: "up", id: v.picked }); else if (d.b === "all") v.send({ c: "up", id: v.picked, all: 1 }); else if (d.b === "sell") { v.send({ c: "sell", id: v.picked }); this.cancel(); }
      else if (d.b === "tech") v.send({ c: "tech", n }); else if (d.b === "trade") v.send({ c: "trade", a: Number(d.a), b: n }); else if (d.b === "gift") { v.send({ c: "gift", to: Number(d.a), g: n }); this.toast("Verschenkt", `an ${v.name(Number(d.a))}`); }
    });
  }
  private set(q: string, html: string): boolean { const e = this.el(q); if (this.html.get(e) === html) return false; this.html.set(e, html); e.innerHTML = html; return true; }
  reset(): void { this.open = ""; this.show(""); this.tipText = ""; }
  hide(): void { for (const e of this.root.children) (e as HTMLElement).hidden = !e.classList.contains("b-toast"); this.open = ""; }
  toast(a: string, b = ""): void { const e = this.el(".b-toast"); this.set(".b-toast", `<p>${esc(a)}</p>${b ? `<small>${esc(b)}</small>` : ""}`); e.classList.remove("off"); clearTimeout(this.gone); this.gone = window.setTimeout(() => e.classList.add("off"), 2300); }
  menu(): void { this.v.placing = -1; this.tab = "new"; this.show(this.open === "build" ? "" : "build"); }
  cancel(): void { this.v.placing = -1; this.v.picked = 0; this.show(""); }
  key(n: number): void { const k = this.list()[n]; if (k === undefined || !this.open_(k)) return; this.v.choose(k); this.show(""); }
  placed(): void { const d = this.v.game.defs.builds[this.v.placing]; if (!d.shot || d.most) this.cancel(); }
  show(what: string): void { this.open = what; if (what !== "pick") this.v.picked = 0; if (this.s) this.update(this.s); }
  private list(): number[] { return this.v.game.defs.builds.flatMap((b, k) => (b.hidden || b.from ? [] : [k])); }
  /** Endgültig raus: bauen geht nicht mehr, ausbauen schon */
  private get gone_(): boolean { return this.s?.h[this.v.you]?.[5] === 2; }
  private mine(id: string): number { const { builds } = this.v.game.defs; return Object.values(this.s!.b).filter((b) => (builds[b[0]].id === id || builds[b[0]].from === id) && b[5] === this.v.you && b[7]).length; }
  private open_(k: number): boolean { const d = this.v.game.defs.builds[k]; return (!d.need || this.mine(d.need) > 0) && (!d.most || Object.values(this.s!.b).filter((b) => b[0] === k && b[5] === this.v.you).length < d.most) && !this.gone_; }

  update(s: S): void {
    this.s = s; this.group(s);
    const v = this.v, you = v.you, game = v.game, defs = game.defs, play = you >= 0 && !s.over, info = game.info(s, v), have = s.r[you], grab = play ? game.grab?.(s, v) ?? null : null;
    this.el(".b-top").hidden = s.over; if (s.over) this.el(".b-toast").classList.add("off");
    if (this.set(".b-top", (have ? `<button class="chip" data-b="goods" aria-label="Vorräte: tauschen und verschenken">${have.map((n, i) => `<span class="good">${ICON[i]}${n}</span>`).join("")}</button>` : "") + `<div class="chip"><span><b>${esc(info.title)}</b><small>${esc(info.text)}</small></span></div>` + (have ? `<div class="chip" aria-label="Herzen">${hearts(s.h[you][4])}</div>` : ""))) this.inset = Math.max(0, this.el(".b-top").offsetHeight - 42);
    this.el(".b-acts").hidden = !play || !!grab || v.placing >= 0 || !!this.open;
    this.el(".b-acts .run").hidden = this.gone_; this.el(".b-acts .main").classList.toggle("up", this.gone_); this.el(".b-acts .main span").textContent = this.gone_ ? "Ausbauen" : "Bauen"; const wait = you >= 0 ? s.h[you][8] : 0; this.set(".b-acts .run span", wait ? String(wait) : "Sprint"); this.el(".b-acts .run").classList.toggle("wait", wait > 0);
    const more = this.el(".b-acts .main em"); more.hidden = !this.ups.length; more.textContent = String(this.ups.length);
    this.el(".b-grab").hidden = !grab; if (grab) { const b = this.el(".b-grab button"); b.dataset.c = grab.c; this.set(".b-grab button", `${esc(grab.text)}<i style="width:${Math.round(grab.done * 100)}%"></i>`); if (this.open || v.placing >= 0) { v.placing = -1; this.open = ""; } }
    // Hinweis: bleibt ein paar Sekunden, dann stört er nicht weiter
    const tip = play && !grab ? game.tip(s, v) : ""; if (tip !== this.tipText) { this.tipText = tip; this.tipUntil = performance.now() + 14_000; this.set(".b-tip", tip ? `<p>${esc(tip)}</p>` : ""); } this.el(".b-tip").hidden = !tip || performance.now() > this.tipUntil || !!this.open || v.placing >= 0;
    const list = this.el(".b-list"); list.hidden = you >= 0; if (you < 0) this.set(".b-list", s.h.map((h, i) => `<div class="${h[5] ? "out" : ""}"><span class="dot" style="background:${COLOR[v.lobby.seats[i]?.color ?? 7]}"></span><span>${esc(v.name(i))}</span><small>${s.k[i][0]} erlegt</small></div>`).join(""));
    const mode = this.el(".b-mode"); mode.hidden = !(play && v.placing >= 0 && !this.open); if (!mode.hidden) { const d = defs.builds[v.placing], line = d.size === 1 && !d.shot && !d.lure; this.set(".b-mode", `<div><b>${esc(d.name)}</b>${goods(price(d, 0, this.factor(v.placing, 0))!, have)} ${line ? "Felder antippen oder Linie ziehen" : d.vein ? "Goldader antippen" : d.socket ? "Ruine antippen" : "Feld antippen"}</div><button data-b="cancel">Fertig</button>`); }
    this.build(play); this.sheet(play);
  }
  private factor(k: number, lv: number, x = -1, y = -1): number { const m = this.s!.h[this.v.you]; return this.v.game.cost?.(this.s!, this.v, k, lv, x < 0 ? Math.floor(m[0]) : x, y < 0 ? Math.floor(m[1]) : y) ?? 1; }
  /** Eigene Gebäude nach Art, jeweils mit dem, das als nächstes ausgebaut werden sollte: niedrigste Stufe, dann das nächste am Siedler */
  private group(s: S): void {
    const v = this.v, me = s.h[v.you], have = s.r[v.you], all = new Map<number, Group>(); this.groups = []; this.ups = []; if (!me || v.you < 0) return;
    const far = (id: number) => Math.hypot(s.b[id][1] - me[0], s.b[id][2] - me[1]);
    for (const key in s.b) {
      const id = Number(key), b = s.b[id], d = v.game.defs.builds[b[0]]; if (b[5] !== v.you || !b[7]) continue;
      const g = all.get(b[0]) ?? { k: b[0], n: 0, id: 0, lv: 0, same: 0, busy: 0, any: id, cost: null, path: 0 }; all.set(b[0], g); g.n++; if (b[3] > s.b[g.any][3]) g.any = id;
      if (b[6] < 100) { g.busy++; continue; } if (!d.cost[b[3] + 1]) { if (d.into && (!g.path || far(id) < far(g.path))) g.path = id; continue; }
      if (!g.id || b[3] < g.lv) { g.id = id; g.lv = b[3]; g.same = 1; } else if (b[3] === g.lv) { g.same++; if (far(id) < far(g.id)) g.id = id; }
    }
    for (const g of all.values()) { if (g.id) { const b = s.b[g.id]; g.path = 0; g.cost = price(v.game.defs.builds[g.k], g.lv + 1, this.factor(g.k, g.lv + 1, b[1], b[2])); if (g.cost && canPay(have, g.cost)) this.ups.push(g.id); } else if (g.path && this.ways(g.k, g.path).some(([, c]) => canPay(have, c))) this.ups.push(g.path); this.groups.push(g); }
    this.groups.sort((a, b) => a.k - b.k); // feste Reihenfolge, damit der nächste Tipp nicht das Falsche trifft
  }
  /** Ausbaupfade eines Gebäudes mit ihren Preisen */
  private ways(k: number, id: number): [number, Goods][] { const { builds } = this.v.game.defs, b = this.s!.b[id]; return (builds[k].into ?? []).map((w) => { const n = builds.findIndex((q) => q.id === w); return [n, price(builds[n], 0, this.factor(n, 0, b[1], b[2]))!]; }); }
  private build(play: boolean): void {
    const e = this.el(".b-build"); e.hidden = !play || this.open !== "build"; if (e.hidden || this.held) return;
    const v = this.v, defs = v.game.defs, have = this.s!.r[v.you], now = this.gone_ ? "up" : this.tab, tab = (t: string, name: string, n: number) => `<button data-b="tab" data-t="${t}" aria-pressed="${now === t}">${name}${n ? `<em>${n}</em>` : ""}</button>`, scroll = e.scrollTop;
    const head = `<header><div class="b-tabs">${this.gone_ ? "" : tab("new", "Neu bauen", 0)}${tab("up", "Ausbauen", this.ups.length)}</div><button data-b="close" aria-label="Schließen">×</button></header>`;
    let html = "";
    if (now === "new") {
      let can = 0;
      const cards = this.list().map((k, n) => {
        const d = defs.builds[k], c = price(d, 0, this.factor(k, 0))!, ok = this.open_(k), pay = canPay(have, c), need = d.need && !this.mine(d.need) ? defs.builds.find((b) => b.id === d.need)! : null; if (ok && pay) can++;
        const foot = need ? `<small>${LOCK}erst ${esc(need.name)} bauen</small>` : ok ? goods(c, have) : `<small>${(d.most ?? 1) > 1 ? `alle ${d.most} gebaut` : "hast du schon"}</small>`;
        return `<button data-b="pick" data-n="${n}" data-i="${k}-0" class="${ok && pay ? "can" : "no"}"${ok ? "" : " disabled"} title="${esc(d.text)}"><kbd>${n < 10 ? (n + 1) % 10 : ""}</kbd><span><b>${esc(d.name)}</b>${d.short ? `<small>${esc(d.short)}</small>` : ""}<span class="price">${foot}</span></span></button>`;
      }).join("");
      html = `${head}<p class="b-hint">${can ? `<i></i>Umrandet: kannst du jetzt bauen` : "Dafür reicht es gerade nicht. Was fehlt, ist rot."}</p><div class="b-grid">${cards}</div>`;
    } else {
      const rows = this.groups.map((g) => {
        const d = defs.builds[g.k], name = `${esc(d.name)}${g.n > 1 ? ` <small>×${g.n}</small>` : ""}`;
        if (g.path) { const b = this.s!.b[g.path], ways = this.ways(g.k, g.path), pay = ways.some(([, c]) => canPay(have, c)); return `<li class="${pay ? "can" : ""}"><button class="look" data-b="look" data-n="${g.path}" data-i="${g.k}-${b[3]}" aria-label="${esc(d.name)} ansehen"></button><span><b>${name}</b><small>Wird zu ${ways.map(([k]) => esc(defs.builds[k].name)).join(" oder ")}</small></span><span class="do"><button class="yes" data-b="look" data-n="${g.path}">Weg wählen</button></span></li>`; }
        if (!g.id || !g.cost) { const b = this.s!.b[g.any]; return `<li class="off"><button class="look" data-b="look" data-n="${g.any}" data-i="${g.k}-${b[3]}" aria-label="${esc(d.name)} ansehen"></button><span><b>${name}</b><small>${g.busy ? "wird gerade ausgebaut" : d.hp.length > 1 ? `Stufe ${b[3] + 1}, höchste Stufe` : "hat nur eine Stufe"}</small></span></li>`; }
        const pay = canPay(have, g.cost), gain = this.stats(g.k, g.lv).filter((q) => q[2] !== undefined && q[2] !== q[1]), [what, a, n, unit] = gain.find((q) => q[0] !== "Haltbarkeit" && q[0] !== "Reichweite") ?? gain[0] ?? ["", 0, 0, ""];
        return `<li class="${pay ? "can" : ""}"><button class="look" data-b="look" data-n="${g.id}" data-i="${g.k}-${g.lv},${g.k}-${g.lv + 1}" aria-label="${esc(d.name)} ansehen"></button><span><b>${name}</b><small>Stufe ${g.lv + 1} → ${g.lv + 2}${g.same < g.n ? ` (${g.same} davon)` : ""}</small><small class="gain">${what} ${num(a!)} → ${num(n!)}${unit}</small></span><span class="do"><button class="yes" data-b="grow" data-n="${g.id}"${pay ? "" : " disabled"} aria-label="${esc(d.name)} ausbauen"><span>Ausbauen</span>${goods(g.cost, have)}</button>${g.same > 1 ? `<button data-b="grow" data-all="1" data-n="${g.id}"${pay ? "" : " disabled"}>Alle ${g.same} ausbauen</button>` : ""}</span></li>`;
      }).join("");
      html = `${head}<p class="b-hint">${rows ? "Mit dem Preis baust du eins aus, und zwar das nächste bei dir. Auch Antippen in der Burg geht." : "Hier steht alles, was du gebaut hast. Bau zuerst etwas."}</p><ul class="b-grow">${rows}</ul>`;
    }
    if (this.set(".b-build", html)) { for (const b of e.querySelectorAll<HTMLElement>("[data-i]")) b.prepend(...b.dataset.i!.split(",").map((q) => { const [k, l] = q.split("-").map(Number); return copy(v.icon(k, l)); })); e.scrollTop = scroll; }
  }
  /** Werte einer Stufe und der nächsten: Name, jetzt, danach, Einheit */
  private stats(k: number, lv: number): [string, number | undefined, number | undefined, string][] {
    const d = this.v.game.defs.builds[k], next = !!d.cost[lv + 1], of = (name: string, f: (l: number) => number | undefined, unit = ""): [string, number | undefined, number | undefined, string] => [name, f(lv), next ? f(lv + 1) : undefined, unit];
    return [of("Haltbarkeit", (l) => d.hp[l]), of("Schaden", (l) => d.shot?.[l].dmg), of("Reichweite", (l) => d.shot?.[l].range), of(this.v.game.burn ?? "Gift je Sekunde", (l) => { const q = d.shot?.[l].burn?.[0]; return q && Math.round(q); }), of("Schüsse je Sekunde", (l) => d.shot && Math.round(10 / d.shot[l].every) / 10), of("Ziele zugleich", (l) => d.shot?.[l].multi), of("Springt weiter auf", (l) => d.shot?.[l].chain), of("Umkreis", (l) => d.shot?.[l].splash && Math.round(d.shot[l].splash! * 10) / 10), of("Betäubt", (l) => d.shot?.[l].stun && Math.round(d.shot[l].stun! * 10) / 10, " s"), of("Bremst um", (l) => { const q = d.shot?.[l].slow?.[0]; return q === undefined ? undefined : Math.round((1 - q) * 100); }, " %"), ...this.v.game.defs.goods.map((g, n) => of(`${g} je Sekunde`, (l) => d.make?.[l][n] || undefined)), of(`${this.v.game.defs.goods[d.take?.good ?? 1]} je Sekunde`, (l) => d.take?.rate[l]), of("Flickt je Sekunde", (l) => (d.mend ? d.mend.share[l] * 100 : undefined), " %"), of("Türme: Schaden +", (l) => d.aura?.dmg && Math.round(d.aura.dmg[l] * 100), " %"), of("Türme: Tempo +", (l) => d.aura?.rate && Math.round(d.aura.rate[l] * 100), " %"), of("Türme: Reichweite +", (l) => d.aura?.range && Math.round(d.aura.range[l] * 100), " %"), of("Stacheln", (l) => d.thorns?.[l]), of("Türme schneller um", (l) => (d.drill ? Math.round((d.drill[l] - 1) * 100) : undefined), " %")];
  }
  private sheet(play: boolean): void {
    const e = this.el(".b-sheet"), v = this.v, s = this.s!, defs = v.game.defs; e.hidden = !play || (this.open !== "goods" && !(this.open === "pick" && v.picked)); if (e.hidden || this.held) return;
    const have = s.r[v.you], lab = v.game.lab(s, v), top = (t: string) => `<header><h2>${t}</h2><button data-b="close" aria-label="Schließen">×</button></header>`, scroll = e.scrollTop;
    const trade = () => `<ul>${defs.goods.flatMap((a, i) => defs.goods.map((b, j) => (i === j ? "" : `<li><span>${TRADE[0]} ${a} gegen ${TRADE[1]} ${b}</span><button data-b="trade" data-a="${i}" data-n="${j}"${lab && have[i] >= TRADE[0] ? "" : " disabled"}>Tauschen</button></li>`))).join("")}</ul>`;
    if (this.open === "goods") {
      const gift = v.lobby.seats.map((q, i) => (i === v.you ? "" : `<li><span><b>${esc(q.name)}</b>${s.r[i].map((n, g) => `${n} ${defs.goods[g]}`).join(", ")}</span>${defs.goods.map((_, g) => `<button data-b="gift" data-a="${i}" data-n="${g}" aria-label="${GIFT} ${defs.goods[g]} schenken"${have[g] > 0 ? "" : " disabled"}>${ICON[g].replace("<svg", '<svg width="20"')}</button>`).join("")}</li>`)).join("");
      if (this.set(".b-sheet", `${top("Vorräte")}<p>${GIFT} verschenken: auf den Rohstoff tippen.</p><ul>${gift}</ul><p style="margin-top:12px">${lab ? "Tauschen" : "Tauschen geht, sobald du eine Werkstatt hast."}</p>${lab ? trade() : ""}`)) e.scrollTop = scroll; return;
    }
    const b = s.b[v.picked]; if (!b) return;
    const d = defs.builds[b[0]], lv = b[3], own = b[5] === v.you, next = d.cost[lv + 1] ? price(d, lv + 1, this.factor(b[0], lv + 1, b[1], b[2]))! : null, same = own ? Object.values(s.b).filter((q) => q[0] === b[0] && q[5] === v.you && q[3] <= lv).length : 0;
    const stats = this.stats(b[0], lv).map(([name, a, n, unit]) => (a === undefined ? "" : `<span>${name} ${num(a)}${unit}${n !== undefined && n !== a ? ` <i>→ ${num(n)}${unit}</i>` : ""}</span>`)).join("");
    const techs = own && lab && (d.id === "shop" || v.game.note?.(s, v, v.picked) === "lab") ? `${v.game.study?.(s, v) ? `<p style="margin-top:12px">${esc(v.game.study(s, v))}</p>` : ""}<ul>${defs.techs.map((t, n) => { const l = s.tech[v.you][n], c = t.cost[l]; return `<li><span><b>${esc(t.name)} ${l}/${t.cost.length}</b>${esc(t.text)}</span>${c ? `<button data-b="tech" data-n="${n}"${canPay(have, c) ? "" : " disabled"}>${goods(c, have)}</button>` : "<small>fertig</small>"}</li>`; }).join("")}</ul><p style="margin-top:12px">Tauschen</p>${trade()}` : "", note = v.game.note?.(s, v, v.picked) ?? "";
    const last = own && !next, chips = (k: number) => this.stats(k, 0).filter((q) => q[1] !== undefined).map(([name, a, , unit]) => `<span>${name} ${num(a!)}${unit}</span>`).join("");
    const paths = !d.into || !own ? "" : last ? `<p class="b-fork">${b[6] < 100 ? `Im Bau, ${b[6]} %` : "Wähl einen Weg. Danach gibt es kein Zurück, aber fünf weitere Stufen."}</p><div class="b-ways">${this.ways(b[0], v.picked).map(([k, c]) => { const q = defs.builds[k], pay = canPay(have, c) && b[6] >= 100, n = Object.values(s.b).filter((o) => o[0] === b[0] && o[5] === v.you && !d.cost[o[3] + 1] && o[6] >= 100).length; return `<article data-w="${k}-0"><div><b>${esc(q.name)}</b><p>${esc(q.text)}</p></div><div class="stats">${chips(k)}</div><button class="yes" data-b="path" data-n="${k}"${pay ? "" : " disabled"}>Wählen ${goods(c, have)}</button>${n > 1 ? `<button data-b="path" data-all="1" data-n="${k}"${pay ? "" : " disabled"}>Für alle ${n}</button>` : ""}</article>`; }).join("")}</div>` : `<p class="b-fork">Nach Stufe ${d.hp.length} wählst du: <b>${d.into.map((w) => esc(defs.builds.find((q) => q.id === w)!.name)).join("</b> oder <b>")}</b>.</p>`;
    const html = `${top(`${esc(d.name)}${d.hp.length > 1 ? ` <small>Stufe ${lv + 1} von ${d.hp.length}</small>` : ""}`)}<p>${esc(d.text)}${note && note !== "lab" ? ` ${esc(note)}.` : ""}${b[8] ? " Die Ader ist fast leer und bringt nur noch ein Drittel." : ""}${own ? "" : ` Gehört ${esc(v.name(b[5]))}.`}</p>${d.hp.length > 1 ? `<div class="steps">${d.hp.map((_, i) => `<figure data-l="${i}"${i === lv ? ' class="on"' : i < lv ? ' class="done"' : ""}><figcaption>${i + 1}</figcaption></figure>`).join("")}</div>` : ""}<div class="stats">${stats}</div>${paths}${own ? `<div class="row">${next ? `<button class="yes" data-b="up"${b[6] < 100 || !canPay(have, next) ? " disabled" : ""}>${b[6] < 100 ? `Im Bau, ${b[6]} %` : `Ausbauen ${goods(next, have)}`}</button>${same > 1 ? `<button data-b="all"${canPay(have, next) ? "" : " disabled"}>Alle ${same} ausbauen</button>` : ""}` : d.hp.length > 1 && !d.into ? `<button disabled>${b[6] < 100 ? `Im Bau, ${b[6]} %` : "Höchste Stufe"}</button>` : ""}${d.socket ? "" : `<button data-b="sell">Abreißen</button>`}</div>` : ""}${techs}`;
    if (this.set(".b-sheet", html)) { for (const q of e.querySelectorAll<HTMLElement>(".steps [data-l]")) q.prepend(copy(v.icon(b[0], Number(q.dataset.l)))); for (const q of e.querySelectorAll<HTMLElement>(".b-ways [data-w]")) q.prepend(copy(v.icon(Number(q.dataset.w!.split("-")[0]), 4))); e.scrollTop = scroll; }
  }
}
type Group = { k: number; n: number; /** Dieses ausbauen, 0 = keins */ id: number; lv: number; /** So viele auf derselben Stufe */ same: number; busy: number; /** Irgendeins davon, das beste */ any: number; cost: Goods | null; /** Ausgewachsen, hier lässt sich ein Ausbaupfad wählen */ path: number };
const copy = (c: HTMLCanvasElement): HTMLCanvasElement => { const o = document.createElement("canvas"); o.width = c.width; o.height = c.height; o.getContext("2d")!.drawImage(c, 0, 0); return o; };
const hearts = (n: number): string => Array.from({ length: HEARTS }, (_, i) => `<svg viewBox="0 0 24 24" width="19" aria-hidden="true"><path d="M12 21 3.5 12.4a5.4 5.4 0 0 1 8.5-6.5 5.4 5.4 0 0 1 8.5 6.5z" fill="${n >= i + 0.95 ? "#ff5470" : n > i + 0.3 ? "#b0505f" : "#0006"}" stroke="#0007" stroke-width="1.5"/></svg>`).join("");
