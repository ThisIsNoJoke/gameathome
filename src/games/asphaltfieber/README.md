# Asphaltfieber

Autorennen für 1 bis 8 Leute. **Jedes Handy zeichnet sein eigenes 3D-Bild**, der Fernseher zeigt nur das vordere Feld aus der
Vogelperspektive, den Streckenplan und die Rangliste. So trägt nicht ein schwacher Fernseher-Browser die Last, sondern jedes Handy
nur seine eigene. Ohne Fernseher geht es auch.

```sh
bun run dev
# Handy:      http://<Adresse>:3000/g/asphaltfieber/
# Fernseher:  http://<Adresse>:3000/g/asphaltfieber/?watch=1
```

## Fahren

- Handy quer. Linker Daumen: irgendwo aufsetzen und zur Seite ziehen. Rechter Daumen: Bremse. Gas kommt von selbst, umstellbar.
- Fahrhilfe je Handy: **viel** (folgt der Ideallinie, bremst), **etwas** (hält die Spur, bremst bei zu viel Tempo), **keine**.
- Windschatten zieht auf Geraden. Neben der Strecke bremsen Gras und Kies. Wer feststeckt, wird zurückgesetzt oder tippt „Zurück“.
- Kommt vom Handy nichts mehr (lädt, gesperrt, Funkloch), fährt so lange ein Computer.
- Am Rechner: Pfeile oder WASD, C Kamera, R zurücksetzen.
- Jeder wählt in der Aufstellung sein Auto: vier Stock Cars und der flache Sportwagen. Alle fahren gleich, Computer nehmen nur Stock Cars.
- Wer zuerst im Raum ist, wählt Strecke, Runden, Aufholhilfe und Computerfahrer.

## Aufbau

| Datei | Aufgabe |
|---|---|
| `track.ts` | Strecken aus Stützpunkten: Höhe, Krümmung, Ideallinie, erlaubtes Tempo, Leitplanken |
| `cars.ts` | Liste der Autos |
| `physics.ts` | Fahrphysik mit festem Schritt von 1/60 s, läuft gleich auf Server und Handy |
| `bots.ts` | Computerfahrer und Fahrhilfe |
| `race.ts` | Start, Runden, Platzierung, Nachrichten |
| `server.ts` | Raum und Optionen über `src/kit/rooms.ts` |
| `client/drive.ts` | Vorausrechnen: spielt offene Eingaben nach jeder Servermeldung neu ab und glättet Abweichungen |
| `client/stage.ts` | Bild am Handy: Kamera, Spiegelwürfel, Grafikstufen, selbsttätige Auflösung |
| `client/post.ts` | Nachbearbeitung: Leuchten, Verschattung, Bewegungsunschärfe, Farbkurve, Filmkorn |
| `client/world.ts`, `car.ts`, `look.ts`, `fx.ts` | Landschaft, Autos, Licht, Rauch und Spuren |
| `client/stock.ts` | Stock Cars: Karosserie aus Längsprofilen (`SHAPES`), Räder, gemalte Folierung mit Nummer und Werbung |
| `client/tv.ts` | Fernseher, reines 2D |
| `client/audio.ts` | Motor, Reifen, Wind, alles berechnet |

Der Server entscheidet. Das Handy schickt nur Lenkung, Gas und Bremse. Meldungen kommen 30-mal je Sekunde.

Grafikstufen, jede baut auf der vorigen auf:

- **sparsam**, **mittel**: ohne Nachbearbeitung, weniger Gras, gröbere Autos
- **hoch**: Überstrahlen, einfache Bewegungsunschärfe, Bäume in doppelter Auflösung
- **ultra**: die echte Umgebung spiegelt sich im Lack (Würfel, je Bild eine Seite), Verschattung in Ecken, Bewegungsunschärfe je Bildpunkt,
  dichte Wiese, bis 2,5 Mio. Bildpunkte. Starke Handys beginnen hier, alle anderen bei „hoch“

Wird es zu langsam, sinkt zuerst die Auflösung, dann die Stufe. Eine selbst gewählte Stufe bleibt, dort ändert sich nur die Auflösung.
Geht der Grafikspeicher aus oder bleibt das Bild in einer Stufe schwarz, geht es eine Stufe tiefer weiter. Das Menü im Rennen zeigt
Bilder pro Sekunde, Bildpunkte, Stufe und Grafikchip.

Stände kommen über `src/kit/rooms.ts` erst vollständig, dann nur als Änderung. `Feed` in `client/drive.ts` setzt sie zusammen.

## Neues Auto

Eintrag in `cars.ts` und an derselben Stelle ein Eintrag in `SHAPES` (`client/stock.ts`): Oberkante, Breite und Dachlinie als Punkte
über die Länge, dazu Fenster und Leuchten. Die Folierung richtet sich danach. Zum Schluss `cars-top.webp` neu erzeugen (eine Zeile je Auto).

## Herkunft der Bilder und Modelle

| Datei in `public/games/asphaltfieber/` | Herkunft | Lizenz |
|---|---|---|
| `assets/car.bin`, `cars-top.webp` | [Car Concept](https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/CarConcept) von Eric Chadwick und Unity Fan. **Verändert:** Logos entfernt, vereinfacht, eigene Lackierung | CC BY 4.0, Nennung steht auch in der Aufstellung im Spiel |
| `assets/sky-*.webp` | [Poly Haven](https://polyhaven.com): `spruit_sunrise`, `quarry_01`, `blouberg_sunrise_2` | CC0 |
| `assets/trees*.webp`, `tufts.webp` | Poly Haven, gescannte Pflanzen: `fir_tree_01`, `pine_tree_01`, `tree_small_02`, `jacaranda_tree`, `island_tree_01`, `searsia_lucida`, `grass_medium_01`, `grass_medium_02` | CC0 |
| `assets/asphalt.webp`, `gravel.webp`, `forest.webp` | Poly Haven: `asphalt_04`, `gravel_floor_02`, `forrest_ground_01` | CC0 |
| `assets/grass.webp` | Bodenfoto aus [ez-tree](https://github.com/dgreenheck/ez-tree) von Daniel Greenheck | MIT |
| `assets/noise.webp` | selbst berechnet | |
| `title.woff2`, `text.woff2` | Barlow Condensed | OFL, siehe `title-LICENSE.txt` |

Stock Cars, Teams, Werbetafeln, Namen und Strecken sind erfunden, die Stock Cars sind vollständig berechnet.

## Bilder neu bauen

Nur nötig, wenn sich das Aussehen ändern soll. Die Werkzeuge in `tools/` brauchen Pakete, die nicht zum Spiel gehören
(`@gltf-transform/core`, `@gltf-transform/extensions`, `meshoptimizer`, `sharp`, `playwright`; Python mit `numpy` und `Pillow`).
Am besten in einem eigenen Ordner installieren. Aufrufe stehen jeweils in der ersten Zeile.
Pflanzen: Modelle von `dl.polyhaven.org` laden, `plants.mjs` rechnet sie in Einzelbilder, `atlas.py` setzt die Bögen zusammen.
`plants.js` und `cars-top.ts` vorher mit `bun build` bündeln. Ändert sich `car.bin`, danach auch `cars-top.webp` neu erzeugen.
