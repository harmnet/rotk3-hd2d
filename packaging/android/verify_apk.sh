#!/usr/bin/env bash
# 三國志列傳 HD-2D — APK 校验函数（被 build.sh / build_manual.sh source）
# 用法: source verify_apk.sh && verify_apk /path/to/app.apk
set -euo pipefail

verify_apk() {
    local apk="$1"
    local android_home="${ANDROID_HOME:-${ANDROID_SDK_ROOT:-$HOME/Library/Android/sdk}}"
    local bt_dir=""
    if [ -n "${BUILD_TOOLS:-}" ] && [ -d "${BUILD_TOOLS}" ]; then
        bt_dir="${BUILD_TOOLS}"
    elif [ -n "${BT_VERSION:-}" ] && [ -d "${android_home}/build-tools/${BT_VERSION}" ]; then
        bt_dir="${android_home}/build-tools/${BT_VERSION}"
    elif [ -d "${android_home}/build-tools/34.0.0" ]; then
        bt_dir="${android_home}/build-tools/34.0.0"
    else
        bt_dir="$(ls -d "${android_home}"/build-tools/*/ 2>/dev/null | head -n 1 || true)"
        bt_dir="${bt_dir%/}"
    fi
    [ -n "${bt_dir}" ] && [ -d "${bt_dir}" ] || { printf '[android/build] ERROR: 找不到 build-tools（ANDROID_HOME=%s）\n' "${android_home}" >&2; return 1; }
    local apksigner="${bt_dir}/apksigner"
    local aapt="${bt_dir}/aapt"
    local zipalign="${bt_dir}/zipalign"
    [ -x "${apksigner}" ] || { printf '[android/build] ERROR: 缺少 apksigner: %s\n' "${apksigner}" >&2; return 1; }
    [ -f "${apk}" ] || { printf '[android/build] ERROR: APK 不存在: %s\n' "${apk}" >&2; return 1; }

    printf '[android/build] 校验 APK：%s\n' "${apk}"

    printf '[android/build] --- apksigner verify ---\n'
    "${apksigner}" verify --verbose --print-certs "${apk}" | sed 's|^|[android/build]   |'

    printf '[android/build] --- aapt dump badging ---\n'
    "${aapt}" dump badging "${apk}" | grep -E "^(package|application-label|launchable-activity|sdkVersion|targetSdkVersion|uses-permission)" | sed 's|^|[android/build]   |'
    local pkg
    pkg="$("${aapt}" dump badging "${apk}" | awk -F"'" '/^package:/ {print $2; exit}')"
    [ "${pkg}" = "com.qkzz.rotk3hd2d" ] || { printf '[android/build] ERROR: 包名不符，期望 com.qkzz.rotk3hd2d，实际 %s\n' "${pkg}" >&2; return 1; }

    printf '[android/build] --- APK 内容检查 (assets/web/index.html) ---\n'
    local listing
    listing="$(unzip -l "${apk}")"
    if ! printf '%s\n' "${listing}" | grep -q "assets/web/index.html"; then
        printf '[android/build] ERROR: APK 内缺少 assets/web/index.html\n' >&2
        return 1
    fi
    local asset_count
    asset_count="$(printf '%s\n' "${listing}" | grep -c "assets/web/" || true)"
    printf '[android/build]   assets/web 条目数: %s\n' "${asset_count}"
    printf '%s\n' "${listing}" | grep "assets/web/index.html" | sed 's|^|[android/build]   |'

    printf '[android/build] --- zipalign 检查 ---\n'
    if [ -x "${zipalign}" ]; then
        "${zipalign}" -c -v 4 "${apk}" >/dev/null 2>&1 && printf '[android/build]   zipalign: OK (4-byte aligned)\n' \
            || { printf '[android/build] ERROR: zipalign 检查失败\n' >&2; return 1; }
    else
        printf '[android/build]   WARN: 无 zipalign，跳过\n'
    fi
    printf '[android/build] APK 校验通过 ✅\n'
}
