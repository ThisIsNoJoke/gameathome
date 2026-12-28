# Breitseite

Seeschlacht in zwei, drei oder vier Teams, bis zu 16 Heldenschiffe, freie Plätze steuern Computer. Ziel: die gegnerische Festung versenken.

Die Karte bestimmt die Zahl der Teams. Bei drei und vier Teams kämpft jedes gegen jedes, zwischen je zwei Festungen gibt es eine Straße. Fällt eine Festung, scheidet ihr Team aus und schaut zu, die Truppen der anderen verteilen sich auf die übrigen Straßen. Die letzte Festung gewinnt.

- **Truppen** segeln die ganze Zeit von beiden Festungen durch die Straßen aufeinander zu: Kutter, Mörserboote, Galeonen. Jede Welle ist die ganze Partie über gleich groß. Die Boote selbst werden stärker (`TROOP_GROWTH`), und Galeonen und Mörserboote ersetzen nach und nach Kutter.
- **Verteilung:** Je mehr Leute mitspielen, desto größer die Wellen, für beide Teams gleich groß. Jede Straße bekommt mindestens drei Boote, der Rest fährt zuerst dorthin, wo am wenigsten eigene Heldenschiffe helfen (`waveSize` in `defs.ts`, `share` in `engine.ts`).
- **Nebenaufträge in den Buchten:** Wrack bergen und Signalfeuer entzünden (in der Bucht bleiben, Gegner blockieren), Piratennest ausräumen, Eilfracht in eine andere Bucht bringen, ab gut drei Minuten der Krake. Lohn: Gold für Helfer und Team, beim Signalfeuer Galeonen in jeder Straße, beim Kraken 45 Sekunden mehr Schaden. Computer liefern keine Fracht. Der Pfeil am Bildrand zeigt zum nächsten Auftrag.
- **Heldenschiff:** Man lenkt nur, jede Waffe an Bord schießt von selbst auf das nächste Ziel. Dazu hat jeder Rumpf eine Fähigkeit.
- **Gold** gibt es laufend, für Versenktes, für Türme und für Treibgut. Wer nur in der Nähe war, bekommt einen Anteil.
- **Werft:** im Hafen oder während man versenkt ist. Sechs Waffen und fünf Ausbauten mit je drei Stufen, danach wählt man eine von zwei Meisterstufen (`ways` in `defs.ts`, auf der Leitung Stufe 4 und 5). Was an Bord ist, sieht man auf dem Schiff.
- **Schiffsbaum:** Von der Schaluppe führen vier Wege zu einem Grundschiff, von dort geht es zu einer von zwei Varianten. Den Weg wechseln geht über jedes Grundschiff.

| Weg | Grundschiff | Varianten |
|---|---|---|
| Jagd | Korvette | Katamaran (am schnellsten), Langschiff (Dauerfeuer) |
| Panzer | Eisenkahn | Schildkröte (hält am meisten aus), Bollwerk (Rammstoß) |
| Kanonen | Fregatte | Dschunke (Flutwelle), Raddampfer (sieben Plätze) |
| Helfer | Versorger | Rochen (U-Boot, repariert alle), Leuchtschiff (Feuerbefehl) |

- **Türme** schießen zuerst auf Truppen. Die Festung ist geschützt, bis in einer Straße alle Türme gefallen sind.
- **Sturm:** Nach 60 % der Zeit sind beide Festungen offen und alle Mauern nehmen 2,5-fachen Schaden, gegen Ende bis zum 6,5-fachen. Läuft die Zeit ab, gewinnt, wessen Bauwerke besser dastehen, bei Gleichstand zählen versenkte Schiffe.
- **Seekarten:** „Zufall“ wählt eine aus.

| Karte | Landschaft | Straßen | passt für |
|---|---|---|---|
| Drei Straßen | Palmeninseln | 3 | 4 bis 10 |
| Lange Küste | durchgehende Küste mit Buchten, Dörfer und Felder | 2 | 4 bis 12 |
| Nebelmoor | Moor mit Nebel, Schilf und Morast, der Heldenschiffe bremst | 3 | 6 bis 12 |
| Fjord | verschneite Felswände, eine gewundene Rinne | 1 | 2 bis 8 |
| Weites Meer | lange Inselketten | 4 | 10 bis 16 |
| Dreispitz | drei Teams, Küste und Inselring | 3 | 6 bis 15 |
| Windrose | vier Teams in den Ecken, Kreuzung in der Mitte | 6 | 8 bis 16 |
| Atoll | Palmeninseln | 2 | 4 bis 8 |
| Meerenge | enge Küste | 1 | 2 bis 4 |

Der gemeinsame Bildschirm (`?watch=1`) zeigt das ganze Meer mit beschilderten Aufträgen und unten je Team eine Tafel: Türme, Truppen, alle Schiffe mit Zustand, Rumpf und Abschüssen. Jedes Handy zeigt das eigene Schiff von oben mit kleiner Seekarte. Ohne Fernseher geht es auch.

**Steuerung:** links lenken, rechts Fähigkeit und „Zum Hafen“ (3 Sekunden stillhalten, Treffer brechen ab), oben links die Werft.
Zoomen: zwei Finger auf dem Meer oder die Knöpfe + und − oben rechts, ein Tipp auf die kleine Seekarte zeigt das ganze Meer. Die Einstellung bleibt gemerkt.
Am PC: Mausrad zoomt, WASD oder Maustaste halten, Leertaste Fähigkeit, E zum Hafen, Q Werft.

| Datei | Inhalt |
|---|---|
| `defs.ts` | alle Werte: Rümpfe, Ausrüstung, Truppen, Türme, Preise |
| `maps.ts` | Seekarten, nur die linke Hälfte beschreiben; `coast` zieht Küste am Stück, `bays` sind die Buchten, `star` baut Karten für mehr als zwei Teams; die Tests prüfen neue Karten |
| `engine.ts` | Regeln |
| `bots.ts` | Computerkapitäne |
| `sail.ts` | wie ein Schiff fährt, gilt für Server und Handy |
| `pack.ts` | Binärformat der Stände: nur Änderungen, meist ein Byte je Wert |
| `client/helm.ts` | eigenes Schiff vorausberechnen: es folgt dem Daumen sofort, der Server behält recht |
| `client/main.ts` | Bildaufbau, Kamera, Ton |
| `client/models.ts` | die acht Endvarianten: Umriss, Waffenplätze, Bewegung |
| `client/foam.ts` | Kielwasser je Schiff, Stärke im Menü einstellbar |
| `client/paint.ts` | gemeinsame Pinsel: Grundformen, fertige Bilder, Rumpf, Segel |
| `client/art.ts`, `client/icons.ts` | klassische Segler, Waffen, Truppen, Landschaften (`LOOK`), Festungen, Zeichen |
| `client/shop.ts` | Werft: Reiter, kurze Karten, Einzelheiten im Info-Fenster |

Räume, Aufstellung und Steuerung kommen aus `src/kit/`. Schrift: Alfa Slab One (OFL 1.1).
