# Fingerfarben für das iPad

Eigenständige App ohne Server und ohne Mehrspieler. Das Spiel aus `../client/` läuft in einer dünnen Swift-Hülle, alles liegt in der App.

## Auf das eigene iPad bringen

Braucht einen Mac mit Apple-Chip, macOS 26.6 oder neuer und Xcode 27.

1. `Fingerfarben.xcodeproj` öffnen.
2. Links das Projekt anklicken, „Signing & Capabilities“, bei „Team“ die eigene Apple-ID wählen. Meldet Xcode, dass die Kennung vergeben ist, bei „Bundle Identifier“ eine eigene eintragen.
3. iPad per Kabel anschließen, oben auswählen, ▶ drücken. Beim ersten Mal auf dem iPad den Entwicklermodus einschalten und der Apple-ID vertrauen (Einstellungen → Allgemein → VPN und Geräteverwaltung).

Mit einer kostenlosen Apple-ID läuft die App sieben Tage, dann neu installieren. Das Abo ist dabei nur gespielt und kostet nichts.

## Nach Änderungen am Spiel

`bun run src/games/fingerfarben/ios/build.ts` packt das Spiel neu nach `Fingerfarben/web/`. Der Ordner wird mit eingecheckt, damit der Mac nichts außer Xcode braucht.

## Aufbau

- `Fingerfarben/PaintView.swift` zeigt das Spiel, `Bridge.swift` speichert und teilt, `Store.swift` kauft.
- Start: `LaunchScreen.storyboard` ist das Standbild von iOS, `Splash.swift` legt dasselbe Bild darüber, verwandelt die Hand in einen Dinosaurier und lässt ihn davonlaufen. Der Grund verschwindet, sobald die Seite `shown` meldet, der Rest beim ersten Tippen (`hurry`). Es hält nichts auf.
- App-Symbol und Startbild malt `art/build.ts` mit dem Pinsel des Spiels, das Gerüst der Hand steht in `art/art.ts` (`RIG`). Maße im Storyboard und in `Splash.swift` müssen gleich bleiben: 80 % des Schirms für die Hand, `StartHand` hat ringsum 80 Punkte Rand für den Schatten.
- Gegenstück im Spiel: `../client/native.ts`. Im Browser ist `app` dort `false`, dann ändert sich am Spieleabend nichts.
- **Bewertung:** Apples eigene Frage kommt nur, nachdem ein Erwachsener hinter der Rechenaufgabe ein Bild oder Video wirklich geteilt oder gespeichert hat und mindestens drei Bilder gemalt sind (`settled` in `../client/main.ts`, `askForRating` in `Bridge.swift`). Höchstens einmal je Fassung, Apple begrenzt auf dreimal im Jahr. Aus Xcode gestartet erscheint sie immer, lässt sich dort aber nicht absenden; über TestFlight erscheint sie nie.
- **Video mit Ton:** Die Töne der Bühne laufen mit ins Video, auch wenn das iPad stumm oder der Ton in der App aus ist (`tape` in `../client/sound.ts`).
- Bundle Identifier: `com.fingerpaintpals.app`, bei Apple registriert. Nach dem ersten Hochladen nicht mehr änderbar.
- Name der App: deutsch „Fingerfarben“, englisch „Finger Paint Pals“. Steht in `Fingerfarben/de.lproj`, `Fingerfarben/en.lproj` und `../client/words.ts`, für den Store zusätzlich je Sprache in App Store Connect.
- Welche Bilder gratis sind: `../packs.ts`. Die Kennungen der beiden Abos müssen genauso in App Store Connect angelegt werden.

## Abo

Ein Abo, monatlich oder günstiger im Jahr, sonst nichts zu kaufen. Es öffnet alle Bilder samt Animationen, neue kommen von selbst dazu.

- **Zwei Schalter** unter „Active Compilation Conditions“, nach jedem Umschalten `build.ts` laufen lassen:
  - `SHOP` (Debug und Release) baut das Abo ein. Zurzeit an. Ohne ihn fehlt der Kauf-Code ganz, und alle Bilder sind offen: bei Debug dann nur `DEBUG`, bei Release nichts.
  - `PROBE` (**nur Debug**) ersetzt den App Store durch ein gespieltes Abo, siehe „Ausprobieren“.
- **Was gratis ist:** `FREE_SHEETS` in `../packs.ts`. Alles andere gehört zum Abo.
- **Preis:** steht nur in App Store Connect, die App zeigt ihn so an, wie Apple ihn liefert. Die Preise in `PLANS` (`../packs.ts`) und `Fingerfarben.storekit` gelten nur beim Testen und müssen gleich sein.
- **Weg zum Abo:** verschlossenes Bild oder schlafender Zauberknopf → „Für Erwachsene“ → Rechenaufgabe → Preis → Apples Bestätigung. Davor steht kein Preis und kein Wort vom Kaufen: Apple verlangt Käufe in Kinder-Apps hinter einer Aufgabe für Erwachsene (Richtlinie 1.3), und Kinder direkt zum Kauf aufzufordern oder ihre Eltern überreden zu lassen ist in der EU verboten.
- **Abo zu Ende:** Alles Gemalte bleibt, ansehen und weitermalen geht immer. Nur der Zauberknopf schläft auf den Bildern aus dem Abo, mit kleinem Schloss, und wacht beim Erneuern wieder auf. Das steht für Eltern gut sichtbar neben dem Preis. Auch „Als Video teilen“ führt dann zum Abo.
- **Bild der Woche:** jeden Montag ist das nächste verschlossene Bild gratis (`ROUND` in `../packs.ts`), erkennbar am Stern, samt Zauberknopf. Nach seiner Woche schläft der Knopf auch auf den Bildern, die damit gemalt wurden. Es gilt die Uhr des iPads, es braucht kein Internet.
- Der letzte Stand liegt in `kaeufe.json` in der App, damit sie ohne Warten startet. StoreKit prüft ihn gleich danach und jedes Mal, wenn die App nach vorn kommt: Das Ende eines Abos meldet Apple nicht von selbst.

### Ausprobieren

Aus Xcode gestartet (Debug), ist das Abo gespielt: abschließen, enden lassen, erneuern, wiederherstellen, ohne Geld, ohne Apple-Vertrag und auch mit kostenloser Apple-ID. Das läuft auch vom Home-Bildschirm aus. Im Bilderbuch steht dafür unten eine Leiste „Test version“. Quelle: `probe.ts`. Ohne iPad: `bun run src/games/fingerfarben/offline.ts ziel.html --shop`.

Diese Fassung kann nicht in den App Store: Archive entstehen mit Release, `PROBE` ohne `DEBUG` bricht das Bauen ab, und selbst ein falsch gebautes Archiv spielt nach dem Weg über Apple kein Abo mehr vor (`Probe.allowed`).

Apples eigenes Test-Abo aus `Fingerfarben.storekit` läuft nur, solange die App aus Xcode gestartet ist: dazu bei Debug `PROBE` herausnehmen.

### Für den Store

Vertrag für bezahlte Apps, Steuer- und Bankdaten, dann in App Store Connect eine Abogruppe „Alle Bilder“ mit den beiden Abos aus `Fingerfarben.storekit` (Familienfreigabe an, Karenzzeit bei Zahlungsproblemen an) und mit der App einreichen. In die Beschreibung im Store gehören Links zu den Nutzungsbedingungen (Apples Standardvertrag) und zur Datenschutzerklärung. Auch in der App verlangt Apple einen Link zur Datenschutzerklärung. Zurzeit steht dort nur ihr voller Text, denn die Seite im Netz gibt es noch nicht.

## Vor dem Store noch offen

Name in App Store Connect reservieren, Datenschutzerklärung mit Adresse im Netz, Screenshots, englische Texte.
