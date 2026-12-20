"""Tint the hero sloth stills to match each /careers role card (lib/careers.ts → art.src).

Fur and eye patches are re-mixed to the card's palette with inverse-distance weights, so anti-aliased
edges stay smooth; the cream face, paws and pink cheeks keep their colour.

Run: python3 design/careers/tint-sloths.py
"""
from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
HERO = ROOT / "public/images/hero"
OUT = ROOT / "public/images/careers"
OUT.mkdir(parents=True, exist_ok=True)

MINT = {"fur": (52, 194, 116), "patch": (6, 94, 46)}
YELLOW = {"fur": (252, 194, 50), "patch": (202, 92, 8)}
KEEP = [(250, 248, 240), (250, 154, 154), (236, 110, 120)]  # cream, cheeks, tongue

jobs = [
    # (output name, source still, source palette, fur target, patch target)
    ("sloth-blue", "mascot-left.webp", MINT, (79, 125, 255), (31, 69, 181)),     # Engineering card #d6e3ff
    ("sloth-pink", "mascot-right.webp", YELLOW, (238, 102, 204), (156, 0, 121)), # UI/UX card #ffe0f8
]

for name, src_file, pal, fur, patch in jobs:
    im = Image.open(HERO / src_file).convert("RGBA")
    a = np.asarray(im).astype(float)
    src = np.array([pal["fur"], pal["patch"], *KEEP], float)
    dst = np.array([fur, patch, *KEEP], float)
    rgb = a[..., :3].reshape(-1, 3)
    d = np.linalg.norm(rgb[:, None, :] - src[None, :, :], axis=2) + 1e-3
    w = 1.0 / d**4
    w /= w.sum(1, keepdims=True)
    out = np.clip(w @ dst, 0, 255).reshape(a.shape[0], a.shape[1], 3)
    img = Image.fromarray(np.dstack([out, a[..., 3]]).astype(np.uint8))
    img.save(OUT / f"{name}.webp", quality=92, method=6)
    print(name, img.size)
