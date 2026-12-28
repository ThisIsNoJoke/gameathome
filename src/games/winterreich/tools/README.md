# Modelle umwandeln

`public/games/winterreich/world/` entsteht aus den frei lizenzierten Modellen von 0 A.D. Das ist nur nötig, wenn Figuren oder
Gebäude ausgetauscht werden sollen.

```sh
git clone --depth 1 --filter=blob:none https://github.com/0ad/0ad   # mehrere GB
pip install numpy pillow lxml && npm i meshoptimizer
gcc -O3 -shared -fPIC -o ao.so ao.c -lm                              # Verdeckung (Schatten in Nischen)
for p in models f0 f1 f2 f3 f4 f5 sparta h0 h1 h2 h3 h4 h5 hx; do
  ZEROAD=0ad python3 build.py roh/ $p && node lod.mjs roh/ fertig/ $p   # fertig/ danach nach world/ kopieren
done
```

`models` ist das Grundpaket (Natur, Palisade, Belagerung), `f0` bis `f5` sind Römer, Griechen, Germanen, Karthager, Perser und
Nordmänner. `world/face0.webp` bis `face5.webp` sind Bildschirmfotos für die Fraktionswahl.

- `resolve.py` setzt eine Figur aus Körper, Kopf, Helm, Schild und Waffe zusammen
- `dae.py` liest COLLADA (Geometrie, Skelett, Animation)
- `convert.py` berechnet die Bewegungen, `build.py` enthält die Auswahl und packt alles für Handys
- `ao.c` berechnet, wie viel Himmelslicht jede Ecke bekommt, `lod.mjs` erzeugt die einfachen Fassungen und packt die Geometrie
