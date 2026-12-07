#!/usr/bin/env python3
import sys, os
from PIL import Image, ImageDraw

def sheet(paths, out, cols=3, label=True):
    ims = []
    for p in paths:
        try:
            im = Image.open(p).convert('RGB')
            im = im.resize((320,224), Image.LANCZOS)
            ims.append((os.path.basename(p), im))
        except Exception as e:
            print('skip', p, e)
    if not ims: return
    rows = (len(ims)+cols-1)//cols
    W, H = cols*320, rows*(224+16)
    sh = Image.new('RGB',(W,H),(20,20,20))
    d = ImageDraw.Draw(sh)
    for i,(name,im) in enumerate(ims):
        x=(i%cols)*320; y=(i//cols)*(224+16)
        sh.paste(im,(x,y+16))
        d.text((x+4,y+2), name, fill=(255,255,0))
    sh.save(out)
    print('sheet', out, sh.size)

if __name__ == '__main__':
    out = sys.argv[1]; cols = int(sys.argv[2]); paths = sys.argv[3:]
    sheet(paths, out, cols)
