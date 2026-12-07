#!/usr/bin/env bash
# 三國志列傳 HD-2D — macOS 原生壳构建脚本 (Swift + WKWebView)
#
# 用法:
#   ./build.sh                 # 从 ../../web-dist 打包，产物在 ../../dist/mac/
#   SRC=/path/to/site ./build.sh
#   ARCHS="arm64 x86_64" ./build.sh   # 默认尝试通用二进制（失败自动退回 arm64）
#
# 环境变量:
#   SRC   静态站源目录，默认 <repo>/web-dist
#   DIST  输出目录，默认 <repo>/dist/mac
#   ARCHS 目标架构列表，默认 "arm64 x86_64"
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT="$(cd "$SCRIPT_DIR/../.." && pwd)"
SRC="${SRC:-$ROOT/web-dist}"
DIST="${DIST:-$ROOT/dist/mac}"
APP_NAME="三國志列傳 HD-2D"
EXE_NAME="ROTK3HD2D"
BUILD_DIR="$SCRIPT_DIR/build"
APP_PATH="$DIST/$APP_NAME.app"
MIN_MACOS="12.0"
ARCHS="${ARCHS:-arm64 x86_64}"

log()  { printf '[mac/build] %s\n' "$*"; }
warn() { printf '[mac/build] WARN: %s\n' "$*" >&2; }
die()  { printf '[mac/build] ERROR: %s\n' "$*" >&2; exit 1; }

log "repo:   $ROOT"
log "source: $SRC"
log "dist:   $DIST"

# ---------- 前置检查 ----------
[ -d "$SRC" ] || die "静态站源目录不存在：${SRC}（请先产出版 web-dist，或用 SRC=... 指定）"
[ -f "$SRC/index.html" ] || die "源目录缺少 index.html：$SRC/index.html"
command -v xcrun >/dev/null 2>&1 || die "找不到 xcrun，请安装 Xcode / Command Line Tools"
xcrun --find swiftc >/dev/null 2>&1 || die "找不到 swiftc，请安装 Xcode Command Line Tools"
command -v iconutil >/dev/null 2>&1 || die "找不到 iconutil（macOS 自带）"
command -v codesign >/dev/null 2>&1 || die "找不到 codesign（macOS 自带）"
command -v plutil >/dev/null 2>&1 || die "找不到 plutil（macOS 自带）"
command -v python3 >/dev/null 2>&1 || die "找不到 python3，图标生成需要 Python 3 + Pillow"
python3 -c "import PIL" >/dev/null 2>&1 || die "python3 缺少 Pillow：请执行 python3 -m pip install pillow"
xcrun --find lipo >/dev/null 2>&1 || die "找不到 lipo"

# ---------- 清理 ----------
rm -rf "$BUILD_DIR"
mkdir -p "$BUILD_DIR" "$DIST"
rm -rf "$APP_PATH"

# ---------- 1. 图标 ----------
log "生成应用图标 (AppIcon.icns)…"
ASSETS_DIR="$ROOT/assets/hd2d"
python3 "$ROOT/packaging/make_icon.py" \
    --iconset "$BUILD_DIR/AppIcon.iconset" \
    --assets "$ASSETS_DIR" \
    || die "图标生成失败"
iconutil -c icns "$BUILD_DIR/AppIcon.iconset" -o "$BUILD_DIR/AppIcon.icns" \
    || die "iconutil 生成 icns 失败"

# ---------- 2. 编译 Swift ----------
compile_arch() {
    local arch="$1"
    local out="$2"
    xcrun swiftc \
        -swift-version 5 \
        -O \
        -whole-module-optimization \
        -target "${arch}-apple-macosx${MIN_MACOS}" \
        -framework AppKit \
        -framework WebKit \
        -o "$out" \
        "$SCRIPT_DIR/Sources/main.swift"
}

BINARIES=()
for arch in $ARCHS; do
    log "编译 ${arch}..."
    if compile_arch "$arch" "$BUILD_DIR/${EXE_NAME}-${arch}"; then
        BINARIES+=("$BUILD_DIR/${EXE_NAME}-${arch}")
    else
        if [ "$arch" = "arm64" ]; then
            die "arm64 编译失败（Apple Silicon 为本机必需架构）"
        fi
        warn "$arch 编译失败，跳过该架构"
    fi
done
[ "${#BINARIES[@]}" -gt 0 ] || die "没有任何架构编译成功"

if [ "${#BINARIES[@]}" -gt 1 ]; then
    log "生成通用二进制 (universal)…"
    xcrun lipo -create "${BINARIES[@]}" -output "$BUILD_DIR/$EXE_NAME" \
        || die "lipo 合并架构失败"
else
    cp "${BINARIES[0]}" "$BUILD_DIR/$EXE_NAME"
fi
chmod 755 "$BUILD_DIR/$EXE_NAME"

# ---------- 3. 组装 .app ----------
log "组装 .app 目录结构…"
APP_CONTENTS="$APP_PATH/Contents"
mkdir -p "$APP_CONTENTS/MacOS" "$APP_CONTENTS/Resources"
cp "$BUILD_DIR/$EXE_NAME" "$APP_CONTENTS/MacOS/$EXE_NAME"
chmod 755 "$APP_CONTENTS/MacOS/$EXE_NAME"
cp "$SCRIPT_DIR/Info.plist" "$APP_CONTENTS/Info.plist"
chmod 644 "$APP_CONTENTS/Info.plist"
cp "$BUILD_DIR/AppIcon.icns" "$APP_CONTENTS/Resources/AppIcon.icns"

# 静态站 -> Contents/Resources/web（相对路径在 loadFileURL 的 read access 范围内）
ditto "$SRC" "$APP_CONTENTS/Resources/web" || die "拷贝静态站到 web/ 失败"
find "$APP_CONTENTS/Resources/web" -name '.DS_Store' -delete 2>/dev/null || true
[ -f "$APP_CONTENTS/Resources/web/index.html" ] || die "打包后缺少 Resources/web/index.html"

# 清理编译中间文件，避免误签入包内（.app 内本来也不应有）
rm -rf "$BUILD_DIR"/*.dSYM 2>/dev/null || true

# ---------- 4. 校验 Info.plist ----------
plutil -lint "$APP_CONTENTS/Info.plist" || die "Info.plist 语法校验失败"

# ---------- 5. ad-hoc 签名 ----------
log "ad-hoc 签名 (codesign --force --deep -s -)…"
chmod -R u+w "$APP_PATH"
if ! codesign --force --deep --sign - "$APP_PATH" 2>"$BUILD_DIR/codesign.log"; then
    cat "$BUILD_DIR/codesign.log" >&2
    die "codesign 签名失败"
fi
if ! codesign --verify --deep --strict --verbose=2 "$APP_PATH" 2>&1 | sed 's|^|[mac/build]   |'; then
    die "codesign 校验（--verify --deep --strict）失败"
fi

# ---------- 6. 输出摘要 ----------
ARCH_USED="$(xcrun lipo -archs "$APP_CONTENTS/MacOS/$EXE_NAME" 2>/dev/null || echo unknown)"
EXE_BYTES="$(stat -f%z "$APP_CONTENTS/MacOS/$EXE_NAME")"
APP_SIZE="$(du -sh "$APP_PATH" | awk '{print $1}')"
WEB_SIZE="$(du -sh "$APP_CONTENTS/Resources/web" | awk '{print $1}')"
BUNDLE_ID="$(/usr/libexec/PlistBuddy -c 'Print :CFBundleIdentifier' "$APP_CONTENTS/Info.plist")"
SIG_INFO="$(codesign -dv "$APP_PATH" 2>&1 | grep -E 'Signature|Identifier|Format' | tr '\n' ';')"

log "构建完成 ✅"
log "  产物:     $APP_PATH"
log "  大小:     ${APP_SIZE}（可执行文件 ${EXE_BYTES} B，web 资源 ${WEB_SIZE}）"
log "  架构:     $ARCH_USED"
log "  BundleID: $BUNDLE_ID"
log "  签名:     $SIG_INFO"
