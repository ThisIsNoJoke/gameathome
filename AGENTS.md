# Arbeitsregeln für dieses Repo

Gilt für Menschen und für KI-Agenten. An diesem Repo arbeiten **zwei Agenten gleichzeitig in getrennten Umgebungen**.
Sie sehen einander nicht. Diese Datei sorgt dafür, dass sie sich nicht in die Quere kommen.

## Wem gehört was

| Branch | Spiel | Darf ändern |
|---|---|---|
| `winterreich` | Aufbau-Strategie im Winter | `src/games/winterreich/`, `public/games/winterreich/`, `tests/winterreich*` |
| `turbo-kartel` | Rennspiel | `src/games/turbo-kartel/`, `public/games/turbo-kartel/`, `tests/turbo-kartel*` |
| eigener Branch | Alte Mauern, Asphaltfieber, Breitseite, Glutwacht, Kistenkracher, Nashornalarm, Querschläger, Zappelbude, Malen und Raten, Fingerfarben | `src/games/<id>/`, `public/games/<id>/`, `tests/<id>*` |
| `basis` | nur Gemeinsames | alles Übrige (siehe unten) |

**Erste Handlung in jeder Sitzung:** `git branch --show-current` ausführen, [PLAN.md](PLAN.md) lesen und nur in den Ordnern dieses Branches arbeiten.

## Gemeinsame Dateien

`src/server.ts`, `src/games/{types,registry,host}.ts`, `scripts/`, `public/start/`, `package.json`, `bun.lock`,
`src/kit/` (Räume, Aufstellung und Steuerung für Breitseite, Kistenkracher und Querschläger; `src/kit/burg/` Burgbau für Nashornalarm und Alte Mauern), `tsconfig.json`, `.github/`, `README.md`, `PLAN.md`, `AGENTS.md`, `CLAUDE.md` und das ältere Spiel Orb Rush
(`src/game/`, `src/protocol/`, `public/tv/`, `public/pad/`).

Auf einem Spiel-Branch werden sie **nicht** geändert. Wenn es doch nötig ist (neue Abhängigkeit, neue Server-Funktion):

1. Kleine, für beide Spiele verträgliche Änderung auf `basis` machen und pushen.
2. In den eigenen Branch holen: `git fetch origin && git merge origin/basis`.
3. Dem anderen Bescheid geben, damit er dasselbe tut.

`GameModule` in `src/games/types.ts` nur erweitern, vorhandene Felder nicht umbenennen oder entfernen.

## Aufbau eines Spiels

```
src/games/<id>/server.ts        exportiert ein GameModule (Räume, Tick, Nachrichten)
src/games/<id>/client/main.ts   Einstieg im Browser
public/games/<id>/index.html    Seite, lädt app.js
public/games/<id>/app.js        gebaut, nie von Hand ändern
```

- Seite: `/g/<id>/`, WebSocket: `/ws/<id>?pid=...&name=...&watch=1`
- **Es gibt nur eine Runde am Server.** Den Raum vergibt der Server (`conn.room`), Spiele erzeugen, zeigen und verlinken keine Raumcodes. QR-Codes und Links für Mitspieler zeigen auf `/join`.
- **Verbindungen überwacht der Server für alle** (`src/pulse.ts`, im Browser `public/start/live.js`): Stumme Leitungen bekommen nach rund 5 s ein normales `onclose`, das Spiel muss sich dann nur neu verbinden. Keine eigenen Wächter bauen. Nachrichten mit `\u0001` am Anfang sind dafür reserviert.
- `away(conn, on)` im `GameModule` ist freiwillig: Gerät antwortet nicht oder liegt gesperrt da, hier kann der Computer vertreten. `close()` der alten Verbindung kann **nach** `open()` der neuen kommen und darf den Spieler dann nicht entfernen.
- Fehler im Browser landen von selbst unter `/diag`. Eigenes dazu: `window.live?.note(text)`.
- `send()` und `message()` können Text oder Binärdaten. Das Nachrichtenformat bestimmt jedes Spiel selbst.
- Ein Spiel importiert **nie** aus dem Ordner des anderen Spiels. Lieber etwas doppelt haben.
- `/api/info` liefert die LAN-Adresse des Hosts, `/tv/qrcode.js` erzeugt QR-Codes. Beides darf jeder nutzen.

## Technische Leitplanken

- Alles muss **ohne Internet** laufen: keine CDNs, Schriften und Bibliotheken liegen im Repo oder im Bundle.
- Handys rufen die Seite über `http://192.168.x.x` auf. Funktionen, die HTTPS brauchen, fehlen dort
  (`crypto.randomUUID`, Wake Lock, Bewegungssensoren auf dem iPhone).
- Der Server rechnet, die Handys zeigen an. Eingaben vom Client immer prüfen.
- Eigene Figuren, Namen und Musik verwenden, keine aus bekannten Spielen.

## Befehle

```sh
bun install
bun run dev                        # Server mit Neustart bei Änderungen, http://localhost:3000, Spiele direkt unter /g/<id>/
bun run build:client <id>          # nach jeder Änderung unter client/
bun run check                      # Typen, Tests, Clients: vor jedem Push
```

`app.js` wird mit eingecheckt, damit das Host-Handy nichts bauen muss. Steckt nach einem Merge ein Konflikt darin:
einfach neu bauen.

## Zusammenführen

Fertige Spiele kommen per Pull Request nach `main`, `basis` zuerst. Weil jedes Spiel nur seine Ordner anfasst,
ist die Reihenfolge der Spiele egal.
