"""LOOP-02. Finite relation families and independent labelled-tree controls."""
from collections import Counter
from itertools import combinations, product


def transpose(r):
    return (r & 9) | ((r & 2) << 1) | ((r & 4) >> 1)


# Masks encode pair (a,b) by bit 2*a+b and site a by bit a.
def support(r, child):
    return int(bool(r & child)) + 2 * int(bool((r >> 2) & child))


def prune(rules):
    live = 3
    for depth in (1, 2):
        new = live
        for r in rules:
            new &= support(r, live)
        if not new:
            return depth
        if new == live:
            break
        live = new
    return 0


def tree_closure(rules):
    # Attach any attainable child tree to any attainable parent tree.
    seen = {3}
    while True:
        more = set()
        for child in seen:
            for r in rules:
                allowed = sum(1 << a for a in range(2)
                              if any(child & (1 << b) and r & (1 << (2*a+b))
                                     for b in range(2)))
                more.update(parent & allowed for parent in seen)
        if not more - seen:
            return 0 not in seen
        seen |= more


def families():
    counts = Counter()
    for mask in range(1, 1 << 15):
        family = {i+1 for i in range(15) if mask & (1 << i)}
        rules = family | {transpose(r) for r in family}
        depth = prune(rules)
        assert (depth == 0) == tree_closure(rules)
        counts[depth] += 1
    print("family counts (0 = safe, otherwise first empty depth)", sorted(counts.items()))


def trees(n):
    for edges in combinations(combinations(range(n), 2), n-1):
        reached = {0}
        for _ in range(n-1):
            for u, v in edges:
                if u in reached or v in reached:
                    reached.update((u, v))
        if len(reached) == n:
            yield edges


def reports(n, edges, q, rule):
    out = set()
    for x in product(range(q), repeat=n):
        y = tuple(rule(x[u], x[v]) for u, v in edges)
        if None not in y:
            out.add(y)
    return out


def order_ok(n, edges, signs, q):
    arcs = [(u, v) if s else (v, u) for (u, v), s in zip(edges, signs)]
    height = [1]*n
    for _ in range(n-1):
        for u, v in arcs:
            height[v] = max(height[v], height[u]+1)
    return max(height) <= q


def compare():
    total = trees_seen = 0
    bad, forced = Counter(), Counter()
    for n in range(2, 6):
        for edges in trees(n):
            trees_seen += 1
            words = set(product(range(2), repeat=n-1))
            total += len(words)
            for name, q, rule in [
                ("xor", 2, lambda a, b: a ^ b),
                ("OR", 2, lambda a, b: a | b),
                ("eq3", 3, lambda a, b: int(a == b)),
                ("order2", 2, lambda a, b: None if a == b else int(a < b)),
                ("order3", 3, lambda a, b: None if a == b else int(a < b)),
                ("orderN", n, lambda a, b: None if a == b else int(a < b)),
            ]:
                good = reports(n, edges, q, rule)
                if name.startswith("order"):
                    assert good == {w for w in words if order_ok(n, edges, w, q)}
                if name == "OR":
                    def possible(w):
                        zeros = {v for e, s in zip(edges, w) if not s for v in e}
                        return all(not s or not set(e) <= zeros for e, s in zip(edges, w))
                    assert good == {w for w in words if possible(w)}
                bad[name] += len(words - good)
                for j in range(n-1):
                    groups = Counter(w[:j]+w[j+1:] for w in good)
                    forced[name] += sum(k == 1 for k in groups.values())
    print("trees, report strings per model", trees_seen, total)
    for name in bad:
        print(name, "inconsistent", bad[name], "forced contexts", forced[name])
    assert not any(bad[k] or forced[k] for k in ("xor", "eq3", "orderN"))


if __name__ == "__main__":
    if not __debug__:
        raise RuntimeError("Run without -O")
    families()
    compare()
