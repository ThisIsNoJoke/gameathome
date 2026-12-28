# Breitseite

Seeschlacht in zwei Teams, bis zu 16 Heldenschiffe (8 gegen 8), freie Plätze steuern Computer. Ziel: die gegnerische Festung versenken.

- **Truppen** segeln die ganze Zeit von beiden Festungen durch die Straßen aufeinander zu: Kutter, Mörserboote, Galeonen. Sie werden mit der Zeit stärker.
- **Verteilung:** Je mehr Leute mitspielen, desto größer die Wellen, für beide Teams gleich groß. Jede Straße bekommt mindestens drei Boote, der Rest fährt zuerst dorthin, wo am wenigsten eigene Heldenschiffe helfen (`waveSize` in `defs.ts`, `share` in `engine.ts`).
- **Nebenaufträge in den Buchten:** Wrack bergen und Signalfeuer entzünden (in der Bucht bleiben, Gegner blockieren), Piratennest ausräumen, Eilfracht in eine andere Bucht bringen, ab gut drei Minuten der Krake. Lohn: Gold für Helfer und Team, beim Signalfeuer Galeonen in jeder Straße, beim Kraken 45 Sekunden mehr Schaden. Computer liefern keine Fracht. Der Pfeil am Bildrand zeigt zum nächsten Auftrag.
- **Heldenschiff:** Man lenkt nur, jede Waffe an Bord schießt von selbst auf das nächste Ziel. Dazu hat jeder Rumpf eine Fähigkeit.
- **Gold** gibt es laufend, für Versenktes, für Türme und für Treibgut. Wer nur in der Nähe war, bekommt einen Anteil.
- **Werft:** im Hafen oder während man versenkt ist. Sechs Waffen und fünf Ausbauten mit je drei Stufen, fünf Rümpfe mit 3 bis 6 Plätzen. Was an Bord ist, sieht man auf dem Schiff.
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
| Atoll | Palmeninseln | 2 | 4 bis 8 |
| Meerenge | enge Küste | 1 | 2 bis 4 |

Der gemeinsame Bildschirm (`?watch=1`) zeigt das ganze Meer, jedes Handy das eigene Schiff von oben mit kleiner Seekarte. Ohne Fernseher geht es auch.

**Steuerung:** links lenken, rechts Fähigkeit und „Zum Hafen“ (3 Sekunden stillhalten, Treffer brechen ab), oben links die Werft.
Am PC: WASD oder Maustaste halten, Leertaste Fähigkeit, E zum Hafen, Q Werft.

| Datei | Inhalt |
|---|---|
| `defs.ts` | alle Werte: Rümpfe, Ausrüstung, Truppen, Türme, Preise |
| `maps.ts` | Seekarten, nur die linke Hälfte beschreiben; `coast` zieht Küste am Stück, `bays` sind die Buchten; die Tests prüfen neue Karten |
| `engine.ts` | Regeln |
| `bots.ts` | Computerkapitäne |
| `client/main.ts` | Bildaufbau, Kamera, Ton |
| `client/art.ts`, `client/icons.ts` | Schiffe, Landschaften (`LOOK`), Festungen, Zeichen |
| `client/shop.ts` | Werft |

Räume, Aufstellung und Steuerung kommen aus `src/kit/`. Schrift: Alfa Slab One (OFL 1.1).
