// client/play/index.ts — Alle Geschichten der großen Bühne
import type { SheetId } from "../../shared";
import { auto } from "./auto";
import { bagger } from "./bagger";
import { boot } from "./boot";
import { dino } from "./dino";
import { eis } from "./eis";
import { feuerwehr } from "./feuerwehr";
import { fisch } from "./fisch";
import { flugzeug } from "./flugzeug";
import { gueterzug } from "./gueterzug";
import { hubschrauber } from "./hubschrauber";
import { katze } from "./katze";
import { kipper } from "./kipper";
import { kran } from "./kran";
import { krankenwagen } from "./krankenwagen";
import { mischer } from "./mischer";
import { muellauto } from "./muellauto";
import { polizei } from "./polizei";
import { radlader } from "./radlader";
import { rakete } from "./rakete";
import { rennwagen } from "./rennwagen";
import { schmetterling } from "./schmetterling";
import { traktor } from "./traktor";
import { walze } from "./walze";
import { zug } from "./zug";
import type { Script } from "./script";

export const SCRIPTS: Partial<Record<SheetId, Script>> = { dino, feuerwehr, katze, auto, eis, bagger, schmetterling, fisch, rakete, rennwagen, muellauto, hubschrauber, krankenwagen, polizei, traktor, kipper, mischer, radlader, walze, kran, zug, gueterzug, flugzeug, boot };
