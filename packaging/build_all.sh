#!/usr/bin/env bash
# 三國志列傳 HD-2D — 一次构建 macOS .app 与 Android .apk
# 用法: ./build_all.sh          # 使用 <repo>/web-dist
#       SRC=/path/to/site ./build_all.sh
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
SRC="${SRC:-$ROOT/web-dist}"
export SRC

printf '[packaging] 源目录: %s\n' "$SRC"
printf '[packaging] ===== macOS =====\n'
"$SCRIPT_DIR/mac/build.sh"
printf '[packaging] ===== Android =====\n'
"$SCRIPT_DIR/android/build.sh"
printf '[packaging] 全部完成 ✅\n'
printf '[packaging]   %s/dist/mac/三國志列傳 HD-2D.app\n' "$ROOT"
printf '[packaging]   %s/dist/android/rotk3-hd2d.apk\n' "$ROOT"
