"""Generate the portfolio ID textures from an optional original portrait.

Requires Pillow and qrcode. Run from the portfolio root.
"""
import argparse
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont, ImageOps
import qrcode

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("--portrait", type=Path, default=Path("public/images/profile/kairav-original.jpg"))
parser.add_argument("--regular-font", default="/System/Library/Fonts/Supplemental/Arial.ttf")
parser.add_argument("--bold-font", default="/System/Library/Fonts/Supplemental/Arial Bold.ttf")
parser.add_argument("--back-only", action="store_true", help="Update the back texture without touching the portrait.")
args = parser.parse_args()
output = Path("public/images/profile")
output.mkdir(parents=True, exist_ok=True)
ink, surface, lime, muted = "#ffffff", "#1c1c1e", "#c6f432", "#c1c1c1"

def text(draw, value, x, y, size, *, color=ink, bold=False, anchor="lt"):
    font = ImageFont.truetype(args.bold_font if bold else args.regular_font, size)
    draw.text((x, y), value, font=font, fill=color, anchor=anchor)

if not args.back_only:
    front = Image.new("RGB", (600, 860), surface)
    draw = ImageDraw.Draw(front)
    draw.rectangle((45, 83, 59, 97), fill=lime)
    text(draw, "WOXSEN UNIVERSITY", 73, 80, 24, bold=True)
    has_portrait = args.portrait.is_file()
    portrait_size = (510, 437)
    if has_portrait:
        with Image.open(args.portrait) as original:
            cropped = ImageOps.fit(ImageOps.exif_transpose(original).convert("RGB"), portrait_size, Image.Resampling.LANCZOS, centering=(0.5, 0.38))
        front.paste(cropped, (45, 130))
    else:
        draw.rectangle((45, 130, 554, 566), fill="#313135")
        draw.rectangle((63, 148, 536, 548), outline="#68686c", width=1)
        text(draw, "PORTRAIT PLACEHOLDER", 300, 347, 22, color=muted, anchor="mm")
    text(draw, "Kairav G.M.", 45, 603, 55, bold=True)
    text(draw, "Computer Science & Engineering", 45, 679, 26)
    text(draw, "Blockchain, IoT & Cybersecurity", 45, 722, 24, color=muted)
    draw.line((45, 770, 555, 770), fill="#737373", width=1)
    text(draw, "2025–2029", 45, 799, 22, color=lime, bold=True)
    text(draw, "PORTFOLIO ID", 555, 799, 19, color=muted, anchor="rt")
    name = "id-front.webp" if has_portrait else "id-front-portrait-placeholder.webp"
    front.save(output / name, "WEBP", quality=91, method=6)

back = Image.new("RGB", (600, 860), surface)
draw = ImageDraw.Draw(back)
draw.rectangle((45, 83, 59, 97), fill=lime)
text(draw, "PERSONAL PORTFOLIO", 73, 80, 23, color=muted, bold=True)
text(draw, "Kairav G.M.", 45, 141, 55, bold=True)
text(draw, "Computer Science & Engineering", 45, 220, 27)
text(draw, "Blockchain, IoT & Cybersecurity", 45, 265, 24)
text(draw, "Woxsen University", 45, 303, 24, color=muted)
qr = qrcode.QRCode(box_size=10, border=4)
qr.add_data("https://www.linkedin.com/in/kairav-murugesh-017403366/")
qr.make(fit=True)
qr_image = qr.make_image(fill_color="black", back_color="white").convert("RGB")
back.paste(qr_image, ((600 - qr_image.width) // 2, 344))
text(draw, "LinkedIn", 300, 802, 22, color=lime, anchor="mm")
back.save(output / "id-back.webp", "WEBP", lossless=True, method=6)
