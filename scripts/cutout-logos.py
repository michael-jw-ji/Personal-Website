"""
Cuts the internship logos out of their white backgrounds for the dark site.

The sources are small (129-400px) and the page shows them about 190px wide,
so on a 2x screen they would be stretched and stair-stepped. Each one is
upscaled 4x with Lanczos first, then cut with a soft edge.

Cutting works like cutout-shuttlecock.py: only white connected to the image
border is background, so white inside a mark (Communitech's "C", the Enns
lettering) survives. Along the mark's edge, the antialiased pixels are
"un-mixed" from white (colour-to-alpha) instead of being kept or dropped, so
the edge blends into the dark page rather than leaving a light fringe.

Two marks are mostly black or navy and would vanish on the near-black page,
so their dark ink is lightened (the dark-mode version a brand would ship):
  - Algoverse: navy -> light gray; the cyan stays.
  - Enns: black -> light gray, and the white lettering inside it -> black,
    so it still reads; the gold roof stays.

Run:  python scripts/cutout-logos.py
Out:  src/assets/<name>_cutout.png
"""

from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage

ASSETS = Path(__file__).resolve().parent.parent / "src" / "assets"
SCALE = 4
LIGHT = np.array([226, 227, 233], float)  # bone, the site's body text
DARK = np.array([8, 8, 10], float)  # obsidian, the page
LOGOS = {
    "communitech_logo.png": None,
    "rogers_logo.png": None,
    "mackenzie_health_logo.jpg": None,
    # The site is light now, so every mark keeps its own colours. Set
    # "dark-to-light" / "swap" back on these two for a dark page.
    "algoverse_logo.jpeg": None,
    "brad_enns_logo.png": None,
}


def cut(src: Path, mode: str | None) -> Image.Image:
    im = Image.open(src).convert("RGB")
    im = im.resize((im.width * SCALE, im.height * SCALE), Image.LANCZOS)
    rgb = np.asarray(im, float)

    # Background: near-white regions that touch the border.
    whiteish = rgb.min(axis=2) >= 215
    labels, _ = ndimage.label(whiteish)
    border = np.unique(np.concatenate([labels[0], labels[-1], labels[:, 0], labels[:, -1]]))
    bg = np.isin(labels, border[border > 0])

    # Edge band: the few pixels of the mark next to the background.
    band = ndimage.binary_dilation(bg, iterations=2 * SCALE) & ~bg

    # Colour-to-alpha against white, in the band only.
    alpha = np.ones(rgb.shape[:2])
    alpha[bg] = 0
    a = (255 - rgb.min(axis=2)) / 255
    alpha[band] = np.clip(a[band] * 1.15, 0, 1)
    safe = np.maximum(alpha, 1e-3)[..., None]
    unmixed = np.clip(255 - (255 - rgb) / safe, 0, 255)
    out = np.where(band[..., None], unmixed, rgb)

    if mode:
        lum = out @ np.array([0.299, 0.587, 0.114])
        sat = out.max(axis=2) - out.min(axis=2)
        visible = alpha > 0
        # No saturation test: un-mixing pushes edge pixels toward pure navy,
        # so dark is enough; the cyan and gold are much lighter.
        ink = visible & (lum < 120)
        if mode == "swap":
            lettering = visible & ~band & (lum > 190) & (sat < 50)
            out[lettering] = DARK
        out[ink] = LIGHT

    rgba = np.dstack([out, alpha * 255]).round().astype(np.uint8)
    result = Image.fromarray(rgba, "RGBA")
    return result.crop(result.getchannel("A").point(lambda v: 255 if v > 8 else 0).getbbox())


for name, mode in LOGOS.items():
    im = cut(ASSETS / name, mode)
    # The page shows them at most 192x160 CSS px; 3x covers high-DPI screens.
    im.thumbnail((576, 480), Image.LANCZOS)
    out = ASSETS / (Path(name).stem + "_cutout.png")
    im.save(out, optimize=True)
    print(out.name, im.size, f"{out.stat().st_size // 1024} KB")
