#!/usr/bin/env python3
"""Six-run compact-pair probe. Standard library only."""
from collections import Counter, deque
from fractions import Fraction
from math import lcm, prod
from random import Random
from probe02 import canonical, legal, rotations, word

SEED = (5, 2, 3, 3, 5, 6)
CONTROL = (5, 4, 3, 4, 5, 3)
SIZES = (8, 16, 24, 48)
CAP = 9
SAMPLES = 20_000
RUNS = ("growth", "attempt", "legal")


def pairs(v):
    z, a, gap, b, y, c = v
    return ((1,) if a+gap+b <= CAP else ()) + ((3,) if b+y+c <= CAP else ()) + ((5,) if c+z+a <= CAP else ())


def literal_windows(w):
    """Pair starts and footprint widths, using no run or vertex IDs."""
    n = len(w)
    hits = []
    for i, rot in enumerate(rotations(w)):
        if rot[0] != "0":
            continue
        s = rot[:CAP+2]
        pos = 1
        for bit in "101":
            begin = pos
            while pos < len(s) and s[pos] == bit:
                pos += 1
            if pos-begin < 2:
                break
        else:
            if pos < len(s) and s[pos] == "0" and pos-1 <= CAP:
                hits.append(((i+1) % n, pos-1))
    return hits


def moves(v):
    for i, k in enumerate(v):
        if k not in (2, 3):
            continue
        d = 4-k
        l, r = (i-1) % 6, (i+1) % 6
        if v[l] >= d+2:
            yield l, r, d
        if v[r] >= d+2:
            yield r, l, d


def change(v, tr):
    a, b, d = tr
    u = list(v)
    u[a] -= d
    u[b] += d
    return u


def rev(w, i):
    r = w[i:] + w[:i]
    r = r[:4][::-1] + r[4:]
    return r[-i:] + r[:-i] if i else r


def check():
    # Compare all slot outcomes on a reproducible set of six-run states.
    rng = Random(412)
    for v in [SEED, CONTROL] + [tuple(rng.randrange(2, 8) for _ in range(6)) for _ in range(300)]:
        w = word(v)
        outcomes = Counter(canonical(word(change(v, tr))) for tr in moves(v))
        literal = Counter(canonical(x) for i in range(len(w))
                          if (x := rev(w, i)) != w and legal(x, 6))
        assert outcomes == literal
        sizes = [sum(v[(j+k)%6] for k in range(3)) for j in pairs(v)]
        assert sorted(sizes) == sorted(n for _, n in literal_windows(w))
    print("Literal slot and window checks: 302 states")


def witness():
    # Translate the short pair relative to the unchanged external one-run.
    start = word(SEED)
    initial, width = literal_windows(start)[0]
    shape = start[initial:initial+width]
    ext = start[17:] + start[0]
    q, came = deque([start]), {start: (None, None)}
    goal = None
    while q and goal is None:
        w = q.popleft()
        old = literal_windows(w)[0][0]
        for i in range(len(w)):
            u = rev(w, i)
            if u in came or not legal(u, 6) or u[17:] + u[0] != ext:
                continue
            hits = literal_windows(u)
            if len(hits) != 1:
                continue
            jump = (hits[0][0] - old) % len(w)
            if min(jump, len(w)-jump) > 2:
                continue
            came[u] = w, i
            if hits[0][0] != initial and hits[0][1] == width and u[hits[0][0]:hits[0][0]+width] == shape:
                goal = u
                break
            q.append(u)
    if goal is None:
        print("No continuously visible translation relative to the external run", len(came), "reachable words")
        return
    path = []
    final = goal
    while final != start:
        prev, slot = came[final]
        path.append((slot, final, literal_windows(final)))
        final = prev
    print("Witness start", start, literal_windows(start))
    for entry in reversed(path):
        print("Witness step", entry)


def sample(seed, rule, rng):
    v = list(seed)
    seed_present = pairs(v) == (1,)
    continuous = seed_present
    seen_swap = False
    cont_any = bool(pairs(v))
    for tick in range(1, SIZES[-1]+1):
        n = sum(v)
        r = rng.randrange(n+6)
        for i, k in enumerate(v):
            if r < k+1:
                v[i] += 1
                break
            r -= k+1
        gp = pairs(v)
        continuous = continuous and 1 in gp
        cont_any = cont_any and bool(gp)
        ts = list(moves(v)) if rule != "growth" else []
        if ts:
            k = rng.randrange((n+1) if rule == "attempt" else len(ts))
            if k < len(ts):
                tr = ts[k]
                seen_swap = seen_swap or (continuous and {tr[0], tr[1]} == {1, 3})
                v = change(v, tr)
        rp = pairs(v)
        continuous = continuous and 1 in rp
        cont_any = cont_any and bool(rp)
        if tick in SIZES:
            yield tick, (bool(rp), len(rp)>1, continuous, cont_any, continuous and seen_swap)


def growth_exact(t):
    # Seed width 8, allowable one added site under cap 9. For the
    # complementary Pólya weights 11 and 19, sum the zero/one-hit masses.
    p0 = Fraction(prod(range(19, 19+t)), prod(range(30, 30+t)))
    return float(p0 * (1 + Fraction(11*t, 18+t)))


def exact_survival(rule):
    """Absorb at first loss after either substep; keep only short seed pairs."""
    d = {SEED: 1}
    denom = 1
    for t in range(1, SIZES[-1]+1):
        before = sum(SEED) + t - 1
        scale = {"growth": 1, "attempt": before+1, "legal": lcm(*range(1,13))}[rule]
        denom *= (before+6)*scale
        nxt = Counter()
        for v, m in d.items():
            for i, k in enumerate(v):
                g = list(v)
                g[i] += 1
                if sum(g[1:4]) > CAP:
                    continue
                ts = list(moves(g)) if rule != "growth" else []
                taken = scale//len(ts) if (rule == "legal" and ts) else 1
                if ts:
                    assert rule != "legal" or scale % len(ts) == 0
                stay = scale-taken*len(ts)
                if stay:
                    nxt[tuple(g)] += m*(k+1)*stay
                for tr in ts:
                    w = change(g,tr)
                    if sum(w[1:4]) <= CAP:
                        nxt[tuple(w)] += m*(k+1)*taken
        d = nxt
        if t in SIZES:
            p = Fraction(sum(d.values()), denom)
            if rule == "growth":
                assert float(p) == growth_exact(t)
            yield t, p


def monte():
    print("seed rule t : any-end, ambiguous-end, original continuous, any continuous, original continuous + internal transfer")
    for j, (name, seed) in enumerate((("seed",SEED),("control",CONTROL))):
        for i, rule in enumerate(RUNS):
            rng = Random(61001+10*j+i)
            acc = {t: [0]*5 for t in SIZES}
            for _ in range(SAMPLES):
                for t, vals in sample(seed, rule, rng):
                    for k, a in enumerate(vals):
                        acc[t][k] += a
            for t, vals in acc.items():
                print(name, rule, t, vals, [round(100*x/SAMPLES, 3) for x in vals])
    print("Growth-only exact (%)", [(t, round(100*growth_exact(t),5)) for t in SIZES])


if __name__ == "__main__":
    check()
    witness()
    for r in RUNS:
        print('Exact original continuous (%)', r, [(t, float(100*p)) for t,p in exact_survival(r)])
    monte()
