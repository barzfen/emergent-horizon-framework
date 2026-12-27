# EHF BRIDGE-24 — The receiver remembers the algebra, not the shape

**27 December 2026 | Finite graph experiment | Working research note**

## The question

BRIDGE-23 obtained repeated Q8 travel and recovery by keeping a role-relative chord mask and degree-equality pattern from the starting state. This requires a reference outside the evolving graph. Can the current graph provide the reference instead?

We distinguish two questions:

1. Can the fixed receiver and its existing crossing connections uniquely encode the original source's detailed resting shape?
2. Can they supply enough information to recover its algebra, even when the original source shape is not restored?

The first answer is **no in this ensemble**. The second is **yes in the prepared, receiver-guided model**.

## Exact receiver-view ambiguity

Take the 4 prepared old roots and 24 archived BRIDGE-10 growth shapes re-embedded into the common receiver in BRIDGE-23. The graph has an eight-vertex fixed receiver and a ten-vertex source region, with eight carried source roles and two exterior source vertices. For every source vertex, read the signed differences of its adjacency to each of the receiver's four opposite pairs. In the norm-one signed interface, the eight supported vertices have distinct signed unit vectors and the two exterior vertices have zero vectors.

Identify source roles by these signed receiver-neighbour profiles, not their absolute vertex IDs. Canonicalize the two indistinguishable exterior vertices by taking the lexicographically smaller complete crossing-adjacency record under their swap. Compare that full crossing record, not merely the signed projection. The receiver internal graph is fixed.

The 28 roots exhibit 24 distinct role-relative source chord/equality signatures, but only **four** complete receiver/crossing views. The four groups have respectively 2, 2, 9, and 15 roots and 2, 2, 8, and 13 distinct source signatures. Even providing the total number of source edges leaves 19 view groups, eight containing multiple signatures. As an explicit witness, old roots 0 and 3 have identical receiver and entire crossing view (up to swapping the two exterior vertices), each has 32 source edges, and their full 18-vertex graphs are nonisomorphic. Their source degree-equality pattern is identical, but their induced carried-source chord masks differ. Thus an observer restricted to this receiver view cannot uniquely recover the initial shape across these preparations. This does not rule out a richer measurement involving source-internal edges or additional dynamic records.

## Replace the stored start template with a present graph comparison

Retain BRIDGE-23's precise proposal family: balanced mixed edge replacements, at most six touched vertices, connected touched subgraphs on both sides of every edit, Hamiltonian certificate, unique carried centre within the frame-neighbourhood check, fixed norm-one signed matrix T, same shared half-turn and three crossing edges per receiver vertex. Receiver internal edges are fixed. The source may move by a one-role substitution. The frame and graph partition are supplied model structure, not a derived EHF law.

At each candidate graph, derive the source-to-receiver correspondence **from its current crossing edges**. A source vertex with positive difference in the j-th receiver pair matches its first endpoint; a negative difference matches the second. No initial source chord mask, degree equality profile, group order, generator list or destination is consulted by the policy.

Each halfway-partner Hamiltonian tour within a carried eight-vertex patch supplies an inverse pair of two-step permutation turns. There are 24 undirected candidate tours and six possible inverse-turn sectors. Multiple distinct tours can supply the same inverse-turn sector. A turn is eligible if at least one such tour exists in the induced patch and each of its two-step degree comparisons is unequal. Form the receiver's currently eligible sectors and express them in the matched source coordinates. Compare with currently eligible source sectors.

The policy does **not** compute a group closure:
- Missing sectors = receiver-permitted sectors not currently permitted in the source.
- Extra sectors = source-permitted sectors not currently permitted in the receiver.
- For preparation, minimize the sum, over currently receiver-permitted sectors, of the minimum number of missing source chords over the tours that would supply that sector. Then minimize the number of required unequal degree comparisons that have become equal, prefer up to six available raw tours, and minimize repair pressure (zero for immediate handoff).
- For settling, minimize missing sectors, then extra sectors, then missing-chord and lost-inequality scores, then BRIDGE-22's local geometric tie-breaker.
- After every handoff, use stationary settling until the two eligible sector sets coincide. Then restart preparation. There is no edit-count timer.
- The settle-only control uses the same receiver rest/settling rule, but ordinary saturated-room preparation from BRIDGE-22. This separates the effects of the rest trigger and the preparation preference.

Candidate sample K=32 for both phases, balanced stationary one/two-edge proposals, the same matched seed ranges and horizons as BRIDGE-23. The original source group and source shape are read only by observer statistics. The policy is receiver-guided rather than target-support-guided; the receiver is deliberately prepared to carry Q8 and remains fixed.

## Why the current comparison can certify algebraic identity

Given the shared half-turn and full-rank signed crossing matrix, the eight signed crossing profiles are unique and the two exterior profiles vanish. Any automorphism extending the fixed receiver half-turn must exchange each supported profile with its opposite. Consequently the square of every selected source turn is the carried half-turn. The same correspondence relates eligible source and receiver two-step turns. Conjugating by the signed-profile bijection translates them into one common coordinate system.

Matching the two complete eligible inverse-turn sets therefore matches the generated permutation groups, not just their orders. In these preparations the receiver's eligible set is the same four turns throughout and generates eight operations; the transported group at a match is precisely the original Q8. The result is not a proof of spontaneous self-memory: the fixed receiver supplies a structural reference and the comparison objective is an introduced policy. Unlike BRIDGE-23, it requires no initial-source snapshot. The degree/tour test is a graph-side rule; this is not an algebra-free dynamical derivation because the chosen comparison specifically protects the receiver-permitted sectors.

## Results

112 run instances, 3,200 legal accepted edits, all specified horizons completed.

| Cohort / rule | Runs | Full-core steps / edits | Rest triggers (exact original) | Triggers matching original shape | Strict cycles | Runs with strict cycle | Runs with consecutive strict cycles ≥2 | Full-horizon core continuity |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Old / receiver settle-only | 32 | 896 / 1024 | 27 / 27 | 1 | 1 | 1 | 0 | 5 |
| Old / receiver preparation & settling | 32 | 1024 / 1024 | 19 / 19 | 1 | 12 | 6 | 3 | 32 |
| Re-embedded / receiver preparation & settling | 48 | 1147 / 1152 | 115 / 115 | 20 | 51 | 27 | 10 | 45 |

All 134 receiver-guided rest triggers match the original Q8 and its original directly selected turns. Only 21 of those triggers recover the complete initial chord/equality signature; **113 recover the same algebra without recovering the initial shape**. The settle-only control adds 27/27 correct triggers but only one strict cycle. This is evidence that the graph-side reference is adequate for identifying restoration, while the preparation preference helps make continuously persistent motion possible.

For comparison, the stored-source-memory policy in BRIDGE-23 produced 17 strict cycles in 8/32 old runs (two runs with consecutive streaks of three), and 7 strict cycles in 6/48 re-embedded runs (zero consecutive strict streaks of two). Receiver guidance yields fewer strict cycles on the old cohort (12 vs 17) and many more on the re-embedded cohort (51 vs 7): 10/48 runs now show consecutive strict cycles and 11/48 complete at least two strict cycles at previously unoccupied rest supports. Full-horizon core continuity rises from 35/48 to 45/48 in the latter cohort. All these are prepared/conditioned cohorts, not unfiltered ordinary-rule or autonomous particle tests.

All 32 old-run receiver-guided traces end settling, while 24/48 re-embedded traces end settling. Some preparations retain Q8 inside larger groups without returning to exact Q8 within the horizon. Thus persistence is much more reliable than repeated motion and exact recovery in every trial.

## A strong witness from the re-embedded cohort

Root 0, trial 1, seed base 22510000. All 24 edits preserve all eight original Q8 operations, four directly selected original turns, rank four and the fixed receiver group. Seven moving recoveries, six strict cycles (five to previously unoccupied rest supports), and a final streak of four strict cycles.

| Handoff edit | Rest edit | Recovered source pair change | Strict? | New support? |
|---:|---:|---|---|---|
| 3 | 6 | (6,7) → (9,7) | Yes | Yes |
| 7 | 8 | (4,5) → (4,6) | Yes | Yes |
| 9 | 10 | (9,7) → (8,7) | No: isomorphic rest endpoints | Yes, but excluded from strict new-support count |
| 12 | 14 | (8,7) → (9,7) | Yes | Previously occupied |
| 15 | 17 | (4,6) → (5,6) | Yes | Yes |
| 18 | 19 | (9,7) → (9,8) | Yes | Yes |
| 20 | 21 | (9,8) → (7,8) | Yes | Yes |

The eight distinct graph-side states at the initial and seven rest events have the same exact algebra, but none of the seven later rest events matches the original chord/equality signature. The strict count excludes the isomorphic endpoint at edit 10 even though the actual handoff is genuine, and resets the consecutive streak. A further genuine handoff occurs at edit 22 and remains expanded at edit 24. The old cohort also has a four-consecutive-cycle witness (root 1 trial 7).

## Verification and reproduction

- `receiver24.py`: runs receiver-only comparison and settle-only control with full trace exports. `comparison` derives correspondence from current crossing profiles; no reference to the stored start state in choice functions. The observer records initial shape match separately.
- `audit24.py`: reconstructs source support from the current signed profiles, independently enumerates physically anchored tours using opposite-pair permutations, confirms missing/extra counts and all rest triggers on 3,312 stored states, checks 17 saved witness traces with the inherited exact graph verifier, and computes the receiver-view collision census.
- `verify24.py`: independently checks all 112 histories, all graph Hamiltonian certificates, graph-edge counts, connected touched subsets, centre symmetry, receiver edge/degree conditions, eligible-turn closure, all strict-cycle counts, and recovers the exact strongest case in each arm by deterministic candidate-choice replay. The inherited verifier separately checks pressure, unique centre, interface matrix and receiver comparisons on saved witness examples.
- Files `collision24.json`, `verification24.json`, `verified24-*.json`, `receiver24-*.json` record complete evidence. Run from the bundle directory with Python 3 and the same dependency used in BRIDGE-23 (NetworkX). Commands:

```sh
python receiver24.py receiver old 8 32 22406000
python receiver24.py receiver fresh 2 24 22510000
python receiver24.py receiver-settle-only old 8 32 22406000
python audit24.py
python verify24.py
```

## Interpretation and next experiment

The interesting distinction is between remembering the exact physical arrangement and preserving a relational identity. Two graph structures may implement the same algebra. In the fixed receiver model, the algebra is remembered by its *comparison with another part of the graph*, rather than by a separately stored starting picture.

This is not a demonstration of particles, quantum fields, spin, or native unconditioned EHF dynamics. In particular, the receiver is a prepared, protected reference. Next remove that privilege: let receiver-internal edges evolve as well as source-internal edges, first with matched local constraints, then weaken the fixed comparison matrix. Test whether reciprocal graph-side agreement can retain the original algebra, restore it after perturbation, or merely make both patches drift together into a different algebra. Compare against a fixed receiver and a shuffled/decoupled reference.
