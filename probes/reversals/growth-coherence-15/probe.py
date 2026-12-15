#!/usr/bin/env python3
"""EHF-HOL-07: event transport, deletion coherence, and a middle-label rule.

Standard-library exact finite audit. Definitions adapt EVENT-01 in the sibling
event-groupoid-14 probe. Orientation voltages and path-groupoid transport are
standard covering-space mathematics, not a proposed physical phase law.
"""
from collections import Counter, deque
from dataclasses import dataclass
from itertools import permutations, combinations
import json
from pathlib import Path

MARK = frozenset((1, 2, 3))
SIZES = tuple(range(5, 10))
MODELS = ("MICRO", "Pi", "middle")


def rooted(c):
    c = tuple(c)
    p = c.index(0)
    return c[p:] + c[:p]


def reflected(c):
    c = rooted(c)
    return c[:1] + c[:0:-1]


def canonical(c):
    c = rooted(c)
    return min(c, reflected(c))


def valid(c):
    return all((c[i] in MARK) == (c[i-1] in MARK) or
               (c[i] in MARK) == (c[(i+1) % len(c)] in MARK)
               for i in range(len(c)))


def middle(c):
    candidates = [c[i] for i in range(len(c)) if c[i] in MARK
                  and c[i-1] in MARK and c[(i+1) % len(c)] in MARK]
    assert len(candidates) == 1
    return candidates[0]


def restrict(c, size):
    return rooted(x for x in c if x < size)


def apply(c, support):
    """Apply an event specified by its label set, retaining orientation."""
    c = rooted(c)
    support = frozenset(support)
    if len(support) < 2:
        return c
    k = len(support)
    starts = [s for s in range(len(c))
              if frozenset(c[(s+j) % len(c)] for j in range(k)) == support]
    assert len(starts) == 1, (c, support, starts)
    positions = [(starts[0]+j) % len(c) for j in range(k)]
    out = list(c)
    for p, v in zip(positions, (c[p] for p in positions[::-1])):
        out[p] = v
    return rooted(out)


@dataclass(frozen=True)
class Event:
    source: int
    target: int
    support: tuple
    voltage: int

    @property
    def key(self):
        return self.source, self.support


class Graph:
    def __init__(self, size, states, events):
        self.size = size
        self.states = states
        self.ids = {c: i for i, c in enumerate(states)}
        self.events = events
        self.by_key = {e.key: e for e in events}
        assert len(self.by_key) == len(events)
        self.out = [[] for _ in states]
        for e in events:
            self.out[e.source].append(e)
        for e in events:
            inv = self.by_key[e.target, e.support]
            assert (inv.target, inv.voltage) == (e.source, e.voltage)


def build(size):
    # Three marked labels must form one run. Enumerate its six orientations
    # and all zero-run orders, then quotient cyclic rotation and reflection.
    states = sorted({canonical(a+b) for a in permutations(sorted(MARK))
                     for b in permutations(x for x in range(size) if x not in MARK)})
    assert all(valid(c) for c in states)
    ids = {c: i for i, c in enumerate(states)}
    events = []
    for i, c in enumerate(states):
        for k in (2, 3):
            for start in range(size):
                support = tuple(sorted(c[(start+j) % size] for j in range(k)))
                out = apply(c, support)
                d = canonical(out)
                if d not in ids or d == c:
                    continue
                events.append(Event(i, ids[d], support, int(out != d)))
    return {
        "MICRO": Graph(size, states, events),
        "Pi": Graph(size, states, [e for e in events
               if frozenset(states[e.source][::2]) == frozenset(states[e.target][::2])]),
        "middle": Graph(size, states, [e for e in events
                   if middle(states[e.source]) == middle(states[e.target])]),
    }


def witness(graph, root):
    start = root, 0
    goal = root, 1
    pred = {start: None}
    queue = deque([start])
    while queue:
        u, phase = queue.popleft()
        for e in graph.out[u]:
            dest = e.target, phase ^ e.voltage
            if dest in pred:
                continue
            pred[dest] = ((u, phase), e)
            if dest == goal:
                path = []
                while dest != start:
                    old, step = pred[dest]
                    path.append(step)
                    dest = old
                return path[::-1]
            queue.append(dest)
    raise AssertionError("No orientation-reversing loop")


def event_data(graph, e):
    return {"source": list(graph.states[e.source]),
            "target": list(graph.states[e.target]),
            "support": list(e.support), "voltage": e.voltage}


def census(graph, model):
    seen = set()
    sizes = []
    positive = []
    for root in range(len(graph.states)):
        if root in seen:
            continue
        potentials = {root: 0}
        stack = [root]
        conflict = False
        while stack:
            u = stack.pop()
            for e in graph.out[u]:
                v = e.target
                val = potentials[u] ^ e.voltage
                if v not in potentials:
                    potentials[v] = val
                    stack.append(v)
                elif potentials[v] != val:
                    conflict = True
        seen.update(potentials)
        sizes.append(len(potentials))
        if conflict:
            positive.append(root)
        if model == "middle":
            assert len({middle(graph.states[u]) for u in potentials}) == 1
    chosen = positive if model == "middle" else positive[:1]
    return {"n": graph.size, "states": len(graph.states),
            "directed_events": len(graph.events),
            "simple_edges": len({tuple(sorted((e.source, e.target))) for e in graph.events}),
            "components": len(sizes), "component_sizes": dict(Counter(sizes)),
            "nonzero_orientation_components": len(positive),
            "events_per_directed_pair": dict(Counter(Counter(
                (e.source, e.target) for e in graph.events).values())),
            "witnesses": [[event_data(graph, e) for e in witness(graph, root)]
                          for root in chosen]}


def projected_event(high, low, e):
    source = high.states[e.source]
    oriented_parent = restrict(source, low.size)
    parent = canonical(oriented_parent)
    support = tuple(x for x in e.support if x < low.size)
    out = apply(source, e.support)
    # This is the substantive, orientation-sensitive operation identity.
    assert restrict(out, low.size) == apply(oriented_parent, support)
    src = low.ids[parent]
    target = canonical(restrict(out, low.size))
    dst = low.ids[target]
    chart_src = int(oriented_parent != parent)
    chart_dst = int(restrict(high.states[e.target], low.size) != target)
    parent_out = apply(parent, support)
    parent_voltage = int(parent_out != target)
    assert e.voltage == (chart_src ^ parent_voltage ^ chart_dst)
    if len(support) < 2:
        assert src == dst and parent_voltage == 0
        return None
    result = low.by_key.get((src, support))
    if result is not None:
        assert (result.target, result.voltage) == (dst, parent_voltage)
    return src, support


def projection(high, low):
    counts = Counter()
    images = set()
    failures = []
    for e in high.events:
        key = projected_event(high, low, e)
        if key is None:
            counts["identity"] += 1
        else:
            images.add(key)
            if key in low.by_key:
                counts["legal"] += 1
            else:
                counts["forbidden"] += 1
                if not failures:
                    failures.append(event_data(high, e))
    return {"higher": high.size, "lower": low.size,
            "events": len(high.events), "counts": dict(counts),
            "distinct_nonidentity_images": len(images),
            "first_forbidden_child_event": failures[:1]}, images


def composition(graphs, model):
    checks = 0
    for low_n, mid_n, high_n in combinations(SIZES, 3):
        high, mid, low = [graphs[n][model] for n in (high_n, mid_n, low_n)]
        # State chart changes obey the same telescoping law as edge voltage.
        for c in high.states:
            at_mid = restrict(c, mid_n)
            mid_can = canonical(at_mid)
            at_low = restrict(c, low_n)
            via_mid = restrict(mid_can, low_n)
            assert canonical(at_low) == canonical(via_mid)
            assert int(at_low != canonical(at_low)) == (
                int(at_mid != mid_can) ^ int(via_mid != canonical(via_mid)))
        for e in high.events:
            direct = projected_event(high, low, e)
            intermediate = projected_event(high, mid, e)
            if intermediate is None:
                staged = None
            else:
                assert intermediate in mid.by_key
                staged = projected_event(mid, low, mid.by_key[intermediate])
            assert direct == staged
            checks += 1
    return checks


def minimal_repair(graphs):
    """Smallest downward-closed enlargement of odd-size Pi event families."""
    repaired = {9: set(graphs[9]["Pi"].by_key)}
    rows = []
    for hi, lo in ((9, 7), (7, 5)):
        high, low = graphs[hi]["MICRO"], graphs[lo]["MICRO"]
        images = {projected_event(high, low, high.by_key[k]) for k in repaired[hi]}
        images.discard(None)
        base = set(graphs[lo]["Pi"].by_key)
        repaired[lo] = base | images
        middle_keys = set(graphs[lo]["middle"].by_key)
        repaired_graph = Graph(lo, low.states, [low.by_key[k] for k in sorted(repaired[lo])])
        summary = census(repaired_graph, "repair")
        rows.append({"higher": hi, "lower": lo, "original_Pi_events": len(base),
                     "projected_distinct_events": len(images),
                     "repaired_events": len(repaired[lo]),
                     "added_events": len(repaired[lo] - base),
                     "middle_rule_events": len(middle_keys),
                     "equals_middle_rule": repaired[lo] == middle_keys,
                     "components": summary["components"],
                     "nonzero_orientation_components": summary["nonzero_orientation_components"],
                     "component_sizes": summary["component_sizes"]})
    direct = {projected_event(graphs[9]["MICRO"], graphs[5]["MICRO"],
                             graphs[9]["MICRO"].by_key[k]) for k in repaired[9]}
    direct.discard(None)
    assert direct <= repaired[5]
    return rows


def main():
    graphs = {n: build(n) for n in SIZES}
    models = {}
    for n in SIZES:
        for name in MODELS:
            row = census(graphs[n][name], name)
            models[f"{name}_{n}"] = row
            print(name, n, row["states"], "states,", row["directed_events"],
                  "events,", row["components"], "sectors,",
                  row["nonzero_orientation_components"], "nonzero", flush=True)
            if name == "middle":
                assert row["components"] == row["nonzero_orientation_components"] == 3
                # Equivalent purely event-local description on this carrier.
                for e in graphs[n]["MICRO"].events:
                    local = frozenset(e.support) <= (set(range(n)) - MARK) or frozenset(e.support) == MARK
                    assert (e.key in graphs[n]["middle"].by_key) == local
    projections = {}
    for low, high in combinations(SIZES, 2):
        for name in ("MICRO", "middle"):
            row, _ = projection(graphs[high][name], graphs[low][name])
            assert row["counts"].get("forbidden", 0) == 0
            projections[f"{name}_{high}_to_{low}"] = row
    for low, high in ((5, 7), (7, 9), (5, 9)):
        row, _ = projection(graphs[high]["Pi"], graphs[low]["Pi"])
        projections[f"Pi_{high}_to_{low}"] = row
    assert projections["Pi_9_to_7"]["counts"]["forbidden"] == 2640
    composed = {name: composition(graphs, name) for name in ("MICRO", "middle")}
    repairs = minimal_repair(graphs)
    data = {"probe": "EHF-HOL-07 / GROW-COHERENCE-01", "sizes": list(SIZES),
            "models": models, "projections": projections,
            "direct_vs_staged_event_checks": composed,
            "minimal_odd_Pi_repair": repairs,
            "scope": "Exact labelled three-mark carrier; orientation-cover transport only. No quantum amplitudes or physical gauge field inferred."}
    Path(__file__).with_name("results.json").write_text(json.dumps(data, indent=2) + "\n")
    print("MINIMAL REPAIR", json.dumps(repairs), flush=True)
    print("COMPOSITION", composed, flush=True)
    print("ALL PRIMARY CHECKS PASSED", flush=True)


if __name__ == "__main__":
    main()
