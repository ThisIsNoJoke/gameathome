// src/games/fingerfarben/client/main.ts — Malen mit allen Fingern, Verbindung und Werkzeuge
import { COLORS, ERASER, FINGER, FREE, H, RAINBOW, RETIRED, SHEETS, SHOWS, SIZES, TEXTURES, W, WATER, type ClientMsg, type ServerMsg, type SheetId, type Stroke } from "../shared";
import type { Conn } from "../../types";
import { Room } from "../room";
import { length } from "./acts";
import { Alive } from "./alive";
import { swatch } from "./brush";
import { film, type Film } from "./film";
import { hold, lock, locked, unlock } from "./lock";
import { outline, Paper } from "./paper";
import { lines } from "./play/cut";
import * as native from "./native";
import { Album, strokesOf, type Art } from "./album";
import { closedSheets, OPEN, openSheets, weekly } from "../packs";
import { adults, counted, gate, guide, note } from "./parents";
import { PICTURES } from "./pictures";
import { shop } from "./shop";
import { NAME, say, sheetName, texture } from "./words";
import * as sound from "./sound";
import { PAPER, prepare, sample } from "./textures";
import { SCRIPTS } from "./play";
import { STAGED } from "./play/list";
import { Theater } from "./play/theater";
import * as shelf from "./shelf";
import { shelfRow } from "./shelves";
import { arrange, fits, isNew, type Shelf } from "../order";
import { burst, dressSheets, dressWand, hint } from "./wand";

/** Jeder Finger bekommt eine eigene Farbe */
const MIXED = RAINBOW + 1;
/** Längere Striche in einem neuen fortsetzen */
const SPLIT = 4000;
const HOLD_MS = 2500;
const svg = (d: string) => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const ICON = {
  undo: svg(`<path d="M9 5 4 10l5 5M4 10h10a5 5 0 0 1 0 10h-3"/>`),
  redo: svg(`<path d="m15 5 5 5-5 5M20 10H10a5 5 0 0 0 0 10h3"/>`),
  stop: svg(`<path d="M6 6l12 12M18 6 6 18"/>`),
  lock: svg(`<rect x="5" y="11" width="14" height="10" rx="2"/><path class="shut" d="M8 11V7a4 4 0 0 1 8 0v4"/><path class="free" d="M8 11V7a4 4 0 0 1 7.500-2"/>`),
  inside: svg(`<path d="M7 9c2-2 2 7 4 5s1-8 3-7 1 9 3 7" stroke="#e5322d" stroke-width="3"/><circle cx="12" cy="12" r="9.500"/>`),
  across: svg(`<circle cx="12" cy="12" r="7"/><path d="M2 8c4-6 3 13 7 8s1-14 5-12 0 16 4 14 2-8 4-9" stroke="#e5322d" stroke-width="3"/>`),
  eraser: svg(`<path d="m4 15 9-9a2 2 0 0 1 3 0l4 4a2 2 0 0 1 0 3l-7 7H8zM9 10l7 7M8 20h13"/>`),
};
const hand = (x: number, y: number, s: number, palm: string) => `<g transform="translate(${x} ${y}) scale(${s})">${[[22, 46, "#ff8a1f"], [38, 26, "#ffd21f"], [58, 21, "#9bd32c"], [76, 32, "#2f7de0"], [86, 60, "#f56bb0"]].map(([cx, cy, c]) => `<circle cx="${cx}" cy="${cy}" r="9" fill="${c}"/>`).join("")}<path d="M36 70c0-16 10-25 22-25s20 9 20 22-10 21-22 21-20-6-20-18z" fill="${palm}"/></g>`;
const store = { get: (k: string) => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k: string, v: string) => { try { localStorage.setItem(k, v); } catch { /* privater Modus */ } } };
const random = (n: number, abc = "abcdefghijkmnpqrstuvwxyz23456789") => Array.from({ length: n }, () => abc[Math.floor(Math.random() * abc.length)]).join("");

const q = new URLSearchParams(location.search), watch = q.get("watch") === "1";
const own = q.get("pid") ?? q.get("partyPid") ?? store.get("ff-pid") ?? random(14);
if (!q.has("pid") && !q.has("partyPid")) store.set("ff-pid", own);
const pid = watch ? "tv" + random(10) : own;

/** Ohne Kauf-Code (Schalter SHOP aus) sind in der App alle Bilder offen */
const owned = (): string[] => shop ? native.ownedPacks() : [OPEN];
const WAND = say("Lebendig machen", "Bring it to life");
const app = document.createElement("div");
app.id = "app";
app.innerHTML = `
  <nav id="inks" aria-label="${say("Farben", "Colors")}">${[...COLORS.map((_, i) => i), RAINBOW, MIXED].map((c) => `<button data-color="${c}" aria-label="${c === RAINBOW ? say("Regenbogen", "Rainbow") : c === MIXED ? say("Jeder Finger eine andere Farbe", "A different color for every finger") : `${say("Farbe", "Color")} ${c + 1}`}" style="${c < RAINBOW ? `background:${COLORS[c]}` : ""}"></button>`).join("")}
    <i class="group steps"></i><button data-undo class="tool back" aria-label="${say("Zurück", "Undo")}">${ICON.undo}</button><button data-redo class="tool forth" aria-label="${say("Wieder vor", "Redo")}">${ICON.redo}</button>
    <button data-lock class="tool" aria-label="${say("Für Erwachsene: gedrückt halten", "For grown-ups: press and hold")}">${ICON.lock}</button>
    <button data-sheets class="tool big" aria-label="${say("Bilder: neu anfangen oder weitermalen", "Pictures: start new or continue")}"></button></nav>
  <main id="board"><div id="sheet"></div></main>
  <nav id="kit" aria-label="${say("Muster und Pinsel", "Patterns and brushes")}"><button data-tex="${WATER}" aria-label="${say("Wasserfarbe", "Watercolor")}"></button><button data-tex="${FINGER}" aria-label="${say("Fingerfarbe", "Finger paint")}"></button>${TEXTURES.map((t, i) => RETIRED.includes(i) ? "" : `<button data-tex="${i}" aria-label="${texture(i, t)}"></button>`).join("")}
    <i class="group modes"></i><button data-free="0" class="tool m0" aria-label="${say("In den Formen malen", "Paint inside the shapes")}">${ICON.inside}</button><button data-free="1" class="tool m1" aria-label="${say("Frei über alles malen", "Paint anywhere")}">${ICON.across}</button><button data-tex="${ERASER}" class="tool m2" aria-label="${say("Radierer", "Eraser")}">${ICON.eraser}</button>
    <i class="group sizes"></i>${SIZES.map((_, i) => `<button data-size="${i}" class="tool s${i}" aria-label="${say("Pinsel", "Brush")} ${i + 1}"><i style="--s:${[18, 38, 66][i]}%"></i></button>`).join("")}
    <button data-play class="tool big" aria-label="${WAND}" aria-pressed="false">${ICON.stop}</button></nav>
  <button id="nap" data-adults hidden>${say("Für Erwachsene", "For grown-ups")}</button>
  <div id="net" role="status" hidden>Keine Verbindung. Weitermalen geht trotzdem.</div>
  <section id="stage" hidden><button id="home" hidden aria-label="${say("Zurück zu meinem Bild", "Back to my picture")}"><canvas width="480" height="360"></canvas><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.500 5 7.500 12l7 7"/></svg></button></section>
  <section id="picker" hidden></section>
  <section id="start" ${watch ? "hidden" : ""}><div><button id="solo"><svg viewBox="0 0 100 100" aria-hidden="true">${hand(0, 0, 1, "#e5322d")}</svg><b>Allein</b></button>
    <button id="team"><svg viewBox="0 0 100 100" aria-hidden="true">${hand(24, -4, 0.52, "#23964a")}${hand(-2, 44, 0.52, "#e5322d")}${hand(48, 44, 0.52, "#5b3fc4")}</svg><b>Zusammen</b></button></div>
    <button id="help">Für Eltern: Tablet richtig sperren</button></section>`;
document.body.append(app);
document.body.classList.toggle("tv", watch);
document.body.classList.toggle("app", native.app);
document.documentElement.lang = say("de", "en");
const $ = <T extends HTMLElement>(s: string) => app.querySelector<T>(s)!;
const board = $("#board"), sheetBox = $("#sheet"), picker = $("#picker");
const paper = new Paper();
const alive = new Alive();
/** Vorschau unter den Linien, bis das richtige Bild fertig ist: So ist beim Aufschlagen sofort etwas zu sehen */
const cover = new Image();
cover.alt = ""; cover.hidden = true; cover.className = "cover";
sheetBox.append(paper.layers[0], cover, paper.layers[1], ...alive.layers);
/** Manche Bilder spielen auf der großen Bühne, füllen den ganzen Schirm und bleiben offen */
const theater = new Theater((id) => SCRIPTS[id]), stage = $("#stage"), home = $("#home");
stage.prepend(theater.view);
theater.veil = (region, ms) => paper.under(region, ms);
const staged = () => STAGED.has(paper.sheet);
/** Läuft gerade etwas, hier oder dort? */
const lives = () => alive.running || theater.running;

// ---------- Werkzeuge ----------
/** ink: Muster, zu dem es nach dem Radieren zurückgeht */
let color = 6, tex = WATER, ink = WATER, size = 1, free = store.get("ff-free") === "1";
const blank = () => !PICTURES[paper.sheet].areas.length;
function tools(): void {
  for (const b of app.querySelectorAll<HTMLElement>("[data-color],[data-tex],[data-size],[data-free]")) {
    const d = b.dataset, on = d.color ? +d.color === color && tex !== ERASER : d.tex ? +d.tex === tex : d.free ? tex !== ERASER && (d.free === "1") === (free || blank()) : +d.size! === size;
    b.setAttribute("aria-pressed", String(on));
    if (d.tex && +d.tex > ERASER) {
      const many = color === MIXED ? [0, 2, 6] : color, key = String(many);
      // Echte Farbe zu malen dauert länger als eine Kachel: nur, wenn sich etwas geändert hat
      if (d.shows !== key) { d.shows = key; b.replaceChildren(swatch(+d.tex, many, PAPER)); }
    } else if (d.tex && +d.tex !== ERASER && d.shows !== String(color)) {
      if (!prepare(+d.tex)) { b.style.background = COLORS[color] ?? COLORS[6]; continue; }
      d.shows = String(color);
      // Bei Regenbogen und bunten Fingern vier Farben nebeneinander
      b.replaceChildren(sample(+d.tex, color === MIXED ? [[0, 0], [2, 0], [6, 0], [8, 0]] : color === RAINBOW ? [[color, 0], [color, 8], [color, 16], [color, 24]] : [[color, 0]]));
    }
  }
}
/** Die Muster auf den Knöpfen entstehen nacheinander, dazwischen hat der Finger Vorrang */
function brushes(): void {
  const next = TEXTURES.findIndex((_, i) => !RETIRED.includes(i) && !prepare(i));
  // Auch am Ende noch einmal: Wer schon früher mit einem Muster malt, macht es fertig, bevor es hier dran ist
  if (next < 0) return tools();
  if (prepare(next, true)) tools();
  setTimeout(brushes, 8);
}
function press(b: HTMLElement): void {
  const d = b.dataset;
  if (busy && !picker.contains(b) && !("play" in d && leave)) return;
  if (d.color) { color = +d.color; tex = ink; tools(); }
  else if (d.tex) { tex = +d.tex; if (tex !== ERASER) ink = tex; tools(); }
  else if (d.size) { size = +d.size; tools(); }
  // Drinnen, drüber, radieren: immer genau eins davon. Leere Blätter haben kein Drinnen.
  else if (d.free) { if (!blank()) { free = d.free === "1"; store.set("ff-free", d.free); } else if (d.free === "0") return; tex = ink; tools(); }
  else if ("undo" in d) { flush(); send({ t: "undo" }); } // erst das Strichende melden, sonst trifft es den vorletzten
  else if ("redo" in d) { flush(); send({ t: "redo" }); }
  else if ("play" in d) {
    if (leave) { if (!send({ t: "play", on: false })) play(false); return; }
    if (doze()) return yawn(b);
    if (!magic) { sound.blip("boing"); hint(b, sheetBox, paper.filled!.gap(), COLORS[color] ?? COLORS[2]); return; }
    // Sofort sperren, nicht erst nach der Antwort: Kinder tippen schneller
    hush(WAIT_MS, !playing);
    if (!send({ t: "play", on: !playing })) ready();
  }
  else if ("sheets" in d) pick();
  else if (d.closed) tease(b);
  else if ("adults" in d) adults(() => void shop?.());
  else if (d.shelf) { const y = picker.scrollTop; only = only === d.shelf ? null : d.shelf as Shelf; pick(); picker.scrollTop = y; }
  else if ("shut" in d) { trash = false; picker.hidden = true; }
  else if (d.art) { if (trash) bin(b, d.art); else { picker.hidden = true; if (d.art !== current) bring(album.arts.get(d.art)!); } }
  else if (d.sheet) { trash = false; picker.hidden = true; if (den) begun(d.sheet as SheetId); else if (d.sheet !== paper.sheet) turn(d.sheet as SheetId); }
}
// pointerdown statt click: Klicks gibt es nicht, solange ein anderer Finger malt
for (const box of [$("#inks"), $("#kit"), picker]) {
  box.addEventListener("pointerdown", (e) => {
    const b = (e.target as Element).closest<HTMLElement>("button");
    if (!b || box === picker) return;
    if ("lock" in b.dataset) holdLock(b, e.pointerId); else press(b);
  });
  // Tastatur, und im scrollbaren Bilderbuch auch der Finger
  box.addEventListener("click", (e) => {
    const b = (e.target as Element).closest<HTMLElement>("button");
    if (b && (box === picker || e.detail === 0)) { if ("lock" in b.dataset) parents(); else press(b); }
  });
}

/** Nach dem Zauberstab ist alles außer dem Schloss und dem Knopf zum Aufhören gesperrt, sonst reißt wildes Tippen die Animation gleich wieder ab */
let busy = 0;
/** Höchstens so lange auf Server und Aufbau warten */
const WAIT_MS = 6000;
/** So lange läuft eine Animation mindestens, und so lange dauert der Rückweg */
const SHOW_MS = 5000, /** Eigene Nummern erzählen etwas, das braucht länger */ STORY_MS = 8000, BACK_MS = 1200, /** Schlussbild nach einer Geschichte */ CURTAIN_MS = 1200;
function hush(ms: number, loading = false): void {
  clearTimeout(busy);
  busy = window.setTimeout(ready, ms);
  document.body.classList.add("busy");
  document.body.classList.toggle("loading", loading);
}
function ready(): void {
  clearTimeout(busy);
  busy = 0;
  document.body.classList.remove("busy", "loading");
}

/** Zauberstab an, auch wenn hier nichts zu sehen ist (leeres Blatt, kein 3D) */
let playing = false;
/** Zählt Starts und Stopps, damit ein überholter Start nicht mehr loslegt */
let show = 0;
/** Laufende Nummer, und der Zeitgeber, der das Bild nach der Geschichte zurückholt */
let act = 0, curtain = 0;
/** Der Zauberstab ist jetzt der Knopf zum Aufhören. Kurz nach dem Start noch nicht, sonst bricht ein Doppeltipp gleich wieder ab. */
let leave = false, door = 0;
const DOOR_MS = 900;
function exit(open: boolean): void {
  clearTimeout(door);
  leave = open;
  document.body.classList.toggle("leave", open);
  $("[data-play]").setAttribute("aria-label", open ? say("Aufhören, zurück zum Bild", "Stop, back to the picture") : asleep() ? say("Zauberknopf, schläft", "Magic button, asleep") : magic ? WAND : say("Erst malen, dann wird es lebendig", "Paint first, then it comes to life"));
}
/** Zauberknopf: grau, bis genug ausgemalt ist. Wie Wasser steigt darin die Farbe. known: Für dieses Blatt steht fest, wie voll es beim Aufschlagen war. */
let magic = true, known = false, water = -1;
/** Im Zusammen-Malen: Blätter, auf denen er schon wach war */
const woken = new Set<SheetId>();
function thirsty(on: boolean): void { magic = !on; $("[data-play]").classList.toggle("thirsty", on); exit(leave); }
/** Ein anderes Blatt, oder dasselbe ganz leer */
function dryUp(): void {
  if (!paper.count) woken.delete(paper.sheet);
  known = false; water = -1;
  thirsty(!blank() && !(paper.count && (den ? album.arts.get(current)?.magic : woken.has(paper.sheet))));
}
/**
 * Ohne Abo schläft der Zauberknopf auf den Bildern daraus: grau, mit kleinem Schloss. Gemaltes bleibt, ansehen und weitermalen geht immer.
 * Freie Bilder und das Bild der Woche bleiben wach. Im Spieleabend schläft nie etwas.
 */
const asleep = (): boolean => native.app && !playable().includes(paper.sheet);
let napping = 0;
function doze(): boolean {
  const on = asleep(), b = $("[data-play]");
  if (on && !b.querySelector(".padlock")) b.insertAdjacentHTML("beforeend", PADLOCK);
  b.classList.toggle("asleep", on);
  exit(leave);
  if (!on) $("#nap").hidden = true;
  return on;
}
/** Getippt, während er schläft: Er gähnt kurz, daneben steht „Für Erwachsene“. Mehr sieht ein Kind hier nicht, das Abo kommt erst nach der Rechenaufgabe. */
function yawn(b: HTMLElement): void {
  const n = $("#nap"), at = b.getBoundingClientRect(), side = at.left + at.width / 2 > innerWidth / 2;
  b.classList.remove("nope"); void b.offsetWidth; b.classList.add("nope");
  n.hidden = false;
  // Neben den Knopf, zur Blattmitte hin
  n.style.top = `${Math.max(8, Math.min(innerHeight - n.offsetHeight - 8, at.top + at.height / 2 - n.offsetHeight / 2))}px`;
  n.style.left = `${side ? Math.max(8, at.left - n.offsetWidth - 16) : at.right + 16}px`;
  sound.speak(say("Der Zauberknopf schläft. Aufwecken können ihn nur Erwachsene.", "The magic button is asleep. Only grown-ups can wake it up."), say("de-DE", "en-US"));
  clearTimeout(napping); napping = window.setTimeout(() => { n.hidden = true; }, 7000);
}
$("#nap").addEventListener("click", () => { $("#nap").hidden = true; adults(() => void shop?.(true)); });
function pour(): void {
  if (magic || !paper.filled!.ready) return;
  const v = paper.filled!.level, b = $("[data-play]"), at = v ? Math.round(Math.max(0.1, v) * 50) * 2 : 0;
  if (at !== water) { water = at; b.style.setProperty("--dry", `${100 - at}%`); }
  const first = !known;
  known = true;
  if (v < 1) return;
  woken.add(paper.sheet);
  thirsty(false);
  // War es beim Aufschlagen schon genug, gibt es nichts zu feiern
  if (first) return;
  if (den) dirty = true;
  if (asleep()) return;
  called = performance.now(); // fürs Erste hat er genug gewunken
  burst(b); [0, 2, 4].forEach((n, i) => setTimeout(() => sound.blip("chime", n), i * 130));
}
function play(on: boolean, variant = 0): void {
  playing = on;
  if (on) act = variant;
  clearTimeout(curtain);
  exit(false);
  if (on && den) tell({ t: "solo", wand: true });
  if (on) {
    // Finger, die noch liegen, fertig malen, damit ihre Striche mitkommen
    for (const s of fingers.values()) { paper.draw(s); s.done = true; }
    fingers.clear();
    hush(WAIT_MS, true);
    const turn = ++show;
    // Der Aufbau hält den Browser kurz an: erst die Ladeanzeige zeichnen lassen
    const soon = (f: () => void) => staged() && theater.ripe(paper.sheet, paper.version) ? f() : requestAnimationFrame(() => requestAnimationFrame(f));
    soon(() => {
      if (turn !== show) return;
      if (staged()) curtainUp(); else alive.start(paper.sheet, paper.picture(), variant);
      $("[data-play]").setAttribute("aria-pressed", String(lives()));
      if (!lives()) return ready();
      if (theater.running) { ready(); if (!taping) sound.magic(paper.sheet, false); door = window.setTimeout(() => { if (turn === show && theater.running && !camera) { exit(true); home.hidden = watch; } }, DOOR_MS); return; }
      hush(SHOWS[paper.sheet] ? STORY_MS : SHOW_MS);
      if (!taping) sound.magic(paper.sheet);
      door = window.setTimeout(() => { if (turn === show && alive.running && !camera) exit(true); }, DOOR_MS);
      if (SHOWS[paper.sheet]) curtain = window.setTimeout(() => { if (turn === show && alive.running) send({ t: "play", on: false }); }, length(paper.sheet, act) * 1000 + CURTAIN_MS);
    });
    return;
  }
  show++;
  if (lives()) { hush(BACK_MS); sound.home(); } else ready();
  alive.stop(); theater.stop();
  home.hidden = true; document.body.classList.remove("staged");
  $("[data-play]").setAttribute("aria-pressed", "false");
}
/** Neues Blatt aufgeschlagen: Figuren weg */
function fresh(): void {
  document.body.classList.toggle("blank", blank());
  tools();
  leave = false; dryUp(); doze();
  playing = false;
  clearTimeout(curtain);
  sound.quiet();
  show++;
  ready();
  alive.clear(); theater.clear();
  home.hidden = true; document.body.classList.remove("staged");
  $("[data-play]").setAttribute("aria-pressed", "false");
  // In Ruhe vorbereiten, was nach dem Zauberstab sofort da sein soll
  still = performance.now();
}
/** Seit wann ist Ruhe? Vorgearbeitet wird nur, wenn kein Finger malt und niemand gerade blättert. */
let still = 0, called = 0;
/** In der App gerade zu malen: gratis, mit Abo alles, und das Bild der Woche */
const playable = (): SheetId[] => { const have = owned(), week = shop && weekly(have, native.clock()); return week ? [...openSheets(have), week] : openSheets(have); };
const CALM_MS = 350;
function ahead(now: number): void {
  if (fingers.size || lives() || theater.shown || playing || camera || !paper.calm) { if (fingers.size) still = now; return; }
  if (now - still < CALM_MS || paper.hold) return;
  // So viel, wie in ein Bild passt
  if (staged() && !asleep()) for (const t = performance.now(); !theater.ripe(paper.sheet, paper.version) && performance.now() - t < 7;) theater.idle(paper.sheet, paper.version, () => paper.colors());
  if (!staged() || asleep() || theater.ripe(paper.sheet, paper.version)) theater.ahead(native.app ? playable() : STAGED);
  paper.rework(5);
  // Gemalt und dann still: Der Zauberstab macht kurz auf sich aufmerksam
  if (magic && !asleep() && paper.count && !blank() && now - still > 5000 && now - called > 14_000) { called = now; const b = $("[data-play]"); b.classList.remove("call"); void b.offsetWidth; b.classList.add("call"); }
  if (unsaved && now - still > 1500) write();
}
/** Vorhang auf: Das Blatt selbst wird zur Bühne. Auf dem Knopf zurück steht das eigene Bild. */
function curtainUp(): void {
  measure();
  home.querySelector("canvas")!.getContext("2d")!.drawImage(paper.picture(), 0, 0, 480, 360);
  stage.hidden = false;
  theater.start(paper.sheet, paper.colors(), box);
  document.body.classList.toggle("staged", theater.running);
}

// ---------- Erwachsene ----------
const parents = () => locked() ? gate({
  clear: () => void send({ t: "clear" }),
  save: () => paper.picture().toBlob((b) => {
    if (!b) return;
    if (native.app) return void native.share(b, `${NAME} ${sheetName(paper.sheet, PICTURES[paper.sheet].name)}.png`, settled());
    const a = document.createElement("a");
    a.href = URL.createObjectURL(b); a.download = `fingerfarben-${paper.sheet}.png`; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 60_000);
  }),
  free: unlock,
  tidy: den ? () => { trash = true; pick(); if (!album.arts.size) { trash = false; pick(); } } : undefined,
  shop: shop && (() => void shop?.()),
  film: record,
  quit: () => { if (mode === "solo" || !send({ t: "quit" })) quit(); },
  mode: () => { $("#start").hidden = false; },
}, mode === "solo") : lock();
/** Video fürs Teilen: Zauberstab an, die ganze Geschichte mitschneiden, dann das Teilen-Menü */
let camera: Film | null = null;
/** So viel von der Bühne kommt ins Video: der kleine Film und ein wenig Spielen */
const STAGE_MS = 16_000;
/** Nach dem Teilen darf Apples Frage nach einer Bewertung kommen, aber erst, wenn die Familie die App schon kennt */
const settled = () => album.arts.size >= KNOWN;
const KNOWN = 3;
/** Für ein Video kommt der Zauberklang erst, wenn die Aufnahme läuft */
let taping = false;
function record(): void {
  if (camera) return;
  // Das Video zeigt die Animation, und die schläft hier. Wer das liest, ist schon an der Rechenaufgabe vorbei.
  if (asleep()) return void shop?.(true);
  if (playing || lives()) { send({ t: "play", on: false }); play(false); alive.clear(); theater.clear(); }
  const tape = sound.tape();
  taping = true;
  send({ t: "play", on: true });
  const began = performance.now();
  // Der Aufbau der Figuren braucht einen Moment
  const wait = setInterval(() => {
    if (!lives()) {
      if (performance.now() - began > WAIT_MS) { clearInterval(wait); taping = false; tape.stop(); note(say("Erst etwas malen, dann klappt das Video.", "Paint something first, then you can make a video.")); }
      return;
    }
    clearInterval(wait); taping = false;
    const c = camera = theater.running ? film(() => [...paper.layers], () => theater.crop(), theater.view, tape.track) : film(() => [...paper.layers, ...alive.layers], undefined, undefined, tape.track);
    if (!c) { tape.stop(); return note(say("Auf diesem Gerät lässt sich leider kein Video aufnehmen.", "Sorry, this device can’t record a video.")); }
    sound.magic(paper.sheet, !theater.running);
    const long = theater.running ? STAGE_MS : length(paper.sheet, act) * 1000 + 600;
    if (alive.running) hush(long + 1000);
    exit(false);
    setTimeout(async () => {
      camera = null;
      if (theater.running) { exit(true); home.hidden = false; }
      const b = await c.stop();
      tape.stop();
      if (!b || !await native.share(b, c.name, settled())) note(say("Das Video hat nicht geklappt. Bitte noch einmal versuchen.", "The video didn’t work. Please try again."));
    }, long);
  }, 50);
}
function holdLock(b: HTMLElement, id: number): void {
  if (!locked()) return lock();
  b.classList.add("holding");
  const end = (e?: PointerEvent) => { if (e && e.pointerId !== id) return; clearTimeout(t); b.classList.remove("holding"); removeEventListener("pointerup", end); removeEventListener("pointercancel", end); };
  const t = setTimeout(() => { end(); parents(); }, HOLD_MS);
  addEventListener("pointerup", end); addEventListener("pointercancel", end);
}
/** Zurück zur Auswahl. Im Spieleabend zählt das als Stimme dieses Tablets, über den Knopf aus public/start/party.js. */
function quit(): void {
  if (watch) return;
  unlock();
  const yes = [...document.body.children].map((c) => c.shadowRoot?.querySelector<HTMLElement>("#yes")).find(Boolean);
  if (yes) yes.click(); else location.href = "/";
}

// ---------- Bilderbuch ----------
let count: Partial<Record<SheetId, number>> = {};
function badges(): void {
  for (const b of picker.querySelectorAll<HTMLElement>("[data-sheet]")) {
    const n = (count[b.dataset.sheet as SheetId] ?? 0) - (b.dataset.sheet === paper.sheet ? 1 : 0);
    b.querySelector("span")!.textContent = "●".repeat(Math.max(0, Math.min(6, n)));
    b.setAttribute("aria-pressed", String(b.dataset.sheet === paper.sheet));
  }
}
const PLUS = `<svg class="plus" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>`;
/** Die Karten der leeren Bilder bleiben fertig gezeichnet liegen */
const cards = new Map<SheetId, HTMLElement>();
/** Noch verschlossene Bilder: ansehen darf sie jedes Kind, auf geht es nur über die Rechenaufgabe. Hier steht kein Preis und keine Aufforderung (README). */
const PADLOCK = `<svg class="padlock" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 11V8a4 4 0 0 1 8 0v3"/><rect x="5.500" y="11" width="13" height="9.500" rx="2.500"/></svg>`;
const shutCards = new Map<SheetId, HTMLElement>();
function closed(list: SheetId[]): HTMLElement {
  const part = document.createElement("section"), grid = document.createElement("div");
  part.className = "closed";
  part.innerHTML = `<header><h2>${say("Noch verschlossen", "Still closed")}</h2><button data-adults>${say("Für Erwachsene", "For grown-ups")}</button></header>`;
  const todo: [SheetId, HTMLCanvasElement][] = [];
  for (const id of list) {
    let b = shutCards.get(id);
    if (!b) {
      b = document.createElement("button");
      const c = document.createElement("canvas");
      shutCards.set(id, b); todo.push([id, c]);
      b.dataset.closed = id; b.setAttribute("aria-label", `${sheetName(id, PICTURES[id].name)}, ${say("verschlossen", "closed")}`);
      b.append(c); b.insertAdjacentHTML("beforeend", PADLOCK);
    }
    grid.append(b);
  }
  // Nach und nach, damit das Bilderbuch sofort aufgeht
  const draw = () => { for (const t = performance.now(); todo.length && performance.now() - t < 8;) { const [id, c] = todo.shift()!, g = c.getContext("2d")!; c.width = W / 4; c.height = H / 4; g.scale(0.25, 0.25); outline(g, id); } if (todo.length) requestAnimationFrame(draw); };
  requestAnimationFrame(draw);
  part.append(grid);
  return part;
}
function tease(b: HTMLElement): void {
  for (const x of [b, picker.querySelector<HTMLElement>("[data-adults]")!]) { x.classList.remove("no"); void x.offsetWidth; x.classList.add("no"); }
  // Sachlich, ohne „frag Mama“: Kinder zum Kaufen zu drängen ist verboten, und es wäre auch nicht nett
  sound.speak(say("Dieses Bild ist noch zu. Aufmachen können es nur Erwachsene.", "This picture is still closed. Only grown-ups can open it."), say("de-DE", "en-US"));
}
/** Bild der Woche: ein Stern, den auch versteht, wer nicht liest */
function star(b: HTMLElement, on: boolean): void {
  b.querySelector(".week")?.remove();
  if (on) b.insertAdjacentHTML("beforeend", `<em class="week"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2.500 2.900 6.100 6.600.900-4.800 4.600 1.200 6.600L12 17.500l-5.900 3.200 1.200-6.600L2.500 9.500l6.600-.900z"/></svg>${say("Bild der Woche", "Picture of the week")}</em>`);
}
/** Welcher Bildknopf gedrückt ist. Beim nächsten Aufschlagen sind wieder alle Bilder da. */
let only: Shelf | null = null;
function pick(): void {
  if (picker.hidden) only = null;
  keep();
  picker.replaceChildren();
  const week = native.app && shop ? weekly(owned(), native.clock()) : null, rest = native.app && shop && !trash ? closedSheets(owned()).filter((s) => s !== week) : [];

  const part = (title: string, kind: string) => { const h = document.createElement("h2"), box = document.createElement("div"); h.textContent = title; box.className = kind; picker.append(h, box); return box; };
  const shut = document.createElement("button");
  shut.dataset.shut = ""; shut.className = "shut-book"; shut.setAttribute("aria-label", say("Weiter malen", "Keep painting"));
  shut.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>`;
  picker.append(shut);
  picker.classList.toggle("trash", trash);
  if (den && album.arts.size) {
    const row = part(trash ? say("Welches Bild löschen?", "Delete which picture?") : say("Meine Bilder", "My pictures"), "mine");
    for (const a of album.list) {
      const b = document.createElement("button"), i = new Image();
      b.dataset.art = a.id; b.setAttribute("aria-label", sheetName(a.sheet, PICTURES[a.sheet].name)); b.setAttribute("aria-pressed", String(a.id === current));
      i.decoding = "async"; i.src = a.thumb ||= thumb(a); i.alt = ""; i.draggable = false;
      b.append(i); row.append(b);
    }
  }
  if (!trash) {
    const grid = part(den ? say("Neues Bild", "New picture") : say("Bild aussuchen", "Choose a picture"), "fresh");
    // Das Bild der Woche kommt gleich nach dem leeren Blatt
    const list = arrange(native.app ? openSheets(owned()) : [...SHEETS]);
    if (week) list.splice(list.findIndex((s) => !s.startsWith("leer")), 0, week);
    grid.before(shelfRow(only));
    for (const id of list) {
      if (only && !fits(id, only)) continue;
      if (den && id === "leer-2") continue; // Jedes neue Bild ist ein eigenes, da genügt ein leeres Blatt
      const had = cards.get(id);
      if (had) { star(had, id === week); had.classList.toggle("new", isNew(id)); had.querySelector("span")!.textContent = ""; had.removeAttribute("aria-pressed"); grid.append(had); continue; }
      const b = document.createElement("button"), c = document.createElement("canvas"), g = c.getContext("2d")!;
      cards.set(id, b);
      b.dataset.sheet = id; b.setAttribute("aria-label", sheetName(id, PICTURES[id].name));
      c.width = W / 4; c.height = H / 4; g.scale(0.25, 0.25); outline(g, id);
      b.append(c, document.createElement("span"));
      if (id === "leer") b.insertAdjacentHTML("beforeend", PLUS);
      star(b, id === week); b.classList.toggle("new", isNew(id));
      grid.append(b);
    }
    if (!den) badges();
    const shut = arrange(rest).filter((s) => fits(s, only));
    if (shut.length) picker.append(closed(shut));
  }
  picker.hidden = false;
  picker.scrollTop = 0;
}

// ---------- Meine Bilder (allein) ----------
const album = new Album((text) => { if (native.app) { return native.saveArt(text); } try { localStorage.setItem("ff-solo", text); return true; } catch { return false; } }, () => random(10));
/** Das Bild auf dem Tisch. Steht erst im Album, wenn etwas gemalt ist. */
let current = "", dirty = false, full = false, trash = false;
/** Kleines Vorschaubild. Ohne Angabe vom Blatt, das gerade offen ist. */
function thumb(a?: Art): string {
  const c = document.createElement("canvas"), g = c.getContext("2d")!;
  c.width = 400; c.height = 300;
  let from = paper;
  if (a) { from = new Paper(); from.open(a.sheet, strokesOf(a)); }
  g.imageSmoothingQuality = "high";
  g.drawImage(from.picture(), 0, 0, 400, 300);
  return c.toDataURL("image/jpeg", 0.72);
}
/** Gemerkt ist schon alles, nur noch nicht auf die Platte geschrieben */
let unsaved = false;
function write(): void {
  if (!unsaved) return;
  unsaved = false;
  const ok = album.save();
  if (!ok && !full) note(say("Der Speicher ist voll. Bitte im Bereich für Erwachsene alte Bilder löschen, sonst geht Neues verloren.", "Storage is full. Please delete some old pictures in the grown-ups area, or new ones will be lost."));
  full = !ok;
}
/** Gesichert sind nur die Striche, Vorschau und fertiges Bild kommen nach */
let late = false, jotted = 0;
const JOT_MS = 1000, JOT_MAX_MS = 8000;
/** Kurz nach jedem Strich nur die Striche sichern: Stürzt die App ab, fehlt höchstens der letzte. Malt ein Kind ohne Pause, dann in der nächsten kleinen Lücke. */
function jot(now: number): void {
  if (!den || !dirty || fingers.size || now - still < (now - jotted > JOT_MAX_MS ? 120 : JOT_MS)) return;
  flush();
  dirty = false; late = true; jotted = now;
  album.put(current, paper.sheet, den.take(paper.sheet), "", Date.now(), magic);
  album.last = current;
  unsaved = true;
  write();
}
/** now: sofort schreiben, weil die App gleich weg sein kann */
function keep(now = false): void {
  if (!den) return;
  flush();
  if (dirty || late) {
    dirty = late = false;
    const list = den.take(paper.sheet);
    album.put(current, paper.sheet, list, thumb(), Date.now(), magic);
    album.last = current;
    unsaved = true;
    if (list.length) shelf.put(current, shelf.stampOf(list), paper.copy()); else shelf.drop(current);
  }
  if (now) write();
}
/** Aufgehobenes Bild weitermalen: erst die Vorschau, gleich danach das fertige Bild, und nur zur Not aus den Strichen */
function bring(a: Art): void {
  keep();
  current = album.last = a.id;
  unsaved = true;
  const list = strokesOf(a), stamp = shelf.stampOf(list), ready = shelf.at(a.id, stamp), turnOf = ++opened;
  den!.lay(me, a.sheet, list);
  cover.hidden = Boolean(ready) || !a.thumb;
  if (!cover.hidden) cover.src = a.thumb;
  turn(a.sheet, true);
  dirty = late = false;
  if (ready) { paper.adopt(ready, paper.count); return; }
  const go = (img: ImageBitmap | null) => { if (turnOf !== opened || !paper.hold) { img?.close(); return; } if (!img || !paper.adopt(img, paper.count)) paper.hold = false; img?.close(); };
  void shelf.find(a.id, stamp).then(go);
  setTimeout(() => go(null), 400);
}
/** Zählt aufgeschlagene Bilder, damit ein spätes fertiges Bild nicht auf dem falschen Blatt landet */
let opened = 0;
/** Ganz von vorn. Was auf dem Tisch lag, bleibt im Album. */
function begun(sheet: SheetId): void {
  keep();
  current = random(10);
  opened++; cover.hidden = true;
  den!.lay(me, sheet, []);
  turn(sheet);
  dirty = late = false;
}
/** Löschen, nur aus dem Bereich für Erwachsene: erst beim zweiten Tippen */
function bin(b: HTMLElement, id: string): void {
  if (!b.classList.contains("sure")) { for (const q of picker.querySelectorAll(".sure")) q.classList.remove("sure"); b.classList.add("sure"); return; }
  album.arts.delete(id); shelf.drop(id);
  album.save(); full = false; unsaved = false;
  if (id === current) { dirty = late = false; begun(paper.sheet); }
  if (!album.arts.size) trash = false;
  pick();
}

// ---------- Verbindung ----------
let ws: WebSocket | null = null, synced = false;
/** Eigene Striche, die der Server noch nicht ganz hat. sent = -1: noch gar nicht angekündigt */
const mine = new Map<string, { s: Stroke; sent: number }>();
/** Allein: derselbe Raum wie auf dem Server, nur hier im Browser. Niemand malt dazwischen, und es geht auch ohne WLAN weiter. */
let mode: "solo" | "team" | null = watch ? "team" : null, den: Room | null = null;
const me: Conn = { pid: own, room: "SOLO", name: "", watch: false, send: (d) => receive(JSON.parse(d as string) as ServerMsg) };
/** Direkt an den Server, auch wenn allein gemalt wird */
const tell = (m: ClientMsg): void => { if (ws?.readyState === 1) ws.send(JSON.stringify(m)); };
/** Der Fernseher als stiller Zuschauer im eigenen Raum. Sitzt nur dort, wenn der Server darum bittet. */
const screen: Conn = { pid: "screen", room: "SOLO", name: "", watch: true, send: (d) => { const m = JSON.parse(d as string) as ServerMsg; if (m.t !== "who" && m.t !== "quit" && m.t !== "mirror" && m.t !== "steps") tell({ t: "mirror", m }); } };
function choose(next: "solo" | "team"): void {
  $("#start").hidden = true;
  lock();
  if (mode === next) return;
  if (mode === "solo") keep(true);
  mode = next;
  den = null;
  count = {};
  if (next === "solo") {
    $("#net").hidden = true;
    den = new Room("SOLO", Date.now, 150_000);
    den.join(me);
    ws?.close(); // für die anderen vom Blatt gehen
    if (!album.arts.size) album.load(native.app ? native.saved() : store.get("ff-solo") ?? "");
    // Weiter, wo zuletzt gemalt wurde
    const a = album.arts.get(album.last) ?? album.list[0], last = () => { if (!current) { if (a) bring(a); else begun("leer"); } };
    // In der App liegen zuerst alle Bilder da. Das letzte wird dahinter aufgeschlagen, sobald sie zu sehen sind.
    if (native.app && !current) { pick(); requestAnimationFrame(() => setTimeout(() => { native.shown(); last(); }, 30)); } else last();
    return;
  }
  turn(paper.sheet);
}
const send = (m: ClientMsg): boolean => { if (den) { if (m.t === "begin" || m.t === "more" || m.t === "undo" || m.t === "redo" || m.t === "clear") dirty = true; den.receive(me, JSON.stringify(m)); return true; } if (ws?.readyState !== 1) return false; ws.send(JSON.stringify(m)); return true; };

/** Blatt aufschlagen; bis der Server antwortet, sammeln sich eigene Striche in mine */
function turn(sheet: SheetId, hold = false): void {
  flush();
  fingers.clear(); mine.clear();
  synced = false;
  waits = hold;
  // Allein kommt die Antwort sofort, da genügt einmal aufschlagen
  if (!den) { paper.open(sheet, []); fresh(); }
  send({ t: "open", sheet });
}
let waits = false;
function flush(): void {
  if (!synced || (!den && ws?.readyState !== 1)) return;
  for (const [id, m] of mine) {
    if (m.sent < 0) send({ t: "begin", stroke: { ...m.s, done: false } });
    else if (m.sent < m.s.pts.length) send({ t: "more", id, pts: m.s.pts.slice(m.sent) });
    m.sent = m.s.pts.length;
    if (m.s.done) { send({ t: "end", id }); mine.delete(id); }
  }
}
function steps(back: boolean, forth: boolean): void {
  $("[data-undo]").setAttribute("aria-disabled", String(!back));
  $("[data-redo]").setAttribute("aria-disabled", String(!forth));
}
function receive(m: ServerMsg): void {
  if (m.t === "quit") return quit();
  if (m.t === "mirror") {
    if (!den) return;
    if (den.conns.has(screen)) den.leave(screen);
    if (m.on) den.join(screen);
    return;
  }
  if (m.t === "steps") return steps(m.back, m.forth);
  if (m.t === "who") { count = m.count; return badges(); }
  if (m.t === "sheet") {
    if (!watch && !den && m.sheet !== paper.sheet) return; // schon weitergeblättert
    // Geleert, während noch Finger liegen: Deren Striche enden hier
    if (synced && !watch) { mine.clear(); fingers.clear(); }
    steps(false, false); // sagt der Raum gleich danach neu
    paper.open(m.sheet, m.strokes, waits && m.strokes.length > 0);
    waits = false;
    fresh();
    for (const p of mine.values()) { p.sent = -1; paper.add(p.s); }
    synced = true;
    return;
  }
  if (!synced) return;
  if (m.t === "play") return play(m.on, m.variant);
  if (m.t === "begin") return paper.add(m.stroke);
  if (m.t === "undo") return paper.remove(m.id);
  const s = paper.get(m.id);
  if (!s) return;
  if (m.t === "end") s.done = true;
  else { for (const n of m.pts) s.pts.push(n); paper.draw(s); }
}
function connect(): void {
  const name = (q.get("name") ?? "").slice(0, 14);
  const w = ws = new WebSocket(`${location.protocol === "https:" ? "wss:" : "ws:"}//${location.host}/ws/fingerfarben?${new URLSearchParams({ pid, name, ...(watch ? { watch: "1" } : {}) })}`);
  w.onopen = () => { $("#net").hidden = true; if (!watch && mode === "team") send({ t: "open", sheet: paper.sheet }); if (den) tell({ t: "solo", wand: playing }); };
  // Allein zählt vom Server nur noch, dass Erwachsene alles beenden oder der Fernseher zuschaut
  w.onmessage = (e) => { const m = JSON.parse(e.data as string) as ServerMsg; if (!den || m.t === "quit" || m.t === "mirror") receive(m); };
  w.onclose = () => { if (den?.conns.has(screen)) den.leave(screen); if (!den) { synced = false; $("#net").hidden = false; } setTimeout(connect, 1500); };
}

// ---------- Finger ----------
/** Zeiger (Maus, Stift) nach Nummer, Finger als "f" + Nummer */
const fingers = new Map<number | string, Stroke>();
const nonce = random(8);
let next = 0, box = sheetBox.getBoundingClientRect();
const measure = () => { box = sheetBox.getBoundingClientRect(); };
new ResizeObserver(measure).observe(board);
const place = (e: { clientX: number; clientY: number }): [number, number] => [Math.round((e.clientX - box.left) / box.width * W), Math.round((e.clientY - box.top) / box.height * H)];

function begin(id: number | string, x: number, y: number, like?: Stroke): void {
  const used = new Set([...fingers.values()].map((s) => s.color));
  const unused = COLORS.map((_, i) => i).filter((i) => !used.has(i)), pool = unused.length ? unused : COLORS.map((_, i) => i);
  const s: Stroke = {
    id: `${nonce}-${next++}`, tex, size, color: color === MIXED ? pool[Math.floor(Math.random() * pool.length)] : color, region: free ? FREE : paper.region(x, y),
    ...(like && { tex: like.tex, size: like.size, color: like.color, region: like.region }), pts: [x, y], done: false,
  };
  fingers.set(id, s);
  mine.set(s.id, { s, sent: -1 });
  paper.add(s);
}
if (!watch) {
  /** Darf hier jetzt gemalt werden? Tippen holt laufende Figuren zurück. */
  const may = (): boolean => {
    if (busy) return false;
    if (theater.shown) return false; // dort spielen die Finger mit, zurück geht es nur über den Knopf
    if (alive.running) { send({ t: "play", on: false }); play(false); return false; }
    if (playing) send({ t: "play", on: false });
    measure();
    return true;
  };
  const further = (id: number | string, list: { clientX: number; clientY: number }[]) => {
    for (const p of list) {
      const s = fingers.get(id);
      if (!s) return;
      const [x, y] = place(p), n = s.pts.length;
      if (Math.hypot(x - s.pts[n - 2], y - s.pts[n - 1]) < 5) continue;
      s.pts.push(x, y);
      if (s.pts.length >= SPLIT) { paper.draw(s); s.done = true; begin(id, x, y, s); }
    }
  };
  const up = (id: number | string) => { const s = fingers.get(id); if (s) { paper.draw(s); s.done = true; fingers.delete(id); } };

  // Finger über Touch-Ereignisse: Pointer-Ereignisse meldet iOS alle auf einmal ab, sobald es beim zweiten Finger ans Zoomen denkt.
  // Hier zählt nur, welche Finger gerade wirklich liegen. Der Stift kommt als Zeiger.
  const touch = (e: TouchEvent) => {
    if (e.cancelable) e.preventDefault();
    const down = [...e.touches].filter((t) => board.contains(t.target as Node) && (t as Touch & { touchType?: string }).touchType !== "stylus");
    const lying = new Set(down.map((t) => "f" + t.identifier));
    if (e.type === "touchend") for (const t of e.changedTouches) further("f" + t.identifier, [t]);
    for (const id of [...fingers.keys()]) if (typeof id === "string" && !lying.has(id)) up(id);
    if (e.type === "touchend" || e.type === "touchcancel") return;
    const fresh = e.type === "touchstart" ? new Set([...e.changedTouches].map((t) => t.identifier)) : null;
    for (const t of down) {
      const id = "f" + t.identifier;
      if (fingers.has(id)) further(id, [t]);
      else if (fresh?.has(t.identifier)) { if (!may()) return; begin(id, ...place(t)); }
      // Finger lag schon, als das Blatt wechselte oder die Animation lief: jetzt weitermalen lassen
      else if (!busy && !playing && !lives() && !theater.shown) { measure(); begin(id, ...place(t)); }
    }
  };
  for (const kind of ["touchstart", "touchmove", "touchend", "touchcancel"] as const) board.addEventListener(kind, touch, { passive: false });

  // Maus und Stift
  board.addEventListener("pointerdown", (e) => {
    if (e.button > 0 || e.pointerType === "touch" || !may()) return;
    try { board.setPointerCapture(e.pointerId); } catch { /* schon wieder weg */ }
    begin(e.pointerId, ...place(e));
  });
  board.addEventListener("pointermove", (e) => {
    if (!fingers.has(e.pointerId)) return;
    const list = e.getCoalescedEvents?.() ?? []; // fehlt ohne HTTPS
    further(e.pointerId, list.length ? list : [e]);
  });
  for (const kind of ["pointerup", "pointercancel", "lostpointercapture"] as const) board.addEventListener(kind, (e) => up(e.pointerId));
  // Auf der Bühne: anfassen, tragen, loslassen
  const reach = (e: TouchEvent) => {
    if (home.contains(e.target as Node)) return;
    if (e.cancelable) e.preventDefault();
    const down = [...e.touches].filter((t) => stage.contains(t.target as Node));
    for (const t of down) theater.move("f" + t.identifier, t.clientX, t.clientY);
    theater.touches(new Set(down.map((t) => "f" + t.identifier)));
    if (e.type === "touchstart") for (const t of e.changedTouches) theater.down("f" + t.identifier, t.clientX, t.clientY);
  };
  for (const kind of ["touchstart", "touchmove", "touchend", "touchcancel"] as const) stage.addEventListener(kind, reach, { passive: false });
  stage.addEventListener("pointerdown", (e) => {
    if (home.contains(e.target as Node)) return goHome();
    if (e.pointerType === "touch" || e.button > 0) return;
    try { stage.setPointerCapture(e.pointerId); } catch { /* schon wieder weg */ }
    theater.down(e.pointerId, e.clientX, e.clientY);
  });
  stage.addEventListener("pointermove", (e) => { if (e.pointerType !== "touch") theater.move(e.pointerId, e.clientX, e.clientY); });
  for (const kind of ["pointerup", "pointercancel"] as const) stage.addEventListener(kind, (e) => { if (e.pointerType !== "touch") theater.up(e.pointerId); });
  const goHome = () => { if (leave && !send({ t: "play", on: false })) play(false); };
  home.addEventListener("click", (e) => { if (e.detail === 0) goHome(); });
  // Zählen, was das Gerät wirklich meldet: Steht im Elternbereich, falls nur ein Finger malt
  for (const kind of ["touchstart", "touchmove"]) addEventListener(kind, (e) => counted((e as TouchEvent).touches.length), { passive: true });
  // Erst wenn kein Finger mehr liegt: Der Wechsel ins Vollbild würde laufende Striche abreißen
  // Welche Berührung fürs Vollbild zählt, ist je nach Browser verschieden
  for (const kind of ["pointerup", "touchend", "click"]) addEventListener(kind, () => { if (!fingers.size) hold(); });
  // Auch pointerup: Bei einem Doppeltipp schicken manche Browser gar keinen Klick
  for (const kind of ["pointerup", "click"]) {
    $("#solo").addEventListener(kind, () => choose("solo"));
    $("#team").addEventListener(kind, () => choose("team"));
  }
  // Tablets werfen Seiten im Hintergrund weg, darum rechtzeitig merken
  document.addEventListener("visibilitychange", () => { if (document.hidden) keep(true); });
  addEventListener("pagehide", () => keep(true));
  $("#help").addEventListener("click", () => guide());
}
theater.onOpen = () => home.classList.add("wink");
let last = 0;
requestAnimationFrame(function frame(now) {
  // Zuerst das nächste Bild bestellen: Ein Fehler in einer Geschichte darf nie die ganze App anhalten
  requestAnimationFrame(frame);
  for (const s of fingers.values()) paper.draw(s);
  paper.tick();
  pour();
  if (!cover.hidden && !paper.behind) cover.hidden = true;
  if (fingers.size) still = performance.now();
  jot(performance.now());
  ahead(performance.now());
  alive.frame(performance.now());
  if (theater.shown) theater.frame(performance.now()); else if (!stage.hidden && !playing) stage.hidden = true;
  camera?.frame();
  if (now - last > 40) { last = now; flush(); }
});
/** Farbmuster und Zauberstab malen dauert einen Moment: in der App erst, wenn die Bilder schon zu sehen sind */
const dressUp = () => { dressWand($("[data-play]")); tools(); setTimeout(() => { dressSheets($("[data-sheets]")); brushes(); }); setTimeout(() => theater.warm(), 60); };
if (native.app) requestAnimationFrame(() => setTimeout(dressUp, 20)); else { dressUp(); fresh(); }
// Nur zum Prüfen (README): Seite mit #probe öffnen, dann lässt sich die Bühne von außen Bild für Bild weiterdrehen
if (location.hash === "#probe") Object.assign(window, { probe: { theater, paper, begun, send, PICTURES, lines, wake: () => thirsty(false) } });
if (native.app) {
  // Direkt aufs Blatt: ohne Auswahl, ohne Server
  choose("solo");
  native.onOwned(() => {
    if (!picker.hidden) pick();
    // Abo zu Ende, während ein noch leeres Bild daraus offen ist: zurück zu einem freien. Was schon gemalt ist, bleibt dem Kind.
    if (!playable().includes(paper.sheet) && !paper.count && !album.arts.has(current)) begun("leer");
    doze();
  });
  for (const kind of ["pointerdown", "pointerup"]) addEventListener(kind, sound.wake, { capture: true });
  addEventListener("pointerdown", native.hurry, { capture: true, once: true });
  document.addEventListener("visibilitychange", () => { if (document.hidden) sound.quiet(); });
  // Nur Bilder ohne eigene Bühne brauchen noch die andere Art von Figuren
  setTimeout(() => { if (openSheets(owned()).some((s) => PICTURES[s].areas.length && !STAGED.has(s))) alive.warm(); }, 6000);
  setInterval(() => { if (performance.now() - still > 500 && !fingers.size && !busy && !lives()) keep(true); }, 15_000);
  // Nur für Testfassung und Vorführung (ios/probe.ts): Bilderbuch neu zeigen, nachdem dort umgeschaltet wurde
  if (native.pretend) Object.assign(window, { ffShow: () => pick() });
} else connect();
