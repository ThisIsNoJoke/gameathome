# Malen und Raten

2 bis 12 Spieler, ab 3 macht es richtig Spaß. Keine Computergegner. Ein Fernseher ist schön, aber nicht nötig: Das Bild erscheint live auf allen Geräten.

- Reihum malt jeder. Das Handy des Malers zählt mit Ton 3, 2, 1, zeigt 5 Sekunden lang den Begriff (einmal tauschbar), dann läuft die Malzeit. Alle anderen sehen die Kategorie und tippen, was es ist.
- **Punkte:** 50 bis 100 fürs Erraten, je schneller, desto mehr. Der Maler bekommt den Durchschnitt aller anderen.
- Groß- und Kleinschreibung, Umlaute, Bindestriche und Artikel sind egal. Knapp daneben sieht nur, wer geraten hat.
- Nach der halben Zeit erscheint ein Buchstabe, bei längeren Wörtern später noch einer.
- Am Ende hängen alle Bilder in einer Galerie.
- **Einstellbar:** Runden, Malzeit (30, 45, 60 s), leichte oder schwere Begriffe, Kategorien.
- Wer beim Malen länger als 10 Sekunden weg ist, wird übersprungen. Wer später dazukommt, darf noch in derselben Runde malen.

| Datei | Inhalt |
|---|---|
| `words.ts` | Begriffe in 20 Kategorien, einfach ergänzen. Nur für den Server |
| `shared.ts` | Einstellungen und Nachrichten, die auch der Browser kennt |
| `room.ts` | Regeln, Ablauf und wer was sehen darf |
| `client/paper.ts` | Striche, Füllen, Zurück |
| `client/main.ts` | Oberfläche |

Das Wort schickt der Server nur an Geräte, die es kennen dürfen. Darum nutzt das Spiel nicht die Räume aus `src/kit/`.
Aussehen: Grün der Startseite, Glasflächen, Systemschrift.
