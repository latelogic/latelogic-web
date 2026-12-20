"""Build the hero mascots' one-time eye animation GIFs.

Run from anywhere:  python3 design/scripts/make_eye_gifs.py
Input:  design/concepts/concept-2-left.png and concept-2-right.png (transparent cutouts).
Output: public/images/hero/mascot-left.gif and mascot-right.gif (play once: sleepy, eyes open, blink, then
        rest: the green one on its original happy face, the yellow one with eyes open), plus mascot-left.webp /
        mascot-right.webp, each GIF's resting frame (reduced motion, careers cards). Keep `durationMs` in Hero.tsx and app/careers/page.tsx equal to the printed totals.
How:    finds the white eye shapes inside the dark eye patches, paints them out with the patch colour,
        then draws closed / half / open eyes over the identical artwork for each frame. Timings are in `plans`.
"""
import numpy as np, json, sys
from PIL import Image, ImageDraw, ImageFilter
from collections import deque
import os
ROOT=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
D=os.path.join(ROOT,'design','concepts')
S=os.path.join(ROOT,'design','.eye-work'); os.makedirs(S,exist_ok=True)
def label(mask):
    h,w=mask.shape; lab=np.zeros((h,w),int); comps=[]; n=0
    for y,x in zip(*np.nonzero(mask)):
        if lab[y,x]: continue
        n+=1; q=deque([(y,x)]); lab[y,x]=n; pts=[]
        while q:
            cy,cx=q.popleft(); pts.append((cy,cx))
            for dy,dx in ((1,0),(-1,0),(0,1),(0,-1)):
                ny,nx=cy+dy,cx+dx
                if 0<=ny<h and 0<=nx<w and mask[ny,nx] and not lab[ny,nx]:
                    lab[ny,nx]=n; q.append((ny,nx))
        comps.append(pts)
    return comps
out={}
for side,patch in (('left',(8,96,48)),('right',(200,92,8))):
    im=np.asarray(Image.open(f'{D}/concept-2-{side}.png').convert('RGBA')).astype(int)
    rgb=im[...,:3]; a=im[...,3]
    white=(rgb.min(axis=2)>200)&(a>200)
    comps=[c for c in label(white) if 30<len(c)<6000]
    pd=np.abs(rgb-np.array(patch)).sum(axis=2)<90
    eyes=[]
    for c in comps:
        ys=[p[0] for p in c]; xs=[p[1] for p in c]
        y0,y1,x0,x1=min(ys),max(ys),min(xs),max(xs)
        ring=pd[max(0,y0-6):y1+7, max(0,x0-6):x1+7]
        frac=ring.mean()
        eyes.append({'box':[int(x0),int(y0),int(x1),int(y1)],'n':len(c),'patch':round(float(frac),2)})
    eyes=[e for e in eyes if e['patch']>0.35]
    out[side]={'patch':patch,'eyes':eyes}
    vis=Image.open(f'{D}/concept-2-{side}.png').convert('RGBA'); d=ImageDraw.Draw(vis)
    for e in eyes: d.rectangle(e['box'],outline=(255,0,0,255),width=3)
    bg=Image.new('RGBA',vis.size,(255,255,255,255)); bg.alpha_composite(vis); bg.convert('RGB').save(f'{S}/eyes-{side}.png')
json.dump(out,open(S+'/eyes.json','w'))

# ---- frames and GIFs ----
info=json.load(open(S+'/eyes.json'))
SS=4  # supersample for drawn shapes
CREAM=(250,248,242,255)

def base_and_eyes(side):
    im=Image.open(f'{D}/concept-2-{side}.png').convert('RGBA')
    arr=np.asarray(im).astype(int)
    eyes=[]
    for e in info[side]['eyes']:
        x0,y0,x1,y1=e['box']
        # patch colour: median of patch-like pixels in a ring around the eye
        reg=arr[y0-14:y1+15, x0-14:x1+15,:3].reshape(-1,3)
        p=np.array(info[side]['patch'])
        near=reg[np.abs(reg-p).sum(1)<90]
        col=tuple(int(v) for v in np.median(near,0))
        eyes.append({'box':(x0,y0,x1,y1),'patch':col})
    # erase the original arcs: paint patch colour over each arc (dilated)
    erased=im.copy()
    for e in eyes:
        x0,y0,x1,y1=e['box']
        sub=np.asarray(im.crop((x0-5,y0-5,x1+6,y1+6))).astype(int)
        light=Image.fromarray(((np.abs(sub[...,:3]-np.array(e['patch'])).sum(2)>45)*255).astype('uint8')).filter(ImageFilter.MaxFilter(7))
        fill=Image.new('RGBA',light.size,e['patch']+(255,))
        erased.paste(fill,(x0-5,y0-5),light)
    return im,erased,eyes

def draw_eye(layer,e,state,look=(0,0)):
    x0,y0,x1,y1=e['box']; w=x1-x0; cx=(x0+x1)/2; cy=(y0+y1)/2+w*0.08
    d=ImageDraw.Draw(layer)
    S_=lambda v:v*SS
    dark=tuple(max(0,int(c*0.45)) for c in e['patch'])+(255,)
    if state in ('open','half'):
        rx=w*0.40; ry=w*(0.46 if state=='open' else 0.17)
        d.ellipse([S_(cx-rx),S_(cy-ry),S_(cx+rx),S_(cy+ry)],fill=CREAM)
        if state=='open':
            pr=w*0.21; px=cx+look[0]*w*0.10; py=cy+w*0.05+look[1]*w*0.08
            d.ellipse([S_(px-pr),S_(py-pr),S_(px+pr),S_(py+pr)],fill=dark)
            hr=w*0.065; d.ellipse([S_(px+pr*0.3-hr),S_(py-pr*0.4-hr),S_(px+pr*0.3+hr),S_(py-pr*0.4+hr)],fill=CREAM)
    elif state=='closed':
        # sleepy curve, bowed downward
        r=w*0.40; t=max(2,w*0.15)
        d.arc([S_(cx-r),S_(cy-r*0.9),S_(cx+r),S_(cy+r*0.5)],start=20,end=160,fill=CREAM,width=int(S_(t)))

def frame(base_happy,erased,eyes,states,look=(0,0)):
    if all(s=='happy' for s in states): return base_happy.copy()
    out=erased.copy()
    big=Image.new('RGBA',(out.width*SS,out.height*SS),(0,0,0,0))
    for e,s in zip(eyes,states):
        if s=='happy':
            x0,y0,x1,y1=e['box']; out.paste(base_happy.crop((x0-6,y0-6,x1+7,y1+7)),(x0-6,y0-6))
        else: draw_eye(big,e,s,look)
    small=big.resize(out.size,Image.LANCZOS)
    out.alpha_composite(small); return out

def fit_box(im):
    return im.getchannel('A').point(lambda v:255 if v>20 else 0).getbbox()
def fit(im,bb,canvas,content):
    im=im.crop(bb); s=content/max(im.size); im=im.resize((round(im.width*s),round(im.height*s)),Image.LANCZOS)
    c=Image.new('RGBA',(canvas,canvas),(0,0,0,0)); c.alpha_composite(im,((canvas-im.width)//2,(canvas-im.height)//2)); return c

def to_gif(frames,durations,path):
    KEY=(255,0,255)
    pal_frames=[]
    for f in frames:
        a=np.asarray(f.getchannel('A'))
        rgb=Image.new('RGB',f.size,(255,255,255)); rgb.paste(f,(0,0),f)   # matte soft edges onto white
        arr=np.asarray(rgb).copy(); arr[a<40]=KEY
        pal_frames.append(Image.fromarray(arr))
    # one shared palette for all frames (prevents colour flicker)
    strip=Image.new('RGB',(frames[0].width*len(frames),frames[0].height))
    for i,f in enumerate(pal_frames): strip.paste(f,(i*f.width,0))
    pal=strip.quantize(colors=255,method=Image.Quantize.MEDIANCUT)
    q=[f.quantize(palette=pal,dither=Image.Dither.NONE) for f in pal_frames]
    p=pal.getpalette()[:768]; cols=[tuple(p[i:i+3]) for i in range(0,len(p),3)]
    key=min(range(len(cols)),key=lambda i:sum((cols[i][k]-KEY[k])**2 for k in range(3)))
    q[0].save(path,save_all=True,append_images=q[1:],duration=durations,disposal=1,transparency=key,optimize=False)

P=os.path.join(ROOT,'public','images','hero')+'/'
plans={
 # (states for [eye A, eye B], duration ms); eye order follows eyes.json
 # Green (left) rests on its original happy face; yellow (right) rests with eyes open.
 'left':[(('closed','closed'),900),(('half','half'),60),(('open','open'),650),(('half','half'),40),(('closed','closed'),90),(('half','half'),40),(('open','open'),500),(('closed','closed'),90),(('open','open'),350),(('half','half'),50),(('happy','happy'),1000)],
 'right':[(('closed','closed'),1300),(('half','half'),60),(('open','open'),550),(('half','open'),40),(('closed','open'),220),(('half','open'),40),(('open','open'),500),(('closed','closed'),90),(('open','open'),1000)],
}
sizes={'left':(464,400),'right':(348,300)}
for side,plan in plans.items():
    happy,erased,eyes=base_and_eyes(side)
    bb=fit_box(happy)
    frames=[];durs=[]
    for i,(states,ms) in enumerate(plan):
        look=(0.4,-0.2) if side=='left' else (-0.4,-0.2)
        f=frame(happy,erased,eyes,states,look)
        frames.append(fit(f,bb,*sizes[side])); durs.append(ms)
    to_gif(frames,durs,P+f'mascot-{side}.gif')
    # still = the resting (last) frame, with real transparency
    frames[-1].save(P+f'mascot-{side}.webp',quality=92,method=6)
    # contact sheet of unique frames for review
    uniq=[]; seen=set()
    for (st,_),fr in zip(plan,frames):
        if st not in seen: seen.add(st); uniq.append(fr)
    sh=Image.new('RGBA',(len(uniq)*sizes[side][0],sizes[side][0]),(255,255,255,255))
    for i,fr in enumerate(uniq): sh.alpha_composite(fr,(i*sizes[side][0],0))
    sh.convert('RGB').save(S+f'/frames-{side}.png')
    print(side,len(frames),'frames',sum(durs),'ms')
