"""Create responsive browser formats from approved concept-visual originals.

The originals in materials/generated are retained for art direction and future
retouching. This script only writes derivative AVIF, WebP and JPEG files into
public/assets/generated, which are the files served by the site.
"""

from pathlib import Path

from PIL import Image


ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "materials" / "generated"
OUTPUT = ROOT / "public" / "assets" / "generated"

ASSETS = {
    "hero-digital-guide": {
        "source": "hero-digital-guide-original.png",
        "widths": (960, 1600),
    },
    "hero-future-exhibition": {
        "source": "hero-future-exhibition-original.png",
        "widths": (960, 1600),
    },
    "platform-system": {
        "source": "platform-system-original.png",
        "widths": (960, 1600),
    },
    "digital-human-stage": {
        "source": "digital-human-stage-original.png",
        "widths": (480, 960),
    },
}


def resize(image: Image.Image, width: int) -> Image.Image:
    width = min(width, image.width)
    height = round(image.height * width / image.width)
    return image.resize((width, height), Image.Resampling.LANCZOS)


def main() -> None:
    OUTPUT.mkdir(parents=True, exist_ok=True)
    for slug, spec in ASSETS.items():
        with Image.open(SOURCE / spec["source"]) as source:
            image = source.convert("RGB")
            for width in spec["widths"]:
                output = resize(image, width)
                output.save(OUTPUT / f"{slug}-{width}.avif", "AVIF", quality=58, speed=6)
                output.save(OUTPUT / f"{slug}-{width}.webp", "WEBP", quality=84, method=6)
                output.save(
                    OUTPUT / f"{slug}-{width}.jpg",
                    "JPEG",
                    quality=88,
                    optimize=True,
                    progressive=True,
                )
    print(f"Optimized concept assets written to {OUTPUT}")


if __name__ == "__main__":
    main()
