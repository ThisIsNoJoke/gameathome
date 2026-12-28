// src/games/registry.ts — GEMEINSAM (Branch "basis"). Liste aller Spiele.
// Reihenfolge = Reihenfolge auf der Startseite.
import type { GameModule } from "./types";
import asphaltfieber from "./asphaltfieber/server";
import breitseite from "./breitseite/server";
import fingerfarben from "./fingerfarben/server";
import glutwacht from "./glutwacht/server";
import kistenkracher from "./kistenkracher/server";
import malenRaten from "./malen-raten/server";
import querschlaeger from "./querschlaeger/server";
import turboKartel from "./turbo-kartel/server";
import winterreich from "./winterreich/server";
import zappelbude from "./zappelbude/server";

export const GAMES: readonly GameModule[] = [winterreich, breitseite, glutwacht, turboKartel, asphaltfieber, kistenkracher, querschlaeger, zappelbude, malenRaten, fingerfarben];
