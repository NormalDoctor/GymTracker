from PIL import Image, ImageDraw, ImageFont, ImageChops
import glob,os
fs=sorted(glob.glob('/home/claude/gryf/img/ex/*.webp')); font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',10)
cols=17; cw,ch=108,122; rows=-(-len(fs)//cols); im=Image.new('RGB',(cols*cw,rows*ch),'white'); d=ImageDraw.Draw(im)
for i,f in enumerate(fs):
    a=Image.open(f).convert('RGBA').split()[3]; w=a.width//2; b=a.crop((w,0,2*w,w)).resize((104,104),Image.LANCZOS); x=(i%cols)*cw; y=(i//cols)*ch
    dark=(i//cols)%4==3
    if dark: d.rectangle((x,y,x+cw,y+ch),fill='black')
    im.paste(Image.new('RGB',(104,104),'white' if dark else 'black'),(x+2,y+1),b); d.text((x+2,y+107),os.path.basename(f)[:-5][:18],fill=(255,90,90) if dark else (190,0,0),font=font)
im.save('/home/claude/research/out/final-sheet.png'); print(im.size)
