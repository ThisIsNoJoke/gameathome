# Alte Mauern

Turmverteidigung für bis zu 8 Leute (oder Computer) in einer untergegangenen Stadt mit vier Vierteln und acht großen Ruinen. Am Ende kommt der Steinkönig.

- **Die Stadt:** Zwei Prachtstraßen mit Säulen treffen sich am Forum. Dazwischen liegen Hausruinen, ein Aquädukt, Stadttore und umgestürzte Kolosse, in den Räumen zerbrochene Regale, Krüge und Tafeln. Moor, Frost, Wüste und Dornwald haben sich je ein Viertel zurückgeholt.
- **Ruinen:** Ein Herdfeuer erobert eine Ruine, nur in seinem Umkreis wird gebaut. Das erste ist umsonst. Brennt keins mehr, ist Schluss.
- **Jede Ruine hilft anders:** Wachturm (Reichweite), Tempel (Magie), Schmiede (Preise), Bergwerk (Gold), Kloster (flickt von selbst), Wasserburg (Mauern), Arena (Beute), Archiv (Forschung).
- **Landschaften:** Aus Moor, Frosthang, Wüste und Dornwald kommen jeweils andere Gegner. Die Anzeige sagt vorher, von wo.
- **Türme:** Bogenturm, Mörser, Frostkristall, Runenstein, Giftkessel, Balliste. Schaden ist Pfeil, Wucht oder Magie, und jeder Gegner verträgt etwas anderes schlecht.
- **Rohstoffe:** Gold, Holz und Stein, dazu Kisten in leeren Ruinen. Verschenken geht immer, Tauschen mit Werkstatt.
- **Ihr selbst** schießt mit dem Bogen. Wer fällt, steht nach 10 Sekunden wieder auf.
- **Einstellungen:** drei Karten (jede Runde neu gewürfelt), drei Stärken, 9, 14 oder 20 Wellen.

**Steuerung:** wie in Nashornalarm: Stick oder Tippen zum Laufen, „Bauen“, Mauern als Linie ziehen, Gebäude antippen zum Ausbauen.

| Datei | Inhalt |
|---|---|
| `defs.ts` | alle Werte: Ruinen, Gebäude, Gegner, Wellen (`HORDES`), Stärken (`HARD`, `FEW`) |
| `map.ts` | Stadtplan, Landschaften, Grundrisse der Ruinen |
| `engine.ts` | Wellen, Herdfeuer, Vorteile, Computerspieler |
| `client/city.ts` | Mauerreste, Säulen, Kolosse, Pflaster, Fundstücke |
| `client/models.ts`, `client/main.ts` | Figuren und Gebäude, Anbindung an die Oberfläche |

Welt, 3D-Bild und Oberfläche kommen aus `src/kit/burg/`. Alle Modelle entstehen im Code. Schrift: New Rocker (OFL 1.1, `public/games/alte-mauern/title-LICENSE.txt`).
