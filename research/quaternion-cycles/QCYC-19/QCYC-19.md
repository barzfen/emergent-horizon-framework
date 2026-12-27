# QCYC-19 — Odd loops, opposite-pair wiring and the source of anticommutation

## Question

QCYC-18 showed that symmetry alone was not enough: a host could retain a four-pair involution and lose the selected quaternion algebra. A random walk explicitly constrained to carry Q8 could find genuine handoffs, but that constraint was an oracle for continuity. Can the difference be understood directly in the graph, and can a graph-only loop criterion improve continuity *without consulting the previous tracked group or a target*?

This is an exact reduction of the proposed EHF-style turn selector. It is not a derivation of a physical field, charge, spin, or particle.

## The four-pair quotient

A selected turn $T=h^2$, where $h$ advances along an eight-vertex Hamiltonian tour, has square $Z=h^4$. Under the full-host selector $Z$ must extend to an automorphism fixing the exterior, and swaps four opposite pairs. Temporarily call the two members of each pair 0 and 1. These arbitrary labels are coordinates, not extra physical quantities.

For each pair of pairs, symmetry implies that its possible cross-connections are of four types:

* absent;
* parallel: 0→0 and 1→1 (bit 0);
* crossed: 0→1 and 1→0 (bit 1);
* both parallel and crossed.

Thus the eight-member induced graph is described (apart from within-pair links) by six two-channel pair edges. Full-host degrees are equal within each opposite pair; the degrees between pairs can differ.

Any eight-vertex Hamiltonian tour whose half-turn is this $Z$ projects to a four-pair cyclic order. Choose one allowed channel bit $b_i$ per link of the ordered four-cycle. Traversing the four edges toggles the member index by $b_0 \oplus b_1 \oplus b_2 \oplus b_3$. **The XOR must be 1** to visit the other member after one lap and restore the start after the second. This is precisely the condition for lifting this four-pair route into an eight-vertex Hamiltonian tour with the specified half-turn. The degree constraint says opposite pairs along the quotient cycle must have unequal full-host degrees. There are only three distinct undirected cyclic orders on four pairs.

The induced two-step turn on the quotient exchanges opposite pairs, a perfect matching $p$, and changes the member bit by $s_i=b_i\oplus b_{i+1}$. The four values satisfy $s_i\oplus s_{p(i)}=1$; hence two turns produce the central reversal. Reversed turns differ by global member-bit complement. For a given opposite matching, exactly two sign classes are possible up to inversion. If an admissible loop order allows both classes, the resulting group cannot be Q8: a regular Q8 action has only one inverse pair of order-four elements for each of its three quotient matchings. If only one matching is available, it cannot generate the full Q8 alone.

### The parity comparison

Two distinct perfect matchings $p,q$ on four objects commute as permutations of the pairs. But their lifted turns can land on the same or opposite member of the resulting pair. For sign functions $s,t$, the difference between the two orders is the bit

$$\Delta_i=s_i\oplus s_{q(i)}\oplus t_i\oplus t_{p(i)}.$$

The quarter-turn constraints make this bit equal for all four $i$. If it is 0, the two lifts commute. If it is 1, their products differ by $Z$, i.e. they anticommute on the signed difference space. This condition uses only the lifted loop channels and bit arithmetic, and is invariant under swapping the arbitrary 0/1 convention of any pair. In the anticommuting case two such turns, their squares and their products generate Q8. If a third unambiguous matching is present, requiring pairwise anticommutation forces it into the same group. Thus the reduced criterion for a fixed center is: at least two degree-compatible odd loop orders, one inverse class per order, and pairwise odd comparison parity. The full-host selector must additionally exclude an active alternative center on that *same* eight-subset: if accepted turns had two distinct squares, their group could not be Q8.

This is a structural characterization of the existing selector, not a new independent physical law. It explains why the same symmetry and mere existence of loops do not suffice; it also offers a gate on a graph without comparing carried vertex identities from a previous state.

## Exhaustive checks

The abstract quotient atlas enumerates all 4^6=4,096 channel patterns and all 15 partitions of four pair degrees into equality classes, a total of 61,440 cases (some abstract configurations need not be realizable with the assigned degrees). For each, enumerate odd lifts, apply the degree restriction, and compare the direct bit-parity criterion to group closure of the selected turns.

| Criterion | Atlas cases remaining |
|---|---:|
| Any odd quotient loop | 33,690 |
| Any degree-compatible odd loop | 17,861 |
| Two or more eligible cyclic orders | 6,122 |
| At least two, all unambiguous | 2,772 |
| Pairwise odd comparison parity | 360 |
| Actual fixed-center Q8 group | 360 |

Of the 6,122, 3,350 admit ambiguous channels/classes, and a further 2,412 have unambiguous classes but fail the parity comparison. Direct XOR and explicit turn composition agree on all atlas entries.

Independent host-level audit: enumerate all 65,536 ordinary eight-vertex graphs invariant under a fixed four-pair reversal (16 binary orbit choices: four within-pair edges and 12 channel bits). Scan **all** possible four-pair centers rather than forcing the construction center. 720 host graphs have Q8, exactly matching the quotient classifier. No alternative-center conflicts arose here, but the logical guard is retained. This denominator differs from QCYC-07's fixed-cycle supergraph screen.

## A controlled example: one crossed channel changes the algebra

Root 0 yielded two legal neighbouring 10-vertex graphs whose chosen center, full degrees of all four pairs, available **degree-eligible loop orders**, and unambiguous inverse classes per order remain the same across a connected two-edge switch. The eight-member pair set is (0,2), (3,7), (5,8), (6,9), with full degrees 4,4,6,7 respectively. Exchange edges (3,6),(7,9) for (3,9),(6,7). This changes the channel between pairs (3,7) and (6,9) from parallel to crossed, with every other channel unchanged. There are still two eligible cyclic orders with unique inverse classes. But one turn's sign class changes and the order-comparison bit goes from 1 to 0.

Before: both order-four turns square to the same half-turn and anticommute on differences; the group of these turns has 8 elements and one nonidentity involution (Q8). After: they still square to the same half-turn but commute; their group has 8 elements and three nonidentity involutions (abelian C4×C2). From vertex 0, executing T then U lands at vertex 3 before the switch, whereas U then T lands at vertex 7, its opposite partner. After the switch both orders land at 7. The whole-host broader check finds two eligible Q8 patches before, zero after. The two graphs are Hamiltonian and the switch changes only the stated parallel/crossed connection. This is the most direct controlled mechanism in the probe.

## Gate quality across stored graph preparations

The prior six labelled QCYC-18 roots form one benchmark; a held-out set of 15 nonisomorphic roots was drawn from the previously saved conditional-growth samples (select first two nonisomorphic per policy/size in file order, excluding all isomorphs of base or earlier selections; one stratum only yielded one after deduplication). These are held-out graph structures for the present test, not draws independently from a physical distribution.

Enumerate every legal one- and two-edge graph relocation with support ≤6 and Hamiltonicity, then independently scan the actual selected group and exact continuity. The candidate screen enumerates all legal moves, not just successful ones. The quotient classifier's exact-mask prediction agrees with the broad independent eight-tour group scanner on every symmetry-positive graph in both batches.

| Candidate screen | Base six roots | Held-out 15 roots |
|---|---:|---:|
| All legal | 338,696 | 613,063 |
| At least one four-pair involution | 2,532 | 14,375 |
| Odd quotient loop | 1,582 | 14,121 |
| Degree-compatible odd loop | 1,402 | 10,887 |
| Two eligible orders | 714 | 6,929 |
| At least two and unambiguous | 546 | 1,683 |
| Compatible comparison parity | 312 | 709 |
| Contains any selected Q8 | 312 | 709 |
| Carries original selected group | 284 | 337 |

The parity rule predicts Q8 *presence* perfectly here (1,021/1,021 gated graphs contain Q8), but does not ensure the same Q8 is transported. 621 of 1,021 compatible moves carry the old group. First-step carry precision on symmetry-gated moves is 284/2,532 (11.22%) in the base set, 337/14,375 (2.34%) held-out. On the compatible subset it is 284/312 (91.03%) and 337/709 (47.53%). These are pooled candidate counts, not uniform-root probabilities. Graphs with a different or disconnected algebra explain why we cannot equate static existence with identity continuity. Unambiguous orders without comparison parity are substantially weaker.

## Target-blind graph policies

Run 200 trials for every root, 32 accepted-step horizon, two graph-only gates: (3) existence of some center with at least two eligible unambiguous quotient loop orders; (4) that plus comparison parity. Sample legal graph candidates uniformly, reject candidates failing the gate, then test actual continuity independently. Do not select the old patch, compare its group, privilege transport, or use any target in the choice of move. Both gates are supplied modeling constraints, and gate 4 is essentially a structural test for algebra *presence* in these cases; it is not an unbiased natural dynamics or independent evidence of a field. Abort the trial if 100,000 raw proposals fail to find an accepted graph (one cap exhaustion occurred in gate 4). Track loss remains terminal even if another Q8 exists.

| Gate | Trials | ≥1 carry | ≥2 | ≥4 | ≥8 | ≥16 | ≥32 | ≥1 genuine handoff | ≥2 genuine |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Unambiguous loops only | 4,200 | 1,351 | 414 | 55 | 1 | 0 | 0 | 2 | 0 |
| Compatible comparison parity | 4,200 | 2,509 | 1,697 | 928 | 374 | 120 | 27 | 38 | 5 |

Gate 4 used 40,788,036 raw proposals, delivered 11,068 successful carry steps, 410 membership-changing steps and 44 genuine membership-changing steps. 330 trials replaced at least one member and 321 ended with a changed set. In the base roots, 9/1,200 had a genuine handoff (1 had at least two); held-out 29/3,000 (4 had at least two). There were 4,172 tracking losses, 27 right-censored at 32 moves and one proposal cap exhaustion (counted in denominator; not a verified loss). The weaker gate used 6,943,110 raw proposals, delivered 2,014 successful carry steps, 50 substitutions and two genuine handoffs; all 4,200 lost continuity by the horizon. The ~19-fold count improvement is a comparison at equal trials under these selected graph rules; these are not physical rates.

Independent Python enumeration verifies all 20 selected replay trajectories, 163 carries and 26 genuine membership handoffs, with five multi-genuine runs reproduced using the direct XOR parity implementation (bit-for-bit matching original CSV trial summaries). The saved path verifier checks actual move locality, Hamiltonian host, group conjugacy in the common role basis, whole-host nonisomorphism and the graph-only gate on every replay. Failure graphs are independently checked for absence of any exact carry. In fresh root 178 trial 49 the graph-only compatible-loop gate produces genuine handoffs 1→10 at move 2, then 8→1 at move 4, ending with two different patch members; root 172 trial 45 gives three genuine handoffs on consecutive moves 2–4. The no-destination, no-continuity-oracle selection distinguishes these from QCYC-17 goal search and QCYC-18 exact-carry protected random walks.

Separately sample 200 symmetry-positive candidate graphs stratified by quotient features/carry outcomes across the base and held-out sets, and independently reconstruct all centers and all eight-vertex tours in Python; every reported feature and exact Q8 decision agrees. The sample is a verification, not a prevalence estimate.

## Interpretation

The algebraic obstruction was not just symmetry. It is a *relative parity* between two lifted loops: symmetric graph pairs may admit two legal odd loops, but a single parallel/crossed channel can switch their comparisons between commuting and anticommuting. This provides a concrete relationship between graph wiring and the algebra. A structural existence gate has now permitted genuine transport without knowing which old member to replace or where to travel. Yet continuity still fails frequently, and the high rejection cost reminds us that imposing a graph-wide loop constraint is doing significant work.

Next test: can a genuinely local update policy preserve the compatible parity with high probability, without scanning the entire graph? Focus on the four-pair channels, degree compatibility and whether a local paired-edge switch can preserve the comparison bit. Measure lifetime against ungated moves and validate on fresh graphs. A local law that also permits transport, rather than pinning the same four-pair center, is the important next step.

## Reproducibility

Compile the included C++17 sources on an x86-64 machine with BMI2; run in the archive directory. `quotient_original.cpp` implements the pairwise turn-composition comparison used in the first simulations. `quotient.cpp` and `quotientlib.hpp` implement its direct XOR equivalent (the atlas, candidate CSVs, and all five repeated-handoff simulation results were checked identical). The latter can be used to reproduce the runs.

```sh
g++ -O3 -mbmi2 -std=c++17 quotient.cpp -o quotient
./quotient 0 > atlas.csv
./quotient 1 > base.csv
./quotient 2 > fresh.csv
g++ -O3 -mbmi2 -std=c++17 atlas_host.cpp -o atlas_host
./atlas_host > atlas-host.csv
python independent_quotient.py
python matched_witness.py
g++ -O3 -mbmi2 -std=c++17 gates.cpp -o gates
./gates 3 200 32 0 > gate3-base.csv
./gates 4 200 32 0 > gate4-base.csv
./gates 3 200 32 1 > gate3-fresh.csv
./gates 4 200 32 1 > gate4-fresh.csv
g++ -O3 -mbmi2 -std=c++17 multi_gates.cpp -o multi_gates
for id in 101 114 172 178; do ./multi_gates 4 200 32 1 "$id" > "multi-$id.csv"; done
./multi_gates 4 200 32 0 4 > multi-4.csv
python verify_all_gates.py
```

Candidate records, exact matched parity witness, independent check, gated trajectories and CSV denominators are included. Publication to GitHub remains pending.
