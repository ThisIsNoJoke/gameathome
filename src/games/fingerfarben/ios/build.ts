// ios/build.ts — Packt Fingerfarben für die iPad-App: bun run src/games/fingerfarben/ios/build.ts
// Ob Käufe drin sind, entscheidet allein der Schalter SHOP im Xcode-Projekt (README). Ohne ihn entsteht eine Fassung ganz ohne Kauf-Code, in der alle Bilder offen sind.
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";
import { probe } from "./probe";
const here = import.meta.dir, web = `${here}/Fingerfarben/web`, page = `${here}/../../../../public/games/fingerfarben`;
const SHOP = /SWIFT_ACTIVE_COMPILATION_CONDITIONS = [^;]*\bSHOP\b/.test(await Bun.file(`${here}/Fingerfarben.xcodeproj/project.pbxproj`).text());
mkdirSync(web, { recursive: true });
const out = await Bun.build({ entrypoints: [`${here}/../client/main.ts`], target: "browser", format: "iife", minify: true, naming: "app.js", outdir: web, plugins: SHOP ? [] : [{ name: "ohne-shop", setup(b) { b.onResolve({ filter: /^\.\/shop$/ }, () => ({ path: resolve(here, "../client/shop-off.ts") })); } }] });
if (!out.success) { console.error(out.logs.join("\n")); process.exit(1); }
await Bun.write(`${web}/style.css`, Bun.file(`${page}/style.css`));
await Bun.write(`${web}/index.html`, `<!doctype html>
<html>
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
// Das gespielte Abo der Testfassung. Steht im Swift-Code statt bei den Dateien der Seite, so lässt der Übersetzer es aus der Store-Fassung ganz weg.
await Bun.write(`${here}/Fingerfarben/Probe.swift`, `// Erzeugt von ios/build.ts aus ios/probe.ts, nicht von Hand ändern
#if PROBE
#if !DEBUG
#error("PROBE ist nur zum Testen auf dem eigenen iPad. In den App Store darf diese Fassung nicht.")
#endif
import Foundation

enum Probe {
    /// Nur auf Geräten, die direkt von einem Mac bespielt wurden: Was aus App Store oder TestFlight kommt, hat diese Datei nicht
    static var allowed: Bool {
        #if targetEnvironment(simulator)
        return true
        #else
        return Bundle.main.path(forResource: "embedded", ofType: "mobileprovision") != nil
        #endif
    }

    static let script = #"""
${probe("Test version")}
"""#
}
#endif
`);
await Bun.write(`${web}/three-LICENSE.txt`, Bun.file(`${here}/../../../../node_modules/three/LICENSE`));
console.log(`iPad-App: ${Math.round(out.outputs[0].size / 1024)} KB, ${SHOP ? "mit" : "ohne"} Shop`);
