# 三國志列傳 HD-2D（亂世群英 重製版）

[English overview](README.en.md) · [English docs / screenshots](docs/en/README.md) · 開源程式碼：https://github.com/harmnet/rotk3-hd2d · 授權：MIT（原作 IP 屬 SEGA，非商業同人）

以 1991 年 SEGA MEGA DRIVE《三國志列傳 亂世群英》（Sangokushi Retsuden: Ransei no Eiyuutachi）為藍本的非商業同人 HD-2D 重製版。

**重製原則**：保留原版的回合結構、命令體系、戰鬥/一騎討規則與劇本資料；只重做畫面（HD-2D 手繪風地圖、城池、戰鬥場景、介面）與操作體驗（現代手勢、鍵鼠/觸屏）。原版 ROM 只作為研究與資料考據用，不隨本專案散布。

---

## 一、可執行產物

| 產物 | 路徑 | 說明 |
| --- | --- | --- |
| macOS 應用 | `dist/mac/三國志列傳 HD-2D.app`（33 MB，不進倉庫；本機以 packaging/build_all.sh 產出） | Swift + WKWebView 原生殼，universal (arm64/x86_64)，ad-hoc 簽名，可直接拖入 /Applications |
| Android APK | `dist/android/rotk3-hd2d.apk`（29 MB，SHA-256 `c538f5e4c0a6144126ef94debbda425bc91af030cd39639cb98539d16389c967`；不進倉庫） | 單 Activity WebView，minSdk 24 / targetSdk 34，debug 簽名，可直接安裝 |
| 網頁版 | `web-dist/` | 純靜態，可部署到任何靜態伺服器；本地可用 `bash tools/serve.sh` 後開 http://127.0.0.1:8099/app/；GitHub 倉庫只保留原始碼與文件，建置產物（dist/web-dist）不進版控 |

> 每次更新遊戲後執行：`bash tools/build_web.sh && bash packaging/build_all.sh` 重新產出三個平台版本。

### 安裝

**macOS**

```bash
open "dist/mac/三國志列傳 HD-2D.app"
# 或
cp -R "dist/mac/三國志列傳 HD-2D.app" /Applications/
```

未公證（ad-hoc 簽名），首次開啟若干系統可能提示「無法驗證開發者」：右鍵 → 打開，或
`xattr -dr com.apple.quarantine "dist/mac/三國志列傳 HD-2D.app"`。

**Android**

```bash
adb install -r dist/android/rotk3-hd2d.apk
# 或直接把 APK 傳到手機點擊安裝（需允許未知來源）
```

### 介面設計（v2）

以「簡潔、高級、留白、善用插畫」為原則重做 UI：主畫面只留四個關鍵資源與一條統一進度，左側為三張細長命令卡，右側城池面板以地區插畫作橫幅、三個大數字＋三條細進度＋武將頭像卡；新遊戲設定用頭像卡＋右側君主大立繪預覽；城池詳情為全寬插畫頭圖＋分頁；命令對話框改四步圓點與奏折確認頁；戰鬥/一騎討的 HUD 半透明收窄、戰報改抽屜；手機橫屏 844×390 使用圖示命令條與底部城池抽屜。系統彈窗沿用舊風格（金色框）。

### 武將與頭像

- 共 **337 名**武將：原攻略本 170 名 + 考據擴充 160 名 + 7 名 NPC 君主；三劇本分別為 189 年 130 人 / 200 年 181 人 / 215 年 172 人（每城上限 10 人）。
- **每名武將都有 HD-2D AI 立繪**（共 344 張映射，含備用），統一 288×384 JPEG；由名將單人立繪 + 批量六宮格生成，再逐張切片對應姓名。
- 立繪會出現在主畫面城池武將卡、城池詳情、武將名冊（每頁 24 名/可搜尋）、武將詳情、戰鬥主將卡與設定頁君主卡；背景載入不阻塞開機。
- 武將資料含體力/武力/知力/徳/忠誠、三劇本歸屬、所在城池與外觀描述（docs/data/officers_extra.json）。

### 操作方式（滑鼠／鍵盤／手柄）

**滑鼠**
- 左鍵：點擊按鈕、城池、武將、命令
- 雙擊城池：直接進入城池詳情
- 拖曳地圖：平移視角；滾輪：縮放地圖
- 右鍵：返回上一層／關閉面板（等同 Esc）

**鍵盤**：Esc 返回、Enter 確認、方向鍵選單移動（標題／設定）。

**手柄**：十字鍵／左搖桿移動焦點、A 確認、B 返回、X 日誌、Y 名冊、LB/RB 分頁、Start 系統選單、Select 說明。

### 字體大小

整體 UI 字級已放大約 **1.8 倍**（三輪調整）：原本 8–10px 的小字提升到 14–16px，按鈕文字統一提升到 18–24px（主要命令按鈕 20–23px），標題 22–32px；命令卡、城池面板、武將卡、名冊、對話框、戰鬥指令同步調整，地圖城池標籤由 13px 提升到 19px。桌面 1440×900 與手機橫屏 844×390 均已重新排版驗證，無水平溢出。

> 若使用觸控板點擊無反應，請確保安裝的是本版：先前全螢幕轉場層會攔截真實滑鼠/觸控板事件，已於本版修復（合成 click 測試不會經過命中測試，因此先前未發現）。

### 遊戲手柄支援

支援藍牙／USB 標準遊戲手柄（Xbox、PlayStation、Switch Pro 等），三平台各自接入：

| 平台 | 接入方式 |
| --- | --- |
| 網頁版（Chrome／Edge／Safari） | Gamepad API，連線後自動偵測 |
| macOS App | GameController 框架原生橋接（不依賴 WKWebView 是否支援 Gamepad API） |
| Android App | 原生 KeyEvent／MotionEvent 橋接（D-pad、按鍵、左搖桿/十字軸） |

按鍵對應：

| 手柄 | 功能 |
| --- | --- |
| 十字鍵／左搖桿 | 移動焦點（金框標示） |
| A | 確認／點擊目前焦點 |
| B | 返回／關閉面板；戰鬥中撤退 |
| X | 日誌／戰報 |
| Y | 武將名冊 |
| LB／RB | 切換分頁、名冊翻頁、城池分頁 |
| Start | 系統選單（☰） |
| Select | 操作說明 |

連線成功後左下角會顯示手柄名稱，畫面焦點以金色外框標示；滑鼠／觸屏操作可與手柄並用。

### 自訂武將 / 自訂君主

主選單與新遊戲設定頁皆有「自訂武將」入口：
- 可建立多達數十名自訂武將：姓名、性別、年齡段、體力／武力／知力／徳、臉型／鬍型／冠帽／甲冑／袍色／刀疤眼罩、生平描述，左側即時頭像預覽。
- **頭像可選**：可從 344 張遊戲內 AI 武將立繪中挑選（支援姓名搜尋、分頁），或保留自動生成的漢風剪影；選擇會即時套用到編輯器預覽、君主選擇卡、城池武將卡、武將詳情與戰鬥介面，存讀檔亦會保留。
- 自訂武將可勾選「加入本局」（作為部下，上限 9 名），或勾選「可作為君主」後在設定頁選為君主；自訂君主可選擇劇本中的空城「起家」（無空城時以奪城起家）。
- 自訂武將頭像走同一套漢風程序化繪製（深色剪影、勢力色、姓名直排），即時預覽與遊戲內一致。
- 資料存於瀏覽器 localStorage，可重複使用；存讀檔會保留自訂武將外觀。

### 電腦難度

設定頁難度可選 初級／中級／高級／**自訂**：
- 自訂彈窗可調 AI 侵略性（0–100）、AI 經濟（60–180%）、AI 戰力（80–130%）、計略抗性（50–200%）、AI 初始資源（50–200%）。
- 參數會影響 AI 出兵意願、每月收入、戰場戰力、玩家計略成功率與 AI 開局資源；遊戲中「系統→設定」會顯示目前難度與參數。

### 音量

全部遊戲音量設為 **100%**（WebAudio master gain 1.0；BGM 以原曲混音 55–65% 播放，SFX 90%，兼顧平衡避免破音）。如需調整可修改 `app/src/audio.ts` 的 `MASTER_GAIN`、`MUSIC_GAIN`。

### 已驗證

- macOS：`codesign --verify --deep --strict` 通過（ad-hoc）；實際啟動並顯示標題畫面（見 `docs/screenshots/`）。
- Android：`apksigner verify` 通過、`aapt dump badging` 包名/標籤/minSdk/targetSdk 正確、`zipalign` OK；APK 內含 62 個 web 資源（HTML/JS/CSS/HD-2D 美術/22 首原版 BGM）。
- 引擎：Node 冒煙測試（開局→19 命令→行軍→野戰/攻城→一騎討→停戰/佔城→月份推進→存檔序列化）與 8 年（96 回合）自動對局 soak test 均通過。
- 畫面：標題／劇本設定／主地圖 HUD／城池／命令流程／攻城戰／一騎討／結局／手機橫屏皆有截圖，見 `docs/screenshots/`。
- 完整測試矩陣與結果見 [docs/verification.md](docs/verification.md)（引擎測試、CDP 端到端流程、存讀檔、結局、手機版面、打包產物驗證）。

## 截圖

| | |
|---|---|
| ![標題](docs/screenshots/01_title.png) | ![劇本設定](docs/screenshots/02_setup.png) |
| ![主地圖](docs/screenshots/03_main_map.png) | ![城池](docs/screenshots/04_city.png) |
| ![攻城戰](docs/screenshots/05_battle_siege.png) | ![一騎討](docs/screenshots/06_duel.png) |
| ![命令](docs/screenshots/08_command.png) | ![手機](docs/screenshots/07_mobile_title.png) |
| ![結局](docs/screenshots/10_ending.png) | ![手機設定](docs/screenshots/11_mobile_setup.png) |
| ![自訂武將](docs/screenshots/13_custom_editor.png) | ![武將名冊](docs/screenshots/14_roster.png) |
| ![自訂難度](docs/screenshots/15_custom_difficulty.png) | ![自訂君主](docs/screenshots/16_custom_ruler.png) |
| ![頭像選擇](docs/screenshots/17_portrait_picker.png) | ![武將頭像](docs/screenshots/14_roster.png) |
| ![手柄操作（主畫面）](docs/screenshots/18_gamepad_main.png) | ![手柄操作（戰鬥）](docs/screenshots/19_gamepad_battle.png) |
| ![放大文字主畫面](docs/screenshots/21_bigtext_main.png) | ![放大文字戰鬥](docs/screenshots/22_bigtext_battle.png) |
| ![人材結果](docs/screenshots/24_talent_result.png) | ![初始資源設定](docs/screenshots/26_setup_resources.png) |
| ![手機放大文字](docs/screenshots/23_bigtext_mobile.png) | ![自訂頭像](docs/screenshots/17_portrait_picker.png) |

---

## 二、遊戲內容

### 原作機制（已按說明書/攻略本還原）

- **兩個月一回合**：奇數月＝視察情況面（內政／外交／軍事 **三選一**，每名武將每月可執行一條命令；情報不限）；偶數月＝行軍面。
- **40 座城池**：名稱、編號、攻略本插圖座標、六處村莊、三劇本初始所屬（由 170 名武將所屬國反推）。
- **三個劇本**：189 年桃園結義、200 年群星亂舞、215 年三國鼎立；可選君主與初始領地依原作。
- **完整命令表**：內政（開發／調動／情報／福利／任命／稅率／教育／運輸）、外交（同盟／計策：離間・暗殺・火計／情報／借款／還款）、軍事（徵兵／武器／情報／人材／防衛／訓練）。
- **經濟與後勤**：每年 4 月收金、10 月收米；兵糧日耗＝總兵數÷100＋武將數（行軍以 15 日結算）；徵兵 3 金/兵；訓練費＝士兵數×0.1、士氣 +3；帶兵上限＝統率力×100。
- **行軍面**：出陣選武將、攜帶軍資金與兵糧、在地圖上設定路線；接觸敵軍→野戰，抵達敵城→攻城戰，空城可直接佔領；部隊可回城歸建。
- **戰鬥**：陣形（5 種）、計略（火計／落石／止石／挑発／説得／連環／攻城）、兵力/士氣/武將能力結算、攻城奪城、俘虜與倒戈。
- **一騎討**：自動判定或手動（上/中/下段攻擊、武器影響、體力歸零死亡、敗者可能被俘）。
- **武將**：體力／武力／知力／徳／忠誠／等級／文官級／武官級／兵力／士氣／武器；單城最多 10 將（引擎限制為資料驅動）。
- **劇本目標**：佔領全部 40 城；結局依統一時的「全國狀態」分三檔（門檻為推定值）。

### 原版未公開、經設計補全的部分

原版城市初始數值、稅收/米收穫公式、部分命令的每金效果、部分計略成功率與戰鬥傷害公式在印刷資料中沒有完整刊載。本重製版：
- 以攻略本/說明書已確認的公式為準；
- 未確認的數值集中在引擎內以可調參數實現（`app/src/engine/rules.ts`、`economy.ts`），預設值按「接近原版體驗」設計並標註；
- 城池初始值按人口/等級/劇本年份建模；劉備 189 年開局城池保留原版實測值（金 8000／米 3000／民 380000／產值 30）。
- 武將 170 名（攻略本全表）＋ 12 名 NPC 君主補全，合共 182 名。

---

## 三、操作

| 操作 | 鍵鼠 | 觸屏 |
| --- | --- | --- |
| 選擇 / 確認 | 滑鼠點擊、Enter | 點擊 |
| 返回 / 取消 | Esc、右鍵 | 返回按鈕 |
| 地圖平移 | 拖曳地圖 | 單指拖曳 |
| 地圖縮放 | 滾輪 | 雙指縮放 |
| 行軍路線 | 點「畫行軍路線」後點擊加路徑，Enter/Esc 結束 | 同左（點擊加航點） |
| 查看城池 | 點擊城池／雙擊進城 | 點擊 |

主界面左側為基本命令（內政/外交/軍事/結束視察），右側為當前城池面板，底部為系統列（武將一覽、城池一覽、勢力一覽、日誌、軍報、演武預覽、存檔、設定、說明、系統）。

---

## 四、技術與目錄

```
app/                    網頁遊戲（TypeScript + DOM + Canvas/WebGL，esbuild 打包）
  src/engine/           純邏輯引擎（狀態、命令、行軍、戰鬥、一騎討、AI、經濟）
  src/render/           HD-2D 渲染器（世界地圖 WebGL 後期、戰鬥/一騎討場景）
  src/ui/               UI 畫面（標題、劇本設定、主 HUD、城市、命令、武將、戰鬥、結局…）
  src/audio.ts          原版 BGM 播放 + 程序化操作音效
  src/data/             由考據資料生成的遊戲資料
assets/hd2d/            HD-2D 美術資產（AI 文生圖，參考原版畫面構圖）
assets/audio/bgm/       原版 BGM（01–22，來源見下）
docs/                   原版考據（規則、UI 流程、資料 JSON、實作優先級）
packaging/mac|android   原生殼打包工程
tools/                  開發腳本（模擬器截圖、資料建構、OCR、CDP 截圖、建置）
```

- 前端零框架、零執行期依賴，所有資源打包成本地檔案（無網路請求）。
- 渲染：Canvas2D 場景合成 + WebGL2 全屏後期（Bloom／色調映射／暗角／顆粒／邊緣景深）。
- 存檔：localStorage（可在系統選單中存/讀檔）。
- 音訊：WebAudio 播放原版 BGM（點擊後解鎖），音效以 WebAudio 合成。

### 建置

```bash
bash tools/build_dev.sh      # 開發版：app/app.js
bash tools/build_web.sh      # 靜態版：web-dist/（含 assets）
bash packaging/build_all.sh  # 產出 macOS .app 與 Android .apk
```

---

## 五、素材來源與聲明

本專案為**個人學習/研究性質的非商業同人重製**，與 SEGA、TOSE 無關。

- **原作**：`三國志列傳 亂世群英` © SEGA 1991，開發 TOSE。ROM 僅用於規則/畫面/資料研究，不隨專案散布。
- **規則與資料**：日版說明書、MDFan 1991 增刊《三国志列伝 乱世の英雄たち Perfect Attack》攻略本、中文攻略資料；考據細節與置信度見 `docs/`。
- **音樂**：原版 BGM 的 VGM 渲染錄音，取自 Zophar's Domain（Sangokushi Retsuden - Ransei no Eiyuu-tachi, VGM pack by DJ Squarewave），僅供本同人專案使用。
- **美術**：AI 文生圖（gpt-image-2）以原版畫面構圖/配色為參考重繪，非直接使用原版點陣圖。戰場兵種/主將為 7 張 HD-2D 透明精靈（槍兵/刀盾兵/弓兵/騎兵/主將/軍旗/一騎討騎將），戰鬥場景按陣型排布並以勢力色染色、投影與軍旗區分陣營。
- **字型**：僅使用系統字型（Songti/PingFang/Noto CJK），不內嵌商業字型。

若權利方有異議，請聯絡刪除。

## 語言與介面

- 預設顯示 **简体中文**（可於「設定」切換 繁體中文；英文／日文／韓文翻譯準備中）
- 已移除武將日文假名，不再出現日文
- 命令入口重新設計：左側命令卡加大、內政／外交／軍事分色、鎖定類別有明顯提示
- 軍師進言改為金棕色高對比面板，訊息更醒目
- 移除標題頁右上標語、頁尾版權與版本字樣，以及設定頁佔位說明等無關文字

## 點擊部隊下令

- 在地圖上點擊行軍中的部隊（棋子上有金環），開啟部隊面板
- 可查看：將領與頭像、兵力、軍資金、兵糧、目標、目前座標、本月移動力
- 四種指令：
  - 原地待命：本月不再推進，也不會自動歸建（狀態「原地駐紮」）
  - 繼續行軍：恢復原本路線
  - 返回城池：重新規劃返回最近己方城池（預設出陣城）
  - 更改目的地：關閉面板後點擊地圖上任一城池，立即改道（Esc 取消）
- 選中部隊會在地圖上畫出其行軍路線：金色虛線 + 行進方向箭頭 + 目的地光環，並在終點標示「→ 目標城名」；點擊地圖空白處可取消選取
- 行軍面右側「已出陣部隊」列表點擊任一列，同樣可開啟面板下令

## 行軍與城池資訊

- 出陣編成：統率上限按武將統率力計算，目標城池依距離排序並顯示守軍／守將／距離／預估月數
- 行軍演出：出陣與每月結算時，部隊旗幟沿路線自出發城推進到目的地（金線虛線 + 流動箭頭）
- 城池面板：分列「在城／出陣」，出陣武將標示「出陣中」，不再誤顯示「暫無武將」
- 修復月底歸建造成武將名冊重複登錄（同名武將重複出現）的問題；舊存檔讀取時會自動修復
- 繁簡轉換改為「整詞優先」：麴義、孫乾等人名不會被誤轉

## 開源專案

- GitHub：https://github.com/harmnet/rotk3-hd2d
- Release v1.0.0：https://github.com/harmnet/rotk3-hd2d/releases/tag/v1.0.0（無原版 BGM 的靜音版；本機版可自備音樂重建）
- 授權：程式碼 MIT；原作 IP 屬 SEGA，僅作非商業同人學習用途。
- 為尊重版權，倉庫不包含原版 ROM、原版手冊與原版 BGM；缺少音樂時遊戲會自動靜音。自行供應音樂與建置方式見 [docs/OPEN-SOURCE.md](docs/OPEN-SOURCE.md)。

## 開發／測試靜音

以 CDP／自動化測試時，可用 URL 參數關閉全部音訊（BGM 與音效）：

~~~text
index.html?mute=1
~~~

也支援 ?audio=0 或 window.__ROTK_MUTE__ = true；測試腳本 tools/cdp/cdp.mjs 另會以 Chrome 的 --mute-audio 啟動，避免背景測試發出聲音。正常遊玩（不加參數）仍為 100% 音量。
