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

## Käufe

- **Ein Schalter:** `SHOP` unter „Active Compilation Conditions“ (Debug und Release). `build.ts` liest ihn aus dem Projekt und packt den Shop mit ein oder lässt ihn ganz weg. Zurzeit ist er aus: Dann sind alle 38 Bilder offen, ohne Schloss und ohne Shop. Zum Einschalten bei Debug `DEBUG SHOP` und bei Release `SHOP` eintragen. Nach dem Umschalten `build.ts` laufen lassen.
- **Was gratis ist und was verkauft wird:** `FREE_SHEETS`, `WEEKLY`, `PACKS` und `SELL` in `../packs.ts`. Der Preis steht nur in App Store Connect (zum Testen in `Fingerfarben.storekit`), die App zeigt ihn an, wie Apple ihn liefert.
- **Weg zum Kauf:** verschlossene Bilder unter den freien im Bilderbuch → „Für Erwachsene“ → Rechenaufgabe → Preis → Apples Kaufbestätigung. Vor der Rechenaufgabe steht kein Preis und kein Wort vom Kaufen: Apple verlangt Käufe in Kinder-Apps hinter einer Aufgabe für Erwachsene (Richtlinie 1.3), und Kinder direkt zum Kauf aufzufordern oder ihre Eltern überreden zu lassen ist in der EU verboten.
- **Bild der Woche:** jeden Montag ist das nächste verschlossene Bild gratis (`WEEKLY`, reihum aus jedem Paket), erkennbar am Stern. Es gilt die Uhr des iPads, es braucht kein Internet.
- **„Alle 38 Bilder“** (`fingerfarben.alle38`) enthält genau die sechs Pakete vom Start (`IN_ALL`), keine künftigen. Ein neues Paket ist ein neuer Kauf.
- Schon gemalte Bilder bleiben immer offen, auch wenn das Motiv inzwischen verschlossen ist.
- Der letzte Stand der Käufe liegt in `kaeufe.json` in der App, damit sie ohne Warten startet. StoreKit prüft ihn gleich danach.
- **Testen:** aus Xcode gestartet, sind Käufe gespielt. Zurücksetzen: Debug → StoreKit → Manage Transactions. Vom Home-Bildschirm gestartet, gibt es ohne App Store Connect keine Preise. Ohne iPad: `bun run src/games/fingerfarben/offline.ts ziel.html --shop`.
- **Für den Store:** Vertrag für bezahlte Apps, Steuer- und Bankdaten, dann die sieben Einmalkäufe aus `Fingerfarben.storekit` anlegen (nicht verbrauchbar, Familienfreigabe an) und mit der App einreichen.

## Vor dem Store noch offen

Name in App Store Connect reservieren, Datenschutzerklärung mit Adresse im Netz, Screenshots, englische Texte.
