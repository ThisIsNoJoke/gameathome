// client/shop.ts — Das Abo. Nur aus dem Bereich für Erwachsene erreichbar, also immer hinter der Rechenaufgabe.
// Apple verlangt auf dieser Seite: Name, Dauer und Inhalt des Abos, den vollen Preis am größten, Wiederherstellen, Nutzungsbedingungen und Datenschutz (README).
import { H, SHEETS, W, type SheetId } from "../shared";
import { closedSheets, FREE_SHEETS, planOf, PLANS } from "../packs";
import { buy, manage, offers, onOwned, ownedPacks, restore, terms, type Offer } from "./native";
import { closeDialog, dialog, privacy } from "./parents";
import { outline } from "./paper";
import { NAME, say } from "./words";

function thumb(id: SheetId): HTMLCanvasElement {
  const c = document.createElement("canvas"), g = c.getContext("2d")!;
  c.width = W / 10; c.height = H / 10; g.scale(0.1, 0.1); outline(g, id);
  return c;
}
const pictures = (list: SheetId[]) => list.filter((s) => !s.startsWith("leer")).length;

/** nap: Ein Erwachsener kommt vom schlafenden Zauberknopf. null gibt es nur in shop-off.ts. */
export const shop: ((nap?: boolean) => Promise<void>) | null = async (nap = false) => {
  const more = closedSheets([]), year = (months: number) => months === 12;
  const d = dialog(`<h2>${say(`${NAME}-Abo`, `${NAME} subscription`)}</h2>
    <p class="lead"></p>
    <div class="thumbs"></div>
    <div class="plans">${PLANS.map((p) => `<article data-plan="${p.id}"><b>${year(p.months) ? say("Jahresabo", "Yearly") : say("Monatsabo", "Monthly")}</b><strong>…</strong><small>${year(p.months) ? say("pro Jahr", "per year") : say("pro Monat", "per month")}</small><small class="month"></small><button data-buy="${p.id}" disabled>${say("Abonnieren", "Subscribe")}</button></article>`).join("")}</div>
    <section class="ends"><h3>${say("Wenn das Abo endet", "When the subscription ends")}</h3><ul>
      <li>${say("<b>Die Animationen enden mit dem Abo:</b> Auf den Bildern aus dem Abo schläft der Zauberknopf, bis Sie es erneuern.", "<b>The animations end with the subscription:</b> on subscriber pictures, the magic button goes to sleep until you renew.")}</li>
      <li>${say("Alles, was Ihr Kind gemalt hat, bleibt. Es kann seine Bilder immer ansehen und weitermalen.", "Everything your child has painted stays. They can always look at their paintings and keep painting on them.")}</li>
      <li>${say(`Die ${pictures(FREE_SHEETS)} freien Bilder und das Bild der Woche behalten ihren Zauberknopf.`, `The ${pictures(FREE_SHEETS)} free pictures and the picture of the week keep their magic button.`)}</li></ul></section>
    <p class="state" role="status"></p>
    <p class="small">${say("Das Abo verlängert sich automatisch um denselben Zeitraum zum angezeigten Preis, wenn Sie es nicht mindestens 24 Stunden vor Ablauf kündigen. Bezahlt wird über Ihr Apple-Konto. Kündigen können Sie jederzeit unter „Abo verwalten“ oder in den Einstellungen des iPads.", "The subscription renews automatically for the same period at the price shown unless you cancel at least 24 hours before it ends. Payment is charged to your Apple Account. You can cancel any time under “Manage subscription” or in the iPad’s Settings.")}</p>
    <div class="links"><button data-restore>${say("Abo wiederherstellen", "Restore subscription")}</button><button data-manage>${say("Abo verwalten", "Manage subscription")}</button><button data-terms>${say("Nutzungsbedingungen", "Terms of Use")}</button><button data-privacy>${say("Datenschutz", "Privacy Policy")}</button></div>
    <button class="main" data-close>${say("Zurück zum Malen", "Back to painting")}</button>`, 180);
  d.firstElementChild!.classList.add("shop");
  // Ein Ausschnitt quer durch alle genügt, sonst rutscht der Preis aus dem Bild
  const few = Math.ceil(more.length / 32);
  d.querySelector(".thumbs")!.append(...more.filter((_, i) => i % few === 0).map(thumb));
  const state = d.querySelector(".state")!, lead = d.querySelector(".lead")!;
  let list: Offer[] = [], working = false;
  const draw = () => {
    const plan = planOf(ownedPacks());
    lead.textContent = plan ? say("Ihr Abo läuft. Alle Bilder sind offen, und jeder Zauberknopf ist wach. Wechseln oder kündigen können Sie unter „Abo verwalten“.", "Your subscription is active. All pictures are open and every magic button is awake. To switch or cancel, use “Manage subscription”.")
      : (nap ? say("Der Zauberknopf auf diesem Bild schläft, weil gerade kein Abo läuft. Mit dem Abo wacht er wieder auf, auch auf allen früher gemalten Bildern. ", "The magic button on this picture is asleep because there is no active subscription. Subscribing wakes it up again, on all earlier paintings too. ") : "")
      + say(`Mit dem Abo öffnen Sie alle ${pictures([...SHEETS])} Bilder mit ihren Animationen, ${pictures(more)} mehr als jetzt. Neue Bilder sind immer dabei.`, `Subscribing opens all ${pictures([...SHEETS])} pictures with their animations, ${pictures(more)} more than now. New pictures are always included.`);
    for (const a of d.querySelectorAll<HTMLElement>("[data-plan]")) {
      const o = list.find((x) => x.id === a.dataset.plan), b = a.querySelector("button")!, mine = plan?.id === a.dataset.plan;
      a.querySelector("strong")!.textContent = o?.price ?? "–";
      a.querySelector(".month")!.textContent = o?.month ? say(`umgerechnet ${o.month} im Monat`, `works out at ${o.month} a month`) : "";
      a.classList.toggle("mine", mine);
      b.textContent = mine ? say("Läuft", "Active") : say("Abonnieren", "Subscribe");
      b.hidden = Boolean(plan) && !mine;
      b.disabled = Boolean(plan) || !o || working;
    }
  };
  const off = onOwned(() => { if (d.isConnected) draw(); else off(); });
  d.onclick = async (e) => {
    const b = (e.target as Element).closest("button");
    if (!b || working) return;
    if ("close" in b.dataset) { off(); return closeDialog(); }
    if ("privacy" in b.dataset) { off(); return privacy(true, () => void shop!(nap)); }
    if ("terms" in b.dataset) return terms();
    working = true; draw();
    if ("manage" in b.dataset) state.textContent = await manage() ? "" : say("Das hat nicht geklappt. Sie finden Ihre Abos auch in den Einstellungen des iPads, oben unter Ihrem Namen.", "That didn’t work. You’ll also find your subscriptions in the iPad’s Settings, at the top under your name.");
    else if ("restore" in b.dataset) {
      state.textContent = say("Das Abo wird gesucht …", "Looking for your subscription …");
      state.textContent = !await restore() ? say("Das hat nicht geklappt. Bitte später noch einmal versuchen.", "That didn’t work. Please try again later.") : planOf(ownedPacks()) ? say("Ihr Abo ist wieder da.", "Your subscription is back.") : say("Zu diesem Apple-Konto gibt es gerade kein laufendes Abo.", "There is no active subscription on this Apple Account right now.");
    } else if (b.dataset.buy) {
      state.textContent = "";
      const r = await buy(b.dataset.buy);
      state.textContent = { ok: say("Danke! Alle Bilder sind offen.", "Thank you! All pictures are open."), pending: say("Das Abo wartet noch auf Freigabe in der Familie.", "The subscription is waiting for approval from your family."), cancelled: "", failed: say("Das hat nicht geklappt. Es wurde kein Abo abgeschlossen.", "That didn’t work. No subscription was started.") }[r];
    }
    working = false; draw();
  };
  draw();
  list = await offers();
  if (!list.length) state.textContent = say("Der App Store ist gerade nicht erreichbar. Für das Abo braucht das iPad Internet.", "The App Store can’t be reached right now. The iPad needs internet to subscribe.");
  draw();
};
