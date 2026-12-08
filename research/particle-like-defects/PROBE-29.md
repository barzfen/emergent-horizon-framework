# Defect probe 29: which moves end compact travel?

**Animation:** [The flip that opens the gap (MP4)](https://github.com/barzfen/emergent-horizon-framework/releases/download/particle-defect-animations-v1/probe-29-the-flip-that-opens-the-gap.mp4).

https://github.com/user-attachments/assets/07be5f75-bb7b-48fb-9c72-b41e6c38b1cb

**Status:** First-exit analysis under [Probe 26](PROBE-26.md)'s ordinary move law, plus finite exhaustive enumeration. Reproduce with `node probe29.js`.

## Protocol

Use the same three balanced 36-site layouts as Probe 26, with 120,000 unconditioned starts per layout and mode. With growth, each tick is homogeneous insertion followed by an ordinary wall-weighted reversal; without growth, each tick is a reversal opportunity. Stop at the first update that takes the marked-for-scoring triple above width 9, or at 48 ticks. This is **loss of compactness**, not annihilation; a later return from above nine is outside this test.

To isolate kinks already shown to travel, begin the post-transport tally only after an ancestry-verified move–deform–recover cycle as defined in Probe 26. The cycle ends at the original ordered triple, with at least two net reversal-only sites of displacement since it last had that shape, and at a different persistent leading site. These IDs do not affect the moves. Log the exact first exit and classify each realised move by word length, local bit motif up to reversal and colour complement, width before the move, change in width, and whether extra width entered the middle gap or either outer one-patch. Check sampled reversal lists against literal bit reversals and audit that every loss is assigned once.

| Mode | Seed | Travel verified | Later first exits | 4:0011 | 4:0001 | 5:00110 | 5:00001 | Insertion |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Growth | `2,3,3` | 9138 | 9120 | 5810 | 2074 | 911 | 0 | 325 |
| Growth | `2,2,3` | 9449 | 9434 | 5636 | 2356 | 1001 | 0 | 441 |
| Growth | `3,2,3` | 168 | 168 | 71 | 82 | 11 | 2 | 2 |
| Fixed | `2,3,3` | 9894 | 9876 | 6462 | 2367 | 1043 | 4 | 0 |
| Fixed | `2,2,3` | 9895 | 9872 | 6061 | 2610 | 1193 | 8 | 0 |
| Fixed | `3,2,3` | 172 | 172 | 84 | 78 | 6 | 4 | 0 |

## What makes it spread?

- On the growing `(2,3,3)` layout, **5,810 of 9,120 (63.71%)** first exits after travel were `0011 ↔ 1100` or their colour equivalents. Every one of these enlarged the central gap by **two sites**. The same family caused **5,636 of 9,434 (59.74%)** exits on the growing `(2,2,3)` layout. Insertion was the direct cause of only 325 and 441 exits respectively; a fixed ring showed the same main reversal failure.
- The representative transition `[11,2,3,3,11,6] → [9,2,5,3,11,6]` is a legal four-site reversal at slot nine (zero-based). The one-patches remain of lengths two and three; two zeros shift from the left exterior into the central gap. The footprint jumps from eight to ten. That same transition appears as a deliberate push in [Probe 25](PROBE-25.md); here the family dominates even after ordinary observed transport.
- The family alone does not tell you the outcome. The event exposure table shows only **5,810 of 11,969** realised `4:0011`-family moves after travel in the first growing layout cause a first exit. A move of this family elsewhere may narrow the gap, alter a patch, or leave the total width alone. The inverse of the representative move narrows the footprint. Counts are exposure- and geometry-dependent, not a causal estimate of what a ban would do.
- On the `(3,2,3)` layout very few trajectories travel in the first place, and the one-site four-slot expansion competes with the two-site flip. The strong dominance of `4:0011` is not assumed across layouts.

## Exhaustive check

Enumerate every width-at-most-nine ordered six-run composition with run lengths at least two at sizes 36, 48 and 60: 5,411, 12,431, 22,331 compact run vectors, respectively. Allow all four-site and selected five-site moves from Probe 26. No allowed reversal jumps out of compactness from width seven or less. **From width eight, the only possible direct reversal exit is the two-site `4:0011` family.** From width nine, one-site expansion by several other allowed families can also exit. Patch widening is possible in the full state enumeration even though middle-gap widening dominates losses for the mobile seeds tested.

**Next test.** Alter the rate of the two-site flip locally without tagging the kink, and measure compact survival and genuine transport separately. Fewer exits would not count as a win if the change merely pins the kink.
