# Turbo Kartel

3D-Rennen mit Schwebeschlitten, in Herbstwald und Glutschlucht mit offenen Roadstern auf der Landstraße: Der Fernseher zeigt den Splitscreen, die Handys sind die Controller.
Strecken, Figuren, Module und Musik sind Eigenentwicklungen und entstehen im Code (keine Bild- oder Tondateien).

## Spielen

1. `bun run start`, am Fernseher oder Laptop `/g/turbo-kartel/` öffnen.
2. QR-Code mit dem Handy scannen, Pilot und Strecke wählen, START drücken (Handy oder TV).
3. Gas gibt der Schlitten selbst. Links lenken, rechts DRIFT, BREMSE und Modul.

- **Funken:** 5 Stück laden ein Modul auf (Turbo, Funkenbolzen, Dreierbolzen, Ölfleck, Magnetfalle, Greifhaken, Schallwelle, Schild).
  Bolzen fliegen geradeaus, prallen bis zu dreimal von Leitplanken ab und räumen Magnetfallen weg. Ölflecken bleiben 25 Sekunden liegen.
- **Drift:** in der Kurve halten, beim Loslassen gibt es Schub (drei Stufen, Farbe der Funken).
- **Trick:** in der Luft DRIFT antippen, bei der Landung gibt es Schub.
- Bots füllen auf 6 Fahrer auf, bis zu 10 Menschen. Ihre Stärke wählt man vor dem Rennen: Kinderleicht, Sehr leicht, Leicht (Vorgabe), Mittel, Schwer, Extrem (`BOT_SKILLS` in `engine.ts`).
- Punkte zählen über die Rennen weiter.

TV-Tasten: `M` Ton, `Q` Grafikstufe, `F` Vollbild. Es gibt vier Stufen: sparsam, niedrig, mittel, hoch (nur hier Schatten).
Fernseher-Browser (Tizen, webOS, Android TV …) starten auf niedrig, alles andere auf mittel. Die beiden unteren Stufen nutzen
einen eigenen Weg (`client/lite.js`): einfache Beleuchtung, Muster aus einer Textur, dafür 720p statt 540p.
Unter 45 Bildern pro Sekunde zeichnet das Spiel weniger Bildpunkte und wird später wieder schärfer. Das geht ohne Aussetzer,
weil die Bildfläche gleich groß bleibt (`applyShare` in `tv.js`). Bremst der Prozessor, gelten für dieses Rennen ruhige 30 Bilder.
`preload` lädt vor dem Start alles auf den Grafikchip, damit im Rennen nichts nachgeladen wird.
Der Grafik-Knopf zeigt Stufe, Auflösung, Bilder pro Sekunde und die Rechenzeit des Skripts (nach dem Rennen ablesen).
Hohe Skriptzeit (über 15 ms) heißt: Prozessor zu langsam. Niedrige Skriptzeit bei wenig Bildern: Grafikchip zu langsam.
Das Fahrgeräusch ist weiches, tiefes Rollen wie im Auto (`MOTORS` in `client/audio.js`, `rumble` in `pad-sound.js`).
URL: `?q=eco|low|mid|high` legt die Stufe fest. `?watch=1` erzwingt die TV-Ansicht auf kleinen Touch-Geräten.
Am Handy lassen sich Lenkung (Ruhig, Normal, Direkt) und Ton (Aus, Effekte, Mit Motor) einstellen. Das Handy spielt nur, was einen selbst betrifft:
Treffer kassiert, Gegner erwischt, Haken im Anflug, Schild, Funken, Schub.
Controller am Laptop testen: `pad.html?room=ABCD`, Pfeiltasten, Leertaste (Drift), Enter (Modul).

## Aufbau

| Datei | Inhalt |
|---|---|
| `track.ts` | Strecken und ihre Mathematik, von Server und TV gemeinsam genutzt |
| `engine.ts` | Rennlogik und Bots, ohne Netzwerk (30 Ticks/s) |
| `host.ts` | Räume, Wiederverbinden, Nachrichten |
| `client/tv.js` | Netzwerk, Kameras, Splitscreen; dazu `world`, `forest` und `scenery` (Kulissen), `sled` und `roadster` (Fahrzeuge), `fx`, `hud`, `audio`, `lite` (Rendering für Fernseher) |
| `public/games/turbo-kartel/pad.html` | Controller, ohne Build; Klänge in `pad-sound.js` |

Strecken: Dämmerinseln, Neonhafen, Polarlicht-Pass, Herbstwald, Glutschlucht, Perlengrund, Aschekrater, Muhwiesen (alle fahren Traktor, Kulisse in `client/farm.js`, Fahrzeug in `client/tractor.js`).
Tempo der Grafik: Stufen und Pixel-Obergrenze stehen in `QUALITY` (`tv.js`). `scatter` und `buildLand` zerlegen die Kulisse in
Kacheln, damit nur Sichtbares gezeichnet wird. Fernes nutzt einfachere Formen (`lite`, `setFar`).
Splitscreen: `thinness` (`tv.js`) rückt den Nebel näher und zeichnet dahinter nichts, Fahrzeuge bestehen aus wenigen Teilen
(`setDetail` in `sled.js`), Positionen werden einmal je Bild berechnet. Freie Felder zeigen Karte und Rangliste.
Neue Strecke: Eintrag in `TRACKS` in `track.ts`, Farben in `THEMES` in `client/world.js`, Kulisse in `client/scenery.js`. Die Tests prüfen Kurvenradien, Überschneidungen und ob Bots ins Ziel kommen.
