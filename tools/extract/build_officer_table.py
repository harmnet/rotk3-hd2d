#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
攻略本「武将データ一覧表」（P.15-19 = PDF 索引 14-18）表格提取辅助脚本。

問題背景:
  攻略本為掃描件，macOS Vision / Tesseract 對其字體（粗體數字 + 網點）辨識率低，
  直接 OCR 錯誤多。故採用「網格偵測 → 切片 → 重排 montage → 人工判讀」流程：
    1) 300dpi 渲染頁面；
    2) 以長直線偵測 10 條縱線、橫線；
    3) 依 10 欄（人名/読み/体/武/知/徳/忠/シナリオ1-3）切 cell，統一縮放後
       逐列拼成 montage（每張 16-17 列）；
    4) 產出 work/guide_tables/t{頁}_a.png / t{頁}_b.png，用 read_image 直接看，
       由人工抄錄到 data_officers.py。
  此腳本可完全重現上述 montage；OCR 只作交叉檢查（見 --ocr 選項）。

用法:
  python3 tools/extract/build_officer_table.py                # 產生 montage
  python3 tools/extract/build_officer_table.py --ocr          # 另存 tesseract OCR 草稿（僅供參考）

輸出:
  work/guide_tables/pg{14..18}.png      300dpi 原始頁
  work/guide_tables/t{1..5}_{a,b}.png   切片 montage（人工判讀用）
  work/guide_tables/ocr_draft.txt       --ocr 時的 OCR 草稿
"""
import os, sys, argparse

import cv2
import numpy as np

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."))
TMP = os.path.join(ROOT, "work", "guide_tables")
PDF = os.path.join(ROOT, "rom", "guide_mdfan.pdf")

PAGES = [14, 15, 16, 17, 18]   # PDF 0-based: 攻略本 P.15-P.19
DPI = 300
COL_KEYS = ["人名", "読み", "体", "武", "知", "徳", "忠", "シナリオ1", "シナリオ2", "シナリオ3"]


def clusters(vals, gap=4):
    out = []
    for v in vals:
        if out and v - out[-1][-1] <= gap:
            out[-1].append(v)
        else:
            out.append([v])
    return [int(np.mean(c)) for c in out]


def render(pdf, idx, dpi=DPI):
    import fitz
    os.makedirs(TMP, exist_ok=True)
    fn = os.path.join(TMP, "pg%d.png" % idx)
    if not os.path.exists(fn):
        doc = fitz.open(pdf)
        doc[idx].get_pixmap(dpi=dpi).save(fn)
    return fn


def detect_grid(fn):
    im = cv2.imread(fn, cv2.IMREAD_GRAYSCALE)
    H, W = im.shape
    bw = (im < 168).astype(np.uint8)
    cs = bw.sum(axis=0)
    vs = [x for x in range(W) if cs[x] > H * 0.5]
    cols = clusters(vs)
    if len(cols) != 11:
        raise RuntimeError("vertical lines != 11: %s" % cols)
    sub = bw[:, cols[0]:cols[-1]]
    rs = sub.sum(axis=1)
    hh = [y for y in range(H) if rs[y] > sub.shape[1] * 0.85]
    rows = clusters(hh)
    # 找表格本體起點：之後的行距需接近 256px（300dpi 下每列約 255px）
    start = 1
    for i in range(len(rows) - 3):
        d1, d2 = rows[i + 1] - rows[i], rows[i + 2] - rows[i + 1]
        if 240 < d1 < 275 and 240 < d2 < 275:
            start = i
            break
    return im, cols, rows[start:]


def make_montage(im, cols, rows, out, cell_w=400, cell_h=150):
    imgs = []
    for i in range(len(rows) - 1):
        band = []
        for ci in range(10):
            b = im[rows[i]:rows[i + 1], cols[ci]:cols[ci + 1]]
            b = cv2.resize(b, (cell_w, cell_h))
            band.append(b)
            band.append(np.full((cell_h, 4), 0, np.uint8))
        imgs.append(np.hstack(band))
    mont = np.vstack(imgs)
    cv2.imwrite(out, mont)
    print("wrote", out, mont.shape, "rows=", len(rows) - 1)


def ocr_draft(montage_png, out_txt):
    """可選：用 macOS Vision OCR 工具（tools/ocr/ocr）或 tesseract 產生草稿。"""
    exe = os.path.join(ROOT, "tools", "ocr", "ocr")
    if not os.path.exists(exe):
        print("skip OCR: tools/ocr/ocr not found")
        return
    import subprocess
    r = subprocess.run([exe, montage_png], capture_output=True, text=True)
    with open(out_txt, "a", encoding="utf-8") as f:
        f.write("# %s\n%s\n" % (montage_png, r.stdout))
    print("OCR draft appended:", out_txt)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--ocr", action="store_true")
    args = ap.parse_args()
    os.makedirs(TMP, exist_ok=True)
    ocr_txt = os.path.join(TMP, "ocr_draft.txt")
    if args.ocr and os.path.exists(ocr_txt):
        os.remove(ocr_txt)
    for n, idx in enumerate(PAGES, start=1):
        fn = render(PDF, idx)
        im, cols, rows = detect_grid(fn)
        print("page idx", idx, "cols", cols, "data rows", len(rows) - 1)
        half = (len(rows) - 1 + 1) // 2 + 1
        a = os.path.join(TMP, "t%d_a.png" % n)
        b = os.path.join(TMP, "t%d_b.png" % n)
        make_montage(im, cols, rows[:half], a)
        make_montage(im, cols, rows[half - 1:], b)
        if args.ocr:
            ocr_draft(a, ocr_txt); ocr_draft(b, ocr_txt)


if __name__ == "__main__":
    main()
