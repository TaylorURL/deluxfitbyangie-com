#!/usr/bin/env python3
"""Resize every raster in `public` and write the table the components read.

Run after adding or replacing a photo:

    python3 scripts/images.py

Each 1600px source is saved beside itself at the widths in `PHOTO_WIDTHS`
(or `LOGO_WIDTHS`) as `<name>-<width>.webp`. The table in
`src/utils/images/ImageUtility.js` is rebuilt from what is on disk, so no photo
can name sizes it does not have.
"""

from __future__ import annotations

import pathlib
import sys

try:
    from PIL import Image
except ImportError:  # pragma: no cover - the failure is the message
    sys.exit("Pillow is required: python3 -m pip install Pillow")

ROOT = pathlib.Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"
TABLE = ROOT / "src" / "utils" / "images" / "ImageUtility.js"
PHOTO_WIDTHS = (480, 800, 1200)
LOGO_WIDTHS = (320, 640)
ALL_WIDTHS = PHOTO_WIDTHS + LOGO_WIDTHS
QUALITY = {"photo": 76, "logo": 88}

HEADER = '''/*
 * Every image the site serves, with its size and the smaller widths it comes in,
 * so `srcset` lets a phone download a small file. `scripts/images.py` writes the
 * smaller files and this table; run it after adding a photo to `public/brand`.
 */
const SOURCES = {
'''

FOOTER = '''}

/**
 * The intrinsic box of a source, so an `img` can declare it and hold its space.
 *
 * @param {string} src - a site-absolute path under `public`
 * @returns {{ width: number, height: number } | undefined}
 */
export function imageBox(src) {
  return SOURCES[src]
}

/**
 * A `srcset` offering every variant that is smaller than the original, plus the
 * original itself at its own width.
 *
 * @param {string} src - a site-absolute path under `public`
 * @returns {string | undefined} undefined when the source has no variants, which
 *   leaves the `img` with its single `src` rather than a broken candidate list
 */
export function imageSrcSet(src) {
  const source = SOURCES[src]
  if (!source) return undefined
  const stem = src.replace(/\\.webp$/, '')
  const candidates = source.variants.map(width => `${stem}-${width}.webp ${width}w`)
  if (!candidates.length) return undefined
  return [...candidates, `${src} ${source.width}w`].join(', ')
}
'''


def is_variant(path: pathlib.Path) -> bool:
    return any(path.stem.endswith(f"-{width}") for width in ALL_WIDTHS)


def originals() -> list[pathlib.Path]:
    found = [p for p in sorted(PUBLIC.glob("brand/*.webp")) if not is_variant(p)]
    logo = PUBLIC / "deluxfit-logo.webp"
    if logo.exists():
        found.append(logo)
    return found


def main() -> int:
    records = []
    for path in originals():
        image = Image.open(path)
        kind = "logo" if "logo" in path.stem else "photo"
        widths = LOGO_WIDTHS if kind == "logo" else PHOTO_WIDTHS
        emitted = []
        for width in widths:
            if image.width <= width:
                continue
            height = round(image.height * width / image.width)
            out = path.with_name(f"{path.stem}-{width}.webp")
            image.resize((width, height), Image.LANCZOS).save(
                out, "WEBP", quality=QUALITY[kind], method=6
            )
            emitted.append(width)
        records.append(
            ("/" + path.relative_to(PUBLIC).as_posix(), image.width, image.height, emitted)
        )

    body = "".join(
        f"  '{src}': {{ width: {width}, height: {height}, variants: {variants} }},\n"
        for src, width, height, variants in records
    )
    TABLE.write_text(HEADER + body + FOOTER)
    print(f"{len(records)} source(s) resized; wrote {TABLE.relative_to(ROOT)}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
