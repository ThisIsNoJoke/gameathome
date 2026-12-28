# Himmel, Asphalt, Kies und Gras für Asphaltfieber.   python3 textures.py <Ordner mit Poly-Haven-Dateien> <grass.jpg> <Zielordner> [morgen|nachmittag|kueste]
# Himmel: Farbe = vierte Wurzel aus Licht / 16, damit 8 Bit für Dunkles und Helles reichen. Oben Zenit, unten 6 Grad unter dem Horizont.
import sys, numpy as np
from PIL import Image
src, grass, out = sys.argv[1:4]
R = np.random.default_rng(7)

def hdr(p):
    b = open(p, 'rb').read(); i = b.index(b'\n\n') + 2; j = b.index(b'\n', i); d = b[i:j].split(); h, w = int(d[1]), int(d[3])
    a = np.frombuffer(b, np.uint8, offset=j + 1); o = 0; img = np.zeros((h, w, 4), np.uint8)
    for y in range(h):
        o += 4
        for c in range(4):
            x = 0
            while x < w:
                n = int(a[o]); o += 1
                if n > 128: img[y, x:x + n - 128, c] = a[o]; o += 1; x += n - 128
                else: img[y, x:x + n, c] = a[o:o + n]; o += n; x += n
    return img[..., :3].astype(np.float32) * (2.0 ** (img[..., 3].astype(np.float32) - 136))[..., None]

def sky(name, a, w, gain):
    h = a.shape[0]; a = a[:int(h * (96 / 180))] * gain
    print(name, 'Zenit', a[:h // 8].mean((0, 1)), 'Horizont', a[int(h * .46):int(h * .49)].mean((0, 1)))
    e = (np.clip(a, 0, 16) / 16) ** .25
    r = np.stack([np.asarray(Image.fromarray(e[..., k].astype(np.float32)).resize((w, round(w * 96 / 360)), Image.BICUBIC)) for k in range(3)], -1)
    Image.fromarray((np.clip(r, 0, 1) * 255 + .5).astype(np.uint8)).save(f'{out}/sky-{name}.webp', quality=94, method=6)

if len(sys.argv) > 4: # nur dieser Himmel, dann laufen alle drei nebeneinander
    n, f, gain = {'morgen': ('morgen', 'spruit_sunrise', 1.0), 'nachmittag': ('nachmittag', 'quarry_01', 1.5), 'kueste': ('kueste', 'blouberg_sunrise_2', 1.35)}[sys.argv[4]]
    sky(n, hdr(f'{src}/{f}.hdr'), 4096, gain); sys.exit()

def noise(n, f, seed):  # kachelbares Rauschen
    r = np.random.default_rng(seed); g = r.random((f, f)); x = np.arange(n) / n * f; i = x.astype(int); t = x - i; t = t * t * (3 - 2 * t); j = (i + 1) % f
    a = g[np.ix_(i, i)] * (1 - t)[None] + g[np.ix_(i, j)] * t[None]; b = g[np.ix_(j, i)] * (1 - t)[None] + g[np.ix_(j, j)] * t[None]
    return a * (1 - t)[:, None] + b * t[:, None]

# Asphalt aus einem Foto-Scan: RG = Normale, B = Helligkeit ohne grobe Flecken (die kommen im Shader dazu)
read = lambda n, m='RGB': np.asarray(Image.open(f'{src}/{n}.jpg').convert(m)).astype(np.float32) / 255
def even(g, k): n = g.shape[0]; return g - np.asarray(Image.fromarray(g).resize((k, k), Image.BOX).resize((n, n), Image.BICUBIC))
d = even(read('_asphalt_04_diff', 'L'), 6); q = read('_asphalt_04_nor_gl'); d = np.clip(.46 + d / d.std() * .13, 0, 1)
Image.fromarray((np.stack([q[..., 0], q[..., 1], d], -1) * 255).astype(np.uint8)).save(f'{out}/asphalt.webp', quality=88, method=6)
Image.open(f'{src}/_forrest_ground_01_diff.jpg').convert('RGB').resize((1024, 1024), Image.LANCZOS).save(f'{out}/forest.webp', quality=80, method=6)
Image.open(f'{src}/_gravel_floor_02_diff.jpg').convert('RGB').resize((1024, 1024), Image.LANCZOS).save(f'{out}/gravel.webp', quality=84, method=6)

# Grasboden: Foto, ohne grobe Helligkeitsflecken, dazu grobe Flecken als Alphakanal-Ersatz (eigene Datei)
g = np.asarray(Image.open(grass).convert('RGB').resize((1024, 1024), Image.LANCZOS)).astype(np.float32) / 255
lo = np.asarray(Image.fromarray((g * 255).astype(np.uint8)).resize((8, 8), Image.BOX).resize((1024, 1024), Image.BICUBIC)).astype(np.float32) / 255
Image.fromarray((np.clip(g / lo * g.mean((0, 1)), 0, 1) * 255).astype(np.uint8)).save(f'{out}/grass.webp', quality=86, method=6)
m = [sum(noise(512, f * k, s + f) / (i + 1.2) for i, f in enumerate((4, 9, 19, 43))) for k, s in ((1, 10), (1, 50), (2, 90))]
m = [(q - q.min()) / (q.max() - q.min()) for q in m]
Image.fromarray((np.stack(m, -1) * 255).astype(np.uint8)).save(f'{out}/noise.webp', quality=88, method=6)
