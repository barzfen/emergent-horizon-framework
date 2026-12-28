# EHF OCT-01 — Seven turn sectors, one octonion frame

**Date:** 28 December 2026 (AEST)  
**Status:** exact finite combinatorial census, explicit algebraic reconstruction, bounded graph-host test. Not evidence of physical octonions or particles.

## Question

Can the eight-role quaternion cycle construction be extended to sixteen roles in a way that recovers octonion multiplication, rather than inserting a multiplication table? Could the existing quaternion sectors be associative restrictions of a larger structure?

## Definitions and separation of layers

Use 16 roles grouped into eight antipodal pairs, with $Z$x$=x\mathbin{\mathrm{xor}}1$. A quarter-turn $P$ is a permutation satisfying $P^2=Z$; its inverse is $ZP$. Identify inverse turns as an unoriented sector. A sector pair anticommutes when $PQ=ZQP$. This property does not depend on the choice of inverse representative.

This is a proposed algebraic comparison, not an ordinary EHF growth law. The shared centre is supplied. A 16-role Hamiltonian tour supplies a raw quarter-turn by advancing four slots; it qualifies under the fixed-centre extension of QCYC-07 only if the graph is invariant under $Z$ and every role and its quarter-turned role have different degree.

## Exact census (no octonion table supplied)

All 105 perfect matchings of eight pairs have 16 signed lifts each, or eight inverse sectors. Exhaustive enumeration gives 840 sectors. Connect two sectors if they anticommute.

| Mutually anticommuting sectors | Unordered combinations |
|---:|---:|
|1|840|
|2|10,080|
|3|20,160|
|4|16,800|
|5|10,080|
|6|3,360|
|7|480|

Every sector has 24 anticommuting partners. Seven is maximal because a reference pair must have seven distinct other destination pairs: anticommuting turns cannot send the reference to the same pair. Thus the 480 maximal-size frames consist of seven quarter-turn axes. The 480 are **labelled** frames, not 480 distinct unlabelled algebra types.

For any full frame the projected involutions on the eight pairs commute. Their action is transitive because the seven axes from any reference pair hit its seven distinct neighbours. An abelian transitive faithful permutation group is regular, so the projected group is the binary translation group of order eight. There are 8!/(8×168)=30 such groups on eight labelled pairs. The independent sign-mask verifier counts 16 frames per translation group, reproducing 480.

## Recovering a nonassociative multiplication

For each seven-axis frame take the 16 maps $I,Z,\pm P_1,\ldots,\pm P_7$, where minus denotes applying $Z$. Pick a reference role $u$. Exactly one map sends $u$ to each role $x$; call it $L_x$. Define a **pointed comparison** $x*y=L_x(y)$. Here the identity is $u$, not a special physical vertex. This operation is a loop (Latin-square multiplication with identity). It is not ordinary permutation composition.

On the real eight-dimensional space of pair differences, the selected seven signed operators are orthogonal, skew-symmetric, square to −I and pairwise anticommute. Choose the signs of basis units relative to $u$. Left multiplication by a real linear combination of the eight basis units is the same combination of I and the seven anti-commuting operators. Writing this as $A=a_0I+\sum_i a_iP_i$, $A^TA=(\sum_i a_i^2)I$. Hence the bilinear extension of the pointed multiplication has multiplicative Euclidean norm and an identity; by the real normed division algebra classification it is an octonion algebra. This is an algebraic consequence of the supplied signed turn/frame conditions, not a conclusion about emergent dynamics.

All 480 frames × 16 reference roles (7,680 base-point tests) have the same unsigned associator census: of 35 triples of distinct imaginary basis axes, seven associate and 28 differ by the central sign. The seven associative triples form the Fano plane. Full signed Moufang checks were run for all 16 references of one frame per 30 quotient groups (480 tables); independently all 16 sign frames for one fixed regular quotient and all 16 references (256 tables) pass. Conjugation by pair relabelling covers the quotient classes.

For the first stored frame, reference role 0, (2,4,8) is a nonassociative triple:
- $(2*4)*8=15$
- $2*(4*8)=14$

These outputs are antipodes (14 XOR 1 = 15). Labels are role IDs, not scalar numerical multiplication. No operation table was provided to the search; anti-commutation and the shared centre were provided.

## The connection to Q8

Any two anticommuting quarter-turns generate an associative Q8 permutation group with two free orbits of eight roles. In the explicit witness all 21 pairs have this property. With the basepoint in one of those orbits, their product agrees with the appropriate third octonion left multiplication on all eight roles of the first orbit, but disagrees by sign on every role of the second. Thus seven local quaternion subloops coexist in the pointed multiplication, while their corresponding permutation products need not equal the third axis globally. The seven axes generate an ordinary associative permutation group of order 128 (verified independently for all 16 sign frames on the canonical quotient; relabelling covers the 30 quotient groups). A faithful nonassociative octonion law cannot be the group law of ordinary permutations.

This gives a precise candidate bridge to the earlier quaternion research: local associative actions can occur inside a larger pointed, nonassociative algebra. It does **not** establish that the existing grown Q8 hosts embed or move within such a graph.

## Actual Hamiltonian graph control

The union of the undirected step-edges of the seven axes is K16 minus its eight antipodal edges (112 edges). Every role has degree 14. All 840 sectors admit a Hamiltonian-cycle witness there (construct one by interleaving the four four-orbits), but the QCYC degree comparison selects none. Raw adjacency alone on this symmetric graph loses the axis selection.

Next generate graph hosts as unions of seven Hamiltonian cycles, one for each axis of one exact frame. Each raw sector has precisely 384 anchored directed tours with the chosen forward quarter-turn (fix the first role, order the other three four-orbits, choose phase independently). All 322,560 candidate tour masks were enumerated. A fixed-seed greedy edge minimization with four coordinate sweeps produced 300 distinct labelled hosts, with 44–48 edges. This was a **frame-seeded** control, not algebra-blind growth. For every host all 840 raw sectors and degree comparisons were tested.
- All 300 contain at least one full raw seven-sector frame, by construction. Range: one to four raw frames.
- Raw admissible sectors: 89–170. The smallest encountered raw set still contains 89 sectors, not seven.
- Degree selector: zero complete frames across all 300. The best retains five of the requested axes (73 selected sectors in all).
- Independent half-tour DFS reproduces both selected witness censuses: 44-edge host 294 oriented half-tours, 89 raw sectors / 43 degree-selected / 3 desired; 46-edge host 360 half-tours, 97 raw / 73 degree-selected / 5 desired.

### A specific obstruction
A full frame projects to every unordered pair of the eight antipodal pairs exactly once. Therefore passing the degree comparison on all seven sectors requires **eight distinct antipodal-pair degrees**. Conversely if those eight degrees are distinct, every raw sector passes the degree rule, so that rule cannot distinguish the desired seven from additional raw sectors on that host. This is an exact necessity and limitation, independent of the bounded sample. Every sampled host has repeated pair degrees, and hence fails. It is not a proof that all possible sixteen-role EHF hosts fail, nor that a more discriminating structural comparator is impossible.

## Interpretation and next probe

The quaternion relation generalizes remarkably cleanly at the comparison layer. The unfiltered construction leaves most raw turns indistinguishable. The important next question is whether the graph's wiring can pick a whole frame without externally assigning the axes, pair degrees or basepoint; alternatively examine a graph-native pointed comparison that can distinguish the sign disagreement between the two quaternion orbits. Test fresh growth against matched graph controls before any physical analogy. Also preserve the distinction between complexification (bioctonions), the real octonions, and ordinary associative operator composition.

No quantum device run, spin, particle, gauge-field or spacetime claim.

## Reproduce

Python 3 standard library only. Run from the extracted archive:
```sh
python oct01.py
python verify01.py
python graph01.py
python verify_graph01.py
```
The JSON files contain exact primary and independent counts and explicit witness graphs, tours and comparison tables. The graph search is bounded, seed 20261228; labels are arbitrary. No graph search result is claimed exhaustive beyond its specified 300 generated hosts and the all-sector scans of those hosts.

### Animation

**EHF - Seven quaternion slices.mp4** is a 57-second silent visualisation of the exact stored 44-edge prepared host. It shows the same sixteen roles and the seven Fano lines, then the actual four-slot paths on stored Hamiltonian tours for the two groupings of the witness triple: (e₁ × e₂) × e₄ = −e₇, while e₁ × (e₂ × e₄) = +e₇. Labels denote pointed basis units, not physical objects. The moving marker follows the stored tour for each individual left multiplication; regrouping re-evaluates the pointed operation, not graph dynamics. To reproduce, install Pillow and FFmpeg, then run `python animate_oct01.py`. The renderer checks each tour against the host and all displayed products against the exact table.
