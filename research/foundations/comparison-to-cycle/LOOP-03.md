# LOOP-03 — Which loops survive growth?

14 December 2026 · [Study guide](README.md) · [Verifier](check_loop_growth.py)

**Result.** Copying neighbours of degree below three produces a triangle at three sites and a complete graph at four. At five sites a permanent bottleneck appears. Every edge can become independently checkable again, yet a single tour visiting every site exactly once can never return. The proof covers all attachment schedules.

## What the rule assumes

Start with one site. Keep all existing edges. Choose an old site as anchor, join the new site to it and copy every neighbour of the anchor whose degree **before** insertion is below a fixed integer $d$. Copy means joining the newcomer to that neighbour. Only copied neighbours face the cutoff. The anchor can have any degree.

Measure whether removing an edge leaves another route between its endpoints, the [binary check from LOOP-01](LOOP-01.md). Separately test for a Hamiltonian cycle on actual edges, with at least three sites. No successor permutation, reversal or cycle search influences growth.

| Rule | First checkable edge | Hamiltonian sizes |
| --- | --- | --- |
| Anchor alone | Never | None |
| Copy every neighbour | 3 sites | All sizes from 3 |
| Copy neighbours of degree below 3 | 3 sites | 3 and 4 only |
| Join the two latest sites (history control) | 3 sites | All sizes from 3 |

The first rule grows a tree. The second keeps a clique by induction. In the third rule, copying even one neighbour closes a triangle by construction. Growth alone does not require that choice.

## Why the spanning cycle cannot return

For any fixed integer $d\ge 1$, the graph is complete up to $d+1$ sites. Before each of those insertions every old degree is below $d$. Once the clique reaches $d+1$, every core site has degree at least $d$ forever. No future insertion can copy one.

Give each core site its own group and put later sites in their anchor's group. By induction, the only edges between groups are the original clique edges. In fact, any neighbour outside the anchor's group must be in the original clique, so the cutoff excludes it. The first group to grow beyond one site therefore connects to the rest exclusively through its original core site. Removing that site disconnects the graph. Removing one vertex from a spanning cycle would leave a connected path. Thus a spanning cycle exists **exactly for** $3\le n\le d+1$.

At $d=3$, attach site 5 to site 1, then attach site 6 to site 1 as well. Site 6 also joins site 5. A triangle now shares just site 1 with the four-site clique. All nine edges pass the binary check, yet a tour through both pieces would have to visit site 1 twice.

## What determinism costs

The copying rule respects relabelling when the anchor moves with the graph. Choosing an anchor is a separate operation. Exhausting all choices avoids using numerical labels as tie breakers. To compare two deterministic histories, retain the first site or the latest site as a marker.

- **Always first.** After the initial clique, each three births create another four-site clique sharing the first site. Within each group of three the new edges number 1, 2, 3. All edges are checkable again after the second birth.
- **Always latest.** The first four births after the clique add 1, 1, 2, 2 edges. The three edges of the first new triangle are checkable at size 7. At size 8 the four newcomers form two triangles sharing an edge, joined to the old graph by one bridge. The latest site now has two neighbours of degree three, so the next birth again adds just one edge. The pattern repeats. Each completed block adds five checkable edges and one bridge.
- **Remember the latest two.** Join the newcomer to both, or to the sole existing site at the first step. This gives edges exactly between birth positions one or two apart. Visit odd positions in increasing order, then even positions in decreasing order and return to 1. Every step has length one or two, proving a spanning cycle at every size from three with only $2n-3$ edges. This changes both the memory and the attachment rule. It does not prove that two markers are necessary.

There is a stronger symmetry constraint. Suppose the only input is the current graph, one distinguished newcomer arrives per step, old edges stay fixed, connectedness is required and the actual attachment set must respect every relabelling. On a clique all old vertices are interchangeable. The only invariant nonempty attachment set is the entire clique. Starting at one site therefore forces complete graphs forever. Choosing an output only up to isomorphism is weaker. At two sites either one-end attachment yields the same unlabelled path, although neither chosen endpoint is invariant under exchange.

## Finite cross-check

Run `python3 research/foundations/comparison-to-cycle/check_loop_growth.py` from the repository root with standard Python 3. The script merges identical birth-labelled graphs and carries forward their schedule counts. Edge deletion and path search test the two properties independently. It checks integer cutoffs 0–9 through nine sites, all permutations of reachable inputs through six sites for cutoff three with the anchor carried along, and the three marked histories through 16 sites.

| Sites | Anchor histories at cutoff 3 | Every edge checkable | Spanning cycle |
| ---: | ---: | ---: | ---: |
| 2 | 1 | 0 | 0 |
| 3 | 2 | 2 | 2 |
| 4 | 6 | 6 | 6 |
| 5 | 24 | 0 | 0 |
| 6 | 120 | 24 | 0 |
| 7 | 720 | 72 | 0 |
| 8 | 5,040 | 336 | 0 |
| 9 | 40,320 | 2,616 | 0 |

Counts distinguish choices of anchor, even when outcomes coincide. This is a deterministic obstruction, with no probability threshold or physical interpretation established.

## Next test

Keep the latest site as the only marker. On a clique its neighbours are interchangeable, so copying all minimum-degree ties would keep the clique forever. Instead copy a unique minimum-degree neighbour and skip copying on ties. Test loss and recovery of spanning cycles against the latest-two control, then perturb one attachment.

*AI-assisted derivation and finite checks. No claim of priority.*
