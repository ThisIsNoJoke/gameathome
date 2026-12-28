# Setzt die Bilder aus plants.mjs zu Bögen zusammen.   python3 atlas.py <Ordner mit den PNGs> <Zielordner>
# trees-hd / trees: acht Pflanzen in 4 x 2 Feldern. trees-n: RG = Richtung, B = wie viel Himmel die Stelle sieht. trees-top: von oben für den Fernseher.
import sys, numpy as np
from PIL import Image
src, out = sys.argv[1:3]
TREES = ['tree_small_02-0-0', 'tree_small_02-0-90', 'jacaranda_tree-0-0', 'island_tree_01-0-0', 'fir_tree_01-0-0', 'pine_tree_01-0-0', 'pine_tree_01-1-0', 'searsia_lucida-0-0']
def load(n):
    c, k, a = [np.asarray(Image.open(f'{src}/{n}.{q}.png').convert('RGB')).astype(np.float32) / 255 for q in ('color', 'normal', 'alpha')]
    return c, k, a[..., 0]
def half(p, a):  # verkleinern, durchsichtige Punkte zählen nicht mit
    w = a[..., None]; q = lambda x: (x[::2, ::2] + x[1::2, ::2] + x[::2, 1::2] + x[1::2, 1::2]) / 4
    s = q(w); return np.where(s > 0, q(p * w) / np.maximum(s, 1e-6), 0), s[..., 0]
def fill(p, a):  # Farbe über den Rand hinausziehen, sonst bekommen Blätter in der Ferne Säume
    if p.shape[0] <= 2: return np.broadcast_to((p * a[..., None]).sum((0, 1)) / max(a.sum(), 1e-6), p.shape)
    s, b = half(p, a); s = fill(s, b).repeat(2, 0).repeat(2, 1); return np.where(a[..., None] > .02, p, s)
def fit(p, a, n):
    while p.shape[0] > n: p, a = half(p, a)
    return fill(p, a), a
def save(name, p, a=None, **o):
    x = p if a is None else np.concatenate([p, a[..., None]], -1); Image.fromarray((np.clip(x, 0, 1) * 255 + .5).astype(np.uint8)).save(f'{out}/{name}.webp', method=6, **o)
def sheet(cells): return np.concatenate([np.concatenate(cells[:4], 1), np.concatenate(cells[4:], 1)], 0)

# Farbabgleich: Laub weniger blau, Kiefernnadeln heller
TONE = {'tree': (1.3, 1.02, .72), 'jaca': (.95, 1.2, .9), 'sear': (.7, .82, .6), 'pine': (1.35, 1.6, 1.15), 'fir_': (.95, 1, .85)}
def tone(n, c): return c * np.array(TONE.get(n[:4], (1, 1, 1)), np.float32)
got = [load(n) for n in TREES]; got = [(tone(n, c), k, a) for n, (c, k, a) in zip(TREES, got)]
def lit(c, k): return c * (.62 + .38 * k[..., 2:])  # ein wenig Verschattung fest in die Farbe, der Rest geschieht im Shader
for name, n, q in (('trees-hd', 1024, 82), ('trees', 512, 84)):
    P = [fit(lit(c, k), a, n) for c, k, a in got]; save(name, sheet([p for p, _ in P]), sheet([a for _, a in P]), quality=q, alpha_quality=88, exact=True)
save('trees-n', sheet([fit(k, a, 512)[0] for c, k, a in got]), quality=80)
tops = []
for n in TREES:
    c, k, a = load(n + '-top'); c = tone(n, c); y, x = np.nonzero(a > .1); m = max(y.max() - y.min(), x.max() - x.min()) // 2 + 8; cy, cx = (y.max() + y.min()) // 2, (x.max() + x.min()) // 2; box = (cx - m, cy - m, cx + m, cy + m)
    pre = np.concatenate([c * (.25 + 1.05 * k[..., 2:]) * 1.7 * a[..., None], a[..., None]], -1); r = np.stack([np.asarray(Image.fromarray(pre[..., i]).crop(box).resize((256, 256), Image.LANCZOS)) for i in range(4)], -1); al = np.clip(r[..., 3], 0, 1)
    tops.append((fill(np.where(al[..., None] > .02, r[..., :3] / np.maximum(al[..., None], .02), 0), al), al))
save('trees-top', sheet([p for p, _ in tops]), sheet([a for _, a in tops]), quality=84, exact=True)

# Grasbüschel: je Feld viele gescannte Halme hintereinander, hinten dunkler
R = np.random.default_rng(5); B = {n: load(n) for n in ('grass_medium_01-1-0', 'grass_medium_02-0-0')}
def sprite(n, w):
    c, k, a = B[n]; pre = np.concatenate([c * (.45 + .55 * k[..., 2:]) * a[..., None], a[..., None]], -1); return np.stack([np.asarray(Image.fromarray(pre[..., i]).resize((w, w), Image.LANCZOS)) for i in range(4)], -1)
cells = []
for f in range(4):
    N = 1024; im = np.zeros((N, N, 4), np.float32)
    for i in range(46):
        d = i / 46; kind = ['grass_medium_01-1-0', 'grass_medium_01-1-0', 'grass_medium_01-1-0', 'grass_medium_02-0-0'][R.integers(4)]
        w = int(N * (R.uniform(.5, .85) if '01-1' in kind else R.uniform(.45, .95) * (1 - .3 * d))); s = sprite(kind, w)
        if R.random() < .5: s = s[:, ::-1]
        s = np.clip(s, 0, 1); s = s * np.array([1, 1, 1, 1]); s[..., :3] *= (.5 + .5 * d) * R.uniform(.8, 1.2)
        if f == 3: l = s[..., :3].mean(-1, keepdims=True); s[..., :3] = l * np.array([1.5, 1.22, .72]) * 1.25
        x = int(np.clip(N / 2 + R.normal(0, N * .2) - w / 2, 0, N - w)); y = N - w + int(w * (.1 if '01-1' in kind else .02) * R.random()); h = min(w, N - y); im[y:y + h, x:x + w] = im[y:y + h, x:x + w] * (1 - s[:h, :, 3:]) + s[:h]
    a = im[..., 3]; cells.append(fit(np.where(a[..., None] > .02, im[..., :3] / np.maximum(a[..., None], .02), 0), a, 512))
save('tufts', np.concatenate([p for p, _ in cells], 1), np.concatenate([a for _, a in cells], 1), quality=84, exact=True)
