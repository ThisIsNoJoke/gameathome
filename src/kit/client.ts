// src/kit/client.ts — GEMEINSAM. Browser-Seite kleiner Echtzeitspiele: Verbindung, Aufstellung, Touch-Steuerung, Ton, Zeichenschleife.
// Ein Spiel liefert eine View (zeichnen, Eingabe, Ergebnis), der Rest passiert hier.
import { patch, unframe } from "./delta";
import { Playback } from "./playback";
import type { LobbyMsg } from "./rooms";
import css from "./client.css" with { type: "text" };

/** Am iPhone gibt es kein Vollbild, dort zeigt party.js stattdessen eine Anleitung */
/** public/start/live.js überwacht die Verbindung und sammelt Fehler. Fehlt nur, wenn die Seite ohne Server geöffnet wurde */
const live = () => (window as { live?: { fail(err: unknown, where?: string): void } }).live;
const howFull = () => (window as { howFull?: () => void }).howFull;

export const COLOR = ["#ff5a3c", "#2f9bff", "#ffd02e", "#3ecf6a", "#b36bff", "#ff8ad1", "#23d3c8", "#f4efe4"];
export const TEAM = [{ name: "Team Rost", color: "#ff8a2b" }, { name: "Team Kobalt", color: "#3d9bff" }, { name: "Team Limette", color: "#b6e83a" }, { name: "Team Beere", color: "#f07be6" }];
const LEVELS = ["", "leicht", "mittel", "schwer"];

export type Area = { x: number; y: number; w: number; h: number };
export type Ctl = { x: number; y: number; ax: number; ay: number; aiming: boolean; a: boolean; aEdge: boolean; bEdge: boolean; mouse: { x: number; y: number; down: boolean } | null };
export type Result = { title: string; text: string; rows: { name: string; color: string; value: string }[] };
export interface View<S> {
  /** Neue Partie, auch beim Wiedereinstieg */
  start(intro: any, lobby: LobbyMsg): void;
  /** Jeder neue Stand, sobald er gezeigt wird, n: sein Takt (im schlechten Netz fehlen welche). Hier Ereignisse auswerten. Stände nie verändern, sie teilen sich Teile */
  snap(s: S, lobby: LobbyMsg, n: number): void;
  /** t: Stelle zwischen den Ständen a und b */
  draw(g: CanvasRenderingContext2D, area: Area, a: S, b: S, t: number, dt: number): void;
  input(c: Ctl): object;
  /** Neuester Stand gleich bei Ankunft, also vor snap: um die eigene Figur vorauszuberechnen */
  fresh?(n: number, s: S, now: number): void;
  /** Diese Eingabe ging gerade mit Nummer q zum Server */
  sent?(q: number, m: object, now: number): void;
  result(s: S, lobby: LobbyMsg): Result | null;
  /** Aufschrift der beiden Knöpfe */
  buttons?(s: S): { a: string; b: string; bOn: boolean };
}
export type Setup<S> = { id: string; title: string; how: string[]; right: "buttons" | "stick"; view: View<S>; /** Gegenstück zu wire in den Regeln */ patch?(a: S, d: Uint8Array): S; /** Eigene Zeile im Menü, ein Tipp schaltet weiter. Merken muss sich das Spiel den Wert selbst */ option?: { label(): string; next(): void }; preview?(option: string, value: string): HTMLCanvasElement | null };

export const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const store = {
  get: (k: string) => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k: string, v: string) => { try { localStorage.setItem(k, v); } catch { /* privater Modus */ } },
};
const random = (n: number, abc: string) => Array.from({ length: n }, () => abc[Math.floor(Math.random() * abc.length)]).join("");
export const buzz = (ms: number | number[]) => { try { navigator.vibrate?.(ms); } catch { /* iPhone */ } };

// ---------- Ton: alles im Browser erzeugt ----------
let audio: AudioContext | null = null, noise: AudioBuffer | null = null, muted = store.get("kit-mute") === "1";
function unlock(): void {
  if (!audio) { try { audio = new AudioContext(); } catch { return; } }
  // Nach einem Anruf meldet das iPhone "interrupted"
  if (audio.state !== "running") void audio.resume();
}
/** Klang mit Tonhöhenverlauf; wave "noise" = Rauschen durch einen Tiefpass */
export function sound(wave: OscillatorType | "noise", from: number, to: number, seconds: number, volume = 0.2, delay = 0): void {
  if (!audio || muted || audio.state !== "running") return;
  const t = audio.currentTime + delay, gain = audio.createGain();
  gain.gain.setValueAtTime(volume, t);
  gain.gain.exponentialRampToValueAtTime(0.001, t + seconds);
  gain.connect(audio.destination);
  if (wave === "noise") {
    if (!noise) { noise = audio.createBuffer(1, audio.sampleRate, audio.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    const src = audio.createBufferSource(), f = audio.createBiquadFilter();
    src.buffer = noise; src.loop = true; f.type = "lowpass";
    f.frequency.setValueAtTime(from, t); f.frequency.exponentialRampToValueAtTime(to, t + seconds);
    src.connect(f).connect(gain); src.start(t); src.stop(t + seconds);
  } else {
    const o = audio.createOscillator();
    o.type = wave; o.frequency.setValueAtTime(from, t); o.frequency.exponentialRampToValueAtTime(to, t + seconds);
    o.connect(gain); o.start(t); o.stop(t + seconds);
  }
}

export function runGame<S extends { over: boolean }>(setup: Setup<S>): void {
  const style = document.createElement("style");
  style.textContent = css as unknown as string;
  document.head.prepend(style);
  document.body.innerHTML = `<canvas id="view"></canvas>
    <div id="pads" hidden><div id="left"><i></i><b></b></div><div id="right"></div></div>
    <button id="menuBtn" hidden aria-label="Menü"><svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
    <main id="ui"></main><dialog id="menu"></dialog><div id="net" hidden>Verbindung weg, ich versuche es weiter …</div><div id="meter" hidden></div>`;
  const $ = <T extends HTMLElement>(q: string) => document.querySelector<T>(q)!;
  const canvas = $<HTMLCanvasElement>("#view"), g = canvas.getContext("2d")!, ui = $("#ui"), pads = $("#pads"), left = $("#left"), right = $("#right"), menu = $<HTMLDialogElement>("#menu");
  const q = new URLSearchParams(location.search), watch = q.get("watch") === "1";
  const own = q.get("pid") ?? q.get("partyPid") ?? store.get("kit-pid") ?? random(14, "abcdefghijkmnpqrstuvwxyz23456789");
  if (!q.has("pid") && !q.has("partyPid")) store.set("kit-pid", own);
  const pid = watch ? "tv" + random(10, "abcdefghijkmnpqrstuvwxyz") : own;
  let name = (q.get("name") ?? store.get("kit-name") ?? "").slice(0, 14);
  let ws: WebSocket | null = null, lobby: LobbyMsg | null = null, b: S | null = null, raw: S | null = null, play = new Playback<S>(50), joinUrl = "", ended = false, got = 0, freshAt = 0;
  const send = (m: object) => { if (ws?.readyState === 1) ws.send(JSON.stringify(m)); };

  // ---------- Verbindung ----------
  /** Den Faden verloren (Lücke, beschädigter Stand): alles noch einmal von vorn anfordern */
  function sync(): void { raw = null; freshAt = performance.now(); send({ t: "sync" }); }
  // Läuft die Partie, kommt ständig etwas. Kommt trotz stehender Verbindung nichts Brauchbares, hilft nur ein neuer Anfang
  setInterval(() => { if (document.hidden || !lobby?.running || ws?.readyState !== 1) freshAt = performance.now(); else if (performance.now() - freshAt > 3000) sync(); }, 1000);
  function connect(): void {
    ws = new WebSocket(`${location.protocol === "https:" ? "wss" : "ws"}://${location.host}/ws/${setup.id}?${new URLSearchParams({ pid, name, ...(watch ? { watch: "1" } : {}) })}`);
    ws.binaryType = "arraybuffer";
    ws.onopen = () => { $("#net").hidden = true; };
    ws.onmessage = (e) => { try { take(e); } catch (err) { live()?.fail(err, " (Stand)"); if (raw) sync(); } };
    const take = (e: MessageEvent) => {
      const text = typeof e.data === "string", m = text ? JSON.parse(e.data) : { t: "d", ...unframe(e.data as ArrayBuffer) };
      if (m.t === "lobby") { const was = lobby?.running; lobby = m as LobbyMsg; if (!lobby.running) { b = raw = null; if (was) menu.close(); } show(); }
      else if (m.t === "start") { b = raw = null; got = 0; play = new Playback<S>(m.ms); ended = false; setup.view.start(m, lobby!); show(); }
      else if (m.t === "s" || (m.t === "d" && raw)) {
        const now = performance.now(), s = (raw = m.t === "s" ? (m.s as S) : text ? patch(raw!, m.d) : setup.patch!(raw!, m.d));
        got = m.n; freshAt = now;
        if (lobby && lobby.you < 0 && got % 3 === 0) send({ t: "got", got }); // wer mitspielt, bestätigt mit jeder Eingabe
        play.push(m.n, s, now); meter.got(now, text ? e.data.length : e.data.byteLength);
        setup.view.fresh?.(m.n, s, now);
        if (play.waiting > 40) play.advance(now, reached); // Seite im Hintergrund: Es wird nicht gezeichnet, die Schlange darf nicht wachsen
      }
      else if (m.t === "pong") meter.pong(performance.now() - m.at);
    };
    ws.onclose = () => { $("#net").hidden = false; setTimeout(connect, 1000); };
  }
  /** Der Abspielkopf hat diesen Stand erreicht */
  function reached(s: S, n: number): void {
    b = s;
    // Ein Fehler beim Auswerten darf weder die Schlange noch die Zeichenschleife anhalten
    try { setup.view.snap(s, lobby!, n); } catch (err) { live()?.fail(err, " (Ereignis)"); }
    if (s.over !== ended) { ended = s.over; setTimeout(show, 1200); }
    if (setup.view.buttons && setup.right === "buttons") label(setup.view.buttons(s));
  }
  // ---------- Messanzeige: woran hakt es, Netz oder Gerät? ----------
  const meter = {
    on: store.get("kit-meter") === "1", pings: [] as number[], gaps: [] as number[], frames: [] as number[], sizes: [] as number[], last: 0, shown: 0, asked: 0,
    keep(list: number[], v: number, most: number) { list.push(v); if (list.length > most) list.shift(); },
    got(now: number, size: number) { if (this.last) { this.keep(this.gaps, now - this.last, 200); this.keep(this.sizes, size, 200); } this.last = now; },
    pong(ms: number) { this.keep(this.pings, ms, 10); },
    frame(now: number, ms: number) {
      if (!this.on) return;
      this.keep(this.frames, ms, 120);
      if (now - this.asked > 1000) { this.asked = now; send({ t: "ping", at: performance.now() }); }
      if (now - this.shown < 500 || !this.frames.length) return;
      this.shown = now;
      const sum = (l: number[]) => l.reduce((x, y) => x + y, 0), mid = (l: number[]) => Math.round([...l].sort((x, y) => x - y)[l.length >> 1] ?? 0);
      $("#meter").textContent = `Ping ${mid(this.pings)} ms · längste Lücke ${Math.round(Math.max(0, ...this.gaps))} ms · Puffer ${Math.round(play.delay)} ms · ${Math.round(sum(this.sizes) / Math.max(1, sum(this.gaps)))} KB/s · ${Math.round(1000 / (sum(this.frames) / this.frames.length))} Bilder/s`;
    },
  };
  function enter(): void {
    const u = new URL(location.href);
    if (name) { u.searchParams.set("name", name); store.set("kit-name", name); }
    history.replaceState(null, "", u);
    ui.innerHTML = `<section class="card"><p>Verbinde …</p></section>`;
    void fetch("/api/info").then((r) => r.json()).then((i: { advertisedHost?: string }) => {
      const local = /^(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(location.hostname);
      joinUrl = `${location.protocol}//${local && i.advertisedHost ? i.advertisedHost : location.host}/join`;
      if (lobby) show();
    }).catch(() => {});
    connect();
  }

  // ---------- Bildschirme ----------
  const swatch = (c: string) => `<span class="dot" style="background:${c}"></span>`;
  function door(): void {
    ui.innerHTML = `<section class="card door"><h1>${esc(setup.title)}</h1>
      <label>Dein Name<input id="name" maxlength="14" autocomplete="nickname" value="${esc(name)}"></label>
      <button class="go" data-do="join">Mitspielen</button>
      <a href="/">Zur Startseite</a></section>`;
  }
  const readName = () => { name = ($<HTMLInputElement>("#name")?.value ?? name).trim().slice(0, 14); };

  function seatRow(l: LobbyMsg, i: number): string {
    const s = l.seats[i], me = i === l.you, team = (s.team + 1) % l.sides;
    return `<li class="${me ? "me" : ""} ${s.on ? "" : "off"}">${me ? `<button class="dot" style="background:${COLOR[s.color]}" data-do="color" aria-label="Andere Farbe"></button>` : swatch(COLOR[s.color])}
      <span class="who">${esc(s.name)}</span>
      ${s.bot ? (l.boss ? `<button data-do="bot" data-i="${i}" aria-label="Stärke ändern">${LEVELS[s.bot]}</button>` : `<small>${LEVELS[s.bot]}</small>`) : ""}
      ${l.teams && !me && l.boss ? `<button data-do="move" data-i="${i}" aria-label="In ${TEAM[team].name} verschieben">⇄</button>` : ""}
      ${l.boss && !me ? `<button data-do="kick" data-i="${i}" aria-label="${esc(s.name)} entfernen">×</button>` : ""}</li>`;
  }
  let qr = "";
  const slider = (o: LobbyMsg["options"][number], now: string): string => { const i = Math.max(0, o.values.findIndex((v) => v.v === now)); return `<label class="slide"><output>${esc(o.values[i].label)}</output><input type="range" data-slide="${o.key}" min="0" max="${o.values.length - 1}" value="${i}" aria-label="${esc(o.label)}" aria-valuetext="${esc(o.values[i].label)}"></label>`; };
  // Beim Ziehen nur die Beschriftung ändern, gesendet wird beim Loslassen. Solange gezogen wird, bleibt die Aufstellung stehen
  let sliding = false;
  ui.addEventListener("input", (e) => { const el = e.target as HTMLInputElement, o = lobby?.options.find((q) => q.key === el.dataset.slide); if (!o) return; sliding = true; const t = o.values[Number(el.value)].label; el.previousElementSibling!.textContent = t; el.setAttribute("aria-valuetext", t); });
  ui.addEventListener("change", (e) => { const el = e.target as HTMLInputElement, o = lobby?.options.find((q) => q.key === el.dataset.slide); if (!o) return; sliding = false; send({ t: "set", key: o.key, v: o.values[Number(el.value)].v }); });
  function lobbyView(l: LobbyMsg): void {
    if (sliding && ui.querySelector("[data-slide]")) return;
    const me = l.seats[l.you], full = l.seats.length >= l.max, boss = l.seats.find((s) => !s.bot && s.on);
    const add = (team: number) => (l.boss && !full ? `<button class="add" data-do="bot+" data-team="${team}">+ Computer</button>` : "");
    const rows = (team: number) => l.seats.map((s, i) => (!l.teams || s.team === team ? seatRow(l, i) : "")).join("");
    if (!qr && joinUrl && "qrcode" in window) { const c = (window as any).qrcode(0, "M"); c.addData(joinUrl); c.make(); qr = c.createSvgTag({ cellSize: 4, margin: 2, scalable: true }); }
    const scroll = ui.scrollTop, how = !!ui.querySelector("details[open]");
    ui.innerHTML = `<section class="card lobby"><header><h1>${esc(setup.title)}</h1></header>
      <div class="cols">
        <div class="seats">${l.teams
          ? `<div class="teams">${Array.from({ length: l.sides }, (_, t) => `<div class="team" style="--team:${TEAM[t].color}"><h2>${TEAM[t].name}</h2><ul>${rows(t)}</ul>${me && me.team !== t ? `<button class="add mine" data-do="team" data-team="${t}">Hierher wechseln</button>` : ""}${add(t)}</div>`).join("")}</div>`
          : `<h2>Mit dabei (${l.seats.length} von ${l.max})</h2><ul>${rows(0)}</ul>${add(0)}`}
          ${me ? `<p class="hint">Tipp auf deinen Farbpunkt für eine andere Farbe.</p>` : watch ? "" : `<p class="hint">Alle Plätze sind belegt. Du schaust zu.</p>`}
        </div>
        <div class="opts">${l.options.map((o) => `<fieldset${l.boss ? "" : " disabled"}><legend>${esc(o.label)}</legend><div class="pick${setup.preview?.(o.key, o.values[0].v) ? " maps" : ""}">${o.slider ? slider(o, l.settings[o.key]) : o.values.map((v) => `<button data-do="set" data-key="${o.key}" data-v="${v.v}" aria-pressed="${l.settings[o.key] === v.v}"><span class="pre"></span>${esc(v.label)}</button>`).join("")}</div></fieldset>`).join("")}</div>
        ${qr && (watch || l.boss) ? `<div class="qr">${qr}<p>Scannen zum Mitspielen</p></div>` : ""}
      </div>
      <footer>${l.error ? `<p class="err">${esc(l.error)}</p>` : ""}${l.boss ? `<button class="go" data-do="start">Los geht's</button>` : `<p>${boss ? `${esc(boss.name)} startet die Partie.` : "Wartet auf Mitspieler."}</p>`}
</footer>
      <details${how ? " open" : ""}><summary>So wird gespielt</summary><ul>${setup.how.map((h) => `<li>${h}</li>`).join("")}</ul></details></section>`;
    for (const o of ui.querySelectorAll<HTMLElement>("[data-do=set]")) { const c = setup.preview?.(o.dataset.key!, o.dataset.v!); if (c) o.querySelector(".pre")!.append(c); }
    ui.scrollTop = scroll;
  }
  function show(): void {
    const l = lobby;
    if (!l) return;
    const playing = l.running && !(b?.over && ended);
    pads.hidden = !playing || watch || l.you < 0;
    $("#menuBtn").hidden = !l.running;
    document.body.classList.toggle("playing", l.running);
    if (!l.running) return lobbyView(l);
    if (playing || !b) { ui.innerHTML = l.you < 0 && !watch ? `<p class="spect">Du schaust zu und bist in der nächsten Partie dabei.</p>` : ""; return; }
    const r = setup.view.result(b, l);
    if (!r) return;
    ui.innerHTML = `<section class="card result"><h1>${esc(r.title)}</h1><p>${esc(r.text)}</p><ol>${r.rows.map((x) => `<li>${swatch(x.color)}<span class="who">${esc(x.name)}</span><b>${esc(x.value)}</b></li>`).join("")}</ol>
      ${l.boss ? `<button class="go" data-do="again">Noch mal</button><button data-do="lobby">Aufstellung ändern</button>` : `<p class="hint">Gleich geht es weiter.</p>`}</section>`;
  }
  function openMenu(): void {
    menu.innerHTML = `<h2>Menü</h2><button data-do="mute">Ton ${muted ? "einschalten" : "ausschalten"}</button>
      <button data-do="meter">Netz-Anzeige ${meter.on ? "ausblenden" : "einblenden"}</button>
      ${setup.option ? `<button data-do="option">${esc(setup.option.label())}</button>` : ""}
      ${document.fullscreenEnabled || howFull() ? `<button data-do="full">Vollbild</button>` : ""}
      ${lobby?.boss ? `<button data-do="lobby">Partie abbrechen</button>` : ""}<a href="/">Spiel verlassen</a><button data-do="close" class="go">Weiterspielen</button>`;
    menu.showModal();
  }
  document.addEventListener("click", (e) => {
    unlock();
    const el = (e.target as Element).closest<HTMLElement>("[data-do],#menuBtn");
    if (!el) return;
    const d = el.dataset, i = Number(d.i), team = Number(d.team);
    if (el.id === "menuBtn") return openMenu();
    if (d.do === "join") { readName(); return enter(); }
    if (d.do === "mute") { muted = !muted; store.set("kit-mute", muted ? "1" : "0"); return openMenu2(); }
    if (d.do === "option") { setup.option?.next(); return openMenu2(); }
    if (d.do === "meter") { meter.on = !meter.on; store.set("kit-meter", meter.on ? "1" : "0"); $("#meter").hidden = !meter.on; return menu.close(); }
    if (d.do === "full") { if (howFull()) { menu.close(); return howFull()!(); } void (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()).catch(() => {}); return menu.close(); }
    if (d.do === "close") return menu.close();
    if (d.do === "lobby") menu.close();
    if (d.do === "set") return send({ t: "set", key: d.key, v: d.v });
    send({ t: d.do, i, team });
  });
  const openMenu2 = () => { menu.close(); openMenu(); };

  // ---------- Steuerung ----------
  const ctl: Ctl = { x: 0, y: 0, ax: 0, ay: 0, aiming: false, a: false, aEdge: false, bEdge: false, mouse: null };
  const keys = new Set<string>();
  /** Stick: Mittelpunkt dort, wo der Daumen aufsetzt; zieht er weiter weg, kommt der Mittelpunkt mit */
  function stick(el: HTMLElement, set: (x: number, y: number, on: boolean) => void): void {
    let id = -1, ox = 0, oy = 0;
    const ring = el.querySelector("i")!, knob = el.querySelector("b")!;
    const place = (x: number, y: number) => { const r = el.getBoundingClientRect(); ring.style.translate = `${ox - r.left}px ${oy - r.top}px`; knob.style.translate = `${x - r.left}px ${y - r.top}px`; };
    el.addEventListener("pointerdown", (e) => { unlock(); if (id >= 0) return; id = e.pointerId; try { el.setPointerCapture(id); } catch { /* schon weg */ } ox = e.clientX; oy = e.clientY; el.classList.add("on"); place(ox, oy); set(0, 0, true); });
    el.addEventListener("pointermove", (e) => {
      if (e.pointerId !== id) return;
      let dx = e.clientX - ox, dy = e.clientY - oy;
      const l = Math.hypot(dx, dy), R = 46;
      if (l > R) { ox += dx * (1 - R / l); oy += dy * (1 - R / l); dx *= R / l; dy *= R / l; }
      place(e.clientX, e.clientY);
      set(dx / R, dy / R, true);
    });
    const end = (e: PointerEvent) => { if (e.pointerId !== id) return; id = -1; el.classList.remove("on"); ring.style.translate = knob.style.translate = ""; set(0, 0, false); };
    el.addEventListener("pointerup", end); el.addEventListener("pointercancel", end);
    // Nach Sperre oder App-Wechsel fehlt manchmal das Loslassen. Ohne das hier nähme der Stick keinen Daumen mehr an
    document.addEventListener("visibilitychange", () => { if (document.hidden && id >= 0) end({ pointerId: id } as PointerEvent); });
  }
  stick(left, (x, y) => { ctl.x = x; ctl.y = y; });
  if (setup.right === "stick") { right.className = "stick"; right.innerHTML = "<i></i><b></b><span>Zielen, weit ziehen feuert</span>"; stick(right, (x, y, on) => { ctl.ax = x; ctl.ay = y; ctl.aiming = on; }); }
  else {
    right.innerHTML = `<button id="bb" class="round small"></button><button id="ba" class="round"></button>`;
    for (const [id, key] of [["#ba", "aEdge"], ["#bb", "bEdge"]] as const) $(id).addEventListener("pointerdown", (e) => { e.preventDefault(); unlock(); ctl[key] = true; buzz(12); });
  }
  const label = (t: { a: string; b: string; bOn: boolean }) => { const A = $("#ba"), B = $("#bb"); if (A.textContent !== t.a) A.textContent = t.a; if (B.textContent !== t.b) B.textContent = t.b; B.classList.toggle("dim", !t.bOn); };
  const typing = () => document.activeElement instanceof HTMLInputElement;
  window.addEventListener("keydown", (e) => {
    if (typing() || !lobby?.running || menu.open) return;
    if (e.code === "Space" || e.code.startsWith("Arrow")) e.preventDefault();
    if (e.repeat) return;
    keys.add(e.code);
    if (e.code === "Space") ctl.aEdge = true;
    if (e.code === "KeyE" || e.code === "ShiftLeft" || e.code === "ShiftRight" || e.code === "Enter") ctl.bEdge = true;
  });
  window.addEventListener("keyup", (e) => keys.delete(e.code));
  window.addEventListener("blur", () => keys.clear());
  window.addEventListener("pointermove", (e) => { if (e.pointerType === "mouse") ctl.mouse = { x: e.clientX, y: e.clientY, down: !!(e.buttons & 1) }; });
  window.addEventListener("pointerdown", (e) => { if (e.pointerType === "mouse") ctl.mouse = { x: e.clientX, y: e.clientY, down: true }; });
  window.addEventListener("pointerup", (e) => { if (e.pointerType === "mouse" && ctl.mouse) ctl.mouse.down = false; });
  window.addEventListener("contextmenu", (e) => { if (lobby?.running) e.preventDefault(); });
  // iPhone zoomt sonst bei doppeltem Tippen
  document.addEventListener("touchmove", (e) => { if (lobby?.running && !menu.open && !(e.target as Element).closest?.(".card")) e.preventDefault(); }, { passive: false });
  document.addEventListener("dblclick", (e) => e.preventDefault());

  /** Etwas kürzer als ein Takt von 50 ms: Öfter bringt nichts und belegt nur den Funk, den sich alle teilen */
  const SEND_MS = 40;
  let last = "", lastAt = 0, order = 0;
  function sendInput(now: number): void {
    if (!lobby?.running || lobby.you < 0 || !b) return;
    const kx = Number(keys.has("KeyD") || keys.has("ArrowRight")) - Number(keys.has("KeyA") || keys.has("ArrowLeft")), ky = Number(keys.has("KeyS") || keys.has("ArrowDown")) - Number(keys.has("KeyW") || keys.has("ArrowUp"));
    const c = { ...ctl, a: keys.has("Space") };
    if (kx || ky) { const l = Math.hypot(kx, ky); c.x = kx / l; c.y = ky / l; }
    const edge = c.aEdge || c.bEdge, sentAt = performance.now(), msg = { t: "in", ...setup.view.input(c) }, m = JSON.stringify(msg);
    if (!edge && (m === last || now - lastAt < SEND_MS) && now - lastAt < 150) return;
    last = m; lastAt = now; ctl.aEdge = ctl.bEdge = false;
    if (ws?.readyState === 1) { ws.send(JSON.stringify({ ...msg, q: ++order, got })); setup.view.sent?.(order, msg, sentAt); }
  }

  // ---------- Zeichenschleife ----------
  let before = performance.now();
  function loop(now: number): void {
    requestAnimationFrame(loop);
    const dt = Math.min(0.1, (now - before) / 1000), ratio = Math.min(2, devicePixelRatio || 1), w = innerWidth, h = innerHeight;
    meter.frame(now, now - before);
    before = now;
    if (canvas.width !== Math.round(w * ratio) || canvas.height !== Math.round(h * ratio)) { canvas.width = Math.round(w * ratio); canvas.height = Math.round(h * ratio); }
    g.setTransform(ratio, 0, 0, ratio, 0, 0);
    g.clearRect(0, 0, w, h);
    sendInput(now);
    const t = lobby?.running ? play.advance(performance.now(), reached) : null;
    if (t === null || !play.a || !play.b) return;
    // Hochformat: Spielfeld oben, Daumen unten
    const tall = h > w && !pads.hidden;
    try { setup.view.draw(g, { x: 0, y: 0, w, h: tall ? h - Math.min(h * 0.4, 300) : h }, play.a.s, play.b.s, t, dt); }
    // Mitten im Bild abgebrochen: Größe 0 räumt alle offenen Ausschnitte und Verschiebungen ab, das nächste Bild fängt sauber an
    catch (err) { canvas.width = 0; live()?.fail(err, " (Zeichnen)"); }
  }
  $("#meter").hidden = !meter.on;
  requestAnimationFrame(loop);
  (window as any).kit = { ctl, send, get lobby() { return lobby; }, get snap() { return b; } };
  if (watch || name) enter(); else door();
}

// ---------- Zeichenhilfen ----------
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const mixAngle = (a: number, b: number, t: number) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * t;
export function shade(hex: string, f: number): string {
  const n = parseInt(hex.slice(1), 16), c = (v: number) => Math.round(f < 0 ? v * (1 + f) : v + (255 - v) * f);
  return `rgb(${c(n >> 16)},${c((n >> 8) & 255)},${c(n & 255)})`;
}
export function layer(w: number, h: number, paint: (g: CanvasRenderingContext2D) => void): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  paint(c.getContext("2d")!);
  return c;
}
/** Beschriftung mit Rand, auf jedem Untergrund lesbar */
export function tag(g: CanvasRenderingContext2D, text: string, x: number, y: number, size: number, color: string, font = "system-ui, sans-serif"): void {
  g.font = `700 ${size}px ${font}`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round";
  g.lineWidth = size * 0.3; g.strokeStyle = "rgba(10,10,14,.75)"; g.strokeText(text, x, y); g.fillStyle = color; g.fillText(text, x, y);
}
export type Bit = { x: number; y: number; vx: number; vy: number; left: number; life: number; size: number; color: string; drag: number };
/** Teilchen für Funken, Splitter und Rauch */
export class Bits {
  list: Bit[] = [];
  burst(x: number, y: number, n: number, speed: number, colors: string[], size: number, life: number, drag = 3): void {
    if (this.list.length > 500) return;
    for (let i = 0; i < n; i++) { const a = Math.random() * 7, v = speed * (0.3 + Math.random() * 0.7), l = life * (0.5 + Math.random() * 0.5); this.list.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, left: l, life: l, size: size * (0.5 + Math.random() * 0.5), color: colors[i % colors.length], drag }); }
  }
  draw(g: CanvasRenderingContext2D, dt: number): void {
    for (const b of this.list) {
      b.left -= dt; b.x += b.vx * dt; b.y += b.vy * dt; b.vx *= 1 - b.drag * dt; b.vy *= 1 - b.drag * dt;
      const k = Math.max(0, b.left / b.life), s = b.size * (0.4 + k * 0.6);
      g.globalAlpha = Math.min(1, k * 1.6); g.fillStyle = b.color; g.fillRect(b.x - s / 2, b.y - s / 2, s, s);
    }
    g.globalAlpha = 1;
    this.list = this.list.filter((b) => b.left > 0);
  }
}
