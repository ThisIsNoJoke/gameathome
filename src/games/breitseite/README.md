# Breitseite

Seeschlacht in zwei Teams, bis zu 8 Heldenschiffe, freie Plätze steuern Computer. Ziel: die gegnerische Festung versenken.

- **Truppen** segeln die ganze Zeit von beiden Festungen durch die Straßen aufeinander zu: Kutter, Mörserboote, Galeonen. Sie werden mit der Zeit stärker.
- **Heldenschiff:** Man lenkt nur, jede Waffe an Bord schießt von selbst auf das nächste Ziel. Dazu hat jeder Rumpf eine Fähigkeit.
- **Gold** gibt es laufend, für Versenktes, für Türme und für Treibgut. Wer nur in der Nähe war, bekommt einen Anteil.
- **Werft:** im Hafen oder während man versenkt ist. Sechs Waffen und fünf Ausbauten mit je drei Stufen, fünf Rümpfe mit 3 bis 6 Plätzen. Was an Bord ist, sieht man auf dem Schiff.
- **Türme** schießen zuerst auf Truppen. Die Festung ist geschützt, bis in einer Straße alle Türme gefallen sind.
- **Sturm:** Nach 60 % der Zeit sind beide Festungen offen und alle Mauern nehmen 2,5-fachen Schaden. Läuft die Zeit ab, gewinnt, wessen Bauwerke besser dastehen.
- **Seekarten:** Drei Straßen, Atoll (zwei Straßen), Meerenge (eine Straße, gut für wenige Spieler).

Der gemeinsame Bildschirm (`?watch=1`) zeigt das ganze Meer, jedes Handy das eigene Schiff von oben mit kleiner Seekarte. Ohne Fernseher geht es auch.

**Steuerung:** links lenken, rechts Fähigkeit und „Zum Hafen“ (3 Sekunden stillhalten, Treffer brechen ab), oben links die Werft.
Am PC: WASD oder Maustaste halten, Leertaste Fähigkeit, E zum Hafen, Q Werft.

| Datei | Inhalt |
|---|---|
| `defs.ts` | alle Werte: Rümpfe, Ausrüstung, Truppen, Türme, Preise |
| `maps.ts` | Seekarten, nur die linke Hälfte beschreiben; die Tests prüfen neue Karten |
| `engine.ts` | Regeln |
| `bots.ts` | Computerkapitäne |
| `client/main.ts` | Bildaufbau, Kamera, Ton |
| `client/art.ts`, `client/icons.ts` | Schiffe, Inseln, Festungen, Zeichen |
| `client/shop.ts` | Werft |

Räume, Aufstellung und Steuerung kommen aus `src/kit/`. Schrift: Alfa Slab One (OFL 1.1).
