// client/play/list.ts — Bilder, die auf der großen Bühne spielen (Geschichten in diesem Ordner). Ohne Abhängigkeiten, damit auch paper.ts es kennen darf.
import type { SheetId } from "../../shared";
export const STAGED = new Set<SheetId>(["dino", "feuerwehr", "katze", "auto", "eis", "bagger", "schmetterling", "fisch", "rakete", "rennwagen", "muellauto", "hubschrauber", "krankenwagen", "polizei", "traktor", "kipper", "mischer", "radlader", "walze", "kran", "zug", "gueterzug", "flugzeug", "boot", "pinguin", "schildkroete", "eule", "marienkaefer", "krake"]);
