# Plan: zwei Spiele parallel

Stand: 27. Dezember 2026. Regeln zu Ordnern und Branches stehen in [AGENTS.md](AGENTS.md).

## Branches

- `basis`: gemeinsamer Server, Startseite, Regeln. Beide Spiele bauen darauf auf.
- `winterreich`: Aufbau-Strategie, wird von Markus und seinem Agenten gebaut.
- `turbo-kartel`: Rennspiel, wird vom zweiten Team mit eigenem Agenten gebaut.

## Einstieg für Turbo Kartel

```sh
git fetch origin
git checkout turbo-kartel
git merge origin/basis        # einmalig, bringt Struktur und Platzhalter
bun install
bun run dev                   # http://localhost:3000/g/turbo-kartel/
```

Hat `turbo-kartel` schon eigenen Code, wandert er beim Merge in diese Ordner:

- Server und Rennlogik nach `src/games/turbo-kartel/`
- Browser-Code nach `src/games/turbo-kartel/client/`
- Seite, Bilder und Töne nach `public/games/turbo-kartel/`

Die Platzhalter dort dürfen komplett ersetzt werden. Das Spiel ist bereits in der Startseite und im Server eingetragen.
Sobald es spielbar ist, `ready: true` in `src/games/turbo-kartel/server.ts` setzen.

### Vorschlag für die ersten Schritte (nicht bindend)

1. Rennlogik als reines TypeScript ohne Browser und ohne Server, damit sie testbar bleibt.
2. Ein Handy, eine Strecke, Lenken per Daumen. Erst wenn das Fahren Spaß macht, kommt der Rest.
3. Mehrere Spieler: Server rechnet mit festem Takt, Handys sagen die eigene Bewegung voraus (sonst fühlt sich Lenken träge an).
   `tickMs` steht im Platzhalter auf 50 ms, für ein Rennspiel sind 33 ms einen Versuch wert.
4. Gegenstände, Computergegner, Rundenzählung, Siegerehrung.
5. `three` ist als 3D-Bibliothek schon installiert und darf genutzt werden.

## Stand Winterreich

- [x] Spielregeln: Rohstoffe, Gebäude, Einheiten, drei Zeitalter, Geschenke, Weihnachtsbaum-Sieg
- [x] Computergegner in drei Stärken, Partien dauern 10 bis 17 Minuten
- [x] Räume, Lobby, Wiederverbinden, Nebel des Krieges auf dem Server
- [x] 3D-Grafik und Animationen
- [x] Touch-Steuerung und Oberfläche
- [x] Ton
- [x] Automatische Tests, simulierte Partie mit zwei Handys und Fernseher
- [ ] Probespiel auf echten Handys, danach Balancing in `defs.ts`

## Glutwacht

- [x] Koop-Survival auf Karten nach Art von Winterreich: Nebel, Tag und Nacht, Kälte, Hunger, Tiere, Bauen, Endgegner
- [x] 3D-Bild am Fernseher, Handys als Controller, Wiederverbinden, Tests mit simulierten Partien
- [ ] Probespiel mit echten Handys und Fernseher, danach Balancing in `src/games/glutwacht/defs.ts`

## Nashornalarm und Alte Mauern

- [x] Gemeinsamer Baukasten für Burgbau-Spiele: Karte, Wegsuche, Bauen, Türme, Computerspieler, 3D-Bild, Oberfläche (`src/kit/burg/`)
- [x] Beide Spiele gemeinsam gegen den Computer, je drei Karten, drei Stärken, drei Längen, Regie am Fernseher, Tests mit ganzen Partien
- [ ] Probespiel auf echten Handys: Bildrate und Bedienung prüfen, danach Balancing in den beiden `defs.ts` (bisher nur mit Computerspielern abgestimmt)

## Kistenkracher und Querschläger

- [x] Spielregeln, Computergegner in drei Stärken, Touch-Steuerung, Ton, Tests
- [x] Gemeinsamer Baukasten für kleine Echtzeitspiele: Räume, Aufstellung, Steuerung (`src/kit/`)
- [ ] Probespiel auf echten Handys

## Breitseite

- [x] Karten für drei und vier Teams, Zoom am Handy, Flottenübersicht am Fernseher
- [x] Sieben Seekarten für zwei Teams (Inseln, lange Küste, Moor, Fjord), bis 8 gegen 8, Truppen auf die Straßen verteilt, fünf Nebenaufträge in den Buchten
- [x] Truppen in jeder Straße, Türme, Festungen, Schiffsbaum mit 13 Schiffen, elf Teile mit je zwei Meisterstufen, Computerkapitäne, Tests
- [x] Bildschirm zeigt das ganze Meer, Handys das eigene Schiff von oben
- [x] Ruckler bei Mitspielern: Puffer nach Netzlage, eigenes Schiff vorausberechnet, nur Änderungen übertragen (`src/kit/playback.ts`, `src/kit/delta.ts`), Messung mit `bun run perf`
- [x] Rückstand spät in der Partie: Stände binär (`pack.ts`), im Dauerstau lässt der Server Stände aus (`src/kit/rooms.ts`)
- [ ] Zweites Probespiel auf echten Handys mit Netz-Anzeige, danach Balancing in `src/games/breitseite/defs.ts`

## Asphaltfieber

- [x] Zweites Rennspiel: 3D-Bild auf den Handys, Fernseher nur Vogelperspektive des vorderen Felds und Streckenplan
- [x] Drei Strecken, Computerfahrer, Fahrhilfen, Vorausrechnen am Handy, vier Grafikstufen bis „ultra“ mit gescannten Bäumen und Böden, selbsttätige Auflösung, Tests
- [ ] Probespiel auf echten Handys: Bildrate, Wärme und Akku messen, danach Stufen in `client/stage.ts` und `client/main.ts` nachstellen
- [ ] Zweites Automodell

## Malen und Raten

- [x] Regeln, Begriffe in 20 Kategorien, Malen am Handy, Galerie, Tests
- [ ] Probespiel auf echten Handys

## Fingerfarben

- [x] Malen mit allen Fingern, Muster, Ausmalbilder, mehrere Tablets, Kindersicherung, Tests
- [ ] Probemalen auf echten Tablets, vor allem Vollbild und Gesten auf dem iPad

## Zappelbude

- [x] Tanzschritte, Wertung, vier eigene Lieder, eigene Musikdateien mit Takterkennung, Takt klopfen für Musik von woanders
- [x] Bewegungssensoren über einen eigenen HTTPS-Port, Wischen als Ersatz, Tests
- [ ] Probetanz auf echten Handys, vor allem iPhone über HTTPS; danach Schwellen in `client/motion.ts` nachstellen

## Startseite

- [x] Glas-Oberfläche: Regeln in `start.css` (`.glass`), Lichtbrechung in `glass.js`, Hintergrund `table.svg`
- [x] Eine Runde für alle. Alte Spiel-Links führen zur Auswahl (`backHome` in `src/party/server.ts`), `OPEN_GAMES=1` schaltet das zum Entwickeln ab
- [x] Genau ein Raum am Server: Er vergibt ihn selbst (`roundOf` in `src/party/server.ts`), Spiele kennen keine Raumcodes und keine eigenen Links. QR-Codes zeigen immer auf `/join`. Test: `tests/eine-runde.test.ts`
- [x] QR-Beitritt, persönliche Links, Abstimmung, Rückkehr zur Auswahl (`src/party/`, `public/start/`)
- [x] Tote Verbindungen erkennen und heilen, fehlende Spieler anzeigen, Diagnose unter `/diag` (`src/pulse.ts`, `public/start/live.js`). Test: `tests/lebenszeichen.test.ts`
- [ ] Auf echten iPhones prüfen, auch vom Home-Bildschirm: sperren, App wechseln, WLAN aus und an, danach `/diag` ansehen
- [x] Adressen für QR-Codes an einer Stelle (`src/net.ts`)
- Für Spiele: `ready: true` reicht, dann steht das Spiel zur Wahl. Vorschaubild nach `public/start/img/<id>.webp`.
  Geöffnet wird `/g/<id>/?name=…`, auf dem Bildschirm zusätzlich mit `watch=1`.
  Braucht das Spiel einen gemeinsamen Bildschirm, gehört es in `NEEDS_SCREEN` in `src/party/catalog.ts`.

## Gemeinsam noch offen

- [ ] `basis` nach `main` übernehmen (Pull Request), danach die Spiele
- [ ] Orb Rush auf der gemeinsamen Schnittstelle, falls sich das lohnt
