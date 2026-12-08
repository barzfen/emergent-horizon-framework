# Defect probe 17: one longer reversal opens the stuck components

**Animation:** [Same kink, one extra site (MP4)](https://github.com/barzfen/emergent-horizon-framework/releases/download/particle-defect-animations-v1/probe-17-same-kink-one-extra-site.mp4).

https://github.com/user-attachments/assets/d2505ea3-4c81-4076-b2db-5e02bcd4fb9e

**Status:** Exact finite reachability plus deterministic finite-state probability propagation on the 36-site rings in [Probe 16](PROBE-16.md). No growth, scattering or quantum hardware.

## Extension

Allow a five-site reversal wherever it changes the word, preserves the six walls and leaves no isolated single site. Keep the same local, colour-symmetric length-2-or-3 wall attraction as Probe 15, unless noted as uniform. Five sites can reverse across a length-two run with unequal pieces of the same colour on either side (for example, `00110 → 01100`). This moves the run by a site and gives a transport step unavailable to four-site reversals. The code cross-checks run transfers against literal cyclic reversals on the 60 seeds and 400 additional six-run states. A lab-frame wall outside the reversed segment is preserved in the literal replay, so a rotated snapshot is not scored as motion.

Keep the width cap at nine after each move. Score transport as the return of the original internal triple at least two sites away relative to its exterior wall (change in the adjacent gap), without ever exceeding the cap. For the probability test, compare 24 successful moves. First choose the legal move length, then draw a slot of that length with the matched local weights. A 25% mix means one-quarter probability of five sites when both lengths are available; if only one length is legal, use that length. In the five-only case hold if no five-site move exists. A separate uniform slot-weight check uses the same length-selection rule.

## Existence: all 18 previously blocked layouts open

| Geometry in Probe 16 | Four only | Five only | Both available |
| --- | ---: | ---: | ---: |
| Originally blocked (18 layouts) | 0 can move | 18 can move | 18 can move |

A clean example is the balanced interior (2,2,4), with full initial lengths `(11,2,2,4,12,5)`. Under four-site reversals, the only compact option is slot 13, which toggles the interior between (2,2,4) and (4,2,2), leaving the exterior gap at 11. All other legal choices would exceed the cap. Five-site reversals at slots **9, 14, 8, 13** produce widths **8 → 9 → 8 → 9 → 8**. The same internal triple returns with the exterior gap reduced from 11 to 9, while the exterior one-run retains length five. Slots are zero-based and reanchored to the start of run 0 each move. The compact component expands from two reachable states with four sites to 370 with five sites for this seed.

## Probability: access has a cost

For the 42 layouts that were mobile already, the table shows mean outcomes over the same 42 equally weighted preparations under attraction. The mean is a descriptive sweep, not a population estimate.

| Five-site mix | Persist through 24 moves | Move and persist | Layouts with lower persistence than four-only |
| ---: | ---: | ---: | ---: |
| 0% | 0.4444% | 0.2714% | — |
| 25% | 0.0861% | 0.0571% | 34/42 |
| 50% | 0.0380% | 0.0290% | 34/42 |
| 100% | 0.0412% | 0.0322% | 30/42 |

All 18 newly mobile layouts have positive joint transport-and-survival probability at each nonzero tested mixture. For the (2,2,4) example the joint rate rises from zero to 0.002836% with a 25% mixture and 0.016742% with five-only. But for the previously mobile (3,2,3) benchmark, a 25% mix reduces survival from 0.8663% to 0.01415%. The cost is not universal: balanced (2,2,2) improves in both metrics at 25% under attraction. Under uniform slot weights the 25%-mix persistence still drops sharply for (3,2,3), from 0.03255% to 0.000333%; this example is not solely a consequence of the attraction rule.

The longer move removes the reachability obstruction, but unfiltered access usually hurts the previously mobile group. A more discriminating next test would classify five-site moves by the local bit patterns and ask whether a strictly symmetric restriction keeps the useful paths without most of the stability cost. Decide the rule on one subset of seeds and test it on the others, without ever scoring the designated kink in the dynamics.

```sh
node research/particle-like-defects/probe17.js
```
