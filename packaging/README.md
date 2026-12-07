# 三國志列傳 HD-2D — macOS / Android 打包說明

把純前端靜態遊戲（HTML + JS + 圖片，全部相對路徑、單頁、無網路請求）打包成可直接安裝運行的：

- **macOS**：`dist/mac/三國志列傳 HD-2D.app`（原生 Swift + WKWebView 殼，**不是 Electron**，體積 < 1 MB）
- **Android**：`dist/android/rotk3-hd2d.apk`（單 Activity + WebView，無 Capacitor / 無第三方依賴）

兩個工程都遵循同一模式：**把靜態站源目錄整體複製進包內 `web/`**，頁面內的相對路徑（圖片 / JS / CSS）由殼層的檔案存取權限解析。

---

## 1. 前置依賴（本機已驗證）

| 用途 | 依賴 | 本機版本 |
| --- | --- | --- |
| macOS 殼編譯 | Xcode / Command Line Tools（`swiftc`）、`iconutil`、`codesign`、`plutil` | Xcode 26.5 / Swift 6.3.3 |
| 圖示生成 | Python 3 + Pillow | Python 3 / Pillow 12.2 |
| Android 構建 | JDK 17、Android SDK（platform `android-34`、build-tools `34.0.0`）、Gradle | Temurin 17 / SDK 34~36 / Gradle 8.7（wrapper） |
| 手工 fallback | `android.jar`、`aapt2`、`d8`、`zipalign`、`apksigner`、`keytool` | 均隨 SDK / JDK 提供 |

Android SDK 預設路徑 `$HOME/Library/Android/sdk`，可用 `ANDROID_HOME` 覆蓋。

---

## 2. 兩條構建命令（核心）

```bash
# macOS .app（產物：dist/mac/三國志列傳 HD-2D.app）
/Users/qkzz/Desktop/rotk3_remake/packaging/mac/build.sh

# Android .apk（產物：dist/android/rotk3-hd2d.apk）
/Users/qkzz/Desktop/rotk3_remake/packaging/android/build.sh

# 兩個一起（可選）
/Users/qkzz/Desktop/rotk3_remake/packaging/build_all.sh
```

> `web-dist/` 由網頁開發流程產生（目前為 `tools/build_web.sh`）。
> 每次改動遊戲後，先更新 `web-dist/`，再重跑上面的打包命令即可。
> 兩個 build.sh 都可**重複執行**：每次先清空 `build/` 與包內 `web/`，不會修改 `web-dist/`、`app/`、`assets/`、`docs/`。

### 源目錄 / 輸出目錄可覆蓋

```bash
SRC=/absolute/path/to/web-dist DIST=/absolute/path/to/out ./build.sh
```

| 環境變數 | 預設值 | 說明 |
| --- | --- | --- |
| `SRC` | `<repo>/web-dist` | 靜態站源目錄（必須含 `index.html`） |
| `DIST` | mac: `<repo>/dist/mac`；android: `<repo>/dist/android` | 產物輸出目錄 |
| `ARCHS` | `arm64 x86_64` | macOS 目標架構；x86_64 編譯失敗自動退回 arm64 |
| `FORCE_MANUAL` | 0 | Android 設 1 可跳過 Gradle 直接用 `build_manual.sh` |
| `ANDROID_HOME` | `$HOME/Library/Android/sdk` | Android SDK |
| `BT_VERSION` | 自動探測（優先 34.0.0） | build-tools 版本 |
| `DEBUG_KEYSTORE` | `packaging/android/.debug.keystore` | 手工構建用調試簽名庫 |

---

## 3. 安裝 / 運行

### macOS

```bash
# 直接運行
open "/Users/qkzz/Desktop/rotk3_remake/dist/mac/三國志列傳 HD-2D.app"

# 或拖入 /Applications 後從啟動台打開
cp -R "/Users/qkzz/Desktop/rotk3_remake/dist/mac/三國志列傳 HD-2D.app" /Applications/
```

- 首次打開若被 Gatekeeper 攔截（本包為 **ad-hoc 簽名、未經 Apple 公證**）：
  右鍵 → **打開** → 再確認一次；或
  `xattr -dr com.apple.quarantine "/Applications/三國志列傳 HD-2D.app"`
- 窗口預設 **1440×900**、可縮放；**Ctrl+Cmd+F** 切換全屏；**Cmd+Q** 退出。
- 已禁用右鍵菜單、文字選擇、圖片拖拽；localStorage 可持久化（默認 data store）。

### Android

```bash
# adb 安裝（需開啟 USB 調試）
adb install -r /Users/qkzz/Desktop/rotk3_remake/dist/android/rotk3-hd2d.apk
```

或把 `rotk3-hd2d.apk` 拷到手機，用檔案管理器點開安裝（需允許「未知來源」）。

- **橫屏鎖定**（sensorLandscape）、沉浸式全屏、保持螢幕常亮；
- 無 `INTERNET` 權限，WebView 亦設定 `setBlockNetworkLoads(true)`，**零網路請求**；
- minSdk 24 / targetSdk 34，ABI 無關（純 Java + 靜態資源）；
- 長按菜單 / 文本選擇 / 縮放手勢已關閉，返回鍵不會誤退出（最小化回桌面）；
- APK 使用 **Android debug keystore** 簽名（可直接安裝，非商店發布簽名）。

---

## 4. 目錄結構

```text
packaging/
├── build_all.sh              # 一鍵構建兩端
├── make_icon.py              # 占位圖示生成（PIL），產出 icns + Android mipmap
├── mac/
│   ├── Sources/main.swift    # Swift + WKWebView 原生殼
│   ├── Info.plist            # Bundle ID: com.qkzz.rotk3hd2d
│   ├── build.sh              # swiftc → .app → ad-hoc codesign
│   └── build/                # 中間產物（可刪）
└── android/
    ├── settings.gradle / build.gradle / gradle.properties
    ├── gradle/wrapper/       # Gradle 8.7 wrapper（AGP 8.5.2）
    ├── app/
    │   ├── build.gradle
    │   └── src/main/
    │       ├── AndroidManifest.xml
    │       ├── java/com/qkzz/rotk3hd2d/MainActivity.java
    │       ├── res/…          # 樣式 / 字串 / mipmap 圖示
    │       └── assets/web/…   # 由 build.sh 從 SRC 複製
    ├── build.sh              # Gradle 優先，失敗自動 fallback
    ├── build_manual.sh       # 純 SDK 手工構建（android.jar+aapt2+d8+zipalign+apksigner）
    └── verify_apk.sh         # apksigner / aapt / assets / zipalign 校驗
```

包內 web 路徑：

- macOS：`三國志列傳 HD-2D.app/Contents/Resources/web/`（`loadFileURL(_:allowingReadAccessTo:)`）
- Android：`assets/web/`（`file:///android_asset/web/index.html`）

---

## 5. 構建流程要點

### macOS（packaging/mac/build.sh）

1. `python3 make_icon.py` 生成 1024×1024 圖示 → `AppIcon.iconset` → `iconutil -c icns`；
   若 `assets/hd2d/` 出現 `appicon.png / icon.png / seal.png / title_bg.jpg` 會自動改用該素材，否則用金/黑「三國」占位印。
2. `swiftc -swift-version 5 -O -target <arch>-apple-macosx12.0 -framework AppKit -framework WebKit`，多架構經 `lipo` 合成 universal。
3. 組裝 `Contents/MacOS`、`Info.plist`、`Resources/AppIcon.icns`、`Resources/web/`（`ditto`）。
4. `plutil -lint` → `codesign --force --deep --sign -` → `codesign --verify --deep --strict`。
5. 失敗時打印明確錯誤並以非 0 退出。

隱藏自檢（驗證殼層，不是遊戲邏輯）：

```bash
"/Users/qkzz/Desktop/rotk3_remake/dist/mac/三國志列傳 HD-2D.app/Contents/MacOS/ROTK3HD2D" --selftest
```

輸出頁面標題、localStorage 寫入/讀取、右鍵/拖拽攔截、user-select 狀態，PASS 時退出碼 0。

### Android（packaging/android/build.sh）

1. 清空並複製 `SRC → app/src/main/assets/web/`。
2. 生成 `mipmap-*` launcher 圖示。
3. `./gradlew --no-daemon assembleDebug`（wrapper 固定 Gradle 8.7 + AGP 8.5.2）。
4. 失敗（例如無法訪問 Google Maven 下載 AGP）→ **自動執行 `build_manual.sh`**：
   `aapt2 compile/link` → `javac` → `d8` → 合併 `classes.dex` → `zipalign -p 4` → `apksigner sign`（自動生成 debug keystore）。
5. 產物複製到 `dist/android/rotk3-hd2d.apk` 並執行校驗。

Android 校驗（build.sh 自動跑，也可單獨執行）：

```bash
source packaging/android/verify_apk.sh
verify_apk dist/android/rotk3-hd2d.apk
# 等價命令：
$ANDROID_HOME/build-tools/34.0.0/apksigner verify --verbose --print-certs dist/android/rotk3-hd2d.apk
$ANDROID_HOME/build-tools/34.0.0/aapt dump badging dist/android/rotk3-hd2d.apk
unzip -l dist/android/rotk3-hd2d.apk | grep assets/web/index.html
$ANDROID_HOME/build-tools/34.0.0/zipalign -c -v 4 dist/android/rotk3-hd2d.apk
```

---

## 6. 本次構建驗證摘要

- **macOS**
  - 產物存在：`dist/mac/三國志列傳 HD-2D.app`，universal（`arm64 + x86_64`），總大小約 **0.9 MB**（可執行文件約 265 KB）。
  - `plutil -lint Contents/Info.plist` → **OK**。
  - `codesign --verify --deep --strict` → **valid on disk / satisfies its Designated Requirement**；`codesign -dv` → `Signature=adhoc`、`Identifier=com.qkzz.rotk3hd2d`。
  - `open` 啟動成功，`screencapture` 截圖確認窗口出現並渲染頁面（見 `packaging/verification/`）。
  - `--selftest` → `RESULT PASS`（頁面載入、localStorage 讀寫、右鍵/拖拽攔截、user-select=none）。
  - 相對路徑驗證：用臨時站點（`assets/pic.png` + `js/app.js` + CSS）打包後自檢 → `image ok=true size=640x360`，證明圖片/JS/CSS 相對路徑可用。
- **Android**
  - 產物存在：`dist/android/rotk3-hd2d.apk`，約 **150 KB**（隨 web 美術資源加入而增大）。
  - `apksigner verify` → **Verifies**（APK Signature Scheme v2；debug keystore）。
  - `aapt dump badging` → `package: name='com.qkzz.rotk3hd2d' versionCode='1' versionName='1.0.0'`，`application-label:'三國志列傳 HD-2D'`，`sdkVersion:'24'`，`targetSdkVersion:'34'`。
  - APK 內含 `assets/web/index.html`（`unzip -l` 確認），`zipalign -c 4` → OK。
  - Gradle 路徑與手工 fallback 路徑**均已實際跑通**（`FORCE_MANUAL=1`）。

---

## 7. 已知限制 / 注意事項

1. **macOS 未公證**：ad-hoc 簽名，只適合本機或信任分發；對外發布需 Apple Developer ID 簽名 + `notarytool` 公證。
2. **macOS 為 universal（arm64 + x86_64）**，最低系統 macOS 12。
3. **Android 為 debug 簽名**：可直接安裝，但不能上架 Google Play；正式發布需替換 release keystore（見 `app/build.gradle` 的 release buildType）。
4. **Android 未實機測試**：本機無連接設備（`adb devices` 為空），已用 aapt / apksigner / unzip / zipalign 做靜態校驗；具備條件時 `adb install -r` 即可。
5. **WKWebView 的 file:// 限制**：`fetch()/XMLHttpRequest` 讀本地檔案會被 WebKit CORS 攔截（絕對路徑也一樣）。目前遊戲只用 `new Image()` / `<img>` 加載相對路徑圖片，沒有此問題；若日後改成用 `fetch` 載入 JSON，需要把殼層改成自訂 scheme（`app://`）方案，或把 JSON 內聯進 JS。
6. **`web-dist/` 目前可能缺少美術資源**：網頁端由 `tools/build_web.sh` 產生（會把 `assets/hd2d` 複製到 `web-dist/assets/hd2d`）。美術資源就緒後，重跑 `tools/build_web.sh` + 兩個 `build.sh` 就能得到完整遊戲包；打包腳本不需要改動。
7. **圖示**為金/黑「三國」占位圖；如需正式圖示，把 1024×1024 `appicon.png`（或 `seal.png` / `title_bg.jpg`）放到 `assets/hd2d/` 後重跑 build.sh，會自動替換。
8. 打包腳本只在 `packaging/`、`dist/` 與 `web-dist/` 內工作，不修改 `app/`、`assets/`、`docs/`。

---

## 8. 疑難排解

| 現象 | 處理 |
| --- | --- |
| mac `build.sh` 報 `python3 缺少 Pillow` | `python3 -m pip install --user pillow` |
| mac 啟動提示「無法驗證開發者」 | 右鍵→打開，或 `xattr -dr com.apple.quarantine <app>` |
| Android Gradle 下載 AGP 失敗 | 直接 `FORCE_MANUAL=1 ./build.sh`（或等 build.sh 自動 fallback） |
| Android 找不到 build-tools | 設定 `ANDROID_HOME` / `BT_VERSION`，或在 SDK Manager 安裝 build-tools |
| 想換輸出目錄 | `DIST=/tmp/out ./build.sh` |
| 想用測試站驗證殼層 | `SRC=/tmp/my-site DIST=/tmp/out ./build.sh` |
