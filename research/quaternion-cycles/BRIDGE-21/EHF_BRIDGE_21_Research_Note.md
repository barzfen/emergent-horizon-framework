# EHF BRIDGE-21 — Making room without choosing a destination

**27 December 2026 | Finite graph experiment | Working research note**

## Motivation

Barz's furniture-mover analogy distinguishes dismantling an object from temporarily creating additional room to carry it intact. BRIDGE-13 demonstrated the first possibility by unpacking Q8 to C4. BRIDGE-20 demonstrated the second through deliberately selected mixed graph edits. Here the question is whether a graph-structural proposal preference can prepare and carry the original quaternion core without consulting its algebra or choosing a destination.

## Experimental state and controls

Four prepared Q8 starts: BRIDGE-19 norm-one witness initial and final graphs, plus the two BRIDGE-20 genuine recovery endpoints. These are distinct prepared graphs, not independent natural growth samples. Each host has 18 vertices, 70 edges, 24 crossing edges (three at every receiver vertex), a fixed receiver interior, and the same signed comparison matrix T with T-transpose T = I. Thus the four-channel comparison is protected structurally by construction, not emergent from ordinary EHF dynamics.

A candidate move is a balanced graph transaction with connected touched vertices in both the before and after graph. The three locality comparisons are 3 replacements/6 touched, 4/6, and 3/7. Mixed source and crossing changes are allowed; this is not the original separated move rule. A carried frame may stay still or substitute one of its eight roles with either exterior source vertex. The next shared centre must be unique among all zero-, one-, and two-role substitution candidates. Every accepted graph has an exact Hamiltonian cycle certificate.

At every step, enumerate candidates preserving shared centre and T using the exact source-edge orbit and crossing-row repair generators from BRIDGE-20, shuffle, and take the first N valid distinct candidates. Choose according to one of the graph-only preferences below. No candidate's selected algebra, Q8 membership, desired location, future trajectory, or isomorphism class is used to choose a move. Isomorphism and the selected groups are computed after the choice to score it. The candidate proposal procedure is therefore route-blind but deliberately centre/metric-conditioned, not an unconstrained native time-evolution law.

## Structural scores

**Repair pressure p.** For every possible one-role substitution, count asymmetric source-edge orbits under the corresponding candidate centre (m), giving a balanced-replacement lower bound ceil(m/2). Add the exact minimum number of receiver-crossing replacements over all three-link rows satisfying that candidate centre and the fixed signed matrix. Take the minimum over all possible substitutions. This is a lower bound on repair cost, not a guarantee of a connected legal handoff. For selecting a candidate, an immediately available legal role substitution scores zero.

**Degree contrast d.** Count unequal degrees among the four carried opposite pairs, ranging from 0 to 6. No particular inequality or permutation is selected.

**Cycle room c.** Count available undirected eight-vertex closed tours whose halfway point is the centre partner at every vertex. There are exactly 24 possible such tours in the eight-role patch. This graph-only count includes all available tours without testing degree contrast, forming groups or distinguishing quaternion axes.

Policies (lexicographic preferences among the sampled candidates):
- Uniform: first valid candidate, no score.
- Room: minimize repair pressure.
- Contrast: maximize d, then minimize pressure.
- Cycle-room: maximize d, then c, then minimize pressure.
- Saturated-room: maximize min(d,5), then min(c,6), then minimize pressure.
- Open-close: use cycle-room before handoff. After **any** role substitution (not just a genuine one), two following steps preferentially stay on the same support, avoid dropping below the initial degree contrast, and minimize the distance from the initial cycle count. Then resume cycle-room. The initial count supplies a structural reference, not an algebraic target.
- Adaptive-room: saturated-room, with four replacements allowed only when current p > 3, otherwise three; touched-vertex maximum six. No explicit direction or target.

The exploratory first screen used six runs per root, 12 accepted steps, and 12 candidate samples per step (24 runs and 288 steps per case). Subsequent matched-seed comparisons use eight runs per root, 16 steps, 16 samples (32 runs and 512 steps per case); all start from the same four roots. The subsequent variants are exploratory, not a preregistered statistical experiment.

## Observation

**Full** means all four original directly selected source turns, the original eight-element source subgroup, the fixed exact receiver group, and the same signed comparison matrix remain present at a step. **Continuous** means this has held at every step since the Q8 start, not only at the two ends of the handoff. **Genuine handoff** means the carried vertex support changes and the whole graph is nonisomorphic before versus after; pure graph relabels do not count. A Q8 recovery must reach the exact initial group, not merely contain it.


## Results

Across both batches: **600 run instances and 8,736 accepted graph edits**. Matched seeds across policies are comparisons, not independent observations. All trials finished the specified horizon. The following table includes every tested condition; full steps need not be continuous from the start. CG = genuine handoffs with uninterrupted full core. Two-CG = runs with at least two such handoffs.

| Batch | Cap / policy | Runs | Steps | Full steps | Genuine | CG | Two-CG runs | Full horizon runs |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| initial | 3/6/uniform | 24 | 288 | 43 | 0 | 0 | 0 | 0 |
| initial | 3/6/room | 24 | 288 | 22 | 0 | 0 | 0 | 0 |
| initial | 3/6/contrast | 24 | 288 | 68 | 0 | 0 | 0 | 0 |
| initial | 4/6/uniform | 24 | 288 | 37 | 0 | 0 | 0 | 0 |
| initial | 4/6/room | 24 | 288 | 29 | 83 | 0 | 0 | 0 |
| initial | 4/6/contrast | 24 | 288 | 46 | 28 | 0 | 0 | 0 |
| initial | 3/7/uniform | 24 | 288 | 56 | 0 | 0 | 0 | 0 |
| initial | 3/7/room | 24 | 288 | 24 | 20 | 0 | 0 | 0 |
| initial | 3/7/contrast | 24 | 288 | 89 | 6 | 0 | 0 | 0 |
| matched | 3/6/cycle-room | 32 | 512 | 439 | 0 | 0 | 0 | 8 |
| matched | 4/6/cycle-room | 32 | 512 | 457 | 34 | 21 | 6 | 13 |
| matched | 3/7/cycle-room | 32 | 512 | 451 | 0 | 0 | 0 | 11 |
| matched | 4/6/adaptive-room | 32 | 512 | 237 | 170 | 3 | 1 | 0 |
| matched | 4/6/uniform | 32 | 512 | 72 | 3 | 0 | 0 | 0 |
| matched | 4/6/contrast | 32 | 512 | 119 | 119 | 1 | 0 | 0 |
| matched | 3/7/uniform | 32 | 512 | 71 | 0 | 0 | 0 | 0 |
| matched | 3/7/contrast | 32 | 512 | 111 | 12 | 0 | 0 | 0 |
| matched | 4/6/open-close | 32 | 512 | 402 | 22 | 6 | 0 | 6 |
| matched | 3/7/open-close | 32 | 512 | 451 | 0 | 0 | 0 | 11 |
| matched | 4/6/saturated-room | 32 | 512 | 227 | 191 | 3 | 1 | 0 |
| matched | 3/7/saturated-room | 32 | 512 | 184 | 18 | 0 | 0 | 0 |

The pressure-only initial control produces 83 genuine handoffs in 288 steps at 4/6 but zero continuously intact. The matched cycle-room preference at 4/6 gives 457/512 full steps, 34 genuine changes, 33 with a full core at both ends and 21 continuous from the Q8 start; 7 of 32 runs have at least one continuous genuine handoff, 6 have at least two. 13 of 32 retain the original core through all 16 edits. The matched uniform and degree-contrast-only controls give 0 and 1 continuous genuine handoffs respectively. A strong preference for available closed routes therefore helps sustain the original action in this particular prepared, conditioned system.

The stricter 3/6 and 3/7 cycle-room trials preserve the core in 439 and 451 of 512 steps respectively, but no genuine handoffs were found in either. No policy in either batch reconstructed the exact original Q8 after genuine travel. In particular, the two-edit open-close rule did not solve collapse back from the expanded group (6 continuous events, no exact recovery). Thus the persistence/mobility and recovery problems differ.

## Witness A: expansion makes smaller moves possible

Matched saturated-room, root 1, trial 5. An observer recorded the following route, without influencing selection:

| Step | Group order | Degree contrast | Cycle count | Repair pressure | Replacements / touched | Carried opposite pair |
|---:|---:|---:|---:|---:|---|---|
| 0 | 8 | 5 | 5 | 5 | – | (1,8) |
| 1 | 16 | 6 | 5 | 4 | 4/6 | (1,8) |
| 2 | 32 | 6 | 7 | 3 | 2/6 | (1,8) |
| 3 | 32 | 6 | 6 | 3 | **3/6** | **(3,8)** |
| 4 | 32 | 6 | 10 | 2 | 3/6 | (3,8) |
| 5 | 32 | 5 | 6 | 2 | **2/5** | **(0,8)** |

Both handoffs are genuine and arrive at different previously unseen supports. The first removes (1,9), (1,15), (2,8) and adds (2,3), (3,15), (8,9). The second removes (2,8), (3,15) and adds (0,2), (0,15). The latter is a **two-replacement, five-vertex** mixed source/interface transaction, not a separated native move. All four original directly selected turns, all eight original operations, and their exact rank-four receiver comparisons survive every state.

The initial opening needed four replacements; after preparation, smaller transactions really can carry the intact core. This is an existence witness selected by a generic structural preference, not a proof that every graph can move under three replacements/six touched vertices.

## Witness B: the graph reduces its own edit allowance

Matched adaptive-room, root 1, trial 5. The initial steps agree with witness A, but the policy now permits a larger transaction only while pressure exceeds three. The allowed cap changes from four to three without reference to quaternion operations or a destination.

| Step | Order | Pressure after edit | Allowed cap | Actual replacements / touched | Changed role |
|---:|---:|---:|---:|---|---|
| 0 | 8 | 5 | – | – | – |
| 1 | 16 | 4 | 4 | 4/6 | none |
| 2 | 32 | 3 | 4 | 2/6 | none |
| 3 | 16 | 3 | 3 | 3/6 | 1 → 0 |
| 4 | 32 | 3 | 3 | 3/6 | 8 → 1 |

The two handoffs are consecutive, genuine, and reach two new supports: the carried pair changes (1,8) → (0,8) → (0,1). Every original turn and receiver comparison persists. Adaptive-room uses the three-replacement allowance in 339/512 steps and four in 173/512; 170 genuine events occur, but only three continuous events from one run. It is less reliable than the uncapped cycle-room preference; this positive does not justify treating the adaptive threshold as fundamental.

## Verification and limitations

All 25 stored example traces (205 state records, with overlap between shorter and longer examples) passed independent verification in `verify21.py`. The verifier exhaustively enumerates anchored tours, tests centre extensions and direct degree contrast, closes selected groups independently, checks signed incidence on every original operation/basis vector available in the receiver, independently computes cycle counts and repair pressure by raw neighbor combinations, verifies the Hamiltonian certificates and all edit budgets, and uses exact unmarked isomorphism checks. The two witnesses above pass reverse centre uniqueness as well. It confirms the actual source group/turn counts, so a potential receiver operation is not confused with a source operation that is absent.

These are prepared roots, explicitly conditioned on a shared centre and fixed full-rank T. Choosing from multiple locally allowable proposals with a preference is a new experimental dynamics rule, not established native EHF evolution. The score refers to the carried patch and immediate interfaces; Hamiltonicity and centre validation are whole-graph checks. No mass, particle species, spin, quantum behaviour, or physical spatial motion is inferred. Nor is there evidence yet that the expanded group must return to Q8.

Next: compare **which closed tours actually provide structural slack** rather than maximizing their count indiscriminately. Search for a graph-only relaxation rule that allows the expanded structure to return to the original Q8 after movement, without specifying its axes or selecting lucky trajectories; test on fresh roots.

## Reproduction

`walk21.py`, `walk21_controls.py`, `walk21_room.py`, `walk21_saturate.py`, `walk21_relax.py`, and `walk21_adaptive.py` implement the policies. The stored JSON includes all per-trial aggregate outcomes, per-root counts, and the full graph states of the first witness meeting each stated criterion; each walk continues whether or not it finds a witness. Run `bash run21.sh` to reproduce all batches, or `python verify21.py` to check the saved examples. No external Python packages are required. This note and bundle are privately saved; repository publication remains pending.
