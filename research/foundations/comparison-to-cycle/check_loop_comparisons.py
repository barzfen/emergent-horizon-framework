"""LOOP-01. Exhaustive binary comparison checks. Standard library only."""
from itertools import combinations, product


def parity(bits):
    return sum(bits) % 2


def check(n, edges):
    # Each component starts with an independent root. A new edge either
    # joins components or closes a unique path in the current forest.
    groups = [{i} for i in range(n)]
    paths = [[] for _ in range(n)]
    loops = []
    for k, (a, b) in enumerate(edges):
        left, right = (next(g for g in groups if v in g) for v in (a, b))
        if left is not right:
            left.update(right)
            groups.remove(right)
            paths[a].append((b, k))
            paths[b].append((a, k))
            continue
        stack = [(a, None, [k])]
        while stack:
            v, parent, route = stack.pop()
            if v == b:
                loops.append(route)
                break
            stack.extend((w, v, route + [j]) for w, j in paths[v] if w != parent)

    m = len(edges)
    assert len(loops) == m - n + len(groups)
    feasible = {tuple(x[i] ^ x[j] for i, j in edges)
                for x in product(range(2), repeat=n)}
    assert len(feasible) == 2 ** (n - len(groups))
    for y in product(range(2), repeat=m):
        passes = all(parity(y[j] for j in loop) == 0 for loop in loops)
        assert passes == (y in feasible)
    # Can the remaining reports predict each omitted edge?
    for j in range(m):
        projection = {y[:j] + y[j + 1:] for y in feasible}
        assert (len(projection) == len(feasible)) == any(j in p for p in loops)
    return bool(loops), len(feasible), 2 ** m


def main():
    if not __debug__:
        raise RuntimeError("Run without -O so assertions are enabled")
    print("n graphs forests feasible reports")
    for n in range(1, 6):
        pairs = list(combinations(range(n), 2))
        rows = [check(n, e) for k in range(len(pairs) + 1)
                for e in combinations(pairs, k)]
        print(n, len(rows), sum(not r[0] for r in rows),
              sum(r[1] for r in rows), sum(r[2] for r in rows))


if __name__ == "__main__":
    main()
