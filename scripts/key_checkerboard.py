#!/usr/bin/env python3
"""
Convert AI-painted FAKE checkerboard "transparency" into real PNG alpha.

Gemini/ChatGPT often render the transparency checkerboard as literal pixels
(white ~255 / grey ~202 squares) with a fully-opaque alpha channel. This
script detects that pattern and keys it out to real transparency.

Usage:
    python3 scripts/key_checkerboard.py <input.png> <output.png> [--lamp x0 y0 x1 y1]

Requires: pillow, numpy, scipy  (pip install pillow numpy scipy --break-system-packages)

Notes from the 2026-07-02 session:
- If the input already has real alpha (>5% transparent), it is passed through unchanged.
- Strict thresholds (chroma<14, lum>185, component>400px) keep the artwork safe.
  Looser thresholds EAT light pixels in figures/clothing — don't loosen globally.
- Glow-over-checker areas (e.g. lamp halos) won't key. Fix locally with --lamp box:
  inside the box alpha = clip((195 - luminance) * 4.5) — bright glow fades to
  transparent, dark hardware stays opaque.
- Grey checker tone varies: 193-205. lum>180-185 covers it.
"""
import sys
import numpy as np
from PIL import Image
from scipy import ndimage
from scipy.ndimage import gaussian_filter


def key_checkerboard(src, dst, lamp_box=None):
    im = Image.open(src)
    if im.mode == 'RGBA':
        a0 = np.array(im.getchannel('A'))
        if (a0 < 128).mean() > 0.05:
            im.save(dst)
            print(f'{src}: already has real alpha '
                  f'({round((a0 < 128).mean() * 100, 1)}% transparent) — passed through')
            return

    rgb = im.convert('RGB')
    a = np.array(rgb).astype(np.int16)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    chroma = np.maximum(np.maximum(abs(r - g), abs(g - b)), abs(r - b))
    lum = (r + g + b) / 3

    checker = (chroma < 14) & (lum > 183)
    checker = ndimage.binary_closing(checker, structure=np.ones((9, 9)))
    lbl, n = ndimage.label(checker, structure=np.ones((3, 3)))
    if n:
        sizes = ndimage.sum(checker, lbl, range(1, n + 1))
        checker = np.isin(lbl, np.where(sizes > 400)[0] + 1)
    checker = ndimage.binary_closing(checker, structure=np.ones((11, 11)))

    alpha = np.where(checker, 0.0, 255.0)

    if lamp_box:
        x0, y0, x1, y1 = lamp_box
        box_lum = lum[y0:y1, x0:x1]
        soft = np.clip((195 - box_lum) * 4.5, 0, 255)
        alpha[y0:y1, x0:x1] = np.minimum(alpha[y0:y1, x0:x1], soft)

    alpha = gaussian_filter(alpha, 1.0).clip(0, 255).astype(np.uint8)
    out = Image.fromarray(np.dstack([np.array(rgb), alpha]), 'RGBA')
    out.save(dst)
    print(f'{src} -> {dst}: {round((alpha < 128).mean() * 100, 1)}% transparent')


if __name__ == '__main__':
    args = sys.argv[1:]
    lamp = None
    if '--lamp' in args:
        i = args.index('--lamp')
        lamp = tuple(int(v) for v in args[i + 1:i + 5])
        args = args[:i]
    key_checkerboard(args[0], args[1], lamp)
