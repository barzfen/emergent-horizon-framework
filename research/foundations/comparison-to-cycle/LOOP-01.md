# LOOP-01 — Can comparisons check one another?

14 December 2026 · [Studies and research sequence](README.md) · [Verifier](check_loop_comparisons.py)

**Result.** In the binary model below, a comparison can be made on a single edge. The other reports can independently predict that comparison exactly when the edge lies on a cycle. A loop elsewhere in the graph cannot help a bridge.

## Start with a missing report

Suppose A and B report “same” and B and C report “different”. We can infer that A and C differ, even on a path. If A and C also report “same”, the three reports contradict one another. We can detect the conflict without knowing any site's value. Each of the three reports could be the faulty one. Detection alone does not locate the error.

Attach D to C by a single edge. Even after checking the triangle, there is no way to check C–D using the other reports. Conversely, a square without diagonals can check all four edges. A triangle is the smallest example in a simple graph, but it has no privileged status in this test.

## Assumptions and test

Treat the allowed comparisons as given, following the [foundations map](../CONNECTIONS-01.md). Use a finite simple undirected graph, one static bit per site, no known site values, and one binary report per edge. Zero means same and one means different. A set of reports is consistent if some assignment satisfies every equation

$$y_{uv}=x_u \\oplus x_v.$$

Hold out one edge and assume the remaining reports are consistent. Ask whether **all** assignments fitting them predict the same missing bit. This test mentions neither paths nor cycles. It is one candidate meaning of independent verification. EHF has yet to establish which comparisons should be admissible.

## Proof for all sizes

If the endpoints remain connected, XOR the reports along any remaining path between them. Each interior bit occurs twice and cancels, leaving the required bit. If they disconnect, flip every bit in one endpoint's component. All retained reports stay fixed and the missing bit changes. Thus the held-out bit is unique exactly when deleting the edge leaves its endpoints connected, equivalently when it belongs to a cycle.

For $n$ sites, $m$ edges and $c$ components, choose a spanning forest. Assign one root bit per component and propagate along its tree. Every forest report is freely specifiable. Each of the $m-n+c$ remaining edges gives one independent check because it is the only extra edge in its fundamental cycle. Exactly $2^{n-c}$ of $2^m$ report strings are consistent. This is the binary form of [Harary's balance theorem, as presented by Zaslavsky](https://people.math.binghamton.edu/zaslav/Tpapers/consistent-v-s.slides.20100728.pdf#page=3). The counts imply probabilities only after specifying a sampling law.

## Finite cross-check

Run `python3 research/foundations/comparison-to-cycle/check_loop_comparisons.py` from the repository root. The standard-library script enumerates all labelled simple graphs, including disconnected cases. It compares direct enumeration of site assignments with cycle checks on every report string. It also deletes each report in turn and checks whether distinct feasible strings collapse to the same observation.

| Sites | Graphs | Forests | Consistent strings | All strings |
| ---: | ---: | ---: | ---: | ---: |
| 1 | 1 | 1 | 1 | 1 |
| 2 | 2 | 2 | 3 | 3 |
| 3 | 8 | 7 | 23 | 27 |
| 4 | 64 | 38 | 393 | 729 |
| 5 | 1,024 | 291 | 13,729 | 59,049 |

## What changes for EHF?

A tree can already produce a [single successor cycle through swaps](README.md#can-a-comparison-network-generate-a-single-cycle) while providing zero independent binary checks. Two triangles sharing just one vertex let every edge be checked, yet no Hamiltonian cycle can visit both lobes without revisiting the shared vertex. These properties can come apart.

The proof relies on reversible binary relations and independent component flips. Fix both endpoints of a path externally and even a tree can contradict the anchors. A new edge between disconnected components adds a relation but no check. An edge inside a component adds a check but may create a conflict. Nothing here forces growth to choose either action.

**Next, LOOP-02.** Replace the binary reports with strict order and with non-invertible constraints. Look first for a tree whose individually possible reports cannot coexist. Use the same hidden-assignment test and distinguish inability to fit the data from unique prediction of a missing report.

*AI-assisted formulation, proof and exhaustive checks. This is a baseline for EHF, with no claim of novelty or physical interpretation.*
