# Glutwacht

Survival für 1 bis 8 Spieler, alle gegen die Wildnis. Der Fernseher zeigt die gemeinsame 3D-Welt, die Handys sind Controller.

## Spielen

1. Fernseher oder Laptop: `/g/glutwacht/` öffnen und „Dieses Gerät ist der Fernseher“ wählen, oder über die Startseite abstimmen.
2. Handys scannen den QR-Code. Wer zuerst da ist, wählt Karte und Winter (Mild, Rau, Gnadenlos) und bricht auf.
3. Am Fernseher einmal klicken oder eine Taste drücken, dann gibt es Ton. `F` = Vollbild, `M` = stumm.

**Ziel:** Alle Leuchtfeuer finden und entzünden, dann den Urbären und zum Schluss den Frostdrachen Rauhgrimm besiegen. Das nächste Leuchtfeuer ist auf der Karte markiert,
der Weg dorthin, Hütten, Kisten, Wild und Gefahren wollen entdeckt werden.

- **Großer Knopf:** tut, was gerade sinnvoll ist: angreifen, hacken, pflücken, Holz nachlegen, öffnen, entzünden, aufhelfen. Gedrückt halten geht.
- **Wärme:** sinkt draußen, nachts und im Schneesturm schneller. Feuer wärmen und heilen, brauchen aber Holz.
- **Hunger:** Jeder isst von selbst aus dem gemeinsamen Vorrat.
- **Kombinieren:** Am Handy unter „Bauen“ bis zu drei Rohstoffe zusammenlegen und ausprobieren. Das kostet nichts, es zählen nur die Sorten.
  Was ihr herausfindet, können ab dann alle herstellen. Skizzen in Hütten und manchen Kisten verraten Ideen.
- **Bauen:** Lagerfeuer und Palisade (hält nur Tiere auf) kennt ihr von Anfang an, alles andere will entdeckt werden.
- **Lehm, Erz, Eisen:** Lehm liegt an Seeufern. Mit der Spitzhacke kommt Erz aus dem Fels, am Ofen schmilzt ihr es mit dem großen Knopf zu Eisen.
- **Ausrüstung** gilt für alle und entsteht nur am Feuer, mit Eisen nur am brennenden Ofen.
- **Am Boden:** Mitspieler haben 30 Sekunden zum Aufhelfen. Sonst kostet es eine Glut. Liegen alle und ist keine Glut mehr da, ist es vorbei.
- **Der Drache:** kreist erst über euch und speit Frost, rote Kreise zeigen die Einschläge. Am Boden kommen Klingen an ihn heran, in der Luft nur Bögen und Wachtürme.
- **Zusammenbleiben:** Alle teilen ein Bild, niemand kann hinauslaufen. Wer das Handy weglegt, stapft der Gruppe hinterher.

## Rezepte (Achtung, verrät alles)

| Zutaten | Ergebnis |
|---|---|
| Holz + Stein | Steinaxt (doppelt Holz), Stachelbarrikade (verletzt Angreifer) |
| Holz + Lehm | Lehmwall (hält dreimal so viel aus) |
| Stein + Lehm | Wachturm |
| Holz + Stein + Lehm | Ofen (wärmt weiter, halber Verbrauch, gart Essen, schmilzt Erz) |
| Stein + Fell | Steinklingen |
| Fell | Pelzmäntel |
| Holz + Fell | Bögen |
| Holz + Stein + Fell | Spitzhacke (doppelt Stein, dazu Erz) |
| Holz + Nahrung | Fackeln (nachts weiter sehen, weniger frieren) |
| Nahrung + Lehm | Heilsalbe (heilt alle in der Nähe) |
| Eisen + Holz | Eisenklingen |
| Eisen + Stein | Geschliffene Klingen |
| Eisen + Fell | Beschlagene Mäntel (wärmer, weniger Schaden) |
| Eisen + Holz + Fell | Eisenpfeile |

Neue Rezepte entstehen allein durch einen Eintrag in `defs.ts`: Die Zutaten sind die Sorten aus den Kosten.

## Wenn es ruckelt

Fernseher, Sticks und Boxen erkennt das Spiel und zeichnet dort von Anfang an sparsam (`client/lite.ts`): Licht pro Eckpunkt,
Feuerschein und Baumschatten aus einer kleinen Kartentextur, weiche Flecken statt echter Schatten, 432 bis 900 statt 1080 Bildzeilen.
iPads starten ebenfalls sparsam, aber schärfer (900 Zeilen, bis 1300). Mehr als 60 Bilder je Sekunde zeichnet das Spiel nirgends.
Kommt ein Bildschirm im Netz nicht nach, lässt der Server Stände aus (`host.ts`), und `src/kit/playback.ts` gleicht schwankendes WLAN aus.
Die Auflösung passt sich nach etwa anderthalb Sekunden von selbst an und bleibt für das nächste Mal gespeichert.
Von Hand: Knopf „Bild“ unten links in der Aufstellung, Taste `B` oder `?bild=flott`, `?bild=schoen`, `?bild=auto` in der Adresse.

Am Rechner geht statt des Handys auch die Tastatur: WASD oder Pfeile, Leertaste, `E` zum Schießen.

## Aufbau

| Datei | Inhalt |
|---|---|
| `defs.ts` | alle Spielwerte. **Balancing passiert hier.** |
| `map.ts` | Zufallskarten nach dem Verfahren von Winterreich: Wälder, Eisseen, Lichtungen, dazu Lager und Leuchtfeuer |
| `engine.ts` | Spielregeln, 20 Takte pro Sekunde, ohne Browser und Server lauffähig |
| `host.ts` | Aufstellung, Wiederverbinden, Nachrichten |
| `bots.ts` | Prüf-Bots für die Tests, im Spiel gibt es keine Computer |
| `client/` | `tv.ts` Fernseher, `pad.ts` Handy, `scene.ts` 3D-Bild, `lite.ts` sparsames Bild für Fernseher, `models.ts` Tiere, Drache und Feuerstellen, `sculpt.ts` gießt Tierkörper aus Muskeln zu einer Haut, `audio.ts` Töne |
| `tools/pack.ts` | stellt `world/` aus den Winterreich-Modellen zusammen, nur bei Änderungen nötig |

Szene, Lader und Kartenbau sind eigene, gekürzte Fassungen aus Winterreich. Die beiden Spiele hängen nicht voneinander ab.
Modelle und Texturen in `world/`: Wildfire Games (0 A.D.), CC BY-SA 3.0, siehe `public/games/glutwacht/world/LIZENZ.txt`.
Tiere, Feuerstellen und Töne sind selbst gemacht. Schrift: Germania One, OFL 1.1.
