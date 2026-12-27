from PIL import Image, ImageDraw, ImageFont
import glob,os
W='/home/claude/research/gh/everkinetic/src/images-web/'
names=sorted({os.path.basename(f)[:-6] for f in glob.glob(W+'*-1.png')})
font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',11)
cw,ch=250,150; cols=7; per=cols*9
for s in range(0,len(names),per):
    part=names[s:s+per]; rows=(len(part)+cols-1)//cols
    im=Image.new('RGB',(cols*cw,rows*ch),'white'); d=ImageDraw.Draw(im)
    for i,n in enumerate(part):
        x=(i%cols)*cw; y=(i//cols)*ch
        for k in (1,2):
            a=Image.open(f'{W}{n}-{k}.png').convert('L'); a.thumbnail((cw//2-6,ch-20)); im.paste(a,(x+(k-1)*cw//2+3,y+2))
        d.text((x+3,y+ch-15),n[:40],fill=(200,0,0),font=font); d.rectangle((x,y,x+cw-1,y+ch-1),outline=(220,220,220))
    im.save(f'/home/claude/research/out/web{s//per}.png'); print(s//per,len(part))
