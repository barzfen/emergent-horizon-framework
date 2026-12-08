# Defect probe 34: does the chord clue transfer to growing histories?

**Animation:** [Same ring, different way back (MP4)](https://github.com/barzfen/emergent-horizon-framework/releases/download/particle-defect-animations-v1/probe-34-same-ring-different-way-back.mp4).

https://github.com/user-attachments/assets/37fea2af-6b02-47eb-a4b3-fe446f689896

**Status:** Out-of-preparation Monte Carlo validation of the one-step chord readouts from [Probe 33](PROBE-33.md). No added move weights. Reproduce with `node probe34.js`.

## Protocol

Grow the graph **before** the stretch, rather than forcing a stretch into a frozen matched pair. For each of two seeds and each of two [Probe 32](PROBE-32.md) wiring rules, start 18,000 independent histories on the same 36-vertex radius-six host. The seeds are `[11,2,3,3,11,6]` and `[11,2,2,3,12,6]`. On each tick, insert into a uniformly sampled eligible homogeneous edge and then choose uniformly from the available chord-pair reversals, or hold if none. Stop at the first width above the seed width plus one, or tick 12. A qualifying natural stretch is a four-site reversal at that first exit, from the original ordered triple, that adds two sites to its middle gap. Other first exits are not eligible for the repair comparison.

Match the **exact stretched colour word** including its size and orientation, and the slot of the inverse to be excluded. Within each match, deduplicate by the full labelled host adjacency and active cycle order, and retain at most six distinct states. Select up to 28 word-and-slot groups per arm with at least three retained states, using a deterministic hash of the observation, without looking at repair outcomes. The scored stretches cover ring sizes 37–47.

Estimate each distinct state's probability using 2,400 independent continuations. The first move is a uniformly chosen legal reversal **other than** the stretch's exact inverse; the next five ticks each grow and then choose a legal reversal or hold. A success restores the seed triple before spreading beyond the just-stretched width. Check both growth and reversal substeps. Score three predictions before rollouts: fraction of available non-undo moves that narrow, mean signed narrowing (positive when width decreases), and total initial eligible degree. Score a pair when its estimated odds differ by at least five percentage points. Smaller differences remain unresolved in the rank summary. Pairwise comparisons reuse roots, so percentages do not represent independent binomial observations.

## Results

Each arm has 18,000 raw starts. Predictor columns list correct / wrong / tied for pairs passing the five-point threshold.

| Seed | Wiring | Natural qualifying stretches | Word groups scored / eligible | Distinct scored states | Separated pairs | Narrowing fraction | Mean signed narrowing | Total degree |
| --- | --- | ---: | ---: | ---: | ---: | --- | --- | --- |
| `2,3,3` | common | 6,207 | 28 / 200 | 143 | 89 | 83 / 0 / 6 | 79 / 4 / 6 | 50 / 27 / 12 |
| `2,3,3` | union | 6,053 | 28 / 187 | 147 | 114 | 111 / 0 / 3 | 111 / 0 / 3 | 60 / 47 / 7 |
| `2,2,3` | common | 6,118 | 28 / 60 | 153 | 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 |
| `2,2,3` | union | 6,174 | 28 / 69 | 141 | 30 | 21 / 0 / 9 | 30 / 0 / 0 | 0 / 30 / 0 |

- Across the separated pairs, the narrowing fraction correctly orders **215**, incorrectly orders **0**, and ties **18**. Total degree is barely better than chance among the pairs it distinguishes here (**110** correct, **104** wrong, **19** ties); mean signed narrowing resolves more pairs but misses four. This is empirical ordering on these naturally reached matches, not a universal ranking theorem.
- The largest common-neighbour contrast on `(2,3,3)` is at **42 sites**. Both states display `[12,2,5,3,12,8]` in the same orientation and exclude the same inverse. One state has two non-undo options, both immediate outward exits (their mean width increase is 1.5), so its repair probability under the protocol is exactly zero. The other has one non-undo option and it narrows by one site; **1,312/2,400 = 54.67%** of continuations recover within the horizon.
- On the secondary `(2,2,3)` geometry with common-neighbour growth, none of the **356** matched pairs clears the five-point threshold; that arm does not test predictive ranking. Under union growth it supplies 30 separated pairs, and the narrowing fraction is correct on every pair it distinguishes, tying nine.
- In a separate prepared-pair check (frozen preparation before growth; 8,000 continuations per arm and ring), the matched [Probe 33](PROBE-33.md) example stays far apart when growth resumes: approximately 10% versus 45% on both wiring rules. That check is separate from the natural-history validation above.

**Interpretation.** Hidden chord permissions can predict conditional recovery even when the graph was already growing before the stretch. This is not evidence that growing makes the kink more robust overall. The test selects a particular natural stretch and an exact repair endpoint; it does not estimate unconditional kink lifetimes, independent vertex motion, or anything quantum.
