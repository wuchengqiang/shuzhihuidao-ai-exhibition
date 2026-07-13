"""Extract reproducible website assets from the supplied PDF files.

Run with the bundled Codex Python runtime, which provides pypdf and Pillow.
The mappings use PDF file page numbers (1-based), not the printed spread numbers.
"""

from pathlib import Path

from PIL import Image
from pypdf import PdfReader


ROOT = Path(__file__).resolve().parents[1]
COMPANY_PDF = ROOT / "materials/pdf/数字慧道公司画册.pdf"
PLATFORM_PDF = ROOT / "materials/pdf/（已压缩）修远苍擎AI展览展示云平台-电子版手册.pdf"
PUBLIC = ROOT / "public/assets"
SOURCE = ROOT / "materials/extracted"

CASE_ASSETS = {
    "luzhou-discipline-education": {"page": 7, "images": {"main": 2, "detail-01": 0, "detail-02": 1}},
    "wusheng-silk-museum": {"page": 12, "images": {"main": 2, "detail-01": 0, "detail-02": 3}},
    "chongqing-finance-museum": {"page": 15, "images": {"main": 6, "detail-01": 7, "detail-02": 5}},
    "aerospace-science-museum": {"page": 21, "images": {"main": 7, "detail-01": 4, "detail-02": 5}},
    "huijin-water-digital-hall": {"page": 23, "images": {"main": 2, "detail-01": 0, "detail-02": 1}},
    "chengdu-normal-university-history": {"page": 31, "images": {"main": 3, "detail-01": 0, "detail-02": 2}},
    "tianfuyuan-environment-space": {"page": 38, "images": {"main": 4, "detail-01": 0, "detail-02": 1}},
}

PLATFORM_ASSETS = {
    "ai-display": {"page": 11, "image": 17},
    "ai-data": {"page": 14, "image": 4},
    "ai-device": {"page": 16, "image": 0},
}

QUALIFICATION_ASSETS = {
    "qualification-01": {"page": 4, "image": 3, "header_ratio": 0.32},
    "qualification-02": {"page": 4, "image": 4, "header_ratio": 0.32},
    "qualification-03": {"page": 4, "image": 2, "header_ratio": 0.54},
    "qualification-04": {"page": 4, "image": 1, "header_ratio": 0.54},
}


def rgb(image: Image.Image) -> Image.Image:
    return image if image.mode == "RGB" else image.convert("RGB")


def resized(image: Image.Image, width: int) -> Image.Image:
    width = min(width, image.width)
    height = round(image.height * width / image.width)
    return image.resize((width, height), Image.Resampling.LANCZOS)


def save_source(image: Image.Image, path: Path) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    rgb(image).save(path, "JPEG", quality=96, subsampling=0, optimize=True)


def save_webp(image: Image.Image, path: Path, width: int) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    resized(rgb(image), width).save(path, "WEBP", quality=84, method=6)


def extract_cases(reader: PdfReader) -> None:
    for slug, spec in CASE_ASSETS.items():
        page = reader.pages[spec["page"] - 1]
        folder = PUBLIC / "cases" / slug
        for role, image_index in spec["images"].items():
            image = page.images[image_index].image
            save_source(image, SOURCE / "cases" / slug / f"source-p{spec['page']}-image{image_index}.jpg")
            if role == "main":
                save_webp(image, folder / "main-768.webp", 768)
                save_webp(image, folder / "main-1166.webp", 1166)
            else:
                save_webp(image, folder / f"{role}-640.webp", 640)


def extract_platform(reader: PdfReader) -> None:
    folder = PUBLIC / "platform"
    for name, spec in PLATFORM_ASSETS.items():
        image = reader.pages[spec["page"] - 1].images[spec["image"]].image
        save_source(image, SOURCE / "platform" / f"source-p{spec['page']}-image{spec['image']}.jpg")
        save_webp(image, folder / f"{name}.webp", 900)


def extract_qualifications(reader: PdfReader) -> None:
    folder = PUBLIC / "qualifications"
    for name, spec in QUALIFICATION_ASSETS.items():
        image = reader.pages[spec["page"] - 1].images[spec["image"]].image
        save_source(image, SOURCE / "qualifications" / f"source-p{spec['page']}-image{spec['image']}.jpg")
        header = rgb(image).crop((0, 0, image.width, round(image.height * spec["header_ratio"])))
        save_webp(header, folder / f"{name}.webp", 480)


def main() -> None:
    company = PdfReader(COMPANY_PDF)
    platform = PdfReader(PLATFORM_PDF)
    extract_cases(company)
    extract_platform(platform)
    extract_qualifications(company)
    print("PDF assets extracted to public/assets")


if __name__ == "__main__":
    main()
