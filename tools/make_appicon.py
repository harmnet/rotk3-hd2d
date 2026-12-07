from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance
import os
src = Image.open('assets/hd2d/title_bg.jpg').convert('RGB')
W,H = src.size
# crop square around the central left face (approx)
side = min(W,H)*0.62
cx, cy = W*0.33, H*0.62
box = (int(cx-side/2), int(cy-side/2), int(cx+side/2), int(cy+side/2))
im = src.crop(box).resize((1024,1024), Image.LANCZOS)
im = ImageEnhance.Brightness(im).enhance(0.72)
im = ImageEnhance.Contrast(im).enhance(1.12)
# vignette + warm
overlay = Image.new('RGBA', (1024,1024), (0,0,0,0))
d = ImageDraw.Draw(overlay)
for i in range(220):
    a2 = int(120*(i/220)**2)
    d.rectangle([i,i,1023-i,1023-i], outline=(8,5,3,a2))
im = Image.alpha_composite(im.convert('RGBA'), overlay)
# gold frame
frame = Image.new('RGBA',(1024,1024),(0,0,0,0))
fd = ImageDraw.Draw(frame)
fd.rectangle([26,26,997,997], outline=(216,179,106,235), width=10)
fd.rectangle([44,44,979,979], outline=(120,88,40,200), width=4)
im = Image.alpha_composite(im, frame)
# seal with 傳
seal = Image.new('RGBA',(220,220),(0,0,0,0))
sd = ImageDraw.Draw(seal)
sd.rounded_rectangle([2,2,217,217], radius=14, fill=(160,36,28,240), outline=(240,210,150,255), width=6)
font = None
for fp in ['/System/Library/Fonts/Supplemental/Songti.ttc','/System/Library/Fonts/Supplemental/Kaiti.ttc','/System/Library/Fonts/PingFang.ttc','/System/Library/Fonts/Hiragino Sans GB.ttc']:
    if os.path.exists(fp):
        try:
            font = ImageFont.truetype(fp, 132, index=0); break
        except Exception: pass
if font is None:
    font = ImageFont.load_default()
text = '傳'
bbox = sd.textbbox((0,0), text, font=font)
tw, th = bbox[2]-bbox[0], bbox[3]-bbox[1]
sd.text(((220-tw)/2 - bbox[0], (220-th)/2 - bbox[1]), text, font=font, fill=(248,228,190,255))
im.alpha_composite(seal, (1024-220-70, 1024-220-70))
im.convert('RGB').save('assets/hd2d/appicon.png')
print('appicon saved', im.size)
# also a seal image for UI
seal_big = Image.new('RGBA',(512,512),(0,0,0,0))
sd2 = ImageDraw.Draw(seal_big)
sd2.rounded_rectangle([6,6,505,505], radius=30, fill=(160,36,28,240), outline=(240,210,150,255), width=12)
if font is not None:
    f2 = ImageFont.truetype(font.path, 300, index=0) if hasattr(font,'path') else font
    try:
        bbox2 = sd2.textbbox((0,0), '傳', font=f2); tw2, th2 = bbox2[2]-bbox2[0], bbox2[3]-bbox2[1]
        sd2.text(((512-tw2)/2 - bbox2[0], (512-th2)/2 - bbox2[1]), '傳', font=f2, fill=(248,228,190,255))
    except Exception as e: print('seal text err', e)
seal_big.save('assets/hd2d/seal_red.png')
print('seal saved')
