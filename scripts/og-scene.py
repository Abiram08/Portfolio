"""Halftone scene for the share card: a tree and brush on the right,
drawn as round halftone dots in soft off-white on the site's dark panel. Fully procedural (own artwork).

    python scripts/og-scene.py  ->  public/images/og-scene.png
"""
import math, random, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

random.seed(11); np.random.seed(11)
W, H = 1200, 630
S = 2
CW, CH = W * S, H * S
INK = np.array([168, 168, 164])     # soft off-white stipple (site --fg, dimmed)
PAPER = np.array([18, 18, 18])      # panel, a step above the page
BG = np.array([14, 14, 14])         # site --bg #0e0e0e
PAD, RAD = 28, 30
import os
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "public", "images", "og-scene.png")

dens = Image.new("L", (CW, CH), 0)
d = ImageDraw.Draw(dens)
def P(x, y): return (x * S, y * S)
def blob(cx, cy, r, v): d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=v)

GROUND = H - 46

# ---- low grass strip across the bottom, swelling into brush on the right
for x in range(0, W, 3):
    t = x / W
    swell = max(0, t - 0.62) / 0.38
    top = GROUND - 8 - 70 * swell ** 1.6 - random.uniform(0, 14 + 40 * swell)
    for _ in range(2):
        r = random.uniform(3, 7 + 10 * swell)
        blob(*P(x + random.uniform(-4, 4), random.uniform(top, GROUND + 10)), r * S, random.randint(150, 235))
    # grass blades
    if random.random() < 0.5:
        bx = x + random.uniform(-2, 2)
        d.line([P(bx, GROUND + 4), P(bx + random.uniform(-6, 6), top - random.uniform(0, 10))], fill=200, width=S * 2)
d.rectangle([0, (GROUND + 6) * S, CW, CH], fill=225)

# ---- tree: one tall, slightly leaning trunk; branches reach up and left
tips = []
def branch(x, y, ang, length, width, depth):
    x2 = x + math.cos(ang) * length
    y2 = y - math.sin(ang) * length
    steps = 6
    for i in range(steps):
        t0, t1 = i / steps, (i + 1) / steps
        wa = width * (1 - 0.35 * t0); wb = width * (1 - 0.35 * t1)
        ax, ay = x + (x2 - x) * t0, y + (y2 - y) * t0
        bx, by = x + (x2 - x) * t1, y + (y2 - y) * t1
        d.line([P(ax, ay), P(bx, by)], fill=215, width=int(max(1, (wa + wb) / 2) * S))
    if depth == 0:
        tips.append((x2, y2)); return
    tips.append((x2, y2))
    kids = 2 if depth > 2 else 3
    for i in range(kids):
        side = -1 if i % 2 == 0 else 1
        da = side * random.uniform(0.3, 0.6) + random.uniform(-0.1, 0.1) + 0.04  # mostly upward
        branch(x2, y2, ang + da, length * random.uniform(0.62, 0.78), width * 0.6, depth - 1)

TX = 1060
branch(TX, GROUND + 4, math.radians(96), 250, 26, 5)
# leaves: many small blobs around tips, sparser at the edges
for (x, y) in tips:
    if y > GROUND - 230:
        continue
    for _ in range(6):
        blob(*P(x + random.gauss(0, 22), y + random.gauss(0, 14)), random.uniform(10, 18) * S, 105)
    for _ in range(110):
        rr = abs(random.gauss(0, 1))
        lx = x + random.gauss(0, 30); ly = y + random.gauss(0, 20)
        blob(*P(lx, ly), random.uniform(2.5, 8) * S, int(235 - 70 * min(rr, 1.6)))

# ---- halftone: round dots on a fixed grid, sized by how much ink each cell holds
a = np.asarray(dens.filter(ImageFilter.GaussianBlur(1.6 * S)), dtype=np.float32) / 255.0
STEP = 5 * S                       # dot pitch: 5px
dots = Image.new("L", (CW, CH), 0)
dd = ImageDraw.Draw(dots)
for cy in range(STEP // 2, CH, STEP):
    for cx in range(STEP // 2, CW, STEP):
        v = float(a[cy - STEP // 2:cy + STEP // 2, cx - STEP // 2:cx + STEP // 2].mean())
        v *= 0.5 + 0.55 * random.random()          # leaf texture: neighbouring dots differ
        if v < 0.08:
            continue
        r = 0.5 * STEP * min(1.0, v ** 0.85) * 0.95
        dd.ellipse([cx - r, cy - r, cx + r, cy + r], fill=255)
img = dots.resize((W, H), Image.LANCZOS)
t = np.asarray(img, dtype=np.float32)[..., None] / 255.0
rgb = PAPER * (1 - t) + INK * t

mask = Image.new("L", (W * 2, H * 2), 0)
ImageDraw.Draw(mask).rounded_rectangle([PAD * 2, PAD * 2, (W - PAD) * 2 - 1, (H - PAD) * 2 - 1], RAD * 2, fill=255)
mask = mask.resize((W, H), Image.LANCZOS)
m = np.asarray(mask, dtype=np.float32)[..., None] / 255.0
out = BG * (1 - m) + rgb * m
final = Image.fromarray(out.astype(np.uint8))
# hairline panel border, like the site's cards
bd = Image.new("RGBA", (W * 2, H * 2), (0, 0, 0, 0))
ImageDraw.Draw(bd).rounded_rectangle([PAD * 2, PAD * 2, (W - PAD) * 2 - 1, (H - PAD) * 2 - 1], RAD * 2,
                                     outline=(237, 237, 237, 34), width=2)
final = Image.alpha_composite(final.convert("RGBA"), bd.resize((W, H), Image.LANCZOS)).convert("RGB")
final.save(OUT, optimize=True)
print("ok", OUT)
