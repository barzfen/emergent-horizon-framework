# Defect probe 30: downweight the gap stretch without stopping travel

**Animation:** [Slow the stretch, leave the repair (MP4)](https://github.com/barzfen/emergent-horizon-framework/releases/download/particle-defect-animations-v1/probe-30-slow-the-stretch-leave-the-repair.mp4).

https://github.com/user-attachments/assets/d2e8664a-7414-4761-a2db-67b62355271f

**Status:** Causal comparison of explicitly altered local move laws within the classical toy model. 85,000 independent unconditioned starts per arm; run `node probe30.js`. Nothing in the intervention uses defect identity, ancestry, or its scoring cutoff.

## Intervention

[Probe 29](PROBE-29.md) found a frequent compactness failure when a four-site `0011 ↔ 1100` reversal transfers two sites from a long run into the short middle gap. Keep every baseline move legal. Compare:

1. **Baseline:** ordinary Probe 26 rules.
2. **Directional:** within the four-site move family, multiply a `0011 ↔ 1100` move's existing relative weight by 1/4 only if it raises the sum of the two changed run lengths clipped individually at six. This catches long-to-short transfers in the diagnosed geometry. Only these two same-colour run lengths can change in this move, so unchanged runs cancel in the score; neither run needs to be designated as part of a kink. A bounded local readout can obtain the clipped lengths. The rule is symmetric under reflection and interchange of bit colours, but intentionally treats a move and its inverse differently.
3. **Blanket:** apply the same factor to every move of that particular pattern, regardless of direction. This also downweights its shrinking inverse.

The relative weights are normalised within the move family, so the factor does not make the final move probability exactly one quarter. The 75:25 family draw, ordinary wall weighting, homogeneous growth and one successful reversal opportunity per tick are unchanged. There were no holds in the sampled arms. All positive-probability paths remain legal; this is not a claim that their probabilities remain equal. For the explicit eight-to-ten-site failure in Probe 29, the directional rule downweights the widening move and leaves its exact shrinking inverse untouched. On the initial `(2,3,3)` fixed ring, first-reversal loss drops from 12.50% to 3.57% under either treatment.

Use the three Probe 29 layouts under growth and an additional fixed-ring control for the main seed. Read at 24 and 48 ticks. Compactness means width at most nine at every substep. A genuine cycle deforms and restores the ordered seed triple while moving at least two net reversal-only sites and ending on a different persistent leading site, as in Probe 26. The sampler uses site IDs only to score these cycles, not to bias moves. Report both unconditional cycle counts and a mobility diagnostic among compact survivors. The latter is affected by selection: treatments change which paths survive, so it is not an independent speed estimate.

## Results

Last four columns count trajectories **out of 85,000** at tick 48. A completed cycle is counted even if the kink spreads later; the last column requires uninterrupted compactness through tick 48.

| Seed | Ring | Rule | Compact at 24 | Two cycles among compact at 24 | Compact at 48 | One or more cycles | Two or more cycles | Two cycles and compact at 48 |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| `2,3,3` | Growth | Baseline | 1.334% | 10.582% | 17 | 6603 | 532 | 7 |
| `2,3,3` | Growth | Directional | 12.528% | 7.832% | 1310 | 14763 | 2522 | 417 |
| `2,3,3` | Growth | Blanket | 8.134% | 4.079% | 515 | 8479 | 788 | 94 |
| `2,3,3` | Fixed | Baseline | 1.480% | 9.300% | 15 | 6985 | 557 | 6 |
| `2,3,3` | Fixed | Directional | 13.568% | 7.639% | 1336 | 15560 | 2653 | 386 |
| `2,3,3` | Fixed | Blanket | 8.728% | 4.300% | 612 | 8907 | 923 | 114 |
| `2,2,3` | Growth | Baseline | 1.484% | 9.199% | 11 | 6683 | 537 | 6 |
| `2,2,3` | Growth | Directional | 13.434% | 7.706% | 1487 | 14514 | 2407 | 473 |
| `2,2,3` | Growth | Blanket | 8.981% | 3.720% | 598 | 8910 | 910 | 138 |
| `3,2,3` | Growth | Baseline | 0.368% | 0.000% | 0 | 94 | 1 | 0 |
| `3,2,3` | Growth | Directional | 2.773% | 0.042% | 84 | 324 | 1 | 0 |
| `3,2,3` | Growth | Blanket | 0.776% | 0.000% | 5 | 152 | 0 | 0 |

- For the main growing `(2,3,3)` layout, the directional rule improved the **joint** result at tick 48 from **7 to 417**, versus **94** under blanket downweighting. Compact survival alone went from **17 to 1,310**. Two-cycle completions at any time before spreading or tick 48 also increased from **532 to 2,522**, so the extra survivors are not all stationary. The `(2,2,3)` layout and the fixed-ring control show the same direction of effect.
- Among paths still compact at tick 24, the fraction that had already completed two cycles fell from **10.58% to 7.83%** for `(2,3,3)`. The directional rule therefore improves the number of genuinely mobile compact histories, but it does not establish unchanged mobility per survivor or per tick. The blanket control is lower still at **4.08%**.
- The `(3,2,3)` control stays compact more often without showing repeatable movement at a useful rate. Neither rule provides a general cure. Even with the directional rule, only **0.491%** of main-layout starts both completed two cycles and stayed compact at tick 48.

**Next check:** freeze the proposed rule and test it on previously unused seed geometries and a longer horizon, or compare displacements under the two rules at matched compact states. Don't treat improved finite-horizon survival as a derivation of particle stability.
