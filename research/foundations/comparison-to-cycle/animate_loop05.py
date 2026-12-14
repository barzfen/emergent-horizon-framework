"""Render LOOP-05 from the checked growth rule. Python, Pillow, FFmpeg, Inter."""
from PIL import Image, ImageDraw, ImageFont
from functools import lru_cache
import math
import subprocess
from check_loop_marker import add, vertices, mask, tour

miss = {8: 6, 9: 4}
paths = {7:[1,3,4,7,6,5,2,1], 9:[1,3,4,7,8,9,6,5,2,1],
         10:[1,3,4,7,8,10,9,6,5,2,1], 12:[1,3,4,7,8,10,11,12,9,6,5,2,1]}
states = {}
g = (0,)
for n in range(2,13):
    links = mask(g,"reach")
    if n in miss:
        bit = 1 << (miss[n]-1)
        assert links & bit
        links ^= bit
    g = states[n] = add(g,links)
    if n >= 7:
        assert tour(g) == (n in paths)
    if n in paths:
        p = paths[n]
        assert sorted(p[:-1]) == list(range(1,n+1)) and p[0]==p[-1]
        assert all(g[a-1] & (1 << (b-1)) for a,b in zip(p,p[1:]))
assert [states[10][j-1].bit_count() for j in (8,9)] == [3,3]
control = add(states[8],mask(states[8],"reach"))
control = add(control,mask(control,"reach"))
assert [control[j-1].bit_count() for j in (8,9)] == [3,4]

P = [None,(95,498),(175,654),(175,342),(341,307),(341,688),(505,658),
     (505,339),(672,307),(672,688),(765,510),(949,362),(960,632)]
navy='#081525'
teal='#56efd2'
red='#ff8774'
gold='#ffcd71'
white='#f0f8ff'
dim='#abc2d8'
scenes=[
(7,'A tour through every site','The light visits each site once','and returns to its starting point.',teal),
(8,'The first missing link','Site 8 joins 7, but we omit 8–6.','With just one link, site 8 is a dead end.',red),
(9,'A second link goes missing','We also omit 9–4. Site 9 still joins 8 and 6,','so a tour is possible again.',teal),
(10,'The tour still works','Site 10 connects to 8 and 9.','The next decision depends on their link counts.',teal),
(10,'A tie changes the next step','Sites 8 and 9 now have three links each.','Had 9 joined 4, site 9 would have four.',gold),
(11,'Two births later, no tour','The rule skips the extra link on a tie.','Site 11 has only one way in or out.',red),
(11,'Look two steps away','From site 11, go through 10.','Sites 8 and 9 are both two steps away.',gold),
(12,'A new route closes the loop','Site 12 joins 11, 8 and 9.','Both missing links stay missing.',teal),
(12,'All twelve sites, one tour','Follow the detour from 8 to 10, 11, 12 and 9.','The growth rule used only local connections.',teal)]
base=Image.new('RGB',(1080,1080),navy)
d=ImageDraw.Draw(base)
for x in range(12,1080,28):
    for y in range(223,770,28):
        d.point((x,y),'#345574')

@lru_cache(None)
def font(sz,bold):
    return ImageFont.truetype('/usr/share/fonts/truetype/artifacts/inter/Inter_'+('700Bold' if bold else '400Regular')+'.ttf',sz)

def label(x,y,s,sz,c=white,bold=False,anchor='mm'):
    f=font(sz,bold)
    assert f.getlength(s)<1000, s
    d.text((x,y),s,font=f,anchor=anchor,fill=c)

def dot(p,r,c,w=0):
    x,y=p
    d.ellipse((x-r,y-r,x+r,y+r),fill=None if w else c,outline=c,width=max(w,1))

def at(a,b,u):
    return tuple(x+(y-x)*u for x,y in zip(P[a],P[b]))

def line(a,b,c,w,u=1):
    if u>0:
        d.line((P[a],at(a,b,min(u,1))),fill=c,width=w)

def light(a,b,u):
    if 0<=u<=1:
        dot(at(a,b,u),12,teal)
        dot(at(a,b,u),7,white)

def frame(t):
    global d
    im=base.copy()
    d=ImageDraw.Draw(im)
    i=int(t//4)
    s=t%4
    n,title,first,second,col=scenes[i]
    label(52,59,'EHF    /    LOOP–05',25,teal,True,'lm')
    label(1028,59,'DELAYED FAILURE     •     %02d SITES'%n,22,dim,True,'rm')
    label(540,150,title,55,white,True)
    for a,row in enumerate(states[n],1):
        for v in vertices(row):
            if v+1<a:
                line(a,v+1,'#4d6884',5,s*2.5 if a==n and i in (1,2,3,5,7) else 1)
    if i in (0,2,3,8):
        path=paths[n]
        progress=(s-(1.12 if i==2 else .3 if i==3 else 0))*n/(2.55 if i==2 else 3.45)
        for j,(a,b) in enumerate(zip(path,path[1:])):
            line(a,b,teal,7,progress-j)
            light(a,b,progress-j)
    if i in (1,5):
        line(n,n-1,red,7,s*2.5)
    if i in (1,2) and s>.18 and (i==1 or s<1.65):
        a,b=n,miss[n]
        for j in range(0,24,2):
            d.line((at(a,b,j/24),at(a,b,(j+1)/24)),red,5)
        x,y=at(a,b,.48)
        dot((x,y),24,navy)
        for sign in (1,-1):
            d.line((x-13,y-13*sign,x+13,y+13*sign),red,6)
    if i==4:
        for j in [8,9]:
            for k,v in enumerate(vertices(states[n][j-1])):
                line(j,v+1,gold,6,s*2-k*.5)
        for j,y in [(8,234),(9,761)]:
            label(672,y,'3 links',25,gold,True)
    if i==6:
        for a,b,z in [(11,10,0),(10,8,.8),(10,9,.8)]:
            line(a,b,gold,7,(s-z)*1.4)
            light(a,b,(s%2-z)*1.4)
    if i==7:
        for j,b in enumerate([11,8,9]):
            line(12,b,gold,7,s*1.8-j*.6)
        for j,(a,b) in enumerate([(8,10),(10,11),(11,12),(12,9)]):
            line(a,b,teal,7,(s-1.6)*2-j)
    for j in range(1,n+1):
        c=col if j==n or (i in (4,6) and j in (8,9)) else white
        if j==n:
            dot(P[j],42+3*math.sin(t*5),col,3)
        dot(P[j],34,navy)
        dot(P[j],30,c,4)
        label(*P[j],str(j),28,c,True)
    for j in range(7,13):
        x=55+(j-7)*164
        c=(teal if j in paths else red) if j<=n else '#3c5369'
        d.rounded_rectangle((x,813,x+146,859),12,outline=c,width=3 if n==j else 1,fill='#102839' if j==n else navy)
        label(x+73,836,str(j)+('   TOUR' if j in paths else '   STOP') if j<=n else str(j),20,c,True)
    label(540,920,first,34,white,True)
    label(540,973,second,34,dim)
    d.line((55,1040,1025,1040),'#304860',4)
    d.line((55,1040,55+970*t/36,1040),teal,4)
    return im

if __name__=='__main__':
    proc=subprocess.Popen('ffmpeg -loglevel error -y -f rawvideo -pix_fmt rgb24 -s 1080x1080 -r 24 -i - -c:v libx264 -profile:v baseline -preset veryfast -crf 16 -pix_fmt yuv420p -movflags +faststart EHF_LOOP05.mp4'.split(),stdin=subprocess.PIPE)
    for k in range(864):
        proc.stdin.write(frame(k/24).tobytes())
    proc.stdin.close()
    assert proc.wait()==0
