# Defect probe 14: does a stretched kink spring back?

**Animation:** [Same stretch, two outcomes (MP4)](https://github.com/barzfen/emergent-horizon-framework/releases/download/particle-defect-animations-v1/probe-14-same-stretch-two-outcomes.mp4).

https://github.com/user-attachments/assets/3b80d933-9d13-4f09-868b-dc76ab6ea1df

**Status:** Exact finite-state, finite-horizon first passage in the six-run classical model. No growth or quantum hardware during this test.

## Test

Start from [Probe 04](PROBE-04.md)'s 24-site seed `(5,2,3,3,5,6)`. One known legal reversal at slot 3 stretches the original width-8 triple from `(2,3,3)` to `(2,5,3)`. Release the perturbed state under the unchanged reversal rule. Track the same runs by cyclic order: a compact pattern elsewhere is not a recovery. Stop on the first hit of width at most 8 (recovery) or width at least 12 (spread). Hitting width 8 or less need not restore the initial internal triple.

The primary clock counts successful reversals, so an immediate inverse means the *first change* exactly restores the labelled starting run vector. A separate attempted-clock comparison includes failed attempts. With unlimited time and the same fixed ring, ignored failed attempts give the same successful-move chain. No changes are suppressed in the primary experiment. For interpretation we also report the recovery rate conditional on the first change not undoing the stretch.

For size controls, enlarge both exterior zero runs equally before stretching, leaving the original internal triple and the perturbation identical. At 36 sites also put all 12 added sites in each one of the three outside runs in turn. Reversals remain unweighted and do not know the kink identity or width. These controls compare static backgrounds, not a growth process.

## Results

Probabilities by 128 successful reversals. The unfinished mass bounds the amount each rate can still increase at later times (at most 0.000002 percentage points for all rows shown here).

| Initial background | Hit width ≤8 before ≥12 | Immediate undo (subset of recovery) | Recovery given first change did not undo |
| --- | ---: | ---: | ---: |
| 24 sites | 57.834% | 25.000% | 43.779% |
| 36 sites, both zero flanks extended | 50.000% | 25.000% | 33.333% |
| 48 sites, both zero flanks extended | 50.000% | 25.000% | 33.333% |
| 36 sites, only zero flank beside the stretch extended | 49.982% | 25.000% | 33.309% |
| 36 sites, only opposite zero flank extended | 57.834% | 25.000% | 43.779% |
| 36 sites, only exterior one-run extended | 57.789% | 25.000% | 43.719% |

The 50% values for the 36- and 48-site symmetric layouts are rounded numerical summaries of the finite-horizon counts, not claims of exact half for all backgrounds. The conditional column is (recovery − 0.25)/0.75, not an intervention removing a move from the rules. For example, on 24 sites 32.834% of all histories recover *without* an immediate undo; some later restore the original whole run vector, others return to compactness in a different shape. At 36 and 48 sites the corresponding fraction is about 25%.

On 24 sites, the four possible first moves from the stretched state change width by +1, −2, −1 and +1. Extending the flank beside the stretch changes that first +1 to +2, removing the initial mean shrinking drift (−0.25 becomes 0). At the same ring size, increasing the opposite flank or exterior one-run leaves the first-move distribution unchanged and preserves nearly all the small-ring recovery rate. The effect is therefore a dependence on the placement of sites in the background, not evidence for an intrinsic restoring tendency.

### Cutoff and clock checks

- The narrower stopping band (≤9 or ≥11) gives 50% in all three main layouts: two first moves narrow and two widen. One narrowing is the undo.
- Allowing widening to 14 before stopping increases the success rate to 71.468%, 65.809%, 65.789% for 24, 36, 48 sites respectively at the same horizon. This gives the kink more room to wander before being called a failure; it is not increased stability under a changed rule.
- After 128 attempted updates (rather than changes), the principal recovery rates are 57.727%, 49.967%, 49.785%, with unresolved fractions 0.370%, 0.067%, 0.431%. Do not compare equal tick counts across clocks as if the number of reversals were equal.

### Witnesses on the 24-site ring

After the same stretch, one legal path re-compacts from 10 → 9 → 7 without an immediate inverse (four-slot reversals at 9, 3); another spreads from 10 → 11 → 12 (slots 23, 23). Indices are zero-based and relative to the beginning of run 0 at each step. The recovered footprint (width 7) has a different interior from the initial width-8 kink. The script checks all transient moves with independent literal cyclic four-bit reversal enumeration.

## Interpretation

Recovery by a different route is real, but this benchmark does not show that the kink springs back reliably. The apparent recovery advantage is sensitive to a neighbouring run and to the stopping thresholds. Before returning to collisions or growth, a useful control is to try a label-blind local stabilizing rule, pre-specify its physical or mathematical motivation, and test whether it improves recovery *and* still permits transport. A rule directly rewarding the tracked width would only be a positive control.

```sh
node research/particle-like-defects/probe14.js
```
