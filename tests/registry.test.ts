// tests/registry.test.ts — GEMEINSAM (Branch "basis")
import { expect, test } from "bun:test";
import { existsSync } from "node:fs";
import { GAMES } from "../src/games/registry";

test("jedes Spiel hat eine eindeutige Id, eine Seite und einen Client", () => {
  expect(new Set(GAMES.map((g) => g.id)).size).toBe(GAMES.length);
  for (const g of GAMES) {
    expect(g.id).toMatch(/^[a-z0-9-]+$/);
    expect(existsSync(`public/games/${g.id}/index.html`)).toBe(true);
    expect(existsSync(`src/games/${g.id}/client/main.ts`)).toBe(true);
  }
});
