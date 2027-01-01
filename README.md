# gameathome

Spiele für zu Hause: Ein Handy ist der Server, alle anderen machen im selben WLAN im Browser mit.

```sh
bun run start    # dann http://localhost:3000 öffnen
```

## Ein Spieleabend

1. Startseite `/` auf Fernseher, Laptop oder Host-Handy öffnen. Es gibt genau eine Runde, alle im WLAN spielen zusammen.
2. Alle scannen den QR-Code, geben ihren Namen ein und bekommen einen persönlichen Link (`/join?p=…`). Damit kommt man jederzeit als man selbst zurück.
3. Alle stimmen am Handy ab. Die Mehrheit gewinnt, bei Gleichstand entscheidet das Los. Haben alle gewählt, geht es nach 6 Sekunden los, hat die Hälfte gewählt, nach 30.
4. Alle Geräte springen von selbst ins gewählte Spiel. Zurück zur Auswahl: am Handy links auf den kleinen Reiter tippen, die Mehrheit muss zustimmen.

Am Server gibt es immer nur eine Runde und keine Raumcodes. Spielseiten sind nur offen, solange dieses Spiel läuft. Alte Links führen in die laufende Runde oder zurück zur Auswahl.
Wer länger als 10 Minuten weg war, landet ebenfalls dort. Zum Entwickeln öffnet `bun run dev` jedes Spiel direkt.

Glutwacht, Turbo Kartel, Zappelbude und Orb Rush brauchen einen gemeinsamen Bildschirm mit offener Startseite. Das kann auch das Server-Handy sein. Winterreich, Breitseite, Nashornalarm, Alte Mauern, Asphaltfieber, Kistenkracher,
Querschläger, Malen und Raten und Fingerfarben laufen auch nur mit Handys, ein Fernseher zeigt dann zusätzlich das Spielfeld.

**Handys kommen nicht drauf?** Hängt der Server in mehreren Netzen (z. B. WLAN und Hotspot), auf der Startseite das richtige antippen.
Eine feste Adresse geht mit `ADVERTISE_HOST=192.168.1.5 bun run start`.

## Die Spiele

| Spiel | Worum es geht | Spieler | Fernseher nötig | Adresse (direkt nur mit `bun run dev`) |
|---|---|---|---|---|
| [Winterreich](src/games/winterreich/README.md) | Aufbau-Strategie im Winter | 1 bis 6 | nein | `/g/winterreich/` |
| [Breitseite](src/games/breitseite/README.md) | Seeschlacht in zwei bis vier Teams: Schiff ausrüsten, Truppen begleiten, Nebenaufträge in Buchten, Festung versenken | 1 bis 16 | nein | `/g/breitseite/` |
| [Glutwacht](src/games/glutwacht/README.md) | Gemeinsam überleben: Wildnis erkunden, Feuer hüten, Raubtiere abwehren | 1 bis 8 | ja | `/g/glutwacht/` |
| [Nashornalarm](src/games/nashornalarm/README.md) | Gemeinsam einmauern: Gold und Holz holen, Burg ausbauen, Nashornherden überstehen | 1 bis 8 | nein | `/g/nashornalarm/` |
| [Alte Mauern](src/games/alte-mauern/README.md) | Turmverteidigung in acht Ruinen, vier Landschaften mit eigenen Gegnern | 1 bis 8 | nein | `/g/alte-mauern/` |
| [Turbo Kartel](src/games/turbo-kartel/README.md) | Rennen mit Gleitern und Roadstern, 7 Strecken | 1 bis 10 | ja | `/g/turbo-kartel/` |
| [Asphaltfieber](src/games/asphaltfieber/README.md) | Autorennen mit 3D-Bild auf jedem Handy, der Fernseher zeigt das vordere Feld von oben, 3 Strecken | 1 bis 8 | nein | `/g/asphaltfieber/` |
| [Kistenkracher](src/games/kistenkracher/README.md) | Bomben legen im Labyrinth, Kisten sprengen und schieben | 1 bis 8 | nein | `/g/kistenkracher/` |
| [Querschläger](src/games/querschlaeger/README.md) | Panzer in zwei Teams, Geschosse prallen ab, 5 Karten | 1 bis 8 | nein | `/g/querschlaeger/` |
| [Malen und Raten](src/games/malen-raten/README.md) | Einer malt, die anderen tippen das Wort | 2 bis 12 | nein | `/g/malen-raten/` |
| [Zappelbude](src/games/zappelbude/README.md) | Tanzen mit dem Handy in der Hand, auch zu eigener Musik | 1 bis 8 | ja | `/g/zappelbude/` |
| [Fingerfarben](src/games/fingerfarben/README.md) | Für Kinder: mit allen Fingern malen und ausmalen, auf mehreren Tablets, mit Kindersicherung | ab 1 | nein | `/g/fingerfarben/` |
| Orb Rush | 60 Sekunden Orbs sammeln | ab 1 | ja | `/tv` und `/pad` |

In Breitseite, Nashornalarm, Alte Mauern, Asphaltfieber, Kistenkracher und Querschläger füllen Computer die freien Plätze. Wer zuerst da ist, stellt Karte, Stärke und Regeln ein und startet.

**Wer hier mitentwickelt, liest zuerst [AGENTS.md](AGENTS.md)** (wer welche Ordner und Branches bearbeitet) **und [PLAN.md](PLAN.md)** (Stand und nächste Schritte).

**Präsentation (GitHub Pages):** https://ThisIsNoJoke.github.io/gameathome/ (leitet auf die Offline-Folien unter `slides/` weiter; direkt: https://ThisIsNoJoke.github.io/gameathome/slides/)

+-----------------------------------+
|      Host-Smartphone (Android)    |
|  Bun 1.5 Server (HTTP + WS)       |
|  - Room-Manager & Match-State     |
|  - Authoritative Tick-Loop        |
|  - Statische Auslieferung (/tv,   |
|    /pad)                          |
+-----------------+-----------------+
                  |  LAN / Hotspot (WS + JSON/Binary)
        +---------+---------+
        |                   |
+-------v-------+   +-------v-------+
| Browser-TV /  |   | Smartphone-   |
| Desktop-Screen|   | Controller(s) |
| - Arena/Canvas|   | - D-Pad/Stick |
| - QR / Code   |   | - Buttons/    |
| - Scoreboard  |   |   Haptik      |
+---------------+   +---------------+

gameathome/
├── README.md
├── package.json
├── bunfig.toml
├── src/
│   ├── server.ts            # Bun.serve(), WS-Upgrade, Room-Registry, Tick-Loop, Static
│   ├── game/
│   │   ├── engine.ts        # Authoritative Logik, Kollisionen, Input-Queue
│   │   └── rooms.ts         # Lobby, Reconnect-Grace, Host-Bindung
│   └── protocol/
│       └── messages.ts      # Shared Types / Parsing / Encoding
├── public/
│   ├── tv/                  # Browser-Bildschirm (Canvas, QR, Scoreboard)
│   └── pad/                 # Smartphone-Controller (Joystick, ACTION, Haptik, Ping)
├── slides/                  # Reveal.js-Präsentation für Nicht-Techniker:innen (offline)
├── index.html               # GitHub-Pages-Einstieg -> slides/
└── .nojekyll                # Verhindert Jekyll-Filterung der Slides-Assets

## GitHub Pages

Die Folien werden direkt aus `main` (Wurzelverzeichnis) veröffentlicht:
https://ThisIsNoJoke.github.io/gameathome/slides/

Lokal offline ansehen: `cd slides && ./serve.sh` → http://localhost:8081 (siehe `slides/README.md`).

Features
Kern-Features (MVP)
• Zero-Install-Controller: Spieler öffnen /join im mobilen Browser ohne App-Download.
• QR-Join: Ein Link für alle (http://<phone-ip>:<port>/join), ohne Raumcodes.
• Server-autoritärer Tick-Loop: Feste Update-Frequenz (z. B. 20–30 Hz) mit Input-Queue, damit Cheating/Desync minimiert wird.
• Rollen-Trennung: Eindeutige Zuordnung von screen-Sockets (Anzeige) und controller-Sockets (Eingabe) pro Room.
• Reconnect & Session-Resume: Kurzzeitiges Halten des Spieler-Slots bei WLAN-Wechsel oder Display-Lock.
• Kompaktes Binärprotokoll: Uint8Array/DataView für Bewegungsvektoren und Button-Masks statt JSON bei vielen Spielern.
• Latenz- & Jitter-Anzeige: Ping-Messung im Controller und Frame-Time-Warnung auf dem Host.
• Lokale Persistenz: Highscores/Stats optional in SQLite (bun:sqlite) oder im Speicher für schnelle Sessions.
• Hotspot-Fallback: Betrieb komplett offline im mobilen Hotspot ohne Router.

## Spiel: Orb Rush (fertig spielbar)

- **Ziel:** In 60 Sekunden möglichst viele goldene Orbs sammeln (Berührung = +1 Punkt).
- **ACTION / STOSS** (2,5 s Abklingzeit): sammelt alle Orbs im Umkreis von 100 px ein, stößt andere Spieler zurück und klaut bei einem Treffer 1 Punkt vom Gegner.
- **Ablauf:** Erster Controller startet automatisch den 3-Sekunden-Countdown der Runde 1. Nach Ablauf der Zeit zeigt der TV den Sieger; mit **„Neue Runde starten"** geht's direkt weiter (Punkte zurückgesetzt, Spieler bleiben im Raum).
- **TV-Fokus:** Während Countdown/Runde blendet der TV QR, Regeln und Seitenleiste aus und stellt die Arena großflächig in den Vordergrund (nur kompakter Timer + Scoreboard als Overlay). In Lobby und nach Rundenende erscheint die Übersicht automatisch wieder; manuell per **„Fokus (F)"** oder Taste `F` umschaltbar.
- **Bedienung:** TV-Browser = Bildschirm (`/tv`), Handy = Controller (`/pad`), Joystick zum Bewegen, STOSS-Button für die Welle.

## Starten (Termux / Android)

Voraussetzung: Bun 1.5 (`bun --version`).

```sh
bun install
bun run start          # http://<handy-ip>:3000/
```

- Direkt, nur mit `bun run dev`: TV `/tv`
- Controller: `/pad`
- API: `/api/games`, `/health`
- Build + Typecheck: `bun x tsc --noEmit && bun build ./src/server.ts --compile --outfile ./dist/party-server`

Hinweis fürs eigene Handy: `127.0.0.1` funktioniert nur lokal auf dem Host-Gerät. Die LAN-IP wird über `/api/info` automatisch in den QR-Code eingetragen; mit `/diag` lässt sich die Erreichbarkeit vom zweiten Gerät prüfen.

**Beste Low-Latency-Option für mehrere Handys: Mobile Hotspot vom Host-Handy**
- Auf dem Host-Handy „Mobiler Hotspot" aktivieren (nicht ein fremdes/gäste-WLAN nutzen).
- Alle anderen Handys mit diesem Hotspot verbinden.
- Da der Server auf dem Hotspot-Gerät selbst läuft (~5–15 ms Latenz), greift die Geräteisolation des Hotspots nicht für den Host.
- Neue Hotspot-IP wird von `/api/info` automatisch erkannt; bei laufender TV-Seite **„IP aktualisieren"** klicken, damit der QR die neue Adresse enthält.
- Bis zu 10 Spieler-Farben sind vorbereitet; beliebig viele Pads können dem Raum beitreten.

**Es ruckelt bei den Mitspielern?** Der Server braucht kaum Rechenleistung, fast immer ist es das Funknetz.
- In Termux vor dem Start `termux-wake-lock` ausführen und Termux in den Android-Einstellungen unter Akku auf „Nicht eingeschränkt“ stellen. Sonst bremst Android den Server und das WLAN, sobald eine andere App vorn ist.
- 5-GHz-WLAN oder Hotspot mit 5 GHz benutzen, nah beieinander sitzen.
- In Breitseite, Kistenkracher und Querschläger zeigt Menü → „Netz-Anzeige einblenden“ auf jedem Handy Ping, längste Lücke, Puffer, Datenmenge und Bilder je Sekunde. Lange Lücken heißen: Funk oder gebremster Server. Wenige Bilder je Sekunde heißen: Dieses Gerät kommt mit dem Zeichnen nicht nach.
- `bun run perf` misst Server, Datenmenge und Ruckler in fünf nachgestellten Netzen, auch direkt in Termux. Mehr dazu oben in `scripts/perf.ts`.

**Wi-Fi Direct** ist aus Termux ohne Root bzw. separate Android-App nicht steuerbar — Mobile Hotspot ist die praktische Alternative mit denselben P2P-Eigenschaften (kein Router/Internet nötig).

**Falls ein fremdes WLAN Geräte isoliert** (zweites Handy lädt die Seite nicht): HTTPS-Tunnel starten, z. B.
```sh
ssh -o StrictHostKeyChecking=accept-new -p 443 -R0:127.0.0.1:3000 a.pinggy.io
```
Die ausgegebene `https://...`-URL auf beiden Handys öffnen; der QR übernimmt den Tunnel-Host automatisch (kostenlos, 60 min pro Tunnel).

## Aktuell implementiert

- **Orb Rush** als vollständiges Spiel: Orbs, Stoßwelle mit Cooldown & Punktediebstahl, 60-Sekunden-Runden, Countdown, Siegerermittlung, Neue-Runde-Button
- Authoritativer 20-Hz-Tick, Input-Queue (neuestes Input pro Tick), Spieler- und Orb-Kollisionen
- Räume, Reconnect-Grace (15 s) inkl. Session-Resume über `?id=`, leere Räume verfallen nach 60 s
- TV-Canvas mit Interpolation, Timer, Scoreboard, offline QR-Code (LAN-IP automatisch über `/api/info`)
- Touch-Controller mit Joystick, STOSS-Button + Cooldown-Anzeige, Haptik, Ping-Anzeige und Wake-Lock
- Ping/Pong und `start_round` über WS

Noch offen (aus der Feature-Liste): binäres Protokoll, SQLite-Persistenz, weitere Spielmodi.

    
