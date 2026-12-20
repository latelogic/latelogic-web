"""Cut the three footer sloths out of ChatGPT's sheet (sloth-trio-chatgpt.png, white background).

Background = near-white, near-neutral pixels connected to the image border (the cream paws and face
are warmer, (254,250,237), so they survive). The foreground is eroded by 1px and feathered so no white
rim shows on the dark footer. Writes design/footer-sloths/<name>.png; recolor.py then makes the lime
versions and publishes the one the footer uses.

Run: python3 design/footer-sloths/cutout.py
"""
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parents[2]
SRC = ROOT / "design/footer-sloths/sloth-trio-chatgpt.png"

im = Image.open(SRC).convert("RGB")
a = np.asarray(im).astype(int)
bg_like = (a.min(-1) >= 246) & ((a.max(-1) - a.min(-1)) <= 6)

mask = Image.fromarray((bg_like * 255).astype(np.uint8)).copy()  # writable copy for floodfill
for c in [(0, 0), (im.width - 1, 0), (0, im.height - 1), (im.width - 1, im.height - 1)]:
    if mask.getpixel(c) == 255:
        ImageDraw.floodfill(mask, c, 128)
bg = np.asarray(mask) == 128
# Enclosed background (e.g. between the hanging sloth's arms and the branch): any other neutral-white
# region bigger than a highlight also goes.
remaining = bg_like & ~bg
while remaining.any():
    y, x = map(int, np.argwhere(remaining)[0])
    ImageDraw.floodfill(mask, (x, y), 64)
    m = np.asarray(mask)
    region = m == 64
    if region.sum() > 150:
        bg |= region
    remaining &= ~region
    mask = Image.fromarray(np.where(region, 0, m).astype(np.uint8)).copy()
fg =Image.fromarray(((~bg) * 255).astype(np.uint8)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.6))

rgba = im.convert("RGBA")
rgba.putalpha(fg)

# Column runs found in the sheet: hanging, napping, peeking.
names = {"sloth-hang": (40, 660), "sloth-nap": (730, 1440), "sloth-peek": (1510, 2150)}
for name, (x0, x1) in names.items():
    part = rgba.crop((x0, 0, x1, im.height))
    bb = part.getchannel("A").point(lambda v: 255 if v > 16 else 0).getbbox()
    part = part.crop(bb)
    part.save(ROOT / f"design/footer-sloths/{name}.png")
    print(name, part.size)
