# QCYC-10 — The reason an edge is deleted matters more than the overall deletion rate

25 December 2026, Brisbane. Exact finite probability screen, eight-vertex simple undirected Hamiltonian graphs. Prior QCYC-09 found maximum probability of quaternion-compatible final hosts 0.01204174% (about 1 in 8,304) for independently deleting the split edge with p≈0.6155832 at every insertion. Here only the deletion decision changes.

## Fixed protocol

Choose a distinct edge ab uniformly from the union of Hamiltonian-cycle edges in the current graph. Independently choose E (endpoints), C (endpoints and common neighbours), U (endpoints and union of neighbours) with equal probability. The newborn always joins a,b. Use the graph before insertion to decide whether the original edge ab survives. Define A=N(a) excluding b, B=N(b) excluding a; c=|A intersection B|, u=|A union B|; J=c/u, which is defined because a,b lie on a spanning cycle. A and B are taken from the parent, not from the newborn graph. No target tests occur during growth.

Six primary graph-local policies were declared before evaluation: delete when c>0 or its complement; delete when endpoint degrees equal or its complement; delete with probability J or 1-J. Four exploratory mode-coupled policies (motivated by QCYC-08 growth histories, hence not an independent prediction) delete on E or E/C, or their complements. Constant p=1/2 checks QCYC-09.

Forward propagation over all reachable birth-labelled graph states (not Monte Carlo) tracks all 11 policies' probability masses, including per-step deletion rates. Entire probability mass remains one at each step. Only final eight-vertex host membership in the seven exhaustive target orbits is tested; no selection or change of growth rules on the basis of the target.

## Full results

Exact rational probabilities were independently calculated by weighted reverse enumeration; the forward floating-point probabilities agree with each of the 77 class-policy pairs to absolute <1e-14. Table entries are percentages (not fractions).

| Policy | Mean deletion | Exact hit rate | Independent deletion, matched mean | Independent deletion, matched each step |
|---|---:|---:|---:|---:|
| Delete triangle-supported edge (c>0) | 78.839% | **0.056603%** | 0.008732% | 0.010275% |
| Delete triangle-free edge (c=0) | 0% | 0 | 0 | 0 |
| Delete equal-degree edge | 46.409% | 0 | 0.009855% | 0.016642% |
| Delete unequal-degree edge | 38.362% | 0.007316% | 0.007477% | 0.002576% |
| Delete with probability J | 53.496% | 0.012215% | 0.011372% | 0.013452% |
| Delete with probability 1-J | 20.676% | 0 | 0.002213% | 0.000712% |
| Delete on E | 33.333% | 0.062186% | 0.005855% | 0.005855% |
| Delete on E/C, retain on U | 66.667% | **0.276996%** | 0.011750% | 0.011750% |
| Delete on C/U, retain on E | 66.667% | 0 | 0.011750% | 0.011750% |
| Delete on U | 33.333% | 0 | 0.005855% | 0.005855% |
| Independent p=1/2 | 50% | 0.010714% | 0.010714% | 0.010714% |

Matched-mean control uses the policy's overall mean deletion probability as a constant independent coin; matched-step control uses its five marginal deletion probabilities independently of geometry and attachment. The latter separates graph conditioning from merely changing the deletion rate as growth proceeds. We calculate these control probabilities from exact weighted reverse histories by the five-bit pattern of deletions; no fitted sequence rates guide the propagation.

### Primary finding: local triangle support

Delete the old edge if a third vertex already joins its two endpoints, i.e. a two-edge alternative exists before insertion. This deterministic graph-local rule has no free probability parameter. It reaches target classes 2 and 3 at exact combined rate 8851/15637050 ≈ 0.056603%, one in 1,767 histories. This exceeds even the QCYC-09 optimal constant-probability policy by 4.70×, the matched mean control by 6.48×, and matched step control by 5.51×. The original 14-edge witness (target 1) is not reached by this policy.

The inverse (delete if no triangles) never deletes: the initial triangle has every edge supported; retaining the split edge ensures every newly created edge belongs to a triangle through a chosen endpoint. Thus this property remains invariant under each of E/C/U if old edges are retained. No deletion ever becomes eligible. Equality of endpoint degrees is also insufficient; the inverse-degree rule has one accessible target but falls below the QCYC-09 optimal independent baseline. Graded J approximately matches the optimum, but falls below its own matched-step control.

### Exploratory finding: deletion and attachment should not be treated as independent

Delete the old split edge on E or C, retain it on U. This coupling corresponds to retaining a wider neighbourhood record during union growth; it is inspired by the reconstructed history in QCYC-08 and is not a first-principles law. It reaches all three accessible target classes:

- Target 1: 0.002423411065 (probability)
- Target 2: 0.000073159579 (probability)
- Target 3: 0.000273389162 (probability)

Total = 7219/2606175 ≈ 0.276996%, about one in 361 independent growth histories. This is 23.00× better than the optimal independent p, and 23.57× the control that independently deletes 2/3 of selected edges. Its complement is **not** the same mean, but policy 9 (delete C/U, retain E) is a separate matched-rate control with exactly the same two-thirds deletion probability at each step yet zero positives. The strict complement of E/C is U, which has one-third deletion and zero hits. E-only deletion and C/U deletion are strict complements; E-only deletion is positive, C/U deletion is zero. The U-retain coupling outperforms any of the six predeclared graph-only policies, but its exploratory origin means it needs independent validation.

## Interpretation

The rate of forgetting is not enough. The structural circumstances under which an old connection is deleted matter. A local redundancy property improves the positive rate without imposing an externally tuned p. The even stronger coupling to attachment mode motivates a question: can E/C/U choice and edge persistence follow from one underlying local growth principle rather than two independent rules? Do not infer a universal 2/3 law, preferred physical dimensions, spin, or actual particles. The edge choice still relies on the global spanning-cycle condition; the quaternion turn selector and signed-difference representation remain proposed separately. This is an eight-vertex finite-model result only.

Next test local rule generalization rather than optimize the same seven targets: use other seeds and larger graphs, test whether the half-turn symmetry continues or whether it is a tiny-size coincidence. A larger representative needs an explicitly defined generalization; QCYC-07 degree/triangle detector is exact only for n=8.

## Reproduction

Python 3 standard library plus C++17 compiler:
```sh
g++ -O3 -std=c++17 probe.cpp -o probe
./probe > results.csv
python independent.py
```
protocol.md records the policies declared before their outcomes; targets.txt and qcyc07-classes.json identify the same seven targets. results.csv has per-step rates and all seven class masses for all eleven policies. comparison.json has exact rational totals and individual probabilities plus matched controls; independent-check.txt records the rational cross-check.

## Matched illustrative replay (animation supplement)

Search the successful Rule 8 histories after the complete screen for one that shares every split edge and attachment mode with Rule 9, both choices legal at every step, and equal actual numbers of deletions. This is an illustrative selected witness, not the probability experiment. Start on triangle 4,6,7; insert (newborn, split edge, mode) = (3,4–7,E), (0,3–7,C), (5,6–7,U), (2,0–3,E), (1,2–3,U). Rule 8 deletes E/C and retains U; Rule 9 deletes C/U and retains E. Both delete three edges and retain two. The former host (14 edges) is target 1; the latter (15 edges) has one selected cycle generating C4 instead of Q8. Both groups were independently enumerated using the unchanged selector. Run paired_replay.py to regenerate the verified path and paired-replay.json. The video (animate_qcyc10.py) uses the same sorted-vertex diagram arrangement for each host; physical positions are not inferred. The rates shown at the end are the exact aggregate results above, not rates estimated from this selected pair.
