"""Pack the 16/32/48 renders of public/icon.svg into public/favicon.ico (each size drawn natively)."""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
ims = [Image.open(ROOT / f"design/favicon/icon-{s}.png").convert("RGBA") for s in (48, 32, 16)]
ims[0].save(ROOT / "public/favicon.ico", sizes=[(48, 48), (32, 32), (16, 16)], append_images=ims[1:])
ico = Image.open(ROOT / "public/favicon.ico")
print("favicon.ico sizes:", sorted(ico.info.get("sizes", [])))
