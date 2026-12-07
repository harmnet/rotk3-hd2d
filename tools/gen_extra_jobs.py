#!/usr/bin/env python3
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
data = json.load(open(os.path.join(ROOT, 'app/src/data/game-data.json')))
covered = set(json.load(open(os.path.join(ROOT, 'app/src/data/officer-portraits.json'))).keys())
extra_names = set()
extra_desc = {}
try:
    ex = json.load(open(os.path.join(ROOT, 'docs/data/officers_extra.json')))['officers']
    extra_names = {o['name'] for o in ex}
    extra_desc = {o['name']: o.get('appearance') or '' for o in ex}
except Exception as e:
    print('no extra', e)
GENERIC = {
  '武將': '三國武將，壯年，短鬚，鐵盔札甲，神情剛毅',
  '謀士': '三國謀士，長鬚，儒巾深衣，目光沉靜',
  '老者': '三國老將，白鬚，重甲，威嚴',
}
# 已由 single portraits 覆盖的名单
A = ['呂蒙','陸遜','孫策','太史慈','甘寧','魯肅','周泰','黃蓋','程普','孫尚香','龐統','黃忠','馬超','魏延','姜維','鄧艾','鍾會','法正','張郃','徐晃','張遼','許褚','典韋','夏侯惇']
B = ['荀彧','荀攸','郭嘉','賈詡','程昱','曹丕','曹植','龐德','顏良','文醜','華雄','公孫瓚','陶謙','袁術','張魯','孔融','張角','貂蟬','祝融','孟獲','凌統','陸抗','羊祜','杜預','司馬師','司馬昭']
covered |= set(A) | set(B)
extra_lords = ['公孫瓚','孔融','陶謙','王朗','張魯','劉焉','袁術','士燮','公孫康']
names = [o['name'] for o in data['officers'] if (o['name'] in extra_names or o['name'] in extra_lords) and o['name'] not in covered]
# 若新一批 sheet 已存在，跳过
import glob
for f in glob.glob(os.path.join(ROOT, 'assets/hd2d/officer_portraits_sheet_*.json')):
    try: covered |= set(json.load(open(f)).keys())
    except: pass
names = [n for n in names if n not in covered]
print('extra bulk names:', len(names))
jobs = []
os.makedirs(os.path.join(ROOT, 'work', 'portrait_jobs'), exist_ok=True)
per = 6
sheets = [names[i:i+per] for i in range(0, len(names), per)]
agents = 3
for a in range(agents):
    part = sheets[a::agents]
    out = []
    for s_i, cells in enumerate(part):
        sid = f'{a+4}_{s_i+1:02d}'
        cells2 = []
        for n in cells:
            desc = extra_desc.get(n) or ''
            if not desc:
                o = next((x for x in data['officers'] if x['name'] == n), None)
                st = o['stats'] if o else {'might': 70, 'intellect': 70, 'virtue': 70, 'stamina': 80}
                desc = GENERIC['謀士'] if st['intellect'] >= 100 else (GENERIC['老者'] if st['stamina'] <= 70 else GENERIC['武將'])
            cells2.append({'name': n, 'desc': desc})
        out.append({'sheet_id': sid, 'cells': cells2})
    json.dump(out, open(os.path.join(ROOT, 'work/portrait_jobs', f'jobs_{a+4}.json'), 'w'), ensure_ascii=False, indent=1)
    print('agent', a+4, 'sheets', len(out))