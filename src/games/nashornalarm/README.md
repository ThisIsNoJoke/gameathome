# Nashornalarm

Bis zu 8 Leute (oder Computer) gegen immer größere Nashornherden. Gewonnen hat, wer gemeinsam die letzte Herde samt Urhorn übersteht.

- **Einmauern:** Rund um die Suhle liegen Felsnischen mit wenigen Lücken. Zumauern, Türme dahinter, ausbauen. Ihr selbst klettert über eure Mauern.
- **Nashörner:** Kalb, Nashorn, Rammbock (nimmt Anlauf auf Mauern), Panzerbulle, Koloss, Urhorn. Große passen nicht durch eine Lücke von einem Feld.
- **Rohstoffe:** Gold aus Adern, Holz aus Bäumen. Goldmine und Sägewerk holen es von selbst, von Hand geht es auch. Verschenken geht immer, Tauschen mit Werkstatt.
- **Gefangen:** Wer keine Herzen mehr hat, sitzt in der Suhle. Freunde befreien ihn am Rettungskreis, sonst tippt man sich langsam selbst frei. Jede Gefangennahme kostet ein gemeinsames Leben.
  Sitzen ab drei Spielern alle zugleich, kommen alle frei, aber das kostet noch einmal so viele Leben, wie Leute dabei sind („rasend“: Schluss, „gemütlich“: egal).
  In langen Partien gibt es alle zehn Herden Leben zurück. Mit der Einstellung „ist endgültig raus“ kommt niemand mehr frei: Die Burg kämpft weiter und lässt sich noch ausbauen, verloren ist, wenn alle raus sind.
- **Türme:** Steinschleuder, Schlammwerfer, Bienenkorb, Pechkessel, mit Werkstatt auch Katapult, Speerturm, Donnergong (betäubt ringsum) und Trommel (stärkt Türme daneben).
- **Ausbaupfade:** Türme, Mauer, Goldmine und Sägewerk werden nach der letzten Grundstufe zu einem von zwei Gebäuden mit je fünf weiteren Stufen, z. B. Mauer zu Bollwerk oder Stachelwehr.
- **Einstellungen:** drei Gegenden (jede Runde neu gewürfelt), zwei Kartengrößen, drei Stärken, 10 bis 200 Herden (8 bis 65 Minuten, `minutes` in `defs.ts`), befreibar oder endgültig raus.
  Wie stark eine Herde ist, hängt an der Spielzeit, nicht an ihrer Nummer. In langen Partien kommt etwa alle vier Minuten ein junges Urhorn.

**Steuerung:** laufen mit dem Stick links oder auf den Boden tippen, „Bauen“ öffnet die Gebäude (umrandet heißt: reicht gerade), Mauern zieht man als Linie. Ausbauen geht im selben Fenster unter „Ausbauen“ oder durch Antippen des Gebäudes. Ein kleiner heller Winkel zeigt, was sich gerade ausbauen lässt. Die Werkstatt macht mit jeder Stufe alle eigenen Türme schneller.

| Datei | Inhalt |
|---|---|
| `defs.ts` | alle Werte: Gebäude mit Ausbaupfaden (`tree`), Nashörner, Forschung, Stärken (`HARD`, `FEW`) |
| `map.ts` | Gegenden |
| `engine.ts` | Herden, Jagd, Gefangenschaft, Computerspieler |
| `client/models.ts`, `client/main.ts` | Figuren und Gebäude, Anbindung an die Oberfläche |

Welt, 3D-Bild und Oberfläche kommen aus `src/kit/burg/`. Alle Modelle entstehen im Code. Schrift: Chango (OFL 1.1, `public/games/nashornalarm/title-LICENSE.txt`).
