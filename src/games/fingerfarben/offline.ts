// offline.ts — Eine einzige HTML-Datei zum Mitnehmen, ohne Server und ohne Internet: bun run src/games/fingerfarben/offline.ts ziel.html [--shop]
// --shop: Vorführung mit verschlossenen Bildern und einem Abo, das nur gespielt ist (ios/probe.ts)
import { resolve } from "node:path";
import { probe } from "./ios/probe";
import { OPEN } from "./packs";
const here = import.meta.dir, DEMO = process.argv.includes("--shop"), target = process.argv.slice(2).find((a) => !a.startsWith("--")) ?? "Fingerfarben.html";
const out = await Bun.build({ entrypoints: [`${here}/client/main.ts`], target: "browser", format: "iife", minify: true, plugins: DEMO ? [] : [{ name: "ohne-shop", setup(b) { b.onResolve({ filter: /^\.\/shop$/ }, () => ({ path: resolve(here, "client/shop-off.ts") })); } }] });
if (!out.success) { console.error(out.logs.join("\n")); process.exit(1); }
const js = (await out.outputs[0].text()).replaceAll("</script", "<\\/script"), css = await Bun.file(`${here}/../../../public/games/fingerfarben/style.css`).text();
// Statt der iPad-App antwortet hier der Browser: speichern im Browserspeicher, teilen übers Teilen-Menü oder als Download
const bridge = `(() => {
  const KEY = "ff-offline${DEMO ? "-shop" : ""}";
  try { window.ffSaved = localStorage.getItem(KEY) || ""; } catch {}
  window.ffOwned = ${JSON.stringify([OPEN])};
  window.ffKeep = (text) => { try { localStorage.setItem(KEY, text); return true; } catch { return false; } };
  window.ffPort = { async postMessage(m) {
    if (m.do === "share") {
      const bytes = Uint8Array.from(atob(m.data), (c) => c.charCodeAt(0)), type = m.name.endsWith(".png") ? "image/png" : m.name.endsWith(".mp4") ? "video/mp4" : "video/webm", file = new File([bytes], m.name, { type });
      try { if (navigator.canShare?.({ files: [file] })) { await navigator.share({ files: [file] }); return true; } } catch (e) { if (e.name === "AbortError") return true; }
      const a = document.createElement("a"); a.href = URL.createObjectURL(file); a.download = m.name; a.click(); return true;
    }
    if (m.do === "terms") { window.open("https://www.apple.com/legal/internet-services/itunes/dev/stdeula/", "_blank", "noopener"); return true; }
    return m.do === "offers" ? [] : false;
  } };
})();${DEMO ? probe("Sample") : ""}`;
await Bun.write(target, `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<title>Fingerfarben</title>
<meta name="claude:search" content="Finger painting for small children. Pick an outline picture or a blank page, paint with several fingers, then tap the magic wand and the painting comes alive in 3D. Works without internet once loaded. Kids coloring app, Malbuch, Ausmalen.">
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no">
<meta name="apple-mobile-web-app-capable" content="yes">
<style>${css}</style>
</head>
<body>
<script>${bridge}</script>
<script>${js}</script>
</body>
</html>
`);
console.log(`${target}: ${Math.round((await Bun.file(target).size) / 1024)} KB`);
