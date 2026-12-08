# Defect probe 28: can a seed help when updates have separate clocks?

**Status:** Exact initial rates and 960,000 unconditioned continuous-time simulations. Same eight-run layouts as [Probe 27](PROBE-27.md). Reproduce with `node probe28.js`.

## Intervention

Probe 27 used one globally allocated reversal opportunity per tick. A remote structural change could affect the next daughter-producing reversal simply by changing the competing weight. Here each legal reversal has its own exponential clock: rate `0.75/5` for a four-site move or `0.25/5` for a selected five-site move, multiplied by the same penalty as before (`2^min(0, Δs)`, where `s` counts short runs). Each eligible homogeneous insertion edge has its own clock at `1/20`, so a run of length L has growth rate `max(L−3,0)/20`. These time-scale constants are shared between all arms, not fitted. The superposed clocks can be sampled by drawing one exponential waiting time using the sum of rates and choosing an event proportional to its rate. Adding a remote event speeds up the total clock, but does not slow any particular local event's rate.

The readout stays first compactness of the identical pre-existing width-ten daughter triple. Use the matched seeded and unseeded versions of A `(3,2,3)` and B `(2,2,4)` at the same near/far separations. In `near-blocked`, remove only reversals that shift width directly between the one-runs on opposite sides of the short bridge; this does not freeze the bridge or stop other propagation. All other moves and rates are unchanged. Report 80,000 independent trajectories per row at times 2 and 8. These times are not Probe 27 ticks.

## Exact and sampled results

The initial hazard is the sum of the rates of direct births. Curvature is the exact second derivative at time zero of the first-birth probability, computed from the absorbing generator. It captures one event changing what can happen next. The sampler uses the same rate kernel after every event. Enumerated reversal families are cross-checked against literal ring reversals at the seeds.

| Geometry | Layout | Seeded? | Initial hazard | Of which direct bridge | Initial curvature | Birth by time 2 | Birth by time 8 |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: |
| near | A | Yes | 0.325 | 0.025 | -0.22250 | 37.25% | 62.09% |
| near | A | No | 0.325 | 0.025 | -0.22625 | 36.72% | 61.55% |
| near | B | Yes | 0.350 | 0.050 | -0.26500 | 38.89% | 62.79% |
| near | B | No | 0.350 | 0.050 | -0.26750 | 38.45% | 61.59% |
| far | A | Yes | 0.300 | 0.000 | -0.19750 | 35.10% | 59.51% |
| far | A | No | 0.300 | 0.000 | -0.19750 | 35.13% | 59.47% |
| far | B | Yes | 0.300 | 0.000 | -0.19750 | 35.13% | 59.45% |
| far | B | No | 0.300 | 0.000 | -0.19750 | 35.14% | 59.36% |
| near-blocked | A | Yes | 0.300 | 0.000 | -0.19750 | 35.00% | 59.36% |
| near-blocked | A | No | 0.300 | 0.000 | -0.19750 | 35.00% | 59.55% |
| near-blocked | B | Yes | 0.300 | 0.000 | -0.19750 | 35.14% | 59.05% |
| near-blocked | B | No | 0.300 | 0.000 | -0.19750 | 34.75% | 58.61% |

Matched seed minus unseeded contrasts by time 8, percentage points. Intervals are approximate, pointwise 95% Monte Carlo intervals, not adjusted for multiple comparisons.

| Geometry | Layout | Difference (pp) | 95% interval (pp) |
| --- | --- | ---: | ---: |
| near | A | 0.54 | 0.07 to 1.02 |
| near | B | 1.20 | 0.72 to 1.67 |
| far | A | 0.04 | -0.44 to 0.52 |
| far | B | 0.10 | -0.39 to 0.58 |
| near-blocked | A | -0.19 | -0.67 to 0.29 |
| near-blocked | B | 0.43 | -0.05 to 0.92 |

## Interpretation

- **No immediate seed effect.** Each seeded/unseeded pair has exactly the same initial birth hazard. The strong immediate contrast found under the shared update scheduler is absent.
- **A local geometrical effect is real in this model.** A short bridge adds direct birth channels even when the first triple is not compact: in the near cases the added hazard is 0.025 (A) or 0.050 (B) either way. Removing those direct transfer reversals puts the initial hazard and curvature back at the far values for all four layouts.
- **A delayed, small seed effect remains nearby.** At time 8 the matched A contrast is +0.54 pp and B is +1.20 pp; the far contrasts are near zero. The near curvature also differs exactly. Blocking the bridge transfers reduces the late contrasts, but does not establish an exact absence of all distant or indirect interactions. These are layout- and clock-specific effects.
- **This was not a copying test.** It shows that an existing compact seed can slightly facilitate the conversion of an already-present second triple under these nearby layouts. It does not generate new walls, transfer a trait, or undo the negative shape-copying result in Probe 27. If the goal is a particle analogue, next investigate what terminates repeated compact motion rather than treating self-reproduction as a requirement.
