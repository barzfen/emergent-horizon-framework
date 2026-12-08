# Defect probe 13: do both kinks survive an encounter during growth?

**Animation:** [A rare surviving encounter (MP4)](https://github.com/barzfen/emergent-horizon-framework/releases/download/particle-defect-animations-v1/probe-13-a-rare-surviving-encounter.mp4).

https://github.com/user-attachments/assets/45c73b2d-9539-43e7-a16e-2516e61c90c6

**Status:** Reproducible Monte Carlo estimates (100,000 histories per row), plus a literal reversal witness. This tests a restricted classical ring model, not physical scattering.

## Setup and score

Use [Probe 08](PROBE-08.md)'s near and far seeds, with the same interiors, colour totals and wall count. Score the two original run triples by their preserved cyclic order. The update never sees these labels. A footprint remains compact if its three runs total at most nine sites, checked after **every** insertion and reversal. A newly compact pattern after any loss does not count as a survivor.

Each growing history starts at 28 sites and ends at 56 after 28 ticks. A tick has an insertion followed by one random four-slot attempt, or one random successful reversal if available. As in [Probe 07](PROBE-07.md), uniform insertion weights a run of length L by L+1; homogeneous insertion by max(L−3, 0). The latter rule applies equally to all runs. Fixed-ring controls run 28 ticks. Growth-only controls perform no reversal.

An encounter is the first clean bridge reversal across either inter-pair zero-run, while both original pairs have remained compact; clean means exactly those two qualify immediately before and after. To count re-separation, that same gap must later grow to at least five, with both pairs compact, no extra candidate at the separation event, and at least one earlier post-contact widening of that gap by a **reversal**, not just by insertion. For the full survival score, both original pairs must remain compact all the way to the end. A stricter score also disallows extra candidates at any substep. The two kinks cannot pass through one another in cyclic order under these rules.

## Outcomes (counts out of 100,000)

| Growth | Clock | Seed | First clean contact while continuously compact | Re-separated while still compact | Re-separated and compact to finish | Also no extra candidate throughout |
| --- | --- | --- | ---: | ---: | ---: | ---: |
| Fixed | Attempt | Near | 39,666 | 2,149 | 1,287 | 697 |
| Fixed | Attempt | Far | 38 | 1 | 1 | 1 |
| Fixed | Successful only | Near | 40,779 | 3,462 | 7 | 0 |
| Fixed | Successful only | Far | 164 | 10 | 0 | 0 |
| Uniform | Attempt | Near | 9,667 | 59 | 0 | 0 |
| Uniform | Attempt | Far | 0 | 0 | 0 | 0 |
| Uniform | Successful only | Near | 25,889 | 508 | 0 | 0 |
| Uniform | Successful only | Far | 0 | 0 | 0 | 0 |
| Homogeneous | Attempt | Near | 26,492 | 323 | 122 | 72 |
| Homogeneous | Attempt | Far | 1 | 0 | 0 | 0 |
| Homogeneous | Successful only | Near | 36,340 | 1,632 | 0 | 0 |
| Homogeneous | Successful only | Far | 16 | 0 | 0 | 0 |

Zeros are sample outcomes, not impossibility proofs. Homogeneous growth without reversals yielded no encounters, although both original pairs remained compact in roughly 36% of runs for either seed. The contact comparison is descriptive: far seeds rarely make contact, so it is not a matched estimate of what happens *conditional* on contact. Uniform attempts on the fixed ring and growing ring also do not have equal accepted move rates.

For the growing near seed under homogeneous growth with attempts, 14.232% finish with both designated pairs compact, but 3.587% of all trials have lost and recovered that compactness. Only 0.122% satisfy the full encounter and survival criterion, or 0.072% with no extra candidate at any point. Among the 26,492 still-compact clean encounters, 122 (about 0.46%) re-separate and stay compact to the finish.

### Unseeded comparison

At the same size and wall count, the unseeded seed has alternating 4-zero and 3-one runs, and no compact candidates initially. It has one more occupied site than the seeded runs. The mismatch is necessary for this kind of control: for 28 sites and 11 ones, the four possible triple widths sum to 39 (each one-run is counted twice, each zero-run once), so at least one must be 9 or less. Under homogeneous growth with one attempt, 15.099% of these unseeded histories contain at least two compact candidates at some point and 4.685% do at the end. Candidates can overlap. These are false positives for a snapshot-based claim of ancestry, not false positives for the continuity criterion.

### A witness worth inspecting

In the strict witness, the two widths start at (7,8), change to (8,7) at the clean bridge on tick 2, and the bridge gap grows from 3 to 5 in a reversal at tick 8. The same two candidates stay compact, with no competing candidate through tick 28. Insertions at this gap only occur after the gap has already reached 5 in the witness. The listed route is generated from the fixed RNG seed and replayed with literal four-bit reversals.

## Interpretation

Surviving a local interaction while growing is possible, not robust, under the tested rules. The most promising schedule still loses that complete behaviour in well over 99% of all trials. A useful next test is to look for a local restoring tendency: perturb a compact kink and test whether the update rules actively restore it without using its identity or an imposed width cap, including matched move-rate and unseeded controls.

```sh
node research/particle-like-defects/probe13.js
```
