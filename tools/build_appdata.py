#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""把 docs/data 中考据数据 + 设计补全 合成为 app/src/data/game-data.json（干净重写版）"""
import json, math, os, random
from collections import OrderedDict

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DOCS = os.path.join(ROOT, 'docs', 'data')
OUT = os.path.join(ROOT, 'app', 'src', 'data', 'game-data.json')

cities_raw = json.load(open(os.path.join(DOCS, 'cities.json')))
officers_raw = json.load(open(os.path.join(DOCS, 'officers.json')))
scen_raw = json.load(open(os.path.join(DOCS, 'scenarios.json')))

NAME_FIX = {'孫権': '孫權'}
def fix_name(s):
    return NAME_FIX.get(s, s) if isinstance(s, str) else s

FACTION_COLORS = {
  '劉備': ('#3f8f5f', '#9fd6b4'), '曹操': ('#3a5f9e', '#9db9ea'), '孫堅': ('#b23a2f', '#eba79c'),
  '孫權': ('#c0392b', '#f0a396'), '董卓': ('#5e3a72', '#bda6cf'), '袁紹': ('#a9892f', '#ead9a0'),
  '劉表': ('#2b7a8c', '#9fd6e2'), '馬騰': ('#a85a24', '#eec09f'), '劉璋': ('#7d6608', '#dfce8d'),
  '公孫瓚': ('#556774', '#b9cad6'), '孔融': ('#2e86c1', '#b1d7f2'), '陶謙': ('#8a5a2b', '#e2c3a0'),
  '袁術': ('#b7950b', '#f2dd97'), '王朗': ('#1f8a78', '#a3e2d6'), '張魯': ('#7d3c98', '#d4b3e6'),
  '劉焉': ('#8b2e2e', '#e3adad'), '士燮': ('#17796a', '#a3dbd0'), '公孫康': ('#5d6d7e', '#c2ced9'),
  '在野': ('#6b7280', '#c3c9d1'),
}

NPC_OWNERS = {
  1: {'公孫瓚': [2], '孔融': [5], '陶謙': [6], '袁術': [9], '王朗': [10], '劉焉': [37, 38], '張魯': [31], '士燮': [20]},
  2: {'張魯': [31], '士燮': [20, 29]},
  3: {},
}

TIER = {14:1,23:1,24:1,37:1,8:1,26:1,6:1,4:1,5:1,3:1,16:2,17:2,18:2,19:2,25:2,27:2,31:2,32:2,
        2:2,7:2,9:2,10:2,13:2,15:2,21:2,22:2,35:2,36:2,28:3,29:3,30:3,33:3,34:3,38:3,39:3,40:3,1:3,11:3,12:3,20:3}
POP_BASE = {1: [420000, 520000], 2: [220000, 340000], 3: [110000, 200000]}

def clamp(v, a, b):
    return max(a, min(b, v))

def city_base_stats(cid, scenario_id):
    tier = TIER.get(cid, 3)
    pop_lo, pop_hi = POP_BASE[tier]
    rnd = random.Random(cid * 131 + scenario_id * 17 + 7)
    growth = {1: 1.0, 2: 1.18, 3: 1.34}[scenario_id]
    pop = int(rnd.randint(pop_lo, pop_hi) * growth / 1000) * 1000
    prod = max(4, round(pop / 12800))
    gold = int({1: 6500, 2: 5600, 3: 4600}[tier] * growth / 100) * 100
    rice = int({1: 3200, 2: 2400, 3: 1700}[tier] * growth / 100) * 100
    return dict(gold=gold, rice=rice, population=pop, production=prod,
                publicOrder=rnd.randint(55, 72), taxRate=40,
                defense={1: rnd.randint(45, 65), 2: rnd.randint(30, 48), 3: rnd.randint(15, 30)}[tier],
                troops={1: rnd.randint(8000, 13000), 2: rnd.randint(3500, 7500), 3: rnd.randint(1200, 3500)}[tier],
                weapons=0, morale=rnd.randint(62, 78))

# ---- 城池 ----
cities = []
for c in cities_raw['cities']:
    mp = c['map_pos_0_1000']
    cities.append(dict(id=c['id'], name=c['name_tc'], region=c.get('region', ''), x=mp['x']/1000.0, y=mp['y']/1000.0))
for c in cities:
    ds = sorted((math.hypot(c['x']-o['x'], c['y']-o['y']), o['id']) for o in cities if o['id'] != c['id'])
    c['neighbors'] = [i for _, i in ds[:3]]

# ---- 武将（名称统一、去重、剧本登场） ----
officers = []
officer_by_name = {}
for o in officers_raw['officers']:
    name = fix_name(o.get('name_tc') or o.get('name_ja') or '')
    if not name or name in officer_by_name:
        continue
    st = o['stats']
    if st.get('stamina') is None:
        continue
    officer_by_name[name] = o
    scenarios = {}
    for k in ('1', '2', '3'):
        s = o['scenarios'][k]
        kind = s.get('kind')
        if kind in ('unknown', 'absent', ''):
            scenarios[k] = dict(kind='absent', faction=None, city=None)
        else:
            scenarios[k] = dict(kind=kind, faction=fix_name(s.get('faction')), city=s.get('city'))
    # 攻略本三张英雄卡的剧本登场补全
    hero_city = {
        '劉備': {'1': 3, '2': 16, '3': 37},
        '曹操': {'1': 7, '2': 24, '3': 24},
        '孫權': {'2': 8, '3': 8},
    }
    if name in hero_city:
        for sid, city in hero_city[name].items():
            cur = scenarios[sid]
            if cur['kind'] in ('absent', 'unknown') or cur['city'] is None:
                scenarios[sid] = dict(kind='lord', faction=None, city=city)
    manual = o.get('manual_stats') or {}
    officers.append(dict(id=o['id'], name=name, kana=o.get('kana', ''), stats=st,
                         loyalty=o.get('loyalty'), scenarios=scenarios, manual=manual))

# ---- 扩充武将（docs/data/officers_extra.json，由考据/扩充流程产出） ----
extra_path = os.path.join(DOCS, 'officers_extra.json')
extra_count = 0
if os.path.exists(extra_path):
    try:
        extra = json.load(open(extra_path)).get('officers', [])
    except Exception as e:
        print('WARN extra officers load failed:', e)
        extra = []
    next_id = 300
    for o in extra:
        name = fix_name(o.get('name') or '')
        if not name or name in officer_by_name:
            continue
        st = o.get('stats') or {}
        if st.get('stamina') is None or st.get('might') is None:
            continue
        officer_by_name[name] = o
        scenarios = {}
        for k in ('1', '2', '3'):
            s = (o.get('scenarios') or {}).get(k) or {'kind': 'absent'}
            kind = s.get('kind')
            if kind in ('unknown', 'absent', '', None):
                scenarios[k] = dict(kind='absent', faction=None, city=None)
            else:
                scenarios[k] = dict(kind=kind, faction=fix_name(s.get('faction')), city=s.get('city'))
        manual = o.get('manual_stats') or {}
        officers.append(dict(id=next_id, name=name, kana=o.get('kana', ''), stats=st,
                             loyalty=o.get('loyalty'), scenarios=scenarios, manual=manual,
                             appearance=o.get('appearance')))
        next_id += 1
        extra_count += 1

def valid_owner(owners, faction):
    return any(f == faction for f in owners.values())

def faction_capital(owners, faction):
    cids = [c for c, f in owners.items() if f == faction]
    return cids[0] if cids else None

# ---- 剧本 ----
scenarios = []
faction_names = OrderedDict()
for sc in scen_raw['scenarios']:
    sid = sc['id']
    sid_key = str(sid)
    lords = [fix_name(x) for x in sc.get('playable_lords', [])]
    owners = OrderedDict()
    for fac, cids in sc.get('territories_derived', {}).items():
        fac = fix_name(fac)
        if sid == 1 and fac == '孫權':
            fac = '孫堅'
        for cid in cids:
            owners[int(cid)] = fac
    for fac, cids in NPC_OWNERS.get(sid, {}).items():
        for cid in cids:
            owners.setdefault(int(cid), fac)
    # 君主：每個有城勢力都要有唯一君主武將
    ruler_by_faction = {}
    for fac in sorted(set(owners.values())):
        ruler = next((o for o in officers if o['name'] == fac), None)
        if ruler is None:
            new_id = 9000 + len([o for o in officers if o['id'] >= 9000])
            ruler = dict(id=new_id, name=fac, kana='', stats=dict(stamina=78, might=76, intellect=70, virtue=72),
                         loyalty=None, scenarios={k: dict(kind='absent', faction=None, city=None) for k in ('1','2','3')}, manual={})
            officers.append(ruler)
        cap = next(int(c) for c, f in owners.items() if f == fac)
        ruler['scenarios'][sid_key] = dict(kind='lord', faction=None, city=cap)
        ruler_by_faction[fac] = ruler
        faction_names[fac] = True
    for l in lords:
        faction_names[l] = True
    # 武将归属（对扩充武将做合法性修复）
    placements = []
    for o in officers:
        s = o['scenarios'][sid_key]
        if s['kind'] not in ('lord', 'subordinate', 'wild'):
            continue
        fac = o['name'] if s['kind'] == 'lord' else fix_name(s['faction'])
        city = s.get('city')
        if s['kind'] == 'lord':
            owner_cities = [c for c, f in owners.items() if f == fac]
            if owner_cities:
                city = owner_cities[0]
        elif s['kind'] == 'subordinate':
            if not valid_owner(owners, fac):
                # 势力本剧本不存在 → 转为在野（城不存在则缺席）
                city = city if city in owners or city is None else faction_capital(owners, next(iter(set(owners.values())))) or city
                if city is None:
                    continue
                s2 = dict(kind='wild', faction=None, city=city)
                placements.append(dict(officerId=o['id'], faction=None, city=s2['city'], kind='wild'))
                continue
            owned = [c for c, f in owners.items() if f == fac]
            if city not in owned:
                city = owned[0]
        elif s['kind'] == 'wild':
            if city is None:
                continue
        placements.append(dict(officerId=o['id'], faction=fac, city=city, kind=s['kind']))
    # 單城武將上限 10：超出者轉為在野或遷往同勢力有空位的城
    by_city = {}
    for pl in placements:
        if pl['city'] is None or pl['kind'] == 'wild':
            continue
        by_city.setdefault(pl['city'], []).append(pl)
    for cid, pls in by_city.items():
        if len(pls) <= 10:
            continue
        def score(pl):
            o = next((x for x in officers if x['id'] == pl['officerId']), None)
            if not o: return -999
            st = o['stats']
            return (1000 if pl['kind'] == 'lord' else 0) + st['might'] + st['intellect']
        pls.sort(key=score, reverse=True)
        for pl in pls[10:]:
            fac = pl['faction']
            moved = False
            if fac:
                cand = [c for c, f in owners.items() if f == fac and len(by_city.get(c, [])) < 10 and c != cid]
                if cand:
                    pl['city'] = cand[0]
                    by_city.setdefault(cand[0], []).append(pl)
                    moved = True
            if not moved:
                pl['kind'] = 'wild'
                pl['faction'] = None

    # 城市初始值
    city_stats = {}
    for c in cities:
        st = city_base_stats(c['id'], sid)
        if c['id'] in owners:
            st['troops'] = int(st['troops'] * 1.2)
            st['weapons'] = max(80, st['troops'] // 18)
        else:
            st['troops'] = int(st['troops'] * 0.25)
            st['gold'] = int(st['gold'] * 0.3)
            st['rice'] = int(st['rice'] * 0.3)
            st['weapons'] = max(20, st['troops'] // 25)
        city_stats[str(c['id'])] = st
    if sid == 1:
        # 忠于原版实机观测：189 年刘備（代県 3）金8000 米3000 民380000 產値30
        city_stats['3'].update(dict(gold=8000, rice=3000, population=380000, production=30))
    scenarios.append(dict(id=sid, year=sc['year'], title=sc['title_tc'], subtitle=sc.get('title_note', ''),
                          lords=lords, owners={str(k): v for k, v in sorted(owners.items())},
                          officers=placements, cityStats=city_stats))

# 去重：同一 id 只保留一次（防止剧本循环重复 append）
uniq = OrderedDict()
for o in officers:
    uniq[(o['id'], o['name'])] = o
officers = list(uniq.values())

factions = []
for name in faction_names:
    col, acc = FACTION_COLORS.get(name, ('#6b7280', '#c3c9d1'))
    factions.append(dict(name=name, color=col, accent=acc))

data = dict(cities=cities,
            villages=[dict(x=v['x']/1000.0, y=v['y']/1000.0) for v in cities_raw['villages']['positions_0_1000']],
            factions=factions, officers=officers, scenarios=scenarios,
            map=dict(villages=[dict(x=v['x']/1000.0, y=v['y']/1000.0) for v in cities_raw['villages']['positions_0_1000']]))

os.makedirs(os.path.dirname(OUT), exist_ok=True)
json.dump(data, open(OUT, 'w'), ensure_ascii=False, separators=(',', ':'))
print('wrote', OUT, os.path.getsize(OUT))
print('cities', len(cities), 'officers', len(officers), 'factions', len(factions), 'extra_added', extra_count) if 'extra_count' in dir() else print('cities', len(cities), 'officers', len(officers), 'factions', len(factions))
for sc in scenarios:
    owners = sorted(set(sc['owners'].values()))
    lords_placed = [next(o['name'] for o in officers if o['id'] == p['officerId']) for p in sc['officers'] if p['kind'] == 'lord']
    print('scenario', sc['id'], sc['year'], 'owners', len(sc['owners']), 'factions', len(owners), 'officers', len(sc['officers']))
    print('  lords:', lords_placed)
    missing = [f for f in owners if f not in lords_placed]
    if missing: print('  !! missing ruler placement:', missing)
    for l in sc['lords']:
        if l not in owners: print('  !! lord has no city:', l)