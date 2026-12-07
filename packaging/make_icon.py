#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Generate the ROTK3 HD-2D app icon.

Placeholder art: a gold seal (三國) on an ink-black lacquer background.
If a real asset exists under assets/hd2d/ (appicon.png / icon.png / seal.png /
title_bg.jpg / title.png) it is used as the base art instead, center-cropped to
a square and given the same gold frame.

Usage:
  python3 make_icon.py --iconset build/AppIcon.iconset [--assets DIR] [--source FILE]
  python3 make_icon.py --android-res app/src/main/res [--assets DIR] [--source FILE]
"""
import argparse
import math
import os
import random
import sys

from PIL import Image, ImageDraw, ImageFilter, ImageFont

SIZE = 1024
GOLD = (216, 178, 90, 255)
GOLD_LIGHT = (245, 226, 168, 255)
GOLD_DEEP = (154, 111, 34, 255)
INK = (11, 12, 16, 255)
INK_WARM = (35, 30, 22, 255)
CINNABAR = (142, 36, 36, 255)

FONT_CANDIDATES = [
    ("/System/Library/Fonts/Supplemental/Songti.ttc", range(0, 12)),
    ("/System/Library/Fonts/STHeiti Medium.ttc", range(0, 6)),
    ("/System/Library/Fonts/Hiragino Sans GB.ttc", range(0, 6)),
    ("/System/Library/Fonts/PingFang.ttc", range(0, 12)),
    ("/System/Library/Fonts/Supplemental/Songti.ttf", [0]),
]


def _font_has_glyphs(font, chars):
    """Return True only if every character has a real glyph in this font face."""
    for ch in chars:
        try:
            mask = font.getmask(ch)
            if mask.getbbox() is None:
                return False
        except Exception:
            return False
    return True


def find_cjk_font(size, chars="三國志列傳"):
    for path, indices in FONT_CANDIDATES:
        if not os.path.exists(path):
            continue
        for idx in indices:
            try:
                font = ImageFont.truetype(path, size=size, index=idx)
            except Exception:
                continue
            if _font_has_glyphs(font, chars):
                return font
    return None


def vertical_gradient(size, top, bottom):
    img = Image.new("RGBA", (1, size[1]))
    px = img.load()
    for y in range(size[1]):
        t = y / max(1, size[1] - 1)
        px[0, y] = tuple(int(top[i] + (bottom[i] - top[i]) * t) for i in range(4))
    return img.resize(size, Image.BILINEAR)


def radial_glow(size, color, radius_ratio=0.72, strength=170):
    w, h = size
    glow = Image.new("L", (w, h), 0)
    draw = ImageDraw.Draw(glow)
    cx, cy = w // 2, h // 2
    max_r = int(min(w, h) * radius_ratio)
    steps = 110
    for i in range(steps, 0, -1):
        t = i / steps
        r = int(max_r * t)
        alpha = int(strength * (1 - t) ** 2.2)
        draw.ellipse([cx - r, cy - r, cx + r, cy + r], fill=alpha)
    glow = glow.filter(ImageFilter.GaussianBlur(w * 0.03))
    layer = Image.new("RGBA", (w, h), color[:3] + (0,))
    layer.putalpha(glow)
    return layer


def rounded_rect(draw, box, radius, **kwargs):
    draw.rounded_rectangle(box, radius=radius, **kwargs)


def draw_gold_frame(img):
    w, h = img.size
    layer = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    inset = int(w * 0.055)
    rounded_rect(d, (inset, inset, w - inset, h - inset), int(w * 0.17),
                 outline=GOLD, width=max(2, int(w * 0.008)))
    inset2 = int(w * 0.085)
    rounded_rect(d, (inset2, inset2, w - inset2, h - inset2), int(w * 0.15),
                 outline=(GOLD_DEEP[0], GOLD_DEEP[1], GOLD_DEEP[2], 170), width=max(1, int(w * 0.0035)))
    # corner studs
    r = int(w * 0.018)
    for cx, cy in [(inset, inset), (w - inset, inset), (inset, h - inset), (w - inset, h - inset)]:
        d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=GOLD)
    img.alpha_composite(layer)


def draw_placeholder_icon(size):
    w = h = size
    bg = Image.new("RGBA", (w, h), INK)
    warm = radial_glow((w, h), (120, 92, 42), radius_ratio=0.8, strength=190)
    bg.alpha_composite(warm)
    bg.alpha_composite(radial_glow((w, h), (52, 42, 26), radius_ratio=1.05, strength=120))

    rng = random.Random(20260101)
    dust = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    dd = ImageDraw.Draw(dust)
    for _ in range(140):
        x = rng.uniform(0, w)
        y = rng.uniform(0, h)
        r = rng.uniform(0.8, 3.4)
        a = int(rng.uniform(8, 60))
        dd.ellipse([x - r, y - r, x + r, y + r], fill=(232, 201, 122, a))
    bg.alpha_composite(dust.filter(ImageFilter.GaussianBlur(w * 0.006)))

    seal_w = int(w * 0.60)
    seal_box = ((w - seal_w) // 2, int(h * 0.20), (w + seal_w) // 2, int(h * 0.80))
    seal_h = seal_box[3] - seal_box[1]
    seal = Image.new("RGBA", (seal_w, seal_h), (0, 0, 0, 0))
    seal.alpha_composite(vertical_gradient((seal_w, seal_h), (240, 210, 142, 255), (176, 128, 46, 255)))
    # clip the gold plate to a rounded square (corners must stay transparent)
    seal_radius = int(w * 0.07)
    seal_mask = Image.new("L", (seal_w, seal_h), 0)
    ImageDraw.Draw(seal_mask).rounded_rectangle([0, 0, seal_w - 1, seal_h - 1], radius=seal_radius, fill=255)
    seal.putalpha(seal_mask)
    sd = ImageDraw.Draw(seal)
    border = max(2, int(w * 0.014))
    sd.rounded_rectangle([border // 2, border // 2, seal_w - 1 - border // 2, seal_h - 1 - border // 2],
                         radius=seal_radius, outline=(26, 19, 7, 235), width=border)
    # inner hairline
    pad = int(w * 0.026)
    sd.rounded_rectangle([pad, pad, seal_w - pad, seal_h - pad], radius=int(w * 0.055),
                         outline=(26, 19, 7, 130), width=max(1, int(w * 0.005)))
    # roughness: a few ink flecks inside the seal
    for _ in range(70):
        x = rng.uniform(pad, seal_w - pad)
        y = rng.uniform(pad, seal_h - pad)
        r = rng.uniform(0.6, 2.2)
        sd.ellipse([x - r, y - r, x + r, y + r], fill=(26, 19, 7, rng.randint(10, 34)))
    bg.alpha_composite(seal, seal_box[:2])

    # two vertical characters 三 / 國
    font_size = int(w * 0.255)
    font = find_cjk_font(font_size)
    if font is None:
        # last resort: no CJK font -> simple seal glyph marks
        d = ImageDraw.Draw(bg)
        for i in range(2):
            cy = h * 0.36 + i * h * 0.27
            d.line([w * 0.38, cy, w * 0.62, cy], fill=(26, 19, 7, 235), width=int(w * 0.012))
    else:
        glyphs = "三國"
        heights = []
        widths = []
        for ch in glyphs:
            box = font.getbbox(ch)
            widths.append(box[2] - box[0])
            heights.append(box[3] - box[1])
        line_gap = int(w * 0.035)
        total_h = sum(heights) + line_gap
        top = (h - total_h) // 2 - int(w * 0.01)
        text_layer = Image.new("RGBA", (w, h), (0, 0, 0, 0))
        td = ImageDraw.Draw(text_layer)
        y = top
        for ch, gh in zip(glyphs, heights):
            box = font.getbbox(ch)
            gw = box[2] - box[0]
            x = (w - gw) // 2 - box[0]
            td.text((x, y - box[1]), ch, font=font, fill=(26, 19, 7, 255))
            y += gh + line_gap
        bg.alpha_composite(text_layer)

    draw_gold_frame(bg)
    return bg


def load_source_icon(assets_dir, source_file):
    candidates = []
    if source_file:
        candidates.append(source_file)
    if assets_dir:
        for name in ("appicon.png", "icon.png", "seal.png", "seal.jpg", "title_bg.jpg", "title_bg.png",
                     "title.png", "title.jpg"):
            candidates.append(os.path.join(assets_dir, name))
    for path in candidates:
        if path and os.path.isfile(path):
            try:
                src = Image.open(path).convert("RGB")
            except Exception as exc:
                print("[icon] skip unreadable source %s: %s" % (path, exc), file=sys.stderr)
                continue
            w, h = src.size
            side = min(w, h)
            left = (w - side) // 2
            top = (h - side) // 2
            src = src.crop((left, top, left + side, top + side)).resize((SIZE, SIZE), Image.LANCZOS)
            base = src.convert("RGBA")
            # darken edges slightly so the gold frame reads clearly
            shade = radial_glow((SIZE, SIZE), (0, 0, 0), radius_ratio=1.0, strength=120)
            base.alpha_composite(shade)
            draw_gold_frame(base)
            print("[icon] using source artwork: %s" % path)
            return base
    return None


def write_iconset(base, out_dir):
    os.makedirs(out_dir, exist_ok=True)
    specs = [
        ("icon_16x16.png", 16), ("icon_16x16@2x.png", 32),
        ("icon_32x32.png", 32), ("icon_32x32@2x.png", 64),
        ("icon_128x128.png", 128), ("icon_128x128@2x.png", 256),
        ("icon_256x256.png", 256), ("icon_256x256@2x.png", 512),
        ("icon_512x512.png", 512), ("icon_512x512@2x.png", 1024),
    ]
    for name, px in specs:
        base.resize((px, px), Image.LANCZOS).save(os.path.join(out_dir, name), "PNG")
    print("[icon] wrote iconset: %s" % out_dir)


def write_android(base, res_dir):
    specs = [("mipmap-mdpi", 48), ("mipmap-hdpi", 72), ("mipmap-xhdpi", 96),
             ("mipmap-xxhdpi", 144), ("mipmap-xxxhdpi", 192)]
    for folder, px in specs:
        d = os.path.join(res_dir, folder)
        os.makedirs(d, exist_ok=True)
        icon = base.resize((px, px), Image.LANCZOS)
        icon.save(os.path.join(d, "ic_launcher.png"), "PNG")
        # circular variant
        mask = Image.new("L", (px, px), 0)
        ImageDraw.Draw(mask).ellipse([0, 0, px - 1, px - 1], fill=255)
        round_icon = Image.new("RGBA", (px, px), (0, 0, 0, 0))
        round_icon.paste(icon, (0, 0), mask)
        round_icon.save(os.path.join(d, "ic_launcher_round.png"), "PNG")
    print("[icon] wrote Android mipmaps: %s" % res_dir)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--iconset", help="Output .iconset directory (macOS)")
    ap.add_argument("--android-res", help="Android res/ directory")
    ap.add_argument("--assets", default="", help="Directory with real icon/title artwork")
    ap.add_argument("--source", default="", help="Explicit source image")
    args = ap.parse_args()
    if not args.iconset and not args.android_res:
        ap.error("provide --iconset and/or --android-res")

    os.environ.setdefault("PYTHONHASHSEED", "0")
    base = load_source_icon(args.assets, args.source)
    if base is None:
        base = draw_placeholder_icon(SIZE)
        print("[icon] no source artwork found; generated placeholder seal icon")
    if args.iconset:
        write_iconset(base, args.iconset)
    if args.android_res:
        write_android(base, args.android_res)


if __name__ == "__main__":
    main()
