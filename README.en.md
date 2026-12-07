# Sangokushi Retsuden HD-2D (Fan Remake)

An open-source, non-commercial HD-2D fan remake of the 1991 SEGA Mega Drive strategy game **Sangokushi Retsuden: Ransei no Eiyuutachi**.

- **Stack**: TypeScript + DOM + Canvas2D/WebGL2, esbuild bundle, no runtime dependencies, fully offline assets
- **Content**: 337 Three Kingdoms officers, 40 cities, 3 scenarios (189 / 200 / 215), 17 factions
- **Features**: original turn structure and 19 commands, field/siege battles, duels, officer capture/loyalty, custom officers & custom rulers, custom AI difficulty (presets + fine-tuning), keyboard / mouse / trackpad / Bluetooth gamepad support, responsive desktop & mobile landscape UI
- **Builds**: macOS WKWebView app, Android WebView APK, static web build
- **Original assets**: 22 BGM tracks were used in the local build but are **not included** in this repository (copyright); the game falls back to silence. See [docs/OPEN-SOURCE.md](docs/OPEN-SOURCE.md).

![Main map](docs/screenshots/21_bigtext_main.png)
![Battle](docs/screenshots/22_bigtext_battle.png)

## Build

~~~bash
cd tools && npm install && cd ..
bash tools/build_dev.sh
bash tools/build_web.sh
bash tools/serve.sh   # http://127.0.0.1:8099/app/index.html
# optional native builds (requires Xcode / Android SDK):
bash packaging/build_all.sh
~~~

## License

Code is MIT licensed. The original game, characters, ROM, manuals and soundtrack are copyrighted by SEGA and their respective owners; this project is an unofficial, non-commercial fan work and is not affiliated with SEGA. See [docs/OPEN-SOURCE.md](docs/OPEN-SOURCE.md) and [LICENSE](LICENSE).
