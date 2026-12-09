"""Classical EHF common-history Bell probe on the CROSS-47 detector geometry.

Use the CROSS-46 scheduler (uniform choice of listed legal updates;
not a claim that geometry itself supplies this probability law).
Every trajectory from INITIAL runs to its third protected insertion,
then the two disjoint CROSS-47 detectors are interrogated. No discards.
"""
from collections import Counter, defaultdict
from functools import lru_cache
from fractions import Fraction
from random import Random
from cross41_growth_and_return import split_edge
from cross43_local_history import moves
from cross46_local_clock import INITIAL, support as clock_support, updates
from cross47_reversal_bell import SETTINGS, trial, support, preparations, attempt, value

N = 120_000
GROWTH_SEED, SHUFFLE_SEED = 314159, 271828
CAP = 24

@lru_cache(None)
def options(s):
    # Recover insertion positions from the unchanged protected rule.
    all_updates = tuple(updates(s, CAP))
    growth = [(i,t) for (kind,i),t in moves(s,CAP)
              if kind=="insert" and i not in clock_support(len(s))]
    assert [t for i,t in growth] == [t for kind,t in all_updates if kind=="growth"]
    assert all(t == split_edge(s,i) for i,t in growth) and growth
    it = iter(growth)
    ans=[]
    for kind,t in all_updates:
        if kind=="growth":
            i,check=next(it)
            assert check==t
            ans.append((t,(int(2*i>=len(s)), int(s[i]=="+"))))
        else:
            ans.append((t,None))
    return tuple(ans)

@lru_cache(None)
def outputs(s):
    n=len(s)
    aa,bb=(2,4),(n-6,n-4)
    read=(4,n-4)
    assert support(n,aa,read[0]).isdisjoint(support(n,bb,read[1]))
    table=[]
    for x,y in SETTINGS:
        a,b=aa[x],bb[y]
        row=trial(s,(a,b),read)
        assert row==trial(s,(a,b),read,a_first=False)
        assert row[0]==(value(attempt(s,a),read[0]),value(attempt(s,b),read[1]))
        table.append(row[0])
    return tuple(table)

def summary(outcomes, setting_pairs):
    counts=[Counter() for _ in SETTINGS]
    for o,k in zip(outcomes,setting_pairs,strict=True):
        counts[k][o[k]]+=1
    n=[sum(c.values()) for c in counts]
    assert min(n)>0 and sum(n)==N
    means=lambda f:[sum(f(a,b)*ct for (a,b),ct in c.items())/n[i] for i,c in enumerate(counts)]
    e=means(lambda a,b:a*b)
    pa=means(lambda a,b:int(a==1))
    pb=means(lambda a,b:int(b==1))
    marg=max(abs(pa[0]-pa[1]),abs(pa[2]-pa[3]),abs(pb[0]-pb[2]),abs(pb[1]-pb[3]))
    return n,e,abs(sum(e[:3])-e[3]),marg

def print_summary(label,res):
    n,e,s,m=res
    print(f"{label}: counts={n}; E={[round(x,6) for x in e]}; S={s:.6f}; max remote-setting marginal gap={m:.6f}")

def exact_propagation():
    """Propagate probability mass; remaining mass is an absolute error bound
    for any unconditional event (apart from floating-point rounding)."""
    pending={(INITIAL,None):1.0}
    terminal=[defaultdict(float),defaultdict(float)]
    for stage in range(1,4):
        following=defaultdict(float)
        while sum(pending.values())>1e-15:
            tail=defaultdict(float)
            for (state,first),mass in pending.items():
                opts=options(state)
                each=mass/len(opts)
                for target,feature in opts:
                    if feature is None:
                        tail[target,first]+=each
                    elif stage<3:
                        following[target,feature if stage==1 else first]+=each
                    else:
                        for j,t in enumerate(terminal):
                            t[target,2*first[j]+feature[j]]+=each
            pending=tail
        print(f"Mass still active at cutoff for insertion {stage}: {sum(pending.values()):.3g}.")
        pending=following
    for label,t in zip(("insertion half","pre-insertion edge sign"),terminal,strict=True):
        hist,kdist=defaultdict(float),defaultdict(float)
        linked=[defaultdict(float) for _ in SETTINGS]
        for (state,k),m in t.items():
            hist[state]+=m;kdist[k]+=m
            linked[k][outputs(state)[k]]+=m
        assert abs(sum(kdist.values())-1)<1e-12 and min(kdist.values())>0
        e0=[sum(m*outputs(state)[k][0]*outputs(state)[k][1] for state,m in hist.items()) for k in range(4)]
        e=[sum(a*b*m for (a,b),m in linked[k].items())/kdist[k] for k in range(4)]
        pa=[sum(m for (a,b),m in linked[k].items() if a==1)/kdist[k] for k in range(4)]
        pb=[sum(m for (a,b),m in linked[k].items() if b==1)/kdist[k] for k in range(4)]
        marg=max(abs(pa[0]-pa[1]),abs(pa[2]-pa[3]),abs(pb[0]-pb[2]),abs(pb[1]-pb[3]))
        tv=0.5*sum(abs(t.get((state,k),0)-m*kdist[k]) for state,m in hist.items() for k in range(4))
        score=lambda e:abs(sum(e[:3])-e[3])
        print(f"Propagated {label}: shared S={score(e):.9f}; independent S={score(e0):.9f}; joint dependence TV={tv:.6f}; max remote-setting marginal gap={marg:.6f}.")

def main():
    rng=Random(GROWTH_SEED)
    pairs=[[],[]]
    out=[]
    ticks=Counter()
    for _ in range(N):
        s=INITIAL
        history=[]
        turns=0
        while len(s)<CAP:
            s,feature=rng.choice(options(s))
            if feature is not None:
                history.append(feature)
            turns+=1
        assert len(history)==3
        ticks[turns]+=1
        out.append(outputs(s))
        for j in range(2):
            pairs[j].append(2*history[0][j]+history[-1][j])
    print(f"{N} complete trajectories; steps-to-third-insertion min={min(ticks)} max={max(ticks)}; unique recorded outcomes={len(set(out))}.")
    e=[Fraction(sum(o[k][0]*o[k][1] for o in out),N) for k in range(4)]
    print(f"Exact independence on sampled ensemble: S={float(abs(sum(e[:3])-e[3])):.6f}")
    perm=Random(SHUFFLE_SEED)
    for label,settings in zip(("insertion half", "pre-insertion edge sign"),pairs,strict=True):
        print_summary(label+" shared",summary(out,settings))
        shuffled=settings[:]
        perm.shuffle(shuffled)
        assert Counter(settings)==Counter(shuffled)
        print_summary(label+" shuffled",summary(out,shuffled))
    exact_propagation()
    # Support-only ceiling. This deliberately relaxes all constraints on how
    # histories are allocated to settings; it isn't an ordinary growth run.
    reach=[outputs(s) for s in preparations(CAP) if len(s)==CAP]
    assert len(reach)==4560
    supports=[sorted({o[k][0]*o[k][1] for o in reach}) for k in range(4)]
    sign=(1,1,1,-1)
    upper=max(sum(max(d*x*z for z in a) for a,x in zip(supports,sign)) for d in (-1,1))
    print(f"Exact size-{CAP} product supports (00,01,10,11): {supports}; relaxed ceiling S<={upper}")

if __name__=="__main__":
    main()
