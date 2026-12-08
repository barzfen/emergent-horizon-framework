# Defect probe 21: selective moves during growth, with a separate motion readout

**Animation:** [A kink moves as the ring grows (MP4)](https://github.com/barzfen/emergent-horizon-framework/releases/download/particle-defect-animations-v1/probe-21-a-kink-moves-as-the-ring-grows.mp4).

https://github.com/user-attachments/assets/2b71b35c-170b-44a9-abf9-a5c149f7db11

**Status:** Deterministic finite-state survival probabilities, conditional Monte Carlo motion estimates, and an exact growing transport witness. No quantum hardware.

## Protocol and readout

Start with four balanced 36-site preparations from [Probe 20](PROBE-20.md), chosen to include an old mobile kink, the former strongest growing kink, a slide-unlocked kink, and one unlocked only by the added flip. Run 36 ticks. Each growing tick inserts one site into a homogeneous four-site neighbourhood, then selects one successful reversal when available. Keep the length-2-or-3 wall attraction. Compare four-site moves alone, 25% selective five-site slides, and a 25% mixture of allowed five-site slides or four-block flips within the five-site branch. Fixed-size controls perform the same 36 update ticks with no insertions. A growth-only control performs no reversals.

Check the original footprint against the nine-site cap after **both** substeps, with no recovery after crossing it. Score movement from the signed shift of the kink’s first boundary at each reversal, following both exterior block boundaries the same way. Insertions alone contribute zero. The movement endpoint requires the original internal triple and at least two sites of net kink displacement summed over reversals. This is not the change of the kink-to-block gap, nor an exact ancestral-site readout in the statistical sweep. Net zero for the block means the two sums cancel; only literal site ancestry checks verify that the same site IDs are recovered.

Survival uses backward probability propagation. To score rare motion without waiting for a rare surviving trajectory in ordinary Monte Carlo, sample 12,000 trajectories conditional on survival: at each step weight every safe option by its probability times its remaining survival probability. Unconditional joint rates are survival times the resulting conditional hit fraction. Probabilities use floating point. Observing no motion in the conditional sample does not prove zero.

## Growth results (percent of all starts)

| Initial triple | Survive doubling, four only | Survive, slides | Survive, slides + flip | Move and survive, four only | Move and survive, slides + flip |
| --- | ---: | ---: | ---: | ---: | ---: |
| (2,2,4) | 0.0000180% | 0.017499% | 0.013256% | 0 observed | 0.000940% |
| (2,2,5) | 0.0000000501% | 0.000000917% | 0.000000460% | 0 observed | 0 observed |
| (2,3,3) | 0.039261% | 0.144790% | 0.159140% | 0.004508% | 0.022253% |
| (3,2,3) | 0.067199% | 0.027788% | 0.022356% | 0.025664% | 0.002862% |

Thus the combined rule improves the (2,3,3) benchmark substantially and hurts (3,2,3), the strongest four-only growing seed. The maximum observed-model survival among these growing rows is still only 0.159%. Under the combined rule at fixed size the (2,3,3) and (3,2,3) survival rates are 0.183537% and 0.031554%; the tradeoff already exists without growth. Growth-only survival is 57.58%, 11.52%, 100%, 100% in table order; no reversal-driven motion is possible in that control.

For (2,2,5), **1,377 of 12,000** conditioned growing survivors under the combined rule have the original shape and a two-site or larger reversal-only gap change attributable solely to the exterior block, with zero net kink movement. None met the actual terminal kink-movement score. This sample illustrates why the old relative gap measure can seriously overcount transport.

## A positive, site-ancestry-checked witness anyway

A separately constructed (2,2,5) path lifts the 22-move fixed-ring route of Probe 20 into a growing ring, then adds seven pairs of compact reversible moves. Every tick is an eligible insertion followed by a legal selected reversal. Track IDs 0–35 for the original sites and assign 36–71 to inserted sites. Literal replay confirms that:

- The ring doubles from 36 to 72 and the same triple stays within the cap after all 72 substeps.
- The internal triple ends as (2,2,5). Its start moves from original site ID 11 to inserted site ID 45, with a net reversal displacement of −2 sites.
- The exterior block finishes on the **same original four site IDs**, 32–35. It did not stay fixed along the way.

The witness proves positive probability under the combined protocol even though none of the 12,000 conditioned samples caught that event for this seed. It is not a typical trajectory or a frequency estimate.

## Interpretation

Growth and actual compact transport can coexist. The substantial shape-to-shape tradeoff and the small absolute probabilities do not support robust particle-like transport. Nor does “the reference block returns” imply motion independent of the background. A useful next experiment should identify why (2,3,3) benefits while (3,2,3) suffers under precisely the same clock and rule, rather than enlarging the allowed family again.

```sh
node research/particle-like-defects/probe21.js
```
