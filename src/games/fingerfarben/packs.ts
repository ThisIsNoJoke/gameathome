// packs.ts — Was in der iPad-App gratis ist und was verkauft wird. Alles, was man daran ändern möchte, steht hier. Im Spieleabend sind immer alle Bilder frei.
import { SHEETS, type SheetId } from "./shared";

/** Gratis. Bilder hier eintragen oder streichen genügt: Was fehlt, ist automatisch verschlossen und wird verkauft. */
export const FREE_SHEETS: SheetId[] = ["leer", "leer-2", "bagger", "dino", "katze", "rakete", "schmetterling"];
/** Bild der Woche: Jeden Montag ist das nächste hieraus gratis, danach geht es von vorn los. Nur Bilder mit neuer Geschichte (client/play/list.ts). */
export const WEEKLY: SheetId[] = ["feuerwehr", "fisch", "polizei", "eis", "rennwagen", "traktor", "auto", "hubschrauber", "krankenwagen", "muellauto"];
/** "pakete": kleine Themenpakete und alles zusammen. "alles": nur der eine Kauf für alle Bilder. */
export const SELL = "pakete" as "alles" | "pakete";

const ID = "fingerfarben.";
/** Diese Kennungen müssen genauso in App Store Connect stehen */
export const ALL = `${ID}alles`;
export type Pack = { id: string; name: string; en: string; sheets: SheetId[] };
/** Jedes Bild steckt in genau einem Paket, auch die freien: So lässt sich oben umsortieren, ohne hier etwas anzufassen */
export const PACKS: Pack[] = [
  { id: `${ID}baustelle`, name: "Baustelle", en: "Building Site", sheets: ["bagger", "radlader", "kipper", "mischer", "kran", "walze"] },
  { id: `${ID}einsatz`, name: "Im Einsatz", en: "Hard at Work", sheets: ["feuerwehr", "polizei", "krankenwagen", "muellauto", "traktor", "hubschrauber"] },
  { id: `${ID}flitzer`, name: "Flitzer", en: "Fast Wheels", sheets: ["rennwagen", "rennen", "auto", "bus", "motorrad", "monstertruck"] },
  { id: `${ID}reise`, name: "Große Reise", en: "Big Journey", sheets: ["zug", "gueterzug", "flugzeug", "boot", "rakete"] },
  { id: `${ID}tiere`, name: "Tiere", en: "Animals", sheets: ["dino", "katze", "schmetterling", "fisch", "schildkroete", "pinguin", "eule", "marienkaefer", "krake"] },
  { id: `${ID}bunt`, name: "Bunte Welt", en: "Colorful World", sheets: ["roboter", "haus", "blume", "eis", "schneemann", "formen"] },
];

/** Bilder, die mit diesen Käufen offen sind, in der Reihenfolge des Bilderbuchs */
export function openSheets(owned: Iterable<string>): SheetId[] {
  const have = new Set(owned), open = new Set<SheetId>(FREE_SHEETS);
  if (have.has(ALL)) return [...SHEETS];
  for (const p of PACKS) if (have.has(p.id)) for (const s of p.sheets) open.add(s);
  return SHEETS.filter((s) => open.has(s));
}
/** Der Rest */
export function closedSheets(owned: Iterable<string>): SheetId[] {
  const open = new Set(openSheets(owned));
  return SHEETS.filter((s) => !open.has(s));
}
/** Was in diesem Paket wirklich dazukommt */
export const gain = (p: Pack): SheetId[] => p.sheets.filter((s) => !FREE_SHEETS.includes(s));
/** Das Bild dieser Woche, oder null, wenn die Familie schon alle daraus hat. Rechnet nur mit der Uhr des iPads, ohne Internet. */
export function weekly(owned: Iterable<string>, now = Date.now()): SheetId | null {
  // Tage nach Ortszeit, der 1.1.1970 war ein Donnerstag: + 3 lässt die Woche am Montag beginnen
  const week = Math.floor((Math.floor((now - new Date(now).getTimezoneOffset() * 60_000) / 86_400_000) + 3) / 7), closed = new Set(closedSheets(owned));
  for (let i = 0; i < WEEKLY.length; i++) { const s = WEEKLY[(week + i) % WEEKLY.length]; if (closed.has(s)) return s; }
  return null;
}
