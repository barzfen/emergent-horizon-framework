#!/usr/bin/env python3
"""Exact F_2 transport audit. Standard graph gauge theory; no novelty claim.

Run from any directory: python3 /path/to/probe.py
Writes results.json beside this file. Uses only the Python standard library.
The exhaustive graph census includes all connected labelled simple graphs on
1--5 vertices. Named controls also include two distinct parallel events.
"""

import hashlib
import itertools
import json
from collections import Counter
from pathlib import Path


def connected(n, edges):
    seen = {0}
    while True:
        more = {v for u, v in edges if u in seen}
        more |= {u for u, v in edges if v in seen}
        if more <= seen:
            return len(seen) == n
        seen |= more


def cut_mask(edges, vertex_mask):
    """Changing a vertex's bit labels toggles every incident link bit."""
    out = 0
    for i, (u, v) in enumerate(edges):
        out |= (((vertex_mask >> u) ^ (vertex_mask >> v)) & 1) << i
    return out


def gauge_fixed(n, edges, assignment):
    """Independent spanning-tree method; set each discovered tree edge to 0."""
    labels = {0: 0}
    tree_edges = []
    while len(labels) < n:
        for i, (u, v) in enumerate(edges):
            if (u in labels) != (v in labels):
                if u not in labels:
                    u, v = v, u
                labels[v] = labels[u] ^ ((assignment >> i) & 1)
                tree_edges.append(i)
                break
        else:
            raise AssertionError("Disconnected input")
    gauge = sum(labels[v] << v for v in range(n))
    fixed = assignment ^ cut_mask(edges, gauge)
    assert all(((fixed >> i) & 1) == 0 for i in tree_edges)
    return fixed


def global_sections(n, edges, assignment):
    return sum(
        cut_mask(edges, labels) == assignment for labels in range(1 << n)
    )


def audit_graph(n, edges, detailed=False):
    assert connected(n, edges)
    m = len(edges)
    beta = m - n + 1
    # Fix the root frame to remove the redundant simultaneous global flip.
    cuts = {cut_mask(edges, g << 1) for g in range(1 << (n - 1))}
    assert len(cuts) == 1 << (n - 1)
    classes = Counter()
    fixed_to_class = {}
    class_to_fixed = {}
    for assignment in range(1 << m):
        # Brute-force orbit representative, independent of the tree method.
        representative = min(assignment ^ cut for cut in cuts)
        fixed = gauge_fixed(n, edges, assignment)
        classes[representative] += 1
        assert fixed_to_class.setdefault(fixed, representative) == representative
        assert class_to_fixed.setdefault(representative, fixed) == fixed
    assert len(classes) == 1 << beta
    assert set(classes.values()) == {1 << (n - 1)}
    out = {
        "vertices": n,
        "edges": m,
        "independent_cycles": beta,
        "assignments": 1 << m,
        "gauge_classes": len(classes),
        "orbit_size": 1 << (n - 1),
    }
    if detailed:
        out["edge_list"] = [list(e) for e in edges]
        out["representatives"] = [
            {"mask": a, "global_sections": global_sections(n, edges, a)}
            for a in sorted(classes)
        ]
    return out


def main():
    census = []
    totals = Counter()
    failures = []
    for n in range(1, 6):
        possible = list(itertools.combinations(range(n), 2))
        row = Counter(vertices=n)
        for mask in range(1 << len(possible)):
            edges = [e for i, e in enumerate(possible) if (mask >> i) & 1]
            if not connected(n, edges):
                continue
            record = audit_graph(n, edges)
            row["connected_graphs"] += 1
            row["assignments"] += record["assignments"]
            row["gauge_classes"] += record["gauge_classes"]
        census.append(dict(row))
        for key in ("connected_graphs", "assignments", "gauge_classes"):
            totals[key] += row[key]

    examples = {
        "path_3": (3, [(0, 1), (1, 2)]),
        "triangle": (3, [(0, 1), (1, 2), (0, 2)]),
        "square": (4, [(0, 1), (1, 2), (2, 3), (0, 3)]),
        "triangle_plus_leaf": (4, [(0, 1), (1, 2), (0, 2), (2, 3)]),
        "square_plus_diagonal": (4, [(0, 1), (1, 2), (2, 3), (0, 3), (0, 2)]),
        "complete_4": (4, list(itertools.combinations(range(4), 2))),
        "parallel_events": (2, [(0, 1), (0, 1)]),
    }
    named = {name: audit_graph(n, es, True) for name, (n, es) in examples.items()}
    es = examples["triangle"][1]
    triangle = []
    for assignment in range(8):
        parity = assignment.bit_count() % 2
        sections = global_sections(3, es, assignment)
        assert sections == (2 if parity == 0 else 0)
        triangle.append({
            "edge_bits": [(assignment >> i) & 1 for i in range(3)],
            "cycle_holonomy": parity,
            "return_bit_from_zero": parity,
            "global_sections": sections,
        })

    # A graph alone has an identical observation for the two triangle sectors.
    # With fair priors the best graph-only guess has accuracy 1/2; a full
    # round-trip parity readout separates the two sectors exactly.
    result = {
        "experiment": "EHF comparison-transport 01",
        "date_brisbane": "2026-12-15",
        "status": "Exact finite audit and elementary proof; standard mathematics",
        "source_sha256": hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),
        "model": {
            "group": "F_2 additive (two-state preserve/flip bijections)",
            "base": "Fixed connected labelled graph; each event edge distinct",
            "reverse": "Inverse transport, equal to forward transport in F_2",
            "gauge": "Independent relabeling at vertices; no external frames",
            "faces": "None imposed; filling faces adds independent constraints",
            "predicted_classes": "2 ** (edges - vertices + 1)",
        },
        "census": census,
        "totals": dict(totals),
        "named_examples": named,
        "triangle_all_assignments": triangle,
        "observer_control": {
            "equal_prior_sector_identification_from_graph": "1/2",
            "equal_prior_sector_identification_from_round_trip": "1",
            "prior_is_supplied": True,
        },
        "assertion_failures": failures,
        "limitations": [
            "Transport group and maps are supplied, not derived from admissibility.",
            "No stochastic law, physical clock, metric, energy, or quantum state is derived.",
            "No theorem about shtukas or absolute shtukas is claimed.",
            "Tree triviality holds up to vertex frames in this specified reversible model.",
            "Nonzero holonomy forbids a parallel global bit section, not the transport system itself.",
        ],
    }
    target = Path(__file__).with_name("results.json")
    target.write_text(json.dumps(result, indent=2) + "\n")
    print(json.dumps({"totals": dict(totals), "census": census,
                      "triangle": named["triangle"], "output": str(target)}, indent=2))


if __name__ == "__main__":
    main()
