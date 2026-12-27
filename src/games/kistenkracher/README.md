# Kistenkracher

Bis zu 8 Leute (oder Computer) in einem Labyrinth. Wer als Letzter steht, gewinnt die Runde.

- **Feste Kisten** (Holz) lassen sich sprengen, darin stecken Extras. **Rollkisten** (blau) lassen sich schieben und halten eine Explosion aus.
- **Bomben:** Knaller (normal), Sternbombe (auch schräg), Frostbombe (friert ein), Rollbombe (rollt los), Bohrbombe (durch alle Kisten), Fernzünder (zweiter Druck zündet).
- **Extras:** mehr Bomben, mehr Reichweite, Tempo, Trittstiefel, Schild.
- **Spielfelder:** Labyrinth, Gitter, Lagerhallen, jede Runde neu gewürfelt. 19 × 13 Felder, ab 5 Spielern 23 × 15.
- Eine neue Runde startet mit sechs Figuren, freie Plätze übernimmt der Computer.
- Nach 110 Sekunden rücken die Mauern zusammen.

**Steuerung:** links laufen, rechts „Bombe“ und Spezialbombe. Tastatur: Pfeile/WASD, Leertaste, E.

| Datei | Inhalt |
|---|---|
| `arena.ts` | Spielfelder |
| `engine.ts` | Regeln, Bomben (`BOMBS`), Häufigkeit der Extras (`ITEM_WEIGHTS`) |
| `bots.ts` | Computergegner |
| `client/main.ts` | Zeichnen und Ton |

Räume, Aufstellung und Steuerung kommen aus `src/kit/`. Schrift: Lilita One (OFL 1.1).
