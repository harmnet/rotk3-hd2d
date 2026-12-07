# Sangokushi Retsuden HD-2D — English Documentation

An unofficial, non-commercial HD-2D fan remake of the 1991 SEGA Mega Drive strategy game **Sangokushi Retsuden: Ransei no Eiyuutachi** (三國志列傳 亂世群英).

## Quick Start

~~~bash
cd tools && npm install && cd ..
bash tools/build_dev.sh
bash tools/build_web.sh
bash tools/serve.sh
# open http://127.0.0.1:8099/app/index.html
~~~

Native builds (optional): macOS app via packaging/mac/build.sh, Android APK via packaging/android/build.sh. See docs/OPEN-SOURCE.md.

## Features

- 337 Three Kingdoms officers (all with AI portraits), 40 cities, 17 factions, 3 scenarios: 189, 200, 215.
- Original-style turn loop: two months per turn; domestic/diplomacy/military commands in odd months, marching in even months.
- 19 commands, field battles and siege battles, duels, officer loyalty, capture and wound recovery.
- Custom officers (choose from 344 portraits), custom rulers with start city selection, custom AI difficulty (presets plus fine tuning).
- Keyboard, mouse, trackpad and Bluetooth gamepad support.
- Desktop and mobile landscape UI; enlarged text and accessible focus ring for gamepad.

## Controls

| Input | Action |
| --- | --- |
| Mouse/trackpad left click | Select buttons, cities, officers, commands |
| Mouse double-click city | Open city details |
| Mouse drag / wheel | Pan / zoom map |
| Mouse right click | Back / close panel (same as Esc) |
| Keyboard | Esc back, Enter confirm, arrow keys navigate menus |
| Gamepad D-pad / left stick | Move focus |
| Gamepad A / B | Confirm / back |
| Gamepad X / Y | Log / officer roster |
| Gamepad LB / RB | Switch tabs / paginate |
| Gamepad Start / Select | System menu / controls help |

## Screenshots

Main map (text size enlarged):
![Main map](../screenshots/21_bigtext_main.png)

Battle (HD-2D battlefield with unit sprites):
![Battle](../screenshots/22_bigtext_battle.png)

Mobile landscape:
![Mobile](../screenshots/23_bigtext_mobile.png)

Custom officer editor with portrait selection:
![Custom officer](../screenshots/13_custom_editor.png)

Portrait picker (344 portraits):
![Portrait picker](../screenshots/17_portrait_picker.png)

Officer roster:
![Roster](../screenshots/14_roster.png)

Gamepad focus:
![Gamepad](../screenshots/18_gamepad_main.png)

## Documentation

- [Game guide (English)](GAME-GUIDE.md)
- [Open-source and licensing](../OPEN-SOURCE.md)
- [Verification report (Chinese)](../verification.md)
- [Game rules and data fidelity (Chinese)](../game-rules.md)

## License

Code is MIT licensed. Original game, characters, ROM, manuals and soundtrack are copyrighted by SEGA. This is an unofficial non-commercial fan project, not affiliated with SEGA. Original ROM/manuals/BGM are not included in this repository.
