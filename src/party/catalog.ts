// src/party/catalog.ts — GEMEINSAM (Branch "basis"). Was die Startseite zur Wahl stellt und wohin sie die Geräte schickt.
import { GAMES } from "../games/registry";

export type Entry = {
  id: string;
  title: string;
  tagline: string;
  /** Braucht einen gemeinsamen Bildschirm, die Handys sind nur Controller */
  needsScreen: boolean;
  player: string;
  screen: string;
};

const NEEDS_SCREEN = new Set(["turbo-kartel", "zappelbude", "glutwacht"]);

export const CATALOG: readonly Entry[] = [
  ...GAMES.filter((g) => g.ready).map((g) => ({
    id: g.id, title: g.title, tagline: g.tagline, needsScreen: NEEDS_SCREEN.has(g.id), player: `/g/${g.id}/`, screen: `/g/${g.id}/?watch=1`,
  })),
  { id: "orb-rush", title: "Orb Rush", tagline: "60 Sekunden Orbs sammeln und einander wegstoßen", needsScreen: true, player: "/pad", screen: "/tv" },
];
