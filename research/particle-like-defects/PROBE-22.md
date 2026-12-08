# Defect probe 22: the same move rule changes different routes through shape space

**Animation:** [Same width, different futures (MP4)](https://github.com/barzfen/emergent-horizon-framework/releases/download/particle-defect-animations-v1/probe-22-same-width-different-futures.mp4).

https://github.com/user-attachments/assets/0827c789-bbac-4f08-8477-84046b7ee45d

**Status:** Deterministic finite-state decomposition of [Probe 21](PROBE-21.md)'s 36→72 growth experiment. This is a survival analysis, not a new motion or ancestry measurement. No quantum hardware.

## Setup

Compare (2,3,3) and (3,2,3), both width eight, under homogeneous insertion, short-range wall attraction, and one successful reversal after each insertion. Four-only is the baseline. The combined rule reserves 25% for the two selected five-site families when both lengths are available. A trajectory fails as soon as the original triple exceeds nine after either substep. Both initial triples have lengths at most three, so the first insertion is outside the footprint. They also have no legal exterior four-block flip on the first tick for these preparations.

For each first step, group its probability by resulting internal triple and move family. For each successor separately calculate the probability of surviving the remaining 35 ticks under either rule; paths with the same triple can have different exterior runs, so the backward calculation retains the full run vector. Independently propagate forward to check the total mass. Hybrid schedules switch rules globally once, at a known tick, without reading any scoring label.

## First step

### (2,3,3): slides replace some risky moves with safe moves

| Resulting triple | Four-only probability | Combined probability | Compact? |
| --- | ---: | ---: | --- |
| (2,5,3) | 1/6 | 1/8 | No |
| (3,3,2) | 1/3 | 1/4 | Yes |
| (2,2,3) | 1/3 | 5/12 | Yes |
| (2,4,3) | 1/6 | 5/24 | Yes |

Every added slide on the first tick leads to width seven or nine. Immediate failure falls from 16.667% to 12.500%. But simply switching that first step increases the 36-tick survival only from 0.039261% to 0.040901%; most of the full gain requires continuing to use the rule. The two-tick compactness probabilities already diverge, 69.03% versus 74.26%.

### (3,2,3): slides divert weight away from the existing trajectory

Four-only sends all mass to the width-nine triple (3,3,3) on tick 1. Under the combined rule 75% still takes that route, but the slides split the other 25% equally between (4,2,2) and (2,2,4). **All outcomes remain compact at tick 1**, and the slide successors have width eight. Nonetheless, they have poor prospects if the system then uses four-only: averaged over the successors of either slide, survival through the remaining ticks is about **0.0000284%**, versus **0.067199%** for the original (3,3,3) branch. Thus a smaller footprint is not necessarily a safer state.

The later combined rule does make those two slide branches less fragile than they are under a four-only suffix. Even so, the original (3,3,3) branch fares worse under the combined suffix, and that later loss is the larger part of the total deficit in the simple first-step/suffix comparison. Tick-one retention is 100% for both rules, tick-two retention is about 75% for both, and by tick eight it has fallen to 18.07% under combined moves versus 21.50% under four-only.

## Whole-run control

All entries are survival through tick 36, not probability of recovering at the end after losing compactness.

| Initial triple | Four throughout | Combined only on first tick | Four only on first tick | Combined throughout |
| --- | ---: | ---: | ---: | ---: |
| (2,3,3) | 0.039261% | 0.040901% | 0.152815% | 0.159140% |
| (3,2,3) | 0.067199% | 0.050406% | 0.024127% | 0.022356% |

The effects of the first tick and later ticks need not add independently. Swapping the two seeds' complete exterior arrangements while keeping the internal triples preserves the sign and almost the full size of each effect. This alters the total colour counts in each crossed state but holds n fixed and separates the interior from the original choice of flanks. Under Probe 21's slide-only rule, about 88% of each full improvement or deficit was already present; the additional four-block flip is not needed to produce the contrast.

**Interpretation:** The rule changes which configurations the kink can reach and how likely it is to escape from them. Width alone is a poor predictor: the narrower branches can lead into less durable configurations. A next test could ask whether a label-blind local pattern predicts continuation better than width, then check it on unseen shapes before proposing another rule.

```sh
node research/particle-like-defects/probe22.js
```
