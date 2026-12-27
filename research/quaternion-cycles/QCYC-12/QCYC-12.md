# QCYC-12 — Repeated growth: persistence without mobility

25 December 2026, Brisbane. A strict particle-like continuity test of the QCYC-11 embedded quaternion regions. This is a finite graph model, not a physical particle model.

## Method

Four unchanged QCYC-11 policies A (delete E/C, retain U), B (delete C/U, retain E), T (delete triangle-supported edge), I (independent 2/3 deletion). Edges uniformly selected from the union of Hamiltonian-cycle edges; attachment E/C/U uniformly chosen. No protection of a patch, no target-aware updates.

Find all full positives in 100,000 fresh triangle-to-nine histories per policy (400,000 total). Detect by exhaustive eight-subset scan: seven QCYC-07 host types, unique internal central involution extends fixing each outside vertex, and every admissible cycle is screened using full-host degrees and full graph symmetry. The entire selected group must be Q8 with the same central involution. No marker/vertex label is used to recognize the candidate. All fresh positive histories form the conditional seed pool, including duplicates. Independently draw 20,000 continuations per policy from the corresponding observed pool, grow three more times to twelve vertices; 80,000 continuations. This is a conditional experiment, not a rate from triangles.

At every step retain **all** candidate paths whose consecutive subsets have at least seven common vertices. No gaps or reconnecting a lost lineage. Stationary means an original eight-vertex subset remained continuously positive; replaced means a continued lineage changed membership at least once; repeated means two or more changes. These are audited using vertex identity only after recognition; no claim of spatial displacement. Also record weaker induced positives and central-boundary-only matches independently. Record any positive whose lineage is lost. See protocol.md.

## Seed screen at n9 (100,000 per policy)

| Policy | Cropped positive | Central boundary | Full positive (seed pool) | Distinct labelled seeds |
|---|---:|---:|---:|---:|
| A |503|32|27|27|
| B |6|6|6|6|
| T |188|31|28|28|
| I |29|3|3|3|

Limited empirical seed pools, especially B and I, so do not overinterpret cross-policy survival ranking as a universal comparison.

## Repeated growth

Continuous full positive histories (denominator 20,000 per row/policy; starts at 100% by conditioning):

| Policy | n10 | n11 | n12 | n12 cropped positive | n12 current full positive |
|---|---:|---:|---:|---:|---:|
| A |1,924 (9.62%)|371 (1.855%)|100 (0.50%)|8,284|100|
| B |853 (4.265%)|12 (0.06%)|1 (0.005%)|11,399|1|
| T |762 (3.81%)|21 (0.105%)|3 (0.015%)|5,716|3|
| I |1,649 (8.245%)|166 (0.83%)|21 (0.105%)|9,498|24|

All 125 full continuous survivors at n12 remained on exactly the same eight vertices. **Zero one-vertex replacements and zero repeated replacements** at any tracked step, in all 80,000 continuations. No ambiguous continuity chains were detected. A few full positives appeared after a lineage was lost (see results.csv), and should not be treated as continued particles. For A at n12, 41.42% of continuations still had a cropped positive somewhere, but just 0.5% maintained the full continuous criterion. Cropped geometry seriously overstates persistence.

These are Monte Carlo conditional estimates; the absence of observed transport is not a general impossibility proof.

## Independent exact one-birth check

For all 64 naturally generated n9 seeds, independent Python reconstruction enumerated every possible next edge/mode/deletion choice with nonzero probability, including the two probabilistic branches for policy I. Full selected groups evaluated from actual parent/child edge sets, all subsets audited independently. All exact masses normalized to one.

| Policy | Legal parameter choices (across seed pool) | Continuous choices | Exact conditional continuity | Replacement choices |
|---|---:|---:|---:|---:|
| A |1,587|167|9.6676%|0|
| B |414|18|4.3478%|0|
| T |1,761|63|3.5849%|0|
| I |414|42|8.2126%|0|

4,176 total parameter choices, **none allow a one-vertex replacement while preserving the full criterion** in this seed cohort. Equal parameter choice counts are not probability weights; exact rate calculation weights each seed by occurrence and each action by its actual conditional probability. This is stronger than the sampled negative result for the first birth, but does not exclude replacement in other graph states or protocols.

All four saved positive stationary trajectories independently verified using full host degrees and whole edge sets. Some do deform: B, T, I's illustrative stationary paths lose one internal edge (15 -> 14 internal edges) and retain a compatible Q8 region through further growth. A illustrative trajectory retains all internal wiring while three outside vertices attach to all old vertices. These examples do not give a frequency of deformation.

## What the test says

There is a real but fragile stationary algebraic structure. The previous one-vertex replacements under a cropped-subgraph test vanished under the full boundary and full-degree test. These graphs have not passed a particle-like mobility test.

A useful structural limitation: this growth rule cannot add a new edge between two already existing vertices. If the membership of a patch stays fixed, its internal edges can only disappear, never re-form. It is therefore impossible for a fixed-membership patch to lose an internal edge and later exactly recover that wiring under pure growth. Reversible deformation/recovery requires a change of membership or a new dynamics allowing old-old rewiring. The current experiment found no replacements in the strict criterion. This is a reason to examine dynamics rather than keep tuning retention rates.

Next: distinguish graph growth from ordinary graph rearrangement. Test a graph-native, non-target-aware local rewiring or extend actual EHF reversals to an explicitly defined structural observable; ask whether it can transfer/admit a full Q8 patch while preserving outer pairing. Compare with the baseline growth-only obstruction. Do not infer physical spin, charge, particle identity or propagation from the current toy model.

## Reproduction

C++17 (uses x86 BMI2 PEXT for efficient subset extraction; alternative bit-extraction loop can replace PEXT on other architectures), Python 3 standard library.
```sh
g++ -O3 -std=c++17 -mbmi2 probe.cpp -o probe
./probe > results.csv
python independent.py
```
Fixed seeds and denominator in protocol.md and source. Results.csv is complete; seeds-*.json are all observed full-positive seed draws; stationary-*.json are selected replay traces, not the probability experiment. exact-first-step.json gives exact rational independent checks and independent-check.txt records verification. The full simulation rerun reproduced results.csv byte-for-byte.
