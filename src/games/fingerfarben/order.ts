// order.ts — Reihenfolge und Sorten der Bilder im Bilderbuch. Wer ein neues Bild einträgt, trägt es hier mit ein.
import { SHEETS, type SheetId } from "./shared";

/** Leere Blätter gehören zu keiner Sorte */
type Picture = Exclude<SheetId, "leer" | "leer-2">;
/** Die großen Bildknöpfe. Sie zeigen nur noch, was dazugehört. Fehlt hier ein Bild, meldet es die Typprüfung. */
export type Kind = "baustelle" | "fahren" | "tiere" | "bunt";
export const KINDS: Kind[] = ["baustelle", "fahren", "tiere", "bunt"];
const KIND: Record<Picture, Kind> = {
  bagger: "baustelle", radlader: "baustelle", kipper: "baustelle", mischer: "baustelle", kran: "baustelle", walze: "baustelle",
  traktor: "fahren", feuerwehr: "fahren", zug: "fahren", flugzeug: "fahren", rennwagen: "fahren", rennen: "fahren", polizei: "fahren", krankenwagen: "fahren", bus: "fahren", motorrad: "fahren", monstertruck: "fahren", muellauto: "fahren", gueterzug: "fahren", hubschrauber: "fahren", auto: "fahren", rakete: "fahren", boot: "fahren",
  marienkaefer: "tiere", krake: "tiere", fisch: "tiere", schmetterling: "tiere", katze: "tiere", dino: "tiere", schildkroete: "tiere", pinguin: "tiere", eule: "tiere",
  roboter: "bunt", haus: "bunt", blume: "bunt", eis: "bunt", schneemann: "bunt", formen: "bunt",
};

/** Seit wann gibt es das Bild, als "2027-02-01"? Nur eintragen, was nach dem Start dazukommt. So lange gilt es als neu: ganz vorn und mit einem Funkeln. */
export const SINCE: Partial<Record<Picture, string>> = {};
export const NEW_DAYS = 21;

/** Jahreszeiten: In ihrer Zeit (Monat, Tag, beide eingeschlossen) stehen die Bilder vorn, sonst an ihrem gewohnten Platz. Der Knopf erscheint erst, wenn es Bilder gibt. */
export type Season = { id: "winter" | "halloween"; from: [number, number]; to: [number, number]; sheets: Picture[] };
export const SEASONS: Season[] = [
  { id: "winter", from: [11, 20], to: [1, 6], sheets: [] },
  { id: "halloween", from: [10, 10], to: [11, 2], sheets: [] },
];

export type Shelf = Kind | Season["id"];
/** Gehört das Bild zu diesem Knopf? */
export const fits = (s: SheetId, shelf: Shelf | null, seasons = SEASONS): boolean => !shelf || KIND[s as Picture] === shelf || Boolean(seasons.find((q) => q.id === shelf)?.sheets.includes(s as Picture));
/** Knöpfe, hinter denen etwas steckt */
export const shelves = (seasons = SEASONS): Shelf[] => [...KINDS, ...seasons.filter((q) => q.sheets.length).map((q) => q.id)];

/** Tage nach Ortszeit, nur mit der Uhr des Geräts */
export function isNew(s: SheetId, now = new Date(), since = SINCE): boolean {
  const day = since[s as Picture];
  if (!day) return false;
  const [y, m, d] = day.split("-").map(Number), age = (new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime() - new Date(y, m - 1, d).getTime()) / 86_400_000;
  return age > -0.5 && age < NEW_DAYS - 0.5;
}
export function inSeason(q: Season, now = new Date()): boolean {
  const n = (now.getMonth() + 1) * 100 + now.getDate(), a = q.from[0] * 100 + q.from[1], b = q.to[0] * 100 + q.to[1];
  return a <= b ? n >= a && n <= b : n >= a || n <= b; // über Silvester
}
/** Leere Blätter, dann Neues (das Neueste zuerst), dann was gerade Saison hat, dann alles wie immer */
export function arrange(list: SheetId[], now = new Date(), since = SINCE, seasons = SEASONS): SheetId[] {
  const now_ = seasons.filter((q) => inSeason(q, now)), rank = (s: SheetId) => s.startsWith("leer") ? 0 : isNew(s, now, since) ? 1 : now_.some((q) => q.sheets.includes(s as Picture)) ? 2 : 3;
  const at = new Map(list.map((s) => [s, [rank(s), SHEETS.indexOf(s)] as const]));
  return [...list].sort((a, b) => {
    const p = at.get(a)!, q = at.get(b)!;
    return p[0] - q[0] || (p[0] === 1 ? since[b as Picture]!.localeCompare(since[a as Picture]!) : 0) || p[1] - q[1];
  });
}
