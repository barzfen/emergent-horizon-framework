# ACG-03: The triangle lineage has one outcome at every size

**Status:** Exact induction for this separate-cycle rule, with a finite computational check at 24 to 48 vertices. This does not repair the in-place all-cycle union update of ACG-01.

The update retains every edge, selects a single Hamiltonian cycle, and for each selected edge adds one vertex adjacent to both old endpoints and all their common neighbours in the pre-update graph. Newborns are never joined to each other. The choice is recomputed at the next step. As before, the model starts at a triangle, not at sizes one or two.

## All-size mechanism

After the triangle's first update, the three newest vertices are independent, make up half the graph, and each has the same three originals as neighbours. Those originals form a clique (all pairs are joined).

Suppose that at some later round each of the newest half again has a clique for its neighbourhood. Any Hamiltonian cycle must alternate the two halves: no two newest vertices touch, and the two halves have equal size. Every selected edge therefore contains exactly one newest vertex v, and precisely two selected edges meet each such v. For any neighbour u of v, the endpoints and their common neighbours form exactly the closed neighbourhood of v (v itself and its neighbours): every other neighbour of v is adjacent to u because that neighbourhood is a clique, and no other vertex can be a common neighbour. Thus the two births associated with v have **identical neighbours, independent of which two edges of the tour met at v**.

This describes the entire next graph using only the prior graph and its newest half. Any two outcomes are isomorphic by swapping/matching newborns in their pairs while fixing **every existing vertex**, not just after a general relabelling. The new vertices are independent, are half of the enlarged graph, and each has a clique as its neighbourhood (the closed neighbourhood of v is a clique). Replacing each edge of the selected traversal by its two-edge route through the corresponding newborn gives an explicit spanning cycle of the child. All the hypotheses thus repeat. This proves one unlabelled graph at each size in the triangle lineage. It does not assert uniqueness from other seeds or under different attachment rules.

## Route counts and computational check

Every child tour again alternates newest and older vertices. The old v from the immediately previous generation has exactly two neighbours in the newest half, its own pair, so both must flank it in any child tour. Collapsing each three-vertex block back to v yields a parent tour. Conversely each parent tour lifts, with two independent assignments of twins to its two incidence slots per v. With rotation and reversal already identified, the cycle count multiplies by 2^(n/2) on an update from n vertices (n >= 6).

| Vertices | Edges | Undirected spanning cycles |
| --- | ---: | ---: |
| 6 | 12 | 6 |
| 12 | 36 | 48 |
| 24 | 96 | 3,072 |
| 48 | 240 | 12,582,912 |

The verifier cross-checks the lift against direct enumeration at 12, constructs 3,072 different tours at 24, then builds the child for each and checks explicit newborn-only isomorphisms on every unordered pair. The 48-vertex count uses the exact recurrence, not a direct search.

The distinction is now sharp: route histories proliferate, but this graph update erases their differences in the next graph. Graph equivalence here is not a claim about any separately retained traversal or physically observable histories. The next meaningful question would be what minimal rule change makes route choice leave a structural record while preserving a spanning loop.

Run `node research/all-cycle-growth/verify-acg-03.cjs` to reproduce the finite audit.
