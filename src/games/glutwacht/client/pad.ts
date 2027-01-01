// client/pad.ts — das Handy als Controller: Daumenstick, großer Knopf, Bogen, Bauen
import { BASICS, BUILDS, BUILD_KEYS, canPay, COLORS, GOODS, GOOD_NAMES, MIX_MAX, MOODS, RECIPES, SALVE, SIZES, UPGRADES, UPGRADE_KEYS, type Build, type Cost, type Good, type Stock } from "../defs";
import type { HandMsg, LobbyMsg } from "../host";
import { $, connect, esc, FLAME, GOOD_ICONS, HEART, shareUrl, WARM } from "./net";

/** Am iPhone gibt es kein Vollbild, dort zeigt party.js stattdessen eine Anleitung */
const howFull = () => (window as { howFull?: () => void }).howFull;

const buzz = (p: number | number[]) => { try { navigator.vibrate?.(p); } catch { /* iPhone */ } };

export function startPad(pid: string, name: string): void {
  let lobby: LobbyMsg | null = null, hand: HandMsg | null = null, page = "", tvUrl = "", tried: Build | null = null;
  /** Kombinieren: was gerade zusammenliegt und was zuletzt dabei herauskam */
  const tray = new Set<Good>();
  let note: { ok: boolean; text: string } | null = null, goodsSeen = 2, pressing = false;
  const sortsHad = (h: HandMsg) => h.had.filter(Boolean).length;
  const ctl = { x: 0, y: 0, a: false, b: false }, keys = new Set<string>();
  document.body.className = "pad";
  const send = connect({ pid, name }, (m) => {
    if (m.t === "lobby") { lobby = m; if (!m.running) { hand = null; goodsSeen = 2; tray.clear(); note = null; } draw(); }
    else if (m.t === "hand") {
      const was = hand?.over;
      hand = m;
      if (m.buzz) buzz(m.buzz === 3 ? [200, 80, 300] : m.buzz === 2 ? [40, 40, 40] : 55);
      if (page !== "play" || m.over !== (was ?? "")) draw(); else status();
    } else if (m.t === "say") { if (m.ok) { buzz(30); sheet(false); tray.clear(); note = null; if (tried && $("#again")) { $("#again").textContent = "+ " + BUILDS[tried].name; $("#again").dataset.build = tried; $("#again").hidden = false; } } else say(m.text); }
    else if (m.t === "mixed") { note = m; if (m.ok) { buzz([30, 40, 80]); tray.clear(); } else buzz(20); if (hand && $("#sheet") && !$("#sheet").hidden) fill(); }
  });
  void shareUrl("/").then((u) => { tvUrl = u; if (page === "lobby") draw(); });

  const cost = (c: Cost, s: Stock) => `<span class="cost">${GOODS.map((g, i) => (c[g] ? `<i class="${s[g] < c[g]! ? "short" : ""}" title="${GOOD_NAMES[g]}">${GOOD_ICONS[i]}${c[g]}</i>` : "")).join("")}</span>`;

  function draw(): void {
    const l = lobby;
    if (!l) return;
    const full = l.you < 0, over = !!hand?.over;
    if (l.running && !full && !over) { if (page !== "play") play(); status(); return; }
    page = "lobby";
    release();
    const pick = <T extends string>(key: string, list: Record<T, { label: string }>, now: T) => `<div class="pick">${(Object.keys(list) as T[]).map((k) => `<button data-set="${key}" data-v="${k}" aria-pressed="${k === now}">${list[k].label}</button>`).join("")}</div>`;
    $("#ui").innerHTML = `<section class="wait"><header><h1>${over ? (hand!.over === "won" ? "Geschafft!" : "Erloschen") : "Glutwacht"}</h1></header>
      ${full ? `<p>Hier sind schon alle acht Plätze belegt. Schau am Fernseher zu.</p>` : `
      ${!l.screens ? `<p class="alert">Es fehlt noch der gemeinsame Bildschirm. Öffnet am Fernseher oder Laptop:<b>${esc(tvUrl.replace(/^https?:\/\//, ""))}</b></p>` : over ? `<p>${hand!.over === "won" ? "Der Drache ist besiegt." : "Die Kälte war stärker. Gleich noch mal?"}</p>` : `<p>Schaut auf den Fernseher. Ihr spielt alle zusammen gegen die Wildnis.</p>`}
      <ul class="folk">${l.people.map((p, i) => `<li class="${p.on ? "" : "off"}" style="--c:${COLORS[p.color]}">${i === l.you ? `<button data-do="color" aria-label="Andere Farbe wählen"></button>` : "<i></i>"}${esc(p.name)}</li>`).join("")}</ul>
      ${l.boss ? `<h2>Karte</h2>${pick("size", SIZES, l.size)}<h2>Winter</h2>${pick("mood", MOODS, l.mood)}<button class="go" data-do="start" ${l.screens ? "" : "disabled"}>${over ? "Noch mal" : "Aufbrechen"}</button>`
      : `<p class="soft">${esc(l.people.find((p) => p.on)?.name ?? "Jemand")} startet das Spiel.</p>`}`}</section>`;
  }

  function play(): void {
    page = "play";
    $("#ui").innerHTML = `<div class="bars"><div class="bar hp" aria-label="Leben">${HEART}<i></i></div><div class="bar warm" aria-label="Wärme">${WARM}<i></i></div><div class="bar food" aria-label="Sättigung">${GOOD_ICONS[1]}<i></i></div></div>
      <div class="stock"></div>
      <button class="build" data-do="sheet">Bauen</button><button id="again" hidden></button><button class="more" data-do="menu" aria-label="Menü"><svg viewBox="0 0 24 24"><path d="M5 7h14M5 12h14M5 17h14"/></svg></button>
      <div id="stick"><i></i><b></b></div>
      <button class="bow" id="b">Schießen</button><button class="act" id="a"><span></span></button>
      <p class="lying" hidden></p><p id="say" role="status" hidden></p><div id="sheet" hidden></div>`;
    stick($("#stick"));
    hold($("#a"), "a"); hold($("#b"), "b");
  }
  function status(): void {
    if (page !== "play" || !hand) return;
    const h = hand;
    for (const [k, v] of [["hp", h.hp], ["warm", h.warm], ["food", h.food]] as const) { const el = $(`.bar.${k}`); el.style.setProperty("--v", v + "%"); el.classList.toggle("low", v < 30); }
    const html = h.stock.map((n, i) => (i < 3 || h.had[i] ? `<span>${GOOD_ICONS[i]}${n}</span>` : "")).join("") + `<span>${FLAME}${h.embers}</span>`;
    if ($(".stock").innerHTML !== html) $(".stock").innerHTML = html;
    const label = $("#a span");
    if (label.textContent !== h.verb) label.textContent = h.verb;
    $("#a").classList.toggle("ready", h.verb !== "Schlagen" && !h.verb.startsWith("Braucht"));
    $("#b").hidden = !h.up[2];
    // Neuer Rohstoff im Vorrat: Zeit zum Tüfteln
    $("button.build").classList.toggle("new", sortsHad(h) > goodsSeen);
    $("#ui").classList.toggle("fallen", h.down > 0);
    const lie = $(".lying");
    lie.hidden = h.down <= 0;
    lie.textContent = `Du liegst am Boden. Jemand muss zu dir kommen und „Aufhelfen“ halten. Noch ${h.down} Sekunden.`;
    if (h.down > 0) sheet(false);
    if (!$("#sheet").hidden) fill();
  }

  // ---------- Bauen und Verbessern ----------
  let drawn = "";
  function fill(): void {
    const h = hand!, s = Object.fromEntries(GOODS.map((g, i) => [g, h.stock[i]])) as Stock;
    const knows = (id: string) => h.known.includes(id), total = RECIPES.length - BASICS.length, found = h.known.length - BASICS.length;
    const card = (attr: string, ok: boolean, name: string, text: string, foot: string, off = false) => `<button ${attr} class="${ok ? "" : "poor"}" ${off ? "disabled" : ""}><b>${name}</b><small>${text}</small>${foot}</button>`;
    const gear = UPGRADE_KEYS.map((k, i) => {
      const lvl = h.up[i], next = UPGRADES[k][lvl], has = UPGRADES[k][lvl - 1], ready = next && knows(k + (lvl + 1));
      if (ready) return card(`data-up="${k}"`, (next.cost.iron ? h.oven : h.fire) && canPay(s, next.cost), next.name, next.text + (next.cost.iron ? " Nur am Ofen." : ""), cost(next.cost, s));
      return has ? card("", false, has.name, has.text, `<span class="cost">Habt ihr</span>`, true) : "";
    }).join("");
    const html = `<header><h2>Vor dir bauen</h2><button data-do="sheet" aria-label="Schließen">×</button></header>
      <div class="cards">${BUILD_KEYS.filter(knows).map((k) => card(`data-build="${k}"`, canPay(s, BUILDS[k].cost), BUILDS[k].name, BUILDS[k].text, cost(BUILDS[k].cost, s))).join("")}${knows("salve") ? card(`data-craft="salve"`, canPay(s, SALVE.cost), SALVE.name, SALVE.text, cost(SALVE.cost, s)) : ""}</div>
      <h2>Kombinieren <small>${found} von ${total} Ideen</small></h2>
      <div class="mix"><div class="goods">${GOODS.map((g, i) => (h.had[i] ? `<button data-mix="${g}" aria-pressed="${tray.has(g)}">${GOOD_ICONS[i]}${GOOD_NAMES[g]}</button>` : "")).join("")}</div>
        <button class="go" data-do="mix" ${tray.size ? "" : "disabled"}>Ausprobieren</button>
        <p class="${note ? (note.ok ? "gut" : "nix") : ""}" role="status">${note ? esc(note.text) : `Was passt zusammen? Wählt bis zu ${MIX_MAX} Rohstoffe, Ausprobieren kostet nichts.`}</p></div>
      ${gear ? `<h2>Ausrüstung für alle${h.fire ? "" : ` <small>fertigen nur an einem Feuer</small>`}</h2><div class="cards">${gear}</div>` : ""}`;
    if (pressing) return; // nicht unter dem Finger austauschen, sonst geht der Tipp verloren
    if (html !== drawn || !$("#sheet").innerHTML) { drawn = html; $("#sheet").innerHTML = html; }
  }
  function sheet(open: boolean): void { const el = $("#sheet"); if (!el || el.hidden === !open) return; if (open) { release(); note = null; goodsSeen = sortsHad(hand!); fill(); } el.hidden = !open; }
  let sayTimer = 0;
  function say(text: string): void { const el = $("#say"); if (!el) return; el.textContent = text; el.hidden = false; buzz(20); clearTimeout(sayTimer); sayTimer = window.setTimeout(() => { el.hidden = true; }, 1900); }

  document.addEventListener("pointerdown", () => { pressing = true; }, true);
  for (const k of ["pointerup", "pointercancel"]) document.addEventListener(k, () => setTimeout(() => { pressing = false; }, 60), true);
  document.addEventListener("click", (e) => {
    pressing = false;
    const el = (e.target as Element).closest<HTMLElement>("[data-do],[data-set],[data-build],[data-up],[data-craft],[data-mix]");
    if (!el) return;
    const d = el.dataset;
    if (d.set) return send({ t: d.set, v: d.v });
    if (d.build) { tried = d.build as Build; return send({ t: "build", kind: d.build }); }
    if (d.up) { tried = null; return send({ t: "upgrade", kind: d.up }); }
    if (d.craft) { tried = null; return send({ t: "craft", kind: d.craft }); }
    if (d.mix) {
      const g = d.mix as Good;
      if (!tray.delete(g)) { if (tray.size >= MIX_MAX) tray.delete([...tray][0]); tray.add(g); }
      note = null;
      return fill();
    }
    if (d.do === "mix") return send({ t: "mix", goods: [...tray] });
    if (d.do === "sheet") return sheet($("#sheet").hidden);
    if (d.do === "menu") {
      const m = $<HTMLDialogElement>("#menu");
      m.innerHTML = `<h2>Menü</h2><button data-do="close" class="go">Weiterspielen</button>${document.fullscreenEnabled || howFull() ? `<button data-do="full">Vollbild</button>` : ""}${lobby?.boss ? `<button data-do="stop">Partie für alle beenden</button>` : ""}<a href="/">Spiel verlassen</a>`;
      return m.showModal();
    }
    if (d.do === "close" || d.do === "full" || d.do === "stop") $<HTMLDialogElement>("#menu").close();
    if (d.do === "full" && howFull()) return howFull()!();
    if (d.do === "full") return void document.documentElement.requestFullscreen().catch(() => {});
    if (d.do === "close") return;
    send({ t: d.do });
  });

  // ---------- Daumen ----------
  function release(): void { ctl.x = ctl.y = 0; ctl.a = ctl.b = false; push(true); }
  function stick(el: HTMLElement): void {
    let id = -1, ox = 0, oy = 0;
    const ring = el.querySelector("i")!, knob = el.querySelector("b")!, R = 54;
    const put = (x: number, y: number) => { const r = el.getBoundingClientRect(); ring.style.transform = `translate(${ox - r.left}px, ${oy - r.top}px)`; knob.style.transform = `translate(${x - r.left}px, ${y - r.top}px)`; };
    el.addEventListener("pointerdown", (e) => { if (id >= 0) return; id = e.pointerId; try { el.setPointerCapture(id); } catch { /* schon weg */ } ox = e.clientX; oy = e.clientY; el.classList.add("on"); put(ox, oy); });
    el.addEventListener("pointermove", (e) => {
      if (e.pointerId !== id) return;
      let dx = e.clientX - ox, dy = e.clientY - oy;
      const l = Math.hypot(dx, dy);
      if (l > R) { ox += dx * (1 - R / l); oy += dy * (1 - R / l); dx *= R / l; dy *= R / l; } // der Mittelpunkt kommt mit
      put(e.clientX, e.clientY);
      const dead = Math.hypot(dx, dy) < 9;
      ctl.x = dead ? 0 : dx / R; ctl.y = dead ? 0 : dy / R;
      push();
    });
    const end = (e: PointerEvent) => { if (e.pointerId !== id) return; id = -1; el.classList.remove("on"); ring.style.transform = knob.style.transform = ""; ctl.x = ctl.y = 0; push(true); };
    el.addEventListener("pointerup", end); el.addEventListener("pointercancel", end);
  }
  function hold(el: HTMLElement, key: "a" | "b"): void {
    el.addEventListener("pointerdown", (e) => { e.preventDefault(); try { el.setPointerCapture(e.pointerId); } catch { /* schon weg */ } ctl[key] = true; el.classList.add("on"); buzz(12); push(true); });
    const end = () => { ctl[key] = false; el.classList.remove("on"); push(true); };
    el.addEventListener("pointerup", end); el.addEventListener("pointercancel", end);
  }
  window.addEventListener("keydown", (e) => { if (page !== "play" || e.repeat) return; if (e.code === "Space" || e.code.startsWith("Arrow")) e.preventDefault(); keys.add(e.code); push(true); });
  window.addEventListener("keyup", (e) => { keys.delete(e.code); if (page === "play") push(true); });
  window.addEventListener("blur", () => keys.clear());
  window.addEventListener("contextmenu", (e) => { if (page === "play") e.preventDefault(); });
  document.addEventListener("touchmove", (e) => { if (page === "play" && !(e.target as Element).closest("#sheet, dialog")) e.preventDefault(); }, { passive: false });
  document.addEventListener("dblclick", (e) => e.preventDefault());

  let lastAt = 0, late = 0;
  function push(now = false): void {
    const t = performance.now();
    if (!now && t - lastAt < 45) { late ||= window.setTimeout(() => { late = 0; push(true); }, 45); return; }
    lastAt = t;
    const on = (...k: string[]) => Number(k.some((c) => keys.has(c)));
    const kx = on("KeyD", "ArrowRight") - on("KeyA", "ArrowLeft"), ky = on("KeyS", "ArrowDown") - on("KeyW", "ArrowUp");
    send({ t: "in", x: Math.round((kx || ctl.x) * 100) / 100, y: Math.round((ky || ctl.y) * 100) / 100, a: ctl.a || !!on("Space"), b: ctl.b || !!on("KeyE") });
  }
}
