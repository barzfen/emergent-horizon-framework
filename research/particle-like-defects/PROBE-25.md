# Defect probe 25: single-push recovery during growth

**Animation:** [Same kink, two different pushes (MP4)](https://github.com/barzfen/emergent-horizon-framework/releases/download/particle-defect-animations-v1/probe-25-same-kink-two-different-pushes.mp4).

https://github.com/user-attachments/assets/5613ca2f-e04e-48f4-b069-7fd24d57d4e6

**Status:** Exact finite-horizon probabilities in the classical six-run model, not evidence of a soliton or particle. Run `node probe25.js` to reproduce the [complete per-slot output](probe25.js).

**Credit.** Savyaraj Deshmukh's LinkedIn post about minimal triggers between Faraday-wave states, describing work with Tobias M. Schneider at EPFL, inspired the question: *which small intervention most disrupts recovery?* This probe adapts the question, not their physical model or optimisation method. A legal reversal is an intervention, not a force or an energy measurement.

## Protocol

Start with the two eight-site motifs from [Probe 24](PROBE-24.md), `(2,3,3)` and `(3,2,3)`. On the initial ring, hold growth off and force each legal nontrivial reversal, one at a time. Use the same four-site and selected five-site move sets as Probe 24, conserving the six ordered runs and a minimum run length of two. Slots are zero-based from run 0. Resume homogeneous insertion and the same wall-weighted reversal kernel: one insertion and one successful reversal if available per tick, with nominal 75:25 weights for the four- and selected five-site families.

Test for first return of the same ordered interior run triple, not regeneration somewhere else. Track the distinguished run boundaries by continuity as in Probe 24; the rule sees no tags. Check after growth and after reversal. Score an **immediate undo** only when the first scheduled reversal re-reverses the identical pre-growth sites and restores the seed triple; an insertion inside that segment disqualifies it. All other returns (including growth-only shape restoration and later undos) count separately. Stop at first recovery, spread, or 12 ticks. The primary spread endpoint is going above the larger of the initial width and the immediate post-push width, with an absolute cap of nine. A kick to ten fails this endpoint by definition; it is not evidence of irreversibility. Also compare with the same width-nine limit for every kick and check the ranking after four ticks. These are first-passage results, not survival after recovery.

Use the original 36-site layouts, then match the outer runs at `[11,11,6]` at 36 sites and `[17,17,6]` at 48 sites. Matching outer runs and total width does not also match total binary colour populations. The code cross-checks the move enumerator against literal reversal of the bit strings at the seeds and the first post-push growth states, and checks that outcome probabilities sum to one. Propagation sums transition probabilities directly rather than drawing trajectories.

## Original 36-site layouts

Percentages are conditional on deliberately forcing that one push. “Other return” includes all first returns except exact immediate undo. No growth-only shape restoration was observed before the stopping condition in these cases.

| Seed | Slot | Reversed segment | Post-push triple | Width | Exact immediate undo | Other return | Spread | Unresolved | Other return, common cap 9 |
| --- | ---: | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| `2,3,3` | 9 | `0011` | `2,5,3` | 10 | 0.00% | 0.00% | 100.00% | 0.00% | 0.00% |
| `2,3,3` | 13 | `0001` | `3,3,2` | 8 | 25.00% | 13.47% | 61.48% | 0.05% | 24.32% |
| `2,3,3` | 15 | `0111` | `2,2,3` | 7 | 50.00% | 16.54% | 33.44% | 0.02% | 28.70% |
| `2,3,3` | 16 | `1110` | `2,4,3` | 9 | 17.76% | 23.77% | 58.31% | 0.16% | 23.77% |
| `2,3,3` | 10 | `01100` | `2,2,3` | 7 | 12.50% | 54.04% | 33.44% | 0.02% | 66.20% |
| `2,3,3` | 9 | `00110` | `2,4,3` | 9 | 7.89% | 33.64% | 58.31% | 0.16% | 33.64% |
| `3,2,3` | 10 | `0111` | `3,3,3` | 9 | 25.00% | 32.86% | 42.11% | 0.03% | 32.86% |
| `3,2,3` | 16 | `1110` | `3,3,3` | 9 | 25.00% | 32.86% | 42.11% | 0.03% | 32.86% |
| `3,2,3` | 13 | `10011` | `4,2,2` | 8 | 7.92% | 7.22% | 84.85% | 0.01% | 16.74% |
| `3,2,3` | 12 | `11001` | `2,2,4` | 8 | 7.92% | 7.22% | 84.85% | 0.01% | 16.74% |

## What matters

- The most revealing failure is the `(3,2,3)` control: a five-site slide produces `(2,2,4)` or its mirror. That stays **eight** sites wide, but only **7.22%** recover before widening, aside from immediate undo. Four-site pushes widen the same seed to **nine** sites and recover without immediate undo **32.86%** of the time. Even when both may reach nine sites, the five-site push still does worse (**16.74%** versus **32.86%**). The ranking holds at four ticks, with the exterior matched, and at 48 sites.
- On `(2,3,3)`, a four-site reversal and a five-site slide both lead to the same inside triple `(2,2,3)` with the left and right zero flanks interchanged. They have the same **66.54%** total recovery at the primary threshold, to rounding, but the same-sites immediate undo accounts for **50.00%** after the four-site reversal and **12.50%** after the five-site slide. The non-immediate-undo split therefore reflects how the shape was made, not a large difference in its total chance of recovery.
- The winning compact mover in Probe 24 is not robust to every perturbation: another four-site reversal jumps directly to width ten. More importantly, an innocuous-looking push can leave the width unchanged and still make recovery far less likely.

This gives a shortlist of vulnerable transitions, not a demonstrated tipping point between attractors. Next: match the time since the push and look for the specific follow-on reversals that send `(2,2,4)` outward rather than back. A compact-width threshold is a scoring choice, not a physical boundary.
