# Defect probe 08: two compact pairs can exchange width

**Status:** Exact local encounter and finite matched-control calculation. A footprint is an observable, not a species label or a conserved charge. This is not a scattering or annihilation model for physical particles.

## Setup

Use a fixed unmarked 28-site ring with eight alternating runs, preserving the wall count and forbidding isolated bits. The compact-pair readout from [Probe 04](PROBE-04.md) detects a one-run, the following zero-run, and the next one-run if their total width is at most 9. For scoring only, designate the first two one-runs as pair A and the last two as B. The rule never uses those designations.

| Seed | Alternating lengths, starting with zero | Gaps between designated pairs | A, B footprint |
| --- | --- | --- | --- |
| Near | (10,2,2,3,3,4,2,2) | 3 and 10 | 7, 8 |
| Far | (7,2,2,3,6,4,2,2) | 6 and 7 | 7, 8 |

Both preparations have 17 zeros, 11 ones, the same eight walls and identical pair interiors. The control redistributes the exterior zero sites between the two gaps. It exposes both possible routes around the ring; a far preparation can develop a short gap later. The primary bridge is the zero-run between the second and third one-runs.

A bridge reversal is **clean** if there are exactly two compact candidates immediately before and after it, and they are A and B. A clean footprint swap means their unequal widths reverse order exactly in that one bridge move. This does not require clean tracking back to the initial preparation; the test is local to the encounter. A history can count more than one event type.

## Exact one-move interaction

The near seed admits two bridge reversals. The primary gap has length three, so each move transfers one occupied site between its flanking one-runs. The sum of the two footprints is conserved by this bridge move (not by the full dynamics).

| Zero-based slot | Reversed substring | Outcome for A, B |
| ---: | --- | --- |
| 16 | `1000 → 0001` | `(7,8) → (6,9)` |
| 17 | `0001 → 1000` | `(7,8) → (8,7)` |

Both outcomes have exactly the two original pair candidates. The second is an exchange of a width property, not an exchange of their positions or cyclic ordering. The far seed admits no one-step bridge in either gap. Each transition was independently checked in the literal bit word.

## Exact history probabilities after 24 updates

| Initial gap | Schedule | At least one designated transfer | At least one clean designated exchange | At least one clean width swap | Both continuously compact | Ever an extra candidate |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| Near | One attempt | 69.233% | 41.661% | 24.116% | 31.504% | 76.514% |
| Far | One attempt | 1.950% | 0.06136% | 0.0000078% | 25.743% | 82.627% |
| Near | Legal change whenever possible | 94.934% | 49.712% | 32.102% | 0.0682% | 99.974% |
| Far | Legal change whenever possible | 45.133% | 1.905% | 0.01174% | 0.0172% | 99.9999% |

One attempt samples a slot uniformly from the 28 slots, with ineligible attempts holding. Legal-only samples uniformly among eligible word-changing slots; holds only when none exist. Transfer in the far case is after the initial gap changes, not an immediate long-range move. A transfer can be counted even if one pair is too wide to qualify, so the clean statistic is the stronger observable.

Under one attempt, both initially designated near pairs are compact at the endpoint in 47.068% of runs, but in 15.564% of runs they had already lost their joint compactness and recovered it by the endpoint. An extra candidate can overlap a designated pair: it is a warning that local windows do not necessarily specify a unique decomposition into objects, not evidence of a third independent particle.

## Interpretation

A short gap opens a local channel in which the two motifs can trade width without ceasing to resemble their originals at that step. Width is therefore demonstrably transferable rather than an intrinsic species identifier. The rule cannot erase walls or change their cyclic order, so no wall annihilation or demonstrated passing-through occurs. Loss at the readout means losing the bounded pattern, not erasing the constituent boundaries. To look for genuine types, the next comparison should ask for a local signature that predicts outcomes through an encounter and does not just encode current width or silently rely on scoring labels.

## Reproduce

```sh
python3 research/particle-like-defects/probe08.py
```

The code compares legal-slot multiplicities with literal bit reversals in 242 eight-run states and propagates exact integer masses through 48 updates.
