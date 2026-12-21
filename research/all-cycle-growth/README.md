# ACG-01: Can all-cycle growth preserve a spanning cycle?

**Status:** Exact graph-theoretic obstruction with a finite reconstruction and a matched control. Classical toy model only.

**Follow-up:** [ACG-02](ACG-02.md) keeps each cycle in a separate copy and shows that the 288 two-round labelled histories still produce one unlabelled graph at size 24.

**All-size result:** [ACG-03](ACG-03.md) proves that all spanning-cycle choices on the triangle lineage yield the same enlarged graph, fixing old vertices, and verifies all 3,072 choices at 24 vertices.

## Source and reconstruction

This EHF side probe audits Path A in the Google AI-assisted draft *Combinatorial Genesis: A Deterministic Pre-Spacetime Graph System*, supplied by Barz. No original simulator was supplied; the verifier reconstructs the following explicit reading of the draft from the three-node seed. It does not assume a simple-graph loop of length one or two.

For each selected old edge, create one new vertex and join it to both endpoints and every common neighbour of its endpoints in the **pre-update** graph. Keep every old edge. All additions are synchronous; no two new vertices are joined. In Path A select the union of the edges of all undirected Hamiltonian cycles. The comparison selects the edges of one displayed cycle of the same input graph. IDs are bookkeeping only. The common-neighbour convention makes the prose explicit and reproduces both Step 2 degree distributions exactly; it is not a claim to have recovered unpublished code.

## Results

| State | Vertices | Edges | Undirected Hamiltonian cycles, ignoring rotation and reversal |
| --- | ---: | ---: | ---: |
| Triangle seed | 3 | 3 | 1 |
| First update | 6 | 12 | 6 |
| Second update, all eligible edges | 15 | 48 | **0** |
| Second update, single-cycle control | 12 | 36 | **48** |

At the first update each new vertex connects to all three original vertices. Those nine edges form a nonplanar K(3,3) subgraph; the three original edges are also retained. The degrees are (5,5,5,3,3,3), not those of an octahedron. Each of the six spanning cycles must alternate between the two groups, so their union is exactly the nine cross edges. Step 2 Path A reproduces the proposed degrees (nine 4s, three 6s, three 14s), but its nine newborns have only six older vertices available to separate them on a loop. The single-cycle control reproduces the stated degree tiers and preserves a cycle by inserting one new vertex into each edge of the chosen route.

## General obstruction

For a simple Hamiltonian input graph on n vertices, let m be the number of old edges in the union of all spanning cycles. Under the one-new-vertex-per-selected-edge rule without newborn-to-newborn edges, the m newborns form an independent set. A spanning cycle would require m <= n: no two newborns can be consecutive. But the union includes all n edges of at least one Hamiltonian cycle. If there is **more than one distinct undirected Hamiltonian cycle**, a different cycle contributes at least one additional edge and m > n. The first such branching therefore makes the next graph non-Hamiltonian under this update, regardless of what other old-to-new attachments are added. If there is exactly one cycle, replacing each of its edges in the traversal by the corresponding two-edge path supplies a new spanning cycle. These are statements about one update, not a claim that the unique-cycle case remains unique later.

At the six-node seed state the nine eligible edges are one symmetry class: arbitrary permutations of originals and of newborns preserve adjacency. A deterministic update depending only on the current unlabelled graph cannot select a proper nonempty subset of those edges as a single batch. This rules out a subset-only fix at this state; adding newborn-to-newborn links, changing the update unit, keeping a family of successor graphs, or supplying extra state would change the model.

## Scope

The nonplanarity starts at Step 1, not after cycle switching. Nonplanarity is not physical dimension, and degree tiers are not evidence for particles. Do not extrapolate this Path A past Step 2 as a Hamiltonian growth law. If the source simulator makes different adjacencies, compare its edge lists before interpreting later results. The comparison with EHF is between symmetric growth over all eligible cycles and growth conditional on a specified active ring or event, not a replacement of EHF.

## Reproduce

`node research/all-cycle-growth/verify-acg-01.cjs` prints the three edge lists, six first-update cycles, and the single-cycle control witness. It checks the nonplanar subgraph, vertex/edge counts, both degree distributions and the failed invariant.
