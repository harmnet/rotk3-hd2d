# 打包驗證證據（packaging/verification）

本目錄保存本次 macOS / Android 打包的實際驗證輸出，便於驗收與回歸。

| 檔案 | 內容 |
| --- | --- |
| `mac_build.log` | macOS `build.sh` 完整輸出（圖示生成 → swiftc universal → .app 組裝 → plutil → ad-hoc codesign → verify） |
| `mac_sign_plist.txt` | `codesign -dv --verbose=4`、`codesign --verify --deep --strict`、`plutil -lint`、`lipo -archs`、`du`、`spctl@@BTICK 輸出 |
| `mac_selftest.txt` | 正式包 `--selftest` 輸出（頁面載入、localStorage、右鍵/拖拽攔截、user-select） |
| `mac_relative_build.log` | 用臨時測試站（含 `assets/pic.png`、`js/app.js`、CSS）以 `SRC=...@@BTICK 重新打包的日誌 |
| `mac_relative_selftest.txt` | 相對路徑自檢：`image ok=true size=640x360 src=assets/pic.png`（證明相對路徑圖片/JS/CSS 可用） |
| `mac_window.png` | `open` 啟動後 `screencapture -l <window id>` 截取的窗口（遊戲標題頁） |
| `mac_window_fullscreen.png` | Ctrl+Cmd+F 全屏後的窗口截圖（5120×1440 全屏） |
| `android_build.log` | Android `build.sh` 完整輸出（Gradle assembleDebug + 校驗） |
| `android_verify.txt` | `apksigner verify`、`aapt dump badging`、`zipalign -c`、APK 內容清單、SHA-256、`adb devices` |

## 快速復跑

```bash
cd /Users/qkzz/Desktop/rotk3_remake

# 1) macOS
packaging/mac/build.sh
codesign --verify --deep --strict "dist/mac/三國志列傳 HD-2D.app"
"dist/mac/三國志列傳 HD-2D.app/Contents/MacOS/ROTK3HD2D" --selftest
open "dist/mac/三國志列傳 HD-2D.app"

# 2) Android
packaging/android/build.sh
$HOME/Library/Android/sdk/build-tools/34.0.0/apksigner verify --verbose dist/android/rotk3-hd2d.apk
$HOME/Library/Android/sdk/build-tools/34.0.0/aapt dump badging dist/android/rotk3-hd2d.apk | head -3
unzip -l dist/android/rotk3-hd2d.apk | grep assets/web/index.html
```

> 注：`spctl` 對 ad-hoc 簽名包回報 `rejected` 屬預期行為（未經 Apple 公證），不影響本機雙擊/`open` 運行；
> 首次打開可用右鍵→打開，或 `xattr -dr com.apple.quarantine <app>`。
