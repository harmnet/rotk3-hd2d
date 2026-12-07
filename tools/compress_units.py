from PIL import Image
import os
os.makedirs('assets/hd2d_src/units', exist_ok=True)
plan = {
  'unit_infantry_a.png': 512, 'unit_infantry_b.png': 512, 'unit_archer_a.png': 512,
  'unit_cavalry_a.png': 512, 'unit_general_a.png': 640, 'duel_rider_a.png': 768,
}
for name, size in plan.items():
    src = f'assets/hd2d/{name}'
    if not os.path.exists(src):
        print('missing', src); continue
    im = Image.open(src).convert('RGBA')
    im.save(f'assets/hd2d_src/units/{name}')
    im = im.resize((size, size), Image.LANCZOS)
    im.save(src, optimize=True)
    print(name, im.size, round(os.path.getsize(src)/1024), 'KB')
