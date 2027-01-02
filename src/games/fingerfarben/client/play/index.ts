// client/play/index.ts — Alle Geschichten der großen Bühne
import type { SheetId } from "../../shared";
import { dino } from "./dino";
import type { Script } from "./script";

export const SCRIPTS: Partial<Record<SheetId, Script>> = { dino };
