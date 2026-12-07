#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
從攻略本 P.4「中国全図と各地の地名」地圖提取 40 個國家的地圖座標與 6 個村莊位置。

流程:
  1) 300dpi 渲染攻略本 PDF 第 4 頁（PDF 0-based idx=3）→ work/guide_pages/g03.png
  2) 以顏色偵測粉紅色圓形標記（城市）與藍色圓形標記（村）；
     城市圓直徑 ~51px、村圓 ~53px（2150x3038 圖上）。
  3) 對每個城市圓切片放大拼成 montage（work/guide_pages/city_nums.png），
     由人工判讀圓內數字 → CITY_ORDER 對照表（本檔內）。
  4) 以地圖繪圖區 PLOT_RECT 歸一化成 0-1000 座標，寫入 docs/data/cities.json
     （由 build_data.py 完成；本腳本可獨立輸出 JSON 供核對）。

用法:
  python3 tools/extract/extract_map_markers.py            # 印出座標表
  python3 tools/extract/extract_map_markers.py --montage  # 另存編號 montage（人工核對用）

依賴: PyMuPDF, opencv-python, numpy
"""
import os, sys, argparse, json

import cv2
import numpy as np

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."))
GUIDE = os.path.join(ROOT, "rom", "guide_mdfan.pdf")
OUTDIR = os.path.join(ROOT, "work", "guide_pages")
PAGE_IDX = 3          # 攻略本 P.4
DPI = 300
PLOT_RECT = dict(x0=156, y0=1561, x1=1346, y1=2908)   # 2024 版 2150x3038 圖上的地圖繪圖區

# 由 work/guide_pages/city_nums.png montage 人工判讀：偵測順序(按 y,x 排序) -> 國編號
# 讀法：montage 每格左上角為偵測索引，圓內數字為國編號。
CITY_ORDER = [1,34,2,3,13,35,30,4,21,36,5,22,7,14,23,24,6,31,25,15,
              16,37,9,8,26,38,27,17,18,32,11,10,19,39,28,12,20,33,40,29]


def render_page():
    import fitz
    os.makedirs(OUTDIR, exist_ok=True)
    fn = os.path.join(OUTDIR, "g03.png")
    if not os.path.exists(fn):
        doc = fitz.open(GUIDE)
        doc[PAGE_IDX].get_pixmap(dpi=DPI).save(fn)
    return fn


def detect(fn, diameter_min=45):
    im = cv2.imread(fn)
    b, g, r = im[:, :, 0].astype(int), im[:, :, 1].astype(int), im[:, :, 2].astype(int)
    mask = ((r > 170) & (r < 245) & (g > 60) & (g < 140) & (b > 120) & (b < 200)).astype(np.uint8)
    mask = cv2.morphologyEx(mask, cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8))
    n, lab, stats, cent = cv2.connectedComponentsWithStats(mask)
    cities, villages = [], []
    for i in range(1, n):
        x, y, w, h, area = stats[i]
        cx, cy = int(cent[i][0]), int(cent[i][1])
        if w > 45 and h > 45 and 1200 < area < 3000 and 0.7 < w / h < 1.4:
            cities.append((cx, cy))
    cities.sort(key=lambda t: (t[1], t[0]))
    # villages: blue circles
    bm = ((b > 150) & (g > 140) & (g < 220) & (r < 120)).astype(np.uint8)
    bm = cv2.morphologyEx(bm, cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8))
    n2, lab2, st2, ce2 = cv2.connectedComponentsWithStats(bm)
    for i in range(1, n2):
        x, y, w, h, area = st2[i]
        if 800 < area < 6000 and w > 45 and 0.7 < w / h < 1.4:
            villages.append((int(ce2[i][0]), int(ce2[i][1])))
    return im, cities, villages


def norm(px, py):
    x = round((px - PLOT_RECT["x0"]) / (PLOT_RECT["x1"] - PLOT_RECT["x0"]) * 1000)
    y = round((py - PLOT_RECT["y0"]) / (PLOT_RECT["y1"] - PLOT_RECT["y0"]) * 1000)
    return x, y


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--montage", action="store_true")
    args = ap.parse_args()
    fn = render_page()
    im, cities, villages = detect(fn)
    print("detected city markers:", len(cities), " villages:", len(villages))
    if args.montage:
        cells = []
        for idx, (cx, cy) in enumerate(cities):
            crop = cv2.resize(im[cy - 34:cy + 34, cx - 34:cx + 34], (136, 136), interpolation=cv2.INTER_CUBIC)
            cell = np.full((170, 140, 3), 255, np.uint8)
            cell[30:166, 2:138] = crop
            cv2.putText(cell, str(idx), (4, 22), cv2.FONT_HERSHEY_SIMPLEX, 0.7, (0, 0, 0), 2)
            cells.append(cell)
        rows = [np.hstack(cells[i * 8:(i + 1) * 8]) for i in range((len(cells) + 7) // 8)]
        cv2.imwrite(os.path.join(OUTDIR, "city_nums.png"), np.vstack(rows))
        print("wrote city_nums.png")
    out = []
    for idx, (cx, cy) in enumerate(cities):
        cid = CITY_ORDER[idx] if idx < len(CITY_ORDER) else None
        x, y = norm(cx, cy)
        out.append(dict(id=cid, marker_px=[cx, cy], map_pos_0_1000=[x, y]))
    out.sort(key=lambda d: (d["id"] is None, d["id"]))
    print(json.dumps(out, ensure_ascii=False, indent=1))
    print("villages 0-1000:", [norm(px, py) for px, py in villages])


if __name__ == "__main__":
    main()
