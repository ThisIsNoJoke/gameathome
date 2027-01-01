// client/shop.ts — Werft: Knopf mit Gold, drei Reiter mit kurzen Karten, Einzelheiten im Info-Fenster. Einkaufen geht im Hafen und während man versenkt ist.
import { buzz, sound } from "../../../kit/client";
import { ABILITIES, GEAR, gearName, gearPrice, gearStats, gearValue, HULL_REPAIR, hullOpen, HULLS, hullPrice, MAX_LEVEL, PATHS, TOWER_LEVELS, towerStats, wayOf } from "../defs";
import type { HeroView } from "../engine";
import { portrait } from "./art";
import { COIN, GEAR_COLOR, GEAR_ICON } from "./icons";

const TABS = ["Schiff", "Waffen", "Ausbau", "Türme"], YARD = 3;
/** Turm des eigenen Teams. hp in Prozent */
export type Tower = { k: number; x: number; y: number; hp: number; level: number };
const comma = (v: number, n = 1) => v.toLocaleString("de", { maximumFractionDigits: n });

export class Shop {
  private tab = 0;
  /** Offenes Info-Fenster: "g3" = Teil 3, "h5" = Schiff 5, "t2" = Turm 2 */
  private about = "";
  private sheet = ""; private bar = "";
  private readonly button = document.createElement("button");
  private readonly panel = document.createElement("section");
  private html = "";
  private me: HeroView | null = null;
  private timer = 0;
  private towers: Tower[] = []; private color = "#fff";
  private sea = { w: 1, h: 1, paint: (): string => "", done: false };
  private seen = false; // kleiner Hinweis, bis man die Werft einmal geöffnet hat

  constructor(private readonly send: (m: object) => void) {
    this.button.id = "shopBtn"; this.button.hidden = true;
    this.button.innerHTML = `<span class="gold">${COIN}<b></b></span><span class="label">Ausrüsten</span>`;
    this.panel.id = "shop"; this.panel.hidden = true; this.panel.setAttribute("aria-label", "Werft");
    this.panel.innerHTML = `<header><h2>Werft</h2><span class="gold">${COIN}<b></b></span><button data-shop="close">Ablegen</button></header><p class="where" role="status"></p><ul class="slots" aria-label="An Bord"></ul><nav></nav><div class="body"></div><div class="info" hidden></div>`;
    // Erst einhängen, wenn der Baukasten die Seite aufgebaut hat
    queueMicrotask(() => document.body.append(this.button, this.panel));
    this.button.onclick = () => this.toggle(this.panel.hidden);
    this.panel.addEventListener("click", (e) => {
      const el = (e.target as Element).closest<HTMLElement>("[data-shop]");
      if (!el) return;
      const k = el.dataset.shop!, n = Number(el.dataset.n);
      if (k === "close") return this.toggle(false);
      if (k === "home") { this.send({ t: "in", x: 0, y: 0, b: 1 }); return this.toggle(false); }
      if (k === "tab") { this.tab = n; this.about = ""; this.fill(); this.panel.querySelector(".body")!.scrollTop = 0; return; }
      if (k === "info") { this.about = this.about === el.dataset.v ? "" : el.dataset.v!; return this.fill(); }
      this.send({ t: "in", [k]: n, ...(el.dataset.way ? { way: Number(el.dataset.way) } : {}) });
      if (k !== "gear") this.about = "";
    });
    // Der Baukasten sperrt Wischen und wertet Mausklicks als Steuerung: hier drin nicht
    for (const el of [this.panel, this.button]) for (const t of ["touchmove", "pointerdown", "pointermove"]) el.addEventListener(t, (e) => e.stopPropagation(), { passive: true });
    window.addEventListener("keydown", (e) => {
      if (e.repeat || this.button.hidden || document.activeElement instanceof HTMLInputElement) return;
      if (e.code === "KeyQ") this.toggle(this.panel.hidden);
      if (e.code === "Escape") { if (this.about) { this.about = ""; this.fill(); } else this.toggle(false); }
    });
  }

  /** Neue Karte. paint malt sie erst, wenn jemand die Türme ansieht */
  yard(w: number, h: number, paint: () => string): void { this.sea = { w, h, paint, done: false }; this.html = ""; }
  get isOpen(): boolean { return !this.panel.hidden; }
  toggle(open: boolean): void { if (open && !this.me) return; this.about = ""; if (open) { this.seen = true; this.fill(); } this.panel.hidden = !open; document.body.classList.toggle("shopping", open); }
  hide(): void { this.me = null; this.button.hidden = true; this.toggle(false); }

  update(me: HeroView, towers: Tower[], color: string): void {
    this.me = me; this.towers = towers; this.color = color; this.button.hidden = false;
    for (const b of [this.button.querySelector("b")!, this.panel.querySelector("header b")!]) if (b.textContent !== String(me.au)) b.textContent = String(me.au);
    this.button.classList.toggle("dock", !!me.dk);
    this.button.classList.toggle("hint", !this.seen && !!me.dk);
    if (this.isOpen) this.fill();
  }
  say(text: string, good = false): void {
    if (!this.isOpen) return;
    const p = this.panel.querySelector<HTMLElement>(".where")!;
    p.textContent = text; p.className = `where ${good ? "good" : "bad"}`;
    clearTimeout(this.timer); this.timer = window.setTimeout(() => { this.timer = 0; this.where(); }, 1600);
    if (good) { buzz(20); sound("square", 520, 980, 0.12, 0.07); } else buzz([20, 30, 20]);
  }
  private where(): void {
    if (this.timer) return;
    const me = this.me!, p = this.panel.querySelector<HTMLElement>(".where")!;
    const t = !me.on ? `Versenkt. Zurück in ${me.bk} s, nutz die Zeit zum Einkaufen.` : me.dk ? "Im Hafen wird dein Schiff auch repariert." : "";
    p.className = "where";
    if (t) { if (p.textContent !== t) p.textContent = t; } else if (!p.querySelector("button")) p.innerHTML = `Einkaufen geht nur im Hafen. <button data-shop="home">Zum Hafen</button>`;
  }

  /** Nur neu bauen, wenn sich etwas geändert hat, sonst gehen Tipper verloren */
  private fill(): void {
    const me = this.me!, hull = HULLS[me.hl];
    this.where();
    const bar = `${Array.from({ length: hull.slots }, (_, k) => { const z = me.sl[k]; if (z === undefined) return `<li class="free" aria-label="Freier Platz"></li>`; const g = Math.floor(z / 10); return `<li><button data-shop="info" data-v="g${g}" aria-label="${gearName(g, z % 10)}">${icon(g)}${dots(z % 10)}</button></li>`; }).join("")}
      |${TABS.map((t, k) => `<button data-shop="tab" data-n="${k}" aria-pressed="${k === this.tab}">${t}</button>`).join("")}`;
    if (bar !== this.bar) { this.bar = bar; const [slots, tabs] = bar.split("|"); this.panel.querySelector(".slots")!.innerHTML = slots; this.panel.querySelector("nav")!.innerHTML = tabs; }
    const html = this.tab === YARD ? this.chart(me) : this.tab === 0 ? this.tree(me) : `<div class="items">${GEAR.map((q, g) => (!!q.gun === (this.tab === 1) ? this.card(me, g) : "")).join("")}</div>`;
    if (html !== this.html) { this.html = html; this.panel.querySelector(".body")!.innerHTML = html; }
    const n = Number(this.about.slice(1)), sheet = !this.about ? "" : this.about[0] === "g" ? this.gear(me, n) : this.about[0] === "t" ? this.tower(me, n) : this.ship(me, n), box = this.panel.querySelector<HTMLElement>(".info")!;
    if (sheet !== this.sheet) { this.sheet = sheet; box.innerHTML = sheet; box.hidden = !sheet; }
  }

  private card(me: HeroView, g: number): string {
    const l = level(me, g), full = me.sl.length >= HULLS[me.hl].slots, master = l === MAX_LEVEL, done = l > MAX_LEVEL, p = gearPrice(g, l + 1), way = wayOf(g, l);
    const off = !done && (me.au < p || (!l && full) || !me.dk);
    // Vor der Meisterstufe muss man wählen, das geht im Info-Fenster
    const act = done || master ? `data-shop="info" data-v="g${g}"` : `data-shop="gear" data-n="${g}"`;
    return `<div class="item ${off ? "off" : ""} ${l ? "own" : ""}"><button class="buy" ${act}>${icon(g)}<b>${gearName(g, l)}</b><small>${master ? "Meisterstufe wählen" : way ? "Fertig ausgebaut" : GEAR[g].text}</small>${l ? dots(l) : "<span></span>"}${done ? "" : price(p)}</button>${more(`g${g}`, GEAR[g].name)}</div>`;
  }
  /** Türme des Teams auf einer kleinen Karte, darunter zum Ausbauen. Die Nummern gehören zusammen */
  private chart(me: HeroView): string {
    if (!this.sea.done) { this.sea.done = true; this.panel.style.setProperty("--sea", `url(${this.sea.paint()})`); }
    const spots = this.towers.map((t, n) => `<button data-shop="info" data-v="t${n}" class="${t.hp ? "" : "fallen"}" style="left:${(t.x / this.sea.w) * 100}%;top:${(t.y / this.sea.h) * 100}%" aria-label="Turm ${n + 1}"><i style="background:${t.hp ? this.color : "#6f6d68"}">${n + 1}</i></button>`).join("");
    return `<p class="hint">Ausgebaute Türme halten mehr aus, schießen härter und weiter. Das nützt dem ganzen Team.</p><div class="yard" style="aspect-ratio:${this.sea.w}/${this.sea.h}">${spots}</div><div class="items">${this.towers.map((t, n) => {
      const next = TOWER_LEVELS[t.level], can = !!t.hp && !!next;
      return `<div class="item ${can && me.au >= next.price && me.dk ? "" : "off"} ${t.level > 1 && t.hp ? "own" : ""}"><button class="buy" ${can ? `data-shop="tower" data-n="${t.k}"` : `data-shop="info" data-v="t${n}"`}><i class="ico num" style="background:${t.hp ? this.color : "#6f6d68"}">${n + 1}</i><b>Turm ${n + 1}</b><small>${!t.hp ? "Gefallen" : `Mauer ${Math.ceil(t.hp / 5) * 5} %`}</small>${steps(t.level)}${can ? price(next.price) : ""}</button>${more(`t${n}`, `Turm ${n + 1}`)}</div>`;
    }).join("")}</div>`;
  }
  private tower(me: HeroView, n: number): string {
    const t = this.towers[n];
    if (!t) return "";
    const next = TOWER_LEVELS[t.level], a = towerStats(t.level), b = next && towerStats(t.level + 1);
    const row = (name: string, f: (q: typeof a) => number) => `<tr><th>${name}</th><td>${comma(f(a))}</td><td>${b ? `→ ${comma(f(b))}` : ""}</td></tr>`;
    return this.frame(`Turm ${n + 1} ${steps(t.level)}`, t.hp ? "Der Ausbau bleibt bis zum Ende der Partie. Die neue Mauer kommt sofort dazu, das hilft auch einem angeschlagenen Turm." : "Dieser Turm ist gefallen.",
      `<table>${row("Mauer", (q) => q.hp)}${row("Schaden", (q) => q.damage)}${row("Reichweite", (q) => q.range)}</table><footer>${t.hp && next ? `<button class="go2 ${me.au < next.price || !me.dk ? "off" : ""}" data-shop="tower" data-n="${t.k}">Ausbauen ${price(next.price)}</button>` : ""}</footer>`);
  }
  /** Je Weg eine Zeile: Grundschiff, dahinter die zwei Varianten */
  private tree(me: HeroView): string {
    const node = (n: number) => {
      const h = HULLS[n], now = n === me.hl, open = hullOpen(me.hl, n), p = hullPrice(me.hl, n), off = !now && (!open || me.au < p || !me.dk || me.sl.length > h.slots);
      return `<div class="item ship ${off ? "off" : ""} ${now ? "own" : ""}"><button class="buy" ${open ? `data-shop="hull" data-n="${n}"` : `data-shop="info" data-v="h${n}"`}><img src="${portrait(n)}" alt="" width="92" height="52"><b>${h.name}</b><small>${h.text}</small>${now ? `<span class="price">Dein Schiff</span>` : open ? price(p) : `<span class="price">nach ${HULLS[h.from]?.name ?? ""}</span>`}</button>${more(`h${n}`, h.name)}</div>`;
    };
    return `${me.hl ? "" : `<p class="hint">Du fährst die Schaluppe. Wähl einen Weg, später gibt es je zwei Varianten.</p>`}${PATHS.map((p, k) => {
      const first = HULLS.findIndex((h) => h.path === k && h.from === 0);
      return `<section class="way"><h3>${p.name}<small>${p.text}</small></h3><div class="tree">${node(first)}<div class="twigs">${HULLS.map((h, n) => (h.from === first ? node(n) : "")).join("")}</div></div></section>`;
    }).join("")}`;
  }

  private frame(title: string, text: string, body: string): string { return `<header><b>${title}</b><button data-shop="info" data-v="${this.about}" aria-label="Schließen">✕</button></header><p>${text}</p>${body}`; }
  private gear(me: HeroView, g: number): string {
    const q = GEAR[g], l = level(me, g), slot = me.sl.findIndex((z) => Math.floor(z / 10) === g), full = !l && me.sl.length >= HULLS[me.hl].slots;
    const buy = (to: number, label: string, extra = "") => `<button class="go2 ${me.au < gearPrice(g, to) || !me.dk || full ? "off" : ""}" data-shop="gear" data-n="${g}" ${extra}>${label}${price(gearPrice(g, to))}</button>`;
    const now = gearStats(g, Math.max(1, l)), next = l && l < MAX_LEVEL ? gearStats(g, l + 1) : null, rows: [string, string, string][] = [];
    const row = (name: string, f: (s: typeof now) => number | undefined, show: (v: number) => string) => { const a = f(now), b = next && f(next); if (a) rows.push([name, show(a), b && show(b) !== show(a) ? show(b) : ""]); };
    const plus = (v: number) => `+${comma(v * 100, 0)} %`;
    row("Schaden", (s) => s.gun?.damage, (v) => comma(v, 0)); row("Schüsse je Sekunde", (s) => s.gun && 1 / s.gun.reload, (v) => comma(v, 1)); row("Reichweite", (s) => s.gun?.range, (v) => comma(v));
    row("Umkreis", (s) => s.gun?.splash, (v) => comma(v)); row("Bremst", (s) => s.gun?.slow, (v) => `${comma(v)} s`); row("Zieht heran", (s) => s.gun?.pull, (v) => comma(v)); row("Springt auf", (s) => s.gun?.chain, (v) => `${v} weitere`); row("Gegen Mauern", (s) => s.gun?.siege, (v) => `× ${comma(v)}`);
    row("Rumpf", (s) => s.hp, (v) => `+${comma(v, 0)}`); row("Tempo", (s) => s.speed, plus); row("Reparatur", (s) => s.repair, (v) => `${comma(v, 0)} je s`); row("Alle Waffen: Reichweite", (s) => s.range, plus); row("Alle Waffen: Ladetempo", (s) => s.rate, plus);
    const table = `<table>${rows.map(([n, a, b]) => `<tr><th>${n}</th><td>${a}</td><td>${b ? `→ ${b}` : ""}</td></tr>`).join("")}</table>`;
    const ways = `<h4>${l < MAX_LEVEL ? "Nach Stufe 3 wählst du eine Meisterstufe" : l === MAX_LEVEL ? "Wähl deine Meisterstufe" : "Meisterstufe"}</h4><div class="ways">${q.ways.map((w, k) => { const has = l === MAX_LEVEL + 1 + k; return `<div class="${has ? "own" : l > MAX_LEVEL ? "off" : ""}"><b>${w.name}</b><small>${w.text}</small>${l === MAX_LEVEL ? buy(l + 1, "Nehmen ", `data-way="${k}"`) : ""}</div>`; }).join("")}</div>`;
    return this.frame(`${icon(g)}${gearName(g, l)} ${l ? dots(l) : ""}`, q.info, `${table}${ways}<footer>${slot >= 0 ? `<button data-shop="sell" data-n="${slot}">Verkaufen +${gearValue(g, l)}</button>` : ""}${l < MAX_LEVEL ? buy(l + 1, l ? "Verbessern " : full ? "Kein Platz " : "Einbauen ") : ""}</footer>`);
  }
  private ship(me: HeroView, n: number): string {
    const h = HULLS[n], o = HULLS[me.hl], a = ABILITIES[h.ability], open = hullOpen(me.hl, n), p = hullPrice(me.hl, n);
    // Balken zeigen das Schiff im Vergleich zum besten, der Strich das eigene
    const row = (name: string, f: (q: typeof h) => number, show = (v: number) => comma(v)) => { const most = Math.max(...HULLS.map(f)), d = f(h) - f(o); return `<tr><th>${name}</th><td class="bar"><i style="width:${(f(h) / most) * 100}%"></i><u style="left:${(f(o) / most) * 100}%"></u></td><td class="${d > 0 ? "up" : d < 0 ? "down" : ""}">${show(f(h))}</td></tr>`; };
    const why = n === me.hl ? "Dein Schiff" : !open ? `Baubar von: ${HULLS[h.from]?.name}` : me.sl.length > h.slots ? "Erst Teile verkaufen, hier sind weniger Plätze" : "";
    return this.frame(`<img src="${portrait(n)}" alt="" width="124" height="70">${h.name}`, h.info, `<table>${row("Rumpf", (q) => q.hp, (v) => comma(v, 0))}${row("Tempo", (q) => q.speed)}${row("Wendigkeit", (q) => q.turn)}${row("Plätze", (q) => q.slots)}</table>${n === me.hl ? "" : `<p class="key">Der weiße Strich ist dein Schiff.</p>`}
      <h4>${a.name}</h4><p>${a.text}. Alle ${a.cooldown} Sekunden.${HULL_REPAIR[n] ? ` Dazu ${HULL_REPAIR[n]} Rumpf Reparatur je Sekunde.` : ""}</p>
      <footer>${why ? `<span>${why}</span>` : `<button class="go2 ${me.au < p || !me.dk ? "off" : ""}" data-shop="hull" data-n="${n}">Bauen ${price(p)}</button>`}</footer>`);
  }
}

const level = (me: HeroView, g: number): number => (me.sl.find((z) => Math.floor(z / 10) === g) ?? 0) % 10;
const price = (n: number) => `<span class="price">${COIN}${n}</span>`;
const icon = (g: number) => `<i class="ico" style="color:${GEAR_COLOR[g]}">${GEAR_ICON[g]}</i>`;
const dots = (l: number) => (l > MAX_LEVEL ? `<span class="lv" aria-label="Meisterstufe">★</span>` : `<span class="lv" aria-label="Stufe ${l} von ${MAX_LEVEL}">${"●".repeat(l)}${"○".repeat(MAX_LEVEL - l)}</span>`);
const steps = (l: number) => `<span class="lv" aria-label="Stufe ${l} von ${TOWER_LEVELS.length}">${"●".repeat(l)}${"○".repeat(TOWER_LEVELS.length - l)}</span>`;
const more = (v: string, name: string) => `<button class="more" data-shop="info" data-v="${v}" aria-label="Mehr über ${name}"><i>i</i></button>`;
