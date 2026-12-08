"""Generate web-sized copies of the site's images.

Run from the project root after adding or changing files in public/images:

    python scripts/optimize_media.py

Needs Pillow (pip install pillow). Writes:
  public/images/optimized/            hero and game-card images
  public/images/optimized/thumbs/     press-kit thumbnails
  public/images/optimized/previews/   screen-sized previews of large originals
  public/images/optimized/og/         1200x630 link-preview images
  public/favicon.ico, apple-touch-icon.png, icon-512.png
  src/data/pressAssetMeta.json        size, dimensions and thumbnail per asset

The originals stay untouched: they are what the press kit downloads.
Videos are measured but not re-encoded.
"""

import json
import re
from pathlib import Path

from PIL import Image

Image.MAX_IMAGE_PIXELS = None  # the key art is ~25 megapixels and is ours

ROOT = Path(__file__).resolve().parent.parent
IMAGES = ROOT / "public" / "images"
OUT = IMAGES / "optimized"
THUMBS = OUT / "thumbs"
META = ROOT / "src" / "data" / "pressAssetMeta.json"

IMAGE_EXT = {".png", ".jpg", ".jpeg", ".webp"}
VIDEO_EXT = {".mp4", ".webm", ".mov"}
THUMB_WIDTH = 640
PREVIEWS = OUT / "previews"
PREVIEW_WIDTH = 1920
PREVIEW_MIN_BYTES = 1_000_000

# (source, output name, widths, quality)
RESPONSIVE = [
    ("BowlBig/BowlBigCapsules/08-main-art.png", "hero", [960, 1920], 74),
    ("BowlBig/BowlBigCapsules/02-main-capsule.png", "card-bowl-big", [640, 1232], 80),
    ("dont-crack-game.jpg", "card-dont-crack", [640, 1232], 80),
]


# Link previews (Open Graph): (source, output name). The studio wordmark is
# transparent, so it is centred on the site's background colour instead of cropped.
OG_SIZE = (1200, 630)
OG_BACKGROUND = (28, 25, 23)
OG_COVER = [
    ("BowlBig/BowlBigCapsules/02-main-capsule.png", "bowl-big"),
    ("DontCrack/Capsule.png", "dont-crack"),
]
OG_CONTAIN = [("RayleighStudiosImage.png", "home")]
ICON_SOURCE = "RayleighStudiosLogoRound.png"


def write_og_images() -> None:
    og = OUT / "og"
    og.mkdir(parents=True, exist_ok=True)
    width, height = OG_SIZE
    for source, name in OG_COVER:
        with Image.open(IMAGES / source) as img:
            img = img.convert("RGB")
            scale = max(width / img.width, height / img.height)
            img = img.resize((round(img.width * scale), round(img.height * scale)), Image.LANCZOS)
            left, top = (img.width - width) // 2, (img.height - height) // 2
            img.crop((left, top, left + width, top + height)).save(og / f"{name}.jpg", quality=86)
    for source, name in OG_CONTAIN:
        with Image.open(IMAGES / source) as img:
            img = img.convert("RGBA")
            scale = min(width * 0.8 / img.width, height * 0.8 / img.height)
            img = img.resize((round(img.width * scale), round(img.height * scale)), Image.LANCZOS)
            canvas = Image.new("RGB", OG_SIZE, OG_BACKGROUND)
            canvas.paste(img, ((width - img.width) // 2, (height - img.height) // 2), img)
            canvas.save(og / f"{name}.jpg", quality=88)
    print(f"{og.relative_to(ROOT).as_posix()}  {len(OG_COVER) + len(OG_CONTAIN)} link previews")


def write_icons() -> None:
    public = ROOT / "public"
    with Image.open(IMAGES / ICON_SOURCE) as img:
        icon = img.convert("RGBA")
        icon.resize((512, 512), Image.LANCZOS).save(public / "icon-512.png")
        icon.resize((180, 180), Image.LANCZOS).save(public / "apple-touch-icon.png")
        icon.resize((48, 48), Image.LANCZOS).save(
            public / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)]
        )
    print("public/favicon.ico, apple-touch-icon.png, icon-512.png")


def slug(rel: Path) -> str:
    return re.sub(r"[^a-z0-9]+", "-", rel.with_suffix("").as_posix().lower()).strip("-")


def save_webp(img: Image.Image, dest: Path, width: int, quality: int) -> None:
    if img.width > width:
        height = round(img.height * width / img.width)
        img = img.resize((width, height), Image.LANCZOS)
    dest.parent.mkdir(parents=True, exist_ok=True)
    img.save(dest, "WEBP", quality=quality, method=6)


def main() -> None:
    for source, name, widths, quality in RESPONSIVE:
        with Image.open(IMAGES / source) as img:
            flat = img.convert("RGB")
            for width in widths:
                dest = OUT / f"{name}-{min(width, flat.width)}.webp"
                save_webp(flat, dest, width, quality)
                print(f"{dest.relative_to(ROOT).as_posix()}  {dest.stat().st_size // 1024} KB")

    write_og_images()
    write_icons()

    meta = {}
    for path in sorted(IMAGES.rglob("*")):
        if not path.is_file() or OUT in path.parents:
            continue
        ext = path.suffix.lower()
        rel = path.relative_to(IMAGES)
        key = "/images/" + rel.as_posix()
        if ext in IMAGE_EXT:
            with Image.open(path) as img:
                thumb = THUMBS / f"{slug(rel)}.webp"
                keep_alpha = img.mode in ("RGBA", "LA", "P")
                save_webp(img.convert("RGBA" if keep_alpha else "RGB"), thumb, THUMB_WIDTH, 78)
                meta[key] = {
                    "bytes": path.stat().st_size,
                    "width": img.width,
                    "height": img.height,
                    "thumb": "/images/" + thumb.relative_to(IMAGES).as_posix(),
                }
                # Large originals get a screen-sized copy for the in-page preview.
                if img.width > PREVIEW_WIDTH or path.stat().st_size > PREVIEW_MIN_BYTES:
                    preview = PREVIEWS / f"{slug(rel)}.webp"
                    save_webp(img.convert("RGBA" if keep_alpha else "RGB"), preview, PREVIEW_WIDTH, 82)
                    meta[key]["preview"] = "/images/" + preview.relative_to(IMAGES).as_posix()
        elif ext in VIDEO_EXT:
            meta[key] = {"bytes": path.stat().st_size}

    META.parent.mkdir(parents=True, exist_ok=True)
    META.write_text(json.dumps(meta, indent=2) + "\n", encoding="utf-8")
    print(f"{META.relative_to(ROOT).as_posix()}  {len(meta)} assets")


if __name__ == "__main__":
    main()
