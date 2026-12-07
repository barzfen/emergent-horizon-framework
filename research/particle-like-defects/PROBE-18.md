# Defect probe 18: selective five-site slides protect some kinks and free only some

**Status:** Exact reachability and deterministic 24-move probability propagation on fixed rings. The restricted rule was specified before this comparison. No growth or quantum hardware.

## Rule and controls

Keep the same legal four-site reversals. The selective five-site rule permits reversal of only `00110 ↔ 01100` or the colour complement `11001 ↔ 10011`, still requiring six walls, no singletons, and an actual change. The selected move translates a two-site block inside the reversal window. It knows nothing about the designated kink, its width, or where it sits.

Compare four-only, four plus unrestricted five, four plus only these slides, and an ablation that admits only the complementary legal five-site family (non-slide). When both lengths are available, give length five probability 1/4. Use the same 24-successful-move horizon and [Probe 17](PROBE-17.md)'s within-length attraction weights. Repeat with uniform within-length weights. If only one length is available use it. Reachability uses every move with positive probability, and retention is monitored after every move.

Run all 60 original 36-site layouts, then an additional 60 at 48 sites with the same triple, exterior one-run and three flank placements but longer zero flanks. The previously illustrated (2,2,4) layout motivated the template; on 36 sites its mirror and shifted variants are not independent evidence. No parameter was retuned for the 48-site check, which changes the background geometry but not the internal shape catalogue.

## Outcome

Mean persistent probabilities here use only the 42 initially mobile preparations at each size and are descriptive averages, not population estimates.

| Sites | Rule, with attraction | Previously blocked layouts freed | Mean persistence to move 24 | Mean move and persist | Previously mobile layouts with worse persistence |
| ---: | --- | ---: | ---: | ---: | ---: |
| 36 | Four only | 0/18 | 0.4444% | 0.2714% | — |
| 36 | Four + slide | 6/18 | 0.7200% | 0.4124% | 12/42 |
| 36 | Four + non-slide | 18/18 | 0.00344% | 0.00244% | 42/42 |
| 36 | Four + unrestricted five | 18/18 | 0.0861% | 0.0571% | 34/42 |
| 48 | Four only | 0/18 | 0.4437% | 0.2703% | — |
| 48 | Four + slide | 6/18 | 0.7181% | 0.4104% | 12/42 |
| 48 | Four + non-slide | 18/18 | 0.00308% | 0.00211% | 42/42 |
| 48 | Four + unrestricted five | 18/18 | 0.0856% | 0.0566% | 30/42 |

The uniform weighting control gives the same qualitative separation and the same freed counts. Slide-only five-site access is better on average for the previously mobile group, not uniformly protective: 12 of 42 still do worse at each size.

## Two routes, one obstruction

- **New route:** The balanced (2,2,4) kink already illustrated in Probe 17 can travel using only slides and four-site moves. One shortest sequence is `5@9, 4@12, 4@15, 4@9, 4@14, 5@10`. The exterior gap changes 11→9 and the internal triple is restored.
- **No route:** Selective slides leave the (2,2,5), (3,2,4) and mirrored layouts in four-state compact components. For the balanced (2,2,5) example, every compact state retains width nine and the same exterior gaps; the selective moves that change the gaps would push the width past nine. Unrestricted five-site access can instead reverse `01111` at slot 31 twice, preserving the internal triple and moving it two sites relative to the exterior wall.
- Slots are zero-based and reanchored to the beginning of run 0 at each update. Deterministic path and probability checks use the full labelled run vector and cross-check legal four- and five-site slots against literal cyclic reversal on all 120 seeds.

**Interpretation:** Filtering by the local bit pattern separates two effects. Slides improve average persistence without giving transport to every stuck seed. Non-slides open every stuck seed but strongly reduce persistence for those already mobile. The selective rule did not pass both parts of the test, so growth stays off here. The visible next control is to add just the specific one-wall motif `01111 ↔ 11110` and its complement, rather than restoring the entire non-slide family; check the remaining stuck shapes and the previously mobile group before trying growth.

```sh
node research/particle-like-defects/probe18.js
```
