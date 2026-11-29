"""Halftone scene for the share card: a tree, brush and a howling wolf,
stippled in blue ink on cream. Fully procedural (own artwork)."""
import math, random, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

random.seed(11); np.random.seed(11)
W, H = 1200, 630
S = 2
CW, CH = W * S, H * S
INK = np.array([58, 128, 230])
PAPER = np.array([250, 247, 239])
BG = np.array([14, 14, 14])
PAD, RAD = 28, 30
OUT = sys.argv[1] if len(sys.argv) > 1 else "Z:/Projects/Better Projects/Portfolio/public/images/og-scene.png"

dens = Image.new("L", (CW, CH), 0)
d = ImageDraw.Draw(dens)
def P(x, y): return (x * S, y * S)
def blob(cx, cy, r, v): d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=v)

GROUND = H - 46

# ---- low grass strip across the bottom, swelling into brush on the right
for x in range(0, W, 3):
    t = x / W
    swell = max(0, t - 0.74) / 0.26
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
        da = side * random.uniform(0.3, 0.6) + random.uniform(-0.1, 0.1) + 0.12  # bias left
        branch(x2, y2, ang + da, length * random.uniform(0.62, 0.78), width * 0.6, depth - 1)

TX = 1012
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

# ---- wolf: built from heavy shapes, sitting, head thrown back, howling
WX, WY, U = 742, GROUND + 2, 1.55   # paws on the ground
def wp(x, y): return P(WX + x * U, WY + y * U)
def wpoly(pts, v=250): d.polygon([wp(x, y) for x, y in pts], fill=v)
def well(cx, cy, rx, ry, v=250): d.ellipse([wp(cx - rx, cy - ry), wp(cx + rx, cy + ry)], fill=v)

well(-62, -8, 34, 9)                    # bushy tail lying on the ground
wpoly([(-92, -6), (-98, -10), (-90, -14), (-80, -12)])
well(-22, -30, 30, 30)                  # haunch
well(-12, -4, 20, 6)                    # hind paw
wpoly([(-40, -40), (-30, -62), (-8, -86), (14, -100), (32, -92), (36, -60), (34, -44), (16, -40), (0, -30), (-20, -14)])  # torso
wpoly([(6, -92), (12, -112), (24, -124), (36, -126), (44, -114), (40, -96), (36, -84), (38, -76), (32, -70)])  # neck ruff
# chest fur, jagged
wpoly([(30, -96), (42, -90), (36, -84), (44, -78), (35, -72), (41, -64), (32, -60), (34, -50), (26, -48)])
wpoly([(26, -50), (35, -50), (35, -2), (40, 0), (26, 0)])      # front leg (near)
wpoly([(15, -46), (23, -46), (23, -2), (27, 0), (15, 0)])        # front leg (far)
# head in profile, thrown back: long snout up at ~45deg, ears swept back
wpoly([(20, -122), (24, -136), (34, -146), (46, -152), (72, -174), (76, -170), (74, -166),
       (60, -156), (70, -152), (56, -136), (46, -124), (34, -114)])
wpoly([(24, -138), (10, -158), (34, -146)])                     # ear, laid back
d.ellipse([wp(41, -146), wp(44, -143)], fill=40)               # eye (lighter = gap in ink)

# ---- stipple
a = np.asarray(dens.filter(ImageFilter.GaussianBlur(1.1 * S)), dtype=np.float32) / 255.0
grain = np.asarray(Image.fromarray((np.random.rand(CH // 6, CW // 6) * 255).astype(np.uint8))
                   .resize((CW, CH), Image.BICUBIC), dtype=np.float32) / 255.0
a = np.clip(a * (0.85 + 0.3 * grain), 0, 1)
ink = (np.random.rand(CH, CW) < a ** 1.25).astype(np.float32)
img = Image.fromarray((ink * 255).astype(np.uint8)).resize((W, H), Image.LANCZOS)
t = np.asarray(img, dtype=np.float32)[..., None] / 255.0
rgb = PAPER * (1 - t) + INK * t

mask = Image.new("L", (W * 2, H * 2), 0)
ImageDraw.Draw(mask).rounded_rectangle([PAD * 2, PAD * 2, (W - PAD) * 2 - 1, (H - PAD) * 2 - 1], RAD * 2, fill=255)
mask = mask.resize((W, H), Image.LANCZOS)
m = np.asarray(mask, dtype=np.float32)[..., None] / 255.0
out = BG * (1 - m) + rgb * m
Image.fromarray(out.astype(np.uint8)).save(OUT, optimize=True)
print("ok", OUT)
