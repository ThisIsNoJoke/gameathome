// offline.ts — Eine einzige HTML-Datei zum Mitnehmen, ohne Server und ohne Internet: bun run src/games/fingerfarben/offline.ts ziel.html [--shop]
// --shop: Vorführung mit verschlossenen Bildern und einem Kauf, der nur gespielt ist
import { resolve } from "node:path";
import { ALL, OPEN, PACKS } from "./packs";
const here = import.meta.dir, DEMO = process.argv.includes("--shop"), target = process.argv.slice(2).find((a) => !a.startsWith("--")) ?? "Fingerfarben.html";
const out = await Bun.build({ entrypoints: [`${here}/client/main.ts`], target: "browser", format: "iife", minify: true, plugins: DEMO ? [] : [{ name: "ohne-shop", setup(b) { b.onResolve({ filter: /^\.\/shop$/ }, () => ({ path: resolve(here, "client/shop-off.ts") })); } }] });
if (!out.success) { console.error(out.logs.join("\n")); process.exit(1); }
const js = (await out.outputs[0].text()).replaceAll("</script", "<\\/script"), css = await Bun.file(`${here}/../../../public/games/fingerfarben/style.css`).text();
const DEMO_SHOP = `
  const own = (ids) => { try { localStorage.setItem(KEY + "-owned", JSON.stringify(ids)); } catch {} window.ffOwnedChanged(ids); };
  let skip = 0; const clock = Date.now; Date.now = () => clock() + skip;
  const wait = (ms) => new Promise((ok) => setTimeout(ok, ms));
  async function demo(m) {
    if (m.do === "offers") { await wait(300); return ${JSON.stringify([...PACKS.map((p) => ({ id: p.id, price: "2,99 €" })), { id: ALL, price: "9,99 €" }])}; }
    if (m.do === "buy") { await wait(900); own([...(window.ffOwned = [...window.ffOwned, m.id])]); return "ok"; }
    if (m.do === "restore") { await wait(600); return true; }
    return true;
  }
  addEventListener("DOMContentLoaded", () => {
    const bar = document.createElement("aside");
    bar.style.cssText = "position:fixed;z-index:20;left:50%;bottom:10px;transform:translateX(-50%);display:flex;gap:6px;align-items:center;background:#22262b;color:#fff;border-radius:99px;padding:6px 8px 6px 16px;font:600 15px system-ui;white-space:nowrap;box-shadow:0 4px 14px #0006";
    const draw = () => { bar.innerHTML = "<span>Sample</span>" + [["week", "Next week"], ["lock", "Lock again"]].map(([k, t]) => '<button data-k="' + k + '" style="min-height:44px;padding:0 14px;border-radius:99px;background:' + "#ffffff22;color:#fff" + '">' + t + "</button>").join(""); };
    bar.onclick = (e) => { const k = e.target.dataset.k; if (!k) return; if (k === "week") skip += 7 * 864e5; else { window.ffOwned = []; own([]); } window.ffShow(); };
    draw(); document.body.append(bar);
    document.head.insertAdjacentHTML("beforeend", "<style>body:has(.dialog) > aside { display: none !important; }</style>");
  });`;
// Statt der iPad-App antwortet hier der Browser: speichern im Browserspeicher, teilen übers Teilen-Menü oder als Download
const bridge = `(() => {
  const KEY = "ff-offline${DEMO ? "-shop" : ""}";
  try { window.ffSaved = localStorage.getItem(KEY) || ""; } catch {}
  window.ffOwned = ${DEMO ? `(() => { try { return JSON.parse(localStorage.getItem(KEY + "-owned") || "[]"); } catch { return []; } })()` : JSON.stringify([OPEN])};
  window.ffKeep = (text) => { try { localStorage.setItem(KEY, text); return true; } catch { return false; } };
  window.ffPort = { async postMessage(m) {
    if (m.do === "share") {
      const bytes = Uint8Array.from(atob(m.data), (c) => c.charCodeAt(0)), type = m.name.endsWith(".png") ? "image/png" : m.name.endsWith(".mp4") ? "video/mp4" : "video/webm", file = new File([bytes], m.name, { type });
      try { if (navigator.canShare?.({ files: [file] })) { await navigator.share({ files: [file] }); return true; } } catch (e) { if (e.name === "AbortError") return true; }
      const a = document.createElement("a"); a.href = URL.createObjectURL(file); a.download = m.name; a.click(); return true;
    }
    return ${DEMO ? "demo(m)" : `m.do === "offers" ? [] : false`};
  } };${DEMO ? DEMO_SHOP : ""}
})();`;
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
