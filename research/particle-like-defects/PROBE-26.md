# Defect probe 26: repeat transport and repair without ancestry in the readout

**Animation:** [The kink does it twice (MP4)](https://github.com/barzfen/emergent-horizon-framework/releases/download/particle-defect-animations-v1/probe-26-the-kink-does-it-twice.mp4).

https://github.com/user-attachments/assets/d425fdda-1564-4b7f-8ddc-6cb7530a5bc2

**Status:** Unconditioned Monte Carlo under the classical six-run rules of [Probe 24](PROBE-24.md). There are repeatable trajectories, but no evidence here for robust or indefinite localisation. Run `node probe26.js` for the full seeded results and checks.

## Protocol

Use the three Probe 24 36-site preparations `[11,2,3,3,11,6]`, `[11,3,2,3,12,5]`, and `[11,2,2,3,12,6]`. Per preparation and mode, draw 250,000 independent trajectories using the ordinary stochastic move law without forcing favourable moves or conditioning on survival. Each growing tick is one homogeneous insertion (eligible edges sampled uniformly) followed by one successful reversal if available. The nominal reversal family weights are 75% four-site and 25% selected five-site, with the same wall weighting as Probe 24. In the fixed-ring control there is one reversal opportunity per tick and no insertion. The same cohort is read at 24 and 48 ticks, after growth to 60 and 84 sites respectively when applicable.

At each substep read the binary ring in a common oriented slot order. The tracker is given the seed location once. Thereafter it matches only compact one–zero–one run triples from visible bits. After growth it allows either endpoint to advance by one slot or stay; after a reversal it allows both endpoints to move by at most four slots and requires overlap. It can see the update type, but not the chosen sites, run roles, or persistent IDs. Ambiguities or no match end a track. Slot order is a stable readout coordinate, not a proof of recovery from unrooted or sparsely sampled snapshots.

Separately audit the chosen continuation against lifted run identity and the simulator's persistent site IDs. A counted cycle must leave its original ordered triple, stay within width nine after every substep, then return to that triple at a different persistent leading site with net reversal-only leading displacement of at least two sites. Compare endpoints from the last time the original triple was seen to its first subsequent restoration. An excursion that restores the shape but misses the motion criterion is reset, not joined to a later one. Two cycles are nonoverlapping; they need not go in the same direction. A simple reverse-then-undo cannot pass the motion criterion. Any first crossing of width nine ends the test even if a later shape might recover. A two-cycle milestone counts even if spreading occurs later in the same tick.

The analysis checks the move kernel against literal reversals, checks reader candidate coordinates against literal rotated binary strings, and includes a deliberately crowded ambiguity control that the tracker must reject. The fixed-background score tests the exact original ordered exterior sites after every substep through the second completion, not just at the endpoint.

## Results

Counts out of 250,000 starts in each row. “Two” is blinded, ancestry-verified. “Same direction” and “fixed exterior” are separate stricter subsets of “two.” “Two + compact” also requires uninterrupted compact tracking through the entire stated horizon.

| Seed | Mode | Ticks | At least one | At least two | Same direction | Fixed exterior | Compact to horizon | Two + compact |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `2,3,3` | Growth | 24 | 18,936 | 1,337 | 671 | 252 | 3,406 | 309 |
| `2,3,3` | Growth | 48 | 19,162 | 1,515 | 757 | 261 | 58 | 24 |
| `3,2,3` | Growth | 24 | 301 | 0 | 0 | 0 | 959 | 0 |
| `3,2,3` | Growth | 48 | 306 | 1 | 1 | 0 | 8 | 0 |
| `2,2,3` | Growth | 24 | 19,212 | 1,360 | 696 | 316 | 3,752 | 383 |
| `2,2,3` | Growth | 48 | 19,472 | 1,541 | 776 | 324 | 43 | 18 |
| `2,3,3` | Fixed | 24 | 20,075 | 1,444 | 736 | 1,443 | 3,854 | 396 |
| `2,3,3` | Fixed | 48 | 20,377 | 1,630 | 835 | 1,628 | 50 | 17 |
| `3,2,3` | Fixed | 24 | 386 | 0 | 0 | 0 | 1,264 | 0 |
| `3,2,3` | Fixed | 48 | 390 | 0 | 0 | 0 | 5 | 0 |
| `2,2,3` | Fixed | 24 | 20,501 | 1,466 | 702 | 1,466 | 4,197 | 368 |
| `2,2,3` | Fixed | 48 | 20,766 | 1,679 | 792 | 1,675 | 51 | 21 |

- For the principal `(2,3,3)` growing layout, **1,337/250,000 (0.535%)** reached a second cycle by tick 24. **309/250,000 (0.124%)** also remained compact through tick 24. At tick 48 only **24/250,000 (0.0096%)** had both a second cycle and uninterrupted compactness. A fixed-size ring did not make lasting compactness common.
- At tick 24 **671** growing starts of that layout completed their first two qualifying cycles in the same direction; **252** completed two with an unchanged exterior. These requirements are not combined in the table.
- Every ancestry-verified two-cycle hit in these separated layouts was tracked from the binary frames alone, and all observed tracking loss was due to spreading. That does not establish blind identity in close encounters or under unrooted readout; the ambiguity control shows why the tracker is allowed to abstain.
- The equal-width `(3,2,3)` preparation produced no two-cycle hits by tick 24 and one with growth by tick 48. The seven-site `(2,2,3)` preparation was competitive with `(2,3,3)`. These are comparisons of the tested layouts, not an isolated effect of the internal triple independent of exterior.

**Interpretation.** Under ordinary updates the same compact pattern can handle more than one deformation and still move; this is no longer just a hand-picked transport sequence. But repeated repair is uncommon, and completing a second cycle does not make indefinitely persistent motion likely. A useful next test is to identify which local transitions terminate the repeats and whether preventing those transitions also kills mobility.
