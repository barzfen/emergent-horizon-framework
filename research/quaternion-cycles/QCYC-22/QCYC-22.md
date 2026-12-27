# QCYC-22 — Can a refractory wake emerge from graph wiring?

**Date:** 26 December 2026 (Brisbane). **Scope:** proposed finite graph dynamics; not a physical soliton, momentum, or particle demonstration.

## Question and reversibility obstruction

Barz proposed that a wake could close the return route behind a travelling structure while a route ahead opens, as in an excitable wave with a refractory region. We test this as a graph constraint, not a claim that every soliton uses such a mechanism.

QCYC-21 observed 332 of 348 genuine follow-on arcs reintroducing a displaced member; only 12 strictly onward. The ordinary balanced edge-rewiring rule (one or two removed and added edges, connected support ≤6 endpoints, Hamiltonian host) is reversible: if both source and destination are legal and the group transport map fixes shared vertices, the inverse edge edit and role map are themselves legal and exactly carry the group. A stateless gate testing the destination's Q8 presence cannot exclude the direct inverse when both endpoints pass. Test instead a **second stationary local rearrangement**, keeping the current quaternion structure but altering availability of the old route. Reversing that relaxation is itself still possible.

Definitions: genuine = membership change plus nonisomorphic host change; strict onward = introduce a previously unvisited member, retain the initially entered member(s) and do not reintroduce a member displaced by the initial impulse; return-like = genuine handoff reintroducing a displaced member. No spatial metric or physical momentum assumed. Isomorphic label substitutions may reintroduce older labels without genuine structural return. These history categories are readouts, never relaxation selection criteria.

## A. Fixed-centre degree comparison theorem (finite atlas)

Collapse each of four opposite pairs to a quotient vertex. A channel is absent, parallel, crossed, or both. Full degrees coincide within a pair when the centre extends to a host automorphism. Three candidate opposite-pair matchings correspond to cyclic orders and their squares. A matching passes the full-degree condition when both of its opposite pair comparisons are unequal.

Independent direct eight-tour enumeration of all 4,096 labelled channel wirings × 15 degree-equality partitions:
- 120 wirings can select Q8 at a fixed centre; 360 successful combinations. Exactly one forbidden matching per wiring (40 per matching label).
- For each viable wiring, Q8 iff at least one equality remains on the forbidden matching and the other four cross comparisons are unequal. The successful partitions are first equality only, second only, or both (two different degree groups). The selected eight permutations are identical across these three patterns.
- All-distinct degrees on the same 120 wirings select 16 operations and seven nonidentity involutions. Across 120 × 15 partitions: 360 Q8, 720 commuting order-eight groups with three nonidentity involutions, 120 order-sixteen groups, 600 identity-only groups. Formal labelled atlas counts, not physical or grown graph frequencies.
- Requires known valid centre and unchanged channels. Competing active centres on the same patch can invalidate the full selected group; check rather than assuming universal sufficiency.

Direction-blind stationary rule: on the known current eight-member patch preserve the centre and six channel masks, allowing legal balanced flips of central edge orbits other than edges between distinct opposite pairs. These may include within-pair edges, paired links to exterior vertices, exterior-exterior links. Recompute affected pair degrees and keep the state if the forbidden matching remains blocked and the other four comparisons unequal. This rule has no previous role, direction or target input. Host Hamiltonicity remains global; the patch/centre is given for the probe, not discovered by native EHF dynamics.

## B. Exhaustive stationary relaxation

Use all 94 genuine forced impulses from 26 QCYC-21 mobility-capable antecedents. Verify direct inverse carries, then enumerate every stationary exact carrying move (1,824). Separately enumerate 3,596 legal fixed-centre, unchanged-channel candidates via edge orbits, with the degree rule as only algebraic gate. 1,526 pass, all exactly carry the original group, and every exact same-channel carry was accepted. Zero false positives/negatives here. Compare the 298 stationary carries changing channel masks.

| after forced handoff | occurrences | genuine return arcs | strict onward arcs | zero genuine return, ≥1 strict onward |
|---|---:|---:|---:|---:|
| no relaxation | 94 | 332 | 12 | 0 |
| same channels, same forbidden tie pattern | 804 | 408 | 600 | 170 |
| same channels, add/remove one tie | 652 | 644 | 360 | 114 |
| same channels, complete tie swap | 70 | 0 | 0 | 0 |
| changed channels | 298 | 568 | 136 | 22 |
| stationary relaxation total | 1,824 | 1,620 | 1,096 | 306 |

Counts are labelled move/branch occurrences, correlated sources. 284/1,526 direction-blind fixed-channel relaxations leave no immediate genuine return and at least one strict onward arc. Complete tie swaps all block genuine travel in this cohort: shifting the tie is not a sufficient mobility rule.

Further restrict the relaxation to preserve **full degree of every current opposite pair** (not merely forbidden tie pattern). This direction-blind structural restriction accepts 472 stationary carries, with 130 immediate refractory-onward cases, 418 strict onward arcs and 232 genuine return arcs. Selected in exploratory stratification; new-source validation below. Identical current pair degrees may accompany different old-patch constraints.

### Exact probabilities, not an onward oracle

Given initial impulse, choose a single relaxation uniformly among all candidates satisfying a rule, never from favorable-outcome subset. Then choose the next graph uniformly among all ordinary legal moves. Compute exact probabilities for candidates with genuine follow-ons; zero-genuine cases contribute zero without needing a denominator. Average over relaxations, then impulses within sources, then equally over sources.

| forced preparation | genuine return probability | strict onward probability |
|---|---:|---:|
| no second relaxation | 0.00828506% | 0.000120015% |
| any stationary carry (oracle control) | 0.00306834% | 0.00139061% |
| fixed-channel degree rule | 0.00245454% | 0.00171234% |
| unchanged forbidden-tie pattern | 0.000352425% | 0.00317145% |
| same full pair degrees + centre/channels | 0.000389664% | 0.00411178% |

Last restriction gives ~34.3× immediate onward rate relative to unrelaxed impulse, ~10.55× return rate conditional on forced relaxation. Special second-step selection is not ordinary unassisted dynamics. Under ordinary rules, probability the next move happens to be one of the degree-rule relaxations and the one after it strictly onward is 4.32911e-9 (~1 in 231 million). For stricter full-pair-degree case, 2.21885e-9. These are subset-path probabilities, not bounds on all transport. No spontaneous reliable momentum.

## C. Exact refractory witness

All 94 initial impulses have exact immediate inverse. Among 284 same-channel refractory-onward states, examine original inverse after stationary relaxation:
- 202 share an edited edge with the impulse, so original inverse cannot be replayed as-is.
- 74 have no such overlap, inverse legal as wiring, but original central involution no longer preserves the graph.
- **8** have no overlap, legal inverse, original centre and channel masks unchanged. Inverse loses Q8 solely because full degree equality pattern no longer qualifies. Independently computed.

Example source 18, impulse serial 4:
1. Initial members [0,2,3,4,5,6,7,8]. Forced impulse removes (3,6),(8,9), adds (2,9),(6,7); 6→9, Q8 retained. Four genuine immediate handoffs, all return-like; zero strict onward.
2. Stationary relaxation removes within-pair edge (2,7), adds within-pair edge (3,8). Same members, centre, six channels, forbidden tie. Current pair degrees [7,6,5,7]→[7,5,6,7].
3. Attempt original inverse: legal balanced Hamiltonian edit and original centre/channels valid, yet old pair degrees [7,5,6,7] become [7,4,7,7]. Both original eligible turns blocked, identity-only group on old patch, no Q8 patch anywhere in that host.
4. Actual onward candidate removes (0,8),(1,3), adds (0,2),(1,7); 0→1, retaining 9. Same exact Q8 algebra. No immediate genuine return-like arc at relaxed state.

Distinguishes legal wiring from algebra-preserving return; no ban on previous labels. Isomorphic returns remain, reversing relaxation reopens original history. Temporary/conditional wake, not physical obstruction.

## D. New source-class validation

Full-pair-degree restriction identified on the exploratory set. Separately scan 96 previously saved conditional-growth hosts, take at most one stationary nonisomorphic carrying preparation, check for genuine first impulse. Exclude graphs isomorphic to any QCYC-21 source and deduplicate novel classes. Cap 12, found three novel classes among 343 nonisomorphic candidate states. Ten genuine impulses exhaustively enumerated on the three 11-vertex sources. Small structural validation, not representative random holdout.

- Baseline ten impulses: 36 return-like arcs, zero onward.
- 440 legal fixed-channel candidates; 176 degree-rule passes, all exact, zero FP/FN. 218 total stationary carries, 24 immediate refractory-onward witnesses.
- Full-pair-degree rule: 62 relaxations, 84 return-like arcs, 110 strict onward; 14 refractory-onward.
- Equal-source conditional probabilities after selected full-pair-degree relaxation: return 0.00217494%, onward 0.00263353%. Aggregate onward advantage modest (~1.21×), only one of three individually favours onward over return. All three open nonzero onward probability absent at baseline. Unrelaxed return 0.00647531%, onward zero. Supports route-opening, not universal persistent direction.

## E. Verification

All 1,824 original and 218 new stationary preparations independently checked in Python by direct tour/group computation. All 306 original and 24 new refractory-onward witnesses checked for actual nonisomorphic onward and exact continuity. Independently enumerate every mapped centre for potential reintroduction of displaced members, balanced flips through two edges with connected support, Hamiltonicity, and direct group computation: zero genuine returns across 330 states; 824 original/72 new isomorphic return maps remain. Eight legal original inverses with unchanged centre/channels checked by independent direct-tour computation. Canonical witness: degree-wake-witness.json. Finite atlas checked independently via atlas_verify.py.

## Interpretation

Direction-blind local stationary rearrangement can make a real onward handoff possible while immediate structural return is impossible. An imposed relaxation step and known patch/centre are still required; the current rule is symmetric and inverse relaxation remains possible. Next test whether a graph-native alternating transition or interacting disturbance produces these relaxations without forcing stationary selection, then whether the effect repeats and retains compactness without a directional tracker. Compare fixed- and changing-degree cases; no physical momentum, soliton, or particle derived.

## Reproduction

Source inputs and outputs included. C++17 with BMI2 and standard-library Python. Compile wake.cpp, denom.cpp and fresh_sources.cpp using g++ -O3 -mbmi2 -std=c++17. Run wake to generate wake.csv, degree-rule.csv and JSONL; run denom using the saved relax-denom.txt to generate denominator.csv. Run atlas_verify.py, verify_wake.py, verify_return.py, summarize_wake.py. For the new-source test run fresh_sources to reproduce the ten inputs, copy fresh-impulses.txt to fresh/impulses.txt, and from fresh/ run ../wake and ../denom with the bundled input files. Run ../denom with base-denom.txt temporarily in place of relax-denom.txt for base-denominator.csv; restore the original input. Run fresh/verify_wake.py and verify_return.py in fresh/, and summarize_fresh.py from here. Results preserved for repository publication; no GitHub write claimed.
