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

Bei jeder gepushten Änderung in diesem Ordner baut GitHub die App auf einem Mac, startet sie im iPad-Simulator und hebt ein Bildschirmfoto auf (`.github/workflows/ipad-app.yml`). Käufe, Tempo und das Malen mit mehreren Fingern prüft das nicht.

## Aufbau

- `Fingerfarben/PaintView.swift` zeigt das Spiel, `Bridge.swift` speichert und teilt, `Store.swift` kauft.
- Gegenstück im Spiel: `../client/native.ts`. Im Browser ist `app` dort `false`, dann ändert sich am Spieleabend nichts.
- Welche Bilder gratis sind: `../packs.ts`. Die Kennungen der Pakete müssen genauso in App Store Connect angelegt werden.

## Vor dem Store noch offen

Bundle Identifier festlegen, Name prüfen, Datenschutzerklärung mit Adresse im Netz, Screenshots, englische Texte.
