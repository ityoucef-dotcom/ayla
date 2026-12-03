"""Draws the app icon (the bunny mascot on a sky circle) – run: py tools/make_icons.py"""
from PIL import Image, ImageDraw
import os
OUT = os.path.join(os.path.dirname(__file__), '..', 'icons')
S = 1024
def draw(maskable=False):
    im = Image.new('RGBA', (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    if maskable:
        d.rectangle([0, 0, S, S], fill='#8fd3ff')
    else:
        d.rounded_rectangle([0, 0, S, S], radius=220, fill='#8fd3ff')
    d.ellipse([-200, 620, 700, 1300], fill='#c9ecff'); d.ellipse([400, 680, 1300, 1300], fill='#fff4e6')
    k = 0.78 if maskable else 1.0
    cx, cy = S / 2, S / 2 + 40 * k
    def E(x, y, rx, ry, fill, rot=0):
        layer = Image.new('RGBA', (S, S), (0, 0, 0, 0)); ld = ImageDraw.Draw(layer)
        X, Y, RX, RY = cx + (x - 60) * 7 * k, cy + (y - 66) * 7 * k, rx * 7 * k, ry * 7 * k
        ld.ellipse([X - RX, Y - RY, X + RX, Y + RY], fill=fill)
        if rot: layer = layer.rotate(-rot, center=(X, Y + RY * 0.6), resample=Image.BICUBIC)
        im.alpha_composite(layer)
    E(40, 26, 10, 24, '#ffd1e0', -12); E(40, 28, 5, 16, '#ff9ec0', -12)
    E(80, 26, 10, 24, '#ffd1e0', 12); E(80, 28, 5, 16, '#ff9ec0', 12)
    E(60, 66, 40, 40, '#ffe3ec')
    E(34, 72, 7, 7, '#ffb3c9'); E(86, 72, 7, 7, '#ffb3c9')
    E(46, 58, 6, 7.5, '#3b2a4a'); E(74, 58, 6, 7.5, '#3b2a4a')
    E(48, 55, 2.2, 2.2, '#ffffff'); E(76, 55, 2.2, 2.2, '#ffffff')
    d = ImageDraw.Draw(im)
    p = lambda x, y: (cx + (x - 60) * 7 * k, cy + (y - 66) * 7 * k)
    d.chord([*p(48, 62), *p(72, 84)], 0, 180, fill='#c0587a')
    import math
    star = []
    for i in range(10):
        r = 9 if i % 2 == 0 else 4
        a = -math.pi / 2 + i * math.pi / 5
        star.append(p(60 + r * math.cos(a), 40 + r * math.sin(a)))
    d.polygon(star, fill='#ffc83d')
    return im
os.makedirs(OUT, exist_ok=True)
a = draw(); m = draw(True)
a.resize((512, 512), Image.LANCZOS).save(os.path.join(OUT, 'icon-512.png'))
a.resize((192, 192), Image.LANCZOS).save(os.path.join(OUT, 'icon-192.png'))
m.resize((512, 512), Image.LANCZOS).save(os.path.join(OUT, 'icon-maskable-512.png'))
ap = Image.new('RGB', (180, 180), '#8fd3ff'); ap.paste(m.resize((180, 180), Image.LANCZOS).convert('RGB'))
ap.save(os.path.join(OUT, 'apple-touch-icon.png'))
m.resize((1024, 1024), Image.LANCZOS).save(os.path.join(OUT, 'icon-1024.png'))
print('ok')
