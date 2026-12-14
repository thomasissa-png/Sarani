"""Builds the "-sony" variants of the TEOS captures for the TikTok case-study PDF.

The TEOS software supports a custom customer logo (confirmed by Thomas), so the
TEOS logo is masked with the surrounding background colour and replaced by a
white Sony logo. Any other visible "TEOS" text is removed. Originals are kept.

Usage: python3 scripts/prepare-teos-sony-captures.py
"""
from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "docs/pm/tiktok-case-studies/assets/teos"
SONY = ROOT / "public/client-logo-sony.png"


def white_sony(width: int) -> Image.Image:
    """Sony logo, trimmed, recoloured white, resized to `width` (ratio kept)."""
    logo = Image.open(SONY).convert("RGBA")
    logo = logo.crop(logo.split()[3].getbbox())
    alpha = logo.split()[3]
    white = Image.new("RGBA", logo.size, (255, 255, 255, 0))
    white.putalpha(alpha)
    height = round(logo.height * width / logo.width)
    return white.resize((width, height), Image.LANCZOS)


def mask_rows(img: Image.Image, box: tuple[int, int, int, int]) -> None:
    """Fill `box` row by row with a linear blend between the pixels just
    left and right of it, so gradients in the background stay continuous."""
    x0, y0, x1, y1 = box
    a = np.asarray(img).astype(float)
    for y in range(y0, y1):
        left, right = a[y, x0 - 2], a[y, x1 + 1]
        t = np.linspace(0, 1, x1 - x0)[:, None]
        a[y, x0:x1] = left * (1 - t) + right * t
    img.paste(Image.fromarray(a.round().astype("uint8")))


def fill(img: Image.Image, box: tuple[int, int, int, int], rgb: tuple[int, int, int]) -> None:
    img.paste(Image.new("RGB", (box[2] - box[0], box[3] - box[1]), rgb), box[:2])


def place(img: Image.Image, logo: Image.Image, left: int, centre_y: int) -> None:
    img.paste(logo, (left, round(centre_y - logo.height / 2)), logo)


def portal(name: str, extra=None) -> None:
    """Desktop portal captures (2400 px wide): TEOS logo at x 34-159, y 46-84."""
    img = Image.open(SRC / f"{name}.jpg").convert("RGB")
    mask_rows(img, (26, 38, 172, 94))
    place(img, white_sony(140), 34, 65)
    if extra:
        extra(img)
    img.save(SRC / f"{name}-sony.jpg", quality=92)
    print("saved", f"{name}-sony.jpg")


def av_devices_extra(img: Image.Image) -> None:
    # Last table row ("Sony TEOS-Book"): removed, same colour as the page background.
    fill(img, (410, 724, 2365, 782), (248, 248, 248))


portal("teos-av-devices", av_devices_extra)
portal("teos-automation")
portal("teos-signage-edit")

# Room statistics (900 px wide): sidebar logo + banner sentence ending "in TEOS"
# + "Latest events" table listing "TEOS Manage" (cropped out).
img = Image.open(SRC / "teos-room-statistics.jpg").convert("RGB")
img = img.crop((0, 0, img.width, 850))
mask_rows(img, (8, 12, 66, 37))
place(img, white_sony(54), 12, 24)
mask_rows(img, (166, 79, 878, 95))
# Timeframe field shows "01/10/2020 - 31/12/2020": emptied (no 2020 on the page).
mask_rows(img, (404, 121, 508, 136))
img.save(SRC / "teos-room-statistics-sony.jpg", quality=92)
print("saved teos-room-statistics-sony.jpg")

# Mobile login (900 px wide): "TEOS Lite" logo on the black top band.
img = Image.open(SRC / "teos-lite-mobile-login.jpg").convert("RGB")
band = tuple(int(v) for v in np.asarray(img)[95, 100])
fill(img, (280, 96, 612, 190), band)
logo = white_sony(250)
place(img, logo, round(450 - logo.width / 2), 141)
img.save(SRC / "teos-lite-mobile-login-sony.jpg", quality=92)
print("saved teos-lite-mobile-login-sony.jpg", "band", band)
