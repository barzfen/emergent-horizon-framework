# Defect probe 10: how much of the movie must the observer see?

**Status:** Exact finite readout result for the two clean, fixed-size, 28-site preparations in [Probe 09](PROBE-09.md). No growth, physical particles or quantum hardware are modelled.

## Observation rules

The initial lifted run vector (including original pair assignment) is known. Transitions keep both original pairs compact, with no overlapping third candidate. Compare two clocks: one attempted reversal per tick (including legal no-change observations), and one successful reversal per tick. A transition leaving the clean sector is discarded, not converted into a hold.

1. **Pooled windows.** For a given length k, count the oriented binary words of that length at all 28 cyclic starting positions, with multiplicity. Discard the location and order of the windows, but keep a common reading direction. This is a pooled whole-ring measurement made of local reads, **not** one local sensor or a detector that sees only k sites in total.
2. **Sparse whole-ring frames.** See the full oriented ring up to rotation, only at ticks 0, s, 2s, …, with the stride s known. The unobserved intermediate states must also remain clean.
3. **Combined loss.** Thin a pooled-window movie by s = 2 or 3.

Enumeration advances two copies from the same seed. At each sampled tick keep every pair of reachable states with matching observations. A reachable off-diagonal pair means the lifted run state is not unique at that sampling time. A stricter witness has endpoints differing by a four-run rotation (same oriented ring, roles exchanged). A longer observed history might distinguish paths that were ambiguous at an earlier endpoint. We test recoverability of the current lifted state at each sampled tick, not whether unique states recover every skipped transition.

## Results: pooled windows

| Seed and clock | Shortest window for unique lifted state | Shortest window that rules out equal-ring role swaps |
| --- | ---: | ---: |
| Near, attempts | 7 | 6 |
| Near, successful only | 7 | 1 |
| Far, attempts | 10 | 6 |
| Far, successful only | 10 | 5 |

For the near attempted clock, the first 6-site ambiguity is already a reversal versus a hold (slot 17 versus no change), even though a full oriented frame distinguishes them. At length 5 the seven-tick animation witness from Probe 09 still swaps roles. At length 6 roles cannot swap between otherwise identical oriented endpoints, but different shapes remain compatible. A shorter histogram is the prefix marginal of a longer one, so increasing length cannot reintroduce ambiguity.

With stride 2 or 3, the minimum for the near attempted clock rises from 7 to 8, and the other thresholds for **unique lifted state** stay 7 (near successful) and 10 (far under either clock).

## Results: sparse whole-ring frames

| Seed and clock | Tested strides preserving uniqueness | First stride allowing a role swap | First sampled tick with a swap at that stride |
| --- | --- | ---: | ---: |
| Near, attempts | 1–6 | 7 | 7 |
| Near, successful only | All positive strides (parity proof below) | None | — |
| Far, attempts or successful only | 1–5 | 6 | 18 |

For the regimes with a first failing stride, every stride from that point through 13 also has a witness. The far six-step witness uses no holds, so simply counting successful changes does not rescue that preparation. At tick 18 the two endpoints are `(4,4,3,2,6,2,4,3)` and `(6,2,4,3,4,4,3,2)`; the frames agree at 0, 6, 12 and 18, but a complete oriented movie separates them.

**Why the near successful clock is different.** The 96-state successful-move graph is bipartite (checked across all edges), and in every state the four-run role swap takes it into the opposite class. Starting together, any two histories with the same number of successful updates must stay in the same class. Since any distinct clean lifts of the same oriented ring must be related by a four-run rotation (two- and six-run rotations interchange designated and excluded candidates), they cannot match at any known successful-move count. A hold breaks that parity information when the clock counts attempts. The far successful component is not bipartite.

## Interpretation and next control

The measurement can throw away all window locations and still track this benchmark, provided the local words are long enough and the samples are frequent enough. Conversely, seeing the *entire* oriented ring can fail if you miss the intervening changes. In the near preparation, knowing the successful-move count supplies an extra bit of information (parity), without adding a physical marker. None of this supplies a permanent species label or shows tracking with only a bounded number of sensors.

The next test is to give the observer one fixed sensor with a contiguous window, or a small set of such sensors, and compare it against these pooled results. Keep the observation direction and the sensor reference explicit, and do not infer identity from hidden run indices. Then test growth to see whether the required sensor coverage scales with ring size.

## Reproduce

```sh
node research/particle-like-defects/probe10.js
```

The script compares the successful transitions with literal four-bit reversals, replays matching-observation witnesses, and checks the full oriented frame at stride 1 against Probe 09's reachable-state counts.
