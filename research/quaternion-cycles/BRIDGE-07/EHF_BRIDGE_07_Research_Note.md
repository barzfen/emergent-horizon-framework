# EHF BRIDGE-07 — Alternative routes undo the 16-link obstruction

**27 December 2026 (Queensland).** Finite graph experiment; no quantum hardware and no claim of physical mobility, particle identity or spin.

## Result

BRIDGE-06 proved that a receiver with two links per receiver vertex (16 cross edges) cannot cross the first handoff of one particular prescribed source trajectory. Here we allow the source to take alternative legal stationary and single-member handoff routes while keeping that interface density, the original local edge-edit limit, and both quaternion-compatible structures.

The obstruction is **route-specific**. Two alternative stationary source edits and two interface edits permit the first handoff at rank three. A verified 81-edit complete source return has nine handoffs, retains rank at least three throughout, and restores rank four at the end. Both local Q8/J structures survive every state. The original labelled source graph and patch membership are restored, while the carried frame changes and the receiver interface has a graph-readable record.

However, **all nine handoffs are exact full-graph relabellings** in this witness. Moreover, every handoff in the exact accessible Hamiltonicity-relaxed joint component for this 16-link configuration family is a source-coordinate self-loop, even when rank can fall to zero. Thus we repaired the closed-frame transport route, not genuine unlabelled shape-changing particle mobility. The result is stronger because both the positive construction and this negative limit are checked.

## Fixed model

Use the initial ten-vertex source and the lexicographically first 14-edge receiver graph from BRIDGE-05/06. The source has eight carried patch roles and two exterior spare roles; the receiver eight fixed roles and its own genuine intrinsic Q8/J. The two receiver edges per vertex give sixteen cross edges. At a given source frame, the cross-neighbour mask m_i of one receiver opposite-pair member determines the mate mask z(m_i) under the shared centre; m_i has exactly two members out of the ten source vertices.

A candidate turn's square must preserve full host adjacency when extended by the other patch's centre. The two spare source vertices remain fixed. Both patches must select exactly their original regular Q8 and retain the J inverse pair. Source and interface edits obey the same balanced one-/two-edge replacements, connected touched-support, and at most six touched vertices as earlier. Interface-only moves change one row by one neighbour (one paired orbit replacement), keeping receiver degree constant. Original source transitions use only edits from the existing BRIDGE-02 exact source network with the same role carry conventions. The two-patch host must be Hamiltonian in every certified witness state.

We allow two choices previously held fixed: alternative stationary source preparations and alternative source-only single-member handoffs, including either spare. We do **not** increase the edit budget, permit a target-specific interface rewrite, or assume autonomous movement under an unforced law. Simultaneous source+interface edits and receiver membership movement are excluded.

## Exact source and interface state space

From the BRIDGE-02 n=10 source network, find the stationary component containing the initial root (fixed source role coordinates). It contains 499 source-coordinate graph states and 5,616 directed source arcs. All source arcs were directly checked after applying the appropriate role/exterior transposition: source graph adjacency changes are actual legal graph edits, not zero-edge operations. All source handoffs in this source-only component lead to source-coordinate states still inside that component. Of those source-only mobile edges, 128 directed arcs join source graphs of genuinely different unlabelled isomorphism classes, independently classified by exact graph isomorphism.

For cross-degree two, there are 45 possible masks in each of four receiver rows (4,100,625 ordered interfaces per source state). Canonicalize against reversing the receiver pair (25 canonical rows), then against permuting the four receiver rows: 20,475 mask multisets. This quotient is exact for the Hamiltonicity-relaxed joint network. The selected receiver has no internal opposite-pair edges, so the connected-touched-support rule for a single row replacement is the same for all four receiver pairs; other receiver vertices are outside the touched set. Reversing a row's orientation only reverses its signed-vector sign and preserves the move relation. The shared-centre degree selection and rank are invariant under these operations. No simultaneous interface order change is counted as an edit; actual witnesses are lifted to fixed labelled receiver roles.

For any source handoff swapping role s and exterior x, each degree-two receiver mask must exclude the entire moving triple {s,z(s),x}. Hence the cross masks do not change even in the new source-role coordinates. A source-coordinate handoff arc is compatible with a joint state exactly when every mask avoids the appropriate triple and the two full group conditions hold at both endpoints. Stationary source edits preserve role coordinates and interface masks. For interface edits, we precompute connected-support legality on the actual source and receiver geometry. The full product contains 499 × 20,475 = 10,217,025 quotient states; 2,668,538 satisfy the shared-centre/selected-group filter before Hamiltonicity. Direct full-host all-tour checks on 998 seeded sample configurations agree (264 accepted, 734 rejected), in addition to the complete endpoint and move certification of the positive witnesses.

The rank of the actual signed 4×4 interface is computed with exact integer elimination in search and independently with rational elimination in witnesses.

## 1. The alternative first handoff

In BRIDGE-06, immediately before the first prescribed handoff, base pair degrees were (6,6,5,3) and after (6,6,4,4). High-group ordering together with the quaternion degree-tie rule forced too few available cross edges to accommodate sixteen required links. That proof remains valid for precisely that prescribed source route.

The new 5-edit witness (verified-joint-first.json) instead uses these preparations:

| Edit | Actual changed edges | Source pair base degrees | Full degrees including receiver links | Rank |
|---|---|---|---|---:|
| Initial | diagonal-Q8 rank-four 16-link interface | (7,6,4,4) | (9,8,6,6) | 4 |
| Stationary source 1 | remove (0,1), add (8,9) | (6,6,4,4) | (8,8,6,6) | 4 |
| Stationary source 2 | remove (2,3), add (0,1) | (7,5,4,4) | (9,7,6,6) | 4 |
| Interface 1 | remove (0,16),(1,17), add (2,16),(3,17) | (7,5,4,4) | (8,8,6,6) | 4 |
| Interface 2 | remove (0,10),(1,11), add (2,11),(3,10) | (7,5,4,4) | (7,9,6,6) | 3 |
| Handoff 0→8 | remove (0,4),(0,7), add (4,8),(7,8) | (7,5,4,4) | (7,9,6,6) | 3 |

Both source stationary edits are one-edge replacements, so there is no extra move allowance. The first two redistribute the high pair degrees without violating either selected-quaternion condition. By the handoff, vertices (0,1,8) have no cross links; the remaining source pairs can carry sixteen links while still satisfying the degree-order rule. The full degree equality is now on the other pair group, and the obstruction encountered on the old trajectory no longer applies.

All six graph states have checked full 18-vertex Hamiltonian cycle certificates, exact group/J checks and exact signed rank. The handoff is a coordinate self-loop: the physical full graph at that transition is exactly relabelled by the swap 0↔8. It is a legal graph edit and carries role transport, but not a genuine unlabelled structural deformation.

## 2. Complete alternative closed return

Perform an exact BFS of the rank≥3 stationary joint component (stationary source moves plus interface moves), starting at full-rank diagonal-Q8-equivariant d=2 interfaces. There are three distinct initial quotient classes (24 labelled diagonal full-rank starts). All three belong to the same connected component. The component contains 1,529,679 stationary joint quotient states. It has 7,640 valid directed handoff occurrences, with all sixteen source role/spare swap types available. Every handoff destination is already inside that same stationary component.

A generator can be performed by a stationary journey to its source, the handoff itself, and a stationary journey within this component. Hence any product of these transpositions is attainable as a relaxed coordinate-frame map. Search the fourteen nonidentity source return maps compatible with the root's exact source graph target, regular Q8 normalizer and J class (exterior permutations allowed), and choose a nine-handoff product together with stationary connecting paths. This gives the 81-edit witness; it is **not asserted minimum in total graph edits**. Lift actual receiver row assignments without changing any edge not listed, propagate the physical source frame, and verify every state independently.

| Certified route | Value |
|---|---:|
| Source stationary edits | 32 |
| Single-member source handoffs | 9 |
| Interface edits | 40 |
| Total edits | 81 |
| Minimum rank | 3 |
| Initial and final rank | 4 |
| Rank-4 state occurrences | 52 |
| Rank-3 state occurrences | 30 |
| Net replaced interface edges | 12 |

The physical final source frame is f=(2 3)(4 7)(5 6), i.e. [0,1,3,2,7,6,5,4,8,9] in initial coordinates. It preserves the source's Q8 and J classes and is nonidentity. Exact labelled source edges, unordered source support and receiver internal edges return to the originals. The full interface endpoint changes twelve edges and the receiver's unordered local multiset (receiver degree, neighbour degrees, incident triangle count) changes, providing an actual relational record. The receiver-frame ordering is fixed. This record is not claimed to be a unique odd/even readout, nor is replay of the full path legal from the altered interface merely because f has order two.

Every one of the nine individual handoffs is a full-host graph isomorphism by swapping the outgoing and entering source labels and fixing all other vertices. There are genuine stationary source/interface rewires; the overall returned interface is observably different. The handoffs themselves are not shape-changing hops.

## 3. Negative genuine-mobility result in the reachable component

Ask whether the restriction is only rank≥3. Repeat joint reachability with the signed-interface rank allowed to fall to zero, still relaxing full-host Hamiltonicity to enlarge the admissible space for a negative result. All three initial quotient roots lie in the same stationary component of 2,207,791 valid quotient states. It has 18,296 handoff occurrences; **zero leave that component and zero join different source-coordinate graphs**. Every valid handoff is a coordinate self-loop. Since the cross masks exclude the moving triple, all these label swaps are also exact isomorphisms of the entire coupled host. No genuinely shape-changing handoff can be reached from these initial diagonal interfaces by any allowed sequence in this relaxed restricted joint network. This remains a negative result if full-host Hamiltonicity is reinstated.

Intermediate rank constraints 1 and 2 also produce zero genuine source handoffs. The result does not claim impossibility for all dense interfaces, all source components, simultaneous source/interface edits or receiver motion. It explains why allowing alternative source stationary paths repairs the degree-two obstruction but may not provide genuine particle-like motion.

Importantly, the 128 genuine source-only arcs elsewhere in the very same source-coordinate component have locally compatible receiver interfaces in the relaxed, independent endpoint screen. The counts below are quotient arc/mask occurrences (not probabilities):

| Receiver degree | Genuine boundary rank 0 | Rank 1 | Rank 2 | Rank 3 |
|---:|---:|---:|---:|---:|
| 1 | 128 | 512 | 128 | 0 |
| 2 | 384 | 2,560 | 3,072 | 0 |
| 3 | 640 | 5,120 | 14,848 | 4,608 |

Those boundary states are not proven reachable from their full-rank diagonal preparations. For degree two, the genuine boundaries exist but none is accessible from the allowed diagonal starts, even if rank drops to zero and Hamiltonicity is relaxed. This distinction between local compatibility and global accessibility is the new clue.

## Meaning and next step

We corrected the old path obstruction without increasing the move budget: a sixteen-link interaction can carry three independent signed directions during a chosen closed source return. But more importantly, we found an exact separation of carried role transport from genuine graph-shape mobility for this interface family. An interaction can survive, store a changed relation and carry a frame without automatically producing a travelling physical particle analogue.

Next, test the degree-three (24-link) coupled network using alternative source paths, with a particular emphasis on the 4,608 rank-three genuine-handoff boundary states. Rather than choosing one because it looks promising, ask whether they actually connect to full-rank diagonal interface preparations. If reachable, construct and independently verify a genuinely shape-changing handoff and then a closed or repeated route. If unreachable, identify the stationary-component or invariant obstruction. No increase of move budget simply to obtain a desired result.

## Reproduction

Run bash run.sh in the extracted directory (Python 3 standard library, C++17 compiler). The source-component graph and all adjacency/group input are saved as joint-input.json and joint-input.txt, computed from the prior BRIDGE-02 10-vertex network by prep07.py, which is included for provenance. The source input contains the verified 499-source-state stationary component and all arc labels; the original source network lives in the prior BRIDGE-02 bundle. The run searches the supplied component, validates genuine-source arc isomorphism classes, generates relaxed-network return witnesses, lifts and checks both displayed witnesses, screens genuine boundary compatibility and independently checks the group filter. This is a private reproducible research checkpoint; no claim of GitHub publication is made.
