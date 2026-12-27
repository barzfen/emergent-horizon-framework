# QCYC-20 — What a local rewiring move cannot see

**Date:** 26 December 2026 (Brisbane). **Status:** exact finite computational toy-model result; not a physical particle claim. Continues QCYC-19, in which four opposite pairs and the parity of two lifted four-pair circuits characterized the proposed quaternion selector. We ask whether a graph-local description of a proposed change identifies a move that carries the same algebra, rather than merely finding Q8 somewhere afterwards.

## Protocol

Use the same six baseline and fifteen nonisomorphic held-out hosts as QCYC-19, each containing a selected Q8 patch. The held-out graphs are previously saved conditional-growth examples, not independently sampled physical configurations. For each host enumerate every balanced removal/addition of one or two edges. Retain a resulting Hamiltonian host when the union of edited endpoints U has at most six members and is connected in the induced graph before and after. The spanning-cycle condition remains global; this experiment does not make it a local law. Count distinct resulting labelled graph per source. Exact carry means a selected Q8 group is conjugate to the initial selected group by a bijection fixing every shared member, with at most two member substitutions. The tracker is used only to generate outcome labels, not in the local descriptions. No target shape or vertex identities enter those descriptions.

The four progressively richer descriptions are exact canonical keys: enumerate orders of U consistent with each vertex's intrinsic counts of removed, added and unchanged internal edges. Minimize the encoded before/after induced adjacency under permutations of equally classified members. Add, at the following levels:
- L0: before/after induced wiring on U only.
- L1: full pre-move degree of each member of U; post-move degree is determined by the edit.
- L2: anonymous boundary incidence, i.e. the multiset of nonempty masks of which members of U each exterior vertex touches. No exterior-exterior edges are visible.
- L3: also full degree of each such exterior vertex (as a tag associated with its incidence mask; not its exterior adjacency).

The keys are relabelling-invariant, nested, and encode exactly the indicated information; vertices with no connection to U are absent. Calculated with explicit permutations, not probabilistic graph hashes. Count signatures of all positive outcomes, then scan all eligible moves for matching keys, retaining false positives. Signatures absent from the positive-key dictionary cannot have positive outcomes. A key is mixed if the *same* description occurs with both outcomes. Thus a mixed key gives a strict impossibility result for a deterministic decision using only that description, in this data set. No claim about all definitions of local or all graph sizes.

## Results: distinguishability, not merely classification accuracy

| cohort | legal moves | Q8 anywhere after | exact carry |
|---|---:|---:|---:|
| baseline | 338,696 | 312 | 284 |
| held-out | 613,063 | 709 | 337 |
| combined | 951,759 | 1,021 | 621 |

| description | Q8 positive keys / mixed | Q8-positive moves sharing a mixed key | carry-positive keys / mixed | carry moves sharing a mixed key |
|---|---:|---:|---:|---:|
| L0 | 75 / 75 | 1,021 | 54 / 54 | 621 |
| L1 | 276 / 115 | 531 | 195 / 76 | 337 |
| L2 | 303 / 11 | 52 | 221 / 6 | 24 |
| L3 | 358 / 0 | 0 | 261 / 0 | 0 |

Adding degree and boundary information is valuable. There is no observed L3 collision, but that **does not prove sufficiency or a generalizable gate**. Learn an exact-key whitelist from baseline positive carries (accept any previously seen carrying key, even if it also accepted failures). The held-out true-/false-positive counts: L0 299/17,684; L1 28/24; L2 12/0; L3 0/0, out of 337 possible held-out carries. A baseline-pure whitelist similarly fails to generalize (L0 10/578, L1 16/16, L2 12/0, L3 0/0). Perfect observed separability at L3 is not a transferable rule. The patterns are too specific. See summary.csv for all counts, including presence and majority gates.

## Exact matched example: one unedited edge changes which algebra is available

Two distinct naturally prepared 11-member graphs (QCYC-19 roots 184 and 137) are aligned by an independently found exact L2 isomorphism. All 11 vertices are included in this alignment. The graphs then differ by exactly one exterior edge, (1,4). Their **initial groups are identical after alignment**, not just isomorphic. U = {0,5,6,7,8,9}; neither endpoint of (1,4) is in U. Both before and both after are Hamiltonian. Same proposed move in both: remove (0,6),(5,6), add (6,9),(7,8). All edges touching U are identical across the two initial graphs; so are their induced before/after local edits and degrees of members of U. The edge is outside the edited support, not necessarily graph-distance far away.

Use opposite pairs P0=(0,5), P1=(1,4), P2=(2,3), P3=(7,8). All four graphs have the same lifted eight-member region under the same central involution; the hidden edge changes full degree at P1. Degrees and selected operations:

| graph | P0,P1,P2,P3 degrees | eligible order classes | selected group order |
|---|---|---:|---:|
| with hidden edge, before | 6,8,6,7 | 2 | 8 (Q8) |
| with hidden edge, after | 5,8,6,8 | 2 | 8 (same Q8) |
| without hidden edge, before | 6,7,6,7 | 2 | 8 (same Q8) |
| without hidden edge, after | 5,7,6,8 | 3 | 16 (not Q8) |

The third cyclic order is blocked before both edits by P0=P2 in full degree. After the edit it stays blocked in the first graph because P1=P3, but opens in the second where all four pair degrees are different. Its lift [0,4,3,7,5,1,2,8] has the same square but is incompatible with the existing quaternion algebra. The enlarged group of 16 has seven nonidentity involutions, whereas the original group of eight has one. Exhaustive scan finds no other qualifying Q8 patch on the failing host. The move preserves the old eight operations as a subgroup but no longer *selects exactly* that algebra; calling it annihilation would be misleading. The successful move is stationary in its eight-member support, not a handoff.

This is a controlled counterexample: identical support+boundary descriptions cannot determine exact carrying outcome. The full group, degrees, actual tours, edges and support are in matched-one-hidden-edge.json, independently computed by direct eight-tour enumeration in matched.py. L3 distinguishes the two because the exterior pair's full degrees differ.

## Intervention across all 621 carrying moves

For each original carrying graph move, toggle a single edge between two vertices outside U in both before and after (counterfactual preparation only, not a balanced dynamics move). Require both hosts still Hamiltonian, the same edit still legal, and the starting selected group exactly unchanged on the original patch.
- 9,991 exterior toggles considered, 9,891 legal before/after; 1,457 preserve initial group exactly (593 distinct source moves).
- Of those 1,457 paired interventions, **606 lose Q8 everywhere after the same local move**, while 851 carry. This is 41.59% of these *conditioned intervention occurrences*, not a physical probability or independently sampled trials. 348 of the 593 source moves have at least one failing intervention.
- 588 failures are exterior edge additions and 18 deletions. 44 of the 1,457 interventions correspond to a membership-changing original carry, spanning 26 distinct source moves. All 44 still carry. The failures found here are stationary carries; do not generalize to transport robustness.
- Control: exterior-only degree-preserving two-edge switches on four distinct exterior vertices. 6,050 proposed, 6,048 legal before/after, 280 retain exactly the initial group. All 280 still carry. These 280 cases were stationary, not a test of mobile-candidate robustness. This is bounded evidence that exterior degree information matters; it is not a theorem that remote degree-preserving edits are always harmless.

## Verification

C++ exact enumeration matches QCYC-19 source denominators (338,696+613,063 legal moves, 312+709 Q8, 284+337 carry). The Q8-vs-carry outcome, support connectivity, Hamiltonicity and explicit local relabelling are checked independently for the four within-root witnesses and eleven L2 cross-root witnesses by verify_local.py. matched.py independently enumerates actual lifted tours and group multiplication for the exact one-edge example. verify_remote.py checks every qualifying intervention directly against initial role-group, full scan, candidate transport maps and edit legality. The direct-tour code does not use the quotient classifier or canonical-key generator.

## Interpretation / next question

Graph wiring selects the allowed algebra in this toy system, but a move cannot be classified from its edited neighbourhood and crossing edges alone. The decisive fact may be a degree of an outside vertex, which could be communicated over a graph link or read through a larger neighbourhood. A natural next question is to derive a small **structural** rule with adaptive local comparison or degree notification, rather than storing a library of signatures or using an exact global Q8 checker as a move oracle. Test on held-out and larger hosts, and separately verify genuine membership handoffs; preserving a fixed patch is not movement. The observation does not establish physical nonlocality, a physical quaternion field, spin, relativity, or a particle.

## Reproduction

Run from this directory using C++17 on an x86 CPU supporting BMI2 and Python 3. No external Python modules required.

```sh
g++ -O3 -mbmi2 -std=c++17 local.cpp -o local
./local > run.log 2>progress.log
g++ -O3 -mbmi2 -std=c++17 remote.cpp -o remote
./remote > remote.csv
g++ -O3 -mbmi2 -std=c++17 remote_toggle.cpp -o remote_toggle
./remote_toggle > remote-toggle.csv
python verify_local.py
python matched.py
python verify_remote.py
python summarize.py
```

Results, verification sources, witness and previous shared headers/data included. This note and bundle are preserved for repository publication; no GitHub write is claimed.
