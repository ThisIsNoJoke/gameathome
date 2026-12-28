# Himmel, Asphalt, Gras und Grasbüschel für Asphaltfieber.   python3 textures.py <Ordner mit HDRIs> <grass.jpg> <Zielordner>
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

s = np.asarray(Image.open(src + '/spruit_sunrise_4k.hdr.jpg').convert('RGB')).astype(np.float32) / 255
lin = np.where(s < .04045, s / 12.92, ((s + .055) / 1.055) ** 2.4); H = s.shape[0]; v, u = np.mgrid[0:H, 0:2 * H] / H * 180
# Das Foto ist um die Sonne ausgebrannt: dort mit weichem Verlauf wieder heller machen
r = np.hypot((u - .606 * 360) * np.sin(np.radians(v)), v - 86)[..., None]; lin = lin * (1 + 5 * np.exp(-(r / 16) ** 2) + 1.2 * np.exp(-(r / 34) ** 2))
sky('morgen', lin, 4096, 1.0)
sky('nachmittag', hdr(src + '/quarry_01_1k.hdr'), 2048, 1.5)
sky('kueste', hdr(src + '/blouberg_sunrise_2_1k.hdr'), 2048, 1.35)

def noise(n, f, seed):  # kachelbares Rauschen
    r = np.random.default_rng(seed); g = r.random((f, f)); x = np.arange(n) / n * f; i = x.astype(int); t = x - i; t = t * t * (3 - 2 * t); j = (i + 1) % f
    a = g[np.ix_(i, i)] * (1 - t)[None] + g[np.ix_(i, j)] * t[None]; b = g[np.ix_(j, i)] * (1 - t)[None] + g[np.ix_(j, j)] * t[None]
    return a * (1 - t)[:, None] + b * t[:, None]

# Asphalt: dicht gepackte Steine (Voronoi), Bindemittel dazwischen. RG = Normale, B = Helligkeit, A frei
N = 1024; cells = 150; px = (np.stack(np.meshgrid(np.arange(cells), np.arange(cells), indexing='ij'), -1) + R.random((cells, cells, 2))) / cells
tone = R.random((cells, cells)); size = .6 + .4 * R.random((cells, cells)); yy, xx = np.meshgrid(np.arange(N) / N, np.arange(N) / N, indexing='ij')
ci, cj = (yy * cells).astype(int), (xx * cells).astype(int); best = np.full((N, N), 9.); sec = np.full((N, N), 9.); tn = np.zeros((N, N))
for di in range(-2, 3):
    for dj in range(-2, 3):
        a, b = (ci + di) % cells, (cj + dj) % cells; p = px[a, b]; dy = np.abs(yy - p[..., 0]); dx = np.abs(xx - p[..., 1]); dy = np.minimum(dy, 1 - dy); dx = np.minimum(dx, 1 - dx)
        d = np.hypot(dx, dy) * cells / size[a, b]; m = d < best; sec = np.where(m, best, np.minimum(sec, d)); tn = np.where(m, tone[a, b], tn); best = np.where(m, d, best)
height = np.clip((sec - best) * 1.6, 0, 1) ** .6 * (.6 + .4 * tn)
gx = (np.roll(height, -1, 1) - np.roll(height, 1, 1)); gy = (np.roll(height, -1, 0) - np.roll(height, 1, 0))
alb = .34 + .3 * height * (.35 + tn) + .12 * (noise(N, 8, 1) - .5) + .1 * (noise(N, 32, 2) - .5) + (tn > .93) * height * .22
Image.fromarray((np.clip(np.stack([.5 - gx * .45, .5 - gy * .45, alb], -1), 0, 1) * 255).astype(np.uint8)).save(f'{out}/asphalt.webp', quality=92, method=6)

# Grasboden: Foto, ohne grobe Helligkeitsflecken, dazu grobe Flecken als Alphakanal-Ersatz (eigene Datei)
g = np.asarray(Image.open(grass).convert('RGB').resize((1024, 1024), Image.LANCZOS)).astype(np.float32) / 255
lo = np.asarray(Image.fromarray((g * 255).astype(np.uint8)).resize((8, 8), Image.BOX).resize((1024, 1024), Image.BICUBIC)).astype(np.float32) / 255
Image.fromarray((np.clip(g / lo * g.mean((0, 1)), 0, 1) * 255).astype(np.uint8)).save(f'{out}/grass.webp', quality=86, method=6)
m = [sum(noise(512, f * k, s + f) / (i + 1.2) for i, f in enumerate((4, 9, 19, 43))) for k, s in ((1, 10), (1, 50), (2, 90))]
m = [(q - q.min()) / (q.max() - q.min()) for q in m]
Image.fromarray((np.stack(m, -1) * 255).astype(np.uint8)).save(f'{out}/noise.webp', quality=88, method=6)

# Grasbüschel: vier Felder nebeneinander, jedes aus vielen gebogenen Halmen
from PIL import ImageDraw
W, H = 2048, 512; im = Image.new('RGBA', (W, H), (74, 92, 38, 0)); dr = ImageDraw.Draw(im)
for f in range(4):
    for k in range(190):
        depth = k / 190; x0 = f * 512 + 256 + R.normal(0, 95); h = H * (.35 + .55 * R.random()) * (1 - .35 * abs(x0 - f * 512 - 256) / 256); bend = R.normal(0, 60) + (x0 - f * 512 - 256) * .35; w = 3 + 4 * R.random()
        dry = R.random() < (.12 if f < 3 else .6); c = np.array([150, 138, 74] if dry else [82, 112, 38]) * (.45 + .55 * depth) * (.8 + .4 * R.random())
        L, Q = [], []
        for t in np.linspace(0, 1, 9):
            x = x0 + bend * t * t; y = H - h * t; e = w * (1 - t) ** .7; L.append((x - e, y)); Q.append((x + e, y))
        lo_x, hi_x = f * 512 + 4, f * 512 + 508
        P = [(min(max(x, lo_x), hi_x), y) for x, y in L + Q[::-1]]
        for a in range(8):
            t = a / 8; s = .45 + .75 * t
            dr.polygon([P[a], P[a + 1], P[-a - 2], P[-a - 1]], fill=tuple(int(min(255, v * s)) for v in c) + (255,))
im.resize((1024, 256), Image.LANCZOS).save(f'{out}/tufts.webp', quality=88, method=6)
