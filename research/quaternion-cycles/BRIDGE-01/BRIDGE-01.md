# BRIDGE-01 — Johnson geometry, preserve rules and the carried biquaternion algebra

**Date:** 26 December 2026 (Brisbane). Reconciliation of EHF HC-RAW, OPW3, OPW–AMP XBR and QCYC/BIQ. Finite exact combinatorics under specified rules; no claim of physical particle motion, gauge field, spacetime, or quantum holonomy.

## 1. Why revisit the old work?

Read the archived [HC-RAW cumulative working document](https://github.com/barzfen/emergent-horizon-framework/blob/main/research/hc-raw/sources/ehf_hc_raw_working_document_v0_20.md), especially RAW-08B (§159), RAW-09A (§168), RAW-10A (§§180,183,198–199); [OPW3 v1.6](https://github.com/barzfen/emergent-horizon-framework/blob/main/research/opw/sources/ehf_opw3_rebuild_working_document_v1_6.md); [XBR-04F8B](https://github.com/barzfen/emergent-horizon-framework/blob/main/research/opw-amp-bridge/sources/ehf_xbr_04f_to_04f8b_result_note.md); and [XBR-05A–05C](https://github.com/barzfen/emergent-horizon-framework/blob/main/research/opw-amp-bridge/sources/ehf_xbr_05a_05c_null_channel_holonomy_classification_result.md). The earlier repository preserves historical results, not universal rerun certification. This probe does its own finite tests.

RAW derived intrinsic even Hamiltonian-cycle sectors as unordered equal bipartitions. A chosen anchor gives a Johnson subset chart. Raw LR2 projects to two complementary Johnson shells; an incoming-growth/newest-site comparison selected horizontal LR2 and isolated A1. Uniform single-swap probabilities and ordered birth-rank coordinates were additional choices, not consequences of that graph alone. OPW3 uses literal cyclic LR3 reversals preserving its declared canonical parity partition in odd-size complete hosts; OPW23 adds LR2, with unchanged tested chambers but different internal dynamics. Do not identify this odd-size preserve model with our even-patch turn experiment or silently transfer its move conventions.

BIQ-01 found an eight-real-dimensional operator algebra acting on a real four-dimensional signed-difference space of an eight-member patch. The two degree-changing turns A,B generate Q8. The uniquely graph-available inverse pair of complementary turns J,J⁻¹ commute with that group but are rejected by the old degree rule. The question is whether earlier transport/reversal structures and the new algebra can be related without confusing their distinct state spaces.

## 2. Exact bridge I: three Johnson sectors of the four opposite pairs

Fix a QCYC patch and its central involution Z. For every Hamiltonian tour h with h⁴=Z, split the eight positions into even and odd positions. Because Z advances four, each side consists of two whole opposite pairs. Collapse the four pairs to four quotient vertices. There are exactly three unordered equal bipartitions of these four vertices. Choose an anchor pair; record the two-pair subset on the opposite side. This is exactly the Johnson vertex set J(3,2), a triangle under one-pair swaps.

At the original eight-vertex resolution, with a vertex in that same anchor pair distinguished, each chart is a four-element subset of the remaining seven vertices. The three charts intersect pairwise in two vertices. Thus they connect in the **distance-two** shell A2 of J(7,4), not the raw A1 shell. Pair collapse is essential. The choice of anchor is a chart, not a derived preferred physical location.

The central turn T=h² exchanges the two pairs within each parity side; its quotient permutation is the matching represented by that bipartition. BIQ-01's three inverse classes therefore correspond exactly to the three sectors. The earlier degree rule selects two and rejects the third. This is a precise connection between the Johnson vertex geometry, an even analogue of parity preservation, and the new graph-defined imaginary operation.

### Can the Johnson edges actually lift to legal cycles?

A paired LR2 here means swapping adjacent tour positions i,i+1 and simultaneously i+4,i+5 (cyclic indices). It preserves the centre by construction. Require the resulting eight-cycle to be Hamiltonian in the **same fixed host**. This is a proposed paired edit, not the RAW horizontal selector or native odd OPW move.

Enumerate every undirected rooted Hamiltonian tour (orientation identifies inverse turns), then retain those with h⁴=Z. Enumerate all paired LR2 moves, literal single LR2, literal single LR3, and simultaneous paired LR3 as controls. Retain just legal cycles with the same centre. Compare actual projected sector-to-sector edges with the full Johnson triangle.

| Cohort | Same-centre tour count per case | Paired LR2 edges per case | Lifted Johnson edges |
|---|---:|---:|---:|
| Six of seven host classes | 3 | 2 | 2 |
| Class 6 | 5 | 4 | 2 |
| 288 fixed-centre atlas cases | 3 | 2 | 2 |
| 72 fixed-centre atlas cases | 5 | 4 | 2 |

In all seven actual host classes (hence all 902 fixed-C8 relabelled positives), and all 360 positive abstract atlas configurations, exactly two of the three Johnson edges are realized. The absent edge is always between the two degree-eligible quaternion turn sectors. The **degree-rejected J sector is the middle of the path**. No same-centre single LR2, single LR3 or paired LR3 edges were found in these cases. No actual three-cycle of paired LR2 exists; the quotient is a path, not a triangle.

### Actual class-1 witness

Use BIQ-01's original labelled 14-edge host and Z pairs P0=(0,4), P1=(1,5), P2=(2,6), P3=(3,7). Anchor P0:

| Turn sector | Tour | Opposite anchor subset (pair chart) | Original vertex chart |
|---|---|---|---|
| A, eligible | 0 1 2 3 4 5 6 7 | {P1,P3} | {1,3,5,7} |
| J, rejected | 0 2 1 3 4 6 5 7 | {P2,P3} | {2,3,6,7} |
| B, eligible | 0 2 3 1 4 6 7 5 | {P1,P2} | {1,2,5,6} |

A→J swaps positions 1,2 and 5,6. J→B swaps positions 2,3 and 6,7. Both endpoint tours have the same central involution. Direct A→B is not a legal single paired LR2. All three charts are adjacent in the abstract pair-level Johnson geometry; only A–J and J–B lift here.

**Control matters:** every one of the 16 host-class paired LR2 edge occurrences and 864 abstract atlas occurrences can be split into two ordinary LR2 reversals in either order, with each intermediate a legal host cycle, **but its half-turn is no longer Z**. In the entire unrestricted host-cycle graph, the selected-sector pairs admit four-single-LR2 paths avoiding the exact J tours; this is true for all ten pairs across the seven representatives and all 576 selected-tour pairs across the positive atlas. Allowing literal LR3 as well does not shorten these four-step paths. So J is compulsory only in the fixed-centre paired-LR2 path, not in every possible reversal history or the physical world. This is precisely the kind of distinction OPW made between state objects, preserve filters and dynamical access.

## 3. Exact bridge II: a different Johnson graph of defect supports

At fixed host size N, the patch membership S is an eight-subset of the host. A one-member handoff S→T with |S∩T|=7 therefore projects to a single-swap edge of J(N,8). A stationary wiring relaxation projects to the same subset, and a two-member handoff projects to the distance-two shell. This is a *different Johnson quotient* from the turn-sector chart in section 2 and the historical RAW newest-site bipartitions.

Projection forgets host wiring and the exact algebra on the support. QCYC-22 already demonstrated that two states with the same support can differ in available next handoff edges; its stationary wake can close return and open onward without changing support itself. A uniform Johnson walk therefore cannot be assumed. We need a base geometry plus the actual admissible lifts and their role maps.

Previous XBR-05A–C used an induced Johnson graph of eleven selected 3-subsets. It reported 29 edges and 24 triangles, but every edge joined kernels of unequal dimensions; all 48 exact primitive fixed-multiplicity support graphs were forests. No legitimate ordinary loop matrix could be formed. It did not compute a trivial holonomy. The BIQ space has constant real rank four and exact reversible role maps on certified transitions. It is a different candidate for a loop-transport problem, not a repair of the old OPW kernel spaces.

## 4. A short-loop obstruction, and a sharp abstract five-step example

For exact one-member handoff maps fixing each of the seven shared members, consider a closed support route whose composed map normalizes the original regular Q8 action. A closed k-handoff loop must eject an exterior member on its last step, so it moves at most k−1 of the original roles. If k≤4 it fixes at least five. A permutation normalizing a regular Q8 action and fixing a vertex is a group automorphism under the group identification based at that vertex. A nonidentity automorphism has a proper fixed subgroup, of order at most four. Thus any normalizer element fixing five or more vertices is the identity.

Consequently no cycle of at most four one-member handoffs can carry Q8 continuously back to the same labelled support/group with a nonidentity role map; stationary edits act as identity on roles. This is a theorem for those role maps, independent of transition probabilities. It does not exclude two-member substitutions or different maps. A triangle of supports with seven members always shared returns the moved role unchanged; the triangle of three different omissions in a nine-member set would exchange two old roles and cannot close with the original Q8 action.

Independent permutation census for BIQ-01 class 1: 192 permutations normalize the full Q8 action; 64 of those preserve the J inverse class. Every nonidentity normalizer element fixes at most four vertices.

For the nine-member support-only Johnson graph J(9,8), enumerate directed simple cycles rooted at the patch omitting vertex 8. The exact one-member role substitutions have no host-wiring restrictions in this control:

| Length | Rooted directed simple cycles | Normalize old Q8 | Preserve J inverse class |
|---:|---:|---:|---:|
| 3 | 56 | 0 | 0 |
| 4 | 336 | 0 | 0 |
| 5 | 1,680 | 48 | 16 |

All sixteen also commute with J itself. The five-handoff lower bound is algebraically sharp. Example: missing labels 8→0→1→4→5→8. The composed role map is (0 5 4 1), with other four roles fixed. It normalizes Q8 and fixes J by conjugation. This is a **support-only compatible sequence**; there is no certified legal host trajectory yet. It identifies an exact target without pretending that every Johnson edge can be lifted.

## 5. Do actual archived paths carry a nonidentity loop map?

Audit the previously verified QCYC-22 root→impulse→relax→onward edges (original/new-source cohorts), plus the archived selected QCYC-17 minimum paths and structural detours, QCYC-18 carried traces, QCYC-19 graph-gated traces. Require a fixed-size labelled host (not just isomorphism), exact active eight-member support, every proposed balanced edit legal (one/two removed and added edges, connected support ≤6 before and after, Hamiltonian host). Recompute full selected Q8, complementary J inverse pair, and exact map fixing all shared members. Count distinct edges including distinct maps. Deduplicate repeated occurrences; include reverse maps, not as extra independent undirected edges. These are correlated, already selected source paths, not a census of all possible moves.

All 5,221 archived edge occurrences (including repeated impulse edges) pass full continuity and preserve J. Deduplication yields:

| Archive | Actual distinct states | Undirected edges | Components | Cycle rank | Nonidentity fundamental return maps |
|---|---:|---:|---:|---:|---:|
| QCYC-22 | 2,446 | 2,457 | 22 | 33 | 0 |
| QCYC-17/18/19/22 combined | 3,123 | 3,170 | 19 | 66 | 0 |

The actual state graph is **not a forest**. The combined 66 fundamental loops comprise 31 all-stationary, 11 with two one-member handoffs, one with three, 19 with four, and four with five. Every composed role map is identity. A separately verified global role frame assignment satisfies every edge in every component, proving all concatenated closed paths in this saved graph have identity monodromy, not merely those particular basis cycles. This establishes a flat combinatorial connection on the selected archive. It says nothing about unenumerated states or a physical connection.

The projected Johnson one-swap graph is much more cyclic. Among the combined observed supports by host size, it has cycle ranks 27 (N=10), 95 (N=11), and 10 (N=12). The combined actual graph has 2,632 stationary edges, 537 one-member handoff edges and one two-member handoff edge. It has 111 distinct support fibers. Quotient paths cannot be automatically lifted even when every individual projected edge is represented somewhere.

An exact example of a closed host path with five membership changes and three stationary edges is saved in actual-five-handoff-witness.json. The composed map is the identity despite exceeding the algebraic five-swap lower bound. The witness is a real closed path of legal finite graph edits within this archive, not a spontaneous trajectory or nontrivial holonomy.

## 6. Interpretation and next experiments

We now have two exact but distinct Johnson projections. In the first, the rejected J turn supplies the middle of the centre-preserving reversal path between the two quaternion generators. In the second, the eight-member supports provide a Johnson transport geometry, with additional host-wiring state and a constant-rank role algebra carried along certified edges. Those are concrete structural links to the concerns in our previous RAW/OPW/XBR work. They are not an identification of all three constructions or a derivation of dynamics.

The next most valuable target is a nonidentity **actual** closed host-and-support route carrying the full Q8 and J actions, using only the ordinary specified graph moves. Use the five-swap support sequences as compatibility constraints for directed search, not a claim of observed natural motion, then compare unbiased controls. Alternatively use the OPW even-patch analogy to distinguish centre-preserving and centre-breaking comparisons with a graph-native readout.

The old XBR-04F8B commutants split as M₂(Q) on different multiplicity spaces; no quaternion division-algebra residue survived, and no exact intertwiner between them and BIQ-01's M₂(C) real operator algebra has been exhibited. Similar matrix forms are not equal physical or mathematical models. Continue to distinguish the state, filter, observer, probability law and operator representation.

## Reproduction

Python 3 standard library. The archive contains the previous positive atlas, seven classes, exact role-map traces and original witness inputs. Run in this directory:
- python quotient.py
- python intermediates.py
- python lifted.py
- python verify_bridge.py

quotient.py enumerates direct tours and legal reversal controls; intermediates.py independently checks the single-reversal bypass and centre loss; lifted.py constructs and checks the actual graph, role maps and spanning fundamental loops; verify_bridge.py independently enumerates normalizers and support-only simple loops, verifies all 367 quotient paths, and certifies global frame consistency. See class-geometry.json, atlas-geometry.json, full-cycle-bypass.json, support-only.json, lifted-graph.json, q22-audit.json, combined-audit.json, actual-five-handoff-witness.json, and verification logs. This probe is saved for repository integration; no GitHub publication claimed.
