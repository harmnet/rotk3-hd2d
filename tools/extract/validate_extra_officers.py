#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""校验 docs/data/officers_extra.json（扩充武将表）。

检查项：
  1. JSON 可读、顶层结构、每名武將必填字段
  2. 姓名重複（與 docs/data/officers.json 既有 170 人、以及本檔案內部）
  3. stats 數值範圍（体 40-135 / 武 20-140 / 知 20-140 / 德 20-100）
  4. loyalty 數值範圍（50-99；君主/在野可 null）
  5. appearance 長度（12-24 個漢字，含標點不計）
  6. kind 只能是 lord / subordinate / wild / absent，且各 kind 欄位齊全
  7. faction 必須是已知勢力；subordinate 的 city 必須在該劇本中屬於該勢力
     （territories_derived + NPC 君主補全，補全表鏡像 tools/build_appdata.py 的 NPC_OWNERS）
  8. 每城每劇本新增武將 ≤ 6 人
  9. 輸出統計：各劇本新增人數、各勢力人數、每城人數、與既有武將合計的擁擠度

用法：
  python3 tools/extract/validate_extra_officers.py
"""
import json
import re
import sys
from collections import Counter, defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
DOCS = ROOT / "docs" / "data"
EXTRA_PATH = DOCS / "officers_extra.json"
BASE_PATH = DOCS / "officers.json"
SCEN_PATH = DOCS / "scenarios.json"
CITIES_PATH = DOCS / "cities.json"

# 與 tools/build_appdata.py 的 NPC_OWNERS 保持一致（7 名 NPC 君主補全）
# 189: 公孫瓚2 孔融5 陶謙6 袁術9 王朗10 劉焉37/38 張魯31 士燮20
# 200: 張魯31 士燮20/29
# 215: 無 NPC 君主（皆已併入曹操/孫權）
NPC_OWNERS = {
    1: {"公孫瓚": [2], "孔融": [5], "陶謙": [6], "袁術": [9], "王朗": [10],
        "劉焉": [37, 38], "張魯": [31], "士燮": [20]},
    2: {"張魯": [31], "士燮": [20, 29]},
    3: {},
}

FACTIONS = ["劉備", "曹操", "孫堅", "孫權", "董卓", "袁紹", "劉表", "馬騰", "劉璋",
            "公孫瓚", "孔融", "陶謙", "王朗", "張魯", "劉焉", "袁術", "士燮", "公孫康"]

# 日文舊字體/略字 → 繁體，用於「同一人物不同寫法」的重複檢查
# （鏡像 tools/extract/build_data.py 的 CH_VARIANT；避免把 孫権/孫權 當兩個人）
CH_VARIANT = {
    "図": "圖", "楽": "樂", "嬀": "媯", "厳": "嚴", "呉": "吳", "黄": "黃", "覧": "覽",
    "霊": "靈", "蒋": "蔣", "粛": "肅", "徳": "德", "広": "廣", "関": "關", "沢": "澤",
    "当": "當", "顔": "顏", "覇": "霸", "豊": "豐", "対": "對", "戦": "戰", "黒": "黑",
    "竜": "龍", "桜": "櫻", "応": "應", "権": "權", "顕": "顯", "頼": "賴", "総": "總",
    "経": "經", "絵": "繪", "単": "單", "変": "變",
}
SPECIAL_NAMES = {"許緒": "許褚", "姑蔵": "姑臧"}

CJK_RE = re.compile(r"[\u3400-\u4dbf\u4e00-\u9fff]")
KANA_RE = re.compile(r"^[\u30a0-\u30ff\u30fc]+$")

STAT_RANGES = {  # (min, max)
    "stamina": (40, 135),
    "might": (20, 140),
    "intellect": (20, 140),
    "virtue": (20, 100),
}
MAX_PER_CITY = 6
SCENARIO_IDS = ("1", "2", "3")

errors = []
warnings = []


def err(msg):
    errors.append(msg)


def norm_name(s):
    if not isinstance(s, str):
        return s
    s = SPECIAL_NAMES.get(s, s)
    return "".join(CH_VARIANT.get(c, c) for c in s)


def load_json(path):
    try:
        with open(path, encoding="utf-8") as f:
            return json.load(f)
    except Exception as exc:  # noqa: BLE001
        print(f"[FAIL] 無法讀取 {path}: {exc}")
        sys.exit(2)


def build_allowed():
    """回傳 {scenario: {faction: set(city)}} = derived + NPC 補全。"""
    scen_raw = load_json(SCEN_PATH)
    allowed = {sid: defaultdict(set) for sid in (1, 2, 3)}
    for sc in scen_raw["scenarios"]:
        sid = int(sc["id"])
        for fac, cids in (sc.get("territories_derived") or {}).items():
            fac = "孫權" if fac == "孫権" else fac
            for cid in cids:
                allowed[sid][fac].add(int(cid))
    for sid, mapping in NPC_OWNERS.items():
        for fac, cids in mapping.items():
            allowed[sid][fac].update(int(c) for c in cids)
    return allowed


def main():
    extra = load_json(EXTRA_PATH)
    base = load_json(BASE_PATH)
    cities_raw = load_json(CITIES_PATH)
    city_name = {int(c["id"]): c["name_tc"] for c in cities_raw["cities"]}
    allowed = build_allowed()

    if not isinstance(extra, dict) or not isinstance(extra.get("officers"), list):
        print("[FAIL] officers_extra.json 頂層結構必須是 {'officers': [...]}")
        sys.exit(1)
    rows = extra["officers"]

    # 既有 170 人姓名（含異體字正規化）與既有落位統計
    base_names = set()
    base_placements = defaultdict(Counter)  # (scenario, city) -> count
    for o in base["officers"]:
        nm = norm_name(o.get("name_tc") or o.get("name_ja") or "")
        base_names.add(nm)
        for sid in SCENARIO_IDS:
            sc = (o.get("scenarios") or {}).get(sid) or {}
            city = sc.get("city")
            if sc.get("kind") in ("lord", "subordinate", "wild") and city is not None:
                base_placements[(int(sid), int(city))][sc.get("kind")] += 1

    seen = {}
    city_counts = defaultdict(int)  # (scenario, city) -> new officer count
    city_names_new = defaultdict(list)  # (scenario, city) -> [names]
    per_scen_faction = defaultdict(Counter)  # scenario -> faction -> count
    per_scen_kind = defaultdict(Counter)
    active_by_scen = defaultdict(list)
    total = len(rows)

    if total == 0:
        err("officers 為空")

    for idx, o in enumerate(rows, 1):
        tag = f"#{idx}"
        if not isinstance(o, dict):
            err(f"{tag} 不是 object")
            continue
        name = o.get("name")
        tag = f"#{idx} {name or '?'}"
        if not isinstance(name, str) or not name.strip():
            err(f"{tag} 缺少 name")
            continue
        # 1) 重複名
        if name != name.strip():
            err(f"{tag} name 有前後空白")
        norm = norm_name(name)
        if norm in base_names or name in base_names:
            err(f"{tag} 與 docs/data/officers.json 既有武將重複")
        if norm in seen:
            err(f"{tag} 與本檔 #{seen[norm]} 重複")
        else:
            seen[norm] = idx
        if not (1 <= len(name) <= 4) or not all(CJK_RE.match(ch) for ch in name):
            warnings.append(f"{tag} 姓名非 1-4 全漢字（武將名多為 2-3 字）")
        # 2) kana
        kana = o.get("kana")
        if not isinstance(kana, str) or not kana:
            err(f"{tag} 缺少 kana")
        elif not KANA_RE.match(kana):
            err(f"{tag} kana 必須是全形片假名：{kana!r}")
        # 3) stats
        st = o.get("stats")
        if not isinstance(st, dict):
            err(f"{tag} 缺少 stats")
            st = {}
        if set(st.keys()) != set(STAT_RANGES.keys()):
            err(f"{tag} stats 鍵必須是 {sorted(STAT_RANGES)}，實得 {sorted(st.keys())}")
        for key, (lo, hi) in STAT_RANGES.items():
            val = st.get(key)
            if isinstance(val, bool) or not isinstance(val, int):
                err(f"{tag} stats.{key} 必須是整數，實得 {val!r}")
            elif not (lo <= val <= hi):
                err(f"{tag} stats.{key}={val} 超出範圍 {lo}-{hi}")
        # 4) loyalty
        loyalty = o.get("loyalty")
        if loyalty is not None:
            if isinstance(loyalty, bool) or not isinstance(loyalty, int):
                err(f"{tag} loyalty 必須是整數或 null")
            elif not (50 <= loyalty <= 99):
                err(f"{tag} loyalty={loyalty} 超出範圍 50-99")
        # 5) appearance
        app = o.get("appearance")
        if not isinstance(app, str) or not app.strip():
            err(f"{tag} 缺少 appearance")
        else:
            n_cjk = len(CJK_RE.findall(app))
            if not (12 <= n_cjk <= 24):
                err(f"{tag} appearance 漢字數 {n_cjk} 不在 12-24：{app}")
            if re.search(r"[A-Za-z0-9]", app):
                err(f"{tag} appearance 不應含英數：{app}")
        # 6) scenarios
        scs = o.get("scenarios")
        if not isinstance(scs, dict) or set(scs.keys()) != set(SCENARIO_IDS):
            err(f"{tag} scenarios 必須恰有鍵 1/2/3")
            continue
        for sid in SCENARIO_IDS:
            sc = scs.get(sid)
            if not isinstance(sc, dict):
                err(f"{tag} scenarios[{sid}] 不是 object")
                continue
            kind = sc.get("kind")
            if kind not in ("lord", "subordinate", "wild", "absent"):
                err(f"{tag} 劇本{sid} kind 非法：{kind!r}")
                continue
            per_scen_kind[sid][kind] += 1
            if kind == "absent":
                if set(sc.keys()) != {"kind"}:
                    err(f"{tag} 劇本{sid} absent 不應帶 faction/city")
                continue
            if kind == "lord":
                if sc.get("faction") not in (None, name):
                    err(f"{tag} 劇本{sid} lord 的 faction 必須是 null 或本人名")
                if name not in FACTIONS:
                    err(f"{tag} 劇本{sid} lord 但姓名不是合法勢力名")
            if kind == "subordinate":
                fac = sc.get("faction")
                city = sc.get("city")
                if fac not in FACTIONS:
                    err(f"{tag} 劇本{sid} faction 非法：{fac!r}")
                if not isinstance(city, int) or city not in city_name:
                    err(f"{tag} 劇本{sid} city 非法：{city!r}")
                elif fac in FACTIONS and city not in allowed[int(sid)].get(fac, set()):
                    own = sorted(allowed[int(sid)].get(fac, set()))
                    err(f"{tag} 劇本{sid} {fac} 在該劇本不擁有城 {city}({city_name[city]})；"
                        f"{fac} 可用城={own}")
                if fac in FACTIONS:
                    per_scen_faction[sid][fac] += 1
            if kind == "wild":
                if "faction" in sc and sc["faction"] is not None:
                    err(f"{tag} 劇本{sid} wild 不應帶 faction")
                city = sc.get("city")
                if not isinstance(city, int) or city not in city_name:
                    err(f"{tag} 劇本{sid} wild city 非法：{city!r}")
                else:
                    city_counts[(int(sid), city)] += 1
                    city_names_new[(int(sid), city)].append(name)
                    active_by_scen[sid].append(name)
            if kind in ("subordinate", "lord"):
                city = sc.get("city")
                if isinstance(city, int) and city in city_name:
                    city_counts[(int(sid), city)] += 1
                    city_names_new[(int(sid), city)].append(name)
                    active_by_scen[sid].append(name)

    # 8) 每城 ≤ 6
    for (sid, cid), n in sorted(city_counts.items()):
        if n > MAX_PER_CITY:
            err(f"劇本{sid} 城 {cid}({city_name[cid]}) 新增武將 {n} 人 > 上限 {MAX_PER_CITY}："
                + "、".join(city_names_new[(sid, cid)]))

    # ---- 統計輸出 ----
    print("=" * 74)
    print("《三國志列傳 HD-2D》扩充武将表校验")
    print("=" * 74)
    print(f"檔案：{EXTRA_PATH}")
    print(f"新增武將總數：{total} 人（要求 150-175）")
    if not (150 <= total <= 175):
        err(f"新增人數 {total} 不在 150-175")
    print(f"既有武將檔：{len(base['officers'])} 人；合計 {len(base['officers']) + total} 人（不含 7 名 NPC 君主自動補全）")

    print("\n[各劇本新增武將人數]")
    for sid in SCENARIO_IDS:
        cnt = per_scen_kind[sid]
        active = cnt["lord"] + cnt["subordinate"] + cnt["wild"]
        print(f"  劇本{sid}：登場 {active:3d} 人（君主 {cnt['lord']} / 屬下 {cnt['subordinate']} / 在野 {cnt['wild']}）"
              f"，缺席 {cnt['absent']:3d} 人")

    print("\n[各劇本 / 各勢力 新增人數]")
    for sid in SCENARIO_IDS:
        parts = [f"{fac} {n}" for fac, n in sorted(per_scen_faction[sid].items(),
                                                    key=lambda kv: (-kv[1], kv[0]))]
        print(f"  劇本{sid}：" + ("、".join(parts) if parts else "（無）"))
    print("  在野（wild）另行統計：")
    for sid in SCENARIO_IDS:
        wc = Counter()
        for (s, cid), names in city_names_new.items():
            if s == int(sid):
                # 重新以 kind 為準統計在野
                pass
        # 直接由 rows 統計 wild
        wild_by = Counter(
            (o.get("scenarios") or {}).get(sid, {}).get("city")
            for o in rows
            if isinstance(o, dict) and (o.get("scenarios") or {}).get(sid, {}).get("kind") == "wild"
        )
        print(f"    劇本{sid}：在野 {sum(wild_by.values())} 人，分布 "
              + "、".join(f"{city_name[c]}{n}" for c, n in sorted(wild_by.items(), key=lambda kv: str(kv[0])))
              if wild_by else f"    劇本{sid}：無在野")

    print("\n[每城新增人數（僅列 >0；括號為既有武將人數）]")
    for sid in SCENARIO_IDS:
        rows_out = []
        for (s, cid), n in sorted(city_counts.items()):
            if s != int(sid):
                continue
            base_n = sum(base_placements[(int(sid), cid)].values())
            rows_out.append(f"    {cid:2d} {city_name[cid]}：新增{n} (既有{base_n}, 合計{n + base_n})")
        print(f"  劇本{sid}：")
        print("\n".join(rows_out) if rows_out else "    （無）")

    print("\n[擁擠度 Top5：新增+既有 武將合計]")
    for sid in SCENARIO_IDS:
        combo = []
        all_cities = set(city_counts.keys()) | set(
            k for k in base_placements.keys() if k[0] == int(sid)
        )
        for s, cid in all_cities:
            if s != int(sid):
                continue
            n_new = city_counts.get((s, cid), 0)
            n_base = sum(base_placements[(s, cid)].values())
            combo.append((n_new + n_base, cid, n_new, n_base))
        combo.sort(reverse=True)
        top = "；".join(f"{city_name[cid]} {tot}(新{n} + 舊{b})" for tot, cid, n, b in combo[:5])
        print(f"  劇本{sid}：{top or '（無）'}")

    print("\n[分布檢查]")
    multi = [o["name"] for o in rows if isinstance(o, dict) and
             sum(1 for s in SCENARIO_IDS
                 if (o.get("scenarios") or {}).get(s, {}).get("kind") != "absent") == 3]
    print(f"  三劇本皆登場：{len(multi)} 人（{('、'.join(multi)) if multi else '無'}）")
    all_absent = [o["name"] for o in rows if isinstance(o, dict) and
                  all((o.get("scenarios") or {}).get(s, {}).get("kind") == "absent" for s in SCENARIO_IDS)]
    if all_absent:
        err(f"以下武將三劇本皆缺席：{'、'.join(all_absent)}")
    only_one = [o["name"] for o in rows if isinstance(o, dict) and
                sum(1 for s in SCENARIO_IDS
                    if (o.get("scenarios") or {}).get(s, {}).get("kind") != "absent") == 1]
    print(f"  僅登場一個劇本：{len(only_one)} 人")
    print(f"  每劇本平均登場：{(sum(len(v) for v in active_by_scen.values()) / 3):.1f} 人")

    print("\n[WARN 提示]")
    if warnings:
        for w in warnings:
            print("  WARN", w)
    else:
        print("  無")

    print("\n[ERR 錯誤]")
    if errors:
        for e in errors:
            print("  ERR", e)
        print(f"\n結果：FAIL（{len(errors)} 項錯誤）")
        return 1
    print("  無")
    print("\n結果：PASS —— JSON 可讀、無重複名、數值/登場/城池/每城上限全部合法")
    return 0


if __name__ == "__main__":
    sys.exit(main())
