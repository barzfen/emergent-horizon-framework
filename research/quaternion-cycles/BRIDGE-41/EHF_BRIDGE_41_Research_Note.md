# BRIDGE-41 — The graph can mark which receipt is fresh

28 December 2026 | Blind receipt inference, an actual one-bit marker, and false-marker control

## Question

BRIDGE-40 reused four degree-two receipt vertices through ordinary legal graph edits while an observer supplied the label of the active receiver at each committed transaction. Without the active-receiver signal, the graph holds both fresh and stale receipts. Can that signal be obtained from graph relations rather than supplied as an outside label? We first ask whether the previous comparison snapshot alone suffices, then add a minimal graph-local marker and attempt to falsify it.

Use the exact BRIDGE-40 archive: 1,062 one-step feasible transactions from the 25 repaired starts, and 788 committed transactions on the 100 repeated trajectories. These two observation sets overlap and are neither independent nor fresh roots. The paired source/exterior patch X=0..9, receiver patches R=10..17 and T=18..25, and previous calibrated comparison/action remain stipulated. This is a graph-readout test of freshness, not a proof that an observer is fully autonomous.

## 1. First try no marker at all

Read all four receipt paths in the committed 30-vertex/124-edge graph. In the previous comparison and current graph, test each possible designation of the active leg (R and T) independently. Under the ordinary two-edge crossing-orbit rule, require:

* Each path on the hypothesised fresh leg corresponds to an actual deleted crossing incidence under the candidate correspondence.
* Those two relations are the **complete** removed set on the fresh leg, and the inactive leg has no removed incidences (hence also no new incidences, since edge counts are fixed).
* Receiver automorphisms preserve the actual R–T matching. Permit every source bijection satisfying incidence; no hidden source vertex identities or target availability in the score.
* Total crossing-incidence mismatch is four, the cost of one balanced two-edge replacement. No hypothetical last-leg label is preferred.

There is always at least one valid hypothesis (true in this controlled cohort by construction). If exactly one survives, the comparison identifies the fresh leg. If both are compatible, retain the union of the induced action sets: output a definite action only on unanimity.

| Cohort | Unique fresh leg | Both legs compatible | Correct action without supplied leg | Ambiguous | Wrong |
|---|---:|---:|---:|---:|---:|
| 1,062 one-step census | 1,059 | 3 | 988 | 74 | 0 |
| 788 repeated-trial commits | 783 | 5 | 702 | 86 | 0 |

Compared to the supplied-leg baseline (991/1,062 and 707/788 correct), precisely eight observation instances acquire a new ambiguity. The previous calibrated graph and exact deletion constraints identify freshness in almost every tested case, but not universally. Reading both receipts as simultaneously fresh (BRIDGE-40) is different from testing both hypotheses and retaining all valid alternatives.

On the originally visited repeated trajectories, a blind observer stopping at the first ambiguous action would have 658 correct prefix commits and 16 runs reaching all sixteen transitions (versus 707 and 19 with supplied active leg). These are matched prefixes, not a new trajectory sample.

### Exact unresolved two-hypothesis case

Archive row 498, repeated trial 1, transition 7 (zero-based). R is really the fresh leg. With the same two observed comparison endpoints and receipts, two hypotheses remain:

* Assume R fresh — cost four, two center-related matches, original calibrated inverse pair.
* Assume T fresh — cost four, two center-related matches, a different inverse pair induced by swapping hidden vertices 7 and 8.

Both hypotheses satisfy the exact deleted-set conditions for one orbit and matching for the inactive leg. The two possibilities induce distinct actions. A passive blind matcher correctly reports ambiguity. No actual source-carrier interior edge changes.

## 2. The final graph alone cannot tell which transaction occurred last

Construct two valid sequences from the same repaired archive row 498, reusing precisely the same four receipt vertices.

* R transaction: remove (0,10),(1,11), add (6,10),(6,11).
* T transaction: remove (4,25),(5,24), add (6,24),(6,25) (actual T coordinates).

Replay their recorded legal tip rewrites and crossing replacement in R→T order, and in T→R order. Both histories contain four ordinary balanced legal graph edits, remain Hamiltonian with explicit cycles, and end in the **literally identical 30-vertex/124-edge graph** including both receipt path pairs. The fresh leg is T in the first history and R in the second. Even perfect knowledge of the endpoint graph with vertex labels supplied does not suffice to determine the last leg. This is an exact order-history collision (not merely agreement of summary statistics). It establishes why static receipt geometry alone cannot be a universal freshness indicator.

It does not contradict section 1: that method has an adjacent previous calibration snapshot, not just the endpoint graph.

## 3. Actual marker graph with bounded capacity

Add three edges to the prepared receipt subgraph, **without adding vertices**:

* Two fixed crosslinks pairing the two receipt vertices on R with the two receipt vertices on T (same shared centre).
* One ordinary intra-pair marker chord joining the two receipt vertices of whichever receiver is marked fresh.

For the common slot numbering R uses 26,28 and T uses 27,29. The fixed links can be (26,27),(28,29), and the marker chord is either (26,28) or (27,29). The prepared graph has 30 vertices / 127 edges rather than 30 / 124. There is no extra hidden bit label: the one-bit state is the actual position of the chord. Receipt vertices now have degree three (unmarked pair) or degree four (marked pair), while every original core vertex has degree at least seven in the archived states. The decoder identifies the four low-degree receipt vertices, identifies the two degree-four vertices and their actual joining edge, and reads their core receiver neighbours. The active leg is thus a graph-readable relation. The receiver partition is still supplied. No receipt-vertex IDs or external active-leg flag enter the marked readout.

The marker move removes the old intra-pair chord and adds the other one. This is one balanced ordinary edge replacement on four touched receipt vertices, and the two fixed crosslinks make their induced graph connected both before and after. The shared centre maps each pair to itself and the fixed links into one another, so the marker relocation respects the symmetry. All original Hamiltonian cycles remain valid because the marker edges are additional chords; no cycle edge is removed during marker movement. For this particular graph design, with the same four paired receipt vertices and one intra-pair marker edge, the two crosslinks are minimal for a direct balanced marker switch: without a link the touched subgraph is disconnected, and a crosslink orbit has size two under the shared centre. This is not a global minimal-memory theorem for all graph encodings.

The local writing transaction sets the marker to the receipt pair it has just completed, or leaves the chord in place if it is already there. Monitor only committed boundaries as in BRIDGE-40, not a partially written receipt. The writer and transaction boundary still supply the local triggering information; the reader no longer receives a fresh-leg label. No autonomous update or commit detector is assumed.

## 4. Exact replay and matched controls

Apply the actual augmented 127-edge graph to the full archive of legal rewrites. At each intermediate graph state, retain the marker structure while applying the exact ordinary edits. At commit, move the chord if needed.

| Quantity | Repeated-trajectory cohort | One-step census |
|---|---:|---:|
| Committed transactions | 788 | 1,062 |
| Original ordinary base edits | 1,801 | 2,464 |
| Extra ordinary marker switches | 355 | 1,062 (start from opposite marker deliberately) |
| Marker left in place | 433 | 0 |
| Marker reads correct fresh leg | 788 | 1,062 |
| Calibrated correct action | 707 | 991 |
| Ambiguous carrier action | 81 | 71 |
| Unique wrong action | 0 | 0 |

All base and marker moves are legal fixed-size balanced replacements on the augmented graph and retain Hamiltonian certificates and an extended shared centre. No additional vertices and no unbounded memory. Exact signed-turn selection was independently re-evaluated on the augmented full graph at all 1,850 matched committed states: all 5,550 source/R/T selected-generator sets are identical to the corresponding unmarked receipt host (not merely equal in group order). Thus the marker edges are a neutral addition with respect to these selected generators in this cohort. This does not mean the underlying receipt rewrites preserve every selected group across time, and the calibrated matcher is distinct from native selected-algebra dynamics.

The marker restores the exact supplied-leg BRIDGE-40 outcomes, including the five repeated-trajectory cases where freshness was ambiguous without it. It does not resolve the 81 carrier-action ambiguities that were already present with the leg supplied. A marker is not a complete history decoder by itself.

Example (row 498, repeated trial 0, transition 8): the previous marker is R, and the next event writes T. Perform the ordinary source-tip edit removing (7,27),(8,29), adding (7,29),(8,27); then the crossing edit removing (7,24),(8,25), adding (0,25),(1,24); then remove marker chord (26,28) and add (27,29). All three graph states are Hamiltonian on 30 vertices/127 edges. The active leg is read from the actual degree-four pair after the last step. Complete graph states and Hamiltonian cycles are saved.

The order-collision witness of section 2 is also separated by the marker: the two final graphs have the same 124 underlying edges and the same two fixed crosslinks, differing only in which intra-pair marker chord exists. Both last-leg histories are now distinguished by one graph edge. The marker may be viewed as a current-commit flag, not an external clock or a count of elapsed time.

## 5. Can a legal marker move also lie?

At every committed observation, deliberately flip just the intra-pair marker chord to the stale leg. This uses exactly the same ordinary, centre-compatible legal edge substitution as the legitimate move, with a valid Hamiltonian certificate, while all host and receipt edges remain fixed. Read the resulting stale marker and enforce the exact previous-comparison deletion-set condition from section 1.

| Cohort | Flipped marker conflicts with observed transition | Unique wrong action |
|---|---:|---:|
| 1,062 one-step observations | 1,059 | 3 |
| 788 repeated observations | 783 | 5 |

All eight ambiguities from the blind test become uniquely wrong if the marker is legally flipped to the stale leg. In the exact row-498 ambiguity example, moving (26,28) to (27,29) changes only the marker claim; the same actual transition and receipt paths now support the wrong hidden-pair reassignment at cost four. All other flips are rejected as inconsistent. Thus a readable fresh tag can itself drift or lie. The construction removes the need to supply a leg to the reader, but it does not guarantee that arbitrary ordinary moves respect the writer's protocol. The marker's truthfulness is a relationship between the marker, the actual event and the persisted comparison, not just a static bit.

## 6. Implications and next test

The graph can represent **which memory is current** with constant capacity. It may infer freshness from an adjacent previous snapshot in most cases, and an actual marker chord can disambiguate the tested collisions. But the same legal edit can deliberately misreport freshness, and the decoder still uses a previous snapshot and a commit boundary. This is not an emergent autonomous clock, nor evidence for a physical time or measurement law.

Next test a graph-readable *commit phase* (busy versus ready), or a marker-update condition that is coupled to the actual receipt write/transition so it cannot independently flip into the stale state while the writer is meant to preserve history. If no one-edge marker rule suffices, quantify the additional structure required and check a full sequence under ordinary legal moves. Continue to distinguish honest uncertainty, truthful identity and mere agreement.

## Reproducibility

Python 3 standard library. Extract and run:

    python blind41.py
    python marker41.py
    python corrupt41.py
    python verify41.py
    python orders41.py

The independent verifier regenerates receipt-hypothesis correspondences by recursive exact profile equality rather than minimum-cost search. It checks all 1,850 committed observations, all 4,265 underlying graph edits with marker present, 1,417 genuine marker switches in the matched controls, both terminal-order witnesses, every stale-marker ablation and the marker-based readout. It verifies exact graph legality, centre and Hamiltonian certificates on the augmented graphs. Underlying BRIDGE-40 data and comparison scripts are included. No physical analogy scoring is performed.
