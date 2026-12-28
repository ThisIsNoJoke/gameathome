# Zappelbude

Eine Figur auf dem Bildschirm tanzt vor, alle tanzen mit dem Handy in der rechten Hand nach. Gezählt wird, ob ihr euch
im richtigen Moment und in die richtige Richtung bewegt. 1 bis 8 Leute, ein Tanz dauert etwa anderthalb Minuten.

## So geht es

1. Ein Gerät ist die Bühne: Fernseher, Laptop oder das Server-Handy selbst (`/g/zappelbude/?watch=1` oder über die Startseite).
   Es spielt die Musik, am besten über einen Lautsprecher. Einmal antippen, falls der Browser den Ton sperrt.
2. Alle anderen scannen den QR-Code. Wer zuerst da ist, wählt Lied und Stufe. Das geht auch an der Bühne.
3. Unten laufen die nächsten Schritte durch. Gelbe Karten zählen doppelt, beim Standbild darf sich niemand rühren.

Den **Vortänzer** wählt ihr in der Aufstellung: die Tierchen Hops (Hase), Flatter (Fledermaus) und Rosti (Roter Panda) oder
Wattilda, Rudi, Sepp, Locke und Juna. „Je nach Lied“ nimmt die passende Figur. Aussehen: `LOOKS` in `client/dancer.ts`, Liste: `dancers.ts`.

## Musik

| Auswahl | Was passiert |
|---|---|
| Zuckerwatte, Autoscooter, Karussellpolka, Geisterbahn | Eigene Lieder, werden auf der Bühne berechnet, ohne Internet |
| Eigene Musikdatei | Datei auf dem Bühnengerät auswählen. Tempo und Takt werden dort erkannt, die Datei verlässt das Gerät nicht. Liegt der Takt daneben, verschiebt ihn ein Knopf |
| YouTube-Video | Link an Bühne oder Handy einfügen. Das Video läuft sichtbar neben der Figur, bei Werbung wartet der Tanz. Beim ersten Mal klopft ihr den Takt, die Bühne merkt ihn sich je Video. **Braucht als einzige Quelle Internet** am Bühnengerät |
| Musik von woanders | Musik läuft in irgendeiner App oder im Radio. Wer leitet, klopft 16 Schläge mit, dann beginnt der Tanz |

**Warum keine Anbindung an Spotify?** Die [Entwicklerregeln](https://developer.spotify.com/policy) verbieten, mit der
Schnittstelle Spiele zu bauen. Mit „Musik von woanders“ läuft die Musik in ihrer normalen App, das Spiel greift nicht darauf zu.

## Bewegung oder Wischen

Browser geben Bewegungssensoren nur auf HTTPS-Seiten frei. „Bewegung einschalten“ am Handy startet deshalb einen zweiten Zugang
auf Port 3443 (`HTTPS_PORT`) mit einem selbst erzeugten Zertifikat. Der Browser warnt davor einmal je Handy. Das Zertifikat liegt
in `~/.gameathome/tls/`, zusätzliche Programme braucht es nicht. Klappt es nicht, wischt man im Takt mit dem
Daumen, die Punkte sind dieselben.

## Aufbau

- `moves.ts` Schritte und Haltungen, `choreo.ts` Tanz und Wertung, `songs.ts` Noten, `server.ts` Ablauf, `https.ts` und `cert.ts` zweiter Zugang
- `client/stage.ts` Bühne, `client/phone.ts` Handy, `client/dancer.ts` Figuren, `client/synth.ts` Klang, `client/beat.ts` Takterkennung, `client/video.ts` YouTube, `client/motion.ts` Gesten

Neuer Schritt: in `moves.ts` Haltungen je Schlag eintragen, dazu `hits` (gewertete Schläge) und `axis` (Richtung). Mehr ist nicht nötig.
