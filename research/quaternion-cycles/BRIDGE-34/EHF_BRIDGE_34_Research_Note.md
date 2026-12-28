# BRIDGE-34 — Selection stability versus environment density

28 December 2026 | Controlled side probe following BRIDGE-33

## Question

Fluffy suggested that selection flicker might be a useful analogue of readability changing with an environment, and proposed a density/degree-margin census. Barz authorised testing the model. Density alone need not increase degree contrast; a dense environment can homogenize degrees. We distinguish raw tour persistence, simultaneous selection of the two inherited quaternion generators, and the entire selected group. No claim about physical measurement, virtual particles or decoherence is made.

## 1. Controlled environment

Use all 24 original BRIDGE roots (20 distinct induced source masks), with eight fixed source vertices and ten exterior vertices, including the stationary receiver vertices and two additional source vertices. Original source centre swaps opposite pairs (0↔1,2↔3,4↔5,6↔7); the receiver's pairs also swap and vertices 8/9 are fixed. Each root begins with exactly two raw inherited Q8 inverse pairs B,C, both selected. Freeze every internal edge of the eight-vertex patch and every internal edge of the ten-vertex exterior. Protect every crossing orbit meeting the already-certified whole-host Hamiltonian cycle. Thus all environments are Hamiltonian, preserve shared centre, and share exactly the same raw source tours within each root.

All 40 possible source–exterior crossing orbits consist of two edges and attach one extra neighbour to each half of one opposite pair. The mandatory crossing orbits differ by root. The remaining optional crossing orbits may be occupied or unoccupied; the density parameter is the **fraction of optional orbits occupied**, not total graph density. Saturation does not make the entire graph complete: the internal source and exterior are frozen. The receiver's original fixed-degree and fixed-crossing conditions are relaxed intentionally for this controlled environment experiment.

For pair i let (d_i) be its frozen/mandatory full-host degree and (c_i) its number of optional orbits. At occupancy (m_i), its degree is (d_i+m_i), and there are (prod_i \binom{c_i}{m_i}) concrete crossing configurations. Condition on total optional occupancy (k=sum_i m_i). Hence coarse state weights are exact, not samples. Raw tours are trivially protected by design; the interesting question is whether the selector remains active.

Track both inherited axes as selected if their original degree inequality holds at every role. They jointly generate the original Q8 as permutations; other selected operations may also exist. Most quantitative tables concern selection of both inherited axes, not the entire selected group being exactly Q8.

## 2. Exact census and survival

Across 24 roots and all 907 root/occupancy combinations, enumerate 257,349 four-pair degree configurations. Weight by their exact combinatorial multiplicity: **3,659,312,136,192** root-counted crossing configurations (not individually enumerated, not independent trials). Verify the summed weights for each occupancy equal the binomial count. Every crossing configuration preserves the certified cycle and the two raw inherited axes.

One unconditioned environmental change swaps one occupied optional centre orbit and one unoccupied optional orbit at fixed k. Its total number of proposals is k(N−k), where N is the number of optional orbits. For pair counts m, transition to m−e_i+e_j has multiplicity m_i(c_j−m_j), including i=j self transitions of the degree vector. This is an exact weighted Markov chain. It is not a connected-touched-local or original fixed-receiver-degree move law.

For each state with both axes selected, compute the first-loss survival probability for 1,2,4,8,16 swaps by iterating that transition chain with all non-selected states absorbing for survival. Draw roots with equal weight; table below pools uniformly sampled within-root configurations **conditional on both selected initially** (weights each root by its initial selected fraction, as in the stochastic controls). Exact fractions are evaluated numerically; the occupancy and transition counts are integers.

| Optional occupancy (rounded per root) | Both selected initially | Both remain selected after 1 swap | after 8 | after 16 |
|---:|---:|---:|---:|---:|
| 10% | 55.4% | 69.1% | 18.5% | 7.57% |
| 30% | 55.4% | 69.6% | 16.9% | 5.60% |
| 50% | 55.1% | 68.6% | 16.1% | 5.14% |
| 70% | 51.6% | 66.4% | 13.6% | 3.56% |
| 90% | 51.7% | 65.8% | 7.85% | 0.89% |

At 0% optional occupancy 13/24 roots select both axes; at 100% all 24 do. Neither extreme admits an optional swap. They are frozen endpoints, not evidence of dynamic survival under ongoing changes. In this cohort the densely filled exterior retains the original fixed internal contrasts, unlike a completely filled whole graph.

Conclusion: no monotonic improvement caused by increasing surrounding edge count. Between 10% and 90%, raw inventory is unchanged but 16-swap selection survival falls by about 8.5-fold. Initial prevalence alone conceals most of this change.

## 3. Connected-touched control

Repeat with actual graph-local connected-touched legality and fixed Hamiltonian-cycle protection, accepting only balanced replacements touching a connected subgraph before and after. Counts are proposals and accepted edits, not physical time. This relaxes the original fixed receiver-degree restriction; it is not a claim about unrestricted native EHF. At each of the five occupancies, take 96 uniform starts per root, unfiltered for initial selection (2,304 per occupancy). Compare free swaps to local rejection control over sixteen proposals, maintaining paired starting seeds. Then independently repeat the local control on an **accepted-edit clock**, stopping only if all possible legal moves are exhausted (none blocked in these trials).

| Optional occupancy | Initially both selected, accepted-clock run | Survived 16 actual accepted local edits | conditional survival |
|---:|---:|---:|---:|
| 10% | 1,243 | 224 | 18.02% |
| 30% | 1,342 | 184 | 13.71% |
| 50% | 1,289 | 167 | 12.96% |
| 70% | 1,220 | 110 | 9.02% |
| 90% | 1,178 | 49 | 4.16% |

11,520 accepted-clock runs, 184,320 accepted local edits, every actual graph retains the Hamiltonian certificate. All starts retained in the results; survival defined conditional on both axes selected initially. The density trend survives even when counting only accepted edits, not the fact that higher-density environments accept more proposals. Local constraints increase survival relative to the unrestricted swap chain; they do not reverse the observed density trend.

On proposal clock, local accepted fractions increase from 16.0% to 29.9% (10%→90%); conditional survival through 16 proposals falls 64.7%→38.3%. These include rejected self steps and are not to be conflated with the accepted-clock table.

## 4. A more direct structural predictor: degree margin

For the two original raw generator pairs define gap (g) as the minimum absolute full-host-degree difference over all their comparisons. Selection of both means (g≥1). One optional orbit swap moves one degree unit from one opposite pair to another, or leaves pair counts unchanged. Therefore every compared difference can change by at most two in magnitude. If initially (g≥3), no single allowed swap can make any required difference zero. This proves **one-edit protection** for those inherited axes; it does not promise multi-step persistence. A gap of 2 may close in one swap transferring from high to low, and a gap of 1 may close when one endpoint changes by one. Local rejection can only remove damaging proposals.

Exact transition census, weighted by concrete start configurations and all proposal pairs across roots/occupancies (not the equal-root conditional table):

| Minimum gap | One-swap loss of simultaneous selection |
|---:|---:|
| 1 | 41.8792% |
| 2 | 13.6189% |
| ≥3 | 0% |

The zero is an elementary bound and independently checked across all applicable coarse states. This identifies a graph-native separation of readability robustness from raw existence. Density is an indirect contextual variable; the minimum degree margin directly predicts susceptibility under the stipulated swap. It is not a new fundamental constant.

## 5. Explicit genuine local flicker without changing a single raw tour

First encountered local witness (root 0, 10% optional occupancy, k=4, accepted during proposal 3). Actual 18-vertex host of 48 edges:

- Before: four opposite-pair full degrees (5,5,4,7). Both raw B and C selected; complete generated source group is exactly Q8.
- Remove (6,11),(7,10); add (4,10),(5,11). This is connected-touched legal and preserves the shared centre and the same recorded full Hamiltonian cycle.
- After: four pair degrees (5,5,5,6). **Zero selected turns; complete selected source group is identity only.**
- Full explicit Hamiltonian-tour inventory: 26 distinct raw signed turns on the fixed source, unchanged exactly. Both inherited pairs B,C remain available.
- Reverse the same legal swap: restore the original graph and original selection exactly. This is stationary environmental selection loss/recovery, not transport or autonomous recoherence. The reverse is a legal constructed control, not a random forward event.

The explicit midpoint graph verifies that disappearance of selected algebra need not imply disappearance of the structure on which selection acts. This is precisely the distinction Fluffy and Barz wanted to examine. The receiver's full recognition performance is still untested here.

## 6. Verification and next direction

Independent verifier reconstructs whole centre-symmetric crossing orbit structure and protected certificates, independently counts 257,349 coarse states over 907 occupancies, checks every exact selected/one/zero count, one-step transition losses and all margin counts, checks 25 explicit flicker witnesses, and explicitly scans all possible raw and selected turns including alternative square-centres in the local witness. Local simulations assert Hamiltonian certificate at every accepted edit; the accepted-clock cohort has no fallbacks or blocked runs. Weighted Markov survival assumes uniform unconstrained orbit proposals as specified and is not a lifetime-vs-defect law for unconstrained graph dynamics.

The most valuable next experiment remains the faithful BRIDGE-33 receiver readout: does it track the raw carrier through the identity-only stage, or does it also flicker? The measured degree gap can now serve as a natural stratification variable. A separate test would allow raw tours themselves to disappear and compare both first-loss distributions using matched initial support geometry and proposal clocks.

## Reproduce

Python 3 standard library. From the extracted bundle:

```sh
python density34.py
python local34.py
python accepted34.py
python verify34.py
```

Archive includes prior root inputs, exact combinatorial census, random-control counts, actual graph witness, independent verification and scripts. No quantum hardware or physical inference is involved.

### Animation

**EHF - When selection flickers.mp4** replays the actual local 48-edge witness, highlights its unchanged internal tours, displays the four degree comparisons before and after the balanced crossing edit, and shows the exact legal reverse as a constructed control. The density chart uses the accepted-edit clock and the margin chart uses the exact unrestricted orbit-swap transition census. The animated markers trace tour certificates rather than physical trajectories. Render using `python animate_bridge34.py` with Pillow, FFmpeg and DejaVu Sans; `--preview` renders key frames.
