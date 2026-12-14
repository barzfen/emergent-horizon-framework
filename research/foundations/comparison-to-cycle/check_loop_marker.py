"""LOOP-04. One marked site, local ties and single-edge omissions."""
from itertools import permutations
from check_loop_growth import add, checked, rename, tour, vertices


def targets(g, a, reach=False):
    """Return attachment mask from graph and current marker alone."""
    neighbours = list(vertices(g[a]))
    anchor = 1 << a
    if not neighbours:
        return anchor
    if reach and len(neighbours) == 1:
        # Explore exact distance two only at a leaf.
        layer = seen = anchor
        for _ in range(2):
            adjacent = 0
            for u in vertices(layer):
                adjacent |= g[u]
            layer = adjacent & ~seen
            seen |= layer
        if layer:
            return anchor | layer
    low = min(g[u].bit_count() for u in neighbours)
    tied = [u for u in neighbours if g[u].bit_count() == low]
    return anchor | (1 << tied[0] if len(tied) == 1 else 0)


def mask(g, mode):
    if mode == "two":
        return sum(1 << i for i in range(max(0, len(g)-2), len(g)))
    return targets(g, len(g)-1, mode == "reach")


def run(mode, stop=18, omission=None):
    g = (0,)
    for n in range(2, stop+1):
        links = mask(g, mode)
        if omission and n == omission[0]:
            assert links & (1 << omission[1])
            links ^= 1 << omission[1]
        g = add(g, links)
        yield n, g


def baseline(mode):
    for n, g in run(mode):
        h = tour(g)
        k = checked(g)
        m = sum(r.bit_count() for r in g)//2
        if mode == "one":
            assert h == (n == 3)
            if n >= 3:
                q, r = divmod(n-3, 3)
                assert m == 3 + 5*q + (0, 1, 3)[r]
                assert k == m - (r == 1)
        elif mode == "reach":
            assert h == (n == 3 or n >= 5)
            if n >= 5:
                assert m == k == 2*n-3
                # The next insertion has a tour edge available.
                a, b = vertices(mask(g, mode))
                assert g[a] & (1 << b)
                assert tour(add(g, mask(g, mode)))
        else:
            assert h == (n >= 3)
            if n >= 3:
                assert m == k == 2*n-3
        if mode != "two" and n <= 7:
            for p in permutations(range(n)):
                actual = targets(rename(g, p), p[-1], mode == "reach")
                expected = sum(1 << p[u] for u in vertices(mask(g, mode)))
                assert actual == expected


def omit(mode):
    results = []
    for n, g in run(mode, 14):
        for u in vertices(g[-1] & ~(1 << (n-2))):
            hits = [j for j, state in run(mode, omission=(n, u))
                    if j > n and tour(state)]
            results.append((n, u+1, hits))
    assert len(results) == (8 if mode == "one" else 12)
    for n, u, hits in results:
        expected = list(range(n+1, 19)) if mode == "reach" else []
        if mode == "reach" and n in (3, 5):
            expected.remove(n+2)
        assert hits == expected
    print(mode, len(results), "omissions,", sum(bool(h) for _, _, h in results),
          "with a later tour through size 18")


if __name__ == "__main__":
    if not __debug__:
        raise RuntimeError("Run without -O")
    for name in ("one", "two", "reach"):
        baseline(name)
        omit(name)
