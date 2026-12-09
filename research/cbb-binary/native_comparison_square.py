"""Do ordinary EHF insertions or an unordered edge archive remember a commuting LR3 square?"""
from collections import Counter
from itertools import combinations
from cross41_growth_and_return import colours
from cross46_local_clock import INITIAL
from cross47_reversal_bell import preparations


def edges(ring):
    return set(zip(ring,ring[1:]+ring[:1]))


def linkset(ring):
    return {tuple(sorted(e)) for e in edges(ring)}


def turn(ring, action, color):
    """Apply the same native reversal via its two moving vertices after growth."""
    n=len(ring)
    i,j=map(ring.index,action)
    if (j-i)%n!=2:
        i,j=j,i
    if (j-i)%n!=2:
        return None
    left,middle,right=ring[(i-1)%n],ring[(i+1)%n],ring[(j+1)%n]
    if color[ring[i]]==color[ring[j]] or color[left]==color[ring[j]] or color[right]==color[ring[i]]:
        return None
    assert color[middle] not in (color[ring[i]],color[ring[j]])
    r=list(ring);r[i],r[j]=r[j],r[i]
    return tuple(r)


def insert(ring,edge,new):
    i=ring.index(edge[0])
    assert ring[(i+1)%len(ring)]==edge[1]
    return ring[:i+1]+(new,)+ring[i+1:]


def audit(ring,color,P,Q,new):
    lp,rq=turn(ring,P,color),turn(ring,Q,color)
    assert lp is not None and rq is not None and lp!=rq
    end=turn(lp,Q,color)
    assert end is not None and end==turn(rq,P,color)
    orig=linkset(ring);le=linkset(lp);re=linkset(rq);ep=linkset(end)
    assert orig|le|ep==orig|re|ep
    assert (le^re) and len(le^re)==8
    same,unavailable,wrong=0,0,0
    common=edges(lp)&edges(rq)
    assert common==edges(ring)&edges(end)
    for u,v in common:
        color[new]=3-color[u]-color[v]
        a=turn(insert(lp,(u,v),new),Q,color)
        b=turn(insert(rq,(u,v),new),P,color)
        if a is None or b is None:
            unavailable+=1
        elif a==b==insert(end,(u,v),new):
            same+=1
        else:
            wrong+=1
    opposed=edges(lp)&{(v,u) for u,v in edges(rq)}
    assert len(opposed)==4
    blocked_one=0
    for u,v in opposed:
        color[new]=3-color[u]-color[v]
        a=turn(insert(lp,(u,v),new),Q,color)
        b=turn(insert(rq,(v,u),new),P,color)
        assert (a is None)!=(b is None)
        blocked_one+=1
    assert len(le&re)==len(common)+len(opposed)
    return same,unavailable,wrong,blocked_one


def main():
    s=INITIAL;n=len(s)
    lab=tuple(range(n)); c=dict(enumerate(colours(s)));P=(3,5);Q=(18,20)
    result=audit(lab,c,P,Q,n)
    mapping={i:(11*i+7)%25 for i in range(n+1)}
    cc={mapping[i]:c[i] for i in lab}
    mapped=lambda xs:tuple(mapping[i] for i in xs)
    assert result==audit(mapped(lab),cc,mapped(P),mapped(Q),mapping[n])
    print(f"Original 21-site witness and index-permuted witness: {result} (same directed edge: same, blocked, different; reversed edge: exactly one blocked)")
    bysize=Counter(); totals=Counter()
    for s in preparations(24):
        n=len(s); ring=tuple(range(n)); color=dict(enumerate(colours(s)))
        active=[i for i in range(n) if (s+s[:3])[i:i+4] in ('-++-','+--+')]
        for i,j in combinations(active,2):
            if 4<=j-i<=n-4:
                bysize[n]+=1
                result=audit(ring,color,((i+1)%n,(i+3)%n),((j+1)%n,(j+3)%n),n)
                assert result==(n-8,0,0,4)
                totals[n]+=result[0]
    assert bysize=={21:24,22:1215,23:7608,24:29776}
    print("Squares by size:",dict(sorted(bysize.items())))
    print("Shared mid-route insertions by size:",dict(sorted(totals.items())))
    print(f"{sum(totals.values()):,} insertions: no blocked continuations or unequal endpoints.")
    print(f"{4*sum(bysize.values()):,} orientation-reversed common edges: exactly one continuation blocked each.")
    print("Unordered edge archives matched on every square; intermediate edge sets did not.")

if __name__=="__main__":
    main()
