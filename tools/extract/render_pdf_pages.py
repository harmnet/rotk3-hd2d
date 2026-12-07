#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
把说明书 / 攻略本 PDF 渲染成 PNG，供人工阅读或 OCR。

用法:
  python3 tools/extract/render_pdf_pages.py
  python3 tools/extract/render_pdf_pages.py --pdf rom/manual_jp.pdf --out work/manual_pages --dpi 200
  python3 tools/extract/render_pdf_pages.py --pdf rom/guide_mdfan.pdf --out work/guide_pages_hi --dpi 300

依赖: PyMuPDF (fitz)
说明:
  * rom/manual_jp.pdf = 日版说明书 28 页（2 页跨页/页，扫描件）
  * rom/guide_mdfan.pdf = MDFan JP Supplement 16 攻略本 20 页（扫描件）
  * 攻略本的「武将データ一覧表」在 PDF 第 15-19 页（0-based 索引 14-18）。
"""
import argparse, os, sys

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--pdf", default="rom/manual_jp.pdf")
    ap.add_argument("--out", default="work/manual_pages")
    ap.add_argument("--dpi", type=int, default=200)
    ap.add_argument("--first", type=int, default=0)
    ap.add_argument("--last", type=int, default=-1)
    args = ap.parse_args()
    import fitz
    os.makedirs(args.out, exist_ok=True)
    doc = fitz.open(args.pdf)
    last = doc.page_count - 1 if args.last < 0 else args.last
    for i in range(args.first, min(last, doc.page_count - 1) + 1):
        page = doc[i]
        pix = page.get_pixmap(dpi=args.dpi)
        path = os.path.join(args.out, ("p%02d.png" % i) if "manual" in args.pdf else ("g%02d.png" % i))
        pix.save(path)
        print(path, pix.width, pix.height)
    print("done:", min(last, doc.page_count - 1) - args.first + 1, "pages")

if __name__ == "__main__":
    main()
