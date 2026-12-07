#!/usr/bin/env python3
"""合并 AI 立绘映射：a/b + sheet_1..6 + 既有 16 张 → app/src/data/officer-portraits.json"""
import json, os, glob
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HD = os.path.join(ROOT, 'assets', 'hd2d')
existing = {
  '劉備':'assets/hd2d/portrait_liubei.jpg','曹操':'assets/hd2d/portrait_caocao.jpg','孫堅':'assets/hd2d/portrait_sunjian.jpg',
  '孫權':'assets/hd2d/portrait_sunquan.jpg','董卓':'assets/hd2d/portrait_dongzhuo.jpg','袁紹':'assets/hd2d/portrait_yuanshao.jpg',
  '呂布':'assets/hd2d/portrait_lvbu.jpg','關羽':'assets/hd2d/portrait_guanyu.jpg','張飛':'assets/hd2d/portrait_zhangfei.jpg',
  '諸葛亮':'assets/hd2d/portrait_zhugeliang.jpg','周瑜':'assets/hd2d/portrait_zhouyu.jpg','趙雲':'assets/hd2d/portrait_zhaoyun.jpg',
  '司馬懿':'assets/hd2d/portrait_simayi.jpg','劉表':'assets/hd2d/portrait_liubiao.jpg','馬騰':'assets/hd2d/portrait_mateng.jpg',
  '劉璋':'assets/hd2d/portrait_liuzhang.jpg',
}
out = dict(existing)
missing_files = []
files = sorted(glob.glob(os.path.join(HD, 'officer_portraits_a.json'))) + sorted(glob.glob(os.path.join(HD, 'officer_portraits_b.json'))) + sorted(glob.glob(os.path.join(HD, 'officer_portraits_sheet_*.json')))
for p in files:
    try:
        m = json.load(open(p))
    except Exception as e:
        print('WARN', p, e); continue
    for name, file in m.items():
        if not isinstance(file, str) or not file:
            continue
        rel = file
        if not rel.startswith('assets/'):
            rel = 'assets/hd2d/officers/' + rel
        fpath = os.path.join(ROOT, rel)
        if os.path.exists(fpath):
            out[name] = rel
        else:
            missing_files.append((name, rel))
json.dump(out, open(os.path.join(ROOT, 'app', 'src', 'data', 'officer-portraits.json'), 'w'), ensure_ascii=False, indent=1)
print('portraits mapped:', len(out), 'files:', len(files), 'missing:', len(missing_files))
if missing_files[:5]: print('missing sample:', missing_files[:5])
