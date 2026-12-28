# EHF BRIDGE-30 — The core can emerge late and survive surrounding growth

**27 December 2026 | Finite graph growth experiment | Algebra-blind growth with post hoc screening**

## Question and scope

BRIDGE-29 derived a graph-side background-degree gate for the fixed-context quaternion switch. BRIDGE-THREE-01 distinguished its all-but-one comparison criterion from the intrinsic three inverse sector pairs of Q8. Now ask whether the eight-role odd chord motif, fixed exterior symmetry and background-offset gate occur during growth **without any feedback from the algebra or the motif**. This probe concerns a single source patch. There is no constructed receiver and no required rank-four coupling. Finding the source motif and Q8 is not evidence that a full coupled switching mechanism has self-assembled.

## Growth and control

Reuse the four QCYC-11/BRIDGE-10 growth laws. Start with the triangle. At each insertion select uniformly among distinct edges belonging to at least one Hamiltonian cycle. Attach the new vertex to the edge endpoints and select with equal probability endpoint-only (E), common-neighbour (C), or union-neighbour (U) attachment. Edge deletion law A: delete the selected old edge in E/C, retain in U; B: retain in E, delete in C/U; T: delete if the selected old edge has a common neighbour; I: independent probability 2/3 of deletion. Each insertion has a Hamiltonian certificate by replacing the selected Hamiltonian-member edge with the two new endpoint edges. All choices depend only on topology, not the algebra detector.

Fresh seeds 202612273000 + policy index, 100,000 independently sampled histories per policy, from size 3 to 12. Screen sizes 8,9,10,11,12, retaining every passing host, including repeats. In each snapshot independently draw a uniform random Hamiltonian cycle and uniformly select additional chords without replacement to match the exact host edge count, separate seed 202612273100 + policy. This density-matched reference ensemble is not uniform over Hamiltonian graphs (graphs having more cycles may have more generating representations). Neither ensemble is selected for the target structure.

Total: 400,000 growth histories, 2,000,000 growth snapshots, 2,000,000 density-matched control snapshots.

## Post hoc screen

Enumerate all eight-subsets, all 105 possible partitions into four opposite pairs, the 96 odd motif patterns per partition (one inter-pair connection doubled, five single, odd transverse crossed parity), with all 16 optional diametric edge configurations. Compile an exact 161,280 labelled frame-pattern entries; here they are distinct eight-vertex induced graphs. No previous Q8 target class is used as a filter. For each occurrence:

1. **Raw motif:** induced eight-subset and odd chord pattern.
2. **Boundary compatible:** the paired half-turn extends to an automorphism fixing all outside vertices.
3. **Offset gate:** per-vertex background degree counts incident edges outside inter-pair chords. All four equal, or three equal with singleton difference at least two.
4. **Actual Q8:** compute the closed group of all permissible anchored Hamiltonian-tour turns on the eight-subset, including competing half-turns, with the full-host degree comparison and exterior symmetry rule. Require order eight and exactly one nonidentity involution (the proposed centre).

The gate is a post hoc classification, not a growth acceptance rule. Record raw, boundary and gate host counts separately from patch/frame counts. At size n, each snapshot contains binomial(n,8) candidate supports; raw host prevalence is not directly comparable across sizes without accounting for more possible subsets.

## Results

Host counts (at least one relevant support). Each arm contains 400,000 snapshots at every size.

| Size | Growth raw motif | Growth boundary | Growth gate and Q8 | Control raw motif | Control boundary | Control gate and Q8 |
|---:|---:|---:|---:|---:|---:|---:|
| 8 | 316 | 316 | 225 | 485 | 485 | 71 |
| 9 | 721 | 72 | 6 | 2,679 | 207 | 23 |
| 10 | 1,588 | 37 | 3 | 9,208 | 52 | 7 |
| 11 | 2,941 | 11 | 1 | 24,077 | 13 | 0 |
| 12 | 5,005 | 7 | 1 | 51,655 | 4 | 1 |

All 338 gate-positive host snapshots (236 growth, 102 control) have exactly one passing frame and the actual full selector yields Q8. The positive growth snapshots represent 235 distinct histories. Every growth gate-positive snapshot has **all four offsets equal**. In the density-matched controls there are nine three-equal-singleton positive snapshots (five at n=9 and four at n=10). So the alternative exact condition is graph-realizable in sampled Hamiltonian hosts, but its origin is not established under these growth laws.

Policy-specific gate host counts (growth/control):

| Policy | n=8 | n=9 | n=10 | n=11 | n=12 |
|---|---:|---:|---:|---:|---:|
| A | 214/13 | 2/5 | 2/0 | 1/0 | 1/0 |
| B | 0/23 | 0/6 | 0/3 | 0/0 | 0/0 |
| T | 0/15 | 4/6 | 1/1 | 0/0 | 0/0 |
| I | 11/20 | 0/6 | 0/3 | 0/0 | 0/1 |

The early enrichment specific to policy A (214 versus 13 density-matched control hits, 16.46 times the count at n=8) disappears at later sizes. The **raw** motif becomes more prevalent while boundary-compatible actual gate hits diminish. Counting raw shapes as surviving quaternion sources would be misleading.

All positive snapshots and corresponding growth histories were independently reconstructed (338 snapshots, 338 positive frames, 338 distinct policy/trial/size growth traces). The independent screen groups potential pairs by exterior incidence/full degree, enumerates compatible pairings directly, tests six chord codes and parity, recomputes offsets, then uses an independent anchored-tour implementation for actual Q8. It finds exactly the same positive frames. A separate rerun of the first 100 histories per policy (from identical seed streams) saved all five growth and five control snapshots: 4,000 host snapshots, one positive, all independent screen results agree. The entire 4-million-snapshot negative census is not independently re-enumerated.

## Exact early extinction (not just a sampling failure)

The 225 size-eight growth positives are all a single unmarked graph shape with 14 edges, no diametric links and four zero offsets. The raw odd motif uniquely specifies its centre in the atlas, so canonicalization over the 384 pair-coordinate permutations checks isomorphism exactly within this class.

From its actual representative (policy A trial 40), exhaustively enumerate all selected Hamiltonian-member edges (14), all three attachment choices, every allowed deletion outcome. Independently verify all new graphs and every eight-support at n=9. Policy A/B/T each has 42 draws; I has 84 weighted draws. **No next insertion in any of the four laws retains the whole gate on the original eight vertices, or yields any gate-positive eight-subset at size nine.** A/B/I retain the old inter-pair motif in 1/3 of draws, T in none, but the new exterior incidence is never compatible when the motif remains. The bottleneck is boundary, not merely interior shape. This explains why all 225 early positives have zero immediate survivors and why all six size-nine growth positives are new acquisitions. It does not prove other unseen size-eight gate shapes cannot survive.

## A rare late acquisition survives actual subsequent growth

Policy A trial 13,680 has a gate-positive source at n=11 and n=12 on exactly the same eight vertices (same opposite-pair assignments), with no qualifying support at sizes 8–10. Independent certificates show both full graphs Hamiltonian and actual chosen group Q8. At n=11 source roles are (1,3,2,4,5,7,9,10), offsets (3,3,3,3). The observed n=12 growth deletes no old edge and inserts vertex 11 adjacent to all eleven existing vertices. The core's fifteen internal edges remain literally identical, paired centre is preserved, and its offsets become **(4,4,4,4)**. The core does not grow: the environment does.

This is the only adjacent-size positive growth history in the full run, out of 236 growth-positive snapshots; one same-support consecutive event. Most detections are new acquisitions, not persistent trajectories. Do not interpret this event as same-class spatial travel.

The late-born core has one diametric edge and is not just the 14-edge early shape with extra vertices. Crucially it has exterior vertices already connected to the entire source; one exterior vertex connects to three pairs rather than four, compensating for the diametric edge so background offsets agree.

### Exact conditional one-step probabilities

From the actual two late-positive hosts, enumerate every legal edge, attachment mode and deletion choice and check existing support (not arbitrary new supports). Weights are those of the growth laws, including 1/3 retention versus 2/3 deletion in I. Probability both gate and actual full Q8 survive on existing support:

| Policy | From n=11 | From n=12 |
|---|---:|---:|
| A | 9/40 = 22.5% | 43/153 ≈ 28.10% |
| B | 7/120 ≈ 5.83% | 5/51 ≈ 9.80% |
| T | 1/15 ≈ 6.67% | 16/153 ≈ 10.46% |
| I | 7/60 ≈ 11.67% | 74/459 ≈ 16.12% |

The late case has a distinctly different continuation landscape from the early shape. These probabilities condition on specific observed positive hosts; not population-wide estimates or evidence of indefinite stochastic survival.

### Constructive preservation under continuing growth

If a universal vertex exists outside the patch, choose a Hamiltonian-member edge incident to that vertex. In law A, union mode retains the old edge and creates a fresh universal vertex (union of endpoints' neighbours plus endpoints is all current vertices). The new vertex joins both halves of every opposite pair. Hence all four offsets increase by one, inter-pair and diametric edges of fixed source remain identical, and paired exterior symmetry remains intact. The raw tours and all full-host degree comparisons on the patch are unchanged; all previously admissible half-turns remain admissible because the appended vertex is adjacent to the entire patch. The full selected group is therefore unchanged. The Hamiltonian cycle extends by inserting the new vertex on the selected edge; a universal vertex remains available for induction. This proves the **existence of an indefinitely extendable legal growth sequence** retaining the eight-vertex core, not that this special sequence is likely or that growth halts inside a physical particle.

Explicit graph witnesses extend actual n=12 positive to n=17 via five such subsequent insertions, every graph Hamiltonian, same actual Q8/core and offsets (9,9,9,9) at n=17. This extension is deliberately constructed after observing the naturally sampled n=11→12 event. Do not merge constructed trajectory with unbiased census.

## Reproduction

C++17, BMI2 for inherited bit-extraction implementation, Python standard library. Engine header and targets.txt copied from BRIDGE-10; atlas growth screen uses only the new motif map, not seven legacy target classes. Init supplies precomputed subset extraction maps. The inherited growth engine is valid for parent sizes through eleven; cache and sampler use 64-bit operations for parent sizes, so do not simply raise horizon beyond twelve without updating them.

    g++ -O3 -mbmi2 -std=c++17 growth30.cpp -o growth30
    ./growth30 100000
    python verify30.py
    g++ -O3 -mbmi2 -std=c++17 sample30.cpp -o sample30
    ./sample30 100
    python verify_sample30.py
    python continuation30.py
    python extend30.py

Counts, positive graph traces, validation sample and explicit continuation certificates included. C++ generator uses deterministic standard-library RNG; reproduction assumes compatible compiler/library behavior.

## Interpretation and next step

The motif and actual Q8 can emerge from algebra-blind growth, but is rarely retained. Initial emergence is not persistence; raw motif count is not a trustworthy proxy for symmetry or gate. The late-born structure demonstrates that an existing graph context can absorb expansion while leaving eight-vertex algebraic carrier exactly intact; it also supplies a mathematical mechanism for arbitrarily long legal growth preserving fixed core. This does not establish physical mass, expansion of space, a physical particle, nor autonomous coupled switching.

Next ask what conditions drive transition from fragile early structures to a supportive exterior environment, whether supportive growth exists **without universal exterior vertices**, and test whether independently grown source and receiver can form full signed comparison interface without deliberately constructing it. Distinguish preserving selected Q8 from preserving its full coupled switching component.

## Exact visual replay

"EHF - Growth around a fixed quaternion core.mp4" replays the ten archived triangle-to-12 graph states of policy A trial 13,680. Grey nodes have no selected role until n=11, when the eight-source-vertex gate is first detected. The constructed extension to n=17 is explicitly distinguished with a gold panel border and labelled timeline, not presented as additional unbiased growth. All nodes occupy retrospectively fixed display positions purely to make the membership and core edges comparable; these diagram positions are not inferred spatial coordinates. Red dashed links mark removed edges and green links mark additions, with a green ring on the new vertex. The paired source colours and bright fifteen core edges remain fixed from n=11 onward. The renderer checks the archived growth trace, independently screens n=8–10 for absence of a qualifying core, validates the actual Q8 detections at n=11 and n=12, and checks all five constructed insertions for selected Hamiltonian-member edge, universal adjacency, gate, actual full Q8 and identical core. Run with Pillow and FFmpeg: python animate_bridge30.py (57 seconds, 1280×720, 24 fps, H.264).
