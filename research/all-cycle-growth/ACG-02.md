# ACG-02: Separate-cycle growth and unlabelled child graphs

**Status:** Exact finite enumeration and explicit adjacency-preserving certificates. This tests a successor-family variant, not the in-place union update rejected in ACG-01.

Start with the six-vertex graph from [ACG-01](README.md). Recompute all undirected Hamiltonian cycles at each step (rotations and reversal count once). For each candidate cycle, independently copy the parent and apply the same synchronous retained-edge growth, selecting only that cycle's edges. Compare full child graphs without node IDs, not merely their degree lists. Children do not retain a distinguished cycle as extra state; each displayed expanded cycle is a witness and the next round can choose any available cycle.

| Parent | Choices per parent | Child | Distinct unlabelled children |
| --- | ---: | --- | ---: |
| 6 vertices, 12 edges | 6 | 12 vertices, 36 edges | 1 |
| 12 vertices, 36 edges | 48 | 24 vertices, 96 edges | 1 |

The verifier checks all 288 labelled two-choice histories, as well as explicit Hamiltonian witnesses for every child. The six and forty-eight are counts of possible cycles, not probabilities or extra physical states.

## Why all choices agree in these two rounds

At size six the three original vertices form a triangle and connect to all three first-generation vertices, which are mutually nonadjacent. A Hamiltonian cycle must alternate between the two triples. Permuting originals and first-generation vertices preserves all adjacencies and maps any of the six cycles to any other.

At size twelve the original three vertices are universal. Removing them leaves three disjoint three-vertex paths: each intermediate vertex is the centre of a path with two newest leaves. The six leaves form an independent set, so a spanning cycle must alternate between leaves and the other six vertices. Each intermediate centre must sit between its own two leaves. Thus a tour joins three interchangeable paths in the gaps between the three original vertices. With the undirected cyclic order of those original vertices fixed, the three paths can be assigned in 3! ways and independently oriented in 2³ ways, giving 48 choices. Permuting the paths, reversing their ends and permuting the universal vertices preserve adjacency.

The growth rule commutes with each such symmetry: a selected edge and its common neighbours map to the selected edge and common neighbours in the other cycle, and the newborn on the first edge maps to the newborn on its image. The verifier finds parent permutations by aligning the two traversal orders, lifts them to the children, and compares every unordered pair for exact adjacency agreement, including non-edges.

## Limit and next question

There is no branching of the **unlabelled graph outcome** in these two rounds. This does not select a particular history or an internally observable active cycle; it does not prove uniqueness at every size, physical space or particle-like dynamics. Next, examine the 24-vertex graph for a structural invariant of the three modules or the first inequivalent cycle orbit before scaling a brute-force search.

Run `node research/all-cycle-growth/verify-acg-02.cjs` to print the counts, permutation certificates and a spanning cycle at size 24.
