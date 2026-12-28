# ALGEBRA-LADDER-01 — Sector geometry, orientation blindness, and the sedenion obstruction

28 December 2026 | Independent mathematical audit

## Attribution and scope

This audit was motivated by two explorations shared by Barz from Fluffy (Muse AI), both dated 28 December 2026: *Sedenion-level exploration — above octonions in the EHF graph framework* and *Lower rungs exploration — R and C below Q8/OCT in the EHF ladder*. The original numerical claims were independently recomputed using fresh sector, maximal-clique and Cayley–Dickson code rather than executing Fluffy's program. We confirm the central Clifford bound, exact finite counts, and sedenion examples, but correct one octonion common-neighbour interpretation and distinguish operator composition from pointed multiplication. This is a mathematical side investigation kept separate from BRIDGE memory dynamics. It does not score physics analogies or establish physical identifications.

## 1. The sector definition and exact count

Supply a fixed-point-free antipodal involution Z on 2q roles, grouped into q opposite pairs. Let a sector be the unordered inverse pair {T,T⁻¹} of quarter-turn permutations with T²=Z. Since T commutes with its square, it acts on the q pairs. Each sector is represented by

    T(i, epsilon) = (p(i), epsilon + a_i mod 2)
    p² = identity; a_i + a_{p(i)} = 1 (mod 2).

The induced pair permutation p is fixed-point-free, so q must be even. Each of its q/2 pair-pairs gives a four-cycle of roles and two sign choices. Replacing T by T⁻¹ flips every sign. Thus for even q the number of sectors is exactly

    (q-1)!! × 2^(q/2 - 1).

For q=1 no square-root permutation of the supplied centre exists. A length-two reference permutation is not a simple undirected Hamiltonian cycle in the usual graph-theoretic sense. The real rung has zero nonempty frames (the empty clique itself has size zero). At q=2 the single inverse pair gives a single axis, i versus −i as its two orientations. This is a formal sector construction, not a claim that a physical real or complex field emerges from the graphs.

Two signed operators anticommute on the q-dimensional signed-difference space when their physical-role permutations obey TS=Z ST. All sector operators have square −I. A frame is a set of mutually anticommuting inverse-pair sectors.

## 2. Exact enumeration

All pair matchings and signs were enumerated for q=2,4,8. For q=16, the full count follows from the formula, but the clique census uses only pair maps that are nonzero translations of F₂⁴ (15 matchings, 128 sign choices each). The general q=16 anticommution dimension obstruction is established separately below.

| q / roles | Sectors (full) | Enumerated sectors | Largest frame | Largest frames in enumeration | Neighbours per sector | Common neighbours per adjacent pair |
|---|---:|---:|---:|---:|---:|---:|
| 1 / 2 | 0 | 0 | 0 | 0 nonempty | — | — |
| 2 / 4 | 1 | 1 | 1 | 1 | 0 | — |
| 4 / 8 | 6 | 6 | 3 | 2 | 2 | 1 |
| 8 / 16 | 840 | 840 | 7 | 480 | 24 | 6 |
| 16 / 32 | 259,459,200 | 1,920 restricted | 8 | 276,480 restricted | 112 restricted | 32 restricted |

All Fluffy's quoted largest-frame counts and regular adjacency/common-neighbour counts are reproduced exactly. In the restricted q=16 graph, every one of the 1,920 sectors lies in 1,152 eight-frames and every adjacent pair lies in 72 eight-frames. These are not full q=16 counts. For q=8 every one of the 840 sectors lies in four seven-frames and each adjacent pair lies in one seven-frame.

### Important correction and a new result: maximal versus largest

A **maximal** frame cannot be extended by another mutually anticommuting sector; a **largest** frame has the globally maximum size. Independent Bron–Kerbosch enumeration gives:

| Level | Maximal frame sizes and exact counts |
|---|---|
| q=2 | size 1: 1 |
| q=4 | size 3: 2 |
| q=8 (all sectors) | size 3: 3,360; size 7: 480 |
| q=16 (translation restriction) | size 3: 179,200; size 7: 1,105,920; size 8: 276,480 |

Fluffy wrote that the six common neighbours of an octave-rung anticommuting pair are all in its unique seven-frame. That cannot be literal: two axes of a seven-frame have only five other axes in that frame. The sixth common neighbour is the inverse-pair sector formed by their **operator product**. For anticommuting square-minus-one operators A,B, AB squares to −I and anticommutes with A and B. Any independent axis C that anticommutes with both A and B necessarily commutes with AB. Thus the product-closed triple {A,B,AB} is maximal, globally. Every one of the 3,360 maximal triples at q=8 is product-closed, and there are 10,080 adjacent pairs = 3 × 3,360. Each adjacent pair belongs simultaneously to one maximal quaternionic operator triple and one maximal octonionic seven-frame. Pairwise anticommutation does not force extension of an arbitrary mutually compatible triple.

At restricted q=16, 35,840 of the 179,200 maximal triples are product-closed (all 107,520 adjacent pairs participate in one such triple); the other 143,360 are not. Maximality of those nonclosed triples is established only in the translation-restricted census.

A second new finding: all 1,105,920 maximal seven-frames in the restricted 32-role graph have volume operator W=A₁A₂…A₇ equal to ±I on the signed-difference space. This gives a general nonextension certificate for **each of those seven-frames**, not just within translations. If another invertible operator anticommutes with all seven axes, it must anticommute with W since seven is odd. A scalar W=±I cannot anticommute with an invertible real operator. Thus these seven-frames cannot admit an eighth mutually anticommuting axis even in the unrestricted sector set. Eight-frames also exist elsewhere in the same 32-role construction. The larger ladder therefore contains both saturated seven-axis sectors and an eight-axis limit; it is not accurately described as a single eight-axis object.

The archive includes exact representatives. In a verified 8-frame on 16 pairs, the pair maps are translations by 1,2,3,8,9,10,11,14 and the sign masks are 43690,39318,52284,38250,62220,42582,53184,26022 under the code's canonical sign convention.

## 3. Why the 15-axis extension cannot work in this representation

A mutually anticommuting set of k real signed operators with E_i²=−I on R^q defines a unital representation of Cl(0,k). The standard negative-sign real Clifford classification gives Cl(0,8)=Mat₁₆(R), Cl(0,9)=Mat₁₆(C). Its irreducible real module at k=9 has dimension 32, so no such nine-axis frame acts on R¹⁶. The explicit restricted eight-frame attains the general upper bound. Also Cl(0,15)=Mat₁₂₈(R)⊕Mat₁₂₈(R), so fifteen anticommuting square-minus-one operators require real dimension at least 128 (at least 256 roles in the present paired-role representation). See John C. Baez, [The Octonions, §2.3 Clifford Algebras](https://math.ucr.edu/home/baez/octonions/node6.html), table and eightfold periodicity.

This is a representation-theoretic restriction of the supplied centre and pairwise-anticommutation comparator, consistent with the Hurwitz ceiling for normed real division algebras. It is not a newly discovered proof of Hurwitz from spontaneous graph dynamics, nor a proof that sedenion-like algebras cannot be represented by different graph operations or comparators. Sedenions exist; demanding anticommutation of *all* their imaginary-unit left multiplication operators is the wrong requirement after alternativity is lost.

### Operator composition is not the pointed product

Permutation and matrix composition is always associative. At q=4 the three-axis frames are closed up to signs under composition of distinct axes (verified all six products in each of the two frames). At q=8 or q=16 an anticommuting frame with at least four axes cannot have the product of two distinct axes equal to a third axis up to sign. Such a product commutes with every other axis, whereas a distinct frame axis must anticommute with each of them. This explains 0/42 and 0/56 frame-contained distinct-axis products in verified seven- and eight-frame witnesses, respectively. The q=8 Fano multiplication from OCT-01 is defined by the separate **pointed** comparison; operator composition is not that multiplication. Nonclosure of the operator frame is not itself nonassociativity of operator composition.

## 4. Exact selector blindness theorem

Consider the bare degree-inequality selector

    degree(v) ≠ degree(T(v)) for every role v.

For a given matching p of opposite pairs, each physical four-cycle of T touches all four cross-comparisons of K₂,₂ between the two role pairs. Changing either cycle orientation preserves the set of those four unordered inequalities. Therefore **the entire degree test is constant on the sign fibre of any fixed pair matching**, not only on T versus T⁻¹.

Consequences:

* On q=2, the sole sector can be accepted or rejected; its two orientations are indistinguishable by this comparison.
* On q=4 every accepted pair matching contributes all two sectors in its sign fibre; the possible numbers selected are multiples of 2. A bare degree test cannot isolate a three-axis frame.
* On q=8 each accepted matching contributes eight sectors. A bare degree test cannot isolate a seven-axis frame.
* On q=16 each accepted matching contributes 128 sectors. It cannot isolate an eight-axis frame, much less a 15-axis frame.

This is an exact algebraic statement independent of how degrees are generated. The automorphism-extension and richer compatibility comparisons in QCYC/OCT are essential for selection, not decorative. The verifier constructs each comparison-edge set and checks it equals the union of the matching's K₂,₂ blocks across all smaller sectors and all 1,920 restricted 32-role sectors.

For Fluffy's illustrative iid degrees uniform on 0…9, the probability that all four cross-inequalities pass on one matching block is exactly 657/1000: the first pair has equal degree with probability 1/10 (the second pair must avoid one value), or unequal with probability 9/10 (the second pair must avoid two). The blocks are independent. Hence the expected number of accepted sectors is the full sector count times (657/1000)^(q/2).

| q | Exact iid pass fraction | Expected accepted sectors |
|---|---|---:|
| 2 | 0.657 | 0.657 |
| 4 | 0.431649 | 2.589894 |
| 8 | 0.186320859201 | 156.509522 |
| 16 | about 0.03471546 | 9,007,246.15 |

These explain the lower-rung simulation without sampling. The iid model is not the degree distribution of a grown Hamiltonian host (degrees are correlated); Fluffy's G(32,p) simulations are illustrative and not independently rerun here. A degree selector is only the test stated above, not all possible graph-invariant selectors.

## 5. Exact Cayley–Dickson checks

Use the convention (a,b)(c,d)=(ac−conj(d)b, da+b conj(c)), recursively. For each imaginary basis unit verify that its left multiplication squares to −I. For each unordered pair of distinct imaginary basis units, check anticommutation of their left multiplication maps on every basis vector.

| Dimension | Distinct imaginary pair count | Operator pairs failing anticommutation |
|---|---:|---:|
| 2 | 0 | 0 |
| 4 | 3 | 0 |
| 8 | 21 | 0 |
| 16 | 105 | 42 |

This exactly reproduces Fluffy's 42/105. Sedenion **basis elements** still anticommute with each other under the algebra multiplication, but their left multiplication operators need not anticommute. Losing alternativity is the critical distinction. Enumerating all ordered two-term sums eᵢ±eⱼ with 1≤i<j≤15 and first coefficient +1 gives exactly 336 ordered zero-product pairs in this convention. In particular, her example verifies:

    a = e₁ + e₁₀, b = e₄ − e₁₅
    ab = 0, but a ≠ 0, b ≠ 0.
    a² = −2, (a²)b = −2b, a(ab) = 0.

This provides exact witnesses of zero divisors, nonmultiplicative Euclidean norm, and failure of left alternativity without random integer trials. The count depends on the specified normalization and ordered-pair convention; the existence of zero divisors does not. Background: Baez, [The Cayley–Dickson Construction](https://math.ucr.edu/home/baez/octonions/node5.html); [The Octonions](https://arxiv.org/abs/math/0105155).

## 6. Conclusions and follow-up

Confirmed: the sector ladder 0/1/3/7, general eight-axis ceiling at 16 pairs, translation-restricted census and 42 nonanticommuting sedenion left-multiplication pairs. Corrected: the extra common neighbour at the octonion rung is the operator product, and it belongs to a separate globally maximal quaternionic triple. Added exact results: 1,105,920 saturated seven-frames at 32 roles even against unrestricted sectors (no eighth extends those specific frames); maximal-three classification; degree-selector sign-fibre impossibility and analytic iid expectation.

The next SED-specific question should be whether a different comparison rule can represent nonalternativity and zero-divisor interactions rather than insist on a 15-axis anticommuting frame. Keep this as a separate mathematical research line. Do not mistake the failure of the old comparator for the failure of sedenion structure or a physical ceiling. No physical interpretation is established; the analogy audit remains deferred.

## Reproduction

Python 3 standard library. Run:

    python ladder01.py
    python verify_ladder01.py
    python structure_ladder01.py
    python selector01.py
    python cayley01.py

Primary enumeration uses signed pair maps and exact bitset adjacency. Independent verification constructs physical four-cycle permutations directly and enumerates maximal cliques by pivoted Bron–Kerbosch recursion; witness operators are checked on every role. The structure census checks triple product closure and seven-axis volume, the selector census checks exact comparison sets, and the Cayley–Dickson script gives explicit basis calculations. All outputs and reproducible scripts are included.
