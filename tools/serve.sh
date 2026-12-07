#!/bin/bash
# 本地开发服务器：仓库根目录启动，访问 http://127.0.0.1:8099/app/
cd "$(dirname "$0")/.."
pkill -f "http.server 8099" 2>/dev/null
nohup python3 -m http.server 8099 >/tmp/rotk3_http.log 2>&1 &
sleep 0.6
echo "http://127.0.0.1:8099/app/"
