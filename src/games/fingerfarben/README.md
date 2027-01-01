# Fingerfarben

Malen für Kinder, mit allen Fingern gleichzeitig und auf mehreren Tablets. Keine Punkte, kein Ende.

- 12 Farben, Regenbogen und „jeder Finger eine andere Farbe“. 12 Muster (Wachsmalstift, Glitzer, Sterne, Fell, Mauer …), drei Pinsel. Zurück und Vor (höchstens 40 Striche, `undone` in `room.ts`); neu malen verwirft das Zurückgenommene.
- Drinnen malen, über alles malen und Radieren sind eine Gruppe, genau eins davon ist an. Der Radierer bleibt in den Formen, wenn vorher drinnen gemalt wurde.
- 38 Ausmalbilder und zwei leere Blätter, darunter Baumaschinen, Rennwagen, Polizei, Krankenwagen, Bus, Motorrad, Monstertruck, Müllauto, Güterzug und Hubschrauber, dazu Tiere und ein Roboter. Zwei Knöpfe stellen ein, wie gemalt wird: **in den Formen** (jeder Finger bleibt in der Fläche, in der er angefangen hat) oder **frei** über alle Linien.
- Tablets auf demselben Blatt malen zusammen, auf verschiedenen Blättern malt jedes für sich. Rote Punkte im Bilderbuch zeigen, wo andere sind.
- **Allein oder Zusammen**, Auswahl beim Start: Allein malt jedes Kind nur für sich, auch ohne WLAN, und die Bilder bleiben auf dem Tablet gespeichert. Der Fernseher schaut trotzdem zu. Wechseln können Erwachsene im Menü.
- **Zauberstab:** Die ausgemalten Figuren lösen sich in 3D vom Blatt, schwimmen, fliegen, fahren oder hüpfen, der Hintergrund schließt sich hinter ihnen. Auf den leeren Blättern steht jeder selbst gemalte Klecks auf. Kurz nach dem Start wird der Zauberstab zum roten Kreuz, das die Geschichte beendet. Nach acht Sekunden genügt dafür auch ein Tipp aufs Bild. Beim ersten Mal kommt die typische Bewegung, danach würfelt der Server (`next` in `room.ts`), nie zweimal dieselbe hintereinander. Nach dem Antippen ist alles außer dem Schloss gesperrt, bis die Animation geladen ist und 5 Sekunden lief, bei eigenen Nummern 7 (`SHOW_MS`, `STORY_MS` in `client/main.ts`).
- **Geschichten:** Alle 38 Bilder mit Vorlage haben je drei bis fünf kleine Geschichten von etwa 15 Sekunden mit eigenen Figuren, Tieren und Kulissen (`client/tales/`, Baukasten in `kit.ts`, Zusammenstellung in `client/acts.ts`, Anzahl in `SHOWS` in `shared.ts`). Der Raum zieht sie wie aus einem Beutel: Erst wenn alle dran waren, wiederholt sich eine. Nach dem Schlussbild kehrt das Bild von selbst zurück aufs Blatt.
- **Strecken:** Fahrzeuge fahren auf Straße, Rennbahn, Feldweg oder Schienen, immer vorwärts in Fahrtrichtung, und hüpfen nicht. Sechs Strecken: Rundkurs, S-Kurve, Acht mit Brücke, Serpentinen, Hügel, weite Kurve. Die Wiese daneben hat die Farbe, mit der die Kinder den Boden ausgemalt haben. Wer arbeitet (Bagger, Kipper, Feuerwehr …), hält dafür nach jeder Runde an.
- Umblättern löscht nichts. Der Fernseher (`watch=1`) zeigt das Blatt, an dem die meisten malen. Malen alle allein, zeigt er das Tablet, das zuletzt gezaubert hat.

## Kindersicherung

Das Schloss 2,5 Sekunden halten und eine Malaufgabe lösen. Dahinter: speichern, leeren, Tablet entsperren, auf allen Tablets beenden.

Der Browser sperrt Zurück-Taste, Zoom, Kontextmenü und den Reiter zur Spielauswahl, und er kehrt nach jedem Loslassen ins Vollbild zurück (`client/lock.ts`).
**Home-Taste und App-Wechsel kann keine Webseite sperren.** Dafür am Tablet einschalten: iPad „Geführter Zugriff“, Android „App anpinnen“.
Die Anleitung steht auch im Spiel, auf dem Startbild und im Erwachsenen-Menü.

## Technik

- `shared.ts`: Nachrichten und Grenzen. `room.ts`: Blätter als Listen von Strichen, keine Pixel. `client/paper.ts`: malt sie. Nur die eigenen Finger malen sofort. Fremde Striche, Zurückgenommenes und das Einbacken kommen danach in kleinen Stücken mit Zeitgrenze (`work`), damit nichts davon den Finger anhält.
- Alle rechnen auf einem Blatt von 1600 × 1200 mit gleichem Zufall in den Mustern, darum sieht das Bild überall gleich aus.
- Neues Ausmalbild: Kennung in `SHEETS`, Formen von hinten nach vorn in `client/pictures.ts`. Jede geschlossene Form ist eine Fläche.
- Lebendige Figuren: `client/alive.ts` bläst Formen auf und nimmt die Bemalung als Haut. Maschinen (`box`) bekommen stattdessen gerade Seitenwände und einzelne Räder. Wer sich wie bewegt, steht in `client/figures.ts`; Teile können aneinander hängen (`on`), etwa Löffel an Stiel an Ausleger.
- Strecken: `client/tracks.ts` rechnet Weg, Richtung und Neigung (ohne Browser, `tests/fingerfarben-strecken.test.ts`), `client/stage.ts` baut Wiese, Fahrbahn, Brücke und Bäume. Ein neues Fahrzeug braucht in `figures.ts` nur `vehicle(...)` mit Tempo und Achsabstand und muss im Bild nach rechts schauen, Räder auf y = 1005.
- Allein: `room.ts` läuft dann im Browser statt auf dem Server und speichert nach `localStorage` (`ff-solo`), sobald die Seite in den Hintergrund geht. Für den Fernseher bittet der Server das passende Tablet um Übertragung (`direct` in `room.ts`), er selbst merkt sich davon nichts.
- Gemeinsame Bilder liegen im Arbeitsspeicher des Servers: weg bei Server-Neustart oder eine Stunde, nachdem der Letzte gegangen ist. Sehr volle Blätter verlieren für Nachzügler die ältesten Striche (`MAX_SHEET`).
- „Auf allen beenden“ drückt den Knopf aus `public/start/party.js` (`#yes`). Wird der umbenannt, muss `quit()` in `client/main.ts` mit.
