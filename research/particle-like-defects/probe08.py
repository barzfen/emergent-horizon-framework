#!/usr/bin/env python3
"""Fixed-size encounter of two compact pairs with matched separations."""
from collections import Counter
from fractions import Fraction
from math import lcm
from random import Random
from probe02 import canonical, legal, rotations, word

SEEDS = {
    "near": (10,2,2,3,3,4,2,2),
    "far": (7,2,2,3,6,4,2,2),
}
CAP = 9
TIMES = (1, 8, 24, 48)
SCALE = lcm(*range(1,17))
CONT, BRIDGE, CLEAN, SWAP, AMBIG, OTHER = (1, 2, 4, 8, 16, 32)


def widths(v):
    return tuple(v[i]+v[(i+1)%8]+v[(i+2)%8] for i in (1,3,5,7))


def both(ws):
    return ws[0]<=CAP and ws[2]<=CAP


def clean(ws):
    return both(ws) and min(ws[1],ws[3])>CAP


def moves(v):
    for i,k in enumerate(v):
        if k not in (2,3):
            continue
        d=4-k
        left,right=(i-1)%8,(i+1)%8
        for a,b in ((left,right),(right,left)):
            if v[a]>=2+d:
                q=list(v)
                q[a]-=d
                q[b]+=d
                yield tuple(q),i


def read(acc,denom):
    counts=Counter()
    for (v,f),m in acc.items():
        w=widths(v)
        for name, hit in (
            ("continuously compact",f&CONT),
            ("both compact at finish",both(w)),
            ("both reacquired after a loss",both(w) and not f&CONT),
            ("ever designated bridge",f&BRIDGE),
            ("ever other bridge",f&OTHER),
            ("ever clean designated exchange",f&CLEAN),
            ("ever clean footprint swap",f&SWAP),
            ("ever extra compact pair candidate",f&AMBIG),
        ):
            if hit:
                counts[name]+=m
    return {name: round(100*float(Fraction(m,denom)),7)
            for name,m in sorted(counts.items())}


def trial(seed,scheduler):
    n=sum(seed)
    denom=1
    acc={(seed,CONT):1}
    scale=n if scheduler=="attempt" else SCALE
    memo={}
    for t in range(1,max(TIMES)+1):
        nxt=Counter()
        denom*=scale
        for (v,f),m in acc.items():
            if v not in memo:
                ts=list(moves(v))
                each=scale//len(ts) if (ts and scheduler=="legal") else 1
                stay=scale-each*len(ts)
                rows=[(z,i,each,widths(z)) for z,i in ts]
                if stay:
                    rows.append((v,-1,stay,widths(v)))
                memo[v]=rows
            w=widths(v)
            for z,i,take,u in memo[v]:
                flags=f
                if not both(u):
                    flags &= ~CONT
                if min(u[1],u[3])<=CAP:
                    flags |= AMBIG
                if i==0:
                    flags |= OTHER
                if i==4:
                    flags |= BRIDGE
                    if clean(w) and clean(u):
                        flags |= CLEAN
                        if w[0]!=w[2] and (u[0],u[2])==(w[2],w[0]):
                            flags |= SWAP
                nxt[z,flags]+=m*take
        assert sum(nxt.values())==denom
        acc=nxt
        if t in TIMES:
            yield t,read(acc,denom)


def check():
    rng=Random(808)
    for v in list(SEEDS.values())+[tuple(rng.randrange(2,7) for _ in range(8)) for _ in range(240)]:
        w=word(v)
        actual=Counter()
        for rot in rotations(w):
            z=rot[:4][::-1]+rot[4:]
            if z!=rot and legal(z,8):
                actual[canonical(z)]+=1
        predicted=Counter(canonical(word(z)) for z,_ in moves(v))
        assert actual==predicted
    for name,v in SEEDS.items():
        print("initial",name,v,widths(v))
        for z,i in moves(v):
            if i==4:
                print("bridge outcome",z,widths(z))
                w,u=widths(v),widths(z)
                assert w[0]+w[2]==u[0]+u[2]


if __name__=="__main__":
    check()
    for name,seed in SEEDS.items():
        for rule in ("attempt","legal"):
            for t,result in trial(seed,rule):
                print(name,rule,t,result)
