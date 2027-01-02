// packs.ts — Was in der iPad-App gratis ist und was zum Abo gehört. Alles, was man daran ändern möchte, steht hier. Im Spieleabend sind immer alle Bilder frei.
import { SHEETS, type SheetId } from "./shared";

/** Gratis. Bilder hier eintragen oder streichen genügt: Was fehlt, ist automatisch verschlossen und gehört zum Abo. */
export const FREE_SHEETS: SheetId[] = ["leer", "leer-2", "bagger", "dino", "katze", "rakete", "schmetterling"];

/**
 * Das Abo: monatlich oder günstiger im Jahr, sonst kein Unterschied. Die Kennungen müssen genauso in App Store Connect stehen und lassen sich dort später nicht mehr ändern.
 * price gilt nur für die Testfassung und die Vorführung. Den echten Preis legt App Store Connect fest, und die App zeigt ihn so an, wie Apple ihn liefert.
 */
export type Plan = { id: string; months: number; price: number };
export const PLANS: Plan[] = [
  { id: "fingerfarben.abo.jahr", months: 12, price: 29.99 },
  { id: "fingerfarben.abo.monat", months: 1, price: 3.99 },
];
/** Kein Abo: Fassungen ohne Shop öffnen damit jedes Bild, auch künftige */
export const OPEN = "*";
/** Das laufende Abo */
export const planOf = (owned: Iterable<string>): Plan | undefined => { const have = new Set(owned); return PLANS.find((p) => have.has(p.id)); };

/** Bilder, die gerade offen sind, in der Reihenfolge des Bilderbuchs. Mit Abo sind es alle, neue kommen von selbst dazu. */
export function openSheets(owned: Iterable<string>): SheetId[] {
  const have = [...owned];
  return have.includes(OPEN) || planOf(have) ? [...SHEETS] : SHEETS.filter((s) => FREE_SHEETS.includes(s));
}
/** Der Rest */
export function closedSheets(owned: Iterable<string>): SheetId[] {
  const open = new Set(openSheets(owned));
  return SHEETS.filter((s) => !open.has(s));
}
/** Reihenfolge für das Bild der Woche, bunt gemischt. Neue Bilder hinten anfügen. Freie dürfen mit drinstehen, sie werden übersprungen. */
const ROUND: SheetId[] = ["radlader", "feuerwehr", "rennwagen", "zug", "fisch", "roboter", "kipper", "polizei", "rennen", "gueterzug", "schildkroete", "haus", "mischer", "krankenwagen", "auto", "flugzeug", "pinguin", "blume", "kran", "muellauto", "bus", "boot", "eule", "eis", "walze", "traktor", "motorrad", "marienkaefer", "schneemann", "hubschrauber", "monstertruck", "krake", "formen", "bagger", "dino", "katze", "rakete", "schmetterling"];
/** Bild der Woche: Jeden Montag ist das nächste hieraus gratis, danach geht es von vorn los */
export const WEEKLY: SheetId[] = ROUND.filter((s) => !FREE_SHEETS.includes(s));
/** Das Bild dieser Woche, oder null, wenn ohnehin alles offen ist. Rechnet nur mit der Uhr des iPads, ohne Internet. */
export function weekly(owned: Iterable<string>, now = Date.now()): SheetId | null {
  if (!closedSheets(owned).length) return null;
  // Tage nach Ortszeit, der 1.1.1970 war ein Donnerstag: + 3 lässt die Woche am Montag beginnen
  const week = Math.floor((Math.floor((now - new Date(now).getTimezoneOffset() * 60_000) / 86_400_000) + 3) / 7);
  return WEEKLY[week % WEEKLY.length];
}
