from PIL import Image
import glob, os, json
report=[]
for f in sorted(glob.glob('assets/hd2d/portrait_*.png')):
    im=Image.open(f).convert('RGB')
    w,h=im.size
    nw=512; nh=int(h*nw/w)
    im2=im.resize((nw,nh), Image.LANCZOS)
    out=f.replace('.png','.jpg')
    im2.save(out, quality=86, optimize=True)
    report.append((os.path.basename(f), w, h, round(os.path.getsize(f)/1024), round(os.path.getsize(out)/1024)))
for r in report: print(r)
