# Defect probe 04: a compact pair can move, but rarely survives growth

**Animation:** [A kink that travels (MP4)](https://github.com/barzfen/emergent-horizon-framework/releases/download/particle-defect-animations-v1/probe-04-a-kink-that-travels.mp4).

https://github.com/user-attachments/assets/a87d04b7-199f-4731-8d77-0c2f011b1ad7

**Status:** Exact transport witness and finite survival calculation, plus a seeded Monte Carlo control. The object here is a bounded six-run motif, not a physical particle or a bound state in a derived energy model.

## Readout and matched control

Start from six alternating zero/one runs on a 24-site ring. The seeded lengths are `(5,2,3,3,5,6)`; the matched control is `(5,4,3,4,5,3)`. They have the same zero flank lengths, totals (13 zeros, 11 ones) and six walls. A pair is any two successive one-runs with their intervening zero gap, with **total footprint at most 9 sites**. The seed has one pair of width 8; the control has none. Detect it with at most 11 consecutive bits (including an exterior zero on each side), without named sites. This cap is a test definition, not a consequence of the dynamics.

Use the same growth and scheduling rules as [Probe 02](PROBE-02.md): sample legal insertions uniformly, then either no reversal, one uniform four-slot attempt, or a uniform legal word-changing four-slot reversal (hold if none). A fragmented or widened pair is considered lost as soon as its footprint exceeds 9 at either substep. Run identities are used only to score continuity and not to select moves or find the signature. The endpoint statistic instead counts any visible pair in the unmarked ring.

## Exact mobility

An internal reversal about the middle gap trades one site between the one-runs: the seed's internal widths `(2,3,3)` can become `(3,3,2)` with unchanged footprint. More strongly, a sequence of three legal reversals translates the **complete** pattern two sites to the left while the external six-one run at sites 18–23 stays put. The pair remains the only visible compact pair at every step:

| State | Reversal start (zero-indexed, width four) | Pair start | Footprint |
| --- | ---: | ---: | ---: |
| `000001100011100000111111` | start | 5 | 8 |
| `000001100111000000111111` | 9 | 5 | 7 |
| `000110000111000000111111` | 3 | 3 | 9 |
| `000110001110000000111111` | 8 | 3 | 8 |

The start and end have the same internal widths. This is relative motion, not a rotation of the entire unlabelled ring. The fixed sites are bookkeeping for checking motion; the reversal rules do not see site IDs. The witness establishes possibility under the moves, not a typical rate.

## Growth results

The probabilities in the first table are exact (integer probability propagation, absorbing at first loss after either substep).

| Growth insertions | No reversal | One attempt per step | Legal change whenever possible |
| ---: | ---: | ---: | ---: |
| 8 | 17.74236% | 15.74699% | 1.54727% |
| 16 | 2.10519% | 2.52639% | 0.02223% |
| 24 (doubling) | 0.33069% | 0.53732% | 0.00042454% |
| 48 (tripling) | 0.004660% | 0.014336% | 0.00000000952% |

For growth alone the grouped Pólya weights are 11 inside the pair and 19 outside; at most one inside insertion is allowed before loss. The direct beta-binomial probability matches the integer propagation.

The endpoint readout uses 20,000 simulated trajectories per seed/scheduler. These are empirical counts, not exact endpoint probabilities:

| Reversal schedule | Any pair at doubling, seeded | Any pair at doubling, control |
| --- | ---: | ---: |
| None | 71/20,000 | 0/20,000 |
| One attempt | 199/20,000 | 1/20,000 |
| Always legal when available | 207/20,000 | 83/20,000 |

Zero Monte Carlo hits do not establish zero probability. The exact legal-only survival at doubling is around one in 236,000, consistent with no continuously compact seeds in that 20,000-trajectory sample. The control with growth only cannot develop a compact pair since its footprints can only increase. With reversal, the matched control can generate a compact pair. A final hit need not be the original or a continuously compact object.

## Interpretation

There is a genuine collective motion result: an identifiable compact structure can move relative to its surroundings and carry the same overall shape through internal changes. There is also a small finite-horizon persistence improvement with one reversal attempt at doubling, from roughly 0.33% to 0.54%, unlike the rapid legal-only schedule. Neither rate is evidence of reliable self-maintenance or a large-size survival theorem. Width exchanged within the pair does not by itself correct the growth of the entire footprint. To look for stabilization rather than merely a mobile motif, compare actual influx and outflux across the footprint boundary, and test more than one fixed footprint cap and starting geometry before inferring a general trend.

## Reproduce

```sh
python3 research/particle-like-defects/probe04.py
```

Literal bit-string enumeration checks reversal-slot multiplicities and local readout widths independently on 302 six-run states. The script also reconstructs the transport witness, computes exact short-throughout probabilities, and prints seeded simulation outputs.
