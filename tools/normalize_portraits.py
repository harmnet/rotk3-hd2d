#!/usr/bin/env python3
"""把 AI 立繪統一縮到 288x384 / JPEG 82，控制包體；可重複執行（跳過已處理）。"""
import glob, os
from PIL import Image
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
paths = glob.glob(os.path.join(ROOT, 'assets/hd2d/officers/*.jpg')) + [
  os.path.join(ROOT, 'assets/hd2d', f) for f in os.listdir(os.path.join(ROOT, 'assets/hd2d')) if f.startswith('portrait_') and f.endswith('.jpg')
]
changed = 0
for p in paths:
    try:
        im = Image.open(p).convert('RGB')
        if im.width <= 320 and os.path.getsize(p) < 60000:
            continue
        w, h = im.size
        nw = 288
        nh = max(320, int(h * nw / w))
        im2 = im.resize((nw, nh), Image.LANCZOS)
        im2.save(p, quality=82, optimize=True)
        changed += 1
    except Exception as e:
        print('skip', p, e)
print('normalized', changed, 'of', len(paths))
