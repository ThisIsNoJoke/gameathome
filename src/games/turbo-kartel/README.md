# Turbo Kartel

3D-Rennen mit Schwebeschlitten, in Herbstwald und Glutschlucht mit offenen Roadstern auf der Landstraße: Der Fernseher zeigt den Splitscreen, die Handys sind die Controller.
Strecken, Figuren, Module und Musik sind Eigenentwicklungen und entstehen im Code (keine Bild- oder Tondateien).

## Spielen

1. `bun run start`, am Fernseher oder Laptop `/g/turbo-kartel/` öffnen.
2. QR-Code mit dem Handy scannen, Pilot und Strecke wählen, START drücken (Handy oder TV).
3. Gas gibt der Schlitten selbst. Links lenken, rechts DRIFT, BREMSE und Modul.

- **Funken:** 5 Stück laden ein Modul auf (Turbo, Magnetfalle, Greifhaken, Schallwelle, Schild).
- **Drift:** in der Kurve halten, beim Loslassen gibt es Schub (drei Stufen, Farbe der Funken).
- **Trick:** in der Luft DRIFT antippen, bei der Landung gibt es Schub.
- Bots füllen auf 6 Fahrer auf, bis zu 10 Menschen. Ihre Stärke wählt man vor dem Rennen: Kinderleicht, Sehr leicht, Leicht (Vorgabe), Mittel, Schwer, Extrem (`BOT_SKILLS` in `engine.ts`).
- Punkte zählen über die Rennen weiter.

TV-Tasten: `M` Ton, `Q` Grafikstufe, `F` Vollbild. Es gibt vier Stufen: sparsam, niedrig, mittel, hoch (nur hier Schatten).
Fernseher-Browser starten auf niedrig, alles andere auf mittel. Bei Rucklern (unter 45 Bildern pro Sekunde) regelt das Spiel
im Rennen selbst herunter. URL: `?q=eco|low|mid|high` legt die Stufe fest. `?watch=1` erzwingt die TV-Ansicht auf kleinen Touch-Geräten.
Controller am Laptop testen: `pad.html?room=ABCD`, Pfeiltasten, Leertaste (Drift), Enter (Modul).

## Aufbau

| Datei | Inhalt |
|---|---|
| `track.ts` | Strecken und ihre Mathematik, von Server und TV gemeinsam genutzt |
| `engine.ts` | Rennlogik und Bots, ohne Netzwerk (30 Ticks/s) |
| `host.ts` | Räume, Wiederverbinden, Nachrichten |
| `client/tv.js` | Netzwerk, Kameras, Splitscreen; dazu `world`, `forest` und `scenery` (Kulissen), `sled` und `roadster` (Fahrzeuge), `fx`, `hud`, `audio` |
| `public/games/turbo-kartel/pad.html` | Controller, ohne Build |

Strecken: Dämmerinseln, Neonhafen, Polarlicht-Pass, Herbstwald, Glutschlucht, Perlengrund, Aschekrater.
Tempo der Grafik: Stufen und Pixel-Obergrenze stehen in `QUALITY` (`tv.js`). `scatter` und `buildLand` zerlegen die Kulisse in
Kacheln, damit nur Sichtbares gezeichnet wird. Fernes nutzt einfachere Formen (`lite`, `setFar`).
Neue Strecke: Eintrag in `TRACKS` in `track.ts`, Farben in `THEMES` in `client/world.js`, Kulisse in `client/scenery.js`. Die Tests prüfen Kurvenradien, Überschneidungen und ob Bots ins Ziel kommen.
