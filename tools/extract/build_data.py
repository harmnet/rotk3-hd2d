# -*- coding: utf-8 -*-
"""
三國志列傳·亂世群英（Mega Drive 1991）数据构建脚本
从人工转录的攻略本数据生成 docs/data/*.json

用法：
  cd /Users/qkzz/Desktop/rotk3_remake
  python3 tools/extract/build_data.py

数据置信度：
  A = 一手印刷资料（说明书/攻略本正文、表格）+ 交叉核对一致
  B = 一手印刷资料，单一来源（未交叉核对）
  C = 二手资料（中文攻略站/攻略/wiki），未用一手资料复核
  D = 推定/推断（地理相邻、NPC 势力居城、初始数值等）
"""
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from data_officers import (RAW_ROWS, HERO_ROWS, MANUAL_STATS, WILD_189,
                           INITIAL_SUBORDINATES_189)
from data_cities import (CITIES_RAW, VILLAGES_PX, SAMPLES, PLOT_RECT,
                         CN_INDEX_TO_GAME_ID, NEIGHBORS)

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."))
OUT = os.path.join(ROOT, "docs", "data")
os.makedirs(OUT, exist_ok=True)

# ---------- 日文旧字体/略字 -> 繁体中文 逐字映射 ----------
CH_VARIANT = {
 "図":"圖","楽":"樂","嬀":"媯","厳":"嚴","呉":"吳","黄":"黃","覧":"覽","霊":"靈",
 "蒋":"蔣","粛":"肅","徳":"德","広":"廣","関":"關","沢":"澤","当":"當","顔":"顏",
 "覇":"霸","豊":"豐","対":"對","戦":"戰","黒":"黑","竜":"龍","桜":"櫻","応":"應",
 "権":"權","顕":"顯","頼":"賴","総":"總","経":"經","絵":"繪","単":"單","変":"變",
}
SPECIAL_NAMES = {
 "許緒":"許褚",      # 攻略本用「許緒」，中文攻略注：許緒＝許褚
 "姑蔵":"姑臧",      # 攻略本 34 号城作「姑蔵」，实为姑臧
}
def tc(name):
    if name in SPECIAL_NAMES:
        return SPECIAL_NAMES[name]
    return "".join(CH_VARIANT.get(c, c) for c in name)

KANA_ROMAJI = {}  # 无罗马字需求，保留假名

# ---------- 城池基础 ----------
CITY_BY_ID = {}
CITIES = []
for cid, jp, cn, kana, region, px, py in CITIES_RAW:
    x = round((px - PLOT_RECT["x0"]) / (PLOT_RECT["x1"] - PLOT_RECT["x0"]) * 1000)
    y = round((py - PLOT_RECT["y0"]) / (PLOT_RECT["y1"] - PLOT_RECT["y0"]) * 1000)
    c = dict(id=cid, name_tc=cn, name_jp=jp, kana=kana, region=region,
             map_pos_0_1000=dict(x=x, y=y),
             guide_marker_px=dict(x=px, y=py),
             neighbors=NEIGHBORS.get(cid, []),
             neighbors_confidence="D (推定：原版为自由行军地图，无固定相邻图)",
             initial_owner={}, initial_stats={}, samples=SAMPLES.get(cid, []),
             data_confidence="A(名称/编号/坐标) / 未确认(初始数值)")
    CITIES.append(c); CITY_BY_ID[cid] = c

# ---------- 解析シナリオ单元 ----------
FACTION_NAMES = ["劉備","曹操","董卓","袁紹","孫堅","劉表","馬騰","孫權","劉璋","袁術",
                 "公孫瓚","孔融","陶謙","王朗","張魯","劉焉"]
def parse_cell(cell):
    """返回 dict(kind, faction, city) 或 None(未登场/未知)"""
    if cell is None or cell == "—":
        return dict(kind="absent")
    if cell == "?":
        return dict(kind="unknown")
    if cell.startswith("君主"):
        return dict(kind="lord", faction=None, city=int(cell[2:]))
    if cell.startswith("在野"):
        return dict(kind="wild", faction=None, city=int(cell[2:]))
    cell_tc = tc(cell)
    for f in FACTION_NAMES:
        ft = tc(f)
        for prefix, fac in ((f, ft), (ft, ft)):
            if cell.startswith(prefix):
                return dict(kind="subordinate", faction=fac, city=int(cell[len(prefix):]))
            if cell_tc.startswith(ft):
                return dict(kind="subordinate", faction=fac, city=int(cell_tc[len(ft):]))
    raise ValueError("unparsed cell: " + cell)

# ---------- 武将 ----------
def build_officers():
    officers = []
    oid = 0
    for r in RAW_ROWS:
        oid += 1
        name, kana, sta, might, intel, virt, loyal, s1, s2, s3 = r
        name_tc = tc(name)
        manual = None
        # 说明书交叉校对（按繁体名匹配）
        for mk, mv in MANUAL_STATS.items():
            if tc(mk) == name_tc:
                manual = dict(sta=mv[0], might=mv[1], intel=mv[2], virt=mv[3],
                              bunkan=mv[4], bukan=mv[5])
        diffs = {}
        if manual:
            for k, v in (("sta", sta), ("might", might), ("intel", intel), ("virt", virt)):
                if manual[k] != v:
                    diffs[k] = dict(guide=v, manual=manual[k])
        scenarios = {}
        for si, cell in enumerate([s1, s2, s3], start=1):
            scenarios[str(si)] = parse_cell(cell)
            scenarios[str(si)]["raw"] = cell
        officers.append(dict(
            id=oid, name_tc=name_tc, name_ja=name, kana=kana,
            stats=dict(stamina=sta, might=might, intellect=intel, virtue=virt, loyalty=loyal),
            stats_note="攻略本「武将データ一覧表」= 该武将登场的最初剧本的初期值（攻略本原注）",
            scenarios=scenarios,
            manual_stats=manual,
            stat_discrepancies_with_manual=diffs,
            source="MDFan JP Supplement 16 P.15-19",
            confidence="B (人工转录; A=与说明书30人交叉一致)",
        ))
    # 3 英雄：数据较完整（含文官値/武官値/统率/机动/兵力等）
    for i, h in enumerate(HERO_ROWS):
        oid += 1
        start = {
            "劉備": {1:3, 2:16, 3:37},
            "曹操": {1:7, 2:24, 3:24},
            "孫権": {1:None, 2:8, 3:8},
        }[h["name"]]
        officers.append(dict(
            id=oid, name_tc=h["name"], name_ja=h["name"], kana=h["kana"],
            stats=dict(stamina=h["sta"], might=h["might"], intellect=h["intel"],
                       virtue=h["virt"], loyalty=h["loyalty"]),
            stats_note="攻略本 P.14 完整数值卡（可能是某一剧本/等级下的状态，等级见 level）",
            level=h["level"], office=h["office"],
            bunkan=h["bunkan"], bukan=h["bukan"],
            command=h["command"], mobility=h["mobility"], troops=h["troops"],
            morale=h["morale"], attack_soldier=h["atk_soldier"], attack_general=h["atk_general"],
            weapon_guess="未確認（攻略本 P.14 三张卡片的武器栏印刷相同，无法可靠判读）",
            scenarios={
                str(si): (dict(kind="absent", raw="—") if start[si] is None
                           else dict(kind="lord", faction=None, city=start[si], raw="君主"))
                for si in (1, 2, 3)
            },
            manual_stats=None, stat_discrepancies_with_manual={},
            source="MDFan JP Supplement 16 P.14",
            confidence="A (完整数值卡) / 所在城 B",
        ))
    return officers

OFFICERS = build_officers()


# ---------- 在野武将（189 剧本）登场/探索补充 ----------
def build_wild_189():
    """把中文攻略的城编号换算成游戏内编号，并汇总 name -> {city, year}"""
    out = []
    for cn_idx, lst in WILD_189.items():
        gid = CN_INDEX_TO_GAME_ID.get(cn_idx)
        for name, year in lst:
            out.append(dict(name_tc=name, city=gid, city_cn_index=cn_idx, appearance_year=year))
    return out
WILD189 = build_wild_189()

def apply_wild_info(officers):
    by_name = {}
    for w in WILD189:
        by_name.setdefault(w["name_tc"], []).append(w)
    for o in officers:
        ws = by_name.get(o["name_tc"])
        if ws:
            o["wild_189"] = ws
    return officers

OFFICERS = apply_wild_info(OFFICERS)

# ---------- 由武将 scenario 单元反推各剧本初始领地 ----------
def derive_scenario_territories():
    result = {1: {}, 2: {}, 3: {}}
    for o in OFFICERS:
        for si in (1, 2, 3):
            sc = o["scenarios"][str(si)]
            if sc["kind"] == "lord":
                # 君主本人所在城即该势力都城（只对 3 英雄 + 在表君主有效）
                pass
            if sc["kind"] in ("subordinate", "lord") and sc.get("faction"):
                faction = sc["faction"]
            elif sc["kind"] == "lord":
                faction = o["name_tc"]
            else:
                continue
            cid = sc.get("city")
            if not cid:
                continue
            result[si].setdefault(faction, set()).add(cid)
    return {si: {f: sorted(v) for f, v in d.items()} for si, d in result.items()}

TERR = derive_scenario_territories()

# 把反推的所属写入城池（仅限可玩势力；NPC 势力居城为推定）
NPC_GUESS = {
 1: {"公孫瓚":[1],"孔融":[5],"陶謙":[6],"王朗":[8],"張魯":[31],"劉焉":[37],"袁術":[9]},
 2: {"張魯":[31],"公孫康":[1],"士燮":[20]},
 3: {"公孫康":[1],"士燮":[29]},
}
for si in (1,2,3):
    for fac, cids in TERR[si].items():
        for cid in cids:
            CITY_BY_ID[cid]["initial_owner"].setdefault(str(si), dict(faction=fac, confidence="B"))
    for fac, cids in NPC_GUESS.get(si, {}).items():
        for cid in cids:
            if str(si) not in CITY_BY_ID[cid]["initial_owner"]:
                CITY_BY_ID[cid]["initial_owner"][str(si)] = dict(faction=fac, confidence="D(推定)")

# 攻略本/说明书 表记领地数（用于交叉核对）
DECLARED_COUNTS = {
 1: {"劉備":1,"曹操":1,"董卓":4,"袁紹":1,"孫堅":1,"劉表":2,"馬騰":2},
 2: {"劉備":1,"曹操":5,"袁紹":6,"孫權":5,"劉表":4,"馬騰":2,"劉璋":3},
 3: {"劉備":9,"曹操":15,"孫權":11},
}
MANUAL_COUNTS_3 = {"劉備":8,"曹操":17,"孫權":11}  # 说明书 P.5 与攻略本不一致

# ---------- 剧本 ----------
SCENARIOS = [
 dict(
   id=1, year=189, title_tc="桃園結義", title_jp="桃園結義",
   title_note="攻略本标题旁标注「184年～」（黄巾之乱年代），实际开局年份为 189 年（说明书 P.7 初始设定画面：189年/200年/215年）",
   playable_lords=["劉備","曹操","董卓","袁紹","孫堅","劉表","馬騰"],
   territories_declared=DECLARED_COUNTS[1],
   territories_derived=TERR[1],
   npc_lords=["公孫瓚","孔融","陶謙","王朗","張魯","劉焉","袁術"],
   empty_cities_note="说明书：第一剧本「空白地が多い」；具体哪些城为空城需游戏内確認",
   notes=["劉備仅据代県（攻略本 P.5「劉備・1国」+ 日本玩家记录「劉備は代県しか城を持たない」）",
          "董卓 4 国：洛陽14/平陽21/臨晋22/長安23（由武将所属国反推，与说明书 4 国一致）"],
 ),
 dict(
   id=2, year=200, title_tc="群星亂舞", title_jp="群星乱舞",
   title_note="攻略本作「200年～」",
   playable_lords=["劉備","曹操","袁紹","孫權","劉表","馬騰","劉璋"],
   territories_declared=DECLARED_COUNTS[2],
   territories_derived=TERR[2],
   npc_lords=["公孫康(推定)","張魯","士燮(推定)"],
   notes=["攻略本 P.5 记 馬騰2国；说明书 P.4 记 馬騰3国（不一致，未确认）",
          "孫權势力由孫堅旧部延续（孫堅已于 191 年战死，本剧本無孫堅）"],
 ),
 dict(
   id=3, year=215, title_tc="三國鼎立", title_jp="三国鼎立",
   title_note="攻略本作「215年～」",
   playable_lords=["劉備","曹操","孫權"],
   territories_declared=DECLARED_COUNTS[3],
   territories_declared_manual=MANUAL_COUNTS_3,
   territories_derived=TERR[3],
   npc_lords=["公孫康(推定)","士燮(推定)"],
   notes=["攻略本 P.5：劉備9/曹操15/孫權11（合計35）；说明书 P.5：劉備8/曹操17/孫權11（合計36）——两处不一致，且相差 1 国归属，未确认",
          "本剧本为最短剧本（3 势力）"],
 ),
]

# 难度（说明书 P.7）
DIFFICULTIES = [
 dict(id=1, name_jp="初級", name_tc="初級/簡單",
      effect="攻略本/说明书：COM 君主性格较温和，战斗及其他作战面难度较低",
      confidence="A(存在三种难度) / C(具体差异幅度未确认)"),
 dict(id=2, name_jp="中級", name_tc="中級/普通", effect="介于初級与上級之间", confidence="A/C"),
 dict(id=3, name_jp="上級", name_tc="上級/困難",
      effect="说明书：难度越高，COM 君主性格越富攻击性，战斗及其他作战面难度上升。中文玩家经验：上级难度下作战计略几乎无法成功（C，未验证）",
      confidence="A(存在) / C(细节)"),
]

# ---------- 输出 ----------
def dump(name, obj):
    path = os.path.join(OUT, name)
    with open(path, "w", encoding="utf-8") as f:
        json.dump(obj, f, ensure_ascii=False, indent=2)
    print("wrote", path, os.path.getsize(path), "bytes")

dump("officers.json", dict(
  schema="rotk_md.officers.v1",
  game="三國志列傳·亂世群英 (Sangokushi Retsuden: Ransei no Eiyuutachi), SEGA Mega Drive, 1991-04-29",
  sources=[
    "MDFan JP Supplement 16『三国志列伝 乱世の英雄たち 完全攻略』P.14-P.19（武将データ）",
    "日版说明书 P.40-P.49「初期設定のステータス」（30 人，用于交叉校对）",
    "中文攻略站 NG新勢力綜合論壇 / 3h3.com（登场年份、在野所在城、257 人说法）",
  ],
  completeness=dict(
    guide_table_officers=len(RAW_ROWS),
    guide_heroes=len(HERO_ROWS),
    total_with_stats=len(OFFICERS),
    guide_claim=170,
    game_total_claimed=257,
    missing=257-len(OFFICERS),
    note="攻略本表题「170人」= 167 人表格 + 劉備/曹操/孫權 3 人卡片。中文攻略称全游戏 257 名武将，其余 87 人无印刷数值，须从 ROM/游戏内補完。",
  ),
  fields=dict(
    stats="体力/武力/知力/徳/忠誠（攻略本表头：体・武・知・徳・忠）",
    scenarios="剧本1/2/3 单元格：kind=lord/subordinate/wild/unknown/absent, faction, city(1-40)",
    manual_stats="说明书 P.40-49 的 30 人数据（体力,武力,知力,徳,文官値,武官値）",
  ),
  wild_189=dict(
    note="中文攻略（NG新勢力转贴巴哈姆特）整理的 189 年剧本可在各城探索到的在野武将；appearance_year 为「该年之后才出现」，null=未注明。城编号已换算为游戏内 1-40。",
    source="http://www.ng173.com/forum.php?mod=viewthread&tid=356640",
    confidence="C (二手)",
    entries=WILD189,
  ),
  officers=OFFICERS,
))

dump("cities.json", dict(
  schema="rotk_md.cities.v1",
  sources=[
    "MDFan JP Supplement 16 P.4「中国全図と各地の地名」（40 国名·编号·读音·地图位置）",
    "攻略本 P.6/P.10、说明书 P.16/P.21 的少量状态截图（样本值）",
    "中文攻略（NG新勢力）的城市名称/在野武将分布（二手，编号体系不同，已换算）",
  ],
  coordinate_note="map_pos_0_1000 由攻略本插图中 40 个圆形编号标记的像素中心归一化得到；绘图区 plot_rect=" + str(PLOT_RECT) + "。这是攻略本插图坐标，不是游戏内存坐标。",
  initial_stats_note="40 国×3 剧本的初始值（人口/産業値/農業比/統治度/税率/防御率/兵力/金/米/武将）在说明书与攻略本中均未完整刊载，必须游戏内读取。null=未确认，禁止臆造。",
  villages=dict(
    note="攻略本 P.4 地图上的「村」标记：行军途中可恢复武将体力、购买兵粮（价格为购入量的 2 倍金）、购买武器；购粮自动送入购买者所属国。",
    positions_px=VILLAGES_PX,
    positions_0_1000=[dict(x=round((px-PLOT_RECT["x0"])/(PLOT_RECT["x1"]-PLOT_RECT["x0"])*1000),
                          y=round((py-PLOT_RECT["y0"])/(PLOT_RECT["y1"]-PLOT_RECT["y0"])*1000))
                     for px,py in VILLAGES_PX],
  ),
  cities=CITIES,
  initial_owner_by_scenario={str(si): {str(k): v for k, v in TERR[si].items()} for si in (1,2,3)},
))

dump("scenarios.json", dict(
  schema="rotk_md.scenarios.v1",
  game_flow_note="奇数月=視察情況面（内政/外交/軍事 三选一），偶数月=行軍面；每年4月收金、10月收米；存档在奇数月结束时。",
  scenarios=SCENARIOS,
  difficulties=DIFFICULTIES,
  endings=dict(
    confirmed="说明书 P.2：「統一した時の全国の状態によって、3段階のエンディングが見られます」→ 统一全国（40 城）后进入 3 档结局，由「全国的状态」决定。",
    unknown=["三档的具体判定值（統一度阈值）未在任何印刷资料中确认",
             "中文玩家实测统一度约 175-206（A9VG 论坛 2008），但阈值/上限未确认",
             "統一度是否等于各城統治度合计、是否计入武将数/等级/徳，未确认"],
    confidence="A(存在3档) / 未确认(阈值)",
  ),
  victory_condition="占领全部 40 城（占领空城亦可；游戏无时限，君主死亡且无后继者则势力灭亡/游戏结束）",
  initial_subordinates_189=INITIAL_SUBORDINATES_189,
  sources=["日版说明书 P.2/P.4/P.5/P.7/P.11", "MDFan JP Supplement 16 P.3-P.5",
           "中文攻略站 3h3/NG新勢力（剧本年份与可选君主，与说明书一致；189 初始部下）"],
))

# ---------- 一致性报告 ----------
print("\n=== 领地反推 vs 攻略本表记 ===")
for si in (1,2,3):
    print("scenario", si)
    for f, declared in DECLARED_COUNTS[si].items():
        got = len(TERR[si].get(f, []))
        flag = "OK" if got == declared else "MISMATCH"
        print("  %-6s declared=%d derived=%d %s cities=%s" % (f, declared, got, flag, TERR[si].get(f)))
print()
print("total officers:", len(OFFICERS))
print("cities:", len(CITIES), "neighbors entries:", len(NEIGHBORS))
