# EHF BRIDGE-31 — Growth without universal exterior vertices

**27 December 2026 | Finite graph growth | Exact local criterion and two legal constructions**

## Question

BRIDGE-30 discovered a late-born eight-vertex Q8 source under algebra-blind triangle growth. Actual n=11→12 growth retained the original core because a universal new vertex joined every core pair. A constructed universal-vertex sequence then grew indefinitely. Can surrounding growth preserve the core without any universal vertices? Can a new exterior vertex even attach to fewer than all eight core vertices?

Throughout this probe preserve the literal eight-vertex support, its entire internal edge set, shared centre fixing the exterior, odd motif, background-offset gate and exact Q8 selection. This is a single source without the coupled receiver. A host-universal vertex is adjacent to every other host vertex. A core-complete exterior vertex need only connect to all eight core vertices; these two restrictions are distinct.

## Local preservation rule

Assume the existing core has the BRIDGE-29 motif, an eligible offset vector b and exact Q8. A single graph-growth step inserts a new vertex, may delete one old edge and may add edges only incident to the new vertex. To preserve the fixed core interior, the removed edge cannot be internal. To preserve the same fixed half-turn fixing every exterior vertex, the removed edge cannot be a core-exterior edge either: deleting only one of its paired incidences breaks exterior symmetry. Thus an old edge may be retained, or deleted only if both its endpoints are exterior. The new vertex must connect to both members or neither member of each opposite pair; let delta_i=1 if that pair is joined, 0 otherwise. Then

    b' = b + delta.

The motif and full-host shared centre are preserved. Apply the exact BRIDGE-29 background-degree criterion to b'. If the starting background is all equal, delta must be all zeros or all ones; a singleton differing by one is disallowed. Thus while the core and centre stay fixed, **direct balanced contact must join all eight core vertices**, though it need not join every vertex of the host. Alternatively the insertion affects only the exterior.

If b has three equal entries x and singleton y with |x−y|≥2, the three majority entries must all receive the same increment. The singleton can receive its own increment provided the absolute gap remains at least two. This allows four logical schemes (subject to the gap check): no core contact; all four pairs; only the singleton pair; only the three equal pairs. Incrementing just the higher singleton increases the gap and retains the gate. Incrementing the lower singleton decreases the gap and is permitted only if it remains ≥2. Consequently **two-vertex or six-vertex partial core contact is possible in the abstract comparison layer**. Actual legal growth and actual Q8 must be checked separately, not inferred from this criterion alone for arbitrary graphs.

## Exact one-step census

All eleven BRIDGE-30 observed growth-positive snapshots above eight vertices (including the n=11 and n=12 same history), and all eighteen density-matched sampled control positives with neither a host-universal vertex nor a core-complete exterior vertex. For each of 29 starting snapshots enumerate all Hamiltonian-member edges and all growth draws under the four original policies A/B/T/I. Draw counts include multiple policies/outcomes leading to the same graph; I outcomes have their stated unequal probabilities. Independently recompute exact Hamiltonian-member sets using Held-Karp path endpoint reachability and all conditional fractions from the local delta formula.

| Cohort | Growth policy | Draws | Fixed core/Q8/gate | Direct core contact | No universal after | Direct contact, no universal |
|---|---|---:|---:|---:|---:|---:|
| Growth positives | A | 942 | 161 | 149 | 12 | 0 |
| Growth positives | B | 942 | 29 | 17 | 0 | 0 |
| Growth positives | T | 942 | 29 | 17 | 12 | 0 |
| Growth positives | I | 1,884 | 190 | 166 | 12 | 0 |
| Control positives | A | 1,158 | 82 | 80 | 47 | 45 |
| Control positives | B | 1,158 | 4 | 2 | 3 | 1 |
| Control positives | T | 1,158 | 15 | 13 | 14 | 12 |
| Control positives | I | 2,316 | 87 | 83 | 51 | 47 |

All 10,500 draws independently checked; 597 preserve the fixed core/gate and actual full selector Q8, 527 contact the core directly, 151 end without universal vertices, 105 contact core and end without any universal vertex. Every algebraic local prediction agrees with actual fixed-core Q8/gate classification in this census (no false positives or negatives); this is empirical for these contexts, not a universal theorem about alternative half-turns. Only three partial-contact draws occur, all from the same density-matched control (one B draw, two I draws). Thirteen surviving draws leave no core-complete exterior, of which three contact the core partially. One qualifying partial-contact insertion retains original diametric link (4,6) and attaches the new vertex to precisely the high-offset pair (4,6). The second I option (common attachment) also joins two existing exterior vertices. The original growth positives all have host-universal vertices. Removing universality in a single growth step while maintaining the fixed core happens through exterior-only insertions in this cohort, not through direct core contact.

## Construction A: escape from universal vertices in the actual grown late source

Start at the original sampled BRIDGE-30 policy A, trial 13,680, n=12. Source roles (1,3,2,4,5,7,9,10), 15 core edges, offsets (4,4,4,4), universal vertices 6,8,11.

1. Policy A endpoint-only insertion at exterior edge (0,6), deleting that edge and inserting vertex 12, joined only to 0 and 6. This is a verified allowed growth move. At n=13 no vertex is universal. The core and offsets are unaltered.
2. Policy A union-mode insertion at Hamiltonian-member edge (1,8), retaining that edge. New vertex 13 joins all eight core roles and every other old vertex except vertex 12. No vertex is universal. All four offsets increase to 5. The same old split edge remains a Hamiltonian-member edge.
3. Repeat union-retain at (1,8). Each new vertex is adjacent to the same initial neighbourhood and to every previously appended member of this new exterior cluster. It always misses vertex 12. Explicit continuation to n=24 has no universal vertices at any stage after n=13; core edges are literally identical and offsets (15,15,15,15), group Q8. Each added vertex after the escape contacts the entire core, but is not universal in the whole host.

Why indefinite construction works: first verify a Hamiltonian cycle containing chosen old edge after the first retained insertion. The next new vertex is a twin of its predecessor in the enlarged graph (adjacent to it and all of its old neighbours), because the fixed endpoints are adjacent to every prior added vertex. Insert the new twin along an edge of the Hamiltonian cycle incident to the older twin, which is distinct from the fixed selected edge. The cycle still contains the selected edge, so repetition is legal. Original missing adjacency to vertex 12 remains forever, and existing nonuniversal vertices cannot become universal by growth that never adds old-old edges. Pairwise core degree equality is unchanged by adding one to all four backgrounds; every raw tour and exterior-compatible centre stays admissible or inadmissible as before. This proves existence of an indefinitely extendable legal nonuniversal sequence from the escaped state, not likely unconditioned survival. It remains a dense exterior cluster, not a sparse spacetime model.

## Construction B: only the exceptional pair, no core-complete exterior at all

This is stronger but begins from an independent *density-matched control*, not a naturally grown source: control policy index 2, trial 47,980, n=10, 24 host edges. Core roles (0,9,1,2,3,7,4,6), 16 internal edges, offsets (1,1,1,3), exterior vertices 5 and 8 each connect to four core vertices (not eight). No host-universal vertices.

1. Law I, endpoint-only retained insertion at diametric edge (4,6), creating vertex 10 joined only to high-offset pair (4,6), offsets (1,1,1,4). All other offsets unchanged.
2. Law I, common-neighbour mode with old edge retained at (4,10). The new vertex 11 joins endpoints (4,10) and their common neighbour 6: just the high pair of the core, and exterior vertex 10. Offsets (1,1,1,5). The old split edge remains a Hamiltonian-member edge, with a verified cycle.
3. Repeat law I common-retain at (4,10). Each appended vertex joins the same two core roles and all previously added members of this new exterior cluster. It never touches the three other pairs. No core-complete exterior vertex exists and no vertex is universal. Explicit construction through n=24 gives offsets **(1,1,1,17)** with the original sixteen core edges and Q8 unchanged. Original exterior contact counts are four; all later exterior vertices have just two core links.

The same twin-insertion Hamiltonian argument supplies indefinite legal growth (law I retains C edges with probability 1/3). Here adding one to the high singleton preserves the BRIDGE-29 condition forever. Existing exterior half-turn constraints are unchanged; the new vertices each connect symmetrically to the high pair, compatible with the original Q8 centre. Since the singleton was already at least two degrees higher than the three equal backgrounds, increasing it further cannot change core degree equality comparisons (motif inter-pair increments differ by at most one). No competing full turn can be newly made admissible by adding exterior constraints. The original Q8 remains and no new selected turns can enlarge it. This gives exact continued preservation of the group, not merely matching group order. It is **not** an independently emerged three-equal growth structure: the start was a random density-matched control, and the continuation deliberately selected. It does not depend on a universal or core-complete exterior vertex.

There are 28 stored states, 26 actual constructed edits and 24 explicit Hamiltonian cycle certificates in the two extensions. Independent verification checks original-core edge identity, actual all-tour Q8, offsets, degree constraints, selected growth edits and all supplied cycle certificates. The first preparatory steps have independent Hamiltonian-member path certificates.

## Algebra-blind growth from the universal-free starts

For each of the escaped natural-growth n=13 start and the prepared control n=11 start, run 256 trials per original growth policy (2,048 trials total), six successive attempted insertions with no feedback from algebra or gate. Uniform Hamiltonian-member edge via rejection sampling uniformly from existing edges; draw attachment and deletion independently according to the same law. Stop measuring a trial at first failure of fixed core/gate/Q8, no universals, or (for the control) no core-complete exterior. A failed growth outcome is not resampled. Shared initial RNG seeds policy-by-policy, seed 31000000 + start_index*100000 + trial.

| Starting host | Policy | Retain after one insertion | Retain after two | Retain all six |
|---|---|---:|---:|---:|
| Natural escape | A | 60/256 | 16/256 | 0 |
| Natural escape | B | 27/256 | 3/256 | 0 |
| Natural escape | T | 27/256 | 3/256 | 0 |
| Natural escape | I | 39/256 | 5/256 | 0 |
| Control partial | A | 0/256 | 0 | 0 |
| Control partial | B | 0/256 | 0 | 0 |
| Control partial | T | 0/256 | 0 | 0 |
| Control partial | I | 4/256 | 0 | 0 |

Natural escape law A has two trials surviving five insertions. The four control law I successes all make partial (two-core-link) contacts, none survive a second. No six-step success in 2,048 trials. These are seeded first-loss estimates at specific prepared starts, not universal probabilities. The separate path-member routine agrees with independent Held-Karp for all 778 edges of 31 initial hosts; successful recorded prefixes are rechecked directly. The stochastic result is important: legal indefinite extension does not imply typical survival. Growth remains algebra-blind in this arm, unlike the constructions.

## Reproduction / limits

Python standard library. Input actual BRIDGE-30 hits/trace data and verifier. Run:

    python probe31.py
    python construct31.py
    python verify31.py
    python random31.py
    python verify_random31.py

This probe explains how the same internal Q8 can survive through balanced exterior contact, even when no external vertex joins all its roles. It does not establish that the triple/singleton configuration arises via unbiased triangle growth (BRIDGE-30 found none in those growth histories), that a gate-protecting rule is native, that a stable moving particle emerges, or that six-step or indefinite stochastic survival is typical. The independent control demonstrates graph realizability and exact dynamics under selected legal steps. No physical charge, mass, forces, spacetime or field identification is claimed.

Next: investigate graph-native local growth rules that favour pair-balanced contacts without querying a selected group, and independently audit the isolated-source handoff minimum-cost spectrum suggested by Fluffy against our own archived growth roots using actual group containment (not an order proxy). Consider testing which supportive exterior patterns occur in ordinary growth, especially whether singleton-compensating patterns ever emerge.

## Exact visual replay

"EHF - Growth at the exceptional pair.mp4" replays construction B, the sampled density-matched control at n=10 followed by fourteen deliberately selected legal insertions to n=24. The source roles and sixteen core edges remain fixed. Each added exterior vertex contacts core vertices 4 and 6 only; its connections to existing exterior vertices are drawn as well. Pair colours are fixed, pink rings identify the high-offset pair, bright green shows the two newly added core connections, and the newest vertex receives a green ring. The four per-vertex background counters change from (1,1,1,3) to (1,1,1,17) while all host-universal and core-complete exterior counts remain zero. Display positions are fixed solely for diagram readability. The renderer validates every exact graph state, fixed interior, actual selected Q8, background degrees, the legal growth choice and Hamiltonian cycle certificates. No intermediate graph states are invented, and this is not presented as an unbiased triangle-growth trajectory. Run with Pillow and FFmpeg: python animate_bridge31.py (55.5 seconds, 1280×720, 24 fps, H.264).
