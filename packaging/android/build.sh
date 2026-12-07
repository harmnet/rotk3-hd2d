#!/usr/bin/env bash
# 三國志列傳 HD-2D — Android APK 构建脚本（Gradle 优先，失败自动 fallback 手工构建）
#
# 用法:
#   ./build.sh                       # 默认源目录 <repo>/web-dist，产物 <repo>/dist/android/rotk3-hd2d.apk
#   SRC=/path/to/site ./build.sh
#   FORCE_MANUAL=1 ./build.sh        # 跳过 Gradle，直接用 android.jar + aapt2 + d8 手工构建
#
# 环境变量:
#   SRC        静态站源目录，默认 <repo>/web-dist
#   DIST       输出目录，默认 <repo>/dist/android
#   ANDROID_HOME / ANDROID_SDK_ROOT  Android SDK，默认 $HOME/Library/Android/sdk
#   BT_VERSION build-tools 版本，默认自动探测（优先 34.0.0）
#   DEBUG_KEYSTORE  手工构建使用的调试签名库，默认 packaging/android/.debug.keystore
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT="$(cd "$SCRIPT_DIR/../.." && pwd)"
SRC="${SRC:-$ROOT/web-dist}"
DIST="${DIST:-$ROOT/dist/android}"
ANDROID_HOME="${ANDROID_HOME:-$HOME/Library/Android/sdk}"
export ANDROID_HOME
export ANDROID_SDK_ROOT="${ANDROID_SDK_ROOT:-$ANDROID_HOME}"
APK_NAME="rotk3-hd2d.apk"
APK_OUT="$DIST/$APK_NAME"
ASSETS_DIR="$SCRIPT_DIR/app/src/main/assets"
BUILD_LOG="$SCRIPT_DIR/build/gradle-build.log"

log()  { printf '[android/build] %s\n' "$*"; }
warn() { printf '[android/build] WARN: %s\n' "$*" >&2; }
die()  { printf '[android/build] ERROR: %s\n' "$*" >&2; exit 1; }

log "repo:    ${ROOT}"
log "source:  ${SRC}"
log "dist:    ${DIST}"
log "sdk:     ${ANDROID_HOME}"

# ---------- 前置检查 ----------
[ -d "$SRC" ] || die "静态站源目录不存在：${SRC}（请先产出版 web-dist，或用 SRC=... 指定）"
[ -f "$SRC/index.html" ] || die "源目录缺少 index.html：${SRC}/index.html"
[ -d "$ANDROID_HOME" ] || die "找不到 Android SDK：${ANDROID_HOME}（可设置 ANDROID_HOME）"
[ -d "$ANDROID_HOME/platforms" ] || die "SDK 缺少 platforms 目录"
[ -d "$ANDROID_HOME/build-tools" ] || die "SDK 缺少 build-tools 目录"
command -v java >/dev/null 2>&1 || die "找不到 java，需 JDK 17"
JAVA_MAJOR="$(java -version 2>&1 | awk -F '[".]' '/version/ {print $2; exit}')"
if [ -n "$JAVA_MAJOR" ] && [ "$JAVA_MAJOR" -lt 17 ] 2>/dev/null; then
    die "检测到 Java ${JAVA_MAJOR}，Gradle/AGP 需要 JDK 17+"
fi
command -v python3 >/dev/null 2>&1 || die "找不到 python3（图标生成需要 Pillow）"
python3 -c "import PIL" >/dev/null 2>&1 || die "python3 缺少 Pillow：python3 -m pip install pillow"

mkdir -p "$DIST" "$SCRIPT_DIR/build"

# ---------- 1. 拷贝静态站到 assets/web ----------
log "拷贝静态站到 app/src/main/assets/web …"
rm -rf "$ASSETS_DIR/web"
mkdir -p "$ASSETS_DIR"
ditto "$SRC" "$ASSETS_DIR/web" || die "拷贝静态站失败"
find "$ASSETS_DIR/web" -name '.DS_Store' -delete 2>/dev/null || true
[ -f "$ASSETS_DIR/web/index.html" ] || die "复制后缺少 assets/web/index.html"
WEB_FILES="$(find "$ASSETS_DIR/web" -type f | wc -l | tr -d ' ')"
WEB_SIZE="$(du -sh "$ASSETS_DIR/web" | awk '{print $1}')"
log "web/ 就位：${WEB_FILES} 个文件，${WEB_SIZE}"

# ---------- 2. 生成 launcher 图标 ----------
log "生成 Android 图标（mipmap-*）…"
python3 "$ROOT/packaging/make_icon.py" \
    --android-res "$SCRIPT_DIR/app/src/main/res" \
    --assets "$ROOT/assets/hd2d" \
    || die "图标生成失败"

# ---------- 3. Gradle 构建 ----------
if [ "${FORCE_MANUAL:-0}" = "1" ]; then
    log "FORCE_MANUAL=1，跳过 Gradle，使用手工构建"
    exec "$SCRIPT_DIR/build_manual.sh"
fi

cd "$SCRIPT_DIR"
GRADLE_BIN=""
if [ -x "./gradlew" ]; then
    GRADLE_BIN="./gradlew"
else
    GRADLE_BIN="$(command -v gradle || true)"
    [ -n "$GRADLE_BIN" ] || die "找不到 gradlew / gradle"
fi
log "使用 Gradle：${GRADLE_BIN}"
log "运行 assembleDebug（完整日志：${BUILD_LOG}）…"
set +e
"$GRADLE_BIN" --no-daemon --console=plain assembleDebug >"$BUILD_LOG" 2>&1
GRADLE_STATUS=$?
set -e
if [ "$GRADLE_STATUS" -ne 0 ]; then
    warn "Gradle 构建失败（退出码 ${GRADLE_STATUS}），日志尾部："
    tail -n 60 "$BUILD_LOG" >&2 || true
    warn "回退到手工构建 build_manual.sh（android.jar + aapt2 + d8 + zipalign + apksigner）"
    exec "$SCRIPT_DIR/build_manual.sh"
fi
tail -n 8 "$BUILD_LOG"

APK_SRC="$(ls -t app/build/outputs/apk/debug/*.apk 2>/dev/null | head -n 1 || true)"
[ -n "$APK_SRC" ] || die "Gradle 构建成功但找不到 app/build/outputs/apk/debug/*.apk"
cp "$APK_SRC" "$APK_OUT" || die "拷贝 APK 到 dist 失败"
log "已复制 APK：${APK_SRC} -> ${APK_OUT}"

# ---------- 4. 校验 ----------
# shellcheck disable=SC1091
source "$SCRIPT_DIR/verify_apk.sh"

verify_apk "$APK_OUT"

# ---------- 5. 摘要 ----------
APK_SIZE="$(du -sh "$APK_OUT" | awk '{print $1}')"
APK_BYTES="$(stat -f%z "$APK_OUT")"
log "构建完成 ✅"
log "  产物:     ${APK_OUT}"
log "  大小:     ${APK_SIZE}（${APK_BYTES} bytes）"
log "  web 资源: ${WEB_SIZE} / ${WEB_FILES} files"
