# Winterreich

Aufbau-Strategie für 1 bis 6 Spieler. Jedes Handy ist ein vollwertiger Spieler, der Fernseher kann zuschauen.

## Spielen

1. Auf dem Host-Handy (Termux): `bun run start`, dann `http://localhost:3000` öffnen und „Winterreich“ wählen.
2. „Neue Runde mit anderen“. Die anderen scannen den QR-Code im selben WLAN oder Hotspot.
3. Computergegner und Teams einstellen, starten.

Computergegner gibt es in sechs Stärken, Antippen schaltet weiter: Kinderleicht (baut keine Truppen, greift nie an), Sehr leicht, Leicht
(Vorgabe), Mittel, Schwer, Extrem. Die Werte stehen oben in `ai.ts`.

Fernseher: im Browser `http://<handy-ip>:3000/g/winterreich/?room=CODE&watch=1`.

Er zeigt zuerst nur Eckdaten je Spieler: Zeitalter, Einwohner, Gesammeltes, Besiegte und wer schon wen gefunden hat.
Sobald jeder Mensch alle Gegner entdeckt hat, erscheint eine gezeichnete Karte mit Dörfern und Truppenbewegungen.
Truppen erscheinen nur, solange ein Gegner sie sieht, Überraschungsangriffe bleiben also geheim.
Abgelegene Gebäude fehlen darauf, bis ein Gegner sie gesehen hat. Standorte schickt der Server vorher an keinen Zuschauer,
`watch=1` taugt also nicht zum Spicken.

Laufen zwei Truppen aufeinander zu, blendet er die Sicht aus den Augen eines Kämpfers ein, bis kurz nach dem Zusammenprall.
Beide Seiten müssen sich dafür schon sehen, Überraschungsangriffe bleiben geheim. Gab es 25 Sekunden lang keinen Anlauf, zeigt
er kurz ein laufendes Gefecht. Zu schwache Fernseher bestellen die Ansicht ab und zeigen nur Eckdaten und Karte.
Wo gekämpft wird, verrät das Bild nicht: Der Server schickt nur den Ausschnitt um den
Kämpfer, verschoben und zufällig gedreht, und die Landschaft dazu ist erfunden. Truppen und Gebäude, die noch kein Gegner
gesehen hat, fehlen im Bild.

## Aufbau

| Datei | Inhalt |
|---|---|
| `defs.ts` | alle Spielwerte: Kosten, Stärke, Zeiten. **Balancing passiert hier.** |
| `map.ts` | Zufallskarten, faire Startplätze |
| `path.ts` | Wegfindung |
| `sim.ts` | Spielregeln, 10 Takte pro Sekunde, ohne Browser und Server lauffähig |
| `ai.ts` | Computergegner, nutzt dieselben Befehle wie Menschen |
| `host.ts` | Lobby, Wiederverbinden, schickt jedem nur, was er sehen darf |
| `battle.ts` | Kampfkamera: wählt den Kämpfer für die Ich-Perspektive und macht den Ort unkenntlich |
| `server.ts` | Anschluss an den gemeinsamen Server |
| `client/` | `main.ts` Steuerung und Oberfläche, `tv.ts` Fernseher, `eyes.ts` Ich-Perspektive, `scene.ts` Darstellung, `assets.ts` lädt Modelle, `models.ts` Zusatzteile, `audio.ts` Töne |
| `tools/` | wandelt Modelle aus 0 A.D. um, nur bei Änderungen nötig |

Im Solo-Modus läuft `host.ts` direkt im Browser, deshalb gibt es nur eine Spiellogik.
Wer länger als 25 Sekunden weg ist, wird vom Computer vertreten und kann jederzeit zurückkommen.

## Grafik und Lizenz

Figuren, Gebäude, Natur und Bodentexturen stammen aus 0 A.D. von Wildfire Games und stehen unter CC BY-SA 3.0
(siehe `public/games/winterreich/world/LIZENZ.txt`). Die Nennung auf der Startseite muss erhalten bleiben.

Jede Fraktion hat ein eigenes Modellpaket mit eigenen Häusern, Mauern, Burgen und Kämpfern (`world/f0` bis `f5`, je 5 bis 6 MB).
Ein Handy lädt nur das Grundpaket `models` und die Völker, die in der Lobby sitzen.

Tag und Nacht wechseln alle elf Minuten (`SKY` in `scene.ts`), das ist nur Optik. Feuer beleuchtet die Umgebung über eine kleine
Lichtkarte mit einem Punkt je Kachel (`uGlow`), deshalb kosten viele Feuer nicht mehr als eines. Schatten in Ecken und Nischen
sind in die Modelle eingerechnet.

Speerträger und Bogenschützen erscheinen als Trupp aus drei Leuten und schrumpfen mit ihrer Lebenskraft. Für die Regeln
ist ein Trupp eine Einheit. Ruckelt ein Handy, schaltet das Spiel stufenweise Schatten und Trupps ab.

## Fraktionen und Wege

Sechs Fraktionen (`FACTIONS` in `defs.ts`): Römer, Griechen, Germanen, Karthager, Perser, Nordmänner. Jede hat Stärken und eine
Schwäche. Bei jedem Aufstieg wählt man eine Richtung (`PATHS`): Krieg, Wirtschaft oder Bollwerk. In der Römerzeit kommt der eigene
Weg der Fraktion dazu. Alle Wirkungen sind Faktoren (`Mods`). Eine neue Fraktion oder ein neuer Weg braucht deshalb nur einen
Eintrag, keine Änderung an `sim.ts`.

## Befestigungen

- Mauern (1 Kachel) und Tore (2×2) in drei Stufen: Palisade, Steinmauer, Festungsmauer. Die Forschung „Mauerbau“ an einer Mauer baut alle aus
- Türme (Forschung „Turmbau“) und Burgen („Burgbau“) ebenfalls in drei Stufen, bei jeder Fraktion mit eigenem Aussehen. Turm (5) und Burg (20) nehmen Kämpfer als Besatzung auf und schießen dann öfter
- Wegsuche (`path.ts`): Tore tragen im Raster den Wert `GATE + Team`, Mauern `WALL + Team`. Kommt ein Angreifer nicht durch, sucht
  `breach` die Mauer, die im Weg steht, und er schlägt sie ein
- Mauern versperren den Weg erst, wenn sie fertig sind

## Feuer

- „Feuerpfeile“ (Schießplatz oder Turm, ab der Römerzeit): Pfeile von Schützen, Türmen und Burgen setzen Ziele in Brand
- „Pfeilhagel“ in zwei Stufen (ab der Ritterzeit): Schützen treffen mehrere Ziele, Türme und Burgen schießen mehr Pfeile
- „Brandgeschosse“ (Werkstatt, ab der Ritterzeit): Katapulte schleudern Feuer, auch der Boden brennt kurz
- Brennende Gebäude verlieren Leben, bis das Feuer ausgeht oder Bauern sie reparieren. Werte: `BURN` und `BURN_TIME` in `defs.ts`

## Auswahl

- Doppelt tippen wählt zehn Einheiten derselben Art in der Nähe, jeder weitere Tipp zehn mehr. Der Bauern-Knopf ebenso, beim zweiten Tipp alle
- „Merken“ legt die Auswahl als Gruppe ab (bis zu fünf), „Hälfte“ teilt sie
- Hat die Auswahl schon einen Befehl, zählt ein Tipp knapp neben eine eigene Figur als neue Auswahl (`tap` in `main.ts`)
- Eigene Gebäude werden immer ausgewählt, auch am Dach. Ausnahme: Bauern bauen, reparieren, bestellen Felder und liefern ab.
  In Türme und Burgen kommt man über „Besetzen“

## Helden

Im Rathaus, ab der Griechenzeit. Jedes Volk hat drei historische Helden (Griechen-, Römer- und Ritterzeit), dazu kommen acht
aus der Familie, die allen offenstehen. Es gibt immer nur einen je Spieler. Fällt er, dauert es eine Minute bis zum nächsten.

- Die Aura wirkt von selbst auf alle eigenen und verbündeten Truppen im Umkreis (`AURAS`)
- Die Fähigkeit löst man mit dem Knopf aus, danach braucht sie 70 Sekunden (`POWERS`, Wirkung in `usePower` in `sim.ts`)
- Friederike ist ein eigener Weg zum Sieg (`PEACE`, `worldPeace` und `advent` in `sim.ts`): Weltfrieden stoppt 40 Sekunden lang jeden
  Kampf auf der Karte, schickt alle Heere heim und entzündet eine Adventskerze. Die vierte geht ab der Ritterzeit. Danach sieht jeder,
  wo sie steht, und wenn sie eine Minute überlebt, gewinnt ihr Team. Stirbt sie, erlischt eine Kerze
- Namen, Werte und Christophs Wortschatz stehen in `defs.ts` unter `HEROES`, `FAMILY` und `WORDS`
- Modelle: `world/h0` bis `h5` je Volk, `world/hx` für die Familie. Sie laden erst nach dem Start der Partie

## Leistung

- Gezeichnet wird nur, was im Bild ist (`inView`). Ab 30 bis 70 sichtbaren Trupps kommen einfache Figuren (`crowd` in `scene.ts`), danach kleinere
  Trupps ohne Schatten. Die einfachen Fassungen erzeugt `tools/lod.mjs`
- Wegsuche: höchstens 30 Wege und rund 9000 besuchte Felder je Takt, der Rest folgt im nächsten
- Knopfbilder entstehen beim Aufstieg einzeln über mehrere Bilder verteilt
- Schlacht mit 280 Kämpfern bei mittlerer Grafik: vorher 1,68 Millionen Dreiecke, jetzt rund 0,25 Millionen in 30 Zeichenaufrufen

## Zeitalter und Tempo

Frühzeit, Griechen, Römer, Ritter, Kaiser. Rathäuser wachsen in drei Schritten, Kämpfer tragen ab der Römerzeit bessere Rüstung. Jedes Zeitalter macht alles 12 % stärker (`AGE_BONUS`). Kosten stehen in `TECHS.age`, das Tempo mit Friedenszeit in `PACES`
(beides `defs.ts`). Gemessen bei Tempo „Normal“: Griechen nach etwa 6, Römer nach 12, Ritter nach 17, Kaiser nach 25 Minuten.

## Kartengröße

In der Lobby wählbar (`LANDS` in `defs.ts`), Kantenlänge in Kacheln für 2, 3 bis 4 und 5 bis 6 Spieler:

| Größe | 2 | 3 bis 4 | 5 bis 6 |
| --- | --- | --- | --- |
| Mittel | 64 | 80 | 96 |
| Groß (Vorgabe) | 90 | 112 | 132 |
| Riesig | 120 | 144 | 168 |

Größere Karten bekommen zusätzliche Gold- und Beerenfunde im freien Land, für jeden Spieler an entsprechender Stelle (`map.ts`).

