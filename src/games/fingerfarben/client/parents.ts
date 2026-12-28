// client/parents.ts — Bereich für Erwachsene: Rechenaufgabe, Menü, Anleitung zum Sperren des Tablets
import { app } from "./native";
import { soundOn, toggleSound } from "./sound";

const APP_GUIDE = `
  <h2>iPad richtig sperren</h2>
  <p>Mit dem Geführten Zugriff bleibt Ihr Kind beim Malen und kann die App nicht verlassen. Einmal einrichten, dann sind es zwei Handgriffe:</p>
  <ol><li>Einstellungen → Bedienungshilfen → Geführter Zugriff einschalten, dort einen Code festlegen.</li>
  <li>Fingerfarben öffnen, dann die obere Taste (oder Home-Taste) dreimal drücken und auf „Starten“ tippen.</li>
  <li>Beenden: wieder dreimal drücken und Code eingeben.</li></ol>
  <p>Das stoppt auch die Wischgesten mit vier und fünf Fingern, die beim Malen sonst die App wechseln.</p>`;
const GUIDE = `
  <h2>Tablet richtig sperren</h2>
  <p>Fingerfarben fängt Zurück-Taste, Vollbild und Zoom ab. Die Home-Taste und den App-Wechsel kann nur das Tablet selbst sperren. Einmal einrichten, dann sind es zwei Handgriffe:</p>
  <h3>iPad: Geführter Zugriff</h3>
  <ol><li>Einstellungen → Bedienungshilfen → Geführter Zugriff einschalten, dort einen Code festlegen.</li>
  <li>Dieses Spiel öffnen, dann die obere Taste (oder Home-Taste) dreimal drücken und auf „Starten“ tippen.</li>
  <li>Beenden: wieder dreimal drücken und Code eingeben.</li></ol>
  <p>Das stoppt auch die Wischgesten mit vier und fünf Fingern, die beim Malen sonst die App wechseln.</p>
  <h3>Android: App anpinnen</h3>
  <ol><li>In den Einstellungen nach „anpinnen“ oder „fixieren“ suchen, einschalten und die PIN-Abfrage beim Lösen aktivieren.</li>
  <li>Dieses Spiel öffnen, App-Übersicht aufrufen, auf das Browser-Symbol über der Karte tippen und „Anpinnen“ wählen.</li>
  <li>Lösen: Zurück und Übersicht zugleich halten oder von unten wischen und halten, dann PIN.</li></ol>
  <h3>Es malt nur ein Finger?</h3>
  <p class="count"></p>
  <p>Viele Tablets fangen Wischer mit drei oder mehr Fingern selbst ab, etwa für Bildschirmfotos oder geteilten Bildschirm. Dann in den Einstellungen unter „Gesten“ ausschalten. In Formen malt jeder Finger nur in der Form, in der er aufsetzt; mit „frei“ malen alle überall.</p>
  <h3>Ohne Adressleiste</h3>
  <p>iPad: in Safari „Teilen“ → „Zum Home-Bildschirm“ und das Spiel von dort öffnen.</p>`;

/** So viele Finger hat das Gerät schon gleichzeitig gemeldet */
let most = 0;
export const counted = (n: number) => { if (n > most) most = n; };

export type Actions = { clear(): void; save(): void; free(): void; quit(): void; mode(): void; shop(): void; film(): void };
let solo = false;
let open: HTMLElement | null = null, timer = 0;

function close(): void { clearTimeout(timer); open?.remove(); open = null; }
/** Schließt sich von selbst, damit ein vergessenes Menü nicht bei den Kindern landet */
export function note(text: string): void { const d = show(`<p></p><button class="main">Gut</button>`, 20); d.querySelector("p")!.textContent = text; d.querySelector("button")!.onclick = close; }
export { close as closeDialog, show as dialog };
function show(html: string, seconds: number): HTMLElement {
  close();
  const veil = document.createElement("section");
  veil.className = "dialog";
  veil.innerHTML = `<div role="dialog" aria-modal="true">${html}</div>`;
  const later = () => { clearTimeout(timer); timer = window.setTimeout(close, seconds * 1000); };
  veil.addEventListener("pointerdown", later);
  veil.addEventListener("keydown", later);
  later();
  document.querySelector("#app")!.append(veil);
  veil.querySelector<HTMLElement>("button")?.focus();
  return (open = veil);
}

export function guide(back: () => void = close): void {
  const d = show(`${app ? APP_GUIDE : GUIDE}<button class="main">Fertig</button>`, 300);
  d.firstElementChild!.classList.add("guide");
  if (!app) d.querySelector(".count")!.textContent = `Dieses Gerät kann laut Browser ${navigator.maxTouchPoints || 0} Finger gleichzeitig. Bisher beim Malen angekommen: ${most}.`;
  d.querySelector("button")!.onclick = back;
}

function menu(a: Actions): void {
  const d = show(app ? `<h2>Für Erwachsene</h2>
    <button data-do="shop">Mehr Bilder</button><button data-do="film">Als Video teilen</button>
    <button data-do="save">Bild speichern oder teilen</button><button data-do="clear">Dieses Blatt leeren</button>
    <button data-do="sound">Ton ${soundOn() ? "ausschalten" : "einschalten"}</button><button data-do="guide">iPad richtig sperren</button><button data-do="close" class="main">Weiter malen</button>` : `<h2>Für Erwachsene</h2>
    <button data-do="save">Bild speichern</button><button data-do="clear">Dieses Blatt leeren</button>
    <button data-do="guide">Tablet richtig sperren</button><button data-do="free">Dieses Tablet entsperren</button>
    <button data-do="mode">Allein oder zusammen malen</button>
    <button data-do="quit">${solo ? "Malen beenden" : "Auf allen Tablets beenden"}</button><button data-do="close" class="main">Weiter malen</button>`, 45);
  let sure = "";
  d.onclick = (e) => {
    const b = (e.target as Element).closest("button"), what = b?.dataset.do;
    if (!b || !what) return;
    if ((what === "clear" || what === "quit") && sure !== what) { sure = what; b.textContent = what === "clear" ? "Wirklich leeren? Noch einmal tippen" : "Wirklich beenden? Noch einmal tippen"; b.classList.add("sure"); return; }
    if (what === "sound") { toggleSound(); b.textContent = `Ton ${soundOn() ? "ausschalten" : "einschalten"}`; return; }
    if (what === "guide") return guide(() => menu(a));
    close();
    if (what !== "close") a[what as keyof Actions]();
  };
}

export function gate(a: Actions, alone: boolean): void {
  solo = alone;
  const x = 6 + Math.floor(Math.random() * 4), y = 6 + Math.floor(Math.random() * 4), right = String(x * y);
  const d = show(`<h2>Für Erwachsene</h2><p class="sum">${x} × ${y} = <output>?</output></p>
    <div class="keys">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `<button>${n}</button>`).join("")}<button data-back class="wide">Zurück zum Malen</button><button>0</button></div>`, 15);
  let typed = "";
  const type = (n: string) => {
    typed += n;
    d.querySelector("output")!.textContent = typed;
    if (typed.length < right.length) return;
    if (typed === right) menu(a); else close();
  };
  d.onclick = (e) => {
    const b = (e.target as Element).closest("button");
    if (!b) return;
    if ("back" in b.dataset) close(); else type(b.textContent!);
  };
  d.onkeydown = (e) => { if (/^\d$/.test(e.key)) type(e.key); };
}
