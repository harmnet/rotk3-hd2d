# 渲染模組（HD-2D World / Battle / Duel）

《三國志列傳 · 亂世群英》HD-2D 重製版的全部繪製實作。純 TypeScript + Canvas2D + WebGL2，無框架、無外部渲染庫。
只依賴 `store.data`、`store.state`、`store.assets`，不修改 UI / engine / store。

入口：

```ts
import { createWorldRenderer, createBattleView, createDuelView } from '../render';
```

## 目錄結構

| 檔案 | 內容 |
| --- | --- |
| `index.ts` | 對外入口：`createWorldRenderer` / `createBattleView` / `createDuelView`、型別轉出 |
| `types.ts` | `WorldRenderer` / `BattleView` / `DuelView` 介面 |
| `world.ts` | 世界地圖渲染器主體：相機、圖層、城池/部隊、木牌文字、行軍路線、輸入互動 |
| `camera.ts` | 相機：緩動、縮放錨點、雙指、邊界鉗制（視窗大於世界時置中） |
| `input.ts` | Pointer/滾輪/雙指事件 → 拖拽、點擊、雙擊、pinch |
| `postfx.ts` | WebGL2 全屏後期：bloom、色調映射、暖金/青綠分色、暗角、顆粒、色差、徑向景深 |
| `procgen.ts` | 程序化貼圖：雲、霧、水面閃光、膠片顆粒、噪聲/幾何工具 |
| `procgen-world.ts` | 缺圖時的整張世界地圖程序化生成（地形場、山脈、河流、海岸、農田、森林） |
| `sprites.ts` | 缺圖時的城池 sprite、部隊 token、戰場背景、一騎討背景（純 Canvas2D 生成） |
| `horseman.ts` | 騎將剪影（戰鬥主將與一騎討共用，側面馬+騎手+披風+長兵器+邊緣光） |
| `battleview.ts` | 戰鬥場景：Ken Burns 背景、雙方軍陣、旌旗、箭雨/火計/煙塵、傷害飄字、震屏、結算橫幅 |
| `duelview.ts` | 一騎討：入場→對衝→交鋒→回位狀態機、速度線、揚塵、火花、震屏 |
| `gfx.ts` | Canvas2D 小工具：木牌、旗幟、金色虛線流光、光暈/陰影精靈、平滑 Catmull-Rom |
| `rand.ts` | 確定性隨機、value noise / fbm / ridged、可平鋪噪聲 |
| `dev.ts` | 獨立測試台邏輯（`app/render-test.html` 使用） |

## 世界地圖渲染管線

每幀（`render(dt)`）依序：

1. **世界層 1（世界座標 0..1000）**：底圖 `map_world.jpg`（缺圖 → 程序化地圖）、道路（城池鄰接曲線）、村落、雲影（multiply，兩層視差漂移）
2. **水面閃光**：以半解析度 scratch 畫布，閃光貼圖 × 水面遮罩（`destination-in`）→ `screen` 疊加；遮罩由 `map_world` 像素色自動偵測（藍綠色 + 飽和度），缺圖地圖直接輸出遮罩
3. **霧層**：`map_fog`（缺圖 → fbm 雲絮）兩層視差、時間漂移、`screen` 混合（低效能裝置一層）
4. **暖色陽光**：徑向漸變 + 斜向光束，`screen`
5. **世界層 2**：城池 sprite（含接觸陰影、勢力旗、選中金環脈衝、空城灰階）、部隊 token（平滑追蹤 x/y、陣營色環、旗幟、行軍塵土）、按 y 排序
6. **行軍路線層**：部隊既有路線淡金流動虛線；玩家繪製中：深色描邊 + 加色光暈 + 金色虛線流光 + 航點菱形 + 吸附游標
7. **近景薄霧 / 浮塵落葉 / 近景加深**（上、下漸變）
8. **後期**（見下）→ 畫到可見畫布
9. **Elite 疊層（不受後期影響，保持銳利）**：城池木牌（Canvas2D 文字，含勢力色條、空城灰階、重疊剔除）、部隊「兵 N」「行軍」標籤、選中城池金色浮光、行軍路線操作提示

相機：`baseScale = max(vw, vh) / 900`，`scale = zoom * baseScale`；初始鏡頭聚焦玩家城池；拖拽/滾輪錨點縮放/雙指；指數緩動；邊界鉗制，視窗大於世界時置中；底圖以「邊緣像素延伸（clamp-to-edge）」鋪滿，任何縮放/平移都不露黑邊。

### 座標約定（重要）

- 內部世界：0..1000。
- **對外 API 同時相容兩種輸入**：`worldToScreen(x, y)` / `addPathPoint(x, y)` 傳 0..1（data 的 `city.x/y`）或 0..1000 都可（`|v| <= 1.5` 視為歸一化）。
- `screenToWorld(px, py)` 與 `endPath()` **回傳 0..1 歸一化座標**，可直接交給 engine 的 `dispatchArmy({ path })`，與 `GameState.cities[].x/y` 同尺度。
- `GameState.armies[].x/y` 兩種尺度都會被自動辨識（`normCoord`）。

## WebGL2 後期處理（postfx.ts）

場景先由 Canvas2D 畫到離屏 canvas（DPR 對齊），上傳為 RGBA8 紋理，再走 7 個全屏 pass：

1. 亮度提取（4-tap 降採樣、軟閾值 0.72）→ 1/2 解析度
2. 高斯模糊 H/V（9-tap，線性取樣）→ 1/2
3. 下採樣 + 高斯模糊（1/4，兩輪）→ 遠處 bloom
4. Final：`scene + bloom*`、ACES 近似色調映射、暖金高光/青綠暗影分色、飽和與 S 曲線、依畫面比例歸一的暗角、雙層 hash 膠片顆粒、徑向 8-tap 景深（中心清晰、邊緣柔化，radius ≤ 5px）、邊緣色差（RGB 徑向位移）

參數在 `DEFAULT_POST`（bloom 0.42 / exposure 0.99 / grain 0.45 / vignette 0.62 / aberration 0.30 / dof 0.22 / saturation 1.13）。

降級：

- 無 WebGL2 / shader 編譯失敗 / context lost → 自動 Canvas2D 後期：1/4 解析度假 bloom（blur+brightness）、soft-light 暖冷分色、暗角、overlay 顆粒。
- `window.__ROTK_FORCE_2D = true`（或測試頁 `?nogl=1`）可強制走 2D 後期做 A/B 測試。
- 粒子/霧/雲影在 `pointer: coarse` 或小於 520×720 時自動減層（低效能裝置）。

## 戰鬥 / 一騎討

`createBattleView(canvas, store)`

- `setBattle(battle)`：讀 `battle.terrain` 選 `battle_siege.jpg`（city）或 `battle_field.jpg`，缺圖用程序化背景；立即繪製一幀（避免切屏空白）。
- `playEvent({type,data})`：`tactic`（火計/箭雨/落石/計略）、`clash`、`damage`、`duel`、`result`、`arrow`。火計＝火光 + 火星 + 煙；箭雨＝拋物線箭矢 + 落點塵；交戰＝震屏 + 鏡頭 punch + 塵煙；傷害＝飄字 + 震屏；勝負＝金色/冷色橫幅。
- 每幀：Ken Burns 背景緩動縮放 + 雙方軍陣（Canvas2D 士兵剪影 + 盾 + 長槍、旌旗、騎將剪影）、環境煙塵、暖光分色、暗角、顆粒。自帶 rAF 循環；外部亦可調 `render(dt)`。

`createDuelView(canvas, store)`

- `setDuel(duel)`：由 `attackerOfficer` / `defenderOfficer` 找武將與勢力色，立即繪製一幀。
- `playEvent({type})`（可選）：`clash` 觸發對衝，`damage/hit` 火花，`result` 定格。
- 狀態機：intro（自兩側入場）→ idle（呼吸/馬蹄塵）→ charge（對衝、速度線）→ impact（火花、白閃、震屏）→ recover → idle；無事件時每 6–11 秒自動衝鋒一次。
- 背景 `duel_plain.jpg`（缺圖程序化夕陽草原），騎將為程序化剪影（`horseman.ts`）。

畫布尺寸：兩個 View 都用 `ResizeObserver` + `getBoundingClientRect()` 自適應容器大小，DPR 上限 2；容器隱藏時以視窗尺寸建立，顯示後自動修正。

## 缺圖兜底（必須）

`store.assets.get(key)` 可能為 undefined。每個缺失 key 只 `console.warn` 一次，並使用：

| 缺圖 | 兜底 |
| --- | --- |
| `map_world` | `procgen-world.ts`：384² 地形場（高度/濕度/海岸距離/河流）+ 山體日照陰影 + 上色放大 1536²，再疊手繪山脈/森林/農田/河流/海岸/紙紋；並用城池座標打「岬角」保證城池在陸地 |
| `map_clouds` / `map_fog` | 可平鋪 fbm 雲層 / 霧層 |
| `city_sprite_a/b/c` | 程序化三段式城樓 + 城牆 + 城門 + 角樓 + 樹木，每級 2 種變體；空城自動灰階 |
| `army_sprite_a/b` | 程序化士兵列 + 長槍 + 旗 + 騎將剪影 |
| `battle_*` / `duel_plain` | 程序化天空/山脈/草原/城牆/河川背景 |


## 已接資產（存在時自動使用，不需改代碼）

`store.assets.get(key)` 在建立渲染器時讀取；檔案存在即自動套用：

| key | 規格 | 用途 / 處理 |
| --- | --- | --- |
| `map_world` | 2048×1536 | 底圖，邊緣像素延伸鋪滿視口 |
| `map_clouds` | 2048×1024 JPG（黑底白雲） | 啟動時轉為「暗灰 RGB + 亮度 alpha」遮罩，multiply 成移動雲影 |
| `map_fog` | 2048×1024 JPG（黑底白霧） | screen 混合，依 2:1 比例平鋪漂移 |
| `city_sprite_a/b/c` | 512×512 RGBA（等角菱形都城） | 按城池重要性選 a/b/c；錨點 0.53（菱形中心），空城去飽和；baked 旗幟 + 動態勢力小旗並存 |
| `battle_field` / `battle_siege` | 2560×1440 | 戰鬥背景（地形 plain/mountain/river/forest → field，city → siege） |
| `duel_plain` | 2560×1440 | 一騎討背景 |
| `army_sprite_a/b` | 512×512（未到位時程序化） | 行軍部隊 token；錨點 0.86 |

未到位的資產（目前 `army_sprite_*`）自動走程序化兜底。切換 UI 畫面時 dispose / recreate 渲染器不影響載入。


## 兵種/主將精靈（units.ts，戰鬥與一騎討）

- 精靈：`unit_infantry_a/b`、`unit_archer_a`、`unit_cavalry_a`、`unit_general_a`、`duel_rider_a`（1024² 透明 PNG、主體朝右；`unit_banner_a` 已不再使用）。
- `units.ts` 載入時自動預處理（每張一次）：512² 縮放 → 純黑不透光像素轉透明（去 AI 黑底殘留）→ 計算 alpha 內容邊界框與**腳底重心**（自動貼地，不依賴硬編錨點）→ 依「兵種 + 勢力色 + 內容高度（量化 4px）」離屏裁切/縮放/染色快取。執行時只做 `drawImage`。
- 士兵：勢力色 `source-atop` 疊 10–14%，形成綠（劉備 #3f8f5f）/金（袁紹 #a9892f）/藍（曹操 #3a5f9e）/紅（孫吳 #b23a2f）一眼區分；野戰 3 排（15/13/11 列，後排弓箭手）、攻城 2 排（13/12 列，攻方靠左、守方靠右牆下）；騎兵置於外側兩翼；按縱深縮放 0.86–1.12、後排略淡、上下浮動 1.7px + 左右微擺。
- 主將：`unit_general_a` 尺寸為士兵 2.6 倍，攻方 x≈0.30W、守方 x≈0.70W（陣後偏中央），守方水平鏡像；勢力色 22% 染色 + 勢力色光暈；姓名木牌在上方（名字取 `battle.*.officers[0]` → `store.state.officers`，無資料時用勢力名）。
- 軍旗：**每方僅一面程序繪製軍旗**（不用精靈旗），固定於攻方 x≈0.18W / 守方 x≈0.82W、高 ≤150px、旗面寬 0.55×高；深棕旗杆 + 勢力色飄動旗面（含 8% 暗金斜紋、1px 暗紅邊）+ 中央主將姓氏單字（36–44px 系統襯線字）。陣列兩端另有小三角牙旗（程序繪製）。
- 接地：每單位腳下橢圓軟陰影（寬 0.70×、高 0.22×、不透明度 0.35），陣列腳下再加極淡塵土帶（徑向漸變 0.16→0.09→0），陣列整體貼在畫面下方地面帶（`groundY≈0.805h`）。
- 一騎討：`duel_rider_a` 約 `min(0.31h, 0.36w)`（1440×900 約 279px 高），攻守各一、守方鏡像；保留衝鋒速度線、揚塵、火花、震屏與狀態機；交鋒點位已拉開避免兩馬嚴重穿插。
- 缺圖兜底：士兵程序人形（頭盔/盔纓/甲片/四肢/長槍或弓/小盾），主將/騎兵用 `horseman.ts` 剪影；所有精靈缺失只警告一次。
- 測試台 `?units=demo` 可注入合成兵種精靈，在資產未到位時驗證排版/鏡像/快取與效能。

## 性能參數

- DPR 上限 2；像素預算 5.8M（超過自動降 DPR），`1440×900` DPR1 ≈ 1.3M px、DPR2 ≈ 5.2M px。
- 後期 bloom 在 1/2 與 1/4 解析度計算；全屏 pass 共 7 個（含 final）。
- 所有噪聲/雲/霧/閃光/城池 sprite 均「一次生成、永久快取」；運行時只做 `drawImage`。
- 每幀 Canvas2D 指令約：1 底圖 + 1–2 張雲影 + 2–4 張霧 + 1 水光合成 + 40 城池（含陰影/旗/光環）+ 少量部隊 + 60 粒子；標籤文字有重疊剔除。
- 觸屏/小畫面自動降低：粒子 34、落葉 7、雲影/霧/水光各減一層。
- 實測（headless Chrome + SwiftShader 軟體渲染）JS 提交成本 ≈ 0.7–1.1 ms/幀；軟體光柵化本身無法代表真實 GPU 幀率，未取得可信的 60fps 硬體數據（見已知限制）。

## 測試台

```bash
# 建置主程式
bash tools/build_dev.sh
# 建置渲染測試台
tools/node_modules/.bin/esbuild app/src/render/dev.ts --bundle --format=iife --target=es2020 --outfile=app/render-test.js
```

開啟 `http://127.0.0.1:8099/app/render-test.html`（`?mode=world|battle|duel`、`?nogl=1` 強制 2D 後期）。
測試台暴露 `window.__DEV = { store, renderer, battle, duel, setMode, dumpMap, info }`；頂部有 FPS / 後期狀態，可切換地圖/戰鬥/一騎討、畫行軍路線（Enter 完成 / Esc 取消）。

主程式可用 `window.__ROTK.renderer` 操作同一介面。

## 已知限制

- headless Chrome 在無 GPU（SwiftShader）下 rAF 被限制到 1–3 fps 且光柵化極慢，無法量測真實 60fps；效能結論以指令數/像素預算估算。建議在真實瀏覽器用測試台檢查 FPS。
- `map_world.jpg` 為 2048×1536（4:3），依需求拉伸鋪滿 1000×1000 世界，會有輕微垂直比例變形；程式化地圖同樣拉伸。
- 城池與 AI 地圖地形是「近似對位」（資料來自攻略圖標記，非 AI 地圖像素）；缺圖地圖用城池座標強制生成岬角以保證在陸地。
- 水面高光依像素色偵測 `map_world` 的藍綠區域；若之後替換成色調差異大的地圖，需調整 `buildWaterMaskFromImage` 閾值。
- 一騎討騎將為程序化剪影（風格化），非寫實立繪；若有 `army_sprite` 或專用騎將圖可替換 `horseman` 的繪製。
- 城池木牌文字使用系統襯線字（Songti / Noto Serif）；若系統無中文字型會回退 sans-serif。
- 行軍路線的 `endPath()` 回傳 0..1；若上層引擎日後改用 0..1000 需同步調整（目前 engine 與 UI 皆使用 0..1）。
- 未實作小地圖、城市圖釘（UI 負責）、音效（audio 模組負責）。