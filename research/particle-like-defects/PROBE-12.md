# Defect probe 12: two windows see more with fewer sites

**Animation:** [One site makes the difference (MP4)](https://github.com/barzfen/emergent-horizon-framework/releases/download/particle-defect-animations-v1/probe-12-one-site-makes-the-difference.mp4).

https://github.com/user-attachments/assets/8ff79a96-32e5-488a-92e7-de9a7eaa4e42

**Status:** Exact finite readout optimization on the same fixed 28-site clean-sector preparations as [Probe 11](PROBE-11.md). No growth, noise or quantum hardware.

## Test

Place two stationary, oriented windows on the same ring. Read both in known ring coordinates after each tick. For each reachable state, compare every pair of distinct successors; for each fork record the set of physical bits in which the successors differ. A layout works exactly when it sees **at least one bit of every difference set**. If not, take the same history up to that fork; neither window notices the divergence. If so, an observer given the initial lift can recover the next lift from every frame by induction. This concerns full lifted-state recovery, not a permanent physical identity.

The code enumerates all masks formed by one or two circular intervals; intervals that touch reduce to one. For the joint result it uses one layout that must work for both seeds, not one tuned independently to each.

## Results

Numbers are distinct sites read per tick; gaps are unobserved. A window is one contiguous stretch.

| Clock / seed | One window | Two windows, any lengths | Two equal windows, opposite each other |
| --- | ---: | ---: | ---: |
| Attempted updates, either seed or both | 25 | 22 | 22 |
| Successful updates only, near | 24 | 20 | 20 |
| Successful updates only, far or both | 24 | 20 | 22 |

For attempted updates, viewing sites 0–10 and 14–24 works for both seeds. For successful updates only, viewing sites 1–8 and 13–24 works for both. The second case is not just a coverage story: enforcing equal-sized windows costs two sites for the far seed. The quoted minima are exact for these classes of layouts.

### Same number of sites, different outcome

The two 11-site windows at 0–10 and 14–24 leave two blind gaps of three sites. Shift only the second window one site counterclockwise (13–23), and the blind gap at sites 24–27 grows to four. The new layout misses a real difference on the near seed: after reversals at absolute slots 17, 26, 21, compare a hold with a reversal at slot 24. The reversal sends `1000` to `0001`, changing only sites 24 and 27. The shifted layout sees neither; the original layout sees site 24. These are two layouts of exactly the same size.

### What if the detector can use scattered sites?

For the attempted clock the minimal fork constraints are precisely the site pairs separated by 3 or 6 around the ring (56 pairs). All other difference sets contain one of these pairs. In the cyclic order obtained by stepping by 3 modulo 28, any two hidden sites must be at least three steps apart. Thus at most `floor(28/3) = 9` sites can be hidden. Choosing every third site of that order up to the ninth attains the bound: hide sites 0, 9, 18, 27, 8, 17, 26, 7, 16. So **19 scattered sites** suffice and are necessary under the attempted clock, versus 22 in two windows or 25 in one. This is an exact statement for the two tested seeds, not an assumption about larger rings.

## Interpretation

Placement and update cadence are distinct sources of information. Two separated sensors improve the guarantee, but still require seeing most of the 28-site ring. Even selecting individual sites optimally does not make a single small detector sufficient for full tracking here. The next scaling test is to preserve a fixed local rule at larger ring sizes and ask whether required sensor coverage grows with the ring. Distinguish that from the weaker task of catching a particular encounter or inferring one coarse property.

```sh
node research/particle-like-defects/probe12.js
```
