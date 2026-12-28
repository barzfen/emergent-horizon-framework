# EHF BRIDGE-25 — Agreement is not identity

**27 December 2026 | Finite graph experiment | Working research note**

## Question and scope

BRIDGE-24 used a fixed prepared eight-vertex receiver to recover the original source Quaternion group without storing an initial source shape. Does matching a *changing* receiver still certify original identity? Distinguish mutual present agreement from continuity of the original embedded permutation group. This first probe isolates the reference vulnerability: both supports and every crossing edge remain fixed; the source and receiver interiors may evolve. No travel is claimed in this stationary test.

## Model

Use all 28 prepared BRIDGE-24 roots (four older and 24 re-embedded from archived growth). The 18-vertex graphs have ten source-side vertices including the carried eight, eight receiver vertices, paired shared half-turn, unique signed crossing profiles (one signed unit coordinate per carried vertex, zero on the two exterior vertices), full signed-interface rank four, and three crossing edges per receiver vertex. Derive the common coordinates directly from the existing crossing profiles. Put the six possible inverse-turn sectors in lexicographic order by their smaller permutation representative. Source and receiver initially have sector mask 24 (sectors D and E in this ordering), generating the same embedded Q8.

An edit replaces one or two edges by the same number of other edges **inside one patch**, preserving its edge count, the shared half-turn, fixed support and crossing edges. Its touched vertices (at most six) induce connected subgraphs before and after the edit. The complete graph must remain Hamiltonian, with an explicit cycle certificate. No algebra filter selects legal moves. As the interface is fixed, the half-turn is pinned by the distinct signed profiles; rank and the receiver crossing degrees do not change. The two sides need not have equal numbers of available moves.

For each root enumerate **all** such individual source and receiver edits. Then enumerate the pairs of edits, one on each side, where the receiver is perturbed to a different eligible-sector mask and the source is perturbed to match that new mask. Both single edits and the combined endpoint must be certified Hamiltonian. Because the local touched subgraph is contained in one side, and that side's full degrees and induced chords do not depend on the other side's internal edges, the two edits commute. Either ordering is possible for every counted endpoint. Each root/edit pair is counted once, not twice; these are finite route counts, not probabilities or a random sample of all possible histories. The current equality criterion does not consult the starting group; the observer compares it afterwards.

## Exact census

| Cohort | Roots | Legal source edits | Legal receiver edits | Receiver edits changing eligible set | Such receiver edits with a reciprocal source match | Drift endpoints |
|---|---:|---:|---:|---:|---:|---:|
| Old | 4 | 317 | 168 | 168 | 140 | 1,514 |
| Re-embedded | 24 | 1,882 | 1,008 | 1,008 | 656 | 4,202 |
| Total | 28 | 2,199 | 1,176 | 1,176 | 796 | 5,716 |

Every root has a legal two-edit drift endpoint; every root also has at least one endpoint with a group of order eight. The fixed initial receiver has 42 permitted interior edits at each root, none of which preserves its original directly selected set or group. This is a property of the tested prepared receiver and restricted proposal family, not a universal Q8 instability theorem. Some source edits retain the original group; 258/2,199 retain the exact original eligible set. Of the 1,176 receiver edits, 796 admit at least one separately legal source edit that completes an erroneous identity match.

| Mutually agreed final group | Old | Re-embedded | Total |
|---|---:|---:|---:|
| Identity only (no eligible turn) | 1,120 | 1,072 | 2,192 |
| C4 (one inverse-turn sector) | 154 | 2,202 | 2,356 |
| C4 × C2 (commuting, three nonidentity involutions) | 232 | 912 | 1,144 |
| Alternate Q8 (noncommuting, one nonidentity involution) | 8 | 16 | 24 |
| Total | 1,514 | 4,202 | 5,716 |

None of these changed matching endpoints retains the entire original embedded Q8. The 24 alternate-Q8 endpoints are especially important: current sets match exactly, the group has the right abstract isomorphism type, the four signed channels still exist, but the original embedded quaternion action has been replaced. Counting group order, demanding nonempty matching, or even demanding matching Q8 cannot establish original identity.

## Explicit two-edit witness (old root 2)

At baseline both patches have eligible mask 24 and order 8 (Q8). A legal receiver edit changes its mask to 34 (another Q8). A legal source edit changes its mask to 34 as well. Each removes and adds two edges and touches six vertices; the final graph is nonisomorphic to the starting graph. At all three states each patch's group is abstractly Q8, yet the new group shares only identity and the common central half-turn with the original eight operations. The two moving parts agree fully at the end, but the original six noncentral operations are all absent. The full concrete edge lists and Hamiltonian certificates are in result25.json. This is a counterexample to the sufficiency of present mutual agreement, even when both patches remain quaternionic. The inverse of the first edit, which is equally legal, would instead recover the original agreement by restoring the receiver. Both pass the same zero-mismatch criterion.

The other three archived witnesses demonstrate matched loss to C4, agreement on a commuting eight-element group (so order alone fails even to establish the algebra type), and agreement with no eligible turns at all. Independent exact isomorphism tests show all four witness endpoints differ from their starting graphs.

## Verification

Input roots derived from the published BRIDGE-24 trace archives, one per old or re-embedded preparation. `bridge25.py` enumerates symmetric edge orbits and exact Hamiltonian certificates. `verify25.py` independently enumerates all one/two-edge removals and additions, independently checks connected touched sets, enumerates physically anchored halfway tours, rebuilds generated groups, verifies every counted drift endpoint and all four saved witnesses. It uses the same exact Hamiltonian search routine but separately checks its certificates; it does not reuse the orbit enumeration or mask classifier. Both scripts require only Python 3's standard library.

```sh
python bridge25.py
python verify25.py
```

Files: roots25.json (complete prepared inputs); result25.json (per-root census and four explicit witnesses); verification25.json (independent counts and witness checks).

## Paper-level interpretation and next experiment

BRIDGE-24's fixed-reference result and this changing-reference counterexample form a coherent mathematical story. Under the specified full-rank interface, the matching sector sets generate conjugate permutation groups. Equality of current actions is not preservation of earlier actions. BRIDGE-25 disproves the stronger implication by an exact finite graph witness without requiring a long stochastic trajectory. The original action is not identified merely by knowing that both systems remain Q8. Their agreement does not imply persistence, and a graph of the same algebraic type need not store the same relational identity. This complements BRIDGE-08's closed-return history ambiguity and BRIDGE-24's fixed-reference recovery.

The next test is whether a *symmetric* local update policy can preserve the original action without privileging a fixed receiver or using a hidden starting template. Begin with matched perturbations to either side and compare uniform repair against symmetric present-sector disagreement reduction; distinguish original recovery, joint drift, and no recovery. A common invariant, if one exists under a precisely specified rule, must be established separately rather than inferred from matched group order. Then restore support handoffs. No claims about physics particles, quantum theory, or ordinary unconditioned EHF evolution follow here.

For a mathematical paper, the finite counterexamples, signed-profile matching lemma, explicit transport routes, and blinded controls are enough to outline a narrow first manuscript. Before calling it submission-ready: (1) state exact definitions and theorem hypotheses, (2) assess novelty against primary literature on graph reconfiguration, permutation actions and holonomy, (3) extract short independently runnable witnesses/proofs and solicit independent technical review, (4) make the conditioned nature and negative results explicit, including limits of generalization. Do not wait for a particle identification to write the mathematics, and do not present the mathematical paper as a physical theory.


## Failure versus feature (follow-up interpretation)

This is a negative result only for the claim that present mutual agreement guarantees preservation of the original embedded action. The same exact witness is a positive existence result for changing the shared algebraic action while preserving its abstract Q8 type and the full-rank interface. By construction each legal balanced edit has a legal inverse; reverse playback restores the exact starting graph. This establishes a reversible *route*, not spontaneous switching, dynamical robustness or independent selection. Preserve the alternative-Q8, commuting and reduced-group outcomes as candidates for a separate controlled transformation test: quantify whether unbiased or symmetric selection can switch repeatedly between distinguishable embedded actions without losing the four channels, whether the choice is responsive to a local graph condition, and whether the old action can be restored without a stored route or template. Compare against random repair and a fixed reference.

The animation `EHF - Agreement is not identity.mp4` replays the exact old-root-2 alternate-Q8 witness. Its renderer `animate_bridge25.py` uses the archived evidence, Python Pillow and FFmpeg. The letters A–F are canonical inverse-turn sector labels from the sorted permutation representatives; the ± notation represents each turn and its inverse, not electric charge. Red dashed edges annotate removals; they are not part of the post-edit graph.
