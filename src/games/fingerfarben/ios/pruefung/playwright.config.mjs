// Prüft das Malspiel genau so, wie es in der App liegt (../Fingerfarben/web), mit WebKit wie auf dem iPad.
// Ohne WebKit: BROWSER=chromium npm test
import { defineConfig, devices } from "@playwright/test";
const browserName = process.env.BROWSER ?? "webkit";
const on = (name, device) => ({ name, use: { ...devices[device], browserName, defaultBrowserType: undefined } });
export default defineConfig({
  testMatch: "*.pw.mjs",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  timeout: 45_000,
  reporter: [["list"], ["html", { open: "never" }]],
  use: { trace: "off", locale: "de-DE" },
  projects: [on("ipad-quer", "iPad Pro 11 landscape"), on("ipad-hoch", "iPad Pro 11"), on("iphone-quer", "iPhone 15 landscape")],
});
