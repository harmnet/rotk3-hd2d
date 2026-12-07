#!/bin/bash
# 构建纯静态网页版：web-dist/
set -e
cd "$(dirname "$0")/.."
mkdir -p web-dist/assets
tools/node_modules/.bin/esbuild app/src/main.ts --bundle --format=iife --target=es2020 --outfile=web-dist/app.js --log-level=warning
cp app/index.html web-dist/index.html
cp app/styles.css web-dist/styles.css
# 静态资源：优先使用生成的 hd2d 资产
rm -rf web-dist/assets/hd2d
mkdir -p web-dist/assets
mkdir -p web-dist/assets/hd2d
rsync -a --delete --exclude 'portrait_*.png' --exclude 'appicon.png' --exclude 'manifest.json' --exclude 'unit_banner_a.png' assets/hd2d/ web-dist/assets/hd2d/
mkdir -p web-dist/assets/audio
rm -rf web-dist/assets/audio/bgm
mkdir -p web-dist/assets/audio/bgm
# 原版 BGM 受版權保護，不進倉庫；若本機存在才複製，CI/GitHub Pages 會自動靜音
if [ -d assets/audio/bgm ] && [ "$(ls -A assets/audio/bgm 2>/dev/null)" ]; then
  cp -R assets/audio/bgm/. web-dist/assets/audio/bgm/
fi
# 原始参考（UI 可能用到）
# 原始参考（UI 可能用到）
echo "built -> web-dist/"
ls -la web-dist | head