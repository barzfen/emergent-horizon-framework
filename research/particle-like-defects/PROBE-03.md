# Defect probe 03: no restoring bias for the four-run kink

**Status: exact local count and almost-sure loss of uninterrupted shortness.** This closes the indefinite-survival question for the original length-two-or-three one-run in the four-run version of [Probe 02](PROBE-02.md). It is not a no-go theorem for other defects, observables, move sets or growth laws.

## Setup

Write the cyclic run lengths as `(z0, a, z1, b)`, tracking the original one-run `a` only for scoring. All runs have length at least two, and the total number of ones starts at ten or more and never decreases. Growth samples legal edge-and-colour insertion slots uniformly. After each insertion, allow no reversal, one uniform four-slot attempt, or one uniform legal word-changing four-slot reversal when available. Observe shortness after each substep, not only at the end of a whole tick.

A length-four reversal centred on a short zero flank transfers `d = 4 - flank length` sites between the two one-runs. A transfer is legal exactly when its donor retains at least two sites. The two directions each contribute one slot when legal. Reversals centred on a one-run can move that run but do not affect its width.

## Exact geometry

When `a` is 2, 3, or 4, `b` is at least 6, so `b` can donate either 1 or 2 sites.

| Width a | What the reversal slots can do |
| ---: | --- |
| 2 | No narrowing is possible. Active zero flanks can widen the run. |
| 3 | A length-three zero flank provides one narrowing slot (3 → 2) and one widening slot (3 → 4). A length-two zero flank can only widen it (3 → 5). |
| 4 | Every narrowing slot has a widening slot of equal magnitude: both runs can donate either permitted amount. |

This is a pointwise statement, not an average over chosen seeds. Uniform choices of slots give equal weight to paired directions for either reversal scheduler. There is no local *net* restoring bias at these widths, even though individual repairs exist. The finite check covers every four-run state through size 48 with at least ten ones: 120,435 states, including 7,770 at each width in the table.

## Why uninterrupted shortness ends with probability one

Growth extends the tracked run of current length `a` with probability `(a+1)/(n+4)` on a ring of size `n`. While the run remains at width 2, there is at least this chance of leaving width 2 on each growth substep; width 2 cannot last forever because the harmonic sum of these probabilities diverges. It may leave directly for width 4, already a failure.

Every time the run enters width 3, compare the two ways that stay can end: a return to 2, or an exit to width at least 4. At each reversal substep, the probability of an exit is at least the probability of a return, by the slot count above. Growth only contributes to exits. The stay at width 3 cannot last forever, again by the growth hazard. Consequently, regardless of the history on entering width 3, the conditional probability of a return to 2 before an exit is at most one half. Sum the two competing hazards over substeps at which the stay has not yet ended to obtain this bound.

Indefinite shortness would require infinitely many successful returns to 2. The probability of at least `m` such returns before a first exit is at most `2^(-m)`. Hence the first loss of shortness occurs almost surely. This does not rule out a later recovery, another short patch, or a different persistent local signature.

## Match the choice, not just the count

At one frozen state, the first successful uniform slot attempt, repeating without growth, selects uniformly among the legal changed slots. This is exactly what the legal-only scheduler does. Thus the fixed-size chain indexed by successful moves is identical, which the code checks on all 63,147 tested states with a legal move. During growth the schedules can still differ: missed attempts let growth proceed, and time spent in each shape depends on how many moves it offers. Matching only the total number of successes does **not** remove those timing and state-selection effects.

## What to try next

A larger ring with three or more one-runs can supply a short neighbouring one-run, so the paired-slot obstruction no longer holds in every local configuration. For example, in the six-run state `(3,3,7,5,8,2)`, a reversal centred on the first zero-run can move one site from the first one-run to the last (3 → 2 and 2 → 3); the opposite transfer is initially disallowed. But there are already two short patches, and that move only trades their widths. A better candidate is a composite with a local signature for the whole cluster: test whether it regenerates its shape and identity without tracking a named constituent. This is a hypothesis, not a result.

## Reproduce

```sh
python3 research/particle-like-defects/probe03.py
```
