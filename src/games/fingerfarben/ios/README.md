# Fingerfarben für das iPad

Eigenständige App ohne Server und ohne Mehrspieler. Das Spiel aus `../client/` läuft in einer dünnen Swift-Hülle, alles liegt in der App.

## Auf das eigene iPad bringen

Braucht einen Mac mit Apple-Chip, macOS 26.6 oder neuer und Xcode 27.

1. `Fingerfarben.xcodeproj` öffnen.
2. Links das Projekt anklicken, „Signing & Capabilities“, bei „Team“ die eigene Apple-ID wählen. Meldet Xcode, dass die Kennung vergeben ist, bei „Bundle Identifier“ eine eigene eintragen.
3. iPad per Kabel anschließen, oben auswählen, ▶ drücken. Beim ersten Mal auf dem iPad den Entwicklermodus einschalten und der Apple-ID vertrauen (Einstellungen → Allgemein → VPN und Geräteverwaltung).

Mit einer kostenlosen Apple-ID läuft die App sieben Tage, dann neu installieren. Käufe sind beim Start aus Xcode gespielt (`Fingerfarben.storekit`) und kosten nichts.

## Nach Änderungen am Spiel

`bun run src/games/fingerfarben/ios/build.ts` packt das Spiel neu nach `Fingerfarben/web/`. Der Ordner wird mit eingecheckt, damit der Mac nichts außer Xcode braucht.

## Automatische Prüfung

Bei jeder gepushten Änderung in diesem Ordner laufen auf GitHub drei Prüfungen (`.github/workflows/ipad-app.yml`). Bildschirmfotos hängen am Lauf unter „Artifacts“.

| Prüfung | Was sie tut | Selbst starten |
|---|---|---|
| Playwright (`pruefung/`) | Spielt das Spiel aus `Fingerfarben/web/` in WebKit durch: iPad quer und hoch, iPhone quer. Die Swift-Seite ist nachgestellt. | in `pruefung/`: `npm ci`, `npx playwright install webkit`, `npm test` |
| Simulator (`FingerfarbenUITests/`) | Bedient die echte App: malen, neu starten, Zauberstab, Testkauf, Teilen. Playwright kann keine Apps steuern, darum XCUITest. | in Xcode: ⌘U |
| Release | Baut für echte iPads, ohne Signatur | |

Bricht ein Lauf nach 15 Minuten ohne Protokoll ab, hatte GitHub keinen freien Mac: dort „Re-run failed jobs“ drücken.

Tempo, Ton und das Malen mit echten Fingern prüft das nicht, dafür braucht es ein iPad. Für den Testkauf nimmt GitHub einen Simulator vor iOS 26.3, neuere kennen die Testpreise nur beim Start aus Xcode.

## Aufbau

- `Fingerfarben/PaintView.swift` zeigt das Spiel, `Bridge.swift` speichert und teilt, `Store.swift` kauft.
- Gegenstück im Spiel: `../client/native.ts`. Im Browser ist `app` dort `false`, dann ändert sich am Spieleabend nichts.
- Welche Bilder gratis sind: `../packs.ts`. Die Kennungen der Pakete müssen genauso in App Store Connect angelegt werden.

## Vor dem Store noch offen

Bundle Identifier festlegen, Name prüfen, Datenschutzerklärung mit Adresse im Netz, Screenshots, englische Texte.
