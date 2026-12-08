# Defect probe 20: one more five-site flip restores access, but the background matters

**Animation:** [What actually moved? (MP4)](https://github.com/barzfen/emergent-horizon-framework/releases/download/particle-defect-animations-v1/probe-20-what-actually-moved.mp4).

https://github.com/user-attachments/assets/99fc45ed-8c1c-4d03-8e03-4cd3c9251f81

**Status:** Exact finite reachability and deterministic probability propagation on fixed rings. Same 60 layouts at each size as [Probe 18](PROBE-18.md). No growth or quantum hardware.

## Rule and controls

Keep all four-site moves, plus only two five-site motifs and their colour complements and mirrors:

- Slide: `00110 ↔ 01100`.
- Four-site-block flip: `01111 ↔ 11110`.

Both families obey the same wall-count and no-singleton conditions; neither uses labels, position or the width threshold in move selection. The combined rule is tested at a 25% five-site mix, with a 5% sensitivity check. Compare slide-only, flip-only and unrestricted five-site choices at 25%. Otherwise keep the same attraction weights and 24-successful-move clock as Probe 18. All survival and transport readouts require uninterrupted width at most nine. Motion in the first table uses the earlier criterion: recover or retain the starting triple with a two-site change in the exterior zero gap.

## Rates and reachability

Mean rates describe the same 42 starts that already moved under four-site rules at each size; they do not include the stuck group.

| Sites | Added moves | Previously stuck layouts freed | Mean survival | Mean motion and survival | Previously mobile layouts with lower survival |
| ---: | --- | ---: | ---: | ---: | ---: |
| 36 | None | 0/18 | 0.4444% | 0.2714% | — |
| 36 | Slides | 6/18 | 0.7200% | 0.4124% | 12/42 |
| 36 | Four-block flips | 18/18 | 0.4862% | 0.2841% | 13/42 |
| 36 | Both, 25% | 18/18 | 0.7474% | 0.4422% | 12/42 |
| 36 | Both, 5% | 18/18 | 0.4374% | 0.2497% | 12/42 |
| 36 | All five-site moves | 18/18 | 0.0861% | 0.0571% | 34/42 |
| 48 | None | 0/18 | 0.4437% | 0.2703% | — |
| 48 | Slides | 6/18 | 0.7181% | 0.4104% | 12/42 |
| 48 | Four-block flips | 18/18 | 0.4850% | 0.2828% | 15/42 |
| 48 | Both, 25% | 18/18 | 0.7477% | 0.4427% | 12/42 |
| 48 | Both, 5% | 18/18 | 0.4364% | 0.2488% | 12/42 |
| 48 | All five-site moves | 18/18 | 0.0856% | 0.0566% | 30/42 |

The combined 25% rule is the strongest **mean** among tested options for the previously mobile group, not a per-shape improvement. For example, the balanced (3,2,3) on 36 sites goes from 0.8663% to 0.4987% persistent even though the previously studied (2,3,3) rises from 0.6010% to 1.5389%. The newly freed group remains very unlikely to move and last: the mean joint probability under the combined 25% rule is about 0.0283% at either size.

## Did the kink move, or did its reference move?

The old relative-gap measure cannot tell those apart. For the balanced (2,2,5) seed, the shortest two-flip route changes the gap by two but only shifts the **exterior four-site block**. The kink itself stays at the same absolute sites in those two frames.

Carry the location of run 0 through literal cyclic reversals and check two stricter conditions:

1. **Reference fixed throughout.** Both ends of the exterior one-run stay at their starting sites after every move. At both sizes, the reachable transport counts out of 60 are 42 (four only), 48 (slides), 48 (combined), and 48 (all five-site moves). The extra twelve freed relative to the slide rule have *no* compact path with that block fixed throughout.
2. **Reference allowed to move but restored at the end.** All twelve of those starts, at both sizes, do have paths under the combined rule where the kink shifts at least two lab sites, recovers its own shape and remains compact, and the exterior block returns to its original sites and length. For the balanced 36-site (2,2,5) seed the shortest such path is 22 moves. Its physical start changes from 11 to 9; its initial and final run vectors are (11,2,2,5,12,4) and (9,2,2,5,14,4) at the same phase. These are existence checks: the rates in the first table are **not** rates of this stricter event.

This supports cooperative motion in the model, not free propagation against a fixed background. The combined rule is worth carrying into a growing-ring comparison, but count an actual kink displacement separately from motion of its reference and give both outcomes alongside continuity.

```sh
node research/particle-like-defects/probe20.js
```
