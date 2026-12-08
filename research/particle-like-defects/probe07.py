#!/usr/bin/env python3
"""Compare fixed size and two colour-symmetric growth rules."""
from collections import Counter
from fractions import Fraction
from math import lcm
from probe04 import CAP, SEED, moves, change, word, rev, literal_windows

TICKS=(8, 24, 48)

def weights(v, growth):
    if growth=="fixed":
        return [0]*6
    if growth=="uniform":
        return [k+1 for k in v]
    return [max(k-3,0) for k in v]

def inside(v):
    return sum(v[1:4])

def trial(growth, schedule):
    live={(SEED,False):1}
    denom=1
    n0=sum(SEED)
    for t in range(1,TICKS[-1]+1):
        before=n0 if growth=="fixed" else n0+t-1
        new_n=before if growth=="fixed" else before+1
        gd= 1 if growth=="fixed" else (before+6 if growth=="uniform" else
                                       lcm(*range(before-18,before-11)))
        rd= 1 if schedule=="none" else (new_n if schedule=="attempt" else lcm(*range(1,13)))
        denom *= gd*rd
        nxt=Counter()
        for (v, hit), weight in live.items():
            if growth=="fixed":
                ins=[(v,False,1)]
            else:
                counts=weights(v,growth)
                q=sum(counts)
                assert gd%q==0
                ins=[]
                for i,w in enumerate(counts):
                    if not w:
                        continue
                    g=v[:i]+(v[i]+1,)+v[i+1:]
                    if inside(g)<=CAP:
                        ins.append((g,i in (1,2,3),w*(gd//q)))
            for g, h, k in ins:
                ts=list(moves(g)) if schedule!="none" else []
                each=rd//len(ts) if schedule=="legal" and ts else 1
                assert not ts or schedule!="legal" or rd%len(ts)==0
                stay=rd-each*len(ts)
                hit2=hit or h
                if stay:
                    nxt[(g,hit2)]+=weight*k*stay
                for move in ts:
                    w=tuple(change(g,move))
                    if inside(w)<=CAP:
                        nxt[(w,hit2)]+=weight*k*each
        assert sum(nxt.values())<=sum(live.values())*gd*rd
        live=nxt
        if t in TICKS:
            yield t,Fraction(sum(live.values()),denom),Fraction(
                sum(w for (_,hit),w in live.items() if hit),denom)

def check():
    from itertools import product
    count=0
    for v in product(range(2,5),repeat=6):
        w=word(v);n=len(w);left=0
        totals=[]
        for k in v:
            totals.append(sum(len({w[(e+j)%n] for j in (-2,-1,0,1)})==1
                              for e in range(left,left+k)))
            left+=k
        assert totals==weights(v,"homogeneous")
        count+=1
    w=word(SEED)
    print("literal growth-neighbourhood checks",count)
    print("seed and one-step exit",w,literal_windows(w),rev(w,3),literal_windows(rev(w,3)))
    assert not literal_windows(rev(w,3)) and inside(SEED)==8
    for slot, expected in zip((9,3,8), ((5,7),(3,9),(3,8))):
        at=len(w)-2
        assert w[at-2:at+2]=="1111"
        w=w[:at]+"1"+w[at:]
        w=rev(w,slot)
        assert literal_windows(w)==[expected] and w[18:]=="1"*(len(w)-18)
        print("interleaved growth/transport",len(w),w,expected)

if __name__=="__main__":
    check()
    for growth in ("fixed","uniform","homogeneous"):
        for schedule in ("none","attempt","legal"):
            for t,p,hit in trial(growth,schedule):
                print(growth,schedule,t,f"{float(100*p):.9f}%",
                      "kept compact and grew inside",f"{float(100*hit):.9f}%")
