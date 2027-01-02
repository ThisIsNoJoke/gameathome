// packs.ts — Welche Bilder in der iPad-App gratis sind und welche in welchem Paket stecken. Im Spieleabend sind immer alle frei.
import { SHEETS, type SheetId } from "./shared";

export const FREE_SHEETS: SheetId[] = ["leer", "leer-2", "bagger", "feuerwehr", "rennwagen", "dino", "katze", "fisch", "rakete", "eis", "auto", "schmetterling"];

const ID = "fingerfarben.";
/** Diese Kennungen müssen genauso in App Store Connect stehen */
export const ALL = `${ID}alles`;
export type Pack = { id: string; name: string; en: string; sheets: SheetId[] };
export const PACKS: Pack[] = [
  { id: `${ID}baustelle`, name: "Baustelle und Kraftpakete", en: "Building Site and Big Trucks", sheets: ["radlader", "kipper", "mischer", "kran", "walze", "traktor", "muellauto", "monstertruck", "gueterzug", "lkw", "abschlepper", "maehdrescher", "gabelstapler", "planierraupe"] },
  { id: `${ID}unterwegs`, name: "Unterwegs", en: "On the Go", sheets: ["rennen", "polizei", "krankenwagen", "bus", "motorrad", "hubschrauber", "zug", "flugzeug", "boot", "taxi", "eiswagen", "wohnmobil", "cabrio", "roller", "fahrrad", "strassenbahn", "mondauto", "uboot", "dampfer", "ballon", "doppeldecker", "ufo"] },
  { id: `${ID}tiere`, name: "Tiere und mehr", en: "Animals and More", sheets: ["schildkroete", "pinguin", "eule", "marienkaefer", "krake", "roboter", "haus", "blume", "schneemann", "formen", "hund", "hase", "fuchs", "baer", "loewe", "elefant", "giraffe", "zebra", "kuh", "schwein", "schaf", "pferd", "huhn", "ente", "frosch", "maus", "igel", "affe", "panda", "krokodil", "schlange", "schnecke", "nilpferd", "eichhoernchen", "wal", "delfin", "hai", "seepferdchen", "krebs", "qualle", "langhals", "trex", "triceratops", "biene", "papagei", "flugsaurier", "einhorn", "drache", "monster", "geist", "teddy", "schloss", "torte", "apfelbaum"] },
];

/** Bilder, die mit diesen Käufen offen sind, in der Reihenfolge des Bilderbuchs */
export function openSheets(owned: Iterable<string>): SheetId[] {
  const have = new Set(owned), open = new Set<SheetId>(FREE_SHEETS);
  if (have.has(ALL)) return [...SHEETS];
  for (const p of PACKS) if (have.has(p.id)) for (const s of p.sheets) open.add(s);
  return SHEETS.filter((s) => open.has(s));
}
