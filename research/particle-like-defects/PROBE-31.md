# Defect probe 31: can static multiplicity explain the directional flip?

**Animation:** [Same loop, different odds (MP4)](https://github.com/barzfen/emergent-horizon-framework/releases/download/particle-defect-animations-v1/probe-31-same-loop-different-odds.mp4).

https://github.com/user-attachments/assets/18f3864a-331d-47c9-beaf-9a3b7ab88a30

**Status:** Exact closed-loop obstruction for the fixed-size [Probe 30](PROBE-30.md) rule. We have not counted chords in the underlying EHF graph or derived the quarter weight.

At fixed ring size, if every microscopic route has an equally weighted reverse, raw edge multiplicities are symmetric. Visible transition probabilities can still differ because the two states have different totals of available routes. But an equilibrium, reversible coarse Markov model of that kind must have weights `m(x)>0` such that `m(x)P(x,y)=m(y)P(y,x)`. The forward/reverse probability ratios multiply to one around every loop: the state weights cancel. This likewise applies to an attempt to explain just the added rate ratios by a single state-count potential.

## One literal loop

At 36 sites, phase zero throughout, run vectors are cyclically ordered starting with zero:

| State | Run lengths |
| --- | --- |
| A | `[11,2,3,3,11,6]` |
| B | `[9,2,5,3,11,6]` |
| C | `[10,2,4,3,11,6]` |

The leading zero-run loses two sites in A → B, then gains one in each slide. Reverse the stated number of bits at the zero-based slot, using the very same site positions when going backwards. This returns the **literal binary configuration**, not a match merely up to a rotation. The phase, ring size and colour totals stay fixed.

| Forward step | Slot | Length | Forward word before flip | Added directional weight forward / reverse | Full directional probability forward / reverse |
| --- | ---: | ---: | --- | --- | --- |
| A → B | 9 | 4 | `0011` | `(1/4) / 1` | `(1/28) / (3/13)` |
| B → C | 8 | 5 | `01100` | `1 / 1` | `(1/8) / (1/12)` |
| C → A | 9 | 5 | `01100` | `1 / 1` | `(1/12) / (1/12)` |

Direct reversal of the bit strings checks the three transitions. The final column is from Probe 30's wall weighting and within-family normalisation, with the 75:25 family choices. The loop product is **1/4** for the added weights alone and **13/56** for the full directional kernel. The baseline kernel gives 1 around **this** loop, which does not establish global reversibility. The blanket variant's full kernel gives 5/7 around this loop: the unchanged choice between separately normalised move families matters, even for a symmetric added discount.

## What this rules out, and what to test

An undirected count of static reversible routes, or a state multiplicity assigned once to each visible ring, cannot reproduce the **exact** Probe 30 directional kernel at equilibrium. This does not rule out a different stabilising bias derived from the substrate, or directionality under growth, a changing supply of chords, or hidden memory that prevents a memoryless coarse description.

Next test: freeze a graph-native move generator (for example, enumerate admissible chord pairs for legal rewires and give each microscopic move the same attempt weight). Verify reciprocal moves in a frozen graph. Then enable the graph's own evolution and measure stretched versus shrinking transitions plus complete loop ratios, without tuning toward 1:4. A local stabilisation result matters more than reproducing that particular hand-set number.
