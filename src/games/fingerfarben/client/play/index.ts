// client/play/index.ts — Alle Geschichten der großen Bühne
import type { SheetId } from "../../shared";
import { auto } from "./auto";
import { bagger } from "./bagger";
import { dino } from "./dino";
import { eis } from "./eis";
import { feuerwehr } from "./feuerwehr";
import { fisch } from "./fisch";
import { hubschrauber } from "./hubschrauber";
import { katze } from "./katze";
import { krankenwagen } from "./krankenwagen";
import { muellauto } from "./muellauto";
import { polizei } from "./polizei";
import { rakete } from "./rakete";
import { rennwagen } from "./rennwagen";
import { schmetterling } from "./schmetterling";
import { traktor } from "./traktor";
import type { Script } from "./script";

export const SCRIPTS: Partial<Record<SheetId, Script>> = { dino, feuerwehr, katze, auto, eis, bagger, schmetterling, fisch, rakete, rennwagen, muellauto, hubschrauber, krankenwagen, polizei, traktor };
