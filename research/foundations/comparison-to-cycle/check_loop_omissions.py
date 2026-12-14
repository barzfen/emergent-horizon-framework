"""LOOP-05. Enumerate missing extra edges on the actual evolving graph."""
from collections import Counter
from itertools import combinations
from check_loop_marker import add, mask, run, tour, vertices


def choices(g, cap):
    n = len(g) + 1
    intended = mask(g, "reach")
    anchor = 1 << (n-2)
    assert intended & anchor
    for k in range(cap+1):
        for missed in combinations(vertices(intended ^ anchor), k):
            child = add(g, intended ^ sum(1 << u for u in missed))
            yield tuple((n, u+1) for u in missed), child


def pairs(g=(0,), errors=(), limit=14):
    if len(errors) == 2:
        yield errors, g
    elif len(g) < limit:
        for omitted, child in choices(g, 2-len(errors)):
            yield from pairs(child, errors+omitted, limit)


def advance(g):
    return add(g, mask(g, "reach"))


def classify():
    counts = Counter()
    failures = set()
    for errors, g in pairs():
        gap = errors[1][0] - errors[0][0]
        trace = ""
        for _ in range(7):
            trace += str(int(tour(g)))
            g = advance(g)
        counts[min(gap, 2), trace] += 1
        if trace == "0000000":
            failures.add(errors)
    assert failures == {((3, 1), (4, 1)), ((5, 1), (5, 2))}
    assert counts == {(0, "0000000"): 1, (1, "0000000"): 1,
                      (1, "0111111"): 2, (1, "1101111"): 14,
                      (1, "1111111"): 3, (2, "0111111"): 48,
                      (2, "1101111"): 6}
    print("gap (2 means >=2), tour at offsets 0..6, cases")
    for (gap, trace), number in sorted(counts.items()):
        print(gap, trace, number)
    print("Failures", sorted(failures))


def stress(g, stop=13):
    # Independent exact tour search, including a clean continuation.
    leaf = g[-1].bit_count() == 1
    assert tour(g) == (not leaf)
    if len(g) == stop:
        for offset in range(1, 6):
            g = advance(g)
            if offset >= 3:
                assert tour(g)
        return 1
    total = 0
    for missed, child in choices(g, 1):
        if leaf:
            assert tour(child)
        total += stress(child, stop)
    return total


if __name__ == "__main__":
    if not __debug__:
        raise RuntimeError("Run without -O")
    classify()
    total = stress(dict(run("reach", 3))[3])
    assert total == 2426
    print("Seeded histories through size 13", total)
