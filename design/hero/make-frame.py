"""Cut the hero phone frame into an overlay with a transparent screen.

phone-frame.png is the light phone (332x719 CSS at 2x) with a white screen, the status-bar
glyphs and the Dynamic Island. The overlay keeps the bezel, the island and the home bar, and
makes the screen see-through so components/ui/HeroPhone.tsx can slide live product screens
underneath it. The island's anti-aliased edge becomes black with partial alpha, so it stays
clean over a coloured status bar.

Run: python3 design/hero/make-frame.py
"""
from collections import deque
from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
src = Image.open(ROOT / "design/hero/phone-frame.png").convert("RGBA")
a = np.array(src).astype(np.int32)
H, W = a.shape[:2]

# Clear the status-bar time and icons (the component draws its own, per product).
for x0, y0, x1, y1 in [(92, 60, 165, 98), (462, 62, 600, 98)]:
    a[y0:y1, x0:x1, :3] = 255
    a[y0:y1, x0:x1, 3] = 255

white = (a[..., :3].min(-1) >= 250) & (a[..., 3] == 255)
hole = np.zeros((H, W), bool)
q = deque([(700, W // 2)])
hole[700, W // 2] = True
while q:
    y, x = q.popleft()
    for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        ny, nx = y + dy, x + dx
        if 0 <= ny < H and 0 <= nx < W and not hole[ny, nx] and white[ny, nx]:
            hole[ny, nx] = True
            q.append((ny, nx))

out = a.copy()
out[hole, 3] = 0

# Island and home bar: dark shapes inside the screen. Re-key their soft edges as black + alpha.
for x0, y0, x1, y1 in [(220, 44, 442, 116), (210, 1380, 450, 1402)]:
    reg = out[y0:y1, x0:x1]
    keep = ~hole[y0:y1, x0:x1]
    lum = reg[..., :3].mean(-1)
    alpha = np.clip((255 - lum) / (255 - 20) * 255, 0, 255)
    solid = lum < 40
    edge = keep & ~solid
    reg[edge, 3] = alpha[edge].astype(np.int32)
    reg[edge, :3] = 0

img = Image.fromarray(out.astype(np.uint8))
img.save(ROOT / "public/images/hero/phone-frame.webp", lossless=True, method=6)
ys, xs = np.where(hole)
print("screen hole bbox (2x px):", xs.min(), xs.max(), ys.min(), ys.max())
