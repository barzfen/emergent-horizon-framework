# Defect probe 15: short-range wall attraction can preserve a kink without repairing it

**Animation:** [Protection is not repair (MP4)](https://github.com/barzfen/emergent-horizon-framework/releases/download/particle-defect-animations-v1/probe-15-protection-is-not-repair.mp4).

https://github.com/user-attachments/assets/edc414e5-67fa-4cfb-a54f-41bb8f32a3cd

**Status:** Deterministic finite-state probability propagation (floating point, mass checked at every step) on the fixed six-run model of [Probe 14](PROBE-14.md). No growth, physical-particle identification, or quantum hardware.

## Trial rules

Keep all existing four-slot reversals. Introduce a score C that counts nearby consecutive walls around the whole ring. A run of length L puts its two bounding walls L sites apart. Use four alternatives: C=0; minus the count of length-2 runs; plus the count of length-2 runs; plus the count of length-2 or length-3 runs. These are schematic repulsion and attraction controls, not derived EHF forces. They are colour-symmetric and rotation- and reflection-invariant; each proposal changes C only through its two altered runs. No move reads a width cap, scoring label, origin, or targeted kink.

At each step sample one legal word-changing reversal with weight `min(1, 2^(C_after−C_before))`, normalized over eligible slots. This is the successful-move chain of a Metropolis-style acceptance rule. Match the number of accepted reversals, so a rule cannot appear to help just by slowing down the clock. Do not infer a real time scale or energy from the numerical weights.

## Scoring and results

- **Recovery:** Stretch the known width-8 triple to width 10 using the same proposal as in Probe 14; hit width ≤8 before ≥12 within 96 successful moves, conditional on the first move not exactly undoing the stretch. Less than 0.00004% of the probability is unresolved at that horizon.
- **Persistence:** From the original seed, the same triple stays within nine sites through all 24 successful updates.
- **Transport:** Within 24 successful updates, before any loss of compactness, find the original internal triple shape displaced by at least two sites relative to the start of the external one-run, which must have its original length at the transport event. This checks relative motion and shape, not an absolute position, velocity, or continued lifetime *after* reaching that event.
- **Unseeded births:** At least one width-≤9 candidate appears within 24 moves from the matched control with equal colour counts, flank lengths and wall count but no initial compact candidates.

| Sites | Rule | Recovery excluding first undo | Persistent to move 24 | Transport before loss | Unseeded births |
| ---: | --- | ---: | ---: | ---: | ---: |
| 24 | Flat | 43.779% | 0.126% | 11.095% | 97.421% |
| 24 | Repel at 2 | 39.848% | 0.018% | 6.643% | 96.717% |
| 24 | Attract at 2 | 54.005% | 0.177% | 12.183% | 97.724% |
| 24 | Attract at 2–3 | 43.686% | 0.381% | 11.067% | 97.461% |
| 36 | Flat | 33.333% | 0.062% | 11.198% | 21.728% |
| 36 | Repel at 2 | 30.980% | 0.007% | 6.680% | 18.663% |
| 36 | Attract at 2 | 33.334% | 0.062% | 11.198% | 24.604% |
| 36 | Attract at 2–3 | 33.333% | 0.601% | 13.386% | 18.420% |
| 48 | Flat | 33.333% | 0.062% | 11.198% | 2.807% |
| 48 | Repel at 2 | 30.980% | 0.007% | 6.680% | 1.948% |
| 48 | Attract at 2 | 33.333% | 0.062% | 11.198% | 3.466% |
| 48 | Attract at 2–3 | 33.333% | 0.605% | 13.386% | 2.260% |

The length-2 attraction improves recovery on 24 sites, but not when both exterior zero runs are enlarged. It also raises the rate at which matched unseeded controls make compact candidates at each tested size. Thus its small-ring recovery advantage is not a robust particle criterion.

The length-2-or-3 attraction is different. On the 36- and 48-site rings it raises 24-move persistence by roughly a factor of ten, but still leaves less than 0.61% continuously compact. The probability of the specified transport event rises from about 11.2% to 13.4%; the binder does not simply freeze the kink. The same rule brings no material improvement to post-stretch recovery. Unseeded births fall in the two larger layouts but are still possible. These are results for the specified preparations, not a proof of large-ring scaling.

### Where the difference starts

For the intact seed on the larger rings, the successful-move distribution over width increments (−1, 0, +1, +2) changes from (1/4, 1/4, 1/4, 1/4) to (1/3, 1/3, 1/6, 1/6) under length-2-or-3 attraction. Thus initial widening falls from 1/2 to 1/3. After the stretch, the first move distribution stays uniform over (−2, −1, +1, +2) under both rules. Later recovery rates are likewise indistinguishable at the displayed precision. Preventing initial damage and repairing established damage are distinct.

The next test should challenge the promising rule with moved seeds and different compact interiors, then measure whether any persistent transport survives homogeneous growth. Do not tune only to the original seed or use these fixed-size scores as evidence of a stable particle.

```sh
node research/particle-like-defects/probe15.js
```
