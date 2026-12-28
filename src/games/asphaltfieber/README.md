# Asphaltfieber

Autorennen für 1 bis 8 Leute. **Jedes Handy zeichnet sein eigenes 3D-Bild**, der Fernseher zeigt nur das vordere Feld aus der
Vogelperspektive, den Streckenplan und die Rangliste. So trägt nicht ein schwacher Fernseher-Browser die Last, sondern jedes Handy
nur seine eigene. Ohne Fernseher geht es auch.

```sh
bun run dev
# Handy:      http://<Adresse>:3000/g/asphaltfieber/
# Fernseher:  http://<Adresse>:3000/g/asphaltfieber/?room=ABCD&watch=1
```

## Fahren

- Handy quer. Linker Daumen: irgendwo aufsetzen und zur Seite ziehen. Rechter Daumen: Bremse. Gas kommt von selbst, umstellbar.
- Fahrhilfe je Handy: **viel** (folgt der Ideallinie, bremst), **etwas** (hält die Spur, bremst bei zu viel Tempo), **keine**.
- Windschatten zieht auf Geraden. Neben der Strecke bremsen Gras und Kies. Wer feststeckt, wird zurückgesetzt oder tippt „Zurück“.
- Kommt vom Handy nichts mehr (lädt, gesperrt, Funkloch), fährt so lange ein Computer.
- Am Rechner: Pfeile oder WASD, C Kamera, R zurücksetzen.
- Wer zuerst im Raum ist, wählt Strecke, Runden, Aufholhilfe und Computerfahrer.

## Aufbau

| Datei | Aufgabe |
|---|---|
| `track.ts` | Strecken aus Stützpunkten: Höhe, Krümmung, Ideallinie, erlaubtes Tempo, Leitplanken |
| `physics.ts` | Fahrphysik mit festem Schritt von 1/60 s, läuft gleich auf Server und Handy |
| `bots.ts` | Computerfahrer und Fahrhilfe |
| `race.ts` | Start, Runden, Platzierung, Nachrichten |
| `server.ts` | Raum und Optionen über `src/kit/rooms.ts` |
| `client/drive.ts` | Vorausrechnen: spielt offene Eingaben nach jeder Servermeldung neu ab und glättet Abweichungen |
| `client/stage.ts` | Bild am Handy: Kamera, Schatten, Nachbearbeitung, Grafikstufen, selbsttätige Auflösung |
| `client/world.ts`, `car.ts`, `look.ts`, `fx.ts` | Landschaft, Autos, Licht, Rauch und Spuren |
| `client/tv.ts` | Fernseher, reines 2D |
| `client/audio.ts` | Motor, Reifen, Wind, alles berechnet |

Der Server entscheidet. Das Handy schickt nur Lenkung, Gas und Bremse. Meldungen kommen 30-mal je Sekunde.

Grafikstufen: **sparsam**, **mittel** und **hoch** (Überstrahlen und Bewegungsunschärfe). Wird es zu langsam, sinkt zuerst die Auflösung,
dann die Stufe. Das Menü im Rennen zeigt Bilder pro Sekunde und Bildpunkte.

## Herkunft der Bilder und Modelle

| Datei in `public/games/asphaltfieber/` | Herkunft | Lizenz |
|---|---|---|
| `assets/car.bin`, `cars-top.webp` | [Car Concept](https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/CarConcept) von Eric Chadwick und Unity Fan. **Verändert:** Logos entfernt, vereinfacht, eigene Lackierung | CC BY 4.0, Nennung steht auch in der Aufstellung im Spiel |
| `assets/sky-*.webp` | [Poly Haven](https://polyhaven.com): `spruit_sunrise`, `quarry_01`, `blouberg_sunrise_2` | CC0 |
| `assets/trees*.webp`, `grass.webp` | erzeugt mit [ez-tree](https://github.com/dgreenheck/ez-tree) von Daniel Greenheck, Gras aus demselben Paket | MIT |
| `assets/asphalt.webp`, `noise.webp`, `tufts.webp` | selbst berechnet | |
| `title.woff2`, `text.woff2` | Barlow Condensed | OFL, siehe `title-LICENSE.txt` |

Werbetafeln, Namen und Strecken sind erfunden.

## Bilder neu bauen

Nur nötig, wenn sich das Aussehen ändern soll. Die Werkzeuge in `tools/` brauchen Pakete, die nicht zum Spiel gehören
(`@gltf-transform/core`, `@gltf-transform/extensions`, `meshoptimizer`, `sharp`, `@dgreenheck/ez-tree`, `playwright`; Python mit `numpy` und `Pillow`).
Am besten in einem eigenen Ordner installieren. Aufrufe stehen jeweils in der ersten Zeile.
`trees.js` und `cars-top.ts` vorher mit `bun build` bündeln. Ändert sich `car.bin`, danach auch `cars-top.webp` neu erzeugen.
