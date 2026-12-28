// client/shop.ts — Werft: Knopf mit Gold, Übersicht zum Ausrüsten. Einkaufen geht im Hafen und während man versenkt ist.
import { buzz, esc, sound } from "../../../kit/client";
import { ABILITIES, GEAR, gearPrice, gearValue, HULLS, hullPrice, MAX_LEVEL } from "../defs";
import type { HeroView } from "../engine";
import { COIN, GEAR_COLOR, GEAR_ICON } from "./icons";

export class Shop {
  private readonly button = document.createElement("button");
  private readonly panel = document.createElement("section");
  private html = "";
  private me: HeroView | null = null;
  private timer = 0;
  private seen = false; // kleiner Hinweis, bis man die Werft einmal geöffnet hat

  constructor(private readonly send: (m: object) => void) {
    this.button.id = "shopBtn"; this.button.hidden = true;
    this.button.innerHTML = `<span class="gold">${COIN}<b></b></span><span class="label">Ausrüsten</span>`;
    this.panel.id = "shop"; this.panel.hidden = true; this.panel.setAttribute("aria-label", "Werft");
    this.panel.innerHTML = `<header><h2>Werft</h2><span class="gold">${COIN}<b></b></span><button data-shop="close">Ablegen</button></header><p class="where" role="status"></p><div class="body"></div>`;
    // Erst einhängen, wenn der Baukasten die Seite aufgebaut hat
    queueMicrotask(() => document.body.append(this.button, this.panel));
    this.button.onclick = () => this.toggle(this.panel.hidden);
    this.panel.addEventListener("click", (e) => {
      const el = (e.target as Element).closest<HTMLElement>("[data-shop]");
      if (!el) return;
      const k = el.dataset.shop!, n = Number(el.dataset.n);
      if (k === "close") return this.toggle(false);
      if (k === "home") { this.send({ t: "in", x: 0, y: 0, b: 1 }); return this.toggle(false); }
      this.send({ t: "in", [k]: n });
    });
    // Der Baukasten sperrt Wischen und wertet Mausklicks als Steuerung: hier drin nicht
    for (const el of [this.panel, this.button]) for (const t of ["touchmove", "pointerdown", "pointermove"]) el.addEventListener(t, (e) => e.stopPropagation(), { passive: true });
    window.addEventListener("keydown", (e) => {
      if (e.repeat || this.button.hidden || document.activeElement instanceof HTMLInputElement) return;
      if (e.code === "KeyQ") this.toggle(this.panel.hidden);
      if (e.code === "Escape") this.toggle(false);
    });
  }

  get isOpen(): boolean { return !this.panel.hidden; }
  toggle(open: boolean): void { if (open && !this.me) return; if (open) { this.seen = true; this.fill(); } this.panel.hidden = !open; document.body.classList.toggle("shopping", open); }
  hide(): void { this.me = null; this.button.hidden = true; this.toggle(false); }

  update(me: HeroView): void {
    this.me = me; this.button.hidden = false;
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
    const t = !me.on ? `Versenkt. Zurück in ${me.bk} s, nutz die Zeit zum Einkaufen.` : me.dk ? "Du liegst im Hafen. Hier wird dein Schiff auch repariert." : "";
    p.className = "where";
    if (t) { if (p.textContent !== t) p.textContent = t; } else if (!p.querySelector("button")) p.innerHTML = `Einkaufen geht nur im Hafen. <button data-shop="home">Zum Hafen</button>`;
  }

  /** Nur neu bauen, wenn sich etwas geändert hat, sonst gehen Tipper verloren */
  private fill(): void {
    const me = this.me!, hull = HULLS[me.hl], own = new Map(me.sl.map((s) => [Math.floor(s / 10), s % 10])), full = me.sl.length >= hull.slots;
    this.where();
    const price = (n: number) => `<span class="price">${COIN}${n}</span>`;
    const icon = (g: number) => `<i class="ico" style="color:${GEAR_COLOR[g]}">${GEAR_ICON[g]}</i>`;
    const dots = (l: number) => `<span class="lv" aria-label="Stufe ${l} von ${MAX_LEVEL}">${"●".repeat(l)}${"○".repeat(MAX_LEVEL - l)}</span>`;
    const card = (g: number) => {
      const l = own.get(g) ?? 0, max = l >= MAX_LEVEL, p = max ? 0 : gearPrice(g, l + 1), off = max || me.au < p || (!l && full) || !me.dk;
      return `<button class="item ${off ? "off" : ""} ${l ? "own" : ""}" data-shop="gear" data-n="${g}">${icon(g)}<b>${GEAR[g].name}</b><small>${GEAR[g].text}</small>${l ? dots(l) : "<span></span>"}${max ? `<span class="price">Fertig</span>` : price(p)}</button>`;
    };
    const guns = GEAR.map((_, g) => g).filter((g) => GEAR[g].gun), rest = GEAR.map((_, g) => g).filter((g) => !GEAR[g].gun);
    const html = `<h3>An Bord: ${esc(hull.name)}, ${me.sl.length} von ${hull.slots} Plätzen</h3>
      <ul class="slots">${Array.from({ length: hull.slots }, (_, k) => { const s = me.sl[k]; if (s === undefined) return `<li class="free">Frei</li>`; const g = Math.floor(s / 10); return `<li>${icon(g)}<b>${GEAR[g].name}</b>${dots(s % 10)}<button data-shop="sell" data-n="${k}" aria-label="${GEAR[g].name} verkaufen">Verkaufen +${gearValue(g, s % 10)}</button></li>`; }).join("")}</ul>
      <h3>Waffen</h3><div class="items">${guns.map(card).join("")}</div>
      <h3>Ausbau</h3><div class="items">${rest.map(card).join("")}</div>
      <h3>Rumpf</h3><div class="items">${HULLS.map((h, n) => { const p = hullPrice(me.hl, n), a = ABILITIES[h.ability]; return n === me.hl ? "" : `<button class="item hull ${me.au < p || !me.dk || me.sl.length > h.slots ? "off" : ""}" data-shop="hull" data-n="${n}"><b>${h.name}</b><small>${h.hp} Rumpf, ${h.slots} Plätze, Tempo ${h.speed.toLocaleString("de")}<br>${a.name}: ${a.text}</small>${price(p)}</button>`; }).join("")}</div>`;
    if (html === this.html) return;
    this.html = html;
    this.panel.querySelector(".body")!.innerHTML = html;
  }
}
