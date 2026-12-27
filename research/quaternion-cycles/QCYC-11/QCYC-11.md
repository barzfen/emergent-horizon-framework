# QCYC-11 — Do quaternion-compatible regions survive further growth?

25 December 2026, Brisbane. Finite graph experiment, not evidence of physical particles. QCYC-07 identified seven exact eight-vertex host classes generating Q8 under a proposed half-turn/degree-change selector; QCYC-08–10 studied their formation. This probe continues ordinary model growth without protecting a chosen patch.

## Protocol

See protocol.md. Four policies retain the prior uniform distinct spanning-cycle edge choice and equal E/C/U attachment probabilities. A deletes old split edge on E/C, retains on U (best formation rule in QCYC-10). B deletes on C/U, retains on E (its matched 2/3-rate control). T deletes triangle-supported old edges. I independently deletes with probability 2/3.
Exhaustively propagate each of the seven eight-vertex representatives to nine and ten vertices, including all outcomes and their full weights. Separately run 100,000 independent fresh triangle-to-ten trials per policy (400,000 total; seeds 202612310 + policy index). The grown graph is not modified to favour any subset.

At each size inspect every induced eight-vertex subset (one, nine, and 45 subsets for n=8,9,10). The seven exact target types have 75,600 distinct birth-labelled graph masks under all vertex relabellings; their central involutions are tracked equivariantly. Positive = a matching induced subgraph. Track same original eight identities, replacements of one or two old vertices, and any match when the original set is no longer/never positive. These flags can overlap, except "new only" excludes original. A surviving induced motif is not necessarily a surviving local algebra in its environment.

## Part 1: seeded one- and two-birth survival

Independent Python rational one-birth enumeration agrees with C++ forward weights for all 28 seed/policy pairs and all metrics. The C++ enumerator checks probability mass equal to one for two births too. Equal weighting of all seven seed classes (a diagnostic population, not their natural growth distribution):

| Policy | n9 any | n9 same IDs | n9 new only | n9 fixed boundary | n10 any | n10 same IDs | n10 new only | n10 fixed boundary | n10 extended boundary |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| A |45.498%|36.777%|8.721%|8.403%|32.738%|20.201%|12.537%|1.360%|2.752%|
| B |51.239%|36.777%|14.462%|6.784%|35.115%|16.840%|18.275%|0.441%|1.550%|
| T |19.628%|5.166%|14.462%|5.166%|14.916%|1.446%|13.469%|0.229%|0.751%|
| I |46.419%|36.777%|9.641%|7.324%|31.471%|18.370%|13.101%|0.733%|1.315%|

"Same IDs" can include a change to a different target topology. Exact original wiring unchanged is reported separately in exact.csv. "Fixed boundary" means the induced patch's unique central involution Z extends to an automorphism while fixing every outside vertex. "Extended boundary" at n10 additionally allows swapping the two outside vertices. This latter test is exhaustive for involutive extensions preserving that subset, but it is not a compact-sector preservation test. At n9 only the fixed possibility exists. For a fixed outside vertex w, each swapped pair a,b must obey H(w,a)=H(w,b). If not, adjacency acting on e_a-e_b has an outside coefficient H(w,a)-H(w,b), a diagnostic of leakage, not a claim of native time evolution.

For the 14-edge original witness (class 1), A gives any subset 18/42 at one birth, old IDs unchanged 14/42, replacement-only 4/42. B gives any 22/42 (14 old, 8 replacement-only); T gives 8/42 all replacement-only. No one-birth boundary match on this seed. Thus the rule best at making positives at n8 does not maximize immediate induced survival for a patch already present.

However, five other seeds (classes 3–7) do allow a whole-host central symmetry after one birth under at least one policy. For the full stronger test, do not rely on cropped degree counts: for each fixed-boundary positive, enumerate all eight-cycle turns whose half-turn fixes outside vertices and preserves the entire host; require each turn to change full-host degree everywhere on its eight vertices. Close the full selected turn group on the patch, require Q8, not merely one admissible turn. Independent exact Python audit gives these probabilities:

| Seed | A | B | T | I |
|---:|---:|---:|---:|---:|
|1|0|0|0|0|
|2|0|0|0|0|
|3|1/15|1/15|1/15|1/15|
|4|1/8|1/8|1/8|1/8|
|5|7/51|2/51|1/51|13/153|
|6|1/27|1/27|0|1/27|
|7|2/9|1/9|1/27|4/27|

This checks a stronger embedded algebra criterion for seeded n9 only. The n10 and fresh counts below check induced identity and central symmetry, not the full-degree group.

## Part 2: fresh unsteered growth

Counts per 100,000 trials at each size (same histories continued across sizes):

| Policy | n8 induced | n9 induced | n10 induced | n10 positive despite no n8 motif | n9 fixed boundary | n10 fixed boundary | n10 extended boundary |
|---|---:|---:|---:|---:|---:|---:|---:|
|A|267|471|955|860|32|20|33|
|B|0|6|44|44|6|1|2|
|T|52|187|445|440|20|9|12|
|I|6|37|114|111|6|3|5|

No lucky-run selection, no early stopping. A still gives the most fresh induced positives, 0.955% at n10, but only 20/100,000 have a fixed exterior symmetry, 33/100,000 if the outside pair may also exchange. Most are not persistent isolated sectors. Increased number of available subsets is a confounder; the per-graph positive rate is not a density or a transport measure. B's formation was impossible at n8 but it does produce induced motifs at larger size, so the prior result is genuinely size-specific. "Positive despite no n8 motif" compares the same trial's n8 state with its n10 state; it does not require a newly created motif to be unique or isolated.

## Two exact illustrative examples

- Class 1: split edge 1–2, common-neighbour mode, delete old edge. New node 8 replaces old 2 in the only positive induced subset. The induced graph is still class 1, but the now-excluded node 2 attaches asymmetrically to several half-turn pairs (for example 0 but not 4). Its outside links break the central symmetry. This is a vertex-replacement example, not evidence of translational motion.
- Class 3: split edge 1–5, endpoints-only, delete old edge. The original eight become class 1; newborn 8 joins **both** 1 and 5, an opposite pair. All outside connections agree pairwise. The full host (including outside) admits the corresponding half-turn, and the full-degree-change selector still generates Q8 on the patch, whose signed differences do not leak to node 8 under an adjacency diagnostic. This is an embedded algebra witness even after one birth under a proposed rule.

See witnesses.json for precise edges and pairs; full-boundary.json for exact one-birth full-degree audit. All hits are selected illustrations, not frequency estimates.

## Conclusion

The internal graph signature can persist, change identities, and arise fresh at a larger size. Including surrounding links is crucial: most cropped motifs fail boundary symmetry, yet some survive a stricter check of their surrounding wiring and full-degree comparison. There is no evidence yet for lasting transport, robust particle identity, or physical spin. Next test repeated growth and local support of the signed sector without treating all exterior vertices as disconnected; use fresh seeds that pass the full observer criterion, with matched controls and explicit failure rates.

## Reproduce

From this directory (Python 3 standard library and C++17 compiler):
```sh
g++ -O3 -std=c++17 probe.cpp -o probe
./probe exact > exact.csv
./probe fresh > fresh.csv
python independent.py
python full_boundary.py
```
targets.txt stores exact previous seven representatives and their central half-turn permutations. exact.csv is the full 56-row weighted propagation table; fresh.csv is the complete 12-row simulation denominator table. independent.py reproduces the all-one-birth rational check and extracts examples. full_boundary.py independently audits full-degree groups with fixed exterior at n9.
