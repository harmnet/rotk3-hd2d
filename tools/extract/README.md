# tools/extract —— 資料提取腳本與方法說明

本目錄存放「從原版資料 → docs/data/*.json」的可重現提取腳本。所有原始檔案（ROM、PDF、截圖）都留在 `rom/` 與 `work/`，**不列入交付物**。

## 檔案

| 檔案 | 作用 | 依賴 |
|---|---|---|
| `render_pdf_pages.py` | 把 `rom/manual_jp.pdf` / `rom/guide_mdfan.pdf` 渲染成 PNG（頁碼/DPI 可調） | PyMuPDF |
| `build_officer_table.py` | 攻略本 P.15-19「武将データ一覧表」：300dpi 渲染 → 偵測表格網格 → 依 10 欄切片 → 重排成 montage（人工判讀用） | PyMuPDF, OpenCV, numpy |
| `extract_map_markers.py` | 攻略本 P.4 中國全圖：偵測 40 個城市圓形標記與 6 個村莊，輸出歸一化地圖座標 | PyMuPDF, OpenCV, numpy |
| `data_officers.py` | **人工抄錄**的 167 名武將表格 + 3 名英雄卡片 + 說明書 30 人交叉校對值 + 中文攻略補充的在野/登場資料 | 無 |
| `data_cities.py` | 40 國基礎表（編號/日文名/繁中名/假名/地域/地圖座標/村莊/樣本值/推定相鄰） | 無 |
| `build_data.py` | 合併以上資料，輸出 `docs/data/officers.json`、`cities.json`、`scenarios.json`，並印出「領地反推 vs 印刷品表記」的交叉核對報告 | 上述模組 |

## 重現步驟

```bash
cd /Users/qkzz/Desktop/rotk3_remake
python3 tools/extract/render_pdf_pages.py --pdf rom/manual_jp.pdf --out work/manual_pages --dpi 200
python3 tools/extract/render_pdf_pages.py --pdf rom/guide_mdfan.pdf --out work/guide_pages --dpi 300
python3 tools/extract/build_officer_table.py          # 產生 montage 供人工判讀
python3 tools/extract/build_officer_table.py --ocr    # 可選：附加 OCR 草稿
python3 tools/extract/extract_map_markers.py          # 核對地圖座標
python3 tools/extract/build_data.py                   # 產生 docs/data/*.json
```

## 方法與置信度

### 一手資料
1. **日版說明書** `rom/manual_jp.pdf`（28 頁，掃描件）
   - PDF 的 pdftotext 層是壞 OCR，不可用；**本項目一律用 PyMuPDF 以 200~700dpi 渲染後直接判讀**。
   - 頁碼對應：PDF 第 N 頁（0-based）＝說明書 P.2N / P.2N+1 兩頁跨頁。
   - 主要用頁：P.4-5（劇本/40 國）、P.6-7（流程/初始設定）、P.8-9（畫面/數值欄）、P.11-13（回合/內政/外交）、P.14-21（指令/國與武將狀態）、P.22-27（外交/軍事/行軍）、P.28-37（戰鬥/攻城/一騎討）、P.38-39（提示）、P.40-49（30 名武將初期值）、P.50-51（40 國地圖）。
2. **MDFan JP Supplement 16「三国志列伝 乱世の英雄たち 完全攻略」** `rom/guide_mdfan.pdf`（20 頁，掃描件，無文字層）
   - P.3-4：遊戲系統、40 國編號地圖、村莊/輸送、月份流程
   - P.5：三劇本詳解 + 各君主領地數 + 村莊功能
   - P.6-11：內政/外交/計略/軍事/人材/行軍詳細攻略（含數值、成功率因子）
   - P.12：出陣金額、5 種陣形、一騎討
   - P.13：一騎討（自動/手動）+ **戰鬥計略表（影響值/地形/成功/失敗）**
   - P.14：**劉備/曹操/孫權 完整數值卡**
   - P.15-19：**170 名武將數據一覽表**（体/武/知/徳/忠 + 三劇本所屬國）
   - P.20：封底

### 提取流程與品質控制
- **武將表**：掃描件的粗體數字 + 印刷網點會讓 tesseract/macOS Vision OCR 大量誤讀（實測直接 OCR 錯誤率高），因此改採
  「網格偵測 → 單元格切片 → 重排為高解析 montage → 人工逐行抄錄」。
  抄錄完成後與說明書 P.40-49 的 30 人重疊名單交叉校對，差異全部保留在 JSON 的 `stat_discrepancies_with_manual`。
- **地圖座標**：以顏色偵測粉紅圓形標記（城市）與藍色圓形（村），再從圓內數字判讀國編號；
  座標以攻略本插圖的繪圖區歸一化，**不是遊戲記憶體座標**。
- **劇本初始領地**：攻略本武將表的「シナリオN」欄直接給出每名武將在某劇本中所屬的君主與國編號；
  將同君主的所有國編號取聯集，即得該劇本初始領地。此反推結果與攻略本/說明書的「領地數」表交叉核對：
  - 劇本 1：7/7 完全一致（劉備1、曹操1、董卓4、袁紹1、孫堅1、劉表2、馬騰2）
  - 劇本 2：6/7 一致；馬騰反推 4 國（臨涇30/姑臧34/西都35/襄武36），攻略本記 2、說明書記 3 → 印刷品有誤
  - 劇本 3：劉備 9、孫權 11 一致；曹操反推 17 國（與**說明書**一致，攻略本記 15 → 攻略本有誤）
  → 因此 JSON 同時保存 declared（印刷品）與 derived（反推），並標注差異。

### 已知限制（不可編造，已標 null / 未確認）
- 40 國 × 3 劇本的初始數值（人口/產業值/農業比/統治度/稅率/防禦率/兵力/金/米）在兩份印刷品中**未完整刊載**，必須實機讀取。
- 9 種武器名稱/價格/補正、5 種陣形名稱/補正、計略成功率、戰鬥傷害公式、收入/收穫公式、武將成長曲線、壽命 → 均**未確認**。
- 全遊戲 257 名武將中，只有 170 名有印刷數值；其餘 87 名須從 ROM / 實機補完。
- 官方繁中版的實際界面文字需以 ROM 截圖定案（本項目以日文原文 + 中文攻略用語對照）。

### OCR 工具
本項目另附 lead 提供的 macOS Vision OCR 工具 `tools/ocr/ocr`（輸入圖片 → 輸出「x y w h  TAB 文本」，座標為 0-1 歸一化）。
適合 OCR 大段日文攻略文字（實測 g03/g04 頁效果良好）；**不適合**攻略本武將表的粗體數字格，該表以人工判讀為準。
