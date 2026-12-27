# QCYC-04 — Can host graph structure select quaternion returns?

Status: exact obstruction for the tested fixed graph families; bounded growth snapshot screen. Date: 2026-12-24 (Brisbane).

## Question

QCYC-03 found Q8 as a retrospectively selected subgroup of the 20,160-element LR4 return group A8. It did not select Q8. A8 is simple, so no group quotient of A8 can be Q8. Test whether host permissions from [Defect Probe 32](https://github.com/barzfen/emergent-horizon-framework/blob/main/research/particle-like-defects/PROBE-32.md) naturally select the group instead.

## Critical distinction and exact bound

Let H be a fixed undirected host on n vertices, with fixed proper three-colour decoration c. An active cycle is an oriented ordered Hamiltonian cycle s. The complete structural reading is the ordered colour word and the full adjacency matrix of H in cycle-slot coordinates (not the numerical identities). A permitted LRk reverses k cyclic entries, preserves properness and requires both replacement edges in H. Retain QCYC-03's no-colour-change exclusion.

A path returning to the same complete structural reading ends at p(s) for a colour-preserving automorphism p of H: equality of all slot-indexed adjacencies is precisely preservation of H's edges and nonedges under p. Conversely any such automorphism gives the same reading, but need not be reachable. The reachable subset is a subgroup: legality is equivariant under these automorphisms, so a route may be replayed from a structurally identical endpoint, and its inverse is legal. Thus the order of this return group divides the order of Aut(H,c); for LR4 every reachable permutation is even, because each reversal is two transpositions. This holds for any root and accepted route under these rules. A colour-only return on a chord-restricted graph need not permit the same subsequent route and must not be assumed to compose as a group.

## Protocol

Fixed host H_r on n=17 with edges at original circular distance <= r; r=1..7. Complete host r=8 is the colour-only QCYC-03 control (LR4 A8). Seed exact word 02010101010101012 at initial cycle identity. Compute automorphisms exactly by stable colour/neighbor-multiset refinement followed by exhaustive backtracking over compatible maps preserving every adjacency. Repeat with no colours to verify host symmetry bounds independent of the choice of colour decoration.

Growth arm: all r=2..7, both common-neighbour and union wiring (from Probe 32), 16 deterministic seeds per arm (LCG seed 100000+1000*r+rep, rep=0..15). Grow five times by choosing a cycle edge uniformly by the seeded generator (integer modulo ring length; not an unbiased statistical population estimate); add a vertex joined to endpoints plus their intersection or union of host neighbours, retaining old edges. Because QCYC proper colours differ, use the unique third colour for the newborn, an explicit adaptation of the previous binary homogeneous insertion. No intermediate reversals or selection by return outcome. Freeze after insertions 1,3,5. Compute complete colour-preserving automorphism group for each of 576 snapshots. The colour-preserving stabilizer is an upper bound, not an automatic dynamic return group. For the ten cases with nontrivial automorphism, test exact reachability of the swap with LR3+LR4 by bidirectional search capped at 50,000 total visited states. Report cap as unresolved.

## Results

- All seven uncoloured non-complete cyclic-band hosts have 34 automorphisms, orders 1 (1), 2 (17), 17 (16). Since 8 does not divide 34, no decorated return group for these hosts can be Q8. All seven with the QCYC-03 seed have only identity automorphism, hence exact trivial structural return group for either move family.
- 566 of 576 growth snapshots: only identity. Ten (all after five insertions) have order-two symmetry (one transposition). No capped automorphism searches; each group is fully enumerated. LR4 exact trivial structural return group for all 576 snapshots by parity. Mixed LR3+LR4: seven of the ten swaps reached, one proven unreachable, two unresolved at 50,000 states. Therefore 567 snapshot groups are trivial, seven C2, two are trivial or C2; all exclude Q8.
- These snapshots are correlated across steps and repeat indices; not an estimate of prevalence over all graph histories. The bound excludes Q8 for these *complete* structure readouts, not for all partially observed local systems, other hosts, or growing paths between sizes.

## What this means

Graph structure really does select a different algebra of admissible full returns: the complete control allowed A8, while the band constraints plus complete structural readout reduce it to identity, and the tested growth variants permit at most a single swap. In this comparison both the permissions and the observation have changed; it is not a claim that the colour-only band return set has order one. Finding Q8 requires an independently justified relational state/readout whose return transformations actually compose, not simply selecting an eight-element subgroup or assigning quaternion labels to routes. A useful next test is partial or local relational transport: identify the minimal repeated substructure and test all its admissible transitions, whether its actions are repeatable across different exterior contexts, and whether a central involution is detected without site labels. No claim about physical spin, dimensions, or full quaternion algebra (which also needs a linear structure).

## Reproduce

Run `node verify-qcyc-04.cjs > verification.json`. No dependencies. All indices zero-based. The exact enumerations, cap outcomes, and parameters are printed. 

