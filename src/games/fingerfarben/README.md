# Fingerfarben

Malen für Kinder, mit allen Fingern gleichzeitig und auf mehreren Tablets. Keine Punkte, kein Ende.

- 12 Farben, Regenbogen und „jeder Finger eine andere Farbe“. 12 Muster (Wachsmalstift, Glitzer, Sterne, Fell, Mauer …), drei Pinsel, Radierer, Rückgängig.
- 24 Ausmalbilder und zwei leere Blätter, darunter Bagger, Radlader, Kipper, Betonmischer, Kran und Walze. Zwei Knöpfe stellen ein, wie gemalt wird: **in den Formen** (jeder Finger bleibt in der Fläche, in der er angefangen hat) oder **frei** über alle Linien.
- Tablets auf demselben Blatt malen zusammen, auf verschiedenen Blättern malt jedes für sich. Rote Punkte im Bilderbuch zeigen, wo andere sind.
- **Allein oder Zusammen**, Auswahl beim Start: Allein malt jedes Kind nur für sich, auch ohne WLAN, und die Bilder bleiben auf dem Tablet gespeichert. Wechseln können Erwachsene im Menü.
- **Zauberstab:** Die ausgemalten Figuren lösen sich in 3D vom Blatt, schwimmen, fliegen, fahren oder hüpfen, ihre Stelle bleibt weiß. Auf den leeren Blättern steht jeder selbst gemalte Klecks auf. Aufs Bild tippen holt alle zurück. Beim ersten Mal kommt die typische Bewegung, danach würfelt der Server (`next` in `room.ts`), nie zweimal dieselbe hintereinander. Nach dem Antippen ist alles außer dem Schloss gesperrt, bis die Animation geladen ist und 5 Sekunden lief (`SHOW_MS` in `client/main.ts`).
- Umblättern löscht nichts. Der Fernseher (`watch=1`) zeigt das Blatt, an dem die meisten malen.

## Kindersicherung

Das Schloss 2,5 Sekunden halten und eine Malaufgabe lösen. Dahinter: speichern, leeren, Tablet entsperren, auf allen Tablets beenden.

Der Browser sperrt Zurück-Taste, Zoom, Kontextmenü und den Reiter zur Spielauswahl, und er kehrt nach jedem Loslassen ins Vollbild zurück (`client/lock.ts`).
**Home-Taste und App-Wechsel kann keine Webseite sperren.** Dafür am Tablet einschalten: iPad „Geführter Zugriff“, Android „App anpinnen“.
Die Anleitung steht auch im Spiel, auf dem Startbild und im Erwachsenen-Menü.

## Technik

- `shared.ts`: Nachrichten und Grenzen. `room.ts`: Blätter als Listen von Strichen, keine Pixel. `client/paper.ts`: malt sie.
- Alle rechnen auf einem Blatt von 1600 × 1200 mit gleichem Zufall in den Mustern, darum sieht das Bild überall gleich aus.
- Neues Ausmalbild: Kennung in `SHEETS`, Formen von hinten nach vorn in `client/pictures.ts`. Jede geschlossene Form ist eine Fläche.
- Lebendige Figuren: `client/alive.ts` bläst Formen auf und nimmt die Bemalung als Haut. Maschinen (`box`) bekommen stattdessen gerade Seitenwände und einzelne Räder. Wer sich wie bewegt, steht in `client/figures.ts`; Teile können aneinander hängen (`on`), etwa Löffel an Stiel an Ausleger.
- Allein: `room.ts` läuft dann im Browser statt auf dem Server und speichert nach `localStorage` (`ff-solo`), sobald die Seite in den Hintergrund geht.
- Gemeinsame Bilder liegen im Arbeitsspeicher des Servers: weg bei Server-Neustart oder eine Stunde, nachdem der Letzte gegangen ist. Sehr volle Blätter verlieren für Nachzügler die ältesten Striche (`MAX_SHEET`).
- „Auf allen beenden“ drückt den Knopf aus `public/start/party.js` (`#yes`). Wird der umbenannt, muss `quit()` in `client/main.ts` mit.
