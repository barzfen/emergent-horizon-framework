# Defect probe 23: a short look ahead predicts persistence better than width

**Animation:** [Same width, different survival (MP4)](https://github.com/barzfen/emergent-horizon-framework/releases/download/particle-defect-animations-v1/probe-23-same-width-different-survival.mp4).

https://github.com/user-attachments/assets/fdc9d304-aba1-490d-9af3-39d48d6cc4af

**Status:** Deterministic finite-state survival probabilities and cross-validated prediction comparisons, following [Probe 22](PROBE-22.md). No motion, readout, or quantum-hardware claim.

## Target and held-out test

For each of the 20 ordered compact triples of [Probe 16](PROBE-16.md) at three flank placements, calculate survival to ticks 1, 4, and 24 under homogeneous insertion and the combined selective reversal rule with short-range wall attraction. Run 60 starts at 36 sites and 60 at 48 sites, with 11 ones initially at each size. Use the same 24-tick target at each size (36→60 and 48→72), not doubling in both cases. Survival means the original triple never exceeds width nine at either substep. Floating-point probability propagation is deterministic.

Predict log10 of 24-tick survival. Fit a linear model with standardized features and ridge penalty 1 (unpenalized intercept), using only 36-site rows. Group a shape with its mirror and all flank placements (13 groups). For prediction error, train leaving the target group out, then score it at each ring size. For ranking two equally wide shapes, fit **one model leaving both groups out**; do not compare predictions from different fits. Count a tie as half. The 504 paired layout comparisons per size reuse shapes and are not independent trials.

Predeclared comparators:

- **Width** only.
- **Static shape:** width, interior gap length, imbalance between the two one-runs, number of interior runs at least four, and the indicator for a two-site gap beside a long (at least four-site) one-run.
- **One-tick forecast:** width and log10 of survival after one tick.
- **Four-tick forecast:** width and log10 of survival after four ticks. These two exact forecasts use the full starting ring; they are not measurements from a local detector.

## Results

| Predictors | 36-site ranked pairs correct | 48-site ranked pairs correct | 36-site mean absolute log10 error | 48-site mean absolute log10 error |
| --- | ---: | ---: | ---: | ---: |
| Width | 50.0% | 50.0% | 1.265 | 1.236 |
| Static shape | 64.3% | 64.3% | 1.237 | 1.197 |
| One-tick forecast | 62.5% | 62.5% | 1.268 | 1.232 |
| Four-tick forecast | 96.4% | 96.4% | 0.370 | 0.364 |

A balanced (2,2,3) and (2,3,2) are both seven sites wide and both always survive the first tick on the 36-site test. By tick four they differ (55.95% and 31.39% survive); by tick 24 they are at **1.5004%** and **0.0844%**, respectively. The first tick misses a difference the next few moves expose.

## Follow-up: can a forecast use only the shape?

As an exploratory control after seeing the first comparison, discard the actual exterior and compute the four-tick feature for that same interior in a standard synthetic ring. For each shape independently, use two equal zero flanks of length 5 or 12 and an external one-run of length 6 for everyone. Fit the same width-plus-forecast model with the same group exclusions. This is a shape-only input transformed using an explicit local-dynamics proxy. It is not claimed to reproduce the actual four-tick probabilities.

| Synthetic zero flanks | 36-site rank | 48-site rank | 36-site log error | 48-site log error |
| --- | ---: | ---: | ---: | ---: |
| 5 each | 85.7% | 85.7% | 0.378 | 0.360 |
| 12 each | 96.4% | 96.4% | 0.260 | 0.224 |

The improvement over width is not just an accident of the original two shapes, and useful information can be extracted from the interior alone by asking how it can evolve for a few ticks. The choice of synthetic exterior does matter. The longer test recipe, two background families and known dynamics are closely related, so this is not validation across unrelated models, nor is high pair ranking the same as accurate absolute probabilities. The test records continuity of the original triple, not whether the kink moves or whether the local pattern uniquely identifies it.

Next: change the growth/flip cadence and test whether the same short-horizon forecast still ranks survival. If it does, use it to sort candidate seeds for the stricter **move and retain shape** test rather than changing moves to reward the forecast.

```sh
node research/particle-like-defects/probe23.js
```
