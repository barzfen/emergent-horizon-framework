# EHF BRIDGE-04 — Shared-centre paired receiver and signed comparison

**26 December 2026.** Finite mathematical graph model, no quantum hardware or physical-spin identification.

## Summary

BRIDGE-03 proved that a fixed exterior vertex cannot linearly couple to the source's signed opposite-pair differences: symmetry makes both incidences equal. BRIDGE-04 explicitly changes that assumption, letting two distinguished receiver vertices exchange under the source's extended half-turn.

**Success:** the receiver now admits genuine nonzero signed adjacency channels. A 21-edit legal controlled trajectory (19 source edits and two receiver edits) has nonzero closed signed comparisons continuously and flips an actual rooted signed triangle from negative to positive as the source returns to its exact original graph. This change is invariant under independent changes of sign convention inside the pairs.

**Limit:** it still does not reliably distinguish one and two source traversals. Exact reachable receiver-state sets are identical in both cases for all 522 initial configurations. Under a prescribed stochastic clock, even the largest conditional signed-loop readout difference is only TV 0.000272505 (50.0136% optimal balanced classification among completed runs). The mechanism is a signed graph history record, not a verified orientation detector.

**Deeper obstruction:** a two-vertex receiver cannot carry a full Q8 permutation action with the centre acting nontrivially. Any receiver orbit on which the centre acts nontrivially must contain eight vertices. An algebra-only screen of two regular eight-role copies finds 240 of 256 diagonal-Q8-invariant binary interface patterns give full-rank signed coupling. This motivates a genuine eight-role receiver, without asserting that it will work under graph transport.

## Model and explicit rule change

Use the certified BRIDGE-02 19-edit source trajectory on ten vertices, with eight carried roles and two exterior vertices. Each source step removes two and adds two edges. Every step in the original model preserves the selected Q8 and rejected commuting order-four inverse-pair J. The source loop F carries f=(0 2)(1 3)(4 5); FF (forward twice) and FR (forward then reverse) both carry identity. All three routes end with the exact same labelled source graph and membership.

Add receiver vertices 10 and 11, with their mutual edge fixed. Unlike BRIDGE-03, we now extend each candidate patch turn's square z to act as z on the patch, fix the two exterior source vertices, and swap the two receiver vertices. Require this extended involution to preserve full host adjacency, and retain the full-degree-change selection rule on the patch. The exact selected patch group must equal the original carried Q8; its available J class must also agree. Both full hosts must be Hamiltonian.

This is **not** a claim that the extended involution is the square of a permutation extending the turn and acting within the two-vertex receiver. It is a changed boundary condition. The patch algebra is intact, but a global Q8 action on the pair is impossible, as proved below.

Each receiver has a fixed individual degree. The allowed receiver-only edits replace one or two edges by the same number of edges, with at most six touched vertices and connected touched support before and after, as before. The receiver-receiver edge is retained. Reference moves may be interleaved before prescribed source steps, which must still be compatible and legal. No receiver edge changes during an original source edit (its two-edge budget is already full). We test arbitrary allowed receiver-only edit sequences for reachability, and separately a no-lookahead stochastic clock choosing uniformly among currently admissible receiver-only moves plus no-op, once before each source step. Failure of the next prescribed source move terminates a run. Source schedule, reference designation and compatibility gates remain imposed.

## Signed graph observation

Take two opposite pairs (a,b) and (c,d). Invariant adjacency between pairs has form

    [ x  y ]
    [ y  x ]

where x,y are binary. The signed difference e_a-e_b couples to e_c-e_d with integer coefficient x-y. Parallel-only channels give +1, crossed-only channels give -1, both or neither give zero. Single channel sign depends on orientation convention for each pair; exchanging the members of either pair flips that sign.

The product of nonzero channel signs around a closed pair-quotient loop is invariant under all independent pair reversals. We count positive/negative simple cycles of lengths 3,4,5 through the distinguished receiver pair. This is a relational graph readout given the designated patch, its unique selected centre, and receiver pair; it does not consume the carried role labels as hidden measurement inputs. Pair order and orientation are arbitrary representations, not physical observations. We also compare an unordered pair of local degree/neighbour-degree/triangle summaries and exact receiver-pair-rooted host isomorphism classes.

## Exact enumerations

For each of the 20 source checkpoints, enumerate all 1,023 nonempty possible neighbour masks for receiver vertex 10. The neighbour mask of vertex 11 is its image under the source centre (the two exterior source vertices are fixed). Thus all extended-invariant receiver incidences are exhausted. Directly enumerate all patch Hamiltonian tours, check full extended involution and degrees, group equality and full-host Hamiltonicity.

| Quantity | Result |
|---|---:|
| Screened mask-stage candidates | 20,460 |
| Valid mask-stage occurrences | 9,439 |
| Valid initial reference configurations | 522 |
| Initial configurations with nonzero signed interface | 502 |
| Directed legal receiver-only arcs | 85,388 |
| Initial receiver-pair-rooted graph classes | 191 |
| Initial local summary classes | 167 |
| Initial signed-loop count classes | 9 |
| Static reference configurations valid across entire path | 2 |
| Static configurations with nonzero signed interface | 0 |

An independent direct full-host permutation audit agrees on all 9,439 accepted and 11,021 rejected candidates and all 85,388 receiver-only arcs.

### Handoff obstruction

Let a source handoff replace one opposite-pair member x by y. x is in the patch before the handoff but exterior afterwards; y is exterior before but in the patch afterwards. The two receiver masks are unchanged during this prescribed two-edge source edit. Exterior source vertices are fixed by the extended centre and thus must attach identically to both receiver members. Both x and y must therefore couple equally to both receiver members, and extended symmetry implies that their opposite-pair partners also couple equally. Hence the moving opposite pair's signed channel is necessarily zero at the handoff. This is an exact consequence of the model assumptions, not a statistical observation.

All 462 extended-compatible receiver handoff occurrences across the nine source handoffs obey the zero-channel theorem. Boundaries on moving pairs 0 and 1 have 36 common mask states each; boundaries on moving pair 2 have 82 each. Neither static receiver mask carries a nonzero signed channel. No nonzero role-coordinate signed vector can be kept fixed throughout the entire certified loop in the tested receiver-only protocol (even allowing a common sign convention reversal). But it is possible to maintain **some** signed channel and move that connection among other pairs:

| Predicate required at every intermediate edit | Starts completing F, FF and FR, arbitrary receiver edits | Starts with at most one receiver edit per source step |
|---|---:|---:|
| At least one nonzero signed interface channel | 206 each | 202 each |
| At least one nonzero closed signed loop through receiver | 64 each | 64 each |

## Constructive signed comparison record

The explicit witness in witness-result.json is a 21-edit route using the entire original 19-edit source sequence and two receiver edits, with at least one signed closed loop throughout. It starts from receiver-10 mask 446 and receiver-11 mask 381 (packed state 390590), and ends with the parallel/crossed pattern for just the physical source pair (0,1) exchanged (packed state 391613). In full labelled graph terms, the net difference is:

- remove (0,11) and (1,10);
- add (0,10) and (1,11).

Every other final edge, including all source edges, is unchanged. The initial and final source centre pairs are the same unordered physical pairs. For source pair P0=(0,1), source pair P3=(6,7) and receiver R=(10,11), the signs of the three links change from (-1,-1,-1) to (+1,-1,-1), with the chosen sign convention. Thus the **same closed signed triangle R–P0–P3–R** has product -1 initially and +1 finally. The sole length-five signed cycle also changes from +1 to -1. The receiver-rooted full graph isomorphism classes are different (86 and 87 in the exhaustive classification). No static tracking-label change alone could produce this difference.

The two interleaved edits shift the receiver's signed coupling off an about-to-move pair, then restore a flipped channel later; a nonzero closed loop exists throughout. Under at most one receiver edit per source step there are 528 labelled start/end instances yielding different signed-loop signatures while maintaining a signed closed loop, 80 with the same nonzero number of rooted signed triangles but a different positive/negative split. These are possible endpoints, not frequencies. A legal signed triangle reversal is also possible by an isolated receiver-only edit at the starting graph; the observed record is not uniquely forced by source orientation.

## Return detector outcome and controls

For **all 522 starts**, the exact possible receiver attachment sets after F and FF agree. 347 starts permit complete trajectories in each of F, FF and FR; none has disjoint rooted or signed-loop readout classes for F vs FF. Thus a deterministic odd/even discriminator is not established even when all available receiver-only edits are considered.

The uniform one-attempt clock gives 343 starts with nonzero completion for all three source histories. Exact rational output distributions, conditional on completed trajectories, yield:

| Observer readout | Starts with nonzero F–FF TV | Mean F–FF TV | Maximum F–FF TV | Mean FF–FR TV |
|---|---:|---:|---:|---:|
| Local degree/triangle | 190 | 0.0000503805 | 0.0002725051 | 0.6716256 |
| Rooted signed-loop counts | 184 | 0.0000333663 | 0.0002725051 | 0.5136101 |
| Exact receiver-pair-rooted isomorphism | 190 | 0.0000503805 | 0.0002725051 | 0.6716256 |

FF and FR have equal duration and both carry identity, so their much stronger differences show path memory rather than orientation. F and FF have different durations, further confounding the minute parity signal.

The best signed-loop TV is an exploratory maximum, not a blind or held-out result. Completion probabilities for F, FF and FR at that start are 0.00238478585, 0.00000584386822 and 0.00000867161458. The F–FF conditional TV drops from 0.0002725051 with one attempt per source step to 0.00000234993 with two attempts and 0.00000000020873 with four. The record is neither a robust spin test nor an autonomous receiver mechanism.

## Full Q8 action: the algebra gives a minimum receiver size

Let Q8 act on a finite receiver vertex set by permutations and let Z=-1 be its centre. If a two-vertex set is preserved, the permutation of that set given by any turn has square identity. It cannot square to a swap. More generally, every nontrivial subgroup of Q8 contains Z (every nonidentity element is Z or has square Z). An orbit where Z acts nontrivially therefore has point stabilizer not containing Z; its stabilizer must be trivial, and orbit-stabilizer gives an orbit of size eight. No receiver of fewer than eight vertices can realize the desired nontrivial centre as part of a full Q8 vertex-permutation action. This is independent of any graph search.

An eight-role receiver with regular Q8 action removes that algebraic obstruction. As an algebra-only control, take two regular eight-role copies of the existing selected Q8 action and require the 8×8 binary source-to-receiver interface to commute with the diagonal simultaneous action. There are eight orbits of cross-link positions, each of size eight, giving 256 invariant binary interfaces. On the four-dimensional real signed-pair-difference sectors, all resulting matrices commute with the quaternion action; exactly 16 are rank zero and **240 are rank four**. The cross-degree contribution is constant within each regular copy. The calculation uses binary links, not chosen complex amplitudes. It does not yet check an actual eight-role receiver graph, legal host Hamiltonicity, dynamics or a native return measurement.

## Next probe

Construct a genuine eight-vertex receiver patch with its own Q8/J action; test diagonal-Q8-compatible interfaces under exact Hamiltonian graph rules and ordinary local edits. This addresses the two-receiver-vertex algebraic obstruction rather than merely adding a measurement label. Look for a relational, gauge-invariant comparison across a source and receiver consistent with the complete quaternion group, then compare independently generated odd/even return histories of matched length.

## Reproduce

Run bash run.sh in the extracted directory using Python 3 standard library. The scripts enumerate all configurations, rational distributions, extended-involution audits, nonzero connection routes, selected exact record witness, stochastic clock controls and the algebra-only group-interface calculation. The earlier source witness is included. The result is a saved research checkpoint; no claim of GitHub publication is made.
