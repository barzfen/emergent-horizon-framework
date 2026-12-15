#!/usr/bin/env python3
"""Independent position-swap and union-find verification of EHF-HOL-07.

Does not import probe.py or EVENT-01. Enumerates whole rooted permutations,
uses endpoint swaps for LR2/LR3, and detects holonomy by double-cover
connectivity rather than solving the primary probe's voltage potentials.
"""
from collections import Counter
from itertools import permutations, combinations
from math import factorial
from pathlib import Path
import json


def normalize(values):
    a = list(values)
    p = a.index(0)
    a = a[p:] + a[:p]
    return tuple(a)


def quotient(values):
    a = normalize(values)
    b = (a[0],) + tuple(reversed(a[1:]))
    return min(a, b)


def no_isolated(values):
    bits = [v in (1, 2, 3) for v in values]
    return all(bits[i] == bits[i-1] or bits[i] == bits[(i+1) % len(bits)]
               for i in range(len(bits)))


def middle_label(c):
    for label in (1, 2, 3):
        i = c.index(label)
        if c[i-1] in (1, 2, 3) and c[(i+1) % len(c)] in (1, 2, 3):
            return label
    raise AssertionError(c)


def swap_at(c, start, length):
    values = list(c)
    end = (start + length - 1) % len(c)
    values[start], values[end] = values[end], values[start]
    return normalize(values)


def apply_support(c, support):
    if len(support) <= 1:
        return c
    n = len(c)
    for start in range(n):
        if sorted(c[(start+i) % n] for i in range(len(support))) == list(support):
            return swap_at(c, start, len(support))
    raise AssertionError((c, support))


def enumerate_level(n):
    states = [(0,) + p for p in permutations(range(1, n))
              if p[0] < p[-1] and no_isolated((0,) + p)]
    state_set = set(states)
    models = {k: {} for k in ("MICRO", "Pi", "middle")}
    for c in states:
        for length in (2, 3):
            for start in range(n):
                raw = swap_at(c, start, length)
                target = quotient(raw)
                if target not in state_set or target == c:
                    continue
                support = tuple(sorted(c[(start+i) % n] for i in range(length)))
                key = c, support
                value = target, int(raw != target)
                assert key not in models["MICRO"]
                models["MICRO"][key] = value
                if set(c[::2]) == set(target[::2]):
                    models["Pi"][key] = value
                if middle_label(c) == middle_label(target):
                    models["middle"][key] = value
    return states, models


class DisjointSets:
    def __init__(self, size):
        self.parent = list(range(size))

    def find(self, i):
        while self.parent[i] != i:
            self.parent[i] = self.parent[self.parent[i]]
            i = self.parent[i]
        return i

    def join(self, i, j):
        i, j = self.find(i), self.find(j)
        if i != j:
            self.parent[j] = i


def connectivity(states, events):
    ids = {c: i for i, c in enumerate(states)}
    base = DisjointSets(len(states))
    cover = DisjointSets(2 * len(states))
    for (c, support), (d, bit) in events.items():
        assert events[d, support] == (c, bit)
        x, y = ids[c], ids[d]
        base.join(x, y)
        for sheet in (0, 1):
            cover.join(2*x+sheet, 2*y+(sheet ^ bit))
    counts = Counter(base.find(i) for i in range(len(states)))
    positive = {base.find(i) for i in range(len(states))
                if cover.find(2*i) == cover.find(2*i+1)}
    return len(counts), len(positive), dict(Counter(counts.values()))


def project_key(key, lower):
    c, support = key
    block = tuple(v for v in support if v < lower)
    if len(block) < 2:
        return None
    source = quotient(v for v in c if v < lower)
    return source, block


def audit_projection(events, lower, target_events):
    counts = Counter()
    images = set()
    for key, (dest, bit) in events.items():
        c, support = key
        oriented = apply_support(c, support)
        parent_oriented = tuple(v for v in c if v < lower)
        parent_c = quotient(parent_oriented)
        kept = tuple(v for v in support if v < lower)
        parent_after = tuple(v for v in oriented if v < lower)
        assert apply_support(parent_oriented, kept) == parent_after
        parent_dest = quotient(parent_after)
        canonical_target_parent = tuple(v for v in dest if v < lower)
        child_chart = int(parent_oriented != parent_c)
        target_chart = int(canonical_target_parent != parent_dest)
        voltage = int(apply_support(parent_c, kept) != parent_dest)
        assert bit == (voltage ^ child_chart ^ target_chart)
        result = project_key(key, lower)
        if result is None:
            assert parent_dest == parent_c and voltage == 0
            counts["identity"] += 1
        else:
            images.add(result)
            cat = "legal" if result in target_events else "forbidden"
            counts[cat] += 1
            if cat == "legal":
                assert target_events[result] == (parent_dest, voltage)
    return dict(counts), images


def check_witness(path, events, levels, model, n):
    first = tuple(path[0]["source"])
    at = first
    phase = 0
    for row in path:
        assert tuple(row["source"]) == at
        key = at, tuple(row["support"])
        target, bit = events[key]
        assert (target, bit) == (tuple(row["target"]), row["voltage"])
        at = target
        phase ^= bit
    assert at == first and phase == 1
    if model == "Pi":
        return
    for lower in range(5, n):
        phase = 0
        at = quotient(v for v in first if v < lower)
        initial = at
        target_events = levels[lower][1][model]
        for row in path:
            key = tuple(row["source"]), tuple(row["support"])
            projected = project_key(key, lower)
            if projected is not None:
                assert projected[0] == at
                at, bit = target_events[projected]
                phase ^= bit
        assert at == initial and phase == 1


def main():
    report = json.loads(Path(__file__).with_name("results.json").read_text())
    sizes = report["sizes"]
    levels = {n: enumerate_level(n) for n in sizes}
    for n in sizes:
        states, models = levels[n]
        assert len(states) == 3 * factorial(n-3)
        for name, events in models.items():
            row = report["models"][f"{name}_{n}"]
            comp, nonzero, histogram = connectivity(states, events)
            pairs = Counter((c, d) for (c, _), (d, _) in events.items())
            assert len(events) == row["directed_events"]
            assert len(pairs)//2 == row["simple_edges"]
            assert dict(Counter(pairs.values())) == {
                int(k): v for k, v in row["events_per_directed_pair"].items()}
            assert (comp, nonzero) == (row["components"], row["nonzero_orientation_components"])
            assert histogram == {int(k): v for k, v in row["component_sizes"].items()}
            for path in row["witnesses"]:
                check_witness(path, events, levels, name, n)
            if name == "middle":
                assert len(events) == 6 * (n-4) * factorial(n-3)
                assert comp == nonzero == 3
                assert histogram == {factorial(n-3): 3}
            print("independent graph, cover and projected witnesses", name, n, "OK")
    for name, row in report["projections"].items():
        model = name.split("_")[0]
        hi, lo = row["higher"], row["lower"]
        counts, images = audit_projection(levels[hi][1][model], lo, levels[lo][1][model])
        assert counts == row["counts"]
        assert len(images) == row["distinct_nonidentity_images"]
    for model in ("MICRO", "middle"):
        count = 0
        for lo, mid, hi in combinations(sizes, 3):
            for key in levels[hi][1][model]:
                direct = project_key(key, lo)
                at_mid = project_key(key, mid)
                if at_mid is not None:
                    assert at_mid in levels[mid][1][model]
                staged = project_key(at_mid, lo) if at_mid is not None else None
                assert direct == staged
                count += 1
        assert count == report["direct_vs_staged_event_checks"][model]
    repaired = set(levels[9][1]["Pi"])
    for row in report["minimal_odd_Pi_repair"]:
        hi, lo = row["higher"], row["lower"]
        images = {project_key(k, lo) for k in repaired}
        images.discard(None)
        base = set(levels[lo][1]["Pi"])
        repaired = base | images
        assert len(images) == row["projected_distinct_events"]
        assert len(repaired) == row["repaired_events"]
        assert len(repaired-base) == row["added_events"]
        assert (repaired == set(levels[lo][1]["middle"])) == row["equals_middle_rule"]
        restricted = {k: levels[lo][1]["MICRO"][k] for k in repaired}
        comp, nonzero, histogram = connectivity(levels[lo][0], restricted)
        assert (comp, nonzero) == (row["components"], row["nonzero_orientation_components"])
        assert histogram == {int(k): v for k, v in row["component_sizes"].items()}
    print("ALL INDEPENDENT SWAP, COVER, WITNESS, COMPOSITION AND MINIMAL-REPAIR CHECKS PASSED")


if __name__ == "__main__":
    main()
