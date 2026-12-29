// Spielt die App im Browser durch. Die Swift-Seite (Bridge.swift) ist hier nachgestellt, die echte prüft FingerfarbenUITests.
import { test as base, expect } from "@playwright/test";
import { fileURLToPath } from "node:url";
const WEB = fileURLToPath(new URL("../Fingerfarben/web/", import.meta.url)), HOME = "http://localhost/index.html";
const FREE = 12, BUILDING = 9;

/** saved: Bilder vom letzten Mal */
async function open(page, saved = "") {
  await page.route("http://localhost/**", (r) => r.fulfill({ path: WEB + new URL(r.request().url()).pathname.slice(1) }));
  await page.addInitScript((saved) => {
    window.calls = []; window.ffSaved = saved; window.ffOwned = [];
    const prices = { baustelle: "2,99 €", unterwegs: "2,99 €", tiere: "2,99 €", alles: "9,99 €" };
    const answer = {
      save: () => true, share: () => true, restore: () => true,
      offers: () => Object.entries(prices).map(([id, price]) => ({ id: `fingerfarben.${id}`, price })),
      buy: (m) => { window.ffOwned = [...window.ffOwned, m.id]; window.ffOwnedChanged(window.ffOwned); return "ok"; },
    };
    window.webkit = { messageHandlers: { fingerfarben: { postMessage: async (m) => { window.calls.push(m); return answer[m.do](m); } } } };
  }, saved);
  await page.goto(HOME);
  await expect(page.locator("#sheet")).toBeVisible();
}
const test = base.extend({
  page: async ({ page }, use) => {
    const wrong = [];
    page.on("pageerror", (e) => wrong.push(e.message));
    page.on("console", (m) => { if (m.type() === "error") wrong.push(m.text()); });
    await use(page);
    expect(wrong, "Fehler in der Seite").toEqual([]);
  },
});

const shot = (page, name) => page.screenshot({ path: `bilder/${test.info().project.name}-${name}.png` });
const button = (page, name) => page.getByRole("button", { name, exact: true });
/** Farbe auf dem Blatt, x und y von 0 bis 1 */
const ink = (page, x, y) => page.evaluate(([x, y]) => {
  const c = document.querySelector("#sheet canvas");
  return [...c.getContext("2d").getImageData(Math.round(x * c.width), Math.round(y * c.height), 1, 1).data].slice(0, 3);
}, [x, y]);
const isBlue = ([r, g, b]) => b > 180 && r < 110, isPaper = (c) => Math.min(...c) > 235;
async function stroke(page, y = 0.5) {
  const b = await page.locator("#sheet").boundingBox();
  await page.mouse.move(b.x + b.width * 0.2, b.y + b.height * y);
  await page.mouse.down();
  await page.mouse.move(b.x + b.width * 0.8, b.y + b.height * y, { steps: 12 });
  await page.mouse.up();
}
async function sheet(page, name) {
  await button(page, "Bild aussuchen").click();
  await page.locator("#picker").getByRole("button", { name, exact: true }).click();
  await expect(page.locator("#picker")).toBeHidden();
}
async function parents(page, right = true) {
  const b = await button(page, "Für Erwachsene: gedrückt halten").boundingBox();
  await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
  await page.mouse.down();
  await expect(page.locator(".sum")).toBeVisible();
  await page.mouse.up();
  const [x, y] = (await page.locator(".sum").textContent()).match(/\d+/g).map(Number);
  for (const n of String(right ? x * y : 11)) await page.locator(".keys").getByRole("button", { name: n, exact: true }).click();
}

test("Startet auf einem leeren Blatt, alle Werkzeuge sind erreichbar", async ({ page }) => {
  await open(page);
  await expect(page.locator("#start")).toBeHidden();
  const { width, height } = page.viewportSize();
  for (const b of await page.locator("#inks button:visible, #kit button:visible").all()) {
    const r = await b.boundingBox(), name = await b.getAttribute("aria-label");
    expect(r.x >= 0 && r.y >= 0 && r.x + r.width <= width && r.y + r.height <= height, `„${name}“ liegt im Bild`).toBe(true);
  }
  await shot(page, "1-start");
});

test("Malen und zurücknehmen", async ({ page }) => {
  await open(page);
  await button(page, "Farbe 7").click();
  await stroke(page);
  await expect.poll(async () => isBlue(await ink(page, 0.5, 0.5))).toBe(true);
  await shot(page, "2-gemalt");
  await button(page, "Rückgängig").click();
  await expect.poll(async () => isPaper(await ink(page, 0.5, 0.5))).toBe(true);
});

test("Fünf Finger malen gleichzeitig", async ({ page }) => {
  await open(page);
  await button(page, "Farbe 7").click();
  await page.evaluate(() => {
    const board = document.querySelector("#board"), b = document.querySelector("#sheet").getBoundingClientRect();
    const all = (kind, x) => { for (let i = 0; i < 5; i++) board.dispatchEvent(new PointerEvent(kind, { pointerId: 50 + i, pointerType: "touch", bubbles: true, clientX: b.left + b.width * x, clientY: b.top + b.height * (i + 1) / 6 })); };
    all("pointerdown", 0.2);
    for (let x = 0.25; x <= 0.8; x += 0.05) all("pointermove", x);
    all("pointerup", 0.8);
  });
  for (let i = 1; i <= 5; i++) await expect.poll(async () => isBlue(await ink(page, 0.5, i / 6)), `Finger ${i}`).toBe(true);
  await shot(page, "3-fuenf-finger");
});

test("Bilderbuch zeigt nur die Gratisbilder, der Zauberstab macht sie lebendig", async ({ page }) => {
  await open(page);
  await button(page, "Bild aussuchen").click();
  await expect(page.locator("#picker button")).toHaveCount(FREE);
  await shot(page, "4-bilderbuch");
  await page.locator("#picker").getByRole("button", { name: "Bagger", exact: true }).click();
  for (const y of [0.35, 0.5, 0.65]) await stroke(page, y);
  await shot(page, "5-bagger");
  const wand = button(page, "Lebendig machen");
  await wand.click();
  await expect(wand).toHaveAttribute("aria-pressed", "true", { timeout: 15_000 });
  await page.waitForTimeout(2500);
  await shot(page, "6-lebendig");
  await expect(page.locator("body")).not.toHaveClass(/busy/, { timeout: 15_000 });
  await wand.click();
  await expect(wand).toHaveAttribute("aria-pressed", "false");
});

test("Falsch gerechnet: Kinder kommen nicht in den Bereich für Erwachsene", async ({ page }) => {
  await open(page);
  await parents(page, false);
  await expect(page.locator(".dialog")).toHaveCount(0);
});

test("Paket kaufen schaltet Bilder frei", async ({ page }) => {
  await open(page);
  await parents(page);
  await shot(page, "7-erwachsene");
  await button(page, "Mehr Bilder").click();
  const buy = page.locator('[data-buy="fingerfarben.baustelle"]');
  await expect(buy).toHaveText("2,99 €");
  await shot(page, "8-pakete");
  await buy.click();
  await expect(buy).toHaveText("Gekauft");
  await button(page, "Zurück zum Malen").click();
  await button(page, "Bild aussuchen").click();
  await expect(page.locator("#picker button")).toHaveCount(FREE + BUILDING);
});

test("Teilen gibt ein PNG an die App", async ({ page }) => {
  await open(page);
  await sheet(page, "Bagger");
  await parents(page);
  await button(page, "Bild speichern oder teilen").click();
  await expect.poll(() => page.evaluate(() => window.calls.find((m) => m.do === "share")?.name)).toBe("Fingerfarben Bagger.png");
  expect(await page.evaluate(() => atob(window.calls.find((m) => m.do === "share").data).slice(1, 4))).toBe("PNG");
});

test("Bilder sind nach einem Neustart noch da", async ({ page, context }) => {
  await open(page);
  await button(page, "Farbe 7").click();
  await stroke(page);
  await page.waitForTimeout(200);
  const saved = await page.evaluate(() => { dispatchEvent(new Event("pagehide")); return window.calls.findLast((m) => m.do === "save").text; });
  const later = await context.newPage();
  await open(later, saved);
  await expect.poll(async () => isBlue(await ink(later, 0.5, 0.5))).toBe(true);
});
