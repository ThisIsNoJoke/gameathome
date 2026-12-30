// client/acts.ts — Alle Nummern des Zauberstabs je Bild: neue Geschichten (tales/) und die besten aus shows.ts
import type { SheetId } from "../shared";
import { SHOWS as OLD, type Show } from "./shows";
import { SITE } from "./tales/site";
import { FRIENDS } from "./tales/friends";
import { TRAFFIC } from "./tales/traffic";

const keep = (sheet: SheetId, ...names: string[]): Show[] => names.map((n) => { const s = OLD[sheet]?.find((q) => q.name === n); if (!s) throw new Error(`${sheet}: ${n} fehlt`); return s; });
const TALES: Partial<Record<SheetId, Show[]>> = { ...SITE, ...TRAFFIC, ...FRIENDS };
const OLDER: Partial<Record<SheetId, Show[]>> = {
  bagger: keep("bagger", "Schatz"), feuerwehr: keep("feuerwehr", "Regenbogen"), rennwagen: keep("rennwagen", "Schanze mit Schraube"), auto: keep("auto", "Ballonfahrt"), fisch: keep("fisch", "Delfinsprung", "Schwarm"),
  schmetterling: keep("schmetterling", "Blumenwiese"), katze: keep("katze", "Ballfangen"), dino: keep("dino", "Dinokinder"), rakete: keep("rakete", "Mondlandung"), eis: keep("eis", "Turm bis zum Himmel"),
};
export const ACTS: Partial<Record<SheetId, Show[]>> = Object.fromEntries(Object.entries(TALES).map(([id, list]) => [id, [...list, ...(OLDER[id as SheetId] ?? [])]]));
/** Länge einer Nummer in Sekunden, danach kehrt das Bild von selbst zurück. Die älteren Nummern sind kurz. */
export const length = (sheet: SheetId, i: number): number => ACTS[sheet]?.[i]?.long ?? 8;
