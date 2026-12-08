# Defect probe 24: screen for kinks that move and stay compact

**Animation:** [The kink moves, the reference stays (MP4)](https://github.com/barzfen/emergent-horizon-framework/releases/download/particle-defect-animations-v1/probe-24-the-kink-moves-the-reference-stays.mp4).

https://github.com/user-attachments/assets/08c8c8ba-419d-46b2-9e34-6c17bbf9de69

**Status:** Deterministic survival probabilities, conditioned motion estimates, and literal site-ancestry replays. Same classical selective-move model as [Probe 23](PROBE-23.md); no quantum hardware.

## Screen and harder test

Use one balanced 36-site preparation for each of the 13 compact interior triples up to mirror symmetry. Rank them **before looking at motion** by the four-tick compactness forecast in Probe 23's synthetic ring (two 12-site zero flanks and a six-site exterior one-run). Use the forecast directly, with no fit to motion outcomes. Test all 13 rather than only the favourites. This reuses the survival catalogue, not a newly held-out set for survival.

The actual task is 24 homogeneous insertions and 24 reversal opportunities (one successful reversal after each insertion when possible), from 36 to 60 sites. The same original triple must stay at width at most nine after each substep. Compute survival probabilities by backward propagation. Sample 8,000 trajectories per seed conditional on that survival; conditional step weights are the original weights times the remaining survival probability. Multiply the conditional hit fraction by survival to estimate the joint rate.

An endpoint hit requires the original internal triple, at least two sites of net reversal-driven movement of its leading boundary, and a change in the persistent site ID at that boundary. Insertions do not count as motion. For the stricter hit, also require that the exterior one-run be on exactly its original ordered site IDs at the end. Record separately whether it ever left those IDs at a sampled substep. Each insertion samples a legal edge uniformly inside its chosen homogeneous run; the original and inserted site labels are used only for scoring. Literal witness replay checks insertion, reversal and ancestry independently.

## Results

All rates below are percent of **all** starts, not just the conditioned survivors.

| Initial triple | Four-tick screen | Compact to tick 24 | Move, restore shape, and stay compact | Also original exterior sites restored |
| --- | ---: | ---: | ---: | ---: |
| (2,2,3) | 56.01% | 1.5004% | 0.1300% | 0.00788% |
| (2,3,3) | 51.26% | 1.3685% | 0.1661% | 0.01197% |
| (3,2,3) | 47.23% | 0.3873% | 0.04735% | 0.00780% |
| (3,3,3) | 41.76% | 0.3302% | 0.05300% | 0.00859% |
| (2,2,2) | 40.66% | 0.1068% | 0.01411% | 0.000467% |
| (2,3,2) | 31.54% | 0.08440% | 0.01524% | 0.000433% |
| (2,2,4) | 31.35% | 0.2307% | 0.01289% | 0.00236% |
| (2,4,3) | 30.94% | 0.8203% | 0.05486% | 0.00349% |
| (2,3,4) | 30.08% | 0.2446% | 0.00807% | 0.00125% |
| (2,4,2) | 29.66% | 0.07639% | 0.01423% | 0.000391% |
| (2,5,2) | 20.76% | 0.05050% | 0.01043% | 0.000316% |
| (2,2,5) | 8.82% | 0.000245% | None sampled | None sampled |
| (3,2,4) | 8.62% | 0.000226% | None sampled | None sampled |

For size-matched pairs of equal starting width, the screen orders survival correctly for 21/22 pairs, the first joint score for 18/21 non-tied pairs, and the stricter joint estimate for 21/21 non-tied pairs. In contrast, it orders movement **conditional on already surviving** correctly for only 13/21 non-tied pairs. Pairs share seeds, so these are descriptive comparisons, not independent trials; the Monte Carlo estimates can also swap close ranks. A useful shortlist does not automatically supply a strong ranking of mobility by itself.

The best point estimate under both joint criteria is (2,3,3), not the screen's first pick, (2,2,3). Its strict count is 70 of 8,000 conditioned survivors (about 0.012% of all starts; a 95% Wilson interval based on the conditional sample is roughly 0.0095–0.0151%). For the two seeds with no motion hit, the samples cannot exclude very rare routes.

## Fixed-background witness

One sampled 24-tick (2,3,3) history starts the kink on original site 11 and finishes it on original site 13 with the same (2,3,3) shape. The original six-site exterior block (IDs 30–35) stays on those sites after every substep, while the ring grows from 36 to 60. This witness illustrates a stronger transport case than measuring a widening gap, or allowing the reference to return only at the end. It is not a typical outcome.

Next: test whether this candidate still beats a same-width control when the clock or growth rule changes. Keep the ancestry criterion fixed and report movement conditional on survival separately from the joint rate.

```sh
node research/particle-like-defects/probe24.js
```
