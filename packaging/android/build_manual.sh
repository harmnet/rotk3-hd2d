#!/usr/bin/env bash
# 三國志列傳 HD-2D — 手工 APK 构建（无需 Gradle / AGP / Maven 网络）
#
# 仅依赖本机 Android SDK：android.jar + aapt2 + javac + d8 + zipalign + apksigner + keytool
# 用法: ./build_manual.sh  （同样支持 SRC / DIST / ANDROID_HOME / BT_VERSION 环境变量）
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT="$(cd "$SCRIPT_DIR/../.." && pwd)"
SRC="${SRC:-$ROOT/web-dist}"
DIST="${DIST:-$ROOT/dist/android}"
ANDROID_HOME="${ANDROID_HOME:-$HOME/Library/Android/sdk}"
export ANDROID_HOME
export ANDROID_SDK_ROOT="${ANDROID_SDK_ROOT:-$ANDROID_HOME}"
APK_OUT="$DIST/rotk3-hd2d.apk"
WORK="$SCRIPT_DIR/build/manual"
ASSETS_DIR="$SCRIPT_DIR/app/src/main/assets"
RES_DIR="$SCRIPT_DIR/app/src/main/res"
JAVA_DIR="$SCRIPT_DIR/app/src/main/java"
MANIFEST_SRC="$SCRIPT_DIR/app/src/main/AndroidManifest.xml"
KEYSTORE="${DEBUG_KEYSTORE:-$SCRIPT_DIR/.debug.keystore}"
KEYSTORE_PASS="android"
KEY_ALIAS="androiddebugkey"
MIN_SDK=24
TARGET_SDK=34
VERSION_CODE=1
VERSION_NAME="1.0.0"

log()  { printf '[android/manual] %s\n' "$*"; }
die()  { printf '[android/manual] ERROR: %s\n' "$*" >&2; exit 1; }

log "手工构建模式（android.jar + aapt2 + d8 + zipalign + apksigner）"
log "repo:   ${ROOT}"
log "source: ${SRC}"
log "dist:   ${DIST}"
log "sdk:    ${ANDROID_HOME}"

# ---------- 前置检查 ----------
[ -d "$SRC" ] || die "静态站源目录不存在：${SRC}"
[ -f "$SRC/index.html" ] || die "源目录缺少 index.html：${SRC}/index.html"
[ -d "$ANDROID_HOME" ] || die "找不到 Android SDK：${ANDROID_HOME}"
command -v java >/dev/null 2>&1 || die "找不到 java"
command -v javac >/dev/null 2>&1 || die "找不到 javac，需要 JDK 17"
command -v keytool >/dev/null 2>&1 || die "找不到 keytool，需要 JDK 17"
command -v zip >/dev/null 2>&1 || die "找不到 zip"
command -v unzip >/dev/null 2>&1 || die "找不到 unzip"
python3 -c "import PIL" >/dev/null 2>&1 || die "python3 缺少 Pillow"

# ---------- 选 build-tools / platform ----------
BT_DIR=""
if [ -n "${BT_VERSION:-}" ]; then
    BT_DIR="$ANDROID_HOME/build-tools/${BT_VERSION}"
else
    for v in 34.0.0 35.0.0 35.0.1 36.0.0 34.0.0; do
        if [ -d "$ANDROID_HOME/build-tools/$v" ]; then BT_DIR="$ANDROID_HOME/build-tools/$v"; break; fi
    done
    if [ -z "$BT_DIR" ]; then
        BT_DIR="$(ls -d "$ANDROID_HOME"/build-tools/*/ 2>/dev/null | head -n 1 || true)"
        BT_DIR="${BT_DIR%/}"
    fi
fi
[ -n "$BT_DIR" ] && [ -d "$BT_DIR" ] || die "找不到 build-tools（ANDROID_HOME=${ANDROID_HOME}）"
AAPT2="$BT_DIR/aapt2"
D8="$BT_DIR/d8"
ZIPALIGN="$BT_DIR/zipalign"
APKSIGNER="$BT_DIR/apksigner"
for tool in "$AAPT2" "$D8" "$ZIPALIGN" "$APKSIGNER"; do
    [ -x "$tool" ] || die "缺少 build-tools 工具：${tool}"
done

PLATFORM=""
for p in android-34 android-35 android-36; do
    if [ -d "$ANDROID_HOME/platforms/$p" ]; then PLATFORM="$p"; break; fi
done
if [ -z "$PLATFORM" ]; then
    PLATFORM="$(ls "$ANDROID_HOME/platforms" 2>/dev/null | head -n 1 || true)"
fi
[ -n "$PLATFORM" ] || die "找不到 android platform"
ANDROID_JAR="$ANDROID_HOME/platforms/$PLATFORM/android.jar"
[ -f "$ANDROID_JAR" ] || die "缺少 android.jar：${ANDROID_JAR}"
log "build-tools: ${BT_DIR}"
log "platform:    ${PLATFORM}"

# ---------- 1. 拷贝静态站 + 图标 ----------
log "拷贝静态站到 assets/web …"
rm -rf "$ASSETS_DIR/web"
mkdir -p "$ASSETS_DIR"
ditto "$SRC" "$ASSETS_DIR/web" || die "拷贝静态站失败"
find "$ASSETS_DIR/web" -name '.DS_Store' -delete 2>/dev/null || true
[ -f "$ASSETS_DIR/web/index.html" ] || die "复制后缺少 assets/web/index.html"

log "生成 launcher 图标 …"
python3 "$ROOT/packaging/make_icon.py" --android-res "$RES_DIR" --assets "$ROOT/assets/hd2d" \
    || die "图标生成失败"

# ---------- 2. aapt2 编译 + 链接资源 ----------
rm -rf "$WORK"
mkdir -p "$WORK/gen" "$WORK/classes" "$WORK/dex" "$DIST"

log "aapt2 compile 资源 …"
"$AAPT2" compile --dir "$RES_DIR" -o "$WORK/res.zip" || die "aapt2 compile 失败"

log "为手工构建生成带 package 属性的 manifest …"
python3 - "$MANIFEST_SRC" "$WORK/AndroidManifest.xml" <<'PY'
import sys
src, dst = sys.argv[1], sys.argv[2]
with open(src, encoding="utf-8") as fh:
    data = fh.read()
head = data.split(">", 1)[0]
if "package=" not in head:
    data = data.replace("<manifest ", '<manifest package="com.qkzz.rotk3hd2d" ', 1)
with open(dst, "w", encoding="utf-8") as fh:
    fh.write(data)
PY
[ -f "$WORK/AndroidManifest.xml" ] || die "生成手工 manifest 失败"

log "aapt2 link 打包资源与 assets …"
"$AAPT2" link \
    -o "$WORK/base.apk" \
    -I "$ANDROID_JAR" \
    --manifest "$WORK/AndroidManifest.xml" \
    -R "$WORK/res.zip" \
    -A "$ASSETS_DIR" \
    --java "$WORK/gen" \
    --min-sdk-version "$MIN_SDK" \
    --target-sdk-version "$TARGET_SDK" \
    --version-code "$VERSION_CODE" \
    --version-name "$VERSION_NAME" \
    --auto-add-overlay \
    || die "aapt2 link 失败"

# ---------- 3. javac + d8 ----------
JAVA_SRCS="$(find "$JAVA_DIR" "$WORK/gen" -name '*.java' | sort)"
[ -n "$JAVA_SRCS" ] || die "找不到 Java 源文件"
log "javac 编译 …"
# shellcheck disable=SC2086
javac -encoding UTF-8 -source 8 -target 8 -bootclasspath "$ANDROID_JAR" \
    -d "$WORK/classes" $JAVA_SRCS 2> "$WORK/javac.log" || {
        cat "$WORK/javac.log" >&2
        die "javac 编译失败"
    }

log "jar + d8 生成 classes.dex …"
jar cf "$WORK/classes.jar" -C "$WORK/classes" . || die "打包 classes.jar 失败"
"$D8" --lib "$ANDROID_JAR" --min-api "$MIN_SDK" --output "$WORK/dex" "$WORK/classes.jar" \
    || die "d8 处理 classes.jar 失败"
[ -f "$WORK/dex/classes.dex" ] || die "d8 未生成 classes.dex"

# ---------- 4. 合成 / 对齐 / 签名 ----------
log "合成 APK（加入 classes.dex）…"
cp "$WORK/base.apk" "$WORK/unsigned.apk"
( cd "$WORK/dex" && zip -X -q "$WORK/unsigned.apk" classes.dex ) || die "加入 classes.dex 失败"

log "zipalign 对齐 …"
"$ZIPALIGN" -f -p 4 "$WORK/unsigned.apk" "$WORK/aligned.apk" || die "zipalign 失败"

if [ ! -f "$KEYSTORE" ]; then
    log "生成调试签名库：${KEYSTORE}"
    keytool -genkeypair -v \
        -keystore "$KEYSTORE" \
        -storepass "$KEYSTORE_PASS" \
        -keypass "$KEYSTORE_PASS" \
        -alias "$KEY_ALIAS" \
        -keyalg RSA -keysize 2048 -validity 10000 \
        -dname "CN=Android Debug,O=Android,C=US" >"$WORK/keytool.log" 2>&1 \
        || { cat "$WORK/keytool.log" >&2; die "生成 keystore 失败"; }
fi

log "apksigner 签名 …"
"$APKSIGNER" sign \
    --ks "$KEYSTORE" \
    --ks-pass "pass:$KEYSTORE_PASS" \
    --key-pass "pass:$KEYSTORE_PASS" \
    --ks-key-alias "$KEY_ALIAS" \
    --min-sdk-version "$MIN_SDK" \
    --out "$APK_OUT" \
    "$WORK/aligned.apk" || die "apksigner 签名失败"

# ---------- 5. 校验 + 摘要 ----------
# shellcheck disable=SC1091
source "$SCRIPT_DIR/verify_apk.sh"
verify_apk "$APK_OUT"

APK_SIZE="$(du -sh "$APK_OUT" | awk '{print $1}')"
APK_BYTES="$(stat -f%z "$APK_OUT")"
WEB_SIZE="$(du -sh "$ASSETS_DIR/web" | awk '{print $1}')"
log "手工构建完成 ✅"
log "  产物: ${APK_OUT}"
log "  大小: ${APK_SIZE}（${APK_BYTES} bytes）"
log "  web:  ${WEB_SIZE}"
log "  签名: debug keystore（${KEYSTORE}）"
