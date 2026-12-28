// ios/build.ts — Packt Fingerfarben für die iPad-App: bun run src/games/fingerfarben/ios/build.ts
import { mkdirSync } from "node:fs";
const here = import.meta.dir, web = `${here}/Fingerfarben/web`, page = `${here}/../../../../public/games/fingerfarben`;
mkdirSync(web, { recursive: true });
const out = await Bun.build({ entrypoints: [`${here}/../client/main.ts`], target: "browser", format: "iife", minify: true, naming: "app.js", outdir: web });
if (!out.success) { console.error(out.logs.join("\n")); process.exit(1); }
await Bun.write(`${web}/style.css`, Bun.file(`${page}/style.css`));
await Bun.write(`${web}/index.html`, `<!doctype html>
<html lang="de">
<head>
  <meta charset="utf-8" />
  <meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; connect-src 'none'" />
  <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover" />
  <title>Fingerfarben</title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <script src="app.js"></script>
</body>
</html>
`);
await Bun.write(`${web}/three-LICENSE.txt`, Bun.file(`${here}/../../../../node_modules/three/LICENSE`));
console.log(`iPad-App: ${Math.round(out.outputs[0].size / 1024)} KB`);
