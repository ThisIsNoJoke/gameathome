// client/lock.ts — Kindersicherung, soweit ein Browser sie erlaubt: Vollbild, Zurück-Taste, Zoom, Menüs, Schließen.
// Home-Taste und App-Wechsel kann keine Webseite sperren. Dafür gibt es die Anleitung für Eltern (parents.ts).
import { app, file } from "./native";
type Doc = Document & { webkitFullscreenElement?: Element };
type Root = HTMLElement & { webkitRequestFullscreen?: () => void };
const doc = document as Doc, root = document.documentElement as Root;

/** Vom Home-Bildschirm geöffnet: Dann gibt es weder Adressleiste noch Tabs */
export const standalone = (app && !file) || matchMedia("(display-mode: standalone), (display-mode: fullscreen)").matches || (navigator as { standalone?: boolean }).standalone === true;
const DEPTH = 5;
let on = false, leaving = false, awake: { release(): Promise<void> } | null = null;
export const locked = () => on;

/** Läuft gerade ein Wechsel? Eine zweite Anforderung mittendrin (Doppeltipp) bricht ihn auf manchen Tablets wieder ab. */
let asked = -Infinity;
const full = () => Boolean(doc.fullscreenElement || doc.webkitFullscreenElement);
function fullscreen(): void {
  if (standalone || full() || performance.now() - asked < 1200) return;
  asked = performance.now();
  try {
    if (root.requestFullscreen) void root.requestFullscreen({ navigationUI: "hide" }).catch(() => { asked = -Infinity; });
    else root.webkitRequestFullscreen?.();
  } catch { /* iPhone kann es nicht */ }
}
async function stayAwake(): Promise<void> {
  if (awake || !("wakeLock" in navigator)) return; // gibt es nur über HTTPS
  try { const w = await navigator.wakeLock.request("screen"); awake = w; w.addEventListener("release", () => { awake = null; }); } catch { /* Akku fast leer */ }
}
const depth = () => (history.state as { lock?: number } | null)?.lock ?? 0;
function trap(): void { try { if (depth() < DEPTH) history.pushState({ lock: depth() + 1 }, ""); } catch { /* in einer Vorschau verboten */ } }

/** Nach jedem Loslassen aufrufen: Vollbild und Verlauf lassen Browser nur nach einer Berührung zu */
export function hold(): void {
  if (!on) return;
  fullscreen();
  trap();
  void stayAwake();
}
export function lock(): void { on = true; document.body.classList.add("locked"); hold(); }
export function unlock(): void {
  on = false;
  document.body.classList.remove("locked");
  void awake?.release().catch(() => { /* schon weg */ });
  asked = -Infinity;
  if (doc.fullscreenElement) void document.exitFullscreen().catch(() => { /* schon draußen */ });
}

/** Liegende Finger. Der Wechsel ins Vollbild würde ihre Striche abreißen, darum erst nach dem letzten. */
let touching = 0;
for (const k of ["touchstart", "touchend", "touchcancel"]) document.addEventListener(k, (e) => { touching = (e as TouchEvent).touches.length; }, { passive: true, capture: true });

// Vollbild verloren: sofort zurückholen. Kurz nach einer Berührung erlaubt der Browser das, sonst klappt es bei der nächsten.
for (const k of ["fullscreenchange", "webkitfullscreenchange"]) document.addEventListener(k, () => {
  asked = -Infinity;
  if (on && !full()) setTimeout(() => { if (on && !touching) fullscreen(); }, 60);
});
addEventListener("popstate", () => { if (on && depth() === 0) trap(); });
const stop = (e: Event) => { if (on && e.cancelable && !(e.target as Element | null)?.closest?.(".dialog, #picker, #start")) e.preventDefault(); };
// touchstart abfangen verhindert Wischen vom Rand, Doppeltipp-Zoom und die Lupe
// touchend dazu: Doppeltipp-Gesten des Browsers hängen am Loslassen
for (const k of ["touchstart", "touchmove", "touchend"]) document.addEventListener(k, stop, { passive: false });
for (const k of ["contextmenu", "selectstart", "dragstart", "gesturestart", "gesturechange", "dblclick"]) document.addEventListener(k, (e) => { if (on) e.preventDefault(); }, { passive: false });
window.addEventListener("wheel", (e) => { if (on && e.ctrlKey) e.preventDefault(); }, { passive: false });
window.addEventListener("keydown", (e) => { if (on && (e.ctrlKey || e.metaKey || e.altKey || /^(F\d+|Backspace|Browser.*)$/.test(e.key))) e.preventDefault(); });

// Nachfragen beim Schließen. Wechsel innerhalb des Spieleabends (Abstimmung vorbei) müssen ohne Nachfrage gehen;
// das verrät nur die Navigation API, ohne sie bleibt die Nachfrage weg.
const nav = (window as { navigation?: EventTarget }).navigation;
nav?.addEventListener("navigate", (e) => {
  const q = e as Event & { destination: { url: string; sameDocument: boolean }; downloadRequest: string | null; navigationType: string };
  if (!q.destination.sameDocument && q.downloadRequest === null && q.navigationType !== "traverse" && new URL(q.destination.url).origin === location.origin) leaving = true;
});
if (nav) addEventListener("beforeunload", (e) => { if (on && !leaving) e.preventDefault(); });
