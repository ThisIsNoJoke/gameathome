import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { ALL, FREE_SHEETS, openSheets, PACKS } from "../src/games/fingerfarben/packs";
import { SHEETS } from "../src/games/fingerfarben/shared";

test("Jedes Bild ist genau einmal gratis oder in einem Paket", () => {
  const all = [...FREE_SHEETS, ...PACKS.flatMap((p) => p.sheets)];
  expect(all.toSorted()).toEqual([...SHEETS].toSorted());
  expect(FREE_SHEETS.filter((s) => !s.startsWith("leer"))).toHaveLength(10);
});
test("Käufe schalten genau ihr Paket frei, Alles schaltet alles frei", () => {
  expect(openSheets([])).toHaveLength(12);
  expect(openSheets([PACKS[0].id])).toHaveLength(12 + PACKS[0].sheets.length);
  expect(openSheets([ALL])).toEqual([...SHEETS]);
  expect(openSheets(["unbekannt"])).toHaveLength(12);
});
test("Die App kennt dieselben Kennungen", () => {
  const ids = [...PACKS.map((p) => p.id), ALL], dir = "src/games/fingerfarben/ios/";
  const swift = readFileSync(`${dir}Fingerfarben/Store.swift`, "utf8"), kit = JSON.parse(readFileSync(`${dir}Fingerfarben.storekit`, "utf8"));
  for (const id of ids) expect(swift).toContain(`"${id}"`);
  expect(kit.products.map((p: { productID: string }) => p.productID)).toEqual(ids);
});
test("Die Startversion der iPad-App enthält keinen Kauf-Code", () => {
  const js = readFileSync("src/games/fingerfarben/ios/Fingerfarben/web/app.js", "utf8");
  for (const word of ["2,99", "Käufe wiederherstellen", "Restore purchases", "data-buy"]) expect(js).not.toContain(word);
  expect(js).toContain("This app collects no data");
});
