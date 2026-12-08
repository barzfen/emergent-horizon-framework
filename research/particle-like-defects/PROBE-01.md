# Defect probe 01: a moving boundary pair that widens under growth

**Result: exact mobility in the fixed-size benchmark; negative for persistent fixed-width localisation under this growth rule.** This is a statement about a seeded two-run model, not a particle identification.

## Protocol and readout

Start with two ones and fourteen zeros on a cycle. Keep exactly two domain walls and disallow isolated bits. A fixed local readout detects a short one-block using only the cyclic patterns `0110` and `01110`. It does not read vertex identities or a marker. A single valid window is unambiguous in this sector because there is only one one-run. An isolated unmarked snapshot does not tell us whether the block moved: its translates are equivalent. For motion we compare windows just before and after a reversal at fixed size on the same slot geometry, recording whether the block shifted, not its absolute location or direction.

**Fixed-size control:** With two ones and at least eight zeros, legal word-changing length-three reversals shift the block by one slot in either direction. The move graph on fixed slots is a cycle, reproducing the mobile component of [WHEELER-23](../../probes/wheeler/WHEELER-23.md).

**Growth:** Choose uniformly among legal edge-and-colour insertions. Compare growth alone, one uniform four-slot reversal attempt after each insertion, and choosing uniformly among legal word-changing four-slot reversals when available. A short one-run of length two or three has two translating four-slot moves, each shifting it by two or one slots respectively. Other attempts hold. In this experiment the zero-run starts long and never shrinks. A reversal preserves the colour totals and the two-wall count, so it cannot make the sole one-run shorter.

## Exact results

| Insertions | Still short, any scheduler | Still short and translated at least once, one attempt |
| ---: | ---: | ---: |
| 8 | 61.82% | 34.94% |
| 16 | 32.40% | 24.56% |
| 32 | 11.39% | 10.18% |
| 64 | 2.76% | 2.65% |
| 256 | 0.078% | 0.078% |

The joint measure detects at least one actual reversal-driven shift, not net displacement. Growth alone gives zero on that measure by definition. Choosing a legal change whenever available makes the joint probability equal to the survival probability for any positive horizon, but cannot improve survival.

The exact survival probability is the chance of at most one one-insertion after `t` steps. When the initial ring has size `n0`, the initial run weights (length plus one) are `3` and `n0-1`. Writing `(x)_t` for the rising factorial,
`P_short(t) = (n0-1)_t / (n0+2)_t × [1 + 3t/(n0+t-2)]`.
This tends to zero for fixed `n0` as growth continues. It tends to **5/16**, not one, when `t=n0` and the starting ring grows large. Literal enumeration independently checked legal insertions, legal reversal slots and local windows in **832** rotated word cases at sizes 10–22; the finite probabilities were propagated with exact rational arithmetic and checked against the formula.

## What it means

The two walls never disappear, but the bounded-width object between them usually does. Its walls separate as the one-run grows; this is not an annihilation, nor just a loss of an observer's marker. The short object can move without tagged vertices, yet mobility and conserved wall count are not enough to keep it localised. Merely changing how often reversals succeed cannot fix this particular failure, since no allowed reversal can reduce that run's width.

The two-run sector does not admit a nontrivial control with the same size, colour totals and wall count but a different one-run width. This probe does not claim to solve identity in a crowded background. Next, compare four-run seeds with matching totals and wall counts, one with a short one-run and one without. There an existing four-slot move can transfer sites between different runs of the same colour. Test whether such redistribution actually keeps a short object localised and distinguishable from motifs that arise independently, rather than adding protection by hand.

## Reproduce

Run from the repository root:

```sh
python3 research/particle-like-defects/probe01.py
```
