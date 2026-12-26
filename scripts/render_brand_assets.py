"""Render transparent logo.png, animated logo-animated.png APNG and social-card.png."""
from __future__ import annotations
import math
from pathlib import Path
import cairosvg
from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / "public" / "assets"
SVG_SOURCE = ASSETS / "brand-source.svg"
LOGO = ASSETS / "logo.png"
ANIMATED = ASSETS / "logo-animated.png"
SOCIAL = ASSETS / "social-card.png"
LOCKUP = ASSETS / "logo-lockup.png"

def get_font(size: int, bold: bool = False):
    candidates = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/liberation2/LiberationSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/liberation2/LiberationSans-Regular.ttf",
    ]
    for path in candidates:
        if Path(path).exists():
            return ImageFont.truetype(path, size)
    return ImageFont.load_default()

def render_logo() -> Image.Image:
    cairosvg.svg2png(url=str(SVG_SOURCE), write_to=str(LOGO), output_width=512, output_height=512)
    return Image.open(LOGO).convert("RGBA")

def render_apng(base: Image.Image) -> None:
    size = 512
    scale = size / 224
    mark = base.resize((size, size), Image.Resampling.LANCZOS)
    alpha = mark.getchannel("A")
    blurred = alpha.filter(ImageFilter.GaussianBlur(12 * scale))
    frames = []
    count = 12
    for index in range(count):
        phase = math.tau * index / count
        intensity = .42 + .24 * math.sin(phase)
        glow_mask = blurred.point(lambda value: int(value * intensity * .34))
        glow = Image.new("RGBA", (size, size), (22, 209, 220, 0))
        glow.putalpha(glow_mask)
        sweep_mask = Image.new("L", (size, size), 0)
        draw = ImageDraw.Draw(sweep_mask)
        x = int(-size * .25 + (size * 1.5) * (index / (count - 1)))
        draw.polygon([(x - 8 * scale, 0), (x + 5 * scale, 0), (x - 52 * scale, size), (x - 65 * scale, size)], fill=66)
        sweep_mask = sweep_mask.filter(ImageFilter.GaussianBlur(7 * scale))
        sweep_mask = ImageChops.multiply(sweep_mask, alpha)
        sheen = Image.new("RGBA", (size, size), (202, 251, 255, 0))
        sheen.putalpha(sweep_mask)
        orbit = Image.new("RGBA", (size, size), (0, 0, 0, 0))
        ox = size / 2 + 81 * scale * math.cos(phase - math.pi / 2)
        oy = size / 2 + 81 * scale * math.sin(phase - math.pi / 2)
        ImageDraw.Draw(orbit).ellipse((ox - 3 * scale, oy - 3 * scale, ox + 3 * scale, oy + 3 * scale), fill=(137, 245, 249, 205))
        orbit = orbit.filter(ImageFilter.GaussianBlur(2.2 * scale))
        frame = Image.alpha_composite(Image.alpha_composite(mark, glow), sheen)
        frames.append(Image.alpha_composite(frame, orbit))
    frames[0].save(ANIMATED, format="PNG", save_all=True, append_images=frames[1:], duration=135,
                   loop=0, disposal=2, blend=0, optimize=True, compress_level=9)

def render_lockup(base: Image.Image) -> None:
    canvas = Image.new("RGBA", (1260, 300), (0, 0, 0, 0))
    canvas.alpha_composite(base.resize((250, 250), Image.Resampling.LANCZOS), (12, 25))
    draw = ImageDraw.Draw(canvas)
    strong = get_font(88, True)
    regular = get_font(24, True)
    draw.text((292, 86), "PRAVIX", font=strong, fill=(13, 37, 59, 255), stroke_width=0)
    x = int(draw.textlength("PRAVIX", font=strong)) + 303
    draw.text((x, 86), "TECH", font=strong, fill=(17, 151, 190, 255), stroke_width=0)
    draw.text((300, 190), "BUILD  ·  CONNECT  ·  SIMPLIFY", font=regular, fill=(91, 116, 136, 255))
    canvas.save(LOCKUP, format="PNG", optimize=True, compress_level=9)

def render_social_card(base: Image.Image) -> None:
    width, height = 1200, 630
    card = Image.new("RGBA", (width, height), (248, 250, 252, 255))
    panel = Image.new("RGBA", (520, height), (7, 25, 43, 255))
    halo = Image.new("RGBA", panel.size, (0, 0, 0, 0))
    ImageDraw.Draw(halo).ellipse((55, 82, 485, 525), fill=(10, 153, 190, 92))
    panel = Image.alpha_composite(panel, halo.filter(ImageFilter.GaussianBlur(82)))
    card.alpha_composite(panel, (width - 520, 0))
    card.alpha_composite(base.resize((66, 66), Image.Resampling.LANCZOS), (70, 73))
    draw = ImageDraw.Draw(card)
    draw.text((151, 94), "PRAVIX TECH", font=get_font(23, True), fill=(16, 39, 60, 255))
    draw.text((78, 218), "Build smarter.", font=get_font(57, True), fill=(16, 39, 60, 255))
    draw.text((78, 286), "Grow with technology.", font=get_font(49, True), fill=(17, 132, 181, 255))
    draw.text((82, 394), "Websites, software and connected workflows", font=get_font(19), fill=(91, 111, 130, 255))
    draw.text((82, 426), "designed around your business.", font=get_font(19), fill=(91, 111, 130, 255))
    draw.text((82, 540), "BUILD  ·  CONNECT  ·  SIMPLIFY", font=get_font(15, True), fill=(18, 130, 168, 255))
    card.alpha_composite(base.resize((350, 350), Image.Resampling.LANCZOS), (725, 140))
    card.convert("RGB").save(SOCIAL, format="PNG", optimize=True, compress_level=9)

def main() -> None:
    if not SVG_SOURCE.exists():
        raise SystemExit(f"Missing vector brand source: {SVG_SOURCE}")
    base = render_logo()
    render_apng(base)
    render_lockup(base)
    render_social_card(base)
    if Image.open(LOGO).size != (512, 512):
        raise SystemExit("logo.png must be a 512px transparent PNG.")
    apng = Image.open(ANIMATED)
    if apng.format != "PNG" or apng.size != (512, 512) or getattr(apng, "n_frames", 1) < 8:
        raise SystemExit("logo-animated.png must be a 512px APNG with at least 8 frames.")
    if Image.open(LOCKUP).size != (1260, 300):\n        raise SystemExit("logo-lockup.png must be 1260x300.")\n    if Image.open(LOCKUP).size != (1260, 300):
        raise SystemExit("logo-lockup.png must be 1260x300.")
    if Image.open(SOCIAL).size != (1200, 630):
        raise SystemExit("social-card.png must be 1200x630.")
    for path in (LOGO, ANIMATED, LOCKUP, SOCIAL):
        print(f"{path.relative_to(ROOT)}: {path.stat().st_size} bytes")
    print(f"APNG frames: {apng.n_frames}")

if __name__ == "__main__":
    main()
