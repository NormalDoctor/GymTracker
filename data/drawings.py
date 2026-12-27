"""Turn the Everkinetic line drawings (CC BY-SA 4.0) into one two-frame WebP per exercise.
Left cell = start position, right cell = the most recognisable position. Black ink on transparent.
Usage: python3 -I data/drawings.py, about 4 minutes. Needs data/fetch.sh everkinetic. Run data/makeicons.mjs afterwards."""
import cv2, numpy as np, subprocess, os, sys
from PIL import Image
HERE=os.path.dirname(os.path.abspath(__file__)); EK=HERE+'/fetched/everkinetic/src/'; OUT=HERE+'/../app/img/ex/'; TMP='/tmp/svgpng/'; os.makedirs(TMP,exist_ok=True)
CELL=560; PAD=14
MAP='''
bench-press bench-press 12
incline-bench-press incline-bench-press 12
decline-bench-press decline-barbell-bench-press 12
close-grip-bench-press close-grip-barbell-bench-press 12
wide-grip-bench-press wide-grip-bench-press 12
db-bench-press bench-press-dumbbell 21
incline-db-press dumbbell-incline-bench-press 12
decline-db-press decline-dumbbell-bench-press 12
incline-hammer-press hammer-grip-incline-bench-press 12
one-arm-db-bench-press one-arm-bench-press 12
smith-bench-press smith-machine-bench-press 21
smith-incline-press svg:0081 12
chest-press-machine machine-bench-press 12
incline-chest-press-machine incline-chest-press 12
decline-chest-press-machine decline-chest-press 12
db-fly dumbbell-flys 12
incline-db-fly incline-dumbbell-flys 12
decline-db-fly decline-dumbbell-flys 12
pec-deck butterfly-machine 12
cable-crossover cable-crossover 21
cable-fly-bench flat-bench-cable-flys 21
incline-cable-fly incline-cable-flys 21
band-crossover crossover-bands 21
chest-dip chest-dips 12
push-up push-ups 12
decline-push-up push-up-feet-elevated 12
diamond-push-up close-triceps-pushup 12
ball-push-up push-ups-with-feet-on-exercise-ball 12
bosu-push-up bosu-ball-push-up 12
db-pullover straight-arm-dumbbell-pullover 12
barbell-pullover bent-arm-pullover 12
deadlift barbell-dead-lifts 12
db-deadlift dumbbell-dead-lifts 21
smith-deadlift svg:0100 21
romanian-deadlift romanian-dead-lift 12
barbell-row rear-deltoid-row-barbell 12
underhand-row reverse-grips-bent-over-barbell-rows 12
t-bar-row svg:0029 12
one-arm-db-row rear-deltoid-row-dumbbell 12
seated-cable-row seated-cable-rows 21
pull-up pull-ups 12
chin-up chin-ups 12
wide-grip-pull-up wide-grip-chin-up 12
neutral-pull-up narrow-parallel-grip-chin-ups 21
lat-pulldown wide-grip-lat-pull-down 21
underhand-pulldown underhand-pull-down 12
close-grip-pulldown v-bar-pull-down 21
straight-arm-pulldown straight-arm-push-down 12
inverted-row body-row 21
back-extension hyperextensions 12
ball-back-extension back-extension-stability-ball 12
superman supermans 12
good-morning barbell-good-mornings 12
barbell-shrug barbell-shrugs 12
db-shrug shoulder-shrugs 12
cable-shrug cable-shoulder-shrugs 12
seated-barbell-press seated-military-press 12
seated-db-press dumbbell-shoulder-press 12
one-arm-db-press one-arm-dumbbell-shoulder-press 12
arnold-press arnold-press 12
shoulder-press-machine seated-shoulder-press-machine 12
lateral-raise lateral-dumbbell-raises 21
front-raise front-raises 21
barbell-front-raise front-barbell-raises 21
cable-front-raise front-cable-raises 21
bent-over-cable-raise bent-over-lateral-cable-raises 21
rear-delt-raise bent-over-rear-deltoid-raise-with-head-on-bench 12
lying-rear-delt-raise lying-rear-lateral-raise 12
upright-row upright-barbell-rows 21
db-upright-row dumbbell-upright-rows 21
cable-upright-row upright-cable-row 12
band-upright-row upright-band-rows 12
cable-internal-rotation internal-cable-rotation 12
cuban-press cuban-dumbbell-press 12
band-reverse-fly back-flys-exercise-band 21
barbell-curl bicep-curls-with-barbell 12
ez-bar-curl ez-bar-curl-with-barbell 12
db-curl biceps-curl-with-dumbbell 12
alternating-db-curl alternating-bicep-curl-with-dumbbell 12
hammer-curl bicep-hammer-curl-with-dumbbell 12
cross-body-hammer-curl cross-body-hammer-curl-with-dumbbell 12
concentration-curl svg:0220 12
incline-db-curl svg:0231 12
preacher-curl preacher-curl-with-barbell 12
db-preacher-curl one-arm-preacher-curl-with-dumbbell 12
machine-preacher-curl preacher-curl-with-machine 12
cable-preacher-curl preacher-curl-with-cable 12
cable-curl standing-biceps-curl-with-cable 12
one-arm-cable-curl standing-one-arm-bicep-curl-with-cable 12
rope-hammer-curl hammer-curls-with-rope-and-cable 12
overhead-cable-curl overhead-curl-with-cable 12
drag-curl drag-curl-with-barbell 12
spider-curl spider-curl-with-barbell 12
zottman-curl zottman-curl-with-dumbbells 12
reverse-db-curl biceps-curl-reverse-with-dumbbells 12
seated-db-curl seated-bicep-curl-with-dumbbell 12
machine-curl bicep-curl-with-machine 12
band-curl quick-alternating-bicep-curls-with-band 12
triceps-pushdown triceps-pushdown-with-cable 12
rope-pushdown triceps-pushdown-with-rope-and-cable 12
v-bar-pushdown triceps-pushdown-with-v-bar-and-cable 12
reverse-grip-pushdown reverse-grip-triceps-pushdown 12
one-arm-pushdown one-arm-tricep-extension-with-cable 12
skull-crusher lying-triceps-press-with-barbell 12
lying-db-extension lying-two-arm-triceps-extension-with-dumbbell 12
overhead-barbell-extension standing-overhead-triceps-extension-with-barbell 12
overhead-db-extension standing-triceps-extension-2 12
one-arm-overhead-extension standing-one-arm-triceps-extension-with-dumbbell 12
overhead-cable-extension standing-triceps-extension 12
triceps-kickback svg:0204 12
bench-dip bench-dips 12
triceps-dip tricep-dips-using-body-weight 12
dip-machine tricep-dips 12
jm-press jm-press 12
tate-press tate-press 21
triceps-machine triceps-extensions-using-machine 12
back-squat barbell-squat 12
front-squat front-squat-with-barbell 12
db-squat squats-using-dumbbells 12
smith-squat smith-machine-squats 12
box-squat squat-to-bench-with-barbell 12
overhead-squat overhead-squat-with-barbell 12
wide-stance-squat wide-stance-squat-with-barbell 12
zercher-squat zecher-squats 12
plie-squat pile-squat-with-dumbbell 12
hack-squat-machine lying-squat 12
barbell-hack-squat hack-squat-with-barbell 12
leg-press leg-press 12
leg-extension leg-extensions 12
lying-leg-curl lying-leg-curl-machine 12
seated-leg-curl seated-leg-curl 12
standing-leg-curl standing-leg-curls 12
barbell-lunge barbell-lunges 12
db-lunge dumbbell-lunges 12
walking-lunge walking-lunges 12
barbell-reverse-lunge rear-lunges-with-barbell 12
db-reverse-lunge rear-lunges-with-dumbbell 12
bulgarian-split-squat one-leg-squat-with-barbell 12
side-lunge side-squats-with-barbell 12
db-step-up step-ups-with-dumbbells 12
barbell-step-up step-ups-with-barbell 12
band-squat squats-with-exercise-bands 12
sissy-squat weighted-sissy-squat-with-weight-plate 12
glute-bridge bridging 12
cable-kickback one-legged-cable-kickback 12
standing-kickback body-leg-lifts 12
hip-abduction-machine thigh-abductor 12
hip-adduction-machine thigh-adductor 12
cable-hip-adduction hip-adduction 12
standing-calf-raise standing-calf-raises-using-machine 12
seated-calf-raise svg:0279 12
barbell-calf-raise standing-barbell-calf-raise 12
leg-press-calf-raise calves-press-on-leg-machine 12
donkey-calf-raise donkey-calf-raises 12
barbell-seated-calf-raise seated-calf-raise-with-barbell 12
crunch crunches 12
decline-crunch svg:0292 12
cable-crunch seated-ab-crunch-with-cable 12
bicycle-crunch air-bike 12
cross-body-crunch svg:0289 12
ball-crunch svg:0295 21
ball-knee-tuck svg:0296 12
reverse-crunch bent-knee-hip-raise 12
lying-leg-raise flat-bench-leg-raises 12
prone-flutter-kick flutter-kicks 12
side-plank side-plank 12
ab-rollout ab-rollout-on-knees-with-barbell 12
db-side-bend side-bend-with-dumbbell 12
plank push-ups 11
farmers-walk shoulder-shrugs 11
'''
def load(src,k):
    if src.startswith('svg:'):
        n=src[4:]; f=f"{TMP}{n}-{'relaxation' if k=='1' else 'tension'}-hi.png"
        if not os.path.exists(f): subprocess.run(['rsvg-convert','-h','1000',f"{EK}exercises/{n}/{n}-{'relaxation' if k=='1' else 'tension'}.svg",'-o',f],check=True)
    else: f=f'{EK}images-web/{src}-{k}.png'
    im=Image.open(f).convert('RGBA'); bg=Image.new('RGBA',im.size,'white'); bg.alpha_composite(im)
    return 255-np.array(bg.convert('L'))
def stroke(ink):
    b=(ink>110).astype(np.uint8); d=cv2.distanceTransform(b,cv2.DIST_L2,3)
    m=(d==cv2.dilate(d,np.ones((3,3))))&(b>0); return float(np.median(d[m]))*2 if m.any() else 0
def main():
    total=0; n=0; ws=[]
    for line in MAP.strip().splitlines():
        ident,src,order=line.split(); frames=[load(src,k) for k in order]
        h=max(f.shape[0] for f in frames); w=max(f.shape[1] for f in frames)
        frames=[np.pad(f,((0,h-f.shape[0]),(0,w-f.shape[1]))) for f in frames]
        frames=[np.where(f<26,0,f) for f in frames]                      # drop scan haze
        u=np.maximum(*frames); ys,xs=np.where(u>60); y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1
        frames=[f[y0:y1,x0:x1] for f in frames]; H,W=frames[0].shape; s=(CELL-2*PAD)/max(H,W); nw,nh=max(1,round(W*s)),max(1,round(H*s))
        cells=[]
        for f in frames:
            r=cv2.resize(f.astype(np.uint8),(nw,nh),interpolation=cv2.INTER_AREA if s<1 else cv2.INTER_CUBIC)
            sw=stroke(r); ws.append(sw)
            if sw<4.2:                                                    # thicken hairline drawings so the set reads as one hand
                g=cv2.GaussianBlur(r.astype(np.float32),(0,0),1.25); gain=1.9 if sw<3.3 else 1.6; r=np.clip(g*gain-18,0,255).astype(np.uint8)
            c=np.zeros((CELL,CELL),np.uint8); oy=(CELL-nh)//2; ox=(CELL-nw)//2; c[oy:oy+nh,ox:ox+nw]=r; cells.append(c)
        a=np.concatenate(cells,1); a=(np.round(a/255*15)/15*255).astype(np.uint8)   # 16 ink levels keep the files small
        rgba=np.zeros((*a.shape,4),np.uint8); rgba[...,3]=a
        Image.fromarray(rgba).save(f'{OUT}{ident}.webp',lossless=True,quality=100,method=6,exact=False)
        total+=os.path.getsize(f'{OUT}{ident}.webp'); n+=1
    print(n,'drawings',round(total/1e6,2),'MB; stroke px before: min',round(min(ws),1),'median',round(float(np.median(ws)),1),'max',round(max(ws),1))
if __name__=='__main__': main()
