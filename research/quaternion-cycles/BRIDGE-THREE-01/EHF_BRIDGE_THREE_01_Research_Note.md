# EHF BRIDGE-THREE-01 — Why does three keep appearing?

**27 December 2026 | Side quest | Exact comparison-layer mathematics**

## Question

BRIDGE-29 established an exact selector criterion on its four opposite pairs: all four background degrees equal, or exactly three equal with one distinct by at least two. Is three inherently required, or a consequence of the number of pairs? Distinguish a genuine algebraic three from an incidental three, and from explicitly imposed model parameters.

## Generalized comparison layer (not a generalization of the full graph dynamics)

Take an even number \(q=2m\), with \(m\ge2\), of opposite-pair roles. Treat each pair as one comparison coordinate. Choose a balanced set \(D\) of \(m\) enhanced coordinates, and assign integer background offsets \(b_i\). Define comparison degrees

    d_i = b_i + 1(i belongs to D).

The common degree term is irrelevant to equality; BRIDGE-29 supplies 3 in its actual four-pair motif. Consider **all** perfect matchings of the \(q\) comparison coordinates. Permit a matching precisely when every matched pair has unequal degree. When all offsets agree the permitted perfect matchings are exactly the transverse matchings: each pair joins the enhanced and unenhanced halves. For q=4 this reproduces the three pair-axis comparisons of the real selector; the independently verified raw-tour condition supplies one inverse sector per axis for each odd motif. For q>4 this deliberately abstracts away Hamiltonian tours, actual chord motifs, finite graph realizability and graph rewiring dynamics. It does not claim those generalized structures exist in EHF.

### The all-but-one theorem

For all balanced choices of D, the permitted perfect matchings agree exactly with the equal-offset baseline **if and only if**:

* all q background offsets agree; or
* q−1 agree and the remaining offset differs from their common value by at least two.

Proof. If two offsets differ by one, place the smaller in the enhanced half, the larger in the other half. The resulting pair has equal degrees. It belongs to a transverse perfect matching, so preserving all transverse matchings is impossible. Conversely, if no offsets differ by exactly one, every transverse edge compares unequal degrees, and all transverse matchings pass.

With every transverse edge permitted, a nontransverse perfect matching can pass *if and only if* both halves contain an internal pair of unequal offsets. Necessity follows since a perfect matching on equal halves has as many edges internal to each half; if one side is homogeneous no internal edge there is allowed. Sufficiency follows by selecting one unequal internal pair in each half and matching all remaining coordinates transversely. Therefore every balanced cut must have at least one homogeneous half. This is equivalent to all-but-one equality: if at least two coordinates lie outside the largest multiplicity class and the class contains at least two, select two disjoint unequal pairs (one majority and one non-majority coordinate each); if all values are distinct choose any two disjoint pairs. Place the two unequal pairs in opposite cut halves and complete the balanced cut. Both halves are then nonhomogeneous. Conversely when at most one coordinate differs, at least one half is homogeneous. Combining with the no-unit-gap condition proves the theorem.

Hence three-equal is q−1 for q=4. Under this *generalized comparison rule*, six pairs need five equal and eight pairs need seven equal, not three.

| Opposite pairs q | All possible matching axes (q−1)!! | Permitted axes per balanced cut m! | Required equal offsets (or all equal) |
|---:|---:|---:|---:|
| 4 | 3 | 2 | 3 |
| 6 | 15 | 6 | 5 |
| 8 | 105 | 24 | 7 |
| 10 | 945 | 120 | 9 |
| 12 | 10,395 | 720 | 11 |

This separates the number of axes from the equality gate. In particular 3 appears twice at q=4 for **different** reasons.

### Exact finite checks

Sort offsets, subtract a common constant and clamp adjacent differences to 0, 1, or 2 (representing at least two). Equality of the enhanced degrees cannot depend on larger differences. The 3^(q−1) gap classes thereby cover all integer-offset patterns up to coordinate permutation. The primary check explicitly enumerates all perfect matchings and every balanced cut, stopping for a class after its first counterexample; all passing classes exhaust the cuts. An independent bipartite/internal-edge criterion tests the same condition without enumerating matchings.

| q | Gap classes | Passing classes | Independent cut checks (early rejection) |
|---:|---:|---:|---:|
| 4 | 27 | 3 | 47 |
| 6 | 243 | 3 | 335 |
| 8 | 2,187 | 3 | 2,564 |
| 10 | 19,683 | 3 | 21,209 |
| 12 | 177,147 | 3 | 183,404 |

Total independent 199,287 gap classes; the three passing sorted classes always correspond to all equal, lower singleton or upper singleton separated by at least two. Primary explicit perfect-matching checks at q=4,6,8 agree.

## A different three: the quaternion algebra really does have three axes

Let Z be the fixed-point-free half-turn on all 2q vertices, pairing them. A signed quarter-turn p satisfies p²=Z. Its projection onto the q opposite pairs is necessarily a fixed-point-free involution, i.e. one perfect matching. On each matched pair of pair-coordinates there are two choices of sign transport so p²=Z. Quotienting by inversion gives exactly (q−1)!! × 2^(q/2−1) inverse-turn sectors.

Two sectors A,B supply quaternion generators only if AB=BAZ. In that case their generated group has order eight, with exactly three noncentral inverse-turn pairs: ±A, ±B, ±AB. This is **intrinsic to Q8**, not a coincidence about background degrees.

A stronger size constraint explains why larger support is not arbitrary. Every nontrivial subgroup of Q8 contains Z (the unique element of order two). Because Z has no fixed vertex, no vertex can have a nontrivial stabilizer. Each orbit of the Q8 action on the vertices is therefore regular and has eight vertices. Thus 2q must be divisible by eight, and q by four. The quotient by {I,Z} is the Klein-four group, whose action on each four-pair orbit is regular: it has exactly three nonidentity pair-axis involutions. On larger supports that admit a shared Q8 action, each regular four-pair block still has those three projected quaternion axes.

Enumerate every possible signed quarter-turn sector and every anticommuting pair directly:

| q opposite pairs | 2q vertices | Inverse-turn sectors | Anticommuting partner sectors per sector | Distinct embedded Q8 subgroups |
|---:|---:|---:|---:|---:|
| 4 | 8 | 6 | 2 | 2 |
| 6 | 12 | 60 | 0 | 0 |
| 8 | 16 | 840 | 24 | 3,360 |

Every anticommuting pair belongs to exactly one Q8 subgroup, counted by its three sectors. The two four-pair Q8 embeddings reproduce the abstract BRIDGE-26 result. The twelve-vertex obstruction is not a simulation shortcoming: a free action of Q8 cannot have twelve vertices. Six pairs can be a generalized matching control, but not an exact shared-centre quaternion carrier across all twelve vertices.

Independent counting for q=8: split eight pairs into two unordered four-pair blocks (35 choices), choose one of the two embeddings inside each (four choices), identify their Q8 actions by an automorphism (24 choices: six images for a first generator, four for an anticommuting second generator). This gives 35×4×24=3,360, exactly matching enumeration. For q=4 the count is two. For any q=4r, the same free-orbit argument gives a labelled count of q!/(4!^r r!) × 2^r × 24^(r−1) for abstract embeddings sharing the fixed centre, irrespective of graph legality. At q=12 this formula predicts 26,611,200, not exhaustively enumerated. These counts are not distinct physical species, and are not a result about realized Hamiltonian graph mechanisms.

## What we have and have not learned about "three"

* **Group-theoretic:** Q8 has three inverse imaginary-turn pairs (six noncentral elements) and its quotient has three nonidentity axes. Real mathematical structure.
* **Four-pair combinatorics:** three is the all-but-one condition for keeping the matching gate unchanged. Generalized comparison degree gate scales as q−1, as verified for q=4,6,8,10,12. The two kinds of three meet at four pairs but are not the same invariant.
* **Supplied parameters:** three crossing edges per receiver vertex in the current interface, a three-colour rule or triangle growth starting condition must not be treated as emergent evidence of three. Three retained channels in a bounded transport witness also need a separate derivation; the present theorem does not explain that observation.

The surprise is not that three is universal, but that it has both an intrinsic quaternion origin and a separate context-combinatorial origin. The smallest free Q8 action has four opposite pairs, so their intersection at three has a transparent discrete explanation. Neither statement proves a physical preference for three spatial dimensions, quark constituents, colour charges or generations.

## Reproduction

Python standard library:

    python three01.py
    python verify_three01.py

Includes primary perfect-matching and signed-lift enumeration, independent cut checker, independent free-orbit count, JSON results and counterexamples. The theorem is specific to the abstract comparison layer; the BRIDGE-29 actual graph certificates remain necessary for lawful switch transport. Next resume BRIDGE-30 and test for these conditions under unconditioned growth rather than pursuing numerology.
