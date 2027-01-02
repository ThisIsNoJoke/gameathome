// client/shop.ts — Bilderpakete kaufen. Nur aus dem Bereich für Erwachsene erreichbar, also immer hinter der Rechenaufgabe.
import { H, W, type SheetId } from "../shared";
import { ALL, gain, IN_ALL, openSheets, PACKS, SELL } from "../packs";
import { buy, offers, onOwned, ownedPacks, restore, type Offer } from "./native";
import { closeDialog, dialog } from "./parents";
import { outline } from "./paper";
import { say } from "./words";

function thumb(id: SheetId): HTMLCanvasElement {
  const c = document.createElement("canvas"), g = c.getContext("2d")!;
  c.width = W / 10; c.height = H / 10; g.scale(0.1, 0.1); outline(g, id);
  return c;
}

/** null gibt es nur in shop-off.ts */
export const shop: (() => Promise<void>) | null = async () => {
  const packs = SELL === "pakete" ? PACKS : [], whole = PACKS.filter((p) => IN_ALL.includes(p.id)), more = whole.flatMap(gain), count = whole.reduce((n, p) => n + p.sheets.length, 0);
  const d = dialog(`<h2>${say("Mehr Bilder", "More pictures")}</h2><p>${say("Einmal zahlen, für immer behalten. Kein Abo.", "Pay once, keep them forever. No subscription.")}</p>
    <article class="whole" data-pack="${ALL}"><div class="thumbs"></div><b>${say(`Alle ${count} Bilder`, `All ${count} pictures`)}</b><small>${packs.length ? say(`Die ${more.length} verschlossenen Bilder aus diesen ${whole.length} Paketen`, `The ${more.length} closed pictures from these ${whole.length} packs`) : say(`${more.length} weitere Bilder zum Ausmalen`, `${more.length} more pictures to paint`)}</small><button data-buy="${ALL}" disabled>…</button></article>
    ${packs.length ? `<h3>${say("Oder ein kleines Paket", "Or a small pack")}</h3><div class="packs">` : ""}${packs.map((p) => `<article data-pack="${p.id}"><div class="thumbs"></div><b>${say(p.name, p.en)}</b><small>${gain(p).length} ${say("Bilder", "pictures")}</small><button data-buy="${p.id}" disabled>…</button></article>`).join("")}${packs.length ? "</div>" : ""}
    <p class="state" role="status"></p>
    <button data-restore>${say("Käufe wiederherstellen", "Restore purchases")}</button><button class="main" data-close>${say("Zurück zum Malen", "Back to painting")}</button>`, 180);
  d.firstElementChild!.classList.add("shop");
  for (const p of packs) d.querySelector(`[data-pack="${p.id}"] .thumbs`)!.append(...gain(p).map(thumb));
  if (!packs.length) d.querySelector(`[data-pack="${ALL}"] .thumbs`)!.append(...more.map(thumb));
  const state = d.querySelector(".state")!;
  let list: Offer[] = [], working = false;
  const draw = () => {
    const have = ownedPacks();
    for (const b of d.querySelectorAll<HTMLButtonElement>("[data-buy]")) {
      const id = b.dataset.buy!, open = openSheets(have), mine = have.includes(id) || (id === ALL ? more : gain(PACKS.find((p) => p.id === id)!)).every((s) => open.includes(s)); // auch wer alle Pakete einzeln hat, braucht „Alle 38“ nicht mehr
      const price = list.find((o) => o.id === id)?.price;
      b.textContent = mine ? say("Gekauft", "Purchased") : price ?? "–";
      b.disabled = mine || !price || working;
    }
  };
  const off = onOwned(() => { if (d.isConnected) draw(); else off(); });
  d.onclick = async (e) => {
    const b = (e.target as Element).closest("button");
    if (!b || working) return;
    if ("close" in b.dataset) { off(); return closeDialog(); }
    working = true; draw();
    if ("restore" in b.dataset) {
      state.textContent = say("Käufe werden gesucht …", "Looking for purchases …");
      state.textContent = !await restore() ? say("Das hat nicht geklappt. Bitte später noch einmal versuchen.", "That didn’t work. Please try again later.") : ownedPacks().length ? say("Käufe sind wieder da.", "Your purchases are back.") : say("Mit diesem Apple-Konto wurde noch nichts gekauft.", "Nothing has been purchased with this Apple Account yet.");
    } else {
      state.textContent = "";
      const r = await buy(b.dataset.buy!);
      state.textContent = { ok: say("Danke! Die neuen Bilder liegen im Bilderbuch.", "Thank you! The new pictures are in the picture book."), pending: say("Der Kauf wartet noch auf Freigabe in der Familie.", "This purchase is waiting for approval from your family."), cancelled: "", failed: say("Der Kauf hat nicht geklappt. Es wurde nichts freigeschaltet.", "The purchase didn’t go through. Nothing was unlocked.") }[r];
    }
    working = false; draw();
  };
  draw();
  list = await offers();
  if (!list.length) state.textContent = say("Der App Store ist gerade nicht erreichbar. Zum Kaufen braucht das iPad Internet.", "The App Store can’t be reached right now. The iPad needs internet to buy pictures.");
  draw();
};
