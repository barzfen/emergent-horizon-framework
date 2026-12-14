"""LOOP-03. Simple undirected graphs as tuples of neighbour bit masks."""
from collections import Counter
from functools import lru_cache
from itertools import permutations
from math import factorial


def vertices(mask):
    while mask:
        bit = mask & -mask
        yield bit.bit_length() - 1
        mask ^= bit


def add(g, mask):
    return tuple(row | ((mask >> i & 1) << len(g))
                 for i, row in enumerate(g)) + (mask,)


def grow(g, anchor, limit):
    mask = 1 << anchor
    for v in vertices(g[anchor]):
        if g[v].bit_count() < limit:
            mask |= 1 << v
    return add(g, mask)


def checked(g):
    # Delete each edge and look for another route.
    count = 0
    for i, row in enumerate(g):
        for j in vertices(row):
            if j <= i:
                continue
            seen = 1 << i
            todo = row ^ (1 << j)
            while todo:
                bit = todo & -todo
                seen |= bit
                todo = (todo | g[bit.bit_length()-1]) & ~seen
            count += (seen >> j) & 1
    return count


def tour(g):
    @lru_cache(None)
    def extend(v, left):
        if not left:
            return bool(g[v] & 1)
        return any(extend(w, left ^ (1 << w)) for w in vertices(g[v] & left))
    return len(g) >= 3 and extend(0, (1 << len(g)) - 2)


def rename(g, p):
    out = [0]*len(g)
    for i, row in enumerate(g):
        out[p[i]] = sum(1 << p[j] for j in vertices(row))
    return tuple(out)


def scan(limit, stop=9):
    states = Counter({(0,): 1})
    for n in range(1, stop+1):
        full = hc = 0
        children = Counter()
        for g, weight in states.items():
            m = sum(row.bit_count() for row in g)//2
            k = checked(g)
            h = tour(g)
            assert h == (3 <= n <= limit+1)
            assert (k > 0) == (n >= 3 and limit >= 2)
            if limit == 0:
                assert m == n-1
            if limit >= stop:
                assert m == n*(n-1)//2
            full += weight * (m > 0 and k == m)
            hc += weight * h
            if n == stop:
                continue
            for a in range(n):
                child = grow(g, a, limit)
                children[child] += weight
                if n <= 6 and limit == 3:
                    for p in permutations(range(n)):
                        assert rename(child, p+(n,)) == grow(rename(g, p), p[a], limit)
        total = sum(states.values())
        assert total == factorial(n-1)
        if limit == 3:
            print(n, total, full, hc)
        states = children


def histories():
    oldest = newest = recent = (0,)
    for n in range(2, 17):
        oldest = grow(oldest, 0, 3)
        newest = grow(newest, n-2, 3)
        recent = add(recent, sum(1 << i for i in range(max(0, n-3), n-1)))
        assert tour(recent) == (n >= 3)
        assert checked(recent) == (2*n-3 if n >= 3 else 0)
        if n >= 5:
            blocks, rem = divmod(n-4, 4)
            assert checked(newest) == 6 + 5*blocks + (3 if rem == 3 else 0)
            assert checked(oldest) == 6 + 6*((n-4)//3) + (3 if (n-4)%3 == 2 else 0)
            assert not tour(oldest) and not tour(newest)


if __name__ == "__main__":
    if not __debug__:
        raise RuntimeError("Run without -O")
    print("n histories all_edges_checkable Hamiltonian (limit 3)")
    for limit in (0, 1, 2, 3, 4, 5, 6, 7, 8, 9):
        scan(limit)
    histories()
    print("Cutoff, symmetry and history checks passed")
