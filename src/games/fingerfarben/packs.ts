// packs.ts — Was in der iPad-App gratis ist und was verkauft wird. Alles, was man daran ändern möchte, steht hier. Im Spieleabend sind immer alle Bilder frei.
import { SHEETS, type SheetId } from "./shared";

/** Gratis. Bilder hier eintragen oder streichen genügt: Was fehlt, ist automatisch verschlossen und wird verkauft. */
export const FREE_SHEETS: SheetId[] = ["leer", "leer-2", "bagger", "dino", "katze", "rakete", "schmetterling"];
/** "alles": ein einziger Kauf für alle Bilder. "pakete": zusätzlich die drei Themenpakete einzeln. */
export const SELL = "alles" as "alles" | "pakete";

const ID = "fingerfarben.";
/** Diese Kennungen müssen genauso in App Store Connect stehen. Bei "alles" genügt dort dieser eine Kauf. */
export const ALL = `${ID}alles`;
export type Pack = { id: string; name: string; en: string; sheets: SheetId[] };
/** Jedes Bild steckt in genau einem Paket, auch die freien: So lässt sich oben umsortieren, ohne hier etwas anzufassen */
export const PACKS: Pack[] = [
  { id: `${ID}baustelle`, name: "Baustelle und Kraftpakete", en: "Building Site and Big Trucks", sheets: ["bagger", "radlader", "kipper", "mischer", "kran", "walze", "traktor", "muellauto", "feuerwehr", "monstertruck", "gueterzug"] },
  { id: `${ID}unterwegs`, name: "Unterwegs", en: "On the Go", sheets: ["rennwagen", "rennen", "auto", "polizei", "krankenwagen", "bus", "motorrad", "hubschrauber", "zug", "flugzeug", "rakete", "boot"] },
  { id: `${ID}tiere`, name: "Tiere und mehr", en: "Animals and More", sheets: ["dino", "katze", "fisch", "schmetterling", "schildkroete", "pinguin", "eule", "marienkaefer", "krake", "roboter", "haus", "blume", "eis", "schneemann", "formen"] },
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
