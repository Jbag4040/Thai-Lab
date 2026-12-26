#!/usr/bin/env python3
# Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved.
"""Makes every icon and launch picture from icons/source.jpg (a square picture): python3 tools/make-icons.py
After a change, raise the ?v= number of the icons in index.html and manifest.webmanifest, or devices keep the old ones."""
import os, re
from PIL import Image, ImageDraw, ImageFilter
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
at = lambda *p: os.path.join(ROOT, *p)
src = Image.open(at("icons", "source.jpg")).convert("RGB")
N = src.width
FULL = (38, 36, 986, 984)     # the whole figure, close to the edges
FACE = (212, 330, 812, 930)   # only the face: the whole figure is too small to see in a browser tab

def shrink(im, size):
    out = im.resize((size, size), Image.LANCZOS)
    return out.filter(ImageFilter.UnsharpMask(0.6, 60, 2)) if size < 256 else out

def rounded(im, share=0.22):
    s = im.width; m = Image.new("L", (s * 4, s * 4), 0)
    ImageDraw.Draw(m).rounded_rectangle((0, 0, s * 4 - 1, s * 4 - 1), s * 4 * share, fill=255)
    im = im.convert("RGBA"); im.putalpha(m.resize((s, s), Image.LANCZOS)); return im

def save(im, *p): im.save(at(*p), optimize=True)

full, face = src.crop(FULL), src.crop(FACE)
save(shrink(full, 180), "icons", "icon-180.png")             # iPhone and iPad round the corners themselves
for s in (192, 512): save(rounded(shrink(full, s)), "icons", f"icon-{s}.png")
save(rounded(shrink(full, 96)), "icons", "icon-96.png")     # on the page while it loads
for s in (32, 48): save(rounded(shrink(face, s), 0.18), "icons", f"tab-{s}.png")
# Android may cut the icon to a circle: the figure stays inside the middle 80%, on a background that goes on to the edge.
wide = 1160; pad = (wide - N) // 2
edge = Image.new("RGB", (wide, wide), src.getpixel((0, N - 1)))
edge.paste(src.crop((0, 0, 40, 40)).resize((1, 1), Image.BOX).resize((wide, wide // 2)), (0, 0))
ramp = src.crop((0, 0, 12, N)).resize((1, N), Image.BOX).resize((wide, N))
low = src.crop((0, N - 12, 12, N)).resize((1, 1), Image.BOX).resize((wide, pad + 1)); edge.paste(low, (0, wide - pad - 1))
edge.paste(ramp, (0, pad))
soft = Image.new("L", (N, N), 0); ImageDraw.Draw(soft).rectangle((60, 24, N - 60, N - 24), fill=255); soft = soft.filter(ImageFilter.GaussianBlur(20))
edge.paste(src, (pad, pad), soft)
save(shrink(edge, 512), "icons", "icon-mask-512.png")
# Launch pictures: the icon on the app's dark ground, one for each size that index.html names.
for w, h in {tuple(map(int, m)) for m in re.findall(r"splash/(\d+)x(\d+)\.png", open(at("index.html"), encoding="utf8").read())}:
    s = round(w * 0.36); page = Image.new("RGB", (w, h), "#111826"); tile = rounded(shrink(full, s))
    page.paste(tile, ((w - s) // 2, (h - s) // 2), tile); save(page, "splash", f"{w}x{h}.png")
