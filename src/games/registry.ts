// src/games/registry.ts — GEMEINSAM (Branch "basis"). Liste aller Spiele.
// Beide Spiele sind schon eingetragen: Für die Arbeit an einem Spiel muss diese Datei nicht geändert werden.
import type { GameModule } from "./types";
import turboKartel from "./turbo-kartel/server";
import winterreich from "./winterreich/server";

export const GAMES: readonly GameModule[] = [winterreich, turboKartel];
