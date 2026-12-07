# Defect probe 19: prime size, local geometry, and return phases

**Status:** Exact finite reachability and deterministic finite-horizon probability propagation. Results apply to the specified ring models. Primality is not a parameter in the update rule.

## Kink transport and retention

Sweep n=35–45 (primes 37, 41, 43; odd composite controls 35, 39, 45; five even sizes). For each n use the same twenty balanced compact triples from [Probe 18](PROBE-18.md). Vary **only** the length of the distant one-run, so the triple and both exterior zero gaps start unchanged. This deliberately changes the colour totals; it is an exterior-geometry sweep rather than an attempt to vary n independently of all run lengths. Compare four-only, four plus selective slides, and four plus unrestricted five, at the same 24-successful-move clock and Probe 18's short-range attraction weights and 25% length mix.

| n | Four only mobile (of 20) | With slides | With unrestricted five |
| ---: | ---: | ---: | ---: |
| 35 | 18 | 20 | 20 |
| 36 | 14 | 16 | 20 |
| 37–45 (each size) | 14 | 16 | 16 |

For sizes 39–45 the matching 24-move persistence means (over the fourteen layouts mobile with four sites at those sizes) are indistinguishable at displayed precision: **0.445792%** four-only, **0.721109%** with slides, **0.086564%** unrestricted. This includes both odd composite controls 39 and 45 and primes 41 and 43. These are not a theorem about all prime sizes.

The change from 36 to 37 in unrestricted mobility looks like a prime effect if one considers only that pair. A same-size control rules out primality as an explanation for that contrast: for the (2,2,5) kink, a 37-site ring is mobile if the extra site goes in either exterior zero gap, but blocked if the extra site goes in the four-site exterior one-run. In the latter placement the run becomes length five; the previous five-slot move `01111 ↔ 11110` can no longer translate the entire run, and exhaustive compact reachability finds no replacement path. Prime size alone is therefore not sufficient to predict mobility.

## A genuine cyclic effect: return phases

This is a separate exact check using both clean two-kink preparations of [Probe 11](PROBE-11.md). Grow only the initial exterior zero-run 0 to produce fixed preparations at each size n=27–45; no actual insertions occur during the test. Keep four-site moves, the two original pairs continuously compact and no extra compact candidate. Enumerate the absolute positions reachable when the original **labelled run-length vector** returns. These are placements of the same profile relative to a fixed reference, not distinct internal kink shapes.

| n | Near: reachable return placements | Far: reachable return placements |
| ---: | ---: | ---: |
| 28 | 7 | 14 |
| 29 (prime) | 29 | 29 |
| 30 | 3 | 15 |
| 33 (composite) | 33 | 33 |
| 36 | 9 | 18 |
| 37 (prime) | 37 | 37 |
| 40 | 2 | 20 |
| 45 (composite) | 45 | 45 |

Every odd size tested reaches all placements for both seeds. Several even sizes only reach a subset, and the subset depends on the seed. For the near 28-site seed, reachable return offsets are 0,4,…,24. Repeatedly adding four would visit all offsets on both 29 and 33 sites. Offset four is reachable on each of those rings, although the underlying reversal paths need not be the same.

**Why prime can matter in principle.** If a legal closed sequence of changes to the internal profile shifts that profile by a nonzero offset d, then repeating that translated sequence visits `n / gcd(n,d)` placements. On a prime ring it visits every placement; on a composite ring this also happens whenever d and n have no common factor. If there is no nonzero return shift, primality cannot create one. There is also a static distinction: a nonconstant bit word on a prime ring cannot coincide with a nontrivial rotation, because such a rotation visits every site. A composite ring allows, but does not force, repeating words. The dynamic return-phase result is not the same as snapshot symmetry and does not make the defect more particle-like.

```sh
node research/particle-like-defects/probe19.js
```
