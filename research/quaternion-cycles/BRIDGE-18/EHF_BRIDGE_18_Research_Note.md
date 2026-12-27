# EHF BRIDGE-18 — A graph-only exchange search

**Date:** 2026-12-27 (Australia/Brisbane). **Predecessor:** BRIDGE-17.

**Question:** Can closed exchanges be discovered without a quaternion target or preselected destination? Can they recur while the cyclic carrier stays readable, and can ordinary rearrangements then restore Q8?

**Result:** Yes for repeated cyclic-sector handoffs in a prepared graph under a graph-only equal-strength filter; no continuous Q8 reconstruction was observed in the bounded route-blind runs. The key positive witness is three consecutive nonisomorphic six-cycle exchanges, reaching two new supports, retaining the same cyclic action and exact signed link matrix at every state, despite no turn or group being checked in move selection.

## 1. A graph-only proposal, not an algebra oracle

Use the same 10-source / 8-receiver host, 3 cross-neighbours per receiver vertex, fixed receiver internal graph, carried shared half-turn and source-only/interface-only one/two replacements as in BRIDGE-17. Extend proposals with exactly three balanced interface replacements whose changed-edge graph is a simple six-cycle. Require connected touched neighbourhood (six vertices), full Hamiltonicity and a unique consistent shared-centre frame among the old frame and all one-role substitutions. The centre check is graph adjacency, not a quaternion-group check; no destination or turn is selected in advance. It uses a globally supplied patch frame and is therefore a centre-conditioned graph rule, not a fully local emergence law.

Enumeration is efficient: for every possible updated frame with a source-preserving involution, enumerate all old/new receiver row pairs compatible with that involution with total cost three; keep six-edge cycles and unique frame. Independently enumerate all raw triples of source vertices and receiver vertices, assigning the three unordered source pairs to the three receiver rows; each row must have exactly one of its assigned pair present. The resulting complete candidate sets match exactly in every tested seed. Graph-only metric filter, where used, requires TᵀT=cI for c>0 derived from the actual unweighted cross adjacency in the tracked frame; no generator, group, target support or future route enters the filter. Isomorphism, group selection and readout tests are performed only after proposals are generated or moves are chosen.

## 2. Exact one-step candidate screens

Start from 24 independently grown Q8 sources with the previously prepared receiver interfaces (BRIDGE-10), four BRIDGE-16 Q8 endpoints, 12 original BRIDGE-16 sector handoff states, and the BRIDGE-17 same-loop cyclic-only control. Enumerate independently using both methods above. The Q8 starts produce zero 3-edge centre-preserving six-loop proposals. For 12 prepared sectors, find 96 legal genuine three-edge exchanges; all 96 retain their sector group, 48 have rank four and equal positive scalar Gram on both ends, exactly the same T, and at least one fixed selected source/receiver cyclic pair with potential for full Q8 comparison. The other 48 fail the rank criterion. The cyclic-only control has eight genuine exchanges, four rank-four exact cyclic matches, none scalar-Gram or full-Q8-compatible. All 104 saved graph pairs independently verified using all Hamilton tours.

This screen is prepared and not a random frequency estimate.

## 3. Fresh interface masks without quaternion targeting

Use the 12 archived twin-source frames (BRIDGE-14), chosen before examining the new masks. Draw 256 uniform independent three-neighbour representative receiver masks per seed, pair mates by the current source centre; no turn/group test. Enumerate all proposed closed exchanges with the graph-only rule and ordinary legal Hamiltonian certification, count genuine support changes by unmarked isomorphism:

- 3,072 mask proposals; 878 Hamiltonian starts have a closed-loop proposal.
- 6,228 genuine loop handoffs; 1,728 rank four at both ends, 5,986 same embedded group.
- Zero native four-channel cyclic comparison and zero scalar Gram both ends; one scalar-Gram initial mask.

Next use a graph/geometric filter before seeing group: for each source frame generate 128 masks by choosing row norm c among 1,2,3, then sequentially drawing from three-neighbour masks with that squared row norm orthogonal to all prior rows (restart if blocked); pair mates by the centre as usual. This is a specified sequential conditional sample, not uniformly distributed among all scalar matrices. No quaternion-generator queries during mask construction.

- 1,536 scalar starts; 332 with Hamiltonian loop proposals; 2,432 genuine handoffs, all same embedded source group.
- 346 retain scalar Gram and identical T; all have original receiver Q8.
- 178/346 start and end with source identity group (no selected source turn).
- 168/346 start and end with two-orbit C4×C2. All 168 have a common source turn mapping to an element of the generated receiver Q8; 124 have a **directly selected** receiver turn and potential for full Q8 compatibility. The other 44 map only to generated receiver operations, not selected raw turns.
- Independent direct-tour and graph audit confirms stored identity failure, generated-only failure and fresh positive example.

Thus there is a graph-only way to discover useful closed exchanges; a scalar Gram is a powerful geometric filter but does not create a source cyclic generator or guarantee direct receiver selection. Counts are frame/mask/move combinations, not independent real-world probabilities.

## 4. Route-blind recurrent moves

Two policies, each starting from the same prepared graphs, with 24 runs and 20 accepted edits per start, seeded deterministic random choices. Centre-only: choose ordinary move family or cooperative loop family with equal probability, shuffle the graph-legal, unique-centre candidates, accept first Hamiltonian candidate; fallback if family empty. Metric: exactly same proposal distribution and acceptance, additionally require scalar positive Gram at the next graph. Both retain a tracked centre but neither uses group, rank of an algebra, turn readout, destination, isomorphism, or future route in selection. The metric rule is deliberately designed and loop proposals are deliberately available as a separate family, so these are target-blind controlled walks, not an emergent physical update law.

Four Q8 endpoints from the two prior explicit routes and first prepared sector witness of each of four distinct source cases, with both policies. 384 runs, 7,680 accepted edits. No stopping on group loss.

| Starting cohort / policy | Runs | Genuine handoff edits | Runs with genuine handoff | At least two genuine handoffs | At least two previously unseen supports | Q8 restored/born on changed support |
|---|---:|---:|---:|---:|---:|---:|
| Q8 / centre | 96 | 40 | 13 | 11 | 9 | 0 |
| Q8 / metric | 96 | 16 | 10 | 4 | 3 | 0 |
| sector / centre | 96 | 212 | 72 | 48 | 36 | 1 |
| sector / metric | 96 | 176 | 67 | 41 | 32 | 9 |

Metric keeps rank four by construction and positive scalar Gram in all 3,840 accepted states. Centre-only rank four in 983/1,920 Q8-start states and 1,029/1,920 sector-start states. No strict continuous full-Q8-compatible reconstruction from Q8 starts, and no strict birth from sectors: for birth require genuine different support, a Q8 endpoint, same T, common directly selected source/receiver cyclic turn throughout and full prospective Q8 group match. All ten sector Q8-birth runs lose this strict continuity at some point. This negative result is essential, not evidence of a universal impossibility.

### A positive recurrent cyclic-carrier witness

The first metric-sector run with at least two previously unseen support changes (source seed 8, replicate 3, three accepted edits) makes **three consecutive genuine nonisomorphic three-edge loop handoffs**. All states remain exact same two-orbit C4×C2 and same receiver group. Same T, same graph-selected p=(6,7,4,5,3,2,1,0), r=(4,5,7,6,1,0,2,3) and inverse pair match every step. No such match was enforced by the walk. Roles:
```
0 1 2 3 4 5 6 7
9 1 2 3 4 5 6 7
0 1 2 3 4 5 6 7
0 9 2 3 4 5 6 7
```
The second handoff returns to the initial support but not the immediately preceding graph; the third reaches another new support. The first and third count as previously unseen support sets. This is repeated coherent transport, not directional momentum.

| Edit | Remove | Add |
|---|---|---|
| 1 | 0–17, 9–12, 9–16 | 0–12, 8–16, 8–17 |
| 2 | 0–12, 9–13, 9–17 | 0–17, 8–12, 8–13 |
| 3 | 1–12, 8–16, 8–17 | 1–17, 9–12, 9–16 |

All direct source/receiver turns, old/new unique centre, exact signed matrix, legal six-edge loop and full Hamiltonian certificate verified independently. The centre-only example makes two genuine successive handoffs to new support but loses T and exact cyclic comparison at first move. The metric Q8-birth example starts with a coherent loop at edit 1 then loses selected source turns at edit 2; Q8 only returns at edit 19, with T unchanged but no continuous common turn. These contrasting paths are stored in audit18.json.

## 5. Implications

The bottleneck is not discovering a loop or even keeping the geometric link scaling. It is maintaining the *graph-selected nontrivial operation* through ordinary rearrangements, while also allowing eventual Q8 recovery. The repeated cyclic-sector carrier witness is a small advance beyond BRIDGE-16's hand-guided path. A reasonable next test is whether a graph-only comparison of local degree contrasts (without naming or testing a quaternion group in move selection) predicts the disappearance of a carrier turn, and whether it improves continuous recovery without freezing movement. Autonomy of the underlying physics, directional momentum and particle identity remain unproved.

## Reproduction
Run `bash run.sh` (standard Python 3). loop18.py enumerates all loop neighbours by both graph-only methods; fresh18.py and metricfresh18.py give the paired mask experiments; walk18.py executes bounded route-blind histories; audit18.py independently checks all saved candidate pairs and example paths, including all direct Hamilton tours/source operation groups. The JSON outputs preserve exact counts and full traces. The first Q8-start run was completed before adding sector-birth counters; the same seeded walks in the final script reproduce its primary counts and add zero-valued birth fields.
