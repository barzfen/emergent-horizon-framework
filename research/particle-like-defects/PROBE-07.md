# Defect probe 07: grow the background without automatically stretching the pair

**Status:** Exact finite test of a new, colour-symmetric insertion rule. This separates model assumptions about expansion from the persistence of a seeded object. It is not a model of cosmological expansion.

## Compare three protocols

Use the same six-run ring and eight-site pair from [Probe 04](PROBE-04.md), with the same nine-site footprint cap and four-slot reversal rules.

1. **Fixed ring:** no insertions. Reversals alone may translate, deform or widen the pair.
2. **Uniform growth:** insert at a uniformly chosen legal edge-and-colour slot, as before. A run of length L has insertion weight L+1.
3. **Homogeneous growth:** insert only at an edge with two equal-colour sites on each side, all four of the same colour. Choose uniformly among those eligible edges and insert that colour. A run has weight max(L−3,0). The rule checks a four-site neighbourhood, not a run label, the footprint of the pair, or a chosen background region. Every run of length at least four is eligible even if inside the scored pair.

Each tick has one insertion when growing, followed by no reversal, one uniformly sampled reversal attempt, or one uniformly sampled legal word-changing reversal whenever available. The fixed control has the same reversal schedule at each tick. Stop counting continuous survival on the first substep where the original pair exceeds width nine; later recoveries do not count.

## Results

Exact probability of uninterrupted compactness after 24 ticks (24 → 48 sites in the growing cases):

| Growth protocol | No reversals | One reversal attempt per tick | Always a legal change when possible |
| --- | ---: | ---: | ---: |
| Fixed ring | 100% | 40.00547% | 0.12553% |
| Uniform growth | 0.33069% | 0.53732% | 0.00042454% |
| Homogeneous growth | 100% | 44.92153% | 0.05792373% |

The 100% result for homogeneous growth without reversals is automatic for this seed: its three internal runs start shorter than four and cannot become eligible if nothing redistributes width. It is not evidence of self-repair. With a reversal attempt every tick the pair survives doubling much more often than under uniform growth, although the observed gain above the fixed-ring control does not imply extra stability: a larger ring changes how often a uniform reversal attempt hits the motif. At the same growing size and nominal schedule, uniform and homogeneous growth also need not generate equal numbers of successful reversals. The legal-only control still shows a gain over uniform growth, but absolute survival remains below 0.06%.

## Growth can occur around a moving pair

Interleave the three-move witness with one homogeneous insertion in the long exterior one-run before each reversal. The ring grows from 24 to 27 sites while the pair stays short (widths 8 → 7 → 9 → 8), restores its shape, and moves from slot 5 to slot 3 relative to the unchanged starting boundary of that exterior run. This is an existence witness, not a claim about how often such a path occurs.

Nor is the footprint inviolable. In the middle of this witness the interior gap has length four and contains an eligible growth edge. Inserting there would exceed the width cap. At doubling, about 0.000179% of all homogeneous-growth/one-attempt trajectories both stayed compact and had at least one insertion inside. Thus the rule mostly sends growth around this particular motif, but does not identify or forbid growth inside it.

Finally, fixed size alone does not stabilise this pair. Reversing four sites starting at zero-based slot 3 in the seed is legal and produces a ten-site footprint. The fixed-size reversal component is a finite reversible-in-the-graph sense state graph: each changed reversal has its inverse, with positive probability in either schedule. Every state in the seed component can reach the exit witness. With indefinite updating the width cap is therefore eventually exceeded with probability one under either nontrivial fixed-size schedule. This fixed-size conclusion is not an asymptotic claim for the growing protocols.

## Interpretation and next test

Mobility, local stability and background growth are separable. An explicit local insertion rule can let the background grow around a moving pattern instead of continually widening it. Here the rule was chosen to test that separation and still leaves failure under frequent reversals. To make the result less dependent on the seed and the sharp growth cutoff, test moved and unseeded controls, softer insertion weights and matched accepted-reversal rates. Longer life is not yet robust identity.

## Reproduce

```sh
python3 research/particle-like-defects/probe07.py
```

All survival probabilities use exact integer propagation. The code checks the homogeneous growth weight against literal four-site neighbourhoods for 729 run states, repeats the literal witness, and reports checkpoints through 48 ticks.
