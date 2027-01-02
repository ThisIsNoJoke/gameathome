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

## Aufbau

- `Fingerfarben/PaintView.swift` zeigt das Spiel, `Bridge.swift` speichert und teilt, `Store.swift` kauft.
- Start: `LaunchScreen.storyboard` ist das Standbild von iOS, `Splash.swift` legt dasselbe Bild darüber, verwandelt die Hand in einen Dinosaurier und lässt ihn davonlaufen. Der Grund verschwindet, sobald die Seite `shown` meldet, der Rest beim ersten Tippen (`hurry`). Es hält nichts auf.
- App-Symbol und Startbild malt `art/build.ts` mit dem Pinsel des Spiels, das Gerüst der Hand steht in `art/art.ts` (`RIG`). Maße im Storyboard und in `Splash.swift` müssen gleich bleiben: 80 % des Schirms für die Hand, `StartHand` hat ringsum 80 Punkte Rand für den Schatten.
- Gegenstück im Spiel: `../client/native.ts`. Im Browser ist `app` dort `false`, dann ändert sich am Spieleabend nichts.
- Bundle Identifier: `com.fingerpaintpals.app`, bei Apple registriert. Nach dem ersten Hochladen nicht mehr änderbar.
- Name der App: deutsch „Fingerfarben“, englisch „Finger Paint Pals“. Steht in `Fingerfarben/de.lproj`, `Fingerfarben/en.lproj` und `../client/words.ts`, für den Store zusätzlich je Sprache in App Store Connect.
- Welche Bilder gratis sind: `../packs.ts`. Die Kennungen der Pakete müssen genauso in App Store Connect angelegt werden.

## Vor dem Store noch offen

Name in App Store Connect reservieren, Datenschutzerklärung mit Adresse im Netz, Screenshots, englische Texte.
