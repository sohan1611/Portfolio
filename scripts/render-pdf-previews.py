"""Render the first page of each public PDF to a WebP preview.

The site is a static export with no image optimizer, so previews of the certificate and resume
PDFs are committed as images. Run this again whenever one of the PDFs below is replaced, then
update the matching width/height in src/data/portfolio.ts if the page size changed.

    pip install pymupdf pillow
    python scripts/render-pdf-previews.py
"""

from pathlib import Path

import fitz  # PyMuPDF
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent / "public"

# (source PDF, output WebP, output width in px)
PREVIEWS = [
    ("certificates/gfg-build-with-ai-certificate.pdf", "certificates/gfg-build-with-ai-certificate-preview.webp", 1600),
    ("certificates/adobe-university-hackathon-certificate.pdf", "certificates/adobe-university-hackathon-certificate-preview.webp", 1600),
    ("certificates/techzephyr-iit-bhubaneswar-agentic-ai-hackathon-digital-certificate.pdf", "certificates/techzephyr-iit-bhubaneswar-agentic-ai-hackathon-digital-certificate-preview.webp", 1600),
    ("resume/Sohan_Mandal_Resume.pdf", "resume/resume-preview.webp", 1275),
]


def render(source: Path, target: Path, width: int) -> None:
    page = fitz.open(source)[0]
    zoom = width / page.rect.width
    pixmap = page.get_pixmap(matrix=fitz.Matrix(zoom, zoom), alpha=False)
    image = Image.frombytes("RGB", (pixmap.width, pixmap.height), pixmap.samples)
    image.save(target, "WEBP", quality=82, method=6)
    print(f"{target.relative_to(ROOT)}  {image.width}x{image.height}  {target.stat().st_size // 1024} KB")


if __name__ == "__main__":
    for source, target, width in PREVIEWS:
        render(ROOT / source, ROOT / target, width)
