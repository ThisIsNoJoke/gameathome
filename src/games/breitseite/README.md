# Breitseite

Seeschlacht in zwei, drei oder vier Teams, bis zu 16 Heldenschiffe, freie Plätze steuern Computer. Ziel: die gegnerische Festung versenken.

In der Aufstellung wählt man die **Spielart**: gegeneinander oder gemeinsam gegen die See (siehe unten). Gegeneinander bestimmt die Karte die Zahl der Teams. Bei drei und vier Teams kämpft jedes gegen jedes, zwischen je zwei Festungen gibt es eine Straße. Fällt eine Festung, scheidet ihr Team aus und schaut zu, die Truppen der anderen verteilen sich auf die übrigen Straßen. Die letzte Festung gewinnt.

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
| Mahlstrom | Küste um einen Strudel | 2 | 4 bis 12 |
| Packeis | Eisinseln mit gesperrter Mitte und Treibeis in den Fahrrinnen | 2 | 4 bis 12 |
| Vulkan | schwarze Inseln, der Vulkan spuckt Lava | 3 | 6 bis 12 |
| Gezeitenstrom | Palmeninseln | 3 | 6 bis 12 |
| Schmugglerriff | Palmeninseln mit Nebelbänken | 2 | 4 bis 10 |

**Karten mit eigener Regel** (Werte am Ende von `defs.ts`, Strudel und Strömung in `sail.ts`):

- **Mahlstrom:** Der Strudel trägt Heldenschiffe im Kreis und zieht sie zur Mitte. Im Auge liegt etwa alle 35 Sekunden Strudelgold. Wer hineingerät, wird in Fahrtrichtung rund 30 Einheiten weit geschleudert, fast bis zur Festung. Dazu entstehen alle 24 Sekunden zwei kleine Strudel an neuen Stellen, gespiegelt für beide Seiten: Treibgut im Auge, ein kürzerer Schubs, nach 17 Sekunden sind sie weg.
- **Packeis:** Schollen versperren die Mitte und die Durchgänge. Waffen schießen von selbst darauf, wenn kein Gegner in Reichweite ist. Gold gibt es dafür nicht. Nach 75 Sekunden friert die Stelle wieder zu, aber nie über einem Schiff.
  Alle 24 Sekunden, zuerst nach 22, legt sich dazu Treibeis quer über eine Fahrrinne, auf beiden Seiten gleich. Helle Kreise warnen drei Sekunden vorher. Dort kommt niemand durch, bis eine Scholle zerschossen ist. Truppen schießen sich selbst frei. Nach 40 Sekunden taut der Rest.
- **Vulkan:** Alle 5 Sekunden spuckt er zwei Lavabrocken ins Meer, alle 30 Sekunden bricht er über einer ganzen Straße aus, auf beiden Seiten gleich. Rote Kreise warnen knapp drei Sekunden vorher. Der Einschlag trifft Schiffe und Truppen aller Teams, danach brennt die Lava 7 Sekunden weiter und schadet jedem, der hindurchfährt.
- **Gezeitenstrom:** Zwei gegenläufige Strömungen zwischen den Straßen, alle 28 Sekunden drehen sie um.
- **Schmugglerriff:** Wer in einer Nebelbank liegt, ist nur aus nächster Nähe zu treffen. Wer schießt, verrät sich kurz.

## Türme ausbauen

In der Werft unter **Türme**: drei Stufen, 400 und 800 Gold (`TOWER_LEVELS` in `defs.ts`). Mehr Mauer, mehr Schaden, mehr Reichweite. Einer bezahlt, alle haben etwas davon. Gefallene Türme lassen sich nicht ausbauen. Gegen die See behalten wieder aufgebaute Türme ihre Stufe. Computer kaufen ebenfalls.

## Gemeinsam gegen die See

Alle sitzen in einem Team und verteidigen eine Festung, auf jeder Karte. Eigene Truppen gibt es nur über das Signalfeuer. Gewonnen ist, wenn die letzte Welle versenkt ist, verloren, wenn die Festung fällt.

- **Wellen:** 10, 15 oder 25, je nach eingestellter Dauer. Größe und Zahl der Straßen richten sich nach der Zahl der Schiffe, jede Welle ist zäher als die davor. Oben steht, was als Nächstes kommt, rote Pfeile zeigen, woher. Ist alles versenkt, gibt es Gold und Reparatur, und die nächste Welle kommt früher.
- **Besondere Boote:** Brander (explodieren am Ziel), Bombenschiffe (schießen weiter als Türme), Flickboote (reparieren die anderen), Goldschiff (Beute für alle, flieht nach einer Weile).
- **Endgegner:** Geisterschiff (ruft Kutter), Leviathan (taucht ab, ist dann nicht zu treffen und lässt einen kleinen Strudel zurück). Danach stehen gefallene Türme wieder.
- **Stärke der See:** leicht, mittel, schwer (`SEAS` in `siege.ts`). Mit mittleren Computern auf einem Teil der Karten simuliert: Gruppen gewinnen leicht fast immer, mittel meistens, schwer zu viert etwa jede zweite Partie, zu acht deutlich öfter. Allein ist es auf einigen Karten schon auf mittel sehr schwer, auf schwer fast aussichtslos. Mit echten Spielern ist das noch nicht erprobt.

Der gemeinsame Bildschirm (`?watch=1`) zeigt das ganze Meer mit beschilderten Aufträgen und unten je Team eine Tafel: Türme, Truppen, alle Schiffe mit Zustand, Rumpf und Abschüssen. Jedes Handy zeigt das eigene Schiff von oben mit kleiner Seekarte. Ohne Fernseher geht es auch.

**Steuerung:** links lenken, rechts Fähigkeit und „Zum Hafen“ (3 Sekunden stillhalten, Treffer brechen ab), oben links die Werft.
Zoomen: zwei Finger auf dem Meer oder die Knöpfe + und − oben rechts, ein Tipp auf die kleine Seekarte zeigt das ganze Meer. Die Einstellung bleibt gemerkt.
Am PC: Mausrad zoomt, WASD oder Maustaste halten, Leertaste Fähigkeit, E zum Hafen, Q Werft.

| Datei | Inhalt |
|---|---|
| `defs.ts` | alle Werte: Rümpfe, Ausrüstung, Truppen, Türme, Preise |
| `maps.ts` | Seekarten, nur die linke Hälfte beschreiben; `coast` zieht Küste am Stück, `bays` sind die Buchten, `star` baut Karten für mehr als zwei Teams; die Tests prüfen neue Karten |
| `engine.ts` | Regeln |
| `siege.ts` | Gegen die See: Plan der Wellen, Themen, Stärke |
| `bots.ts` | Computerkapitäne |
| `sail.ts` | wie ein Schiff fährt, gilt für Server und Handy |
| `pack.ts` | Binärformat der Stände: nur Änderungen, meist ein Byte je Wert |
| `client/helm.ts` | eigenes Schiff vorausberechnen: es folgt dem Daumen sofort, der Server behält recht |
| `client/main.ts` | Bildaufbau, Kamera, Ton |
| `client/models.ts` | die acht Endvarianten: Umriss, Waffenplätze, Bewegung |
| `client/nature.ts` | Strudel, Strömung, Eis, Nebelbänke, Vulkan, Endgegner |
| `client/foam.ts` | Kielwasser je Schiff, Stärke im Menü einstellbar |
| `client/paint.ts` | gemeinsame Pinsel: Grundformen, fertige Bilder, Rumpf, Segel |
| `client/art.ts`, `client/icons.ts` | klassische Segler, Waffen, Truppen, Landschaften (`LOOK`), Festungen, Zeichen |
| `client/shop.ts` | Werft: Reiter, kurze Karten, Einzelheiten im Info-Fenster |

Räume, Aufstellung und Steuerung kommen aus `src/kit/`. Schrift: Alfa Slab One (OFL 1.1).
