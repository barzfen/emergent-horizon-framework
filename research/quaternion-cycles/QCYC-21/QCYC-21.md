# QCYC-21 — A single impulse: movement or momentum?

**Date:** 26 December 2026, Brisbane. **Scope:** finite graph dynamics toy model, no physical particle/momentum claim.

## Motivation

Barz's dream involved a rocket-boosted cane locomotive. The useful analogy is a one-off disturbance that opens a graph path for a defect, followed by unassisted evolution. We distinguish (1) opening a move, (2) forcing an initially genuine handoff, (3) spontaneous continuation after the push. We do not assume a native graph momentum, rocket, energy, physical spatial direction, or hidden force. The prior local degree-comparison question remains open.

## Dynamics and observer

Same proposed QCYC-17–20 dynamics: balanced removal/addition of one or two host edges, total edited endpoints U at most six, connected induced support before and after, Hamiltonian host after. The legal condition is global in part. Ordinary evolution chooses uniformly from the distinct legal resulting labelled graphs, **without** screening for Q8 or the previous defect. To observe the continuous algebra, compute exact selected Q8 groups from the eight-vertex tours with full-host half-turn automorphism and degree-changing turns (QCYC-07/19). An exact carry is an isomorphic group under a role map fixing all common vertices and at most two membership substitutions. Stop the measured trajectory on loss of exact carry; this is an observational stopping rule, not a probability bias. A genuine handoff additionally changes the host up to graph isomorphism, not merely labels.

After the forced first handoff, define a strict onward event: a further genuine handoff introduces a previously unvisited vertex, keeps every newly entered initial-impulse member, and does not reintroduce a member displaced by the impulse. This is a measurable membership-history test, not a metric velocity or spatial direction. For untouched or stationary controls, a new membership means any genuine handoff (strict onward relative to an initial handoff does not apply).

## A. Can ordinary rewiring open a route?

Exhaustive on the original QCYC-19/20 21 prepared host roots:
- 951,759 legal first edits, 621 exact carries. Zero first genuine handoffs on these roots. Of the 621, 586 stationary nonisomorphic carries, 9 stationary isomorphic carries, 26 isomorphic membership changes.
- For all 586 stationary nonisomorphic carrying edits, independently enumerate exact next carrying possibilities. 26 edits across seven of the 21 roots opened at least one genuine handoff, totaling 96 distinct genuine next-move occurrences. (A labelled graph can recur from multiple histories; no independence claim.) A stationary change can therefore open a transport route without explicitly moving the group itself.
- Across the 26 opening states, 944,110 legal next moves, 822 exact carries, 96 genuine handoffs. Under uniform ordinary moves and uniform selection of the 21 source roots, the unconditional probability of the specific stationary-noniso-then-genuine two-step route class is 4.03636e-9 (~1 in 248 million); this is not an upper bound on all routes or proposed dynamics.
- Example root 100: stationary edit remove (0,5),(5,8), add (0,8),(3,4) retains the same eight members and algebra. After it, four of 26,915 legal moves make a genuine handoff. One removes (1,5),(2,4), adds (0,5),(4,8), and replaces member 4 by 5. The original root has no genuine immediate handoff. This is an example of a preparatory disturbance, not a complete native impulse mechanism; the preparatory edit was selected from the qualifying cases.

## B. The impulse test: exact next-move screen

The original roots have no genuine immediate handoff, so use all 26 distinct antecedents of genuine handoffs in the previously independently verified QCYC-19 gated sample traces (source-states.json, original verified traces included). They are conditioned on demonstrated mobility, not independent random preparations. For each antecedent exhaustively enumerate **all** admissible first exact carrying graph edits. The forced impulse cohort is every genuine nonisomorphic membership change (94), not just the previously witnessed moves. Stationary controls are all nonisomorphic stationary carries with the same removed/added edge count and total edited support size as a genuine impulse available at that root (186, across 25 of 26 sources). One source had no matched stationary control. Untouched controls are the 26 antecedents. All enumerated impulses have unique carrying maps; there are no ambiguous follow-on carry graph maps in the output.

| preparation | states | legal next moves | exact carries | genuine next handoffs |
|---|---:|---:|---:|---:|
| untouched | 26 | 1,257,973 | 841 | 94 |
| impulse | 94 | 4,636,494 | 2,868 | 348 |
| stationary edit | 186 | 14,276,452 | 10,284 | 152 |
| total | 306 | 20,170,919 | 13,993 | 594 |

Of the 348 genuine next moves from impulse states:
- 332 reintroduce previously displaced members (return-like), including 94 exact undo moves (one at every impulse state).
- 16 introduce a previously unvisited vertex; 12 meet the strict onward definition, occurring at eight prepared impulse states. The other four visit a new vertex but lose a newly entered initial-impulse member. No return-like move here also introduces a new vertex.
- Equal source weighting (each source chooses its available preparation uniformly, then each legal graph move uniformly): exact one-step carry 0.0626005%, genuine next handoff 0.00846045%, strict onward 0.000120015% (~1 in 833,230), return-like 0.00828506%. These are finite conditional model probabilities, not physical probabilities. For untouched controls genuine next handoff is 0.00855454%; for matched stationary controls 0.00302844% (25 sources). Thus the impulse does not increase average unconditional immediate genuine movement versus untouched sources; the vast majority of genuine returns from impulse states are toward previous membership. The 332/348 raw count is an occurrence fraction, not the equal-source conditional chance. Pairwise source means for genuine movement: 16 of 26 increase, ten decrease. Not a proof of a universal law.

Exact branch witness (branch-witness.json): source 0, impulse replaces 1→10, followed either by exact undo (10→1) or by onward 7→6, retaining 10. The same post-impulse host has 119,021 legal moves, 61 exact carries, four genuine next moves (two strict onward and two return-like). This illustrates competing possibilities, not a particular sampled spontaneous success.

## C. Unassisted trajectories

50,000 seeded trials per source per available preparation arm, maximum 16 accepted ordinary moves, no continued bias toward transport. Select uniformly among the available preparations. For the first ordinary move only, factor the exact uniform graph-choice distribution: select an integer from the count of all legal next graphs, stop if it lies outside the carrying subset, otherwise take that uniformly selected carrying graph. This is equivalent to sampling every legal graph and observing whether carry succeeds (the identity of a failed graph is not needed). On subsequent steps generate raw remove/add proposals uniformly, reject only illegal moves, and observe exact continuation. If multiple carry maps exist choose one uniformly. RNG seed = 21000001 + source*100 + arm. This makes the rare-event simulation efficient without silently accepting only successful moves.

| preparation | trials | carry ≥1 | carry ≥2 | carry ≥4 | genuine handoff ≥1 |
|---|---:|---:|---:|---:|---:|
| untouched | 1,300,000 | 856 | 1 | 0 | 96 |
| impulse | 1,300,000 | 822 | 1 | 0 | 104 |
| stationary | 1,250,000 | 778 | 2 | 0 | 40 |

Of the 104 boosted trajectories making a genuine unassisted handoff, 103 return to previous membership; one new-vertex substitution loses the newly entered member. **Zero strict onward trajectories, zero trajectories with two genuine post-impulse handoffs, zero survivors through four unassisted moves.** The expected number of immediate onward trajectories from exact probability is ~1.56, so zero is not proof of impossibility; exact branch enumeration already exhibits rare onward arcs. The 3.85 million trials are independent random choices conditional on these selected finite sources, not independent randomly created physical defects.

## Interpretation

The first useful result is that a stationary change can unlock mobility. The second is that an initial handoff does not itself produce a persistent native drive: most ordinary edits destroy the carried structure, and surviving genuine follow-up tends to return to previous membership. The analogy is a push opening a route but not maintaining a preferred direction. We need a native reason for subsequent changes to favour persistence without hard-coding a target, e.g. investigate the graph degree-equality blocker and adaptive local comparisons from QCYC-20, then test whether local history can give a forward preference while preserving the group. No momentum, physical spin, velocity law, or particle identity has been demonstrated.

## Verification and reproducibility

- Exact counts based on complete legal enumeration and orbit carry enumeration.
- Independent Python direct tour and isomorphism verification of all 306 preparation states and all 594 genuine next moves, including the two branches in the same exact post state. All 26 stationary opening examples checked under the same legal/carry and nonisomorphic membership criteria. All 243 logged nontrivial trajectories checked move-by-move; rerun with identical seed and expanded logging yields byte-identical simulation.csv. Counts of four or more survival are zero; traces retain all genuine and ≥2-step successful trials.
- Reproduce with C++17 (BMI2), Python 3 (standard library). From this directory:
```sh
python prepare_sources.py
g++ -O3 -mbmi2 -std=c++17 boost.cpp -o boost && ./boost > cohort.csv
g++ -O3 -mbmi2 -std=c++17 post_impulse.cpp -o post_impulse && ./post_impulse > post.csv 2> post.log
g++ -O3 -mbmi2 -std=c++17 simulate.cpp -o simulate && ./simulate 50000 > simulation.csv
g++ -O3 -mbmi2 -std=c++17 opening.cpp -o opening && ./opening > opening.csv
python verify_boost.py
python verify_sim.py
python verify_open.py
```
The note and bundled inputs, outputs, and source are preserved for future repository publication; no GitHub write claimed.
