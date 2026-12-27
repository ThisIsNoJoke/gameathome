# Orb Rush — Präsentation für Nicht-Techniker:innen

Reveal.js-Folien (19 Folien, deutsch) über das Partyspiel **Orb Rush / gameathome**:
Architektur, Spielregeln, Fairness, Takt, Controller, Protokoll, Code-Auszüge,
Techniküberblick, Status und nächste Schritte – bewusst ohne Programmierkenntnisse
verständlich erklärt.

Alles liegt lokal im Ordner `slides/` und funktioniert **offline** (Reveal.js 6.0.2
und Plugins sind unter `vendor/reveal/` mit dabei, keine CDN-Aufrufe, keine externen
Schriften).

## Starten

```sh
./serve.sh              # http://localhost:8081
./serve.sh 9000         # anderer Port
HOST=0.0.0.0 ./serve.sh # auch aus dem LAN erreichbar
```

Oder ohne Skript:

```sh
python3 -m http.server 8081 --bind 127.0.0.1
```

> Port 8080 ist auf diesem Gerät bereits durch code-server belegt, daher ist der
> Standardport der Slides **8081**.

## Bedienung

| Taste / Geste | Funktion |
| --- | --- |
| `→` / Leertaste / Wischen | nächste Folie bzw. nächstes Fragment |
| `←` | zurück |
| `F` | Vollbild |
| `Esc` / `O` | Folienübersicht |
| `S` | Referent:innenansicht mit Notizen (öffnet ein separates Fenster) |
| `B` / `.` | Bildschirm schwarz |
| `Strg + Shift + F` | in den Folien suchen |
| `Alt` + Klick | in die Folie zoomen |

Jede Folie hat **Notizen** (`<aside class="notes">`), die in der Referent:innenansicht
erscheinen – als Gesprächsleitfaden für Vortragende gedacht.

## PDF / Handout

`http://localhost:8081/?print-pdf` im Browser öffnen und drucken/als PDF speichern.
Fragmente werden im PDF vollständig angezeigt.

## Aufbau

```
slides/
├── index.html          # alle 19 Folien inkl. Notizen und SVG-Diagramm
├── css/deck.css        # eigenes dunkles Theme (passend zu TV & Controller)
├── js/deck.js          # Reveal.js-Konfiguration
├── serve.sh            # lokaler Webserver
└── vendor/reveal/      # Reveal.js 6.0.2 + Plugins (Highlight, Notes, Search, Zoom)
```

## Inhalt der Folien

1. Titel – Euer Handy wird zum Controller
2. Das Spiel in 20 Sekunden
3. Drei Geräte, drei klare Rollen
4. Architektur: Der Server ist der Spielleiter
5. Beitritt: QR-Code & Raumcode
6. Warum eine „offene Leitung“? (WebSocket)
7. Der Herzschlag: 20-mal pro Sekunde
8. Die Regeln von Orb Rush (mit Arena-Diagramm)
9. Warum Schummeln kaum geht (Fairness)
10. Niemand fliegt sofort raus (Reconnect & Aufräumen)
11. Flüssiges Bild trotz 20 Hz (Interpolation)
12. Das Handy als Controller
13. So „sprechen“ die Geräte (JSON-Beispiele)
14. Code ist auch nur Deutsch mit Klammern (Code-Auszüge)
15. Unter der Haube (Bun, TypeScript, WebSocket, …)
16. Alles läuft in eurem Zimmer (lokal, Hotspot, Tunnel-Fallback)
17. Was schon klappt – und was noch kommt
18. Fünf Dinge, die ihr behalten könnt
19. In drei Schritten loslegen + Fragen

## Folien anpassen

* Inhalte stehen direkt in `index.html` (eine `<section>` pro Folie).
* Farben, Abstände und Kartenstile liegen in `css/deck.css`.
* Jede Folie kann über ihren Anker direkt verlinkt werden, z. B.
  `http://localhost:8081/#architektur` oder `#code`.
