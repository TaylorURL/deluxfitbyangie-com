#!/usr/bin/env python3
"""Run after adding or replacing a photo. Saves smaller copies beside each source and rebuilds the size
table in src/utils/images/ImageUtility.js from what is on disk, so no photo names a size it lacks."""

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

TABLE_START = "const SOURCES = {\n"
TABLE_END = "}\n"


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
    # Only the table is replaced; the functions around it are written by hand.
    before, rest = TABLE.read_text().split(TABLE_START, 1)
    after = rest.split(TABLE_END, 1)[1]
    TABLE.write_text(before + TABLE_START + body + TABLE_END + after)
    print(f"{len(records)} source(s) resized; wrote {TABLE.relative_to(ROOT)}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
