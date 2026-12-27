# QCYC-07 — Local half-turn recognition and a quaternion operator algebra

2026-12-24 (Brisbane). Exact finite results for eight-vertex simple undirected Hamiltonian graphs; proposed selector and turn operation, not native EHF dynamics.

## From graph turns to signed differences

QCYC-06's primitive degree-period-four filter selected Q8 on one graph, but no single-edge modification preserved it. Work with the same eight-vertex host H: edge union of cycles 01234567 and 01364572. Every oriented Hamiltonian cycle h defines a turn T=h², moving each vertex two positions along h. Reverse orientation supplies T inverse. Select every cycle satisfying two tests:
1. Its half-turn Z=T²=h⁴ preserves the entire host's edges and nonedges.
2. Each single turn changes the degree of every vertex: deg(v) != deg(Tv).
The criterion uses no names or quaternion equations. It is an explicit proposed rule motivated by QCYC-06, not a law already present in native EHF.

For the witness, three out of nine cycles pass the first test, all with Z=(0 4)(1 5)(2 6)(3 7). The cycle 02134657 fails the second; the others A=turn(01234567), B=turn(01364572) generate exactly Q8. Their permutations have A²=B²=Z, AB=BA Z, and A⁴=B⁴=I. Both individual turns are not host automorphisms; their shared square is.

## Local observer theorem at n=8

An observer following an already specified spanning cycle can record at each stop i (indices modulo 8) degree d_i and triangle bit t_i indicating whether the two immediate tour neighbors are joined by a chord. The half-turn is a graph automorphism if and only if both traces repeat after four stops: d_i=d_(i+4) and t_i=t_(i+4). It also checks degree changes under two-step shifts. No numerical vertex identities are used. This requires a known tour, local adjacency access, and memory over a full lap, not an account of how the tour is chosen.

Proof: let a_i, b_i, c_i be chord indicators between i and i+2, i+3, i+4, respectively. Then t_i=a_(i−1), d_i=2+a_i+a_(i−2)+b_i+b_(i−3)+c_i. Opposite chords automatically repeat (c_i=c_(i+4)). If degree and triangle repeat, delta_i=b_i−b_(i+4) satisfies delta_i=−delta_(i−3). Iterating four times gives delta_i=delta_(i−12)=delta_(i+4)=−delta_i; hence all delta=0. Every chord repeats and so the half-turn is an automorphism. Converse follows directly from symmetry.

Exhaustive all 2^20=1,048,576 chord subsets of the reference C8: 11,776 have agreeing degree traces, 65,536 triangle traces, 4,096 both. Zero disagreements between the joint test and the full adjacency half-turn test. The equivalence is not general in n: on C10 with chords (0,6), (1,7), (2,5), degrees are 33322|33322, all triangle bits zero, but chord (0,6) maps to a missing (1,5) under the half-turn.

### A degree-preserving control

From the original 14-edge host remove 2–7 and 4–6, add 2–6 and 4–7. Cycle 01234567 remains and its degree trace remains 3344|3344; triangle trace changes from 0110|0110 to 0110|0010. Original: 9 cycles, 3 pass wiring symmetry, 2 pass both tests. Modified: 8 cycles, none pass wiring symmetry. This is a two-edge switch, not an arbitrary loss of degree. Conversely adding only 2–6, only 3–7, or both (without deleting anything) gives 13, 9, 15 cycles respectively, all retaining exactly the original selected pair and Q8; the rule is less fragile than QCYC-06.

## Exhaustive graph family screen

Enumerate every simple 8-vertex graph containing the fixed cycle 01234567: 20 optional chords, 1,048,576 hosts. This covers every Hamiltonian graph topology at n=8 up to relabeling, not a uniform sample of unlabeled graphs.

Efficient exhaustive generation: for each of the 2,520 Hamiltonian cycles modulo reverse, relabel its vertices to reference order. The 20 candidate chords fall into 12 orbits under the half-turn. Enumerate all 4,096 symmetric hosts; exactly 1,920 also satisfy the everywhere degree-change condition. Relabel these to the candidate cycle order and retain hosts containing the fixed reference cycle. This enumerates every selected generator for each host and no unselected generator. Generate the whole group; stop when >8 distinct permutations, sufficient to exclude Q8. Hosts with no selected generator have the identity group. 
| Return group | Labelled graphs containing reference cycle |
|---|---:|
| Identity | 1,016,988 |
| Order 4 | 3,060 |
| Order 8, not Q8 (three involutions, four order-four elements) | 8,044 |
| Q8 | **902** |
| Order >8 | 19,582 |
| Total | 1,048,576 |

Partition 902 successful hosts under all 8! vertex relabelings (retain images containing reference cycle). Exactly seven nonisomorphic graph structures:
| Edges | Hamiltonian cycles | Selected | Labelled reference-cycle hosts |
|---:|---:|---:|---:|
|14|9|2|36|
|15|9|2|36|
|15|13|2|52|
|16|15|2|60|
|17|33|2|264|
|18|69|4|138|
|18|79|2|316|
The exact edge sets are in verification.json. These are seven different graph isomorphism classes, not seven independent dynamics experiments. The count 902 is not a physical or growth probability.

## The full quaternion algebra

For each positive graph its Q8 permutation group is faithful on eight vertices; in the audited representatives the central involution Z swaps four pairs. Take real basis e_v (one coordinate per vertex). For each pair (v,u=Zv), define d=e_v−e_u; the four d vectors are independent. Z swaps the terms, acting as −I on their span; on the pair-sum sector it acts as +I. The selected generators commute with Z (central element), so preserve both spaces. For the representative A and B above, let d_i=e_i−e_(i+4), i=0..3. Then I,A,B,AB send d_0 to d_0,d_2,d_3,−d_1, respectively (AB=A after B). Consequently the four operators are linearly independent. A²=B²=−I and AB=−BA on differences. Their real span is closed under composition, precisely the quaternion algebra ℍ via 1→I,i→A,j→B,k→AB. On sums, the turn operators commute (Klein-four image), so ignoring signed differences loses the noncommutativity.
For all seven representatives the verifier enumerates the four pairs and checks signed actions/independence, including the representative with four selected cycles. This is a graph-derived representation once real amplitudes and the difference sector are chosen. It does not force that sector, derive real amplitudes, or imply space-time dimensions, spin, or quantum dynamics.

## Mixed growth controls

From the triangle, exhaust all sequences of single-vertex insertions on any edge of any Hamiltonian cycle. For each insertion test endpoints-only, common-neighbour and union-neighbour wiring as in QCYC-05/06; keep all old edges, assign next integer to newborn, deduplicate labelled host edge sets at every size. Counts for sizes 3 through 8: 1, 4, 28, 299, 4,248, 77,416. All growth hosts Hamiltonian by construction. A selected half-turn pairs vertices of equal degree, so each degree value must occur an even number of times. 7,515 pass this necessary screen; exact selector/group audit on every one finds **zero Q8**, ruling it out for all 77,416 hosts under this growth protocol. No claim about other sizes or rules.

## Conclusion

The stronger graph rule produces an exact quaternion operator algebra in seven different eight-vertex graph topologies. A colour-blind tour observer can verify the half-turn locally at this size, but the chosen operations, real linear representation and signed difference sector still need a dynamical origin. The fixed mixed growth rules do not generate these eight-vertex hosts. Follow the missing mechanism rather than force a desired algebra into the model.

## Reproduce

Run `node verify-qcyc-07.cjs > verification.json`. All graph enumeration uses packed 28-bit edge masks, direct permutation closure, and local degrees/triangles. Includes exact proof controls, exhaustive graph screen, signed action tables and mixed growth audit. Independent Python verifies all seven representative groups and labelled-isomorphism counts.

