# EHF BRIDGE-22 — Make room, move, and settle

**27 December 2026 | Finite graph experiment | Working research note**

## Question

BRIDGE-21 showed genuine movement with all four original selected turns and the original eight-element quaternion group present continuously, but no exact return to Q8 after motion. The independent Muse audit found that a degree-balance criterion can help preserve the original Q8; the overlap criterion can instead replace the algebra with a different Q8 and fool an existence-only tracker. Can smaller graph edits settle an expanded moving core back to the original Q8, without a selected destination or group oracle?

The model is the prepared 18-vertex BRIDGE host with 70 edges, 24 crossing edges, three crossing edges per receiver vertex, fixed receiver interior, shared half-turn and unchanged norm-one signed matrix T. The centre and T are explicitly conditioned, so full-rank comparison is protected by construction; ordinary unconstrained EHF dynamics are not being simulated. Balanced mixed source/interface transactions must preserve Hamiltonicity and induce a connected touched subgraph before and after, with at most six touched vertices. A one-role substitution changes one carried source role to an exterior source vertex. Uniqueness of the next centre is checked among zero-, one- and two-role substitutions. No graph's isomorphism class or group is used to choose the moves.

## Exact constraint: why a one-edge move cannot carry the intact comparison

**Theorem (for this fixed-receiver, fixed-T model).** Let c be the number of nonzero entries in the moving signed column in one representative row of each receiver pair. A genuinely nonisomorphic one-role handoff requires at least c+1 balanced replacements.

Let u depart, v enter and p remain its partner. The old source centre swaps u,p and fixes v; the new centre swaps v,p and fixes u. For each nonzero entry of the moving signed column, u has one incidence with the corresponding receiver pair before the move and zero or two afterward; v has zero or two before and one afterward. There must be at least two cross-edge toggles per active pair. If exactly c replacements are made in total, there are only these 2c toggles, so the fixed individual receiver degrees force each toggle of u to be paired with the opposite toggle of v in the same receiver row. This is precisely the swap of the two source labels in crossing edges. Zero-entry receiver pairs are unchanged and both source labels agree there, by the old and new centre pairing.

The source interior is unchanged and invariant under both old/new half-turns. Their product is a 3-cycle on u,v,p fixing every other source vertex. In an undirected graph a supported 3-cycle forces identical external neighborhoods for the three vertices, and either all or none of the three edges inside the triple. Therefore the source graph also admits the transposition u↔v. The entire before/after coupled graph is then just a relabelling by that transposition, contradicting genuine graph change. Fewer than c replacements fail even the crossing count.

`bound22.py` independently enumerates the binary incidence patterns on u,v,p and a receiver pair. For each nonzero sign, there are four minimum-toggle patterns, two with the same individual receiver degrees, and both are label swaps. Both zero-sign minimum patterns are also label-swap invariant.

For norm-one T, c=1. **Two is the exact minimum**, achieved by BRIDGE-21's saturated-room witness (vertex 3→0 with partner 8): remove (2,8),(3,15), add (0,2),(0,15). This theorem is not a transport obstruction for uncoupled n=10 graphs, changing T, rank-only preservation, or other move models.

**Stationary corollary.** With carried support, centre and T fixed, a one-replacement edit can remove and add only edges individually fixed by the centre: opposite-pair edges or edges between fixed spectators. Neither changes the raw halfway-partner eight-tour count, because opposite partners are four positions apart in every such tour. Degrees and the directly selected turns can still change. Thus single-edge moves can assist stability/settling but cannot open raw cycle room or accomplish genuine readout-preserving travel on their own.

## Part I — exact settling opportunity test

From the stored BRIDGE-21 example traces, deduplicate every full-continuity genuine handoff endpoint: eight distinct post-handoff states. This is a conditioned diagnostic set, not a representative sample of all prior runs. Enumerate every legal stationary one- or two-edge transaction with the same centre, fixed T and unique frame, then label after the fact.

| Replacements | Legal | Full original core retained | Exact Q8 restored |
|---|---:|---:|---:|
| 1 | 27 | 18 | 0 |
| 2 | 655 | 370 | 2 |

All single-edge moves preserve raw tour count as predicted. Two post-handoff states each have one direct continuous exact-Q8 recovery via a two-replacement stationary transaction. This establishes local opportunity but does not show that a graph-only rule selects the recovery.

## Part II — graph-only settling policies

After a genuine recorded handoff, sample up to 32 distinct legal stationary candidates on the new patch, divided equally between one- and two-replacement pools (top up if one pool is exhausted). The one-edge controls only use k=1. Use the first valid random candidate for uniform; all other policies rank without seeing the exact group label.

Definitions:
- **Raw cycle count**: number of available undirected centre-compatible eight-tours (out of 24).
- **Degree-valid cycle count**: raw tours that satisfy the full-host degree-change test at every two-step move. This is a graph count, not group closure or a list of designated quaternion axes.
- **Unlabelled pair-degree signature**: sorted degrees of the four paired vertices, and number of unequal comparisons (contrast).
- **Degree balance**: lexicographically prefer minimum touched degree >5, smaller maximum degree difference of removed-edge endpoints, more common neighbors for the added edges, and smaller replacement count. This is an independently defined adaptation of Muse's degree/overlap clues, not the supplied trained classifier.
- **Signature**: minimize absolute raw tour count difference from the initial pre-travel graph; then absolute contrast difference; then L1 distance between sorted pair-degree signatures; then degree balance.
- **Slack**: minimize degree-valid count difference first, then signature terms.
- **Slack-degree**: first avoid dropping below initial contrast, then minimize degree-valid count difference, then degree balance, raw count difference and sorted degree distance.

The only memory is a graph-level count/degree reference measured at the original starting state. No exact old edges, target support, quaternion elements, group order or preferred receiver operations are given to the policy. The observer independently tracks all original turns and group containment. Twelve runs per post-handoff state, eight steps or until no legal edit remains. Full-core counts are step observations, not independent samples; recovery means at least one exact return while continuous from the start of the recorded travel prefix.

| Stationary allowance / policy | Accepted edits | Full-core steps | Continuous recovery runs / 96 | Any exact recovery runs / 96 |
|---|---:|---:|---:|---:|
| 1/uniform | 576 | 335 | 0 | 0 |
| 1/degree | 576 | 467 | 0 | 0 |
| 1/slack | 576 | 192 | 0 | 0 |
| 2/uniform | 768 | 303 | 2 | 3 |
| 2/degree | 768 | 549 | 0 | 0 |
| 2/signature | 768 | 157 | 17 | 28 |
| 2/slack | 768 | 176 | 6 | 10 |
| 2/slack-degree | 768 | 358 | 0 | 0 |

The one-edge groups each stalled in 24 runs (two of eight starting states had no legal single-edge option), so their accepted step denominator is 576 rather than 768. Degree balance increases full-core steps but does not restore exact Q8 in these sampled walks. The structural signature restores exact original Q8 continuously in 17/96 post-handoff walks, versus 2/96 uniform, but loses the original group more often over the whole settling window (157 full-core steps versus 549 under degree balance). Counts do not identify the algebra. These are correlated prepared snapshots, not a universal success probability.

## Part III — full route-blind test

Start from all four original BRIDGE-21 prepared Q8 roots. During travel use cycle-room (4/6) or adaptive-room (four replacements only when pressure >3, otherwise three; saturated contrast/tour scores). Sample 16 valid travel proposals per step. After any carried role substitution, even a pure relabelling, switch for eight steps to stationary settling with a pool of one/two-edge transactions. No group or isomorphism test is consulted for the switch. Then resume travel. Eight runs per root, 24 steps per run. The matched adaptive batch uses the original BRIDGE-21 seeds; the fresh batch offsets them by 10,000. K=128 is the expanded settling sample.

Success demands at least one genuine handoff, all original operations continuously readable, exact original Q8 selected again on new support, and the final graph nonisomorphic to the start. All runs continue after success; no Q8-based stopping rule.

| Travel / settling policy | Seed | Runs | Accepted | Full-core steps | Genuine handoffs | Continuous genuine | Full recovery runs |
|---|---:|---:|---:|---:|---:|---:|---:|
| adaptive, K=32 / signature | 22406000 | 32 | 768 | 187 | 44 | 1 | 1 |
| adaptive, K=32 / signature | 22416000 | 32 | 768 | 155 | 26 | 1 | 0 |
| adaptive, K=32 / uniform | 22406000 | 32 | 768 | 234 | 42 | 1 | 0 |
| adaptive, K=128 / signature | 22406000 | 32 | 768 | 174 | 41 | 1 | 1 |
| cycle-room, K=32 / slack | 22070000 | 32 | 768 | 454 | 25 | 6 | 0 |
| cycle-room, K=32 / slack-degree | 22070000 | 32 | 768 | 444 | 24 | 6 | 0 |

Totals: 768 conditioned settling run instances and 5,568 accepted settling edits; 192 complete-route run instances and 4,608 additional accepted edits. None of the complete-route runs retained the original core through the entire 24-step horizon. One matched-seed adaptive signature trajectory restores exact Q8; it is reproduced when the settling candidate pool is enlarged to 128. This is one distinct success, not two independent ones. The fresh 32-run batch and matched uniform control have no complete successes. The complete cycle is possible without an algebra oracle, but not yet reliable.

## The exact four-edit witness

Adaptive-room, root 1, trial 5, matched seed base 22406000. All choices replay deterministically.

| Step | Group order | Raw tours | Degree-valid tours | Pressure | Replacements / touched | Role pair |
|---:|---:|---:|---:|---:|---|---|
| 0 | 8 | 5 | 4 | 5 | — | (1,8) |
| 1 | 16 | 5 | 5 | 4 | 4/6 | (1,8) |
| 2 | 32 | 7 | 7 | 3 | 2/6 | (1,8) |
| 3 | 16 | 7 | 6 | 3 | 3/6 | (0,8) |
| 4 | 8 | 5 | 4 | 4 | 2/5 | (0,8) |

Genuine step 3 removes (0,1), (0,4), (1,15) and adds (0,15), (1,4), (3,8). The final relaxation removes (0,7), (6,8) and adds (0,1), (1,8). Raw/degree-valid tour counts and contrast return to their initial values; sorted pair degrees are close but not identical: (8,9,10,10) becomes (8,8,10,11). Pressure increases from three to four. The graph is not merely the original shape relabelled.

All four initial selected turns, all eight original group operations and the same rank-four signed comparison remain available continuously. The K=32 policy chooses the unique best-scoring graph among its 32 sampled candidates. K=128 samples the entire legal pool of 84 states and selects the identical unique best graph. The score is (0, 0, 2, (0, 4, -5, 2)): raw-tour difference zero, contrast difference zero, sorted pair-degree L1 difference two, followed by degree-balance tie-breakers. No algebra is consulted by the selection policy.

## Verification

verify22.py independently checks every stored positive trace: exhaustive anchored tours, original selected turns and group closure, full graph centre symmetry, fixed signed incidence and rank, Hamiltonian certificate, exact edge changes, induced touched-set connectivity, and unmarked isomorphism. It independently checks raw and degree-valid tour counts and degree signatures, and verifies adaptive allowances. All 12 stored traces (96 state records, overlapping prefixes included) passed. Both complete-witness runs were replayed from the seed, verifying the actual chosen graphs and scores. The complete witness also passes reverse centre uniqueness.

## Interpretation and next step

A graph preference makes additional algebraic room, a smaller transaction moves the intact core, and a graph signature preference settles it back to exact original Q8. Single-edge degree balance can aid persistence but alone cannot produce genuine fixed-T movement. Returning a structural signature and maintaining stability are distinct preferences. Next, test a graph-only trigger for recognizing that settling is complete and switching to persistence or another preparation phase without inspecting Q8. Test repeated complete cycles on new roots and fresh seeds.

These are prepared, frame-tracked, centre/T-conditioned graphs with deliberately introduced proposal preferences. No physical particle species, charge, spin, spacetime or quantum dynamics is established.

## Reproduction

Run bound22.py for the local incidence check, settle22.py for the census and conditioned walks, then the commands in run22.sh for complete-route cases. Run verify22.py to independently check the archived states and replay the recorded candidate choices. Standard Python only. Repository publication remains pending.
