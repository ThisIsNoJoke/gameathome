// client/parents.ts — Bereich für Erwachsene: Rechenaufgabe, Menü, Anleitung zum Sperren des Tablets
import { app } from "./native";
import { soundOn, toggleSound } from "./sound";
import { german, NAME, say } from "./words";

/** Steht vollständig in der App. Dieselbe Fassung mit Kontaktdaten gehört ins Netz (ios/STORE.md). */
const PRIVACY = german ? `
  <h2>Datenschutz</h2>
  <p>Diese App sammelt keine Daten. Sie hat keine Anmeldung, keine Werbung und keine Analyse, und sie überträgt selbst nichts ins Internet.</p>
  <p>Gemalte Bilder bleiben auf diesem iPad. Je nach Einstellung können sie Teil Ihrer iCloud- oder Computer-Sicherung sein.</p>
  <p>Nur wenn Sie im Bereich für Erwachsene ein Bild oder Video teilen, verlässt es die App, und zwar dorthin, wo Sie es hinschicken.</p>
  <p>Löschen: „Dieses Blatt leeren“ löscht ein Bild. Wer die App löscht, löscht alle Bilder auf dem iPad.</p>
  <p>Fragen beantwortet der Anbieter. Den Kontakt finden Sie auf der Seite der App im App Store.</p>` : `
  <h2>Privacy</h2>
  <p>This app collects no data. It has no sign-in, no ads and no analytics, and it sends nothing to the internet on its own.</p>
  <p>Paintings stay on this iPad. Depending on your settings, they may be part of your iCloud or computer backup.</p>
  <p>A picture or video only leaves the app when you share it from the grown-ups area, and it goes only where you send it.</p>
  <p>To delete: “Clear this page” deletes one picture. Deleting the app deletes all pictures on this iPad.</p>
  <p>Questions? You’ll find the developer’s contact details on the app’s App Store page.</p>`;

const APP_GUIDE = german ? `
  <h2>iPad richtig sperren</h2>
  <p>Mit dem Geführten Zugriff bleibt Ihr Kind beim Malen und kann die App nicht verlassen. Einmal einrichten, dann sind es zwei Handgriffe:</p>
  <ol><li>Einstellungen → Bedienungshilfen → Geführter Zugriff einschalten, dort einen Code festlegen.</li>
  <li>${NAME} öffnen, dann die obere Taste (oder Home-Taste) dreimal drücken und auf „Starten“ tippen.</li>
  <li>Beenden: wieder dreimal drücken und Code eingeben.</li></ol>
  <p>Das stoppt auch die Wischgesten mit vier und fünf Fingern, die beim Malen sonst die App wechseln.</p>` : `
  <h2>Lock this iPad</h2>
  <p>Guided Access keeps your child in the painting and stops them from leaving the app. Set it up once, then it takes two steps:</p>
  <ol><li>Go to Settings → Accessibility → Guided Access, turn it on and set a passcode.</li>
  <li>Open ${NAME}, press the top button (or Home button) three times and tap “Start”.</li>
  <li>To end it, press three times again and enter the passcode.</li></ol>
  <p>This also stops the four and five finger swipes that would otherwise switch apps while painting.</p>`;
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

export type Actions = { /** Alte Bilder löschen, nur beim Malen allein */ tidy?: () => void; clear(): void; save(): void; free(): void; quit(): void; mode(): void; shop: (() => void) | null; film(): void };
let solo = false;
let open: HTMLElement | null = null, timer = 0;

function close(): void { clearTimeout(timer); open?.remove(); open = null; }
/** Schließt sich von selbst, damit ein vergessenes Menü nicht bei den Kindern landet */
export function note(text: string): void { const d = show(`<p></p><button class="main">${say("Gut", "OK")}</button>`, 20); d.querySelector("p")!.textContent = text; d.querySelector("button")!.onclick = close; }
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
  const d = show(`${app ? APP_GUIDE : GUIDE}<button class="main">${say("Fertig", "Done")}</button>`, 300);
  d.firstElementChild!.classList.add("guide");
  if (!app) d.querySelector(".count")!.textContent = `Dieses Gerät kann laut Browser ${navigator.maxTouchPoints || 0} Finger gleichzeitig. Bisher beim Malen angekommen: ${most}.`;
  d.querySelector("button")!.onclick = back;
}

/** Nur in der Fassung mit Käufen */
const PAYING = say(`<h3>Abo</h3><p>Das Abo läuft vollständig über Apple. Wenn Sie „Abo: alle Bilder“ öffnen, fragt das iPad beim App Store die Preise ab. Die App erfährt nur, ob ein Abo läuft, nie Ihre Zahlungsdaten.</p>`, `<h3>Subscription</h3><p>Apple handles the subscription. When you open “Subscription: all pictures”, the iPad asks the App Store for prices. The app only learns whether a subscription is active and never sees your payment details.</p>`);
const ADULTS = say("Für Erwachsene", "For grown-ups"), BACK = say("Weiter malen", "Keep painting");
const tone = () => soundOn() ? say("Ton ausschalten", "Turn sound off") : say("Ton einschalten", "Turn sound on");
function menu(a: Actions): void {
  const d = show(app ? `<h2>${ADULTS}</h2>
    ${a.shop ? `<button data-do="shop">${say("Abo: alle Bilder", "Subscription: all pictures")}</button>` : ""}<button data-do="film">${say("Als Video teilen", "Share as a video")}</button>
    <button data-do="save">${say("Bild speichern oder teilen", "Save or share picture")}</button><button data-do="clear">${say("Dieses Blatt leeren", "Clear this page")}</button>${a.tidy ? `<button data-do="tidy">${say("Alte Bilder löschen", "Delete old pictures")}</button>` : ""}
    <button data-do="sound">${tone()}</button><button data-do="guide">${say("iPad richtig sperren", "Lock this iPad")}</button>
    <button data-do="privacy">${say("Datenschutz", "Privacy")}</button><button data-do="close" class="main">${BACK}</button>` : `<h2>Für Erwachsene</h2>
    <button data-do="save">Bild speichern</button><button data-do="clear">Dieses Blatt leeren</button>${a.tidy ? `<button data-do="tidy">Alte Bilder löschen</button>` : ""}
    <button data-do="guide">Tablet richtig sperren</button><button data-do="free">Dieses Tablet entsperren</button>
    <button data-do="mode">Allein oder zusammen malen</button>
    <button data-do="quit">${solo ? "Malen beenden" : "Auf allen Tablets beenden"}</button><button data-do="close" class="main">Weiter malen</button>`, 45);
  let sure = "";
  d.onclick = (e) => {
    const b = (e.target as Element).closest("button"), what = b?.dataset.do;
    if (!b || !what) return;
    if ((what === "clear" || what === "quit") && sure !== what) { sure = what; b.textContent = what === "clear" ? say("Wirklich leeren? Noch einmal tippen", "Really clear it? Tap again") : "Wirklich beenden? Noch einmal tippen"; b.classList.add("sure"); return; }
    if (what === "sound") { toggleSound(); b.textContent = tone(); return; }
    if (what === "privacy") return privacy(Boolean(a.shop), () => menu(a));
    if (what === "guide") return guide(() => menu(a));
    close();
    if (what !== "close") a[what as keyof Actions]?.();
  };
}

export function privacy(paying: boolean, back: () => void): void {
  const p = show(`${PRIVACY}${paying ? PAYING : ""}<button class="main">${say("Fertig", "Done")}</button>`, 300);
  p.firstElementChild!.classList.add("guide");
  p.querySelector("button")!.onclick = back;
}
export function gate(a: Actions, alone: boolean): void { solo = alone; adults(() => menu(a)); }
/** Rechenaufgabe, danach geht es weiter. Alles, was mit Geld oder Löschen zu tun hat, liegt dahinter. */
export function adults(then: () => void): void {
  const x = 6 + Math.floor(Math.random() * 4), y = 6 + Math.floor(Math.random() * 4), right = String(x * y);
  const d = show(`<h2>${ADULTS}</h2><p class="sum">${x} × ${y} = <output>?</output></p>
    <div class="keys">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `<button>${n}</button>`).join("")}<button data-back class="wide">${say("Zurück zum Malen", "Back to painting")}</button><button>0</button></div>`, 15);
  let typed = "";
  const type = (n: string) => {
    typed += n;
    d.querySelector("output")!.textContent = typed;
    if (typed.length < right.length) return;
    if (typed === right) then(); else close();
  };
  d.onclick = (e) => {
    const b = (e.target as Element).closest("button");
    if (!b) return;
    if ("back" in b.dataset) close(); else type(b.textContent!);
  };
  d.onkeydown = (e) => { if (/^\d$/.test(e.key)) type(e.key); };
}
