# Fingerfarben

Malen für Kinder, mit allen Fingern gleichzeitig und auf mehreren Tablets. Keine Punkte, kein Ende.

- 12 Farben, Regenbogen und „jeder Finger eine andere Farbe“. 12 Muster (Wachsmalstift, Glitzer, Sterne, Fell, Mauer …), drei Pinsel, Radierer, Rückgängig.
- 12 Ausmalbilder und zwei leere Blätter. Beim Ausmalen bleibt jeder Finger in der Fläche, in der er angefangen hat.
- Tablets auf demselben Blatt malen zusammen, auf verschiedenen Blättern malt jedes für sich. Rote Punkte im Bilderbuch zeigen, wo andere sind.
- **Zauberstab** (bisher nur beim Fisch, als Beispiel): Die ausgemalte Figur löst sich in 3D vom Blatt und schwimmt los, ihre Stelle bleibt weiß. Aufs Bild tippen holt sie zurück.
- Umblättern löscht nichts. Der Fernseher (`watch=1`) zeigt das Blatt, an dem die meisten malen.

## Kindersicherung

Das Schloss 2,5 Sekunden halten und eine Malaufgabe lösen. Dahinter: speichern, leeren, Tablet entsperren, auf allen Tablets beenden.

Der Browser sperrt Zurück-Taste, Zoom, Kontextmenü und den Reiter zur Spielauswahl, und er kehrt nach jedem Loslassen ins Vollbild zurück (`client/lock.ts`).
**Home-Taste und App-Wechsel kann keine Webseite sperren.** Dafür am Tablet einschalten: iPad „Geführter Zugriff“, Android „App anpinnen“.
Die Anleitung steht auch im Spiel, auf der Startseite und im Erwachsenen-Menü.

## Technik

- `shared.ts`: Nachrichten und Grenzen. `room.ts`: Blätter als Listen von Strichen, keine Pixel. `client/paper.ts`: malt sie.
- Alle rechnen auf einem Blatt von 1600 × 1200 mit gleichem Zufall in den Mustern, darum sieht das Bild überall gleich aus.
- Neues Ausmalbild: Kennung in `SHEETS`, Formen von hinten nach vorn in `client/pictures.ts`. Jede geschlossene Form ist eine Fläche.
- Lebendige Figuren: `client/alive.ts` bläst Formen auf und nimmt die Bemalung als Haut. Neue Figur: Eintrag in `FIGURES` und das Blatt in `LIVELY` (`shared.ts`).
- Bilder liegen im Arbeitsspeicher: weg bei Server-Neustart oder eine Stunde, nachdem der Letzte gegangen ist. Sehr volle Blätter verlieren für Nachzügler die ältesten Striche (`MAX_SHEET`).
- „Auf allen beenden“ drückt den Knopf aus `public/start/party.js` (`#yes`). Wird der umbenannt, muss `quit()` in `client/main.ts` mit.
