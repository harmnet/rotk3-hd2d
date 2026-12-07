#!/bin/bash
set -e
cd "$(dirname "$0")/.."
tools/node_modules/.bin/esbuild app/src/main.ts --bundle --format=iife --target=es2020 --outfile=app/app.js --log-level=warning
echo "dev build ok -> app/app.js"
