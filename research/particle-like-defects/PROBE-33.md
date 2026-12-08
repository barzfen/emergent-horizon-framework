# Defect probe 33: same stretched colours, different repair odds

**Animation:** [Same colours, different repair odds (MP4)](https://github.com/barzfen/emergent-horizon-framework/releases/download/particle-defect-animations-v1/probe-33-same-colours-different-repair-odds.mp4).

https://github.com/user-attachments/assets/bc34ba3e-b36a-4e4f-a1c2-31b0d28554c5

**Status:** Exact finite-horizon forecasts on matched binary observations in the frozen-host model of [Probe 32](PROBE-32.md). Run `node probe33.js`. This tests hidden connectivity as a predictor, not autonomous stabilisation during growth.

## Match visible state and history length

Start from the same labelled 36-vertex cycle and `[11,2,3,3,11,6]` colour-run vector. Enumerate exactly six legal successful reversals on each fixed host, keeping preparation trajectories at width at most 12 and deduplicating microstates at each depth. Keep only states back at the exact initial binary word and phase zero for which the same four-slot stretch at slot 9 is legal. Force that stretch. Every retained ring then displays exactly the same word, with run vector `[9,2,5,3,11,6]`, but their ordered vertices can differ.

Resume uniform sampling among admissible chord-pair rewires (jump clock; hold if none). Condition the first post-stretch move **not** to be the exact reverse of the forced stretch. This removes trivial repairs by immediate undo but allows later restorative moves. Score return to the ordered triple `(2,3,3)` within the next six reversals, before widening beyond ten. Use exact finite-path probability propagation. Returning to any shape at width at most eight is an alternate readout, not the primary target.

The proposed one-step predictor is the fraction of remaining admissible moves that narrow the footprint. Compare it with the total admissible move count and with a two- or four-move forecast; no fit is performed. For the complete host use the same deterministic evenly spaced subset of 64 microstates without consulting outcomes. Pairwise comparisons reuse the same start states and are descriptive, not independent statistical tests.

| Host radius | Matching microstates | Scored | Six-move non-undo repair range | One-step narrowing fraction's pairwise ordering (excluding equal targets) |
| --- | ---: | ---: | ---: | --- |
| 5 | 6 | 6 | 11.92%–45.99% | 11 correct, 0 wrong, 3 tied |
| 6 | 13 | 13 | 0.00%–47.33% | 53 correct, 2 wrong, 23 tied |
| 7 | 32 | 32 | 7.81%–58.20% | 359 correct, 8 wrong, 127 tied |
| Complete | 75 | 64 | 20.04%–20.04% | 0 correct, 0 wrong, 0 tied |

At radius six, the narrowing fraction gets 53 of the 55 unequal-target comparisons it distinguishes right, with 23 predictor ties. A total-degree ranking in the increasing direction gives 35 right and 18 wrong, with 25 ties. The four-step forecast ranks 74 correctly and 3 incorrectly with one predictor tie. The complete graph erases the hidden-order effect: every scored microscopic preparation gives the same 20.04% non-undo repair probability.

## Two matched rings with the same degree

On the same radius-six host, both of the following have **four** legal reversals including the immediate undo. The two histories start at the same labelled cycle. Each pair below is `(zero-based slot, reversal length)`; both then get the same forced `(9,4)` stretch.

- Lower repair: (9,5) → (8,5) → (9,4) → (10,5) → (10,4) → (9,5). Six-move repair after skipping immediate undo: **10.42%**.
- Higher repair: (16,4) → (11,4) → (11,5) → (10,4) → (16,4) → (9,5). Six-move repair after skipping immediate undo: **47.33%**.

Literal replay checks the active edges and exact colour words. Both rings have the undo at slot 9, the one-site narrowing move at slot 15, and the one-site spreading move at slot 16. The lower-repair ring's fourth move is the length-four flip at slot 7, which takes width 10 to 12. In the higher-repair ring it is instead the length-five slide at slot 8, which takes width 10 to 9. The fourth move changes what the ring can do next even when total degree and visible shape agree.

## Interpretation

Yes: hidden chords predict repair here, and counting only the number of legal moves misses the effect. The direction of the moves is a useful short forecast, not a guarantee. Some states with equal degree **and** equal narrowing fraction still differ in six-move repair (at radius seven, a matched example gives 23.01% versus 33.64%). Longer paths matter. The next useful test is whether the same predictor transfers to a growing host and different stretched geometries without choosing favourable preparation histories.
