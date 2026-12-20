"""Recolour the footer sloths to the brand palette of the user's app icon (design/sloth-source.png):
mint fur -> lime #9AE93E, dark-green eye patches, mouth and "z z" -> the icon's near-black #1A1A1A.
Cream face, pink cheeks and the brown branch stay; marks floating off the body (z z, wave lines) go lime. Each pixel's colour is re-mixed from the target
palette with inverse-distance weights, so anti-aliased edges between two colours stay smooth.

Run after cutout.py: python3 design/footer-sloths/recolor.py
"""
from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
D = ROOT / "design/footer-sloths"
OUT = ROOT / "public/images/footer"

pairs = [  # (source colour in the ChatGPT art, target colour)
    ((54, 197, 118), (154, 233, 62)),   # fur
    ((40, 170, 100), (128, 205, 48)),   # fur shading (creases)
    ((12, 106, 50), (26, 26, 26)),      # eye patches, mouth, z z
    ((252, 250, 237), (252, 250, 237)), # cream face and paws
    ((243, 158, 160), (243, 158, 160)), # cheeks
    ((144, 100, 52), (144, 100, 52)),   # branch
    ((215, 200, 170), (215, 200, 170)), # paw lines
]
src = np.array([p[0] for p in pairs], float)
dst = np.array([p[1] for p in pairs], float)

for name in ["sloth-hang", "sloth-nap", "sloth-peek"]:
    im = Image.open(D / f"{name}.png").convert("RGBA")
    a = np.asarray(im).astype(float)
    rgb = a[..., :3].reshape(-1, 3)
    d = np.linalg.norm(rgb[:, None, :] - src[None, :, :], axis=2) + 1e-3
    w = 1.0 / d**4
    w /= w.sum(1, keepdims=True)
    # keep each pixel's offset from its nearest source colour (subtle texture), on top of the remix
    mixed = w @ dst
    out = np.clip(mixed, 0, 255).reshape(a.shape[0], a.shape[1], 3)
    # Marks floating outside the body (the "z z", the wave lines) would turn near-black and vanish on
    # the dark footer, so every piece except the largest (the sloth itself) is painted lime instead.
    solid = a[..., 3] > 8
    lab = np.zeros(solid.shape, int)
    sizes = []
    for y, x in zip(*np.nonzero(solid)):
        if lab[y, x]:
            continue
        n = len(sizes) + 1
        lab[y, x] = n
        stack = [(y, x)]
        count = 0
        while stack:
            cy, cx = stack.pop()
            count += 1
            for ny, nx in ((cy + 1, cx), (cy - 1, cx), (cy, cx + 1), (cy, cx - 1)):
                if 0 <= ny < solid.shape[0] and 0 <= nx < solid.shape[1] and solid[ny, nx] and not lab[ny, nx]:
                    lab[ny, nx] = n
                    stack.append((ny, nx))
        sizes.append(count)
    body = int(np.argmax(sizes)) + 1
    out[(lab > 0) & (lab != body)] = (154, 233, 62)
    res = np.dstack([out, a[..., 3]]).astype(np.uint8)
    img = Image.fromarray(res)
    img.save(D / f"{name}-lime.png")
    if name == "sloth-peek":  # the one the footer shows (the user's pick, option 3)
        # Cut at the body's flat bottom (the paw dips ~20px lower) and make the last rows solid, so the
        # sloth sits flush on the footer's bottom edge with no strip of background under it.
        arr = np.asarray(img).copy()
        lime = (np.abs(arr[..., :3].astype(int) - [154, 233, 62]).sum(-1) < 60) & (arr[..., 3] > 200)
        rows = np.nonzero(lime.sum(1) > lime.shape[1] * 0.4)[0]
        bottom = int(rows.max()) + 1
        arr = arr[:bottom]
        solid_row = arr[bottom - 6, :, 3]
        for k in range(1, 6):
            arr[bottom - k, :, 3] = np.maximum(arr[bottom - k, :, 3], solid_row)
        img = Image.fromarray(arr)
        OUT.mkdir(parents=True, exist_ok=True)
        img.save(OUT / f"{name}.webp", quality=90, method=6)
        print("  published", img.size)
    print(name, img.size)
