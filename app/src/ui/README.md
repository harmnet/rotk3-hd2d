# 三國志列傳 HD-2D · UI 模組說明

本目錄（`app/src/ui/`）是重製版的所有 DOM 界面層。由 `ui/index.ts` 的 `mountUi(store, renderer)` 掛載，不依賴任何框架，全部 TypeScript + 原生 DOM。

## 一、模組結構

| 檔案 | 職責 |
|---|---|
| `index.ts` | UI 總入口：建立畫面、路由（ScreenId）、全域鍵盤（Esc/Enter）、toast、全域按鈕音效、設定持久化 |
| `core.ts` | 基礎工具：DOM 建構、彈窗 `ModalLayer`、確認框、頭像／印章兜底、旗幟色、數值格式化、資產兜底 |
| `state.ts` | 狀態查詢（城池／武將／勢力／關係）、劇本君主資料、**引擎缺失時的完整示範存檔**（fallback） |
| `engineBridge.ts` | 引擎橋接：新遊戲、19 條命令、回合推進、出陣、戰鬥／一騎討 API、事件流向、命令資料與兜底結算 |
| `title.ts` | 標題畫面：背景（`title_bg`／原版參考圖兜底）、主選單、版本與版權、視差 |
| `setup.ts` | 新遊戲設定：方案→難度→動畫→表示速度→君主，含「這樣行嗎？」二次確認 |
| `hud.ts` | 主界面：頂欄、命令列、進言氣泡、右側城池面板、底部系統列、城池點選、階段結束 |
| `mapLayer.ts` | 地圖 DOM 疊加層：城池圖釘與村落（僅渲染器不可用時顯示）、國土底圖 SVG、縮放／平移跟隨 |
| `city.ts` | 城池詳情全屏：城池寫真、概況數值、太守／軍師、武將名冊、軍報 |
| `officer.ts` | 武將詳情全屏：頭像、五維、軍略、技能、列傳，可左右翻頁 |
| `command.ts` | 19 條命令的巫師流程：命令 → 子選項 → 武將 → 目標 → 數額 → 確認 → 結果；情報結果卡 |
| `army.ts` | 行軍面：出陣編成（城池／武將多選／兵力／軍資金／兵糧／目標）、路線選點、部隊一覽 |
| `battle.ts` | 戰鬥界面：`render/createBattleView` 場景 canvas + 主將卡、兵力／士氣、陣形、計略、自動戰鬥、撤退、戰果 |
| `duel.ts` | 一騎討界面：`render/createDuelView` 場景 canvas + 體力條、上中下段攻防、説得／罵聲／投降／退卻、自動對決 |
| `ending.ts` | 結局：3 檔統一結局 + 勢力滅亡，顯示統一度、評價、君主統計 |
| `system.ts` | 系統面板：存檔／讀檔、設定（音效佔位／動畫速度／字級／地圖標記／原版相容佔位）、日誌、勢力一覽、操作說明、關於、武將名冊、城池一覽、系統選單 |
| `../styles.css` | 全部 UI 樣式（含設計變數、標題、HUD、各畫面、手機響應式） |

## 二、畫面路由

`store.setScreen(id)` 會由 `ui/index.ts` 統一切換 full-screen 畫面。目前使用：

`title` → `scenario`（新遊戲設定）→ `main`（HUD）→ `city` / `officer` / `army` / `battle` / `duel` / `ending`

- `app.go(id, nav)`：切換並帶參數（例如 `nav.cityId`、`nav.officerIds`、`nav.battle`、`nav.duel`、`nav.ending`）。
- `app.back()`：依 `nav.returnTo` 返回。
- 系統面板以 `ModalLayer` 疊在主畫面之上，不切 screen；`Esc` 會優先關閉最上層彈窗。

## 三、與引擎（engine/）的接口

`engineBridge.ts` 透過 `import * as engine` 呼叫，所有呼叫都有 `try/catch` 與 UI 兜底，因此引擎未完成時 UI 不會崩：

- 新遊戲：`createNewGame(data, {scenarioId, faction, difficulty, seed})`
- 命令：`applyCommand(state, req)`；`req.scheme` 傳 離間／暗殺／火計
- 回合：`finishDomesticPhase(state)` / `finishMarchPhase(state)`（會回傳事件並推進月份）
- 行軍：`dispatchArmy(state, req)`；戰鬥：`getActiveBattle` / `battleRound` / `chooseFormation` / `battleTactic` / `autoResolve` / `retreat` / `settleBattle`
- 一騎討：`offerDuel` / `duelChoose` / `duelAuto` / `settleDuel`
- 其他：`monthCategory(state)`、`gameOver(state)`、`availableArmies(state)`、`unificationScore(state)`

**後續接入點（需要引擎補強）**：

1. `applyCommand` 目前多數命令忽略 `amount`（開發／福利／防衛為固定花費；徵兵 `amount` 代表金預算），UI 已依現行語義標示。若引擎改為真正的預算制，只需調整 `ui/command.ts` 的 `amountCfg` 與確認文案。
2. `appoint` 目前只支援任命太守；若加入軍師／官位，需在 `command.ts` 恢復 `appointRole` 子選項並在 `engineBridge` 傳對應欄位。
3. `scheme` 的離間／暗殺目前由引擎在目標城中隨機挑選武將；若改為指定敵將，UI 已有敵將選擇列表可復用。
4. `weapons`：引擎以「購置預算」結算（`city.weapons` 增加），尚不支援指定武器種類；UI 已抓取引擎 `WEAPONS` 清單，未來可直接對接。
5. 戰鬥中計略可用項目前，UI 依地形自行過濾；若引擎提供 `availableTactics`，請於 `battle.ts` 的 `openTactics` 改用該清單。
6. 目前戰鬥／一騎討由引擎的 `activeBattle/activeDuel` 驅動；UI 每次結算後呼叫 `settleBattle/settleDuel`，再依 `gameOver` 切結局。

## 四、與渲染器（render/）的接口

- 地圖：`renderer.worldToScreen / screenToWorld / focusCity / beginPath / addPathPoint / endPath / cancelPath`。
- 城池點選：渲染器在 canvas 派發 `rotk:cityclick` / `rotk:citydblclick`，`hud.ts` 監聽後同步選城／進城。
- 路線：`army.ts` 呼叫 `beginPath()`，由渲染器處理地圖點擊與路徑繪製，UI 監聽 `rotk:pathpoint/pathend/pathcancel` 同步摘要並在出陣時使用 `endPath()` 的座標。
- **DOM 圖釘僅在渲染器不可用時顯示**：`mapLayer.ts` 會以 `worldToScreen` 探測是否為佔位渲染器；偵測到真實渲染器時自動加上 `renderer-live` class，隱藏 SVG 國土底圖與 DOM 城池圖釘，避免與 canvas 的城池 sprite／木牌重複。
- 戰鬥／一騎討：`createBattleView(canvas, store)` / `createDuelView(canvas, store)`；UI 只在 `setBattle/setDuel/playEvent` 與 destroy 時操作，動畫循環由 render 模組自理。

## 五、音訊

由 `main.ts` 依 `store.screen` 切換 BGM，UI 只補：

- `ending.ts`：依勝利／失敗呼叫 `setTheme('victory'|'defeat')`（覆蓋 main 的預設）。
- `index.ts`：全域 `pointerup` 依按鈕類型播放 `playSfx('click'|'confirm')`。
- 設定面板的音效開關目前為佔位（尚未串接 `setEnabled`）。

## 六、狀態與資料

- 資料一律經 `app.data`（`GAME_DATA`）；不直接讀 JSON。
- 資產一律經 `app.store.assets`：`get(key)`、`portrait(name)`；缺圖時：
  - 頭像 → 姓氏印章（朱紅底、金漆字）
  - 背景 → CSS 漸層／山河 SVG 兜底（不出現破圖）
- 存檔：`store.save/load`（localStorage），`auto` + `slot1..3`；自動存檔於每次月末結算與出陣後。

## 七、鍵盤與觸屏

- `Esc`：關閉最上層彈窗 → 返回上一畫面（戰鬥中改為撤退確認）。
- `Enter`：確認主要按鈕（彈窗內 primary）。
- `←/→`：武將詳情翻頁；一騎討手動模式：↑中段／←→中段／↓下段。
- 標題選單支援 ↑↓ + Enter；所有主要按鈕可點擊，觸屏無 hover 依賴。
- 手機橫屏（844×390）：右側城池面板改為抽屜（右側「城池」浮動鈕開啟）、命令列移至底部、系統列可橫向捲動。

## 八、已知限制 / 待辦

1. 地圖平移縮放完全由 render 模組負責，UI 不做手勢攔截；手機雙指縮放依 render 實作。
2. 戰鬥計略與陣形 UI 為完整展示，但部分數值演出由引擎 `battleRound` 決定，前端只做訊息與 canvas 特效。
3. 結局三檔台詞為依考據文件撰寫的暫定文案（原版 3 檔結局台詞尚待實機截圖）。
4. 音效開關與原版相容模式為佔位設定。
5. 武將 170 人名冊採分頁（每頁 24），未做虛擬滾動；城池 40 筆直接渲染。

## 九、視覺與資訊架構 v2（2026-12 第二輪）

方向：少框線、多留白、以插畫與立繪為主角；只保留關鍵細金線與朱紅印章點綴。

- **主界面**：頂欄瘦身為「年月＋勢力」／4 資源（金米兵城）／統一進度＋階段 chip＋系統；左側改為三張細長命令卡（單字印章＋標題＋副標＋箭頭），選中以左側 2px 朱紅線標示，「結束視察」為主要按鈕；右側城池卡改為 16:7 城池插畫橫幅＋3 個大數字＋3 條細進度＋武將橫向頭像卡；底部收攏為「一覽 ▾／日誌·軍報／存檔·設定·說明」三組；軍師進言改為窄幅。
- **新遊戲設定**：四組選項改為輕量分段控件；君主卡只留頭像＋名＋城數；右側新增所選君主大立繪＋三行生平＋領地／初期武將／根據地預覽；結尾二次確認不變。
- **城池詳情**：全寬 city_*.jpg 頭圖（16:7）＋底部漸層壓字；改為「概況／武將／軍報」分頁；概況為兩欄留白卡（府庫數字、治理進度、軍師評語），移除大量 gold-frame。
- **武將詳情**：左側大立繪（portrait_*），右側五維細條＋軍略＋列傳短句；以細線分隔，去掉金色外框。
- **命令對話框**：步驟改為 4 個圓點（命令／對象／執行／確認）；命令列表加單字圖標；右側詳情留白加大；確認頁使用 paper_texture 低透明度奏折底。
- **戰鬥／一騎討**：使用 render 的場景 canvas 為視覺主體；HUD 幾何面板改半透明細線；主將卡收窄；戰報改為右下「戰報」按鈕抽屜（預設收起）；移動端主要按鈕 ≥44px。
- **轉場**：新增 ink_splash 300–450ms 墨暈淡入（ui/index.ts，缺圖時自動略過）。
- **移動端 844×390**：左側命令收成 44px 圖標條（政/交/武＋結束視察）；右側城池面板改為底部抽屜（預設收起，右側「城池」浮動鈕開啟）；底部系統列收攏；實測地圖可視面積 >60%。
- 截圖：`work/v2_*.png`（1440×900 與 844×390 兩組）。
