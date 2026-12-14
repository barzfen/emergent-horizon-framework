# Comparison permissions and transport: a bounded EHF audit

**Date:** 15 December 2026, Australia/Brisbane.  
**Status:** elementary proof plus exact exhaustive finite reproduction of standard graph gauge theory. No literature novelty, shtuka theorem, or physical derivation claimed.  
**Question:** What must an admissible comparison carry, beyond permission, for the structure we want to reconstruct?

## Outcome

The answer depends on the requested observable. The bare graph determines reachability, but does not generally determine a round-trip transport response. In the specified two-state reversible model, the missing data up to independent local relabeling are exactly one binary holonomy per independent graph cycle. This is standard discrete gauge/graph-covering mathematics, reproduced here as an EHF assumption audit.

The useful EHF distinction is between the permission relation, comparison maps, relations between their compositions, and the observer. None should be silently inferred from another.

## Why shtukas prompted the question

In Peter Scholze's *p-adic Geometry* (ICM 2018 survey), Definition 7.1 supplies a vector bundle E on a curve-family product and a chosen isomorphism from its Frobenius pullback to E away from the legs. Thus there is both a specified locus on which comparison must work and a particular structured map carrying that comparison. The curve, arithmetic and bundle structure are supplied.

Primary source: https://www.math.uni-bonn.de/people/scholze/Rio.pdf, Definition 7.1, PDF page 15. We inspected that definition and the nearby p-adic discussion, not the paper's proofs in full.

An elementary illustration in that definition is the trivial line bundle on the projective line over F_5, with parameter base Spec(F_5) and legs 0 and infinity. Frobenius on the parameter base is the identity. Multiplication by t and by t^2 are both invertible away from those legs, but their zero/pole orders differ. This uses the unbounded definition; fixing a particular modification bound would be an additional restriction. This example is a direct calculation, not a new shtuka result.

The following experiment is only a graph-transport analogue. It does not model Frobenius, arithmetic geometry or the proposed absolute-shtuka construction.

## Declared model

- G is a fixed connected labelled undirected graph with n vertices and m edges. Parallel edges, when used, are distinct comparison events.
- At every vertex there is a two-state fibre, labelled 0 and 1 in a chosen local frame.
- Each edge e has a supplied bit a_e in F_2: preserve the bit if 0, flip it if 1.
- Reverse transport is the inverse. In F_2 it equals forward transport.
- Independent frame changes g_v at the vertices are allowed, with no external reference fixing those frames. The transformed edge bit is a'_uv = a_uv + g_u + g_v modulo 2.
- Path transport is composition, hence addition of its edge bits. A closed path's sum is its holonomy.
- No faces or path-identification relations are supplied. In particular a triangle is a graph loop, not automatically the filled boundary of a disk.
- No physical geometry, clock, energy, probability or quantum state is derived.

These assumptions are essential. A graph with measured edge costs, noninvertible maps, fixed external frames, or specified face relations is a different model.

## Exact proposition and proof

**Proposition.** On a fixed connected graph, the above transport assignments modulo vertex frame changes have exactly

    2^(m - n + 1)

classes, distinguished by the holonomies of a fundamental cycle basis.

Choose a root and a spanning tree. Fix the root frame. Recursively choose each child's frame so that its tree-edge transport becomes 0. This uniquely removes all n-1 tree-edge bits. Each remaining edge closes one fundamental cycle, and its transformed bit is exactly that cycle's holonomy.

Conversely, once tree transports are zero, two assignments with the same remaining bits agree. A frame change preserving all zero tree edges is constant on the connected tree and acts trivially on all edge bits. Thus the m-n+1 residual bits classify the frame-equivalence classes.

This proof holds for arbitrary finite connected graphs in the declared model, including distinct parallel events. The finite census below is a reproduction check, not the justification for generalizing beyond five vertices.

A tree therefore has a single class in this model. An open path's preserve/flip description can change with the endpoint frames. Closed-path holonomy survives that ambiguity.

## Smallest simple-graph witness

Use the triangle A--B--C--A.

| Assignment class | Round trip from bit 0 | Global parallel bit assignments |
| --- | --- | ---: |
| Even total number of flips | Returns 0 | 2 |
| Odd total number of flips | Returns 1 | 0 |

Both classes have the same graph, adjacency, shortest-path distances and permitted comparisons. They differ in a frame-invariant round-trip observation.

A global parallel bit assignment means x_v = x_u + a_uv on every edge. Summing around a loop proves the obstruction when a loop sum is 1. When all loop sums vanish, choose the root's bit freely and propagate it; the two choices give exactly two assignments.

Zero parallel sections do **not** make the transport system inconsistent. They mean there is no single static bit assignment obeying every edge map simultaneously. Nontrivial holonomy remains a valid transport system.

With a supplied fair prior over the two triangle classes, a graph-only observer has optimal identification accuracy 1/2; an observer who can prepare a bit, carry it around the loop and compare it on return has accuracy 1. The prior and measurement capability are inputs. This is an elementary classical observer control, not quantum advantage.

## Exact finite audit

The standard-library verifier enumerates every connected labelled simple graph on 1 through 5 vertices and every edge-bit assignment. It compares brute-force frame orbits against an independently implemented spanning-tree normalization and the proved count.

| Vertices | Connected graphs | Edge assignments checked | Frame-equivalence classes |
| --- | ---: | ---: | ---: |
| 1 | 1 | 1 | 1 |
| 2 | 1 | 2 | 1 |
| 3 | 4 | 20 | 5 |
| 4 | 38 | 624 | 78 |
| 5 | 728 | 55,248 | 3,453 |
| **Total** | **772** | **55,895** | **3,538** |

All assertions passed. Named controls additionally cover a path, triangle, square, triangle with an added leaf, square with a diagonal, K4, and two distinct parallel events. Adding a leaf leaves the number of classes unchanged; adding one edge without a new vertex doubles it in this unconstrained F_2 model.

The parallel-event control matters: merging different events into one bare edge can discard which comparison map acted, even when the endpoints agree.

Reproduce from the repository root:

    python3 research/foundations/comparison-transport-01/probe.py

[Code](probe.py) writes [results.json](results.json), including the full eight-assignment triangle table, named controls and a SHA-256 digest of the executed source. No external packages or random sampling are used.

## Reconstruction criterion

Let P forget the transport data and retain only the permission graph. An observable O can be recovered from that graph alone exactly when O has the same value for every allowed transport system with the same P-image.

Necessity: a graph-only reconstruction must give the same output on identical graph inputs. Sufficiency: if O is constant on each fibre, define its graph value using any representative. This criterion is independent of the chosen two-state example.

In this experiment, reachability passes and loop parity fails. The lesson is not that every EHF comparison must carry a bit or a group. It is that the proposed observables determine which extra data must be retained or derived.

## Relationship to existing EHF work

The [comparison-to-cycle study](../comparison-to-cycle/README.md) already separates the bare permission tree from the supplied swap law and event order. Its ability to produce a derived successor cycle is a different construction: a tree in that experiment can produce a cycle in a derived permutation. The tree statement here concerns gauge-equivalence of reversible fibre transport on the original graph. These are not contradictory claims.

The [orientation-holonomy audit](../../../probes/reversals/orientation-holonomy-13/README.md) goes beyond this toy example: it constructs natural orientation voltages from actual allowed reversal events at n=7 and n=9. Its OPW23 nontrivial classes disappear on the tested growth-projectable subgraph. It also records an n=5 event-merging ambiguity. Those results are more directly relevant to EHF than arbitrarily supplying the edge bits used here.

Our foundations already distinguish admissibility, transport/gluing and observation. This side quest supports that separation. It does not add a new foundational primitive or establish that the transport is canonically forced.

## Attribution and stopping decision

Graph connections as edge-group assignments modulo vertex gauge transformations are standard. See Laurent Freidel, Etera R. Livine and Carlo Rovelli, *Spectra of Length and Area in (2+1) Lorentzian Loop Quantum Gravity*, arXiv:gr-qc/0212077v2 (2003), section II around the graph-connection quotient:
https://arxiv.org/abs/gr-qc/0212077

We inspected the relevant graph-connection and gauge-quotient passage (PDF page 4), not the paper's physical claims or proofs in full. The binary proof and enumeration above are our elementary reproduction/adaptation of that established framework; no code was copied.

**Decision:** close this bounded side quest after recording the result. Retain its reconstruction criterion as a check in the existing EHF loop/observer programme. A further experiment is justified only if actual EHF events produce transport whose observable content survives the specified growth and observation maps. No shtuka research branch or outreach is warranted by this calculation.

Research question supplied by Barry Fensom. ChatGPT assisted with the model specification, proof, standard-library implementation, source checks and write-up. Independent external review remains outstanding.
