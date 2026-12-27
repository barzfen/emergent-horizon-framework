# BIQ-01 — The rejected Hamiltonian turn and the biquaternion algebra

**Date:** 26 December 2026 (Brisbane). Side investigation of QCYC-07 and QCYC-19–22; this does not replace the planned QCYC-23 unassisted wake experiment. Exact finite combinatorial and operator-algebra result under a proposed graph selector. No physical spacetime, quantum amplitudes, Lorentz symmetry of the dynamics, spin, or particle claim.

## Question

A biquaternion is a quaternion with complex coefficients, formally the real algebra H ⊗ C, of real dimension eight (complex dimension four). The complex imaginary unit J commutes with all quaternion generators and satisfies J² = −I. Instead of supplying it externally, ask whether the same graphs that generated Q8 in QCYC-07 already contain a geometrically defined operation with that relation. In particular, distinguish a graph-defined candidate from a freely chosen imaginary scalar, and distinguish an available tour from a move actually accepted by the earlier degree rule.

For background on the relation between complexified quaternions and boosts/rotations, see the primary paper [Lorentz Boosts and Wigner Rotations: Self-Adjoint Complexified Quaternions](https://www.mdpi.com/2624-8174/3/2/24). This probe does not attempt to reproduce spacetime physics.

## A. Test on every QCYC-07 host class

For an eight-member patch, an oriented Hamiltonian cycle h defines a turn T=h². The QCYC-07 selector takes all turns whose half-turn T² preserves whole-host wiring (fixing exterior vertices) and whose single turn changes every patch vertex's full-host degree. Require the generated group to be Q8. Write its unique nonidentity involution as Z.

Freeze the graph, patch and common centre Z. Independently enumerate every Hamiltonian cycle in the patch, including those rejected by the degree condition, retaining turns whose square is Z. Search for a new permutation J satisfying J²=Z, J outside Q8, and Jg=gJ for every g in the selected group.

There are six order-four candidates in the permutation centralizer of the regular Q8 action. This is a mathematical consequence of regularity; it is not evidence of graph selection. The decisive check is which candidates are actually squares of graph Hamiltonian cycles with the same centre.

| QCYC-07 class | Edges | Undirected HCs | Labelled fixed-C8 hosts | Commuting J turns (orientations) | Also whole-host automorphism |
|---|---:|---:|---:|---:|---:|
| 1 | 14 | 9 | 36 | 2 | 0 |
| 2 | 15 | 9 | 36 | 2 | 0 |
| 3 | 15 | 13 | 52 | 2 | 0 |
| 4 | 16 | 15 | 60 | 2 | 0 |
| 5 | 17 | 33 | 264 | 2 | 0 |
| 6 | 18 | 69 | 138 | 2 | 2 |
| 7 | 18 | 79 | 316 | 2 | 0 |
| Total | | | 902 | one inverse class per host | 138/902 labelled hosts |

**Unexpected result:** all seven classes supply exactly one inverse class {J,J⁻¹=ZJ} as actual Hamiltonian turns. In every case this is precisely the pair of turns excluded by the degree selector at the same centre: six raw oriented turns (three inverse classes), four selected (two inverse classes) and two rejected (one inverse class). The two rejected turns commute with the entire selected Q8. Thus one needs neither additional vertices nor an arbitrary imaginary coefficient to obtain the operator.

Only class 6 supplies J itself as a whole-host automorphism. For the others, J is an available graph turn whose square preserves wiring, not a wiring-preserving one-step symmetry. The original selector still excludes J as a degree-changing move. Distinguishing the rejected operation as a separate kind of turn is a new proposed interpretation, not a native EHF selection or motion law.

## B. Independent full fixed-centre atlas

Recompute all 4⁶=4,096 six-channel wirings (absent, parallel, crossed, both) and all 15 partitions of the four pair degrees into equality classes. Direct eight-cycle enumeration and explicit group closure recover the 360 Q8-positive combinations across 120 wirings from QCYC-19/22. This atlas includes abstract degree partitions not necessarily realizable in a finite host. It conditions on a fixed centre; other centres still need checking.

- All 360 have exactly six same-centre raw oriented turns and four degree-eligible turns. The remaining two turns are exactly the commuting J inverse class.
- Closing all six turns produces a group of 16 permutations. This finite group is distinct from the eight-dimensional real algebra formed by the linear span of its signed-difference operators.
- 24 of the 360 also allow J as a symmetry of the abstract channel wiring and assigned degree partition; the other 336 do not. The abstract test does not include within-pair edges or all exterior links.
- The independent verifier, using direct permutation enumeration rather than the regular-action centralizer construction, agrees for all 360 fixed-centre atlas cases and seven actual host classes.

This is stronger than finding some square-root of −I in the commutant: the graph's existing forbidden degree matching identifies the unique available inverse pair without searching for a desired sign or picking one of three arbitrary complex directions.

## C. Actual algebra, not just a resemblance

Use class 1's representative with edges  
(0,1),(0,2),(0,5),(0,7),(1,2),(1,3),(1,4),(2,3),(3,4),(4,5),(4,6),(5,6),(5,7),(6,7).

Opposite pairs: (0,4),(1,5),(2,6),(3,7). Full degrees per pair: (4,4,3,3). Exact tours:

- A: 0–1–2–3–4–5–6–7–0.
- B: 0–2–3–1–4–6–7–5–0.
- J: 0–2–1–3–4–6–5–7–0.

A, B, J each advance two vertices around the listed cycle. A and B change every degree on their turns; J moves between equal degrees and is rejected by the old rule. All share Z as their square (advance four), which is a host automorphism. In full permutations AB=BAZ, but AJ=JA and BJ=JB. For example, applying A then B sends vertex 0 to 1, while B then A sends it to 5, the opposite member. Applying A then J or J then A both reach vertex 3. Applying JA twice returns vertex 0 precisely.

On the real signed-difference subspace with basis e₀−e₄, e₁−e₅, e₂−e₆, e₃−e₇, Z becomes −I. Put K=AB. Then

- A²=B²=K²=J²=−I, AB=K=−BA, and J commutes with A,B,K.
- The eight real operators I,A,B,K,J,JA,JB,JK are linearly independent (exact rational rank 8). An independent matrix computation finds them orthogonal under the Frobenius inner product, with squared norm 4 each.
- The resulting real algebra closes and is isomorphic to H ⊗ C ≅ M₂(C). The extra independent operator is graph-derived in this specified representation, not an extra spatial or graph dimension. Its eight-dimensional operator space acts on a four-dimensional real signed-difference space.
- Set X=JA, Y=JB, W=JK. Their squares are +I, and they anticommute pairwise. Consequently the product (I+X)(I−X)=0 although both factors are nonzero. Unlike ordinary real quaternions, this algebra has zero divisors.
- With q=tI+xX+yY+zW and q̄=tI−xX−yY−zW, direct multiplication gives q q̄=(t²−x²−y²−z²)I. The algebra supplies a Minkowski-sign quadratic form on this *chosen* four-dimensional subspace. It does not select a physical clock, metric, time coordinate, Lorentz transformation dynamics, or an observer's readout. In particular, neither the turn selector nor transport tests imply that continuous hyperbolic exponentials are native graph moves.

This is the crucial algebraic distinction. The old degree rule did not simply discard irrelevant tours; its excluded turn encodes the commuting imaginary direction in these finite examples.

## D. Does the complementary imaginary class survive carried-group transport?

Test every stored QCYC-22 root, post-impulse and stationary relaxation state from the 26 original conditioned sources and the three new source classes. Recompute the selected full permutation group and all same-centre tours directly. Every one of 2,175 indexed graph/ordered-role states (29 roots, 104 post-impulse states, 2,042 relaxation states) contains the same six-turn structure and unique commuting inverse class. None of those hosts has J itself as a whole-host automorphism. Including forward endpoints, there are 2,503 distinct labelled graph/ordered-role states. These are correlated, conditioned cases, not independently sampled physical trajectories.

Compare the complete J inverse pair under the exact carried role map, fixing all shared members, rather than treating any occurrence of biquaternion algebra as continuous identity:

| Transition occurrence | Exact Q8 carries | Also carries the J inverse class |
|---|---:|---:|
| Original forced handoffs | 94 | 94 |
| New-source forced handoffs | 10 | 10 |
| Original stationary relaxations | 1,824 | 1,824 |
| New-source stationary relaxations | 218 | 218 |
| Original verified refractory-onward witnesses | 306 | 306 |
| New-source verified refractory-onward witnesses | 24 | 24 |
| Total | 2,476 | 2,476 |

Importantly, these are previously selected exact Q8-carrying transitions, not new unbiased transport rates. J and J⁻¹ remain an unordered inverse pair; a preferred sign/orientation has not been derived. The old group continuity was already required in the data, but the complementary turn continuity is independently checked and was not part of that selection.

### Counterexample to a universal continuity claim

The fixed-centre atlas contains two distinct labelled Q8 actions, each compatible with all three possible commuting inverse classes across different wirings. The full Q8 action does not determine J uniquely independent of graph wiring. This makes J continuity a real additional diagnostic, not tautological.

As a control, enumerate all 75,600 labelled graphs in the seven QCYC-07 classes by relabelling the representatives; recover exactly 902 containing the reference cycle. From the seven representative hosts, exhaustively try one- or two-edge balanced replacements with connected edited support of at most six vertices before and after. Among 130 Q8-positive successor occurrences, eight retain exactly the old labelled Q8 action, and all eight retain J. This only tests the eight-member hosts and local rule specified.

Dropping locality and restricting to equal edge count, exhaustive nearest-neighbour comparison finds graphs with identical labelled Q8 action but different complementary J class. Minimum removed/added edge counts for classes 1–7 are (4,4,4,5,4,6,4), respectively. For example class 3 can change to class 2 in four removed and four inserted edges on six endpoints. These are endpoint graph differences, not verified continuous paths. They show that preservation is not a general consequence of abstract Q8 alone; the observed continuity under smaller moves matters.

## Interpretation and next experiment

The first biquaternion result is unusually direct: the graph already contains the complementary imaginary operation, up to orientation, in the very degree-blocked matching previously excluded to isolate Q8. In the chosen signed-difference representation, this makes a genuine eight-dimensional real biquaternion algebra, and the three products with J yield the positive-square operators underlying a hyperbolic-sign quadratic form.

The next question is whether the degree-blocked turn can acquire a distinct, native operational meaning without simply allowing all turns and losing the original Q8 sector. A useful test is to view the rejected turn as an observer/comparison operation (not a physical motion), and investigate what structural changes are required to switch its inverse class, including larger hosts and ordinary unassisted trajectories. The existing Q8 wake experiment remains an independent priority. No claim of a physical boost, particle, special relativity or spacetime derivation.

## Reproduction

Python 3 standard library only. Inputs are archived from QCYC-07 and QCYC-22. Run from this directory:

    python probe.py
    python transport.py
    python switch.py
    python verify.py

- probe.py enumerates all tours, reconstructs all fixed-centre groups, checks exact rank and zero divisors, and screens the embedded states.
- transport.py checks all archived transitions, constructs the exact class-1 replay witness, and verifies the unselected-turn identity throughout.
- switch.py enumerates graph relabellings and exact small balanced replacements, and finds nearest changed-J graph endpoints.
- verify.py independently computes fixed-centre turns by direct cycle enumeration, checks the full centralizer by permutation enumeration, verifies the 16-element turn-group closure and integer matrix identities.

Results: classes.json, atlas.json, embedded-summary.json, transport.json, switches.json, nearest-J-change.json, witness.json, and logs. Source data and code saved in the bundle, not yet committed to GitHub.
