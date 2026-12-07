# Defect probe 16: shape sweep and growing transport

**Status:** Deterministic finite-state probability propagation for a fixed protocol, plus an exact compact reachability check. This is not a particle identification or a hardware test.

## Protocol

Hold [Probe 15](PROBE-15.md)'s length-2-or-3 wall attraction fixed. Compare its successful-move weights with the uniform successful-move control. Test all 20 ordered compact internal triples (a,g,b) with each length at least two and total width at most nine. Each begins on a 36-site ring with 25 zero sites, 11 one sites and six walls. Seed vectors are (x,a,g,b,y,11−a−b), where x+y=25−g. Balance x and y, then shift two sites from either exterior zero flank to the other for two additional placements. This makes 60 preparations; they are a finite parameter sweep, not independent experimental samples.

- **Fixed:** 24 successful reversals with no insertions.
- **Growing:** 36 ticks of [homogeneous insertion](PROBE-07.md) followed by one successful reversal (or a hold if none exists), from 36 to 72 sites.
- At both insertion and reversal substeps the same internally labelled triple must remain at width at most nine. Scoring labels are never read by the dynamics.
- **Shape-preserving relative displacement:** The original internal triple is recovered or retained while continuously compact, and the adjacent exterior zero gap changes by at least two sites due to *reversals*. In growing runs sum only the changes to that gap during reversal substeps. An insertion in the gap alone cannot score. This is displacement relative to the exterior wall across the gap, not motion against a laboratory frame. Unlike the stricter Probe 15 implementation, the distant one-run need not retain its original length.
- A joint score requires the transport hit and then continued compactness to the end, which the code calculates by weighting each first transport hit by its remaining survival probability. Test growing joint transport for three predeclared balanced interiors: (2,2,2), (2,3,3), (2,5,2).

## Results

The rule improves uninterrupted compactness in all **60 of 60** preparations at fixed size and across doubling. Relative gains vary enormously; some large ratios compare two probabilities very close to zero. The best growth survival is for balanced (3,2,3): from **0.000431%** to **0.067199%**. Even this is about 1 in 1,488 runs under the rule. No claim about rarity beyond the scored model and clock follows.

Of the 60 fixed-ring preparations, 42 permit compact shape-preserving displacement under the existing moves, and the rule improves the joint transport-and-survival score in all 42. The other 18 have exactly two reachable compact run vectors each; neither route gives the required displacement. The blocked central-gap-two shapes are (2,2,4), (2,2,5), (3,2,4) and their mirrors. This is an exact reachability restriction, not a time limit or a result of weighting. The positive weights cannot create a legal path that does not already exist.

| Balanced internal triple | Survive doubling, uniform | Survive doubling, attraction | Move and survive doubling, uniform | Move and survive doubling, attraction |
| --- | ---: | ---: | ---: | ---: |
| (2,2,2) | 0.000366% | 0.000620% | 0.000351% | 0.000597% |
| (2,3,3) | 0.001164% | 0.039261% | 0.001092% | 0.034610% |
| (2,5,2) | 0.000137% | 0.000232% | 0.000137% | 0.000232% |

The length-2-or-3 attraction is not just an improvement for one shape and is not simply pinning the mobile seeds. But a real improvement over a weak baseline is still far from reliable survival under this clock. There is also a separate obstacle for the compact two-state components; changing weights alone cannot resolve it. This probe does not repeat the unseeded-birth control under growth.

Next: vary growth and reversal cadence with matched successful-move counts, or test a change to the allowed moves and check whether it opens the blocked components without destroying the structures that already move.

```sh
node research/particle-like-defects/probe16.js
```

Outputs include all 60 results for both rules. The program can take a minute or two depending on runtime.
