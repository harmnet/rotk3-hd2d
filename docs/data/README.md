# docs/data —— 機器可讀資料

| 檔案 | schema | 內容 | 置信度 |
|---|---|---|---|
| officers.json | rotk_md.officers.v1 | 170 名武將（167 攻略本表 + 劉備/曹操/孫權）：體力/武力/知力/徳/忠誠 + 三劇本所屬（君主+國編號）+ 說明書 30 人交叉校對 | 數值 B（與說明書一致者 A）；所屬 A/B |
| cities.json | rotk_md.cities.v1 | 40 國：繁中/日文名、假名、地域、攻略本插圖歸一化座標、村莊、初始所屬、少量狀態樣本 | 名稱/編號/座標 A；初始數值多為 null（未確認） |
| scenarios.json | rotk_md.scenarios.v1 | 3 劇本（189/200/215）+ 可選君主 + 領地反推/印刷品表記 + 難度 + 結局（3 檔，門檻未確認） | A（劇本/君主）；B/D（領地細節） |

## 重要提醒

1. **officers.json 沒有「政治」欄位**：原版能力是 體力/武力/知力/**徳**/忠誠度，沒有光榮式的「政治/魅力」。攻略本武將表只刊載這 5 項 + 所屬；**文官值、武官值、統率力、機動力、攻擊力、兵力、士氣、武器、官位、等級**只有劉備/曹操/孫權三人有完整卡片（見 level/office/bunkan/bukan/command/mobility/troops/morale/attack_* 欄位）。其餘武將上述欄位未刊載，需 ROM 抽取。
2. **officers.json 的 scenarios 单元格語義**：kind = lord / subordinate / wild（在野）/ unknown（攻略本標「?」）/ absent（未登場）；faction + city(1-40)。
3. **cities.json 的 initial_stats 是空的**：40 國×3 劇本的初始人口/產業/農業比/統治度/稅率/防禦/兵力/金/米 在印刷品中未刊載；samples 只有 3 個遊戲中畫面樣本（非初始值）。**請勿把 null 當 0**。
4. **地圖座標**是攻略本插圖座標（非遊戲記憶體座標），已歸一化 0-1000；地圖上另有 6 個村莊座標。
5. **neighbors 是推定**：原版沒有固定相鄰圖（自由行軍），此欄只供重製版參考。
6. 全遊戲武將數為 **257 人**（中文攻略），有印刷數值的只有 170 人；其餘 87 人未收錄，missing 欄位已在 officers.json 的 completeness 註明。
