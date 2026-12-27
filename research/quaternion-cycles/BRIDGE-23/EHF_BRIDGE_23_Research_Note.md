# EHF BRIDGE-23 — When the graph knows it has settled

**27 December 2026 | Finite graph experiment | Working research note**

## Question and model

BRIDGE-22 found a rare complete make-room, move, settle trajectory using a graph-only structural signature. Can the graph decide when to stop settling and begin another movement cycle? Can it repeatedly recover the **same** original Q8 without a group-labelled stopping criterion or a chosen destination?

We retain the previous prepared 18-vertex centre- and metric-conditioned graph model: ten source-region vertices (eight carried roles), fixed eight-vertex receiver, shared half-turn Z, fixed norm-one signed comparison matrix T, and three crossing edges per receiver vertex. All balanced mixed source/interface edits must be Hamiltonian and induce connected touched subgraphs before and after, touching at most six vertices. Candidate frames are stationary or one-role substitutions, with unique shared centre checked against up to two-role alternatives. These are explicitly introduced model conditions, not ordinary unconstrained EHF evolution.

Two root cohorts:
- Four BRIDGE-19/20 prepared Q8 states from BRIDGE-22, fixed 70 edges.
- Twenty-four archived distinct grown source patch shapes from BRIDGE-10, re-embedded deterministically into the same norm-one receiver, first qualifying signed-frame orientation and crossing mask. All 24 embedded successfully. Source edge counts vary between 18 and 35 and are held constant in each walk. Exactly one raw source graph is isomorphic to a source in the four-root control, so 23 are structurally distinct from those controls. These are additional prepared graphs from an archived growth experiment, not unconditioned fresh growth.

## Phase switching

At each state, the policy is either preparing/travelling or settling. In preparation, use three replacements when repair-pressure lower bound is at most three, otherwise four; select among a shuffled sample of legal candidates. After **any** carried-role substitution, switch to stationary settling using up to 32 distinct candidates (balanced one/two-edge pools, topped up if needed). The only condition for switching back to preparation is a structural rest test, not a timer. If no valid move or rest match is found, the run can stall or end still settling. No original permutation, group order, graph isomorphism or desired vertex support is used in choices. The observer computes those separately.

Structural references measured at the starting graph:
1. Number of available raw halfway-partner tours in carried patch.
2. Number satisfying the degree-change test along each tour's two-step move.
3. Degree contrast among the four opposite pairs, and the sorted pair-degree multiset.
4. For the stronger memory rules only: the induced patch's **role-relative chord mask** and the equality pattern among the four pair degrees. These retain information about a carried object's initial local structure, not its absolute vertex IDs, destination, quaternion generators or group closure.

Rest triggers:
- **Counts:** raw count, degree-valid count and contrast equal their start values.
- **Bounded:** counts plus sorted pair-degree L1 distance ≤2.
- **Shape:** exact role-relative chord mask and pair-degree equality pattern match the starting reference.

The counts/bounded variants settle using BRIDGE-22's signature preference. Shape uses lexicographic preference for small chord-mask Hamming distance, equality-pattern distance, sorted degree distance, and the local degree-balance tie-breaker. These are distinct from hard Q8 preservation.

Preparation variants:
- Counts, bounded and shape initially use BRIDGE-22 saturated adaptive-room (contrast capped at five, raw tours capped at six, then lower repair pressure or immediate legal handoff).
- **Memory:** first minimize the number of initial patch chords missing, then the number of initially unequal pair-degree comparisons lost; then prefer additional raw tours up to two more than the resting count, then lower repair pressure or immediate handoff. Settle and trigger by shape. This is deliberate structural memory, a graph-only sufficient preference for preserving the original skeleton, rather than a claim of spontaneous memory in native EHF.
- **Tourmemory:** instead of counting missing initial chords, count missing entire initial raw halfway-partner tours; minimize lost unequal comparisons, then repair pressure and finally saturated raw-tour availability. Same shape settling and trigger.

Initial comparisons use a 16-candidate travel sample; stronger memory and matched controls use 32. The candidate count comparison is explicit. Settling sample is 32 in all arms. Old roots: eight trials per root, 32 edits. Re-embedded cohort: two trials per root, 24 edits, matched seeds across policies. The audit reruns the memory control to record consecutive-cycle streaks; identical original statistics confirm that measurement did not alter selection. For the re-embedded cohort, bounded-memory exact Hamiltonian search used a capped cache and necessary residual-degree pruning, which do not approximate legality.

## Why the shape trigger is an exact graph-side identity certificate here

Write the crossing incidence matrix as C. With the fixed receiver half-turn, the receiver's signed projection of the crossing-neighbor column for each carried source role is one of the signed columns ±T_j, because the known source half-turn is a graph automorphism. Every exterior source vertex has zero signed projection. Since T has rank four, its four columns are nonzero and linearly independent, so all eight signed columns are distinct.

Any source turn chosen by the full degree-and-tour selector must square to an automorphism extending the fixed receiver half-turn. That automorphism must send a carried source column to its opposite signed projection; uniqueness of these eight projected columns forces it to swap exactly the same four partners Z. Consequently every selected turn has the same square Z in this conditioned model. Its available tours depend entirely on the graph's role-relative induced chords, and its degree-change condition depends entirely on the six pair-degree equality comparisons. If both structural descriptors match the initial state exactly, the full selected turn set and generated source group match exactly as well.

A related sufficient persistence condition is retaining every initial raw halfway-partner tour and every initially unequal pair-degree comparison. This ensures all previously selected centre-compatible turns remain available even if more turns become available. Memory and tourmemory are structural preferences towards this condition, not an explicit test of the group or a guarantee that every proposed edit preserves it. This explains both the superior precision of the shape trigger and the relatively engineered nature of the stronger policy. It does not derive such a graph memory from EHF's primitive growth law.

## Observer definitions

A **genuine handoff** changes the carried support and has nonisomorphic whole before/after graphs. A **moving recovery** includes such a genuine handoff, retains all original selected turns and Q8 operations continuously from initial state, returns to the exact initial Q8 at the rest trigger, and has changed support from the cycle start. A **strict complete cycle** additionally requires the whole graph at its endpoint to be nonisomorphic to the graph at the previous rest/initial state. A new-support strict cycle reaches a support not occupied at a previous rest state. Consecutive strict means no failed, false, isomorphic-endpoint, or relabelling-only rest trigger between them. Returns are not counted as new support even when endpoints are nonisomorphic. All counts are observer labels; the policy never consults them.

## Results

336 run instances, 9,600 accepted edits across the nine distinct conditions below. Repeated audit/replay runs are not counted twice. All runs completed their specified horizon.

| Cohort / policy | Travel K | Runs | Full steps / accepted | Rest triggers | Exact original Q8 triggers | Strict cycles | Runs with strict cycle | Runs full horizon |
|---|---:|---:|---|---:|---:|---:|---:|---:|
| old / counts | 16 | 32 | 182 / 1024 | 33 | 9 | 1 | 1 | 0 |
| old / bounded | 16 | 32 | 178 / 1024 | 18 | 8 | 1 | 1 | 0 |
| old / shape | 16 | 32 | 656 / 1024 | 39 | 39 | 0 | 0 | 0 |
| old / shape | 32 | 32 | 699 / 1024 | 52 | 52 | 0 | 0 | 0 |
| old / memory | 32 | 32 | 930 / 1024 | 56 | 56 | 17 | 8 | 7 |
| old / tourmemory | 32 | 32 | 955 / 1024 | 110 | 110 | 14 | 7 | 7 |
| fresh / bounded | 16 | 48 | 288 / 1152 | 43 | 20 | 5 | 5 | 1 |
| fresh / bounded | 32 | 48 | 357 / 1152 | 56 | 31 | 7 | 5 | 2 |
| fresh / memory | 32 | 48 | 1102 / 1152 | 105 | 105 | 7 | 6 | 35 |

Counts alone are a deceptive stopping signal: in the old counts condition, all 33 rest triggers have a selected group of order eight, but only nine have the exact original Q8 and only six retain all original selected turns. Twenty-four have a different group. Bounded adds a degree-distance guard but still has ten wrong-Q8 triggers among eighteen in the old cohort. Shape has perfect exact-original precision, as predicted by the certificate, but its basic preparation policy is weak: no strict cycle even at matched K=32. The graph memory preference helps make these rest signals reachable without first destroying the core.

**Memory, four-root cohort:** 17 strict cycles in 8/32 runs; six runs have at least two strict cycles somewhere in their trace. Four runs have at least two distinct newly occupied rest supports. Two runs have two or more genuinely consecutive strict cycles (each has a maximum streak of three). Five runs have at least two consecutive moving recoveries under the less restrictive endpoint test. All 56 rest triggers recover the exact original Q8 with original selected turns present. Seven runs retain the original turns for the entire 32-edit horizon.

**Memory, re-embedded cohort:** 7 strict cycles across 6/48 runs; one run has two but they are not consecutive strict cycles. Seven runs have consecutive moving recoveries (some cycle endpoints are isomorphic). All 105 triggers recover the exact original Q8 and original directly selected turns. 35/48 runs retain the original core across the full 24-edit horizon vs 2/48 in matched bounded control. Matched bounded also yields seven strict cycles but with 25 false-algebra rest triggers out of 56; its full-core persistence is substantially worse. No consecutive strict cycles were found under memory in this cohort. Repetition is therefore possible but not yet generally replicated.

Tourmemory yields 14 strict cycles in 7/32 old-root runs and 110/110 exact-original rest triggers; the more detailed consecutive audit was performed on memory, not tourmemory.

## The three consecutive strict cycles

Role-relative chord-memory rule, old root 3, trial 5, seed base 22406000. Full 32-edit route independently replayed from its seed; no stopping based on group or chosen target.

| Rest event | Handoff step | Rest step | Moving pair | Recovered group | Graph endpoint comparison | New rest support? |
|---|---:|---:|---|---:|---|---|
| Initial | — | 0 | (0,9) | Q8 | — | — |
| 1 | 8 | 10 | (4,9) | Q8 | Nonisomorphic | Yes |
| 2 | 18 | 21 | (3,9) | Q8 | Nonisomorphic | Yes |
| 3 | 23 | 27 | (4,9) | Q8 | Nonisomorphic | Previously visited support |
| 4 | 28 | 29 | (0,9) | Q8 | Isomorphic to preceding rest | No |

Each of the first three handoffs is a 3-replacement, 6-vertex transaction. The corresponding final settling edits use 2 replacements and touch 5, 5 and 6 vertices. The fourth handoff is genuine at the instant of transfer, but its rest endpoint is isomorphic to the previous rest graph; we deliberately exclude it from the strict streak. Step 32 makes another handoff and remains expanded. All 32 edits preserve the original four selected turns, original eight group operations, full rank four, and the same exact receiver comparisons. The first two consecutive strict cycles reach new rest supports. The third revisits an earlier support while changing the full graph nonisomorphically relative to the preceding rest graph.

A second old-root run (root 3, trial 1) also has a streak of three strict cycles in its later part. These are two distinct seed histories, not two observations of one replay. The provided full traces reproduce the run statistics.

## Independent validation

verify23.py independently verifies the stored graph traces, full selected permutation groups (exhaustive anchored tours), source and receiver centre extensions, exact signed incidence and rank, original turn/group containment, legal connected touched sets, Hamiltonian certificates, and whole graph isomorphism. It calculates the rest trigger directly from graph chord and degree equality relations or independently enumerated tour counts/contrasts and verifies the phase transitions and strict-cycle classifications. All 42 stored traces (727 state records, including overlapping shorter witnesses and the two full reproducible traces) passed. Replay23 reconstructs the two 32-edit histories deterministically; their complete and consecutive-cycle statistics agree with the audit. The 32-candidate sample was not chosen based on algebraic success during the run.

## Interpretation and next test

The graph can carry the same Q8 through repeated genuine structural motion and recovery in this **memory-conditioned** finite model. Remembering the role-relative chord pattern and degree relations has a precise reason for outperforming the scalar counts: the latter discard information about which operation group is present. The stronger memory is explicitly a structural scaffold that has not been derived from EHF's primitive growth and rewiring rules. Nor have consecutive strict cycles been demonstrated on the re-embedded cohort. The next question is whether the rest geometry can be stored or recovered from the **graph itself**, without externally remembering the initial chord mask, and whether travel/recovery remains stable on less-prepared roots.

No claim of physical particles, spacetime motion, spin or quantum dynamics is implied.

## Reproduction

fresh23.py creates the deterministic re-embeddings. cycle23.py, cycle23_matched.py, cycle23_tourmemory.py and cycle23_memory_audit.py contain the graph-only policy alternatives. replay23.py replays the two strict-streak histories; verify23.py validates the archived witness states. Run run23.sh to regenerate the comparison batches and verification. No third-party Python packages are required. Archive includes exact graph states, aggregate data and verification. GitHub publication remains pending.
