#!/usr/bin/env python3
"""Bounded enumeration supporting the four-run drift and accepted-move audit."""
from collections import Counter
from fractions import Fraction as F
from probe02 import reversals, branches

def counts(v):
    return Counter(w[1] - v[1] for w, _ in reversals(v))

def embedded(v):
    # Derive the jump kernel two ways: first-success under uniform slot
    # attempts versus direct uniform selection of legal changed slots.
    attempt = list(branches(v, "attempt", sum(v)))
    direct = list(branches(v, "legal", 840))
    p = sum(F(k, sum(v)) for _, center, k in attempt if center != -1)
    if not p:
        assert all(center == -1 for _, center, _ in direct)
        return False
    a, b = Counter(), Counter()
    for w, center, k in attempt:
        if center != -1:
            a[w, center] += F(k, sum(v)) / p
    for w, center, k in direct:
        b[w, center] += F(k, 840)
    assert a == b
    return True

def main():
    totals = Counter()
    for n in range(14, 49):
        for z in range(2, n - 5):
            for a in range(2, n - z - 3):
                for y in range(2, n - z - a - 1):
                    b = n-z-a-y
                    if b < 2 or a+b < 10:
                        continue
                    v = z, a, y, b
                    c = counts(v)
                    totals["jump cases"] += 1
                    totals["nontrivial jump cases"] += embedded(v)
                    if a == 2:
                        assert not c[-1] and not c[-2]
                    if a == 3:
                        assert c[-1] == c[1] and not c[-2]
                    if a == 4:
                        assert c[-1] == c[1] and c[-2] == c[2]
                    if a in (2, 3, 4):
                        totals[f"width {a}"] += 1
    for label, count in totals.items():
        print(f"{label}: {count}")

if __name__ == "__main__":
    main()
