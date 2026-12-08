# Defect probe 27: can a kink make a second kink more likely?

**Status:** Structural obstruction for six runs; exact one-step comparisons and 960,000 unconditioned growing starts for eight runs. This is second-pattern activation, not biological reproduction or a particle claim. Reproduce with `node probe27.js`.

## Six runs: impossible for two disjoint same-kind kinks

A kink here is an interior **one–zero–one** triple at width at most nine. Two disjoint such triples need four different one-runs. Six alternating runs supply only three. The update preserves the cyclic run count and order. Uniformly inserting a bit inside a homogeneous run cannot make new walls, and the allowed reversals preserve all eight or six ordered runs by construction. No schedule, rarity, or label choice can evade this counting obstruction. Two overlapping signatures are not two separate copies. This argument is for the stated motif family, not all possible defect definitions.

## Eight runs: matched controls

Give the model room for two disjoint triples without changing its move lengths, wall weighting or insertion rule. The initial 42-site rings are `[outside, pL, pGap, pR, bridge, 3, 4, 3]`. The predesignated second triple starts at width 10 in all rows. Parent A has `(3,2,3)`; parent B has `(2,2,4)`. For each no-seed control, expand its central gap from two to four and take those two zeros from the far exterior gap. This holds size, colour populations, wall count, the second triple, and the chosen bridge fixed within each comparison. Near has a four-site bridge; far has a 12-site bridge and at least ten sites in the other gap. There is exactly one compact triple in the seeded layout and none in the matched controls at time zero. The site assignments are for scoring only.

One-step rates are exact probability sums, with either one fixed-ring reversal or one normal growing tick. Longer runs have 120,000 starts per layout. Score first compactness of the designated second triple within 12 normal ticks; for retention require it to stay within nine through every substep of the next three full ticks. For retained coexistence also require the original parent to remain compact from tick zero throughout. Other overlapping candidates are allowed in these aggregate rates; the code also logs births with only the two disjoint candidates and a short witness trajectory. Neither moves nor growth see parent or daughter designations. Reversal enumeration is cross-checked against literal bit reversals.

| Bridge | Preparation | Seeded? | One reversal, fixed | First growing tick | Second kink by 12 | Second retained for 3 more | Both continuously compact through retention |
| ---: | --- | --- | ---: | ---: | ---: | ---: | ---: |
| 4 | A | Yes | 29.17% | 27.41% | 66.62% | 39.59% | 22.15% |
| 4 | A | No | 22.92% | 21.53% | 64.24% | 39.37% | — |
| 4 | B | Yes | 31.44% | 29.73% | 67.03% | 40.30% | 18.29% |
| 4 | B | No | 28.13% | 26.58% | 64.35% | 39.35% | — |
| 12 | A | Yes | 25.00% | 23.68% | 62.50% | 43.33% | 29.36% |
| 12 | A | No | 18.75% | 17.71% | 60.87% | 42.84% | — |
| 12 | B | Yes | 27.27% | 25.91% | 63.23% | 43.77% | 23.13% |
| 12 | B | No | 25.00% | 23.68% | 62.96% | 44.44% | — |

## Is the effect local or copying?

- A nearby compact seed modestly increases second-kink activation by tick 12: **66.62% vs 64.24%** for A, **67.03% vs 64.35%** for B. But a far seed also raises activation, and near seeded layouts are worse than far seeded layouts at retaining both. Even with no initial seed, the second kink can appear before the first designated triple ever becomes compact.
- On the **fixed** far A layout, activation in one reversal is **25.00% with a seed vs 18.75% without**. No allowed single move can couple the triples there. Both have the same effective birth-move weight (2 within the four-site family, 0 within the five-site family); the four-site total weights are 6 and 8 respectively. Merely changing how many other moves compete for the single update gives this whole far first-step effect. The near A first-step difference is the same 6.25 percentage points. No claim is made that the full 12-tick near contrast has that same explanation.
- Direct near-bridge activation does occur, but it transfers width among runs already present. For example, **6,384/63,769** of near A's births with its parent continuously compact occurred on a reversal transferring sites between the runs on opposite sides of the chosen bridge. There were none on that bridge in the sampled far A runs.
- The comparison below is conditional on the second kink lasting three more ticks. It counts the daughter in either orientation for B. Switching which shape is seeded does **not** push this readout toward that shape: in both geometries A's shape is more common under seed B than seed A, and B's shape is more common under seed A than seed B. Similar shapes also arise in unseeded controls. This is a negative result for this specific parent-shape readout, not a proof against all inheritance mechanisms.

| Bridge | Preparation | Seeded? | Retained second kink shaped like A | Retained second kink shaped like B (either orientation) |
| ---: | --- | --- | ---: | ---: |
| 4 | A | Yes | 20.74% | 12.42% |
| 4 | A | No | 20.86% | 14.04% |
| 4 | B | Yes | 23.74% | 8.23% |
| 4 | B | No | 25.77% | 7.91% |
| 12 | A | Yes | 27.33% | 17.85% |
| 12 | A | No | 26.45% | 18.91% |
| 12 | B | Yes | 30.39% | 11.92% |
| 12 | B | No | 30.79% | 10.69% |

**Interpretation.** Two distinct compact patterns can emerge and coexist, but the designated daughter is a rearrangement of a pre-existing run triple. A higher birth rate can come from the globally shared update clock, and copying of the parent's shape was not supported. A useful next step would be to separate local update clocks from the shared scheduler and retest parent-driven activation before introducing any rule that can create new walls.
