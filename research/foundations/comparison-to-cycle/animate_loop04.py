"""Render the LOOP-04 replay. Requires Pillow, Inter, FFmpeg and check_loop_marker.py."""
from PIL import Image,ImageDraw,ImageFont
from check_loop_marker import run, vertices, tour
from functools import lru_cache
import math, subprocess

states=dict(run("reach",9,(8,5)))
paths={7:[1,3,4,7,6,5,2,1],9:[1,3,4,7,8,9,6,5,2,1]}
for n,path in paths.items():
    assert len(set(path))==n and len(path)==n+1 and path[0]==path[-1]
    assert all(states[n][a-1] & 1<<(b-1) for a,b in zip(path,path[1:]))
assert not tour(states[8]) and list(vertices(states[9][-1]))==[3,5,7]
P=[None,(140,525),(246,694),(256,354),(470,316),(447,731),(645,690),(696,353),(905,428),(895,642)]
bg='#081525'
mint='#56efd2'
red='#ff8774'
gold='#ffcd71'
white='#f0f8ff'
dim='#a0b7cf'
base=Image.new('RGB',(1080,1080),bg)
b=ImageDraw.Draw(base)
for x in range(20,1080,32):
    for y in range(230,810,32):
        b.point((x,y),'#31536a')
@lru_cache(None)
def font(sz,bold):
    return ImageFont.truetype('/usr/share/fonts/truetype/artifacts/inter/Inter_'+('700Bold' if bold else '400Regular')+'.ttf',sz)
def label(x,y,s,sz,c=white,bold=False,anc='mm'):
    assert font(sz,bold).getlength(s)<985
    d.text((x,y),s,font=font(sz,bold),anchor=anc,fill=c)
def circ(p,r,c,w=0):
    x,y=p
    d.ellipse((x-r,y-r,x+r,y+r),fill=None if w else c,outline=c,width=max(1,w))
def mix(a,b,u):
    return tuple(x+(y-x)*u for x,y in zip(a,b))
def line(a,b,c,w=5,f=1):
    if f>0:d.line((P[a],mix(P[a],P[b],min(f,1))),fill=c,width=w)
def pulse(a,b,u,c):
    if 0<=u<=1:
        circ(mix(P[a],P[b],u),11,c)
        circ(mix(P[a],P[b],u),5,white)
scenes=[
(0,'One loop, seven sites','Follow the moving light. It visits every site','once and returns to the start.',mint),
(4,'One connection is missing','Site 8 joins site 7. We deliberately omit','the second link, from 8 to 6.',red),
(8,'A dead end','Site 8 has only one way in or out.','No closed tour can include all eight sites.',red),
(12,'Look two steps away','From site 8, go through 7.','Sites 4 and 6 are both two steps away.',gold),
(16,'The next site joins','Site 9 connects to 8 and both sites it found.','The missing 8–6 link stays missing.',gold),
(20,'One loop, nine sites','The tour now takes 7 → 8 → 9 → 6.','The growth rule never searched for a tour.',mint)]
def frame(t):
    global d
    im=base.copy()
    d=ImageDraw.Draw(im)
    i=int(t//4)
    start,title,a,b,c=scenes[i]
    label(58,61,'EHF    /    LOOP–04',25,mint,True,'lm')
    label(1022,61,'GROWTH REPLAY     0'+str(i+1)+' / 06',22,dim,True,'rm')
    label(540,156,title,60,white,True)
    n=7 if i==0 else 8 if i<4 else 9
    for u,row in enumerate(states[n],1):
        for v in vertices(row):
            if v+1<u:line(u,v+1,'#466581',5, (t-start)*2 if i in (1,4) and u==n else 1)
    if i in (0,5):
        path=paths[n]
        progress=(t-start)*len(path)/3.55
        for j,(u,v) in enumerate(zip(path,path[1:])):
            line(u,v,'#155362',13)
            line(u,v,mint,7,progress-j)
        for j,(u,v) in enumerate(zip(path,path[1:])):
            pulse(u,v,progress-j,white)
    if i in (1,2):line(7,8,red,7,(t-4)*2)
    if i==1 and t>4.6:
        for j in range(0,20,2):
            d.line((mix(P[8],P[6],j/20),mix(P[8],P[6],(j+1)/20)),red,5)
        x,y=mix(P[8],P[6],.5)
        circ((x,y),26,bg)
        for sign in (-1,1):d.line((x-14,y-14*sign,x+14,y+14*sign),red,6)
    if i==3:
        u=(t-12)%2
        for s,e,z in [(8,7,u/.8),(7,4,(u-.8)/.9),(7,6,(u-.8)/.9)]:
            line(s,e,gold,7,min(1,z) if t<14 else 1)
            pulse(s,e,z,white)
    if i==4:
        for j,v in enumerate([8,4,6]):line(9,v,gold,7,(t-16)*2-j*.48)
    for j in range(1,n+1):
        col=c if j==n or (i in (3,4) and j in [4,6]) else white
        if j==n:
            circ(P[j],44+4*math.sin(t*5),c,3)
        circ(P[j],35,bg)
        circ(P[j],31,col,4)
        label(*P[j],str(j),30,col,True)
    d.line((60,827,1020,827),'#28455d',2)
    label(540,894,a,36,white,True)
    label(540,951,b,35,dim)
    for j in range(6):
        x=60+j*162
        d.line((x,1030,x+147,1030),'#304860',5)
        if j<=i:d.line((x,1030,x+147*min(1,t/4-j),1030),c,5)
    return im
if __name__=='__main__':
    proc=subprocess.Popen('ffmpeg -loglevel error -y -f rawvideo -pix_fmt rgb24 -s 1080x1080 -r 24 -i - -c:v libx264 -preset veryfast -crf 16 -pix_fmt yuv420p -movflags +faststart EHF_LOOP04.mp4'.split(),stdin=subprocess.PIPE)
    for k in range(576):
        proc.stdin.write(frame(k/24).tobytes())
    proc.stdin.close()
    assert proc.wait()==0
