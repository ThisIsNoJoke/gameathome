// client/play/index.ts — Alle Geschichten der großen Bühne
import type { SheetId } from "../../shared";
import { auto } from "./auto";
import { dino } from "./dino";
import { feuerwehr } from "./feuerwehr";
import { katze } from "./katze";
import type { Script } from "./script";

export const SCRIPTS: Partial<Record<SheetId, Script>> = { dino, feuerwehr, katze, auto };
