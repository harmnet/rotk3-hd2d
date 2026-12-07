# 開源說明（Open Source）

本專案是對 1991 年 SEGA MEGA DRIVE《三國志列傳 亂世群英》的非商業同人 HD-2D 重製，**與 SEGA／原作權利人無任何關聯**。

## 授權

- **程式碼**：MIT License（見根目錄 LICENSE）。
- **本專案生成的 HD-2D 美術、UI、音效程式碼、文件**：隨程式碼以 MIT 釋出；AI 生成圖像不主張原作角色設計權利。
- **原作遊戲 IP、角色、地名、原始手冊與原聲帶**：版權屬 SEGA 及相關權利人，不在本倉庫中。

## 倉庫中刻意排除的內容

為尊重原作版權，以下內容**不會上傳**：

- 原版 ROM、模擬器存檔與原版手冊（rom/）
- 原版 BGM MP3（assets/audio/bgm/）與原始音訊母帶（assets/audio/raw/）
- 原版攻略本掃描件

遊戲在缺少 BGM 檔案時會自動靜音（不影響功能）。若你合法持有原版音樂，可自行放入 assets/audio/bgm/01.mp3 ... 22.mp3 後重新建置；曲目對應見 app/src/audio.ts。

## 建置方式

需求：Node.js 18+、Python 3.10+、Pillow；macOS 另需 Xcode Command Line Tools，Android 另需 Android SDK。

~~~bash
# 1. 安裝前端建置工具
cd tools && npm install && cd ..

# 2. 建置網頁版（產出 app/app.js 與 web-dist/）
bash tools/build_dev.sh
bash tools/build_web.sh

# 3. 本機開啟
bash tools/serve.sh
# 瀏覽器打開 http://127.0.0.1:8099/app/index.html

# 4. 打包原生（可選）
bash packaging/build_all.sh
~~~

資料管線：docs/data/*.json → tools/build_appdata.py → app/src/data/game-data.json。

## 已知限制

- macOS 版為 ad-hoc 簽名、Android 版為 debug 簽名，未上架商店。
- 部分未刊載的城池初始值、公式與武將數值為考據補全（見 docs/game-rules.md）。
- AI 為啟發式；HD-2D 美術以原版截圖構圖為參考後重繪。
- 本專案僅供學習與研究，請勿用於商業用途。
