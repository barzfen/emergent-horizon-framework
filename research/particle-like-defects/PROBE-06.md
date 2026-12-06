# Defect probe 06: a shared centre improves, but does not rescue, compactness

**Status:** A finite classical growth test with a prescribed field. It couples location and shape using an explicit graph-distance rule. It does not derive the field from EHF or extend the coherent spectrum of [Probe 05](PROBE-05.md).

## Shared geometry and controls

Use the six-run seed and matched control of [Probe 04](PROBE-04.md). A state carries its full binary ring, its orientation relative to site 0, and its ring height `y` on the cylinder `C_n × Z`. The centre is at `(0,0)`, and a ring site `(x,y)` has distance `|y| + min(x,n-x)`. There are no walls in the height direction and no preferred nonzero height. Start the scored pair's midpoint at angular coordinate 0. Seed heights are 0 and 4; the matched no-pair control starts at 0.

Every occupied site (bit 1) contributes the same amount to the energy:
`E = sum over occupied sites of -1/(1 + distance to centre)`.
There is no energy term for the original run ID, footprint width, number of compact pairs, or a chosen shell. The centre and the distinction between occupied and unoccupied sites are externally supplied.

Each tick uses one uniformly chosen legal edge-and-colour insertion, then one uniform four-slot reversal proposal (use the same admissibility constraints as Probe 04), then one vertical proposal `y → y±1`. Growth is externally driven and is not vetoed by the field. Insertion retains the angular reference site, appending at the wrap edge. For moves that are coupled to the energy, accept with probability `min(1, exp(-beta ΔE))`. The ablation couples **vertical motion only** to the field and leaves reversal acceptance unbiased. The shared-field tests couple both reversal and vertical acceptance at beta 4 and 12. Beta parametrises acceptance bias; the growing system is not a thermal equilibrium.

The local signature and the width cap (9 sites) are unchanged. Original continuity means the initially designated pair stays compact after every insertion and reversal; the designation is scoring only. The joint endpoint flag also requires the original midpoint to be within graph distance four at the end. 'Near' does not mean uninterrupted residence, or asymptotic binding.

## The centre changes the local reversal bias

At height 0, the exact initial four legal changed slots are:

| Slot | Change to pair width | Change to energy |
| ---: | ---: | ---: |
| 1 | -1 | -3/10 |
| 2 | +1 | +1/6 |
| 19 | +2 | +13/60 |
| 23 | 0 | -1/6 |

The shared field accepts the narrowing move and sometimes rejects the widening moves, unlike a uniform reduction in reversal frequency. Including rejected proposals, the expected initial width change per reversal attempt is +0.0833 with no field, +0.0148 at beta 4, and -0.0298 at beta 12. This is a pointwise result before growth, not an invariant sign over all future shapes.

## Paired simulation through doubling

80,000 trajectories per preparation. Within each trajectory every mode receives the same proposal and acceptance random variates. The position-only ablation has exactly the same scored shape outcomes as the no-field run, trial by trial.

| Seed height | Model | Original continuously compact | Also near the centre at finish |
| ---: | --- | ---: | ---: |
| 0 | No field | 0.525% | 0.256% |
| 0 | Position only (beta 4) | 0.525% | 0.509% |
| 0 | Shared field (beta 4) | 0.865% | 0.841% |
| 0 | Shared field (beta 12) | 1.264% | 1.264% |
| 4 | No field | 0.525% | 0.195% |
| 4 | Position only (beta 4) | 0.525% | 0.440% |
| 4 | Shared field (beta 4) | 0.729% | 0.630% |
| 4 | Shared field (beta 12) | 1.038% | 1.034% |

At height 0, shared beta 4 yields 289 improving and 17 worsening discordant trials versus no field, a paired improvement of **0.340 percentage points** (approximate 95% Monte Carlo interval: 0.297 to 0.383). Shared beta 12 yields 612 improving and 21 worsening trials, an improvement of **0.739 points** (0.677 to 0.800). These intervals measure simulation uncertainty for this protocol, not uncertainty about other models or geometries. The baseline agrees with the exact one-attempt value of 0.537% from Probe 04.

At doubling the position-only field puts the original pair midpoint near the centre in 65,535/80,000 height-0 trials, versus 32,624/80,000 without the field, even if the pair has already grown too wide. The unseeded control produced at most one apparent compact pair at the endpoint in any height-0 condition, and none of those endpoints passed the near-centre test. That is a finite sample result, not a prohibition on spontaneous pair formation.

## What it means

Attraction can affect the object itself if it changes which reversals are accepted, rather than just translating the ring. The effect is measurable, but **more than 98% still lose uninterrupted compactness** by doubling at the tested strengths. This is finite-horizon evidence for improved retention, not a stable atom, a derived charge, an energy level, or a claim of survival at arbitrarily large size. The initial local count shows genuinely directional acceptance, but does not establish how much of the full survival gain is due to directional selection rather than an altered accepted-move rate. A useful next control would match that rate and measure width flux around loss events across larger starting sizes.

## Reproduce

```sh
node research/particle-like-defects/probe06.js
```

The script independently verifies 5,956 reversal slots against literal bit reversals, including their energy changes, and checks insertion geometry against literal edge insertions. Optional first argument sets the sample count per preparation.
