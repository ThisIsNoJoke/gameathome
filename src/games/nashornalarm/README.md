# Nashornalarm

Bis zu 8 Leute (oder Computer) gegen immer größere Nashornherden. Gewonnen hat, wer gemeinsam die letzte Herde samt Urhorn übersteht.

- **Einmauern:** Rund um die Suhle liegen Felsnischen mit wenigen Lücken. Zumauern, Türme dahinter, ausbauen. Ihr selbst klettert über eure Mauern.
- **Nashörner:** Kalb, Nashorn, Rammbock (nimmt Anlauf auf Mauern), Panzerbulle, Koloss, Urhorn. Große passen nicht durch eine Lücke von einem Feld.
- **Rohstoffe:** Gold aus Adern, Holz aus Bäumen. Goldmine und Sägewerk holen es von selbst, von Hand geht es auch. Verschenken geht immer, Tauschen mit Werkstatt.
- **Gefangen:** Wer keine Herzen mehr hat, sitzt in der Suhle. Freunde befreien ihn am Rettungskreis, sonst tippt man sich langsam selbst frei. Jede Gefangennahme kostet ein gemeinsames Leben.
  Ab drei Spielern ist auch Schluss, wenn alle zugleich sitzen, außer auf „gemütlich“.
- **Einstellungen:** drei Gegenden (jede Runde neu gewürfelt), drei Stärken, 8, 12 oder 18 Herden.

**Steuerung:** laufen mit dem Stick links oder auf den Boden tippen, „Bauen“ öffnet die Gebäude, Mauern zieht man als Linie. Gebäude antippen zum Ausbauen.

| Datei | Inhalt |
|---|---|
| `defs.ts` | alle Werte: Gebäude, Nashörner, Forschung, Stärken (`HARD`, `FEW`) |
| `map.ts` | Gegenden |
| `engine.ts` | Herden, Jagd, Gefangenschaft, Computerspieler |
| `client/models.ts`, `client/main.ts` | Figuren und Gebäude, Anbindung an die Oberfläche |

Welt, 3D-Bild und Oberfläche kommen aus `src/kit/burg/`. Alle Modelle entstehen im Code. Schrift: Chango (OFL 1.1, `public/games/nashornalarm/title-LICENSE.txt`).
