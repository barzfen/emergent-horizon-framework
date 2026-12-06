#!/usr/bin/env python3
"""Exact four-run matched-control audit (no external dependencies)."""
from collections import Counter, defaultdict
from fractions import Fraction
from itertools import product
from math import lcm

# State lists are z0, a, z1, b, where a is the seeded one-run in
# the seed experiments. This label is used for scoring only.
SCHEDULERS = ("growth", "attempt", "legal")
SEEDS = {
    "short flank / seed": (2, 2, 12, 8),
    "short flank / control": (2, 5, 12, 5),
    "long flanks / seed": (7, 2, 7, 8),
    "long flanks / control": (7, 5, 7, 5),
}
CHECKPOINTS = (8, 16, 24, 32, 48)


def change(v, a, b, n):
    w = list(v)
    w[a] += n
    if b is not None:
        w[b] -= n
    return tuple(w)


def reversals(v):
    """(outcome, moved central run) for each legal word-changing slot."""
    for i, k in enumerate(v):
        if k not in (2, 3):
            continue
        left, right = (i - 1) % 4, (i + 1) % 4
        transfer = 4 - k
        for donor, receiver in ((left, right), (right, left)):
            if v[donor] >= transfer + 2:
                yield change(v, receiver, donor, transfer), i


def branches(v, rule, scale):
    if rule == "growth":
        yield v, -1, scale
        return
    moves = list(reversals(v))
    if not moves:
        yield v, -1, scale
        return
    if rule == "legal":
        weight = scale // len(moves)
        assert scale % len(moves) == 0
    else:
        weight = 1
        if len(moves) < scale:
            yield v, -1, scale - len(moves)
    for w, i in moves:
        yield w, i, weight


def report(d, denom):
    counts = Counter()
    for (v, flags), mass in d.items():
        a, b = v[1], v[3]
        a_short, b_short = a <= 3, b <= 3
        for name, yes in (
            ("any", a_short or b_short),
            ("two", a_short and b_short),
            ("a", a_short),
            ("continuous", flags & 1),
            ("unique continuous", flags & 2),
            ("continuous + moved", flags & 1 and flags & 4),
            ("ever shrank short", flags & 8),
        ):
            if yes:
                counts[name] += mass
    return {name: float(Fraction(counts[name], denom))
            for name in ("any", "two", "a", "continuous", "unique continuous",
                         "continuous + moved", "ever shrank short")}


def propagate(seed, rule, checkpoints):
    # Flags: 1 = a has remained short at every post-update observation
    # (growth and reversal separately); 2 = also always the only short
    # one-run; 4 = a translated while continuously short; 8 = at least
    # one reversal shrank an already short a (even after a prior loss).
    initial_short = seed[1] <= 3
    d = {(seed, 3 if initial_short and seed[3] > 3 else int(initial_short)): 1}
    denom = 1
    for tick in range(1, max(checkpoints) + 1):
        prior_n = sum(seed) + tick - 1
        scale = {"growth": 1, "attempt": prior_n + 1,
                 "legal": lcm(*range(1, 9))}[rule]
        denom *= (prior_n + 4) * scale
        nxt = defaultdict(int)
        for (v, f), weight in d.items():
            for slot, k in enumerate(v):
                g = change(v, slot, None, 1)
                for w, center, mult in branches(g, rule, scale):
                    continuous = (f & 1) and g[1] <= 3 and w[1] <= 3
                    unique = continuous and (f & 2) and g[3] > 3 and w[3] > 3
                    moved = continuous and ((f & 4) or center == 1)
                    shrank = (f & 8) or (g[1] <= 3 and w[1] < g[1])
                    nf = int(bool(continuous)) + 2 * bool(unique) + 4 * bool(moved) + 8 * bool(shrank)
                    nxt[w, nf] += weight * (k + 1) * mult
        d = nxt
        assert sum(d.values()) == denom
        if tick in checkpoints:
            yield tick, report(d, denom)


def word(v):
    return "".join(str(i % 2) * k for i, k in enumerate(v))


def rotations(w):
    return (w[i:] + w[:i] for i in range(len(w)))


def canonical(w):
    return min(*rotations(w), *rotations(w[::-1]))


def legal(w, runs):
    extended = w + w[:2]
    return ("010" not in extended and "101" not in extended and
            sum(x != y for x, y in zip(w, w[1:] + w[:1])) == runs)


def literal_check():
    checked = 0
    for v in product(range(2, 7), repeat=4):
        if sum(v) > 17:
            continue
        w = word(v)
        ref = Counter(canonical(word(x)) for x, _ in reversals(v))
        actual = Counter()
        for i, rot in enumerate(rotations(w)):
            rev = rot[:4][::-1] + rot[4:]
            # rev != rot counts changes even when the unmarked orbit is unchanged.
            if rev != rot and legal(rev, 4):
                actual[canonical(rev)] += 1
        assert actual == ref, (v, actual, ref)
        ins = Counter(canonical(w[:i] + b + w[i:]) for i in range(len(w))
                      for b in "01" if legal(w[:i] + b + w[i:], 4))
        predicted = Counter()
        for i, k in enumerate(v):
            predicted[canonical(word(change(v, i, None, 1)))] += k + 1
        assert ins == predicted, (v, ins, predicted)
        checked += 1
    return checked


if __name__ == "__main__":
    print(f"Literal slot check: {literal_check()} run states")
    for name, seed in SEEDS.items():
        for rule in SCHEDULERS:
            for tick, row in propagate(seed, rule, CHECKPOINTS):
                print(name, rule, tick, ", ".join(f"{k}={100*v:.5f}%" for k, v in row.items()))
