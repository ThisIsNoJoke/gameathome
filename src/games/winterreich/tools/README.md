# Modelle umwandeln

`public/games/winterreich/world/` entsteht aus den frei lizenzierten Modellen von 0 A.D. Das ist nur nötig, wenn Figuren oder
Gebäude ausgetauscht werden sollen.

```sh
git clone --depth 1 --filter=blob:none https://github.com/0ad/0ad   # mehrere GB
pip install numpy pillow lxml
ZEROAD=0ad python3 build.py ausgabe/     # danach den Inhalt nach public/games/winterreich/world/ kopieren
npm i meshoptimizer && node lod.mjs ausgabe/   # einfache Fassungen für Massenszenen anhängen
```

- `resolve.py` setzt eine Figur aus Körper, Kopf, Helm, Schild und Waffe zusammen
- `dae.py` liest COLLADA (Geometrie, Skelett, Animation)
- `convert.py` berechnet die Bewegungen, `build.py` enthält die Auswahl und packt alles für Handys
