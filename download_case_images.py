import csv
import re
from pathlib import Path
from urllib.parse import urlsplit
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parent
LIMIT = 25 * 1024 * 1024

def image_extension(data):
    if data.startswith(b"\xff\xd8\xff"):
        return ".jpg"
    if data.startswith(b"\x89PNG\r\n\x1a\n"):
        return ".png"
    if data.startswith((b"GIF87a", b"GIF89a")):
        return ".gif"
    if data[:4] == b"RIFF" and data[8:12] == b"WEBP":
        return ".webp"
    raise ValueError("Response is not a supported image file")

with (ROOT / "case-image-manifest.tsv").open(
    encoding="utf-8-sig", newline=""
) as manifest:
    for row in csv.DictReader(manifest, delimiter="\t"):
        detail = row["detail_id"].strip()
        slug = row["slug"].strip()
        url = row["image_url"].strip()

        if row["status"].strip().lower() != "approved":
            print(f"HOLD  {detail}-{slug}")
            continue

        try:
            if not re.fullmatch(r"(?:0[1-9]|1[0-9]|2[0-3])\.[A-Z]", detail):
                raise ValueError("Invalid editorial detail ID")
            if not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", slug):
                raise ValueError("Invalid filename slug")
            if urlsplit(url).scheme != "https":
                raise ValueError("Expected a direct HTTPS image URL")

            folder = ROOT / "images" / "cases" / detail.split(".")[0]
            stem = f"{detail}-{slug}"
            if any(folder.glob(f"{stem}.*")):
                print(f"KEEP  {stem} (already downloaded)")
                continue

            request = Request(url, headers={"User-Agent": "BayeuxExhibition/1.0"})
            with urlopen(request, timeout=25) as response:
                data = response.read(LIMIT + 1)

            if len(data) > LIMIT:
                raise ValueError("Image exceeds the 25 MB download limit")

            destination = folder / (stem + image_extension(data))
            folder.mkdir(parents=True, exist_ok=True)
            with destination.open("xb") as image:
                image.write(data)
            print(f"SAVED {destination.relative_to(ROOT)}")

        except Exception as error:
            print(f"FAIL  {detail}-{slug}: {error}")