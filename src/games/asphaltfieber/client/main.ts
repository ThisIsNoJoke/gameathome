// src/games/asphaltfieber/client/main.ts — Verbindung, Aufstellung, Steuerung und Anzeigen. Das Bild zeichnet stage.ts (Handy) oder tv.ts (Fernseher).
import { esc } from "../../../kit/client";
import { CARS, carIndex } from "../cars";
import type { LobbyMsg } from "../../../kit/rooms";
import { assist } from "../bots";
import { type Car, gear, type Input } from "../physics";
import { COUNTDOWN, type Intro, type Snap } from "../race";
import { clamp, getTrack, TRACKS } from "../track";
import { Sound } from "./audio";
import { PAINT } from "./car";
import { Drive, Feed } from "./drive";
import { CAMS, type Level, Stage } from "./stage";
import { Tv } from "./tv";

const $ = <T extends HTMLElement>(q: string) => document.querySelector<T>(q)!;
const store = { get: (k: string) => { try { return localStorage.getItem(`af-${k}`); } catch { return null; } }, set: (k: string, v: string) => { try { localStorage.setItem(`af-${k}`, v); } catch { /* privater Modus */ } } };
const random = (n: number, abc: string) => Array.from({ length: n }, () => abc[Math.floor(Math.random() * abc.length)]).join("");
const buzz = (ms: number | number[]) => { try { if (!watch) navigator.vibrate?.(ms); } catch { /* iPhone */ } };
const fmt = (s: number, d = 2) => (s ? `${Math.floor(s / 60)}:${(s % 60).toFixed(d).padStart(d + 3, "0")}` : "–");
const LEVELS = ["", "leicht", "mittel", "schwer"];

const q = new URLSearchParams(location.search), watch = q.get("watch") === "1", touch = matchMedia("(pointer: coarse)").matches;
const own = q.get("pid") ?? q.get("partyPid") ?? store.get("pid") ?? random(14, "abcdefghijkmnpqrstuvwxyz23456789"); if (!q.has("pid") && !q.has("partyPid")) store.set("pid", own);
const pid = watch ? "tv" + random(10, "abcdefghijkmnpqrstuvwxyz") : own;
let name = (q.get("name") ?? store.get("name") ?? "").slice(0, 14);

const strong = !touch || (devicePixelRatio >= 2.5 && (/iPhone|iPad/.test(navigator.userAgent) || (navigator.hardwareConcurrency ?? 4) >= 8));
/** Einstellungen dieses Geräts */
const PREFS = {
  hilfe: { label: "Fahrhilfe", values: ["viel", "etwas", "keine"], std: "etwas", hint: "Viel: das Auto lenkt und bremst mit. Etwas: es hält die Spur und bremst, wenn du zu schnell bist." },
  gas: { label: "Gas", values: ["automatisch", "selbst"], std: "automatisch", hint: "" },
  lenkung: { label: "Lenkung", values: ["ruhig", "normal", "direkt"], std: "normal", hint: "" },
  seite: { label: "Lenken", values: ["links", "rechts"], std: "links", hint: "Auf welcher Seite der Daumen lenkt. Bremse und Gas liegen gegenüber." },
  kamera: { label: "Kamera", values: [...CAMS] as string[], std: "Verfolger", hint: "" },
  grafik: { label: "Grafik", values: ["sparsam", "mittel", "hoch", "ultra"], std: strong ? "ultra" : "hoch", hint: "Wird es zu langsam, rechnet das Spiel von selbst mit weniger Bildpunkten. Eine selbst gewählte Stufe bleibt." },
};
type Pref = keyof typeof PREFS;
// „grafik“ hieß früher auch die selbsttätig gesenkte Stufe; „stufe“ hat nur ein Mensch gewählt, „auto“ das Spiel gesenkt
const pref = (k: Pref) => { const p = PREFS[k], v = [k === "grafik" ? store.get("stufe") : store.get(k), k === "grafik" ? store.get("auto") : null].find((x) => x && p.values.includes(x)); return v ?? p.std; };

document.body.classList.toggle("tv", watch);
document.body.innerHTML = `<canvas id="view"></canvas><div id="hud" hidden>
    <div id="pos" class="num"><b></b><small></small></div><div id="times"></div><div id="gap"></div><canvas id="mini" width="208" height="208"></canvas>
    <div id="gauge"><svg viewBox="0 0 190 80"><path d="M12 76A84 84 0 0 1 178 76" fill="none" stroke="#0009" stroke-width="11"/><path id="arc" d="M12 76A84 84 0 0 1 178 76" fill="none" stroke="#f3f1ea" stroke-width="7" pathLength="100" stroke-dasharray="0 200"/><path d="M160.500 42.500A84 84 0 0 1 178 76" fill="none" stroke="#ff3b1f" stroke-width="3" transform="translate(6 -3)"/></svg><b id="speed" class="num"></b><b id="gearN" class="num"></b><small>km/h</small></div></div>
  <div id="lights" class="lights" hidden><i></i><i></i><i></i><i></i><i></i></div><div id="say" class="num" style="position:fixed;pointer-events:none;text-shadow:0 2px 8px #000"></div>
  <div id="pads" hidden><div id="steer"></div><div id="feet"></div></div><div id="ctl" hidden><div id="wheel"><i></i></div><div id="gas" class="pedal">Gas</div><div id="brake" class="pedal">Bremse</div></div>
  <button id="backBtn" hidden data-do="back">Zurück auf die Strecke</button><button id="menuBtn" hidden aria-label="Menü"><svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
  <div id="tower"></div><div id="feed"></div><main id="ui"></main><dialog id="menu"></dialog><div id="net" hidden>Verbindung weg, ich versuche es weiter …</div>`;
$("#lights").style.position = "fixed";
const canvas = $<HTMLCanvasElement>("#view"), ui = $("#ui"), menu = $<HTMLDialogElement>("#menu"), hud = $("#hud"), sound = new Sound();
let stage: Stage | null = null, tv: Tv | null = null, broken = "";
if (watch) tv = new Tv(canvas, $("#tower"), $("#feed"));
else try { stage = new Stage(canvas, pref("grafik") as Level); } catch { broken = "Dieser Browser kann kein WebGL. Bitte Chrome oder Safari in aktueller Fassung nutzen."; }

let ws: WebSocket | null = null, lobby: LobbyMsg | null = null, intro: Intro | null = null, drive: Drive | null = null, snap: Snap | null = null, joinUrl = "", ended = false, loading = false, scene = "", shown: Drive | null = null;
/** got: letzter angekommener Takt, quiet: Sekunden ohne Nachricht */
let got = 0, told = 0, quiet = 0;
const feed = new Feed(), send = (m: object) => { if (ws?.readyState === 1) ws.send(JSON.stringify(m)); };

/** Eigenes Auto, bleibt auf diesem Gerät gemerkt */
const myCar = () => Math.max(0, carIndex(store.get("auto-modell")));

// ---------- Verbindung ----------
function connect(): void {
  quiet = 0;
  ws = new WebSocket(`${location.protocol === "https:" ? "wss" : "ws"}://${location.host}/ws/asphaltfieber?${new URLSearchParams({ pid, name, ...(watch ? { watch: "1" } : {}) })}`);
  ws.onopen = () => { $("#net").hidden = true; if (!watch) send({ t: "car", v: CARS[myCar()].id }); };
  ws.onmessage = (e) => {
    const m = JSON.parse(e.data as string); quiet = 0;
    if (m.t === "lobby") { lobby = m as LobbyMsg; if (!lobby.running) { feed.reset(); drive = null; snap = null; intro = null; tv?.stop(); } prepare(); show(); }
    else if (m.t === "start") { intro = m as Intro; feed.reset(); got = told = 0; snap = null; ended = false; say(""); tv?.start(intro); if (stage) { drive = new Drive(getTrack(intro.track), lobby!.you, intro.seats.length, (x) => send({ ...x, got })); lastHud = ""; miniPath = null; } prepare(); show(); }
    else { const s = feed.take(m); if (!s) return; snap = s; got = m.n;
      // Bestätigen, damit der Server für langsame Geräte Stände auslässt, statt sie zu stauen. Wer fährt, bestätigt mit jeder Eingabe
      if ((watch || !drive || drive.you < 0) && (m.t === "s" || got - told >= 3)) { told = got; send({ t: "got", got }); }
      tv?.snap(snap); if (drive) { drive.snap(snap); events(snap); } if (snap.over !== ended) { ended = snap.over; setTimeout(show, 1800); } }
  };
  ws.onclose = () => { $("#net").hidden = false; setTimeout(connect, 1000); };
}
/** Im WLAN kann eine Verbindung tot sein, ohne dass der Browser es merkt: Das Bild bliebe stehen. Im Rennen kommt immer etwas, sonst neu verbinden */
setInterval(() => {
  if (!ws || !lobby?.running || document.hidden) { quiet = 0; return; }
  if (++quiet < 5) return;
  const old = ws; old.onopen = old.onmessage = old.onclose = null; old.close(); $("#net").hidden = false; connect();
}, 1000);
/** Strecke und Autos laden. In der Aufstellung steht das eigene Auto schon auf der gewählten Strecke */
function prepare(): void {
  const l = lobby; if (!l) return;
  if (tv) { if (!l.running) tv.show(l.settings.track); return; }
  if (!stage) return;
  const track = intro?.track ?? l.settings.track, cars = intro ? intro.seats : [{ color: l.seats[l.you]?.color ?? 0, car: myCar() }], you = intro ? l.you : 0, key = `${track}|${cars.map((c) => `${c.color}.${c.car}`)}|${you}|${stage.level}|${!!intro}`;
  if (key === scene) { shown = intro ? drive : shown; return; }
  scene = key; loading = true; busy();
  const d = intro ? drive! : new Drive(getTrack(track), 0, 1, () => {});
  if (!intro) d.snap({ n: 0, over: false, ev: [], c: [start(track)] });
  void stage.load(getTrack(track), cars, you).then(() => { if (scene === key) { shown = d; loading = false; busy(); } }).catch((e) => { console.error(e); loading = false; broken = "Die Strecke ließ sich nicht laden. Bitte die Seite neu laden."; show(); });
}
const start = (id: string): number[] => { const t = getTrack(id), i = t.n - 4; return [t.x[i] - Math.cos(t.h[i]) * -2.7, t.z[i] + Math.sin(t.h[i]) * -2.7, t.h[i], 0, 0, 0, 0, i, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0]; };
function busy(): void { let b = $("#busy"); if (!loading) return b?.remove(); if (!b) { b = document.createElement("div"); b.id = "busy"; b.className = "busy"; document.body.append(b); } b.textContent = "Strecke wird geladen …"; }
function enter(): void {
  const u = new URL(location.href); if (name) { u.searchParams.set("name", name); store.set("name", name); } history.replaceState(null, "", u);
  ui.innerHTML = `<section class="door"><p>Verbinde …</p></section>`;
  void fetch("/api/info").then((r) => r.json()).then((i: { advertisedHost?: string }) => { const local = /^(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(location.hostname); joinUrl = `${location.protocol}//${local && i.advertisedHost ? i.advertisedHost : location.host}/join`; show(); }).catch(() => {});
  connect();
}

// ---------- Oberfläche ----------
const chip = (c: number) => `<span class="chip" style="--c:${PAINT[c % 8].a}"></span>`;
const prefs = () => `<div class="two">${(Object.keys(PREFS) as Pref[]).map((k) => `<fieldset><legend>${PREFS[k].label}</legend><div class="pick">${PREFS[k].values.map((v) => `<button data-pref="${k}" data-v="${v}" aria-pressed="${pref(k) === v}">${v[0].toUpperCase() + v.slice(1)}</button>`).join("")}</div>${PREFS[k].hint ? `<small>${PREFS[k].hint}</small>` : ""}</fieldset>`).join("")}</div>`;
const readName = () => { name = ($<HTMLInputElement>("#name")?.value ?? name).trim().slice(0, 14); };
function door(): void {
  ui.innerHTML = `<section class="door"><h1>Asphaltfieber</h1><label>Dein Name<input id="name" maxlength="14" autocomplete="nickname" value="${esc(name)}"></label><button class="go" data-do="join">Mitfahren</button><a href="/">Zur Startseite</a></section>`;
}
let qr = "";
function makeQr(): string { if (!qr && joinUrl && "qrcode" in window) { const c = (window as any).qrcode(0, "M"); c.addData(joinUrl); c.make(); qr = c.createSvgTag({ cellSize: 4, margin: 2, scalable: true }); } return qr; }
function lobbyView(l: LobbyMsg): void {
  const boss = l.seats.find((s) => !s.bot && s.on), t = TRACKS.find((x) => x.id === l.settings.track)!;
  if (watch) { ui.innerHTML = `<section class="tvlobby"><div><h1>Asphalt&shy;fieber</h1><p class="soft">Gefahren wird auf dem Handy. Hier läuft das Rennen von oben.</p></div><ol>${l.seats.map((s) => `<li>${chip(s.color)}<span class="who">${esc(s.name)}</span></li>`).join("")}</ol><div><h2>${esc(t.name)}</h2><p class="soft">${esc(t.text)}, ${(getTrack(t.id).length / 1000).toFixed(1).replace(".", ",")} km, ${l.settings.laps} ${l.settings.laps === "1" ? "Runde" : "Runden"}</p></div><div class="qr">${makeQr()}<p>Scannen und mitfahren${boss ? `<br><span class="soft">${esc(boss.name)} startet</span>` : ""}</p></div></section>`; return; }
  const me = l.seats[l.you], old = ui.querySelector(".scroll"), top = old?.scrollTop ?? 0, open = [...ui.querySelectorAll("details")].map((d) => d.open);
  ui.innerHTML = `${me ? `<div class="mine"><button class="chip" data-do="color" style="--c:${PAINT[me.color].a}" aria-label="Andere Farbe">↻</button><span style="text-shadow:0 1px 4px #000">${PAINT[me.color].name}</span></div>` : ""}<section class="lobby"><div class="scroll"><header><h1>Asphaltfieber</h1></header>
    ${broken ? `<p>${broken}</p>` : ""}${l.options.map((o) => `<fieldset${l.boss ? "" : " disabled"}><legend>${esc(o.label)}</legend><div class="pick">${o.values.map((v) => `<button data-do="set" data-key="${o.key}" data-v="${v.v}" aria-pressed="${l.settings[o.key] === v.v}">${esc(v.label)}</button>`).join("")}</div>${o.key === "track" ? `<small>${esc(t.text)}, ${(getTrack(t.id).length / 1000).toFixed(1).replace(".", ",")} km</small>` : ""}</fieldset>`).join("")}
    ${me ? `<fieldset><legend>Dein Auto</legend><div class="pick">${CARS.map((c, i) => `<button data-do="car" data-v="${c.id}" aria-pressed="${i === myCar()}">${c.name}</button>`).join("")}</div><small>${CARS[myCar()].text}. Alle Autos fahren gleich schnell.</small></fieldset>` : ""}
    <div><h2>Am Start: ${l.seats.length} von ${l.max}</h2></div><ul class="seats">${l.seats.map((s, i) => `<li class="${i === l.you ? "me" : ""} ${s.on ? "" : "off"}">${chip(s.color)}<span class="who">${esc(s.name)}</span>${s.bot ? (l.boss ? `<button data-do="bot" data-i="${i}" aria-label="Stärke ändern">${LEVELS[s.bot]}</button>` : `<small>${LEVELS[s.bot]}</small>`) : ""}${l.boss && i !== l.you ? `<button data-do="kick" data-i="${i}" aria-label="${esc(s.name)} entfernen">×</button>` : ""}</li>`).join("")}</ul>${l.boss && l.seats.length < l.max ? `<button class="add" data-do="bot+">+ Computerfahrer</button>` : ""}
    <details><summary>Meine Einstellungen</summary>${prefs()}</details>
    <details><summary>So wird gefahren</summary><ul><li>Handy quer halten. ${pref("seite") === "rechts" ? "Rechter" : "Linker"} Daumen: antippen und zur Seite ziehen lenkt.</li><li>${pref("seite") === "rechts" ? "Linker" : "Rechter"} Daumen: Bremse. Die Seiten lassen sich tauschen. Gas gibt das Auto von selbst, das lässt sich umstellen.</li><li>Vor der Kurve bremsen, nicht darin. Außen anfahren, innen treffen, außen raus.</li><li>Dicht hinter einem anderen Auto zieht dich der Windschatten.</li><li>Am Computer: Pfeiltasten oder WASD, C wechselt die Kamera, R setzt zurück.</li></ul></details>
    <small>Automodell „Car Concept“ von Eric Chadwick und Unity Fan, CC BY 4.0, verändert.</small></div>
    <footer>${l.boss ? `<button class="go" data-do="start">Rennen starten</button>` : `<p>${me ? (boss ? `${esc(boss.name)} startet das Rennen.` : "Wartet auf Mitspieler.") : "Alle Plätze sind belegt. Du schaust zu."}</p>`}</footer></section>`;
  ui.querySelectorAll("details").forEach((d, i) => { d.open = !!open[i]; }); ui.querySelector(".scroll")!.scrollTop = top;
}
function show(): void {
  const l = lobby; if (!l) return;
  const racing = l.running && !(snap?.over && ended); document.body.classList.toggle("ended", l.running && !racing); if (tv) tv.ended = l.running && !racing; const driving = racing && l.you >= 0 && !watch;
  hud.hidden = !racing || watch; $("#pads").hidden = $("#ctl").hidden = !driving; $("#menuBtn").hidden = !l.running || watch; document.body.classList.toggle("manual", pref("gas") === "selbst"); document.body.classList.toggle("swap", pref("seite") === "rechts"); $("#gas").hidden = pref("gas") !== "selbst";
  if (!l.running) { sound.quiet(); say(""); $("#lights").hidden = $("#backBtn").hidden = true; return lobbyView(l); }
  if (racing || !snap || !intro) { ui.innerHTML = l.you < 0 && !watch ? `<p class="spect">Du schaust zu und fährst beim nächsten Rennen mit.</p>` : broken && !watch ? `<p class="spect">${broken}</p>` : ""; return; }
  const o = snap.c.map((c, i) => ({ c, i })).sort((a, b) => a.c[14] - b.c[14]), mine = o.findIndex((x) => x.i === l.you), first = intro.seats[o[0].i].name, best = Math.min(...o.map((x) => x.c[16] || 1e9));
  ui.innerHTML = `<section class="result"><h1>${mine === 0 ? "Gewonnen!" : mine > 0 ? `Platz ${mine + 1}` : `${esc(first)} gewinnt`}</h1><ol>${o.map(({ c, i }, k) => `<li class="${i === l.you ? "me" : ""}"><b class="num">${k + 1}</b>${chip(intro!.seats[i].color)}<span class="who">${esc(intro!.seats[i].name)}</span><span>${c[15] ? (k ? `+${(c[15] - o[0].c[15]).toFixed(2)}` : fmt(c[15])) : "unterwegs"}</span></li>`).join("")}</ol>
    <p class="soft">${mine >= 0 && snap.c[l.you][16] ? `Deine beste Runde: ${fmt(snap.c[l.you][16])}. ` : ""}Schnellste Runde: ${best < 1e9 ? `${fmt(best)} (${esc(intro.seats[o.find((x) => x.c[16] === best)!.i].name)})` : "keine"}</p>
    ${l.boss ? `<div class="btns"><button class="go" data-do="again">Noch ein Rennen</button><button data-do="lobby">Strecke wechseln</button></div>` : `<p class="soft">Gleich geht es weiter.</p>`}</section>`;
}
/** Am iPhone gibt es kein Vollbild, dort zeigt party.js stattdessen eine Anleitung */
const howFull = () => (window as { howFull?: () => void }).howFull;
function openMenu(): void {
  menu.innerHTML = `<h2>Menü</h2>${prefs()}<div class="btns"><button data-do="mute">Ton ${sound.on ? "ausschalten" : "einschalten"}</button>${document.fullscreenEnabled || howFull() ? `<button data-do="full">Vollbild</button>` : ""}${lobby?.boss ? `<button data-do="lobby">Rennen abbrechen</button>` : ""}<a href="/" style="align-self:center">Spiel verlassen</a></div><small>${stage ? `${Math.round(stage.fps)} Bilder pro Sekunde, ${stage.renderer.domElement.width} × ${stage.renderer.domElement.height} Bildpunkte, Stufe ${stage.level}<br>${esc(stage.gpu)}${stage.note ? `<br>${esc(stage.note)}` : ""}` : ""}</small><button data-do="close" class="go">Weiterfahren</button>`;
  if (!menu.open) menu.showModal();
}
document.addEventListener("click", (e) => {
  sound.unlock();
  const el = (e.target as Element).closest<HTMLElement>("[data-do],[data-pref],#menuBtn"); if (!el) return; const d = el.dataset;
  if (el.id === "menuBtn") return openMenu();
  if (d.pref) {
    store.set(d.pref === "grafik" ? "stufe" : d.pref, d.v!); if (stage && d.pref === "grafik") { stage.pinned = true; stage.setLevel(d.v as Level); prepare(); } if (stage && d.pref === "kamera") stage.cam3 = CAMS.indexOf(d.v as (typeof CAMS)[number]);
    if (menu.open) { openMenu(); show(); } else show(); return;
  }
  switch (d.do) {
    case "join": readName(); return enter();
    case "mute": sound.set(!sound.on); return openMenu();
    case "full": if (howFull()) { menu.close(); return howFull()!(); } void (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()).catch(() => {}); return menu.close();
    case "close": return menu.close();
    case "back": return send({ t: "in", back: true });
    case "set": return send({ t: "set", key: d.key, v: d.v });
    case "car": store.set("auto-modell", d.v!); send({ t: "car", v: d.v }); prepare(); return show();
    case "start": case "again": full(); break;
    case "lobby": menu.close();
  }
  send({ t: d.do, i: Number(d.i) });
});
/** Am Handy quer und im Vollbild, wo der Browser es zulässt */
function full(): void { if (!touch || !document.fullscreenEnabled || document.fullscreenElement) return; void document.documentElement.requestFullscreen().then(() => (screen.orientation as unknown as { lock?(o: string): Promise<void> }).lock?.("landscape")).catch(() => {}); }

// ---------- Steuerung ----------
const ctl = { steer: 0, gas: false, brake: false }, keys = new Set<string>(); let soft = 0;
{
  const el = $("#steer"), knob = $("#wheel i"), feet = $("#feet"); let id = -1, ox = 0; const gains: Record<string, number> = { ruhig: 1.35, normal: 1, direkt: 0.72 };
  const place = () => { knob.style.transform = `translateX(${ctl.steer * (Math.min(innerWidth * 0.34, 250) / 2 - 31)}px)`; };
  el.addEventListener("pointerdown", (e) => { sound.unlock(); full(); if (id >= 0) return; id = e.pointerId; try { el.setPointerCapture(id); } catch { /* schon weg */ } ox = e.clientX; });
  el.addEventListener("pointermove", (e) => { if (e.pointerId !== id) return; const R = clamp(innerWidth * 0.1, 58, 96) * gains[pref("lenkung")]; let x = e.clientX - ox; if (Math.abs(x) > R) { ox += x - Math.sign(x) * R; x = Math.sign(x) * R; } const v = x / R; ctl.steer = Math.sign(v) * Math.abs(v) ** 1.35; place(); });
  const up = (e: PointerEvent) => { if (e.pointerId !== id) return; id = -1; ctl.steer = 0; place(); }; el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up);
  // Hälfte gegenüber der Lenkung: bei automatischem Gas ist alles Bremse, sonst außen Gas, innen Bremse. Ein Daumen darf hinüberrollen
  const on = new Map<number, number>(), read = () => { const manual = pref("gas") === "selbst"; ctl.gas = ctl.brake = false; for (const x of on.values()) if (manual && (pref("seite") === "rechts" ? x < 116 + 8 : x > innerWidth - 116 - 8)) ctl.gas = true; else ctl.brake = true; $("#gas").classList.toggle("on", ctl.gas); $("#brake").classList.toggle("on", ctl.brake); };
  feet.addEventListener("pointerdown", (e) => { sound.unlock(); try { feet.setPointerCapture(e.pointerId); } catch { /* schon weg */ } on.set(e.pointerId, e.clientX); read(); if (ctl.brake) buzz(8); });
  feet.addEventListener("pointermove", (e) => { if (on.has(e.pointerId)) { on.set(e.pointerId, e.clientX); read(); } }); for (const k of ["pointerup", "pointercancel"] as const) feet.addEventListener(k, (e) => { on.delete(e.pointerId); read(); });
}
window.addEventListener("keydown", (e) => { if (document.activeElement instanceof HTMLInputElement || !lobby?.running || menu.open) return; if (e.code === "Space" || e.code.startsWith("Arrow")) e.preventDefault(); if (e.repeat) return; keys.add(e.code); if (e.code === "KeyR") send({ t: "in", back: true }); if (e.code === "KeyC" && stage) { stage.cam3 = (stage.cam3 + 1) % 3; store.set("kamera", CAMS[stage.cam3]); } });
window.addEventListener("keyup", (e) => keys.delete(e.code)); window.addEventListener("blur", () => keys.clear());
window.addEventListener("contextmenu", (e) => { if (lobby?.running) e.preventDefault(); });
document.addEventListener("touchmove", (e) => { if (lobby?.running && !menu.open && !(e.target as Element).closest?.(".result")) e.preventDefault(); }, { passive: false });
document.addEventListener("dblclick", (e) => e.preventDefault());

function readInput(c: Car): Input {
  const has = (...k: string[]) => k.some((x) => keys.has(x)), key = Number(has("ArrowRight", "KeyD")) - Number(has("ArrowLeft", "KeyA")); soft += clamp(key - soft, -0.09, 0.07); if (!key && Math.abs(soft) < 0.08) soft = 0;
  const steer = key || soft ? soft : ctl.steer, brake = ctl.brake || has("ArrowDown", "KeyS", "Space") ? 1 : 0, gas = pref("gas") === "automatisch" || ctl.gas || has("ArrowUp", "KeyW") ? 1 : 0;
  const help = pref("hilfe"), r = help === "keine" ? { steer, gas, brake } : assist(drive!.track, c, { steer, gas, brake }, help as "viel" | "etwas");
  return { ...r, gas: r.brake > 0.05 ? 0 : r.gas };
}

// ---------- Anzeigen im Rennen ----------
let sayTill = 0; function say(text: string, ms = 1600): void { const el = $("#say"); el.textContent = text; sayTill = performance.now() + ms; }
function events(s: Snap): void {
  const you = drive!.you;
  for (const [k, i, v] of s.ev) if (i === you) {
    if (k === "lap" && s.c[i][12] < intro!.laps) say(s.c[i][12] === intro!.laps - 1 ? "Letzte Runde" : fmt(v)); else if (k === "fast") say(`Schnellste Runde ${fmt(v)}`, 2200); else if (k === "done") { say(v === 1 ? "Sieg!" : `Im Ziel: Platz ${v}`, 4000); buzz([60, 50, 120]); } else if (k === "hit") { sound.bump(v); buzz(Math.min(120, 20 + v * 8)); }
  }
}
let lastHud = "", hudAt = 0, lampsWas = -1, miniPath: Path2D | null = null, miniFit = { k: 1, x: 0, z: 0 }, gearNow = 1, wrongFor = 0;
function lamps(time: number): number { return time >= 0 ? (time < 1.5 ? 6 : 0) : clamp(Math.floor(time + 5) + 1, 0, 5) * (time > -5 ? 1 : 0); }
function lights(time: number | null): void {
  const n = time === null ? 0 : lamps(time); if (n === lampsWas) return; lampsWas = n; const el = $("#lights"); el.hidden = n === 0 || n === 6; el.querySelectorAll("i").forEach((x, i) => x.classList.toggle("on", i < n));
  if (n >= 1 && n <= 5) sound.beep(440, 0.14); if (n === 6) { sound.beep(880, 0.5); if (time !== null && time < 0.6) { say("Los!", 900); buzz(60); } }
}
function updateHud(now: number, d: Drive, s: Snap): void {
  const you = d.you, c = d.cars[you], row = s.c[you]; if (!c || !row) return;
  const g = gear(c.u, gearNow); gearNow = g.g; const sp = String(Math.round(Math.abs(c.u) * 3.6)); $("#speed").textContent = sp; $("#arc").setAttribute("stroke-dasharray", `${(g.rpm * 100).toFixed(1)} 200`); $("#arc").setAttribute("stroke", g.rpm > 0.93 ? "#ff5a1f" : "#f3f1ea"); $("#gearN").textContent = c.u < -0.5 ? "R" : String(g.g);
  if (now - hudAt < 100) return; hudAt = now;
  const time = Math.max(0, d.time), laps = intro!.laps, order = s.c.map((x, i) => ({ x, i })).sort((a, b) => a.x[14] - b.x[14]), r = row[14] - 1, front = order[r - 1], behind = order[r + 1], sec = (a: number[], b: number[]) => (Math.abs(a[13] - b[13]) / Math.max(20, b[3])).toFixed(1), nm = (i: number) => esc(intro!.seats[i].name);
  const html = `${row[14]}|${s.c.length}|${Math.min(laps, row[12] + 1)}|${front ? `${nm(front.i)} +${sec(front.x, row)}` : ""}|${behind ? `${nm(behind.i)} −${sec(row, behind.x)}` : ""}`;
  if (html !== lastHud) { lastHud = html; $("#pos b").textContent = String(row[14]); $("#pos small").textContent = `/${s.c.length}`; $("#gap").innerHTML = d.time < 0 ? "" : `${front ? `<span>vor dir: ${nm(front.i)} ${sec(front.x, row)} s</span>` : `<span>Du führst</span>`}${behind ? `<span style="opacity:.75">hinter dir: ${nm(behind.i)} ${sec(behind.x, row)} s</span>` : ""}`; }
  $("#times").innerHTML = `<b>Runde ${Math.min(laps, row[12] + 1)}/${laps}</b><br>${fmt(time, 1)}${row[16] ? `<br>Beste ${fmt(row[16])}` : ""}${c.draft > 0.25 ? "<br>Windschatten" : ""}`;
  const t = d.track, wrong = Math.cos(c.h - t.h[c.i]) < -0.2 && c.u > 2 || Math.abs(c.u) < 1.5 && d.time > 3 && !row[15]; wrongFor = wrong ? wrongFor + 1 : 0; $("#backBtn").hidden = wrongFor < 14;
  // Kleiner Streckenplan
  const m = $<HTMLCanvasElement>("#mini"), x = m.getContext("2d")!; if (!miniPath) { miniPath = new Path2D(); const x0 = -Math.max(...t.x), x1 = -Math.min(...t.x), z0 = -Math.max(...t.z), z1 = -Math.min(...t.z), k = 184 / Math.max(x1 - x0, z1 - z0); miniFit = { k, x: 104 - ((x0 + x1) / 2) * k, z: 104 - ((z0 + z1) / 2) * k }; t.x.forEach((v, i) => miniPath!.lineTo(-v * k + miniFit.x, -t.z[i] * k + miniFit.z)); miniPath.closePath(); }
  x.clearRect(0, 0, 208, 208); x.lineJoin = "round"; x.lineWidth = 11; x.strokeStyle = "#0009"; x.stroke(miniPath); x.lineWidth = 5; x.strokeStyle = "#f3f1ea"; x.stroke(miniPath);
  for (const { i } of [...order].reverse().sort((a, b) => Number(a.i === you) - Number(b.i === you))) { const o = d.cars[i]; x.fillStyle = PAINT[intro!.seats[i].color % 8].a; x.strokeStyle = i === you ? "#ff5a1f" : "#fff"; x.lineWidth = i === you ? 5 : 2; x.beginPath(); x.arc(-o.x * miniFit.k + miniFit.x, -o.z * miniFit.k + miniFit.z, i === you ? 9 : 7, 0, 7); x.fill(); x.stroke(); }
}
function hear(d: Drive): void {
  const c = d.cars[Math.max(0, d.you)], g = gear(c.u, gearNow); let near = null as Parameters<Sound["update"]>[0]["near"], best = 60;
  d.cars.forEach((o, i) => { if (i === d.you) return; const dx = o.x - c.x, dz = o.z - c.z, l = Math.hypot(dx, dz); if (l < best) { best = l; const side = -(dx * Math.cos(c.h) - dz * Math.sin(c.h)) / Math.max(3, l), vx = Math.sin(o.h) * o.u - Math.sin(c.h) * c.u, vz = Math.cos(o.h) * o.u - Math.cos(c.h) * c.u; near = { dist: l, pan: clamp(side, -0.9, 0.9), rpm: gear(o.u, 1).rpm, closing: -(vx * dx + vz * dz) / Math.max(1, l) }; } });
  const idle = d.time < 0; sound.update({ rpm: idle ? 0.24 + 0.4 * Math.max(0, Math.sin(d.time * 3.1)) ** 3 : g.rpm, load: idle ? 0.3 : c.in.gas, speed: Math.abs(c.u), slip: c.slip, off: c.off, near });
}

let before = performance.now(), turn = 0;
function loop(now: number): void {
  requestAnimationFrame(loop); const dt = Math.min(0.25, (now - before) / 1000); before = now;
  if (sayTill && now > sayTill) { $("#say").textContent = ""; sayTill = 0; }
  if (tv) { tv.draw(); lights(tv.time); return; }
  if (drive) { drive.run(dt, readInput); lights(snap ? drive.time : null); }
  if (!stage || !shown || loading || !stage.ready) return;
  turn += dt; const d = shown, race = d === drive;
  if (!race) { if (lobby?.running) return; stage.frame(d, dt, 0.42 + 0.4 * Math.sin(turn * 0.22), 0, true); return; }
  const intro3 = d.time < -5 ? clamp((d.time + COUNTDOWN) / 2, 0, 1) : null, done = !!snap?.c[d.you]?.[15];
  stage.frame(d, dt, intro3 ?? (done ? 0.5 + 0.45 * Math.sin(turn * 0.3) : null), lamps(d.time)); if (snap) updateHud(now, d, snap); hear(d);
}
if (stage) stage.pinned = !!store.get("stufe");
if (stage) stage.onDrop = (now) => { if (store.get("stufe")) store.set("stufe", now); else store.set("auto", now); scene = scene.replace(/\|(mittel|hoch|ultra)\|/, `|${now}|`); };
// Dem Handy ist der Grafikspeicher ausgegangen: eine Stufe tiefer neu laden, der Server hält den Platz frei.
// Im Hintergrund nimmt Android das Bild auch ohne Not weg: dann in derselben Stufe weiter. Ganz unten nicht endlos neu laden
canvas.addEventListener("webglcontextlost", (e) => { if (!stage) return; e.preventDefault(); const v = PREFS.grafik.values, i = v.indexOf(stage.level), again = () => setTimeout(() => location.reload(), 300);
  if (document.hidden) return document.addEventListener("visibilitychange", again, { once: true });
  if (!i) { broken = "Der Grafikchip ist ausgestiegen. Bitte andere Tabs schließen und die Seite neu laden."; loading = false; stage = null; busy(); return show(); }
  store.set(store.get("stufe") ? "stufe" : "auto", v[i - 1]); again(); });
if (stage) stage.cam3 = Math.max(0, CAMS.indexOf(pref("kamera") as (typeof CAMS)[number]));
requestAnimationFrame(loop);
(window as any).af = { ctl, send, get drive() { return drive; }, get lobby() { return lobby; }, get snap() { return snap; }, get stage() { return stage; }, get loading() { return loading; } };
if (watch || name) enter(); else door();
