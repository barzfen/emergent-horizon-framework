# QCYC-18 — Can transport emerge without a destination?

## Question

QCYC-17 proved that there are seven- and eight-step routes that carry an entire selected quaternion group between nonisomorphic graphs using only one- and two-edge relocations. Existence does not imply a typical unconstrained evolution finds those routes. Here we deliberately remove the desired destination and compare graph-only dynamics with a deliberately stronger, conditional control.

The experiment still uses proposed finite graph rules, not independently established physical dynamics, particle identity or quantum mechanics.

## Setup

The 28 previous endpoint cases reduce to six distinct labelled starting graphs and selected eight-member patches (case IDs 0, 4, 8, 16, 20, 24; sizes 10, 11, 10, 12, 10, 11). Some are related by relabelling; equal weighting of six roots is a defined finite benchmark, not representative sampling of physical graphs. No endpoint graph or target membership is used by the simulator. Previous goal graphs in `detour-input.txt` are read only to parse the rows and discarded.

Use the same proposed move rule as QCYC-17: simultaneously remove and add either one or two edges, with connected affected support of at most six vertices before and after and preservation of a Hamiltonian cycle. Carry is measured by exact conjugation of the full selected Q8 group through a bijection fixing all shared members and replacing at most two. A failed carry terminates the track; later chance recovery does not count as uninterrupted transport. A genuine membership handoff changes the whole-host isomorphism class and replaces at least one member. Net movement is counted separately, which could include relabelling combined with genuine stationary deformation.

Three policies:

1. **Unbiased legal relocation.** Uniformly select among distinct legal graph moves, without checking Q8. Each legal move corresponds to a unique removed/added edge set. Draw one or two edits with raw probabilities proportional to their combinatorial counts and reject proposals that violate legality; thus legal graphs are sampled uniformly, not equal weighting of move sizes. Only after the edit is chosen do we measure algebra continuity. 50,000 trials per root, up to 32 accepted moves.
2. **Graph-only symmetry gate.** Same sampling, but accept only next graphs possessing *some* automorphism consisting of exactly four disjoint transpositions with all remaining vertices fixed (the type of the central Q8 involution). This does not select a particular patch, an old central permutation, any goal, or Q8 itself. It is a deliberately supplied **global graph symmetry condition**, not a native EHF locality law. Measure actual Q8 carry afterwards. 2,000 trials per root, up to 32 accepted moves.
3. **Q8-carry oracle, destination-blind.** Uniformly select among distinct legal next graphs that admit exact continuous carry of the current group. If multiple maps exist, choose uniformly among those maps (none occurred in the sampled trajectories). This explicitly protects the algebra, so 100% observed survival is a conditional property, not competitive evidence for spontaneous survival. No preference for movement, net drift, nonisomorphism, or endpoints is applied. 250 trials per root, each up to 128 moves; reverse and stationary moves are allowed.

The same initial role basis labels are used only to track exact group identity and not to rank destination-blind choices. Seeds are recorded in source (180000 + 100 × case ID + policy code).

## Exact first-step control

Exhaustive generic move enumeration confirms the number of legal graphs, those meeting the graph-only symmetry criterion, and those carrying the original group. Orbit-pruned Q8 carry enumeration is as in QCYC-17. Every carry-eligible graph satisfies the symmetry gate, as necessary from the preserved central involution, but most satisfying that symmetry do not carry Q8.

| Root | Legal graphs | Symmetry-gated graphs | Exact Q8 carries | Unbiased first-step carry | Symmetry-gated carry |
|---|---:|---:|---:|---:|---:|
| 0 | 33,020 | 272 | 22 | 0.06663% | 8.09% |
| 4 | 59,086 | 188 | 44 | 0.07447% | 23.40% |
| 8 | 33,020 | 272 | 22 | 0.06663% | 8.09% |
| 16 | 117,002 | 888 | 134 | 0.11453% | 15.09% |
| 20 | 33,020 | 272 | 22 | 0.06663% | 8.09% |
| 24 | 63,548 | 640 | 40 | 0.06294% | 6.25% |

Equal-root mean probability 0.075303% versus 11.5015%; a roughly 153-fold first-step improvement, still far from reliable persistence. None of the exact first-step carry graphs replaces a member. A degree-multiset-preserving control selects no carrying graph in five roots and 8 of 768 legal degree-preserving moves in root 16, so that simpler symmetry surrogate is not an obvious rescue.

### Exact two-step probability by enumerating all first carry successors

For each legal first-step carry graph, enumerate all legal next graphs and the graph symmetry-gated subset. Sum the weighted second-step carry fractions, with the appropriate first-step probability and map multiplicity normalization. All root first-step carry graphs have exactly one carry map. These are exact finite enumeration probabilities (displayed rounded).

| Root | Unbiased two-step survival | Symmetry-gated two-step survival |
|---|---:|---:|
| 0 | 3.20778e-7 | 0.0053910 |
| 4 | 4.38070e-7 | 0.0429766 |
| 8 | 3.20778e-7 | 0.0053910 |
| 16 | 1.02571e-6 | 0.0244443 |
| 20 | 3.20778e-7 | 0.0053910 |
| 24 | 4.20435e-7 | 0.0077046 |

Equal-root mean 4.74425e-7 (approximately **1 in 2.11 million**) versus 0.0152164 (approximately **1 in 66**). The unbiased experiment expects only 0.1423 two-step survivors in 300,000 trials; observing zero is not surprising and is not a mathematical impossibility. The symmetry experiment expects 182.60 two-step survivors, close to the observed 173. A membership replacement by the second step has equal-root probability 1.42434e-8 and 0.000268065 respectively, and all such second-step replacements are whole-host isomorphisms (zero genuine membership handoffs in both exact two-step enumerations).

## Destination-blind simulated trials

| Policy | Trials | ≥1 successful carry | ≥2 | ≥4 | ≥8 | ≥128 |
|---|---:|---:|---:|---:|---:|---:|
| Unbiased legal | 300,000 | 230 | 0 | 0 | 0 | not tested |
| Symmetry gate | 12,000 | 1,366 | 173 | 4 | 0 | not tested |
| Q8-carry oracle | 1,500 | 1,500 | 1,500 | 1,500 | 1,500 | 1,500 |

In unbiased trials no member replacement occurs. Under the graph-only gate, four trajectories experience a replacement (all four isomorphic handoffs), none experiences a genuine structural membership handoff, and every trajectory ultimately loses exact group continuity within the horizon.

Under the conditional oracle, 1,379/1,500 (91.93%) replace at least one member, 265/1,500 (17.67%) experience at least one genuine structural membership handoff, 108/1,500 (7.20%) experience at least two genuine handoffs (possibly including reversals), 1,314/1,500 (87.60%) finish with a changed member set, and 610/1,500 (40.67%) finish at least two members away. Across all 192,000 conditional moves 11,188 alter membership and 442 are genuine structural membership handoffs. This is not a directional velocity or evidence of ballistic travel.

| Root | Trials | ≥1 replacement | ≥1 genuine handoff | ≥2 genuine handoffs | Genuine steps |
|---|---:|---:|---:|---:|---:|
| 0 (n=10) | 250 | 250 | 0 | 0 | 0 |
| 4 (n=11) | 250 | 238 | 76 | 28 | 123 |
| 8 (n=10) | 250 | 250 | 0 | 0 | 0 |
| 16 (n=12) | 250 | 143 | 35 | 3 | 38 |
| 20 (n=10) | 250 | 250 | 0 | 0 | 0 |
| 24 (n=11) | 250 | 248 | 154 | 77 | 281 |

The difference between n=10 and the larger cases matters, but sizes are confounded with host structure; no size-only threshold follows.

## Verification and replay

The graph-only symmetry detector recursively assigns disjoint exchanged pairs and fixed points, pruning only by degree, sorted neighbour degree signature, compatibility with already assigned vertices and the necessary count of four swaps. An independent Python checker enumerates all eight-element supports and all perfect matchings on each support, checks the extended permutation against the entire edge set, and agrees on 240 preselected audit decisions (20 positives and 20 negatives per root; stratified, not prevalence).

All 15 saved trajectories, 384 successful moves and six genuine transfers were independently verified in Python against the full group in the carried role basis, Hamiltonicity, edit locality, exact member replacement and whole-graph isomorphism. The oracle traces were selected after the run for illustration, not used in the reported denominators. Root 16, conditional trial 48, has genuine handoffs at steps 111 (7→6) and 115 (9→10), with no destination supplied. It finishes on members [0,1,2,3,10,5,6,8] relative to [0,1,2,3,4,5,7,8]. This is a useful real replay of a route found without requiring the previous QCYC-17 target.

Root 16 failure replay reuses the original policy's seed and picks the first unbiased trial and the first symmetry-gated trial with four successful moves (trial 769, selected for illustration). The unbiased example loses Q8 on the first move; the symmetry-gated example loses Q8 on move 5 even though the graph still has the four-swap automorphism. Independent scan finds zero Q8 patches anywhere in both failed graphs, not just failure of the tracking convention. These replays are not a fair prevalence comparison by themselves; use the aggregate counts above.

## Interpretation

The seven-step existence result stands. But the *unbiased* dynamics supplied here do not reliably maintain the structure. Graph symmetry alone dramatically increases the chances, yet it is not sufficient. The oracle result shows a different thing: if exact algebra continuity is guaranteed, mobility and occasional genuine structural handoffs happen even without endpoint-aware planning. The issue shifts from finding a possible route to explaining why the admissible dynamics would favour the relevant algebra.

A next probe should compare symmetry-positive carry versus symmetry-positive non-carry moves, and test what structural information separates them. Start with graph-invariant local signals (changes in degree along admissible turns, external connection signatures and local chord permission counts), fit on some roots and validate on held-out **nonisomorphic** roots and fresh preparation graphs. Do not turn the exact Q8 checker into a purported independent mechanism; measure incremental predictive value and survival against the unbiased control. A graph-wide supplied symmetry rule is itself a modelling assumption. We have not found a native physical particle mechanism, and no claim about quantum spin, relativistic propagation or charge is warranted.

## Reproduce

All C++ files use the previous exact selected-group engine and require x86-64 BMI2 for PEXT. Python 3 verifies the replays.

```sh
g++ -O3 -mbmi2 -std=c++17 blind.cpp -o blind
g++ -O3 -mbmi2 -std=c++17 two.cpp -o two
g++ -O3 -mbmi2 -std=c++17 sym_audit.cpp -o sym_audit
g++ -O3 -mbmi2 -std=c++17 failure_replay.cpp -o failure_replay
./blind 3 0 0 > initial.csv
./two > two.csv
./blind 0 50000 32 > unbiased.csv
./blind 1 2000 32 > symmetry.csv
./blind 2 250 128 > oracle.csv
./sym_audit
./failure_replay
python verify_blind.py
python verify_failure.py
```

`blindlib.hpp` is the same code as `blind.cpp` with its entry point renamed to allow the companion programs to use the exact sampler. CSVs preserve per-root denominators and counts including proposal counts. The research archive contains independently checked replay data and verification logs; GitHub publication remains pending.
