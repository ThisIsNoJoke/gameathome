// src/games/registry.ts — GEMEINSAM (Branch "basis"). Liste aller Spiele.
// Reihenfolge = Reihenfolge auf der Startseite.
import type { GameModule } from "./types";
import kistenkracher from "./kistenkracher/server";
import malenRaten from "./malen-raten/server";
import querschlaeger from "./querschlaeger/server";
import turboKartel from "./turbo-kartel/server";
import winterreich from "./winterreich/server";

export const GAMES: readonly GameModule[] = [winterreich, turboKartel, kistenkracher, querschlaeger, malenRaten];
