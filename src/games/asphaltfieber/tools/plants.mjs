// node plants.mjs <Ordner mit Poly-Haven-Modellen> <gebündeltes plants.js> <Zielordner> Modell:Knoten:Winkel[:top] …     (braucht playwright)
// Schreibt je Pflanze <Modell>-<Knoten>-<Winkel>.{color,normal,alpha}.png mit 2048 Punkten. Danach atlas.mjs.
import { createRequire } from "node:module";
import { createServer } from "node:http";
import { createReadStream, readFileSync, writeFileSync } from "node:fs";
const { chromium } = createRequire(import.meta.url)("playwright"), [dir, js, out, ...jobs] = process.argv.slice(2);
const srv = createServer((q, a) => { const u = new URL(q.url, "http://x"); if (u.pathname === "/") return a.setHeader("content-type", "text/html").end("<!doctype html><script type=module src=/js></script>"); if (u.pathname === "/js") return a.setHeader("content-type", "text/javascript").end(readFileSync(js)); if (u.pathname === "/bin") { const o = +u.searchParams.get("o"); return createReadStream(`${dir}/${u.searchParams.get("f")}/m.bin`, { start: o, end: o + +u.searchParams.get("l") - 1 }).pipe(a); } createReadStream(dir + u.pathname.slice(3)).on("error", () => a.writeHead(404).end()).pipe(a); }).listen(0);
const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
for (const job of jobs) {
  const [m, n, v, f] = job.split(":"), p = await b.newPage(), t = Date.now(); p.on("pageerror", (e) => console.log(job, String(e).slice(0, 300))); p.on("console", (e) => e.type() === "error" && console.log(job, e.text().slice(0, 300)));
  await p.goto(`http://localhost:${srv.address().port}/`); await p.waitForFunction(() => window.bake);
  const r = await p.evaluate(([m, n, v, f]) => window.bake(m, /^\d+$/.test(n) ? +n : n, +v, f), [m, n, v, f]); for (const k of ["color", "normal", "alpha"]) writeFileSync(`${out}/${m}-${n}-${v}${f ? "-top" : ""}.${k}.png`, Buffer.from(r[k].split(",")[1], "base64"));
  console.log(job, r.size.map((x) => x.toFixed(2)).join(" x "), ((Date.now() - t) / 1000).toFixed(0) + "s"); await p.close();
}
await b.close(); srv.close();
