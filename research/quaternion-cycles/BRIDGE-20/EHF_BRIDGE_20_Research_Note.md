# EHF BRIDGE-20 — Smaller steps, continuous quaternion readout

**27 December 2026 | Finite graph experiment | Working research note**

## Question

Can the BRIDGE-19 five-replacement, nine-vertex simultaneous pair handoff be replaced by smaller connected edits while retaining the original four selected turns, their eight-element quaternion subgroup, and its exact receiver comparison? Does a smaller handoff genuinely restructure the graph, rather than merely relabel it?

## State and restrictions

The archived norm-one BRIDGE-19 witness supplies the starting graph and the target immediately after its pair handoff. The 18-vertex host has ten source-region vertices, eight fixed receiver vertices, exactly 70 edges, and 24 crossing edges (three at each receiver vertex). The carried source patch has eight ordered roles and four opposite pairs. The shared centre swaps the two members of each opposite pair in both patches. The receiver's internal graph is fixed.

Keep the same signed comparison matrix throughout:

```
T = [-1  0  0  0
      0  0  0 -1
      0 -1  0  0
      0  0  1  0]
T^T T = I
```

All four original source turns must remain directly selected by the existing Hamiltonian-tour, degree-contrast and shared-centre tests; their generated Q8 subgroup must survive, even if extra operations enlarge the selected group. All eight original operations must intertwine with the same receiver operations. No vertex label alone counts as evidence of displacement: an exact unmarked graph isomorphism test distinguishes structural change from a relabelling.

This probe explicitly permits a **mixed** balanced source/interface replacement transaction. This is a comparator, not the original separated source/interface move rule. Both before and after, the touched vertices must induce connected subgraphs, the host must be Hamiltonian, the receiver degrees must remain three, and all changed roles must belong to the touched set. Candidate carried frames include the current frame and every substitution of one or two roles with distinct exterior vertices. Require the unique next centre in that candidate set. Every displayed route also satisfies the reverse uniqueness test.

## Search

Enumerate exact symmetric source-edge orbits, including repairs of asymmetric orbits under a candidate next centre; enumerate all three-link receiver row assignments with the specified signed row and exact centre pairing; combine the two within an edge-budget. Filter connected touch sets, direct original turns, fixed receiver group, and Hamiltonicity. Search from both ends using a priority based on edge difference and role difference. This is guided reachability with algebra-preservation filters, **not an autonomous dynamics experiment**. Search is exhaustive at each fully expanded state only; it is not an exhaustive search of the entire component. Counts are directed proposals/acceptances and may revisit an existing state.

| Replacement cap | Touch cap | Expanded (start / goal) | Discovered (start / goal) | Valid directed neighbors | Exact target reached? |
|---:|---:|---:|---:|---:|---|
| 3 | 6 | 150 / 150 | 1,929 / 3,843 | 7,070 / 8,772 | No |
| 3 | 8 | 150 / 150 | 3,067 / 6,508 | 18,156 / 21,044 | No |
| 4 | 6 | 36 / 35 | 1,147 / 1,734 | 2,207 / 3,760 | Yes |

The successful search stopped upon finding a joining graph/frame, so its final expansion is partial. Under 3/6 the search found no new nonisomorphic handoff witness; the goal side did record 38 accepted directed handoff proposals. This is not a theorem of impossibility.

## Result A: exact detour, six-vertex locality retained

The original large edit is replaced by nine connected transactions with replacement costs **2,3,4,4,2,4,2,4,2** and maximum touched set **six**. Every edge and carried role at the end is exactly the same as the archived target. The two old recovery edits then restore exact Q8, reaching the exact original BRIDGE-19 final graph.

Selected group orders along the full eleven-edit route:

```
8 -> 16 -> 16 -> 16 -> 16 -> 16 -> 16 -> 32 -> 32 -> 32 -> 32 -> 8
```

All original turns and all eight receiver comparisons survive. However, the three individual support substitutions in this exact route are **isomorphic graph changes**; topology changes at the stationary preparation and relaxation steps. Thus the exact endpoint detour is a valid continuous reconstruction, but it does not independently establish genuine structural motion at the handoff itself.

## Result B: genuine one-role travel, four replacements / six vertices

Starting instead from the already reconstructed BRIDGE-19 Q8 endpoint, two reverse source edits and one stationary preparation lead to an order-32 group. Then a genuine single-role handoff shifts the first role from vertex 4 to vertex 0 while retaining the second role at 9. Two stationary recovery edits restore exact Q8 in a different, nonisomorphic graph.

- Orders: **8 -> 32 -> 32 -> 32 -> 32 -> 32 -> 8**.
- Replacement counts: 2, 2, 2, **4**, 2, 2.
- Touched counts: 5, 6, 6, **6**, 5, 5.
- Handoff removes (0,4), (4,11), (4,14), (4,15); adds (0,3), (0,11), (0,14), (0,15).
- One source replacement and three crossing replacements. Original quaternion subgroup, four selected turns and rank-four matrix remain unchanged. The handoff graphs are nonisomorphic.

## Result C: genuine one-role travel, three replacements / seven vertices

A different preparation from the same Q8 endpoint gives another six-edit exact Q8-to-Q8 route. The decisive event is a three-replacement **interface-only** edit, leaving the source internal graph unchanged at that instant but changing the full coupled graph nonisomorphically.

- Orders: **8 -> 32 -> 32 -> 32 -> 32 -> 16 -> 8**.
- Replacement counts: 2, 2, 2, **3**, 2, 3.
- Touched counts: 5, 6, 5, **7**, 6, 6.
- Handoff removes (4,11), (9,14), (9,15); adds (0,11), (3,14), (3,15).
- The first role moves 4 -> 0, the partner remains 9. One receiver row pair rewires its neutral incidences while the signed operation remains mapped exactly.
- The final graph is nonisomorphic to the starting graph. The same original four selected turns and all eight original Q8 receiver comparisons remain continuously available.

The search allowed eight touched vertices but the actual positive route needs at most seven. This does not prove seven is a universal lower bound. The result is a trade-off: four replacements / six vertices or three replacements / seven vertices. Neither establishes genuine travel under the strict three-replacement/six-vertex cap.

## Independent checks

`verify20.py` independently enumerates all anchored 8-vertex tours (7! possibilities) in each source/receiver patch, checks the full graph automorphism for each candidate square, computes the complete selected permutation groups and all 64 products of the original source-receiver correspondence. It checks all four signed basis vectors under all eight operations (32 incidence equalities per state), the same exact matrix, all 18-vertex Hamiltonian certificates, unchanged receiver internal graph through inherited state data, degrees, simultaneous balanced transactions, induced connectivity in both graphs, unique local centre in both directions, and graph isomorphism via equitable colour refinement followed by exact backtracking.

All three routes passed. The independent checks test the exact graphs, not inferred pictures or floating-point approximations.

## Interpretation and next test

The large simultaneous opposite-pair replacement isn't necessary to reach the same endpoint with continuously readable Q8. More importantly, **genuine single-role movement is possible with Q8 continuously contained in a larger algebra**, without first reducing to C4 or losing a receiver channel. In the present examples the surrounding group opens to 32, then closes back to 8. That is a structural mechanism worth exploring, not evidence that an electron, spin, or physical transport has been reproduced.

Next: use the two genuine routes to derive a graph-local preparation statistic without requiring the destination or the Q8 subgroup as a selection oracle. Test route-blind runs, compare strict 3/6 against 4/6 and 3/7, and count genuine successive handoffs rather than relabellings.

## Reproduction

`detour20.py` performs the two-ended searches. `recover20.py` starts at the archived Q8 endpoint, reverses the two recovery steps, uses the recorded genuine handoff witness and searches stationary recovery moves (the recovery phase uses touch cap six in both cases). `verify20.py` checks all three complete routes independently. JSON outputs contain every edge, role, selected turn, group, and Hamiltonian certificate. Run `bash run20.sh` for search regeneration plus verification, or `python verify20.py` to verify the archived witnesses immediately. Runtime depends on hardware; the bounded searches are reproducible without external packages.

Repository publication remains pending; this is a privately saved note and reproducibility bundle.
