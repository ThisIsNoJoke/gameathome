// src/games/malen-raten/client/main.ts — Oberfläche für Handy und Fernseher
import { buzz, esc } from "../../../kit/client";
import { CATS, H, OPTIONS, W, type Cat, type Ink, type OptionKey, type StateMsg } from "../shared";
import { INKS, Paper, SIZES } from "./paper";

const WHO = ["#ff6b5a", "#5fb4ff", "#ffd24a", "#c79bff", "#ff9d45", "#58e0d2", "#ff8fc7", "#b6e05a", "#8f9dff", "#e8c39a", "#ff5c93", "#d5dde0"];
const ICON = {
  fill: `<svg viewBox="0 0 24 24"><path d="M5 12 12 5l7 7-7 7zM12 5 9 2M5 12h14"/><path d="M21 16c1 2 1 4-.5 4s-1.500-2 .5-4z" fill="currentColor"/></svg>`,
  undo: `<svg viewBox="0 0 24 24"><path d="M9 5 4 10l5 5M4 10h10a5 5 0 0 1 0 10h-3"/></svg>`,
  clear: `<svg viewBox="0 0 24 24"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/></svg>`,
};
const store = { get: (k: string) => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k: string, v: string) => { try { localStorage.setItem(k, v); } catch { /* privater Modus */ } } };
const random = (n: number, abc: string) => Array.from({ length: n }, () => abc[Math.floor(Math.random() * abc.length)]).join("");
const ROOM = /^[A-Z0-9]{4}$/;

// Ton: im Browser erzeugt, startet mit dem ersten Fingertipp
let audio: AudioContext | null = null;
// iPhones geben den Ton erst beim Loslassen frei, darum mehrere Ereignisse
for (const k of ["pointerdown", "pointerup", "click", "keydown"]) addEventListener(k, () => { try { audio ??= new AudioContext(); if (audio.state !== "running") void audio.resume(); } catch { /* ohne Ton */ } }, { capture: true });
function sound(wave: OscillatorType, from: number, to: number, seconds: number, volume: number, delay = 0): void {
  if (audio?.state !== "running") return;
  const t = audio.currentTime + delay, o = audio.createOscillator(), g = audio.createGain();
  o.type = wave; o.frequency.setValueAtTime(from, t); o.frequency.exponentialRampToValueAtTime(to, t + seconds);
  g.gain.setValueAtTime(volume, t); g.gain.exponentialRampToValueAtTime(0.001, t + seconds);
  o.connect(g).connect(audio.destination); o.start(t); o.stop(t + seconds);
}

document.body.innerHTML = `
  <main id="page"></main>
  <main id="play" hidden>
    <header><span id="round"></span><div id="word" aria-live="polite"></div><span id="clock"></span></header>
    <div id="board"><div id="sheet"><div id="veil" hidden></div></div></div>
    <aside>
      <div id="tools" hidden>
        <div class="inks">${INKS.map((c, i) => `<button data-ink="${i}" style="--c:${c}" aria-label="Farbe ${i + 1}"></button>`).join("")}</div>
        <div class="kit">${SIZES.map((_, i) => `<button data-size="${i}" aria-label="Stiftgröße ${i + 1}"><i style="--s:${[5, 10, 17, 26][i]}px"></i></button>`).join("")}
          <button data-fill aria-label="Fläche füllen">${ICON.fill}</button><button data-undo aria-label="Zurück">${ICON.undo}</button><button data-clear aria-label="Alles löschen">${ICON.clear}</button></div>
      </div>
      <form id="guess" hidden><input id="tip" maxlength="40" placeholder="Was ist das?" aria-label="Dein Tipp" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="send"><button class="go">Tippen</button></form>
      <p id="note" aria-live="polite"></p>
      <ul id="people"></ul>
      <ol id="feed"></ol>
      <button id="quit" hidden>Spiel beenden</button>
    </aside>
  </main>
  <div id="net" hidden>Verbindung weg, ich versuche es weiter …</div>`;
const $ = <T extends HTMLElement>(q: string) => document.querySelector<T>(q)!;
const page = $("#page"), play = $("#play"), veil = $("#veil"), feed = $("#feed"), note = $("#note"), tip = $<HTMLInputElement>("#tip"), sheet = $("#sheet");
const paper = new Paper();
sheet.prepend(paper.canvas);

const q = new URLSearchParams(location.search), watch = q.get("watch") === "1";
const own = q.get("pid") ?? q.get("partyPid") ?? store.get("kit-pid") ?? random(14, "abcdefghijkmnpqrstuvwxyz23456789");
if (!q.has("pid") && !q.has("partyPid")) store.set("kit-pid", own);
const pid = watch ? "tv" + random(10, "abcdefghijkmnpqrstuvwxyz") : own;
let name = (q.get("name") ?? store.get("kit-name") ?? "").slice(0, 14), room = (q.get("room") ?? "").toUpperCase();
let ws: WebSocket | null = null, s: StateMsg | null = null, ends = 0, qr = "", gallery: { name: string; word: string; ink: Ink[] }[] = [], turn = "", beep = 0, catsOpen = false;
let ink = 0, size = 1, filling = false;
document.body.classList.toggle("tv", watch);
const send = (m: object) => { if (ws?.readyState === 1) ws.send(JSON.stringify(m)); };

// ---------- Verbindung ----------
function connect(): void {
  ws = new WebSocket(`${location.protocol === "https:" ? "wss" : "ws"}://${location.host}/ws/malen-raten?${new URLSearchParams({ room, pid, name, ...(watch ? { watch: "1" } : {}) })}`);
  ws.onopen = () => { $("#net").hidden = true; };
  ws.onmessage = (e) => {
    const m = JSON.parse(e.data as string);
    if (m.t === "state") { const was = s; s = m as StateMsg; ends = performance.now() + s.left; show(was); }
    else if (m.t === "ink") { if (m.full) { stopStroke(); paper.load(m.ops); } else for (const o of m.ops as Ink[]) paper.apply(o); }
    else if (m.t === "say") say(m);
    else if (m.t === "gallery") { gallery = m.items; if (s?.phase === "end") finale(); }
  };
  ws.onclose = () => { $("#net").hidden = false; stopStroke(); setTimeout(connect, 1000); };
}
function enter(code: string): void {
  room = code;
  const u = new URL(location.href);
  u.searchParams.set("room", room);
  if (name) { u.searchParams.set("name", name); store.set("kit-name", name); }
  history.replaceState(null, "", u);
  void fetch("/api/info").then((r) => r.json()).then((i: { advertisedHost?: string }) => {
    const local = /^(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(location.hostname);
    const c = (window as any).qrcode(0, "M");
    c.addData(`${location.protocol}//${local && i.advertisedHost ? i.advertisedHost : location.host}/g/malen-raten/?room=${room}`); c.make();
    qr = c.createSvgTag({ cellSize: 4, margin: 2, scalable: true });
    if (s?.phase === "lobby") lobby();
  }).catch(() => {});
  connect();
}

// ---------- Seiten ----------
const dot = (i: number) => `<i class="dot" style="background:${WHO[i % WHO.length]}"></i>`;
function door(): void {
  page.innerHTML = `<section class="card door"><h1>Malen und Raten</h1>
    <label>Dein Name<input id="name" maxlength="14" autocomplete="nickname" value="${esc(name)}"></label>
    <button class="go" data-do="${room ? "join" : "new"}">${room ? `Raum ${esc(room)} betreten` : "Neue Runde"}</button>
    ${room ? "" : `<form id="code"><label>Raumcode<input name="c" maxlength="4" autocapitalize="characters" autocomplete="off"></label><button>Beitreten</button></form>`}
    <a href="/">Zur Startseite</a></section>`;
  document.querySelector<HTMLFormElement>("#code")?.addEventListener("submit", (e) => { e.preventDefault(); const c = String(new FormData(e.target as HTMLFormElement).get("c")).toUpperCase(); if (ROOM.test(c)) { readName(); enter(c); } });
}
const readName = () => { name = ($<HTMLInputElement>("#name")?.value ?? name).trim().slice(0, 14); };

function lobby(): void {
  const l = s!, enough = l.players.filter((p) => p.on).length >= 2, boss = l.players.find((p) => p.on), code = qr ? `<div class="qr">${qr}<p>Scannen zum Mitspielen</p></div>` : "";
  const chosen = !l.cats.length ? "Alle" : l.cats.length > 3 ? `${l.cats.length} ausgewählt` : l.cats.map((c) => CATS[c]).join(", ");
  page.innerHTML = `<section class="card lobby"><header><h1>Malen und Raten</h1><span>Raum <b>${l.code}</b></span></header>
    <div class="cols"><div><h2>Mit dabei</h2><ul class="crowd">${l.players.map((p, i) => `<li class="${i === l.you ? "me" : ""} ${p.on ? "" : "off"}">${dot(p.color)}${esc(p.name)}</li>`).join("") || "<li>Noch niemand</li>"}</ul>
      ${l.you < 0 && !watch ? "<p>Alle Plätze sind belegt. Du schaust zu.</p>" : ""}</div>
    <div class="opts">${(Object.keys(OPTIONS) as OptionKey[]).map((k) => `<fieldset ${l.boss ? "" : "disabled"}><legend>${OPTIONS[k].label}</legend>${OPTIONS[k].values.map(([v, t]) => `<button data-set="${k}" data-v="${v}" aria-pressed="${l.settings[k] === v}">${t}</button>`).join("")}</fieldset>`).join("")}
      ${watch || !l.boss ? `<p><b>Kategorien</b><br>${chosen}</p>` : `<details id="cats" ${catsOpen ? "open" : ""}><summary>Kategorien: ${chosen}</summary><fieldset><button data-cat="alle" aria-pressed="${!l.cats.length}">Alle</button>${(Object.keys(CATS) as Cat[]).map((c) => `<button data-cat="${c}" aria-pressed="${l.cats.includes(c)}">${CATS[c]}</button>`).join("")}</fieldset></details>`}</div>
    ${watch ? code : ""}</div>
    <footer>${l.boss && enough ? `<button class="go" data-do="start">Los geht's</button>` : `<p>${enough ? `${esc(boss?.name ?? "")} startet das Spiel.` : "Es braucht mindestens zwei, ab drei macht es richtig Spaß."}</p>`}</footer>${watch || !l.boss ? "" : code}
    <details ${watch ? "hidden" : ""}><summary>So wird gespielt</summary><p>Reihum malt jeder. Bist du dran, zählt dein Handy 3, 2, 1, dann siehst du fünf Sekunden lang deinen Begriff und malst los. Einmal darfst du ihn tauschen. Alle anderen tippen, was es ist. Wer schnell richtig liegt, bekommt mehr Punkte, und auch der Maler verdient mit, je besser geraten wird. Buchstaben und Zahlen zu malen ist geschummelt.</p></details></section>`;
}

function finale(): void {
  const l = s!, order = l.players.map((p) => p).sort((a, b) => b.score - a.score), top = order[0]?.score ?? 0, best = order.filter((p) => p.score === top && top > 0);
  page.innerHTML = `<section class="card finale"><header><h1>${best.length ? `${best.map((p) => esc(p.name)).join(", ").replace(/, ([^,]*)$/, " und $1")} ${best.length > 1 ? "gewinnen" : "gewinnt"}!` : "Niemand hat gepunktet"}</h1></header>
    <div class="cols"><ol class="crowd">${order.map((p) => `<li>${dot(p.color)}<span>${esc(p.name)}</span><b>${p.score}</b></li>`).join("")}</ol><div class="gallery"></div></div>
    <footer>${l.boss ? `<button class="go" data-do="start">Noch einmal</button><button data-do="lobby">Zur Aufstellung</button>` : `<p>${esc(l.players.find((p) => p.on)?.name ?? "")} startet die nächste Partie.</p>`}</footer></section>`;
  const box = $(".gallery"), p = new Paper();
  for (const it of gallery) {
    p.load(it.ink);
    const c = document.createElement("canvas"), f = document.createElement("figure"), t = document.createElement("figcaption");
    c.width = 480; c.height = 360;
    const g = c.getContext("2d")!; g.imageSmoothingQuality = "high"; g.drawImage(p.canvas, 0, 0, 480, 360);
    t.innerHTML = `<b>${esc(it.word)}</b> von ${esc(it.name)}`;
    f.append(c, t); box.append(f);
  }
}

const blanks = (m: string) => m.split(" ").map((w) => `<span>${[...w].map((c) => (c === "_" ? "<i></i>" : `<b>${esc(c)}</b>`)).join("")}</span>`).join("");

function show(was: StateMsg | null): void {
  const l = s!, playing = l.phase !== "lobby" && l.phase !== "end", draws = l.you >= 0 && l.you === l.drawer, artist = l.players[l.drawer]?.name ?? "";
  page.hidden = playing; play.hidden = !playing;
  if (l.phase !== was?.phase) page.scrollTop = 0;
  if (l.phase === "lobby") { gallery = []; return lobby(); }
  if (l.phase === "end") { if (was?.phase !== "end") [523, 659, 784, 1047].forEach((f, i) => sound("triangle", f, f, 0.25, 0.15, i * 0.12)); return finale(); }

  if (l.phase === "ready" && was?.phase !== "ready") { stopStroke(); paper.load([]); feed.innerHTML = ""; note.textContent = ""; tip.value = ""; ink = 0; size = 1; filling = false; tools(); }
  if (l.phase !== was?.phase) {
    stopStroke();
    beep = 0;
    if (l.phase === "draw") { sound("triangle", 520, 780, 0.15, 0.15); if (draws) buzz(60); }
    if (l.phase === "show" && draws) { buzz([90, 40, 90]); sound("triangle", 880, 1320, 0.45, 0.35); }
    if (l.phase === "reveal") { sound("triangle", 700, 500, 0.3, 0.15); tip.blur(); }
  }
  const me = l.players[l.you], guessing = l.phase === "draw" && !!me && !draws && !me.got;
  document.body.classList.toggle("drawing", draws && l.phase !== "reveal");
  $("#round").textContent = l.phase === "draw" && l.cat ? CATS[l.cat] : `Runde ${l.round} von ${l.rounds}`;
  $("#word").innerHTML = l.phase === "ready" || l.phase === "show" ? "" : l.word ? `<strong>${esc(l.word)}</strong>` : blanks(l.mask);
  $("#word").setAttribute("aria-label", l.word || (l.mask ? `${[...l.mask].filter((c) => c === "_").length} Buchstaben fehlen` : ""));
  $("#tools").hidden = !draws || l.phase !== "draw";
  $("#guess").hidden = !guessing;
  $("#quit").hidden = !l.boss;
  if (l.phase === "draw" && me?.got && !was?.players[l.you]?.got) note.textContent = "Richtig! Jetzt nichts verraten.";
  if (l.you < 0 && !watch) note.textContent = "Du schaust zu.";

  $("#people").innerHTML = l.players.map((p, i) => ({ p, i })).sort((a, b) => b.p.score - a.p.score)
    .map(({ p, i }) => `<li class="${p.got ? "got" : ""} ${p.on ? "" : "off"} ${i === l.you ? "me" : ""}">${dot(p.color)}<span>${esc(p.name)}${i === l.drawer ? " <em>malt</em>" : ""}</span><b>${p.score}</b></li>`).join("");

  // Tafel über dem Blatt nur neu bauen, wenn sich etwas ändert, sonst gehen Fingertipps verloren
  const key = `${l.phase}|${l.round}|${l.drawer}|${l.phase === "draw" ? "" : l.word}|${l.cat}|${l.waiting}`;
  if (key === turn) return;
  turn = key;
  veil.hidden = l.phase === "draw";
  veil.className = l.phase;
  if (l.phase === "ready") veil.innerHTML = `<p>${draws ? "Du bist dran!" : `${esc(artist)} ist dran`}</p><div class="count" aria-hidden="true"></div>`;
  if (l.phase === "show") veil.innerHTML = draws ? `<p>${CATS[l.cat as Cat]}</p><h2 class="term">${esc(l.word)}</h2><div class="fuse"><i style="animation-duration:${l.left}ms"></i></div>${l.swap ? `<button data-swap>Anderer Begriff</button>` : ""}` : `<p>${esc(artist)} malt gleich, Kategorie</p><h2 class="term">${CATS[l.cat as Cat]}</h2>`;
  count();
  if (l.phase === "reveal") {
    const got = l.players.filter((p) => p.gain).sort((a, b) => b.gain - a.gain);
    veil.innerHTML = `<h2>${esc(l.word || "Pause")}</h2><ul>${got.map((p) => `<li>${dot(p.color)}${esc(p.name)} <b>+${p.gain}</b></li>`).join("") || (l.word ? "<li>Das hat niemand erkannt.</li>" : "")}</ul>${l.waiting ? "<p>Warte, bis wieder jemand da ist …</p>" : ""}`;
  }
}

function say(m: { i: number; kind: string; text: string }): void {
  const p = s?.players[m.i], mine = m.i === s?.you;
  if (!p) return;
  if (m.kind === "close") { note.textContent = `„${m.text}“ ist ganz knapp daneben!`; sound("triangle", 500, 620, 0.12, 0.15); buzz(30); return; }
  if (mine && m.kind === "wrong") note.textContent = "";
  const li = document.createElement("li");
  li.className = m.kind;
  li.innerHTML = `${dot(p.color)}<b>${esc(p.name)}</b> ${m.kind === "right" ? "hat es!" : esc(m.text)}`;
  feed.prepend(li);
  while (feed.children.length > 12) feed.lastChild!.remove();
  if (m.kind === "right") { sound("triangle", 660, 990, 0.18, 0.2); if (mine) buzz([40, 40, 80]); }
}

/** 3, 2, 1: groß auf allen Geräten, Ton und Rütteln nur beim Maler */
function count(): void {
  const n = $(".count");
  if (!s || s.phase !== "ready" || !n) return;
  const left = Math.max(1, Math.min(3, Math.ceil((ends - performance.now()) / 1000)));
  if (n.textContent === String(left)) return;
  n.textContent = String(left);
  n.getAnimations().forEach((a) => { a.cancel(); a.play(); });
  if (s.you >= 0 && s.you === s.drawer) { sound("triangle", 587, 587, 0.22, 0.35); buzz(50); }
}
setInterval(count, 40);

setInterval(() => {
  if (!s || play.hidden) return;
  const left = Math.max(0, Math.ceil((ends - performance.now()) / 1000)), c = $("#clock");
  if (c.textContent !== String(left)) c.textContent = String(left);
  c.hidden = s.phase === "ready" || s.phase === "show";
  c.classList.toggle("hurry", s.phase === "draw" && left <= 10);
  if (s.phase === "draw" && left <= 5 && left > 0 && beep !== left) { beep = left; sound("sine", 880, 880, 0.06, 0.12); }
}, 200);

// ---------- Malen ----------
function tools(): void {
  document.querySelectorAll<HTMLElement>("[data-ink]").forEach((b) => b.setAttribute("aria-pressed", String(Number(b.dataset.ink) === ink)));
  document.querySelectorAll<HTMLElement>("[data-size]").forEach((b) => b.setAttribute("aria-pressed", String(!filling && Number(b.dataset.size) === size)));
  $("[data-fill]").setAttribute("aria-pressed", String(filling));
}
let out: Ink[] = [], pen = -1, lx = 0, ly = 0;
const put = (op: Ink) => {
  paper.apply(op);
  const last = out.at(-1);
  if (op[0] === "p" && last?.[0] === "p" && last.length < 400) last.push(...(op.slice(1) as number[])); else out.push([...op]);
};
const flush = () => { while (out.length) send({ t: "ink", ops: out.splice(0, 50) }); };
setInterval(flush, 50);
function stopStroke(): void { pen = -1; out = []; }
const canDraw = () => !!s && s.phase === "draw" && s.you >= 0 && s.you === s.drawer && ws?.readyState === 1;
const spot = (e: PointerEvent): [number, number] => { const r = paper.canvas.getBoundingClientRect(); return [Math.round(Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * W), Math.round(Math.max(0, Math.min(1, (e.clientY - r.top) / r.height)) * H)]; };
paper.canvas.addEventListener("pointerdown", (e) => {
  if (!canDraw() || pen >= 0 || e.button) return;
  e.preventDefault();
  const [x, y] = spot(e);
  if (filling) { put(["f", ink, Math.min(x, W - 1), Math.min(y, H - 1)]); return; }
  pen = e.pointerId; lx = x; ly = y;
  try { paper.canvas.setPointerCapture(pen); } catch { /* Finger schon weg */ }
  put(["s", ink, size, x, y]);
});
paper.canvas.addEventListener("pointermove", (e) => {
  if (e.pointerId !== pen || !canDraw()) return;
  const pts: number[] = [], all = e.getCoalescedEvents?.() ?? [];
  for (const q of all.length ? all : [e]) { const [x, y] = spot(q); if (Math.hypot(x - lx, y - ly) < 4) continue; pts.push(x, y); lx = x; ly = y; }
  if (pts.length) put(["p", ...pts]);
});
for (const k of ["pointerup", "pointercancel"] as const) paper.canvas.addEventListener(k, (e) => { if (e.pointerId === pen) pen = -1; });
// Langes Drücken und Wischen soll malen, nicht die Seite bewegen
paper.canvas.addEventListener("touchstart", (e) => { if (canDraw()) e.preventDefault(); }, { passive: false });
paper.canvas.addEventListener("contextmenu", (e) => e.preventDefault());

// ---------- Knöpfe ----------
$("#guess").addEventListener("submit", (e) => {
  e.preventDefault();
  const text = tip.value.trim();
  if (text) send({ t: "guess", text });
  tip.value = ""; tip.focus(); // Tastatur offen lassen
});
document.addEventListener("click", (e) => {
  const b = (e.target as HTMLElement).closest("button"), d = b?.dataset;
  if (!b || !d) return;
  if (d.do === "new" || d.do === "join") { readName(); enter(room || random(4, "ABCDEFGHJKLMNPQRSTUVWXYZ23456789")); }
  else if (d.do) send({ t: d.do });
  else if (d.set) send({ t: "set", key: d.set, v: d.v });
  else if (d.cat) send({ t: "cat", id: d.cat });
  else if ("swap" in d) send({ t: "swap" });
  else if (d.ink) { ink = Number(d.ink); tools(); }
  else if (d.size) { size = Number(d.size); filling = false; tools(); }
  else if ("fill" in d) { filling = !filling; tools(); }
  else if ("undo" in d && canDraw() && paper.ink.length) { pen = -1; put(["u"]); }
  else if ("clear" in d && canDraw() && paper.ink.length) { pen = -1; put(["x"]); }
  else if (b.id === "quit" && confirm("Spiel für alle beenden?")) send({ t: "lobby" });
});
document.addEventListener("toggle", (e) => { const t = e.target as HTMLDetailsElement; if (t.id === "cats") catsOpen = t.open; }, true);
tools();
if (ROOM.test(room) && (watch || name)) enter(room); else { if (!ROOM.test(room)) room = ""; if (watch) enter(random(4, "ABCDEFGHJKLMNPQRSTUVWXYZ23456789")); else door(); }
