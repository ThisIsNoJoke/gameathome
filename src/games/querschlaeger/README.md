# Querschläger

Zwei Panzerteams, bis zu 8 Panzer, freie Plätze fahren Computer. Jeder wählt sein Team selbst.

- Granaten prallen zweimal von Wänden ab und treffen auch den Schützen. Weiße Punkte zeigen die eigene Flugbahn.
- Ein Panzer hält drei Treffer aus und kommt nach 3 Sekunden zurück. Ein Eigentor zählt für den Gegner.
- **Karten:** Fabrikhof, Kanal, Irrgarten, Oase, Prallkammer oder Zufall. Holz zerbricht, über Wasser fliegen nur Geschosse, Gebüsch versteckt.
- **Kisten:** Flummi (6 Abpraller), Fächer (3 Schüsse), Brocken (doppelter Schaden), Schild, Turbo, Reparatur.
- **Sprengkraft:** Rakete (explodiert beim Aufprall), Lenkrakete (folgt sichtbaren Gegnern), Mine (scharf nach 1 Sekunde). Wände schützen, Holz zerbricht, die eigene Explosion trifft auch den Schützen. Alles lässt sich abschießen.
- **Einstellbar:** Ziel (Abschüsse oder je 3 Leben), Spielzeit, Mitspieler treffen an/aus, Stärke jedes Computers.

**Steuerung:** links fahren, rechts zielen, weit ziehen feuert. Im Menü umschaltbar auf „Loslassen feuert“ (zurück zur Mitte bricht ab) oder „zielt von selbst“ (rechts nur tippen oder halten). Am PC: WASD, Maus zielt, Klick feuert.

| Datei | Inhalt |
|---|---|
| `maps.ts` | Karten als Text, neue einfach ergänzen, die Tests prüfen sie |
| `engine.ts` | Regeln, Geschosse (`SHOTS`), Häufigkeit der Kisten (`PICK_WEIGHTS`) |
| `bots.ts` | Computerpanzer: ausweichen, über Bande schießen |
| `client/main.ts` | Zeichnen und Ton |

Räume, Aufstellung und Steuerung kommen aus `src/kit/`. Schrift: Saira Stencil One (OFL 1.1).
