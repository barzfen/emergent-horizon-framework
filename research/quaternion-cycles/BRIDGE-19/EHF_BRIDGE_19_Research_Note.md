# BRIDGE-19 — Carry the expanding quaternion action through a receiver

**27 December 2026 (Brisbane).** Follows COLD-CASE-01 and BRIDGE-18. In the audit we recovered a genuinely graph-changing pair handoff with source group 8→32→32→8; every original selected turn survived in the carried frame. This experiment adds the exact fixed eight-vertex BRIDGE receiver. It asks whether the entire *original* Q8 action stays readable during expansion, not whether the receiver reads the entire enlarged group of order 32.

**Finding:** yes, in an actual 18-vertex Hamiltonian graph with 70 edges and 24 crossing links, under a widened simultaneous mixed move. Two crossing replacements in concert with the original three source replacements carry the opposite pair and all four signed channels; the source then reconstructs exactly Q8 in two more source edits. All eight original operations intertwine with the same eight receiver operations at every state, including the four directly selected turns. But the handoff touches nine vertices, exceeds BRIDGE-18's six-vertex limit, and cannot be decomposed monotonically into smaller edits preserving full readout in the tested frames. Thus no claim that native ordinary moves already implement this route.

## 1. Exact preparation

Use the strong COLD-CASE-01 witness (first returned genuine order-32 handoff and two stationary recovery edits). Source vertices 0…9, receiver 10…17, each receiver vertex connected to exactly three sources. Receiver's inner graph K is the unchanged archived BRIDGE receiver. In opposite-pair ordering, source roles are [0,3,1,8,2,5,6,7] before, [4,9,1,8,2,5,6,7] after the handoff; exterior vertices are fixed by the tracked half-turn. No vertex labels define physical space. Paired coordinates are signed vertex differences; the graph-derived signed interface T has integer entries -1,0,1. The old source group Q and fixed receiver group G are selected by the existing degree/tour/shared-centre selector. Four direct selected turns (two noncommuting axes and inverses) generate Q.

Enumerate all integer 4×4 matrices with TᵀT=cI (c=1,2,3, possible row norms for receiver degree three). Rows are enumerated from all signed words of norm c and mutually orthogonal. Test the exact equation T A(p) = R(q) T for all p in Q against the actual eight receiver group operations. Require original four selected source turns map to actual selected receiver turns, not generated-only elements.

| c | Scalar matrices exhaustively enumerated | Match all eight Q8 operations with all four direct axes selected |
|---:|---:|---:|
| 1 | 384 | 64 |
| 2 | 1,152 | 192 |
| 3 | 3,072 | 256 |

This is a finite census of matrices, not all possible full graph embeddings. Select the first matching matrix for each c in the explicit lexicographic enumeration. For each even receiver row enumerate all physical three-neighbour masks matching that row; odd row is obtained by applying the carried source half-turn. Independently enumerate before and after masks. For the before state keep exact original Q8 selection; for the after mask require original group 32,32,8 at the three remaining source states and all four old selected turns directly selected throughout. Cross masks are unchanged over the two stationary recovery edits.

| c | Before masks passing all required source conditions / tested | After masks passing / tested | Mask pairs | Lowest cross replacements among pairs | Lowest verified connected Hamiltonian cross replacements |
|---:|---:|---:|---:|---:|---:|
| 1 | 62/256 | 43/256 | 2,666 | 2 | 2 |
| 2 | 16/16 | 16/16 | 256 | 8 | 8 |
| 3 | 1/1 | 1/1 | 1 | 6 | 6 |

The minimum witness per representative is searched using connected affected support in both graphs, Hamiltonicity at all states, genuine nonisomorphic initial handoff and final graph. We did not count every legal embedding at each cost; the table is not an all-matrices graph census. The bridge receiver is fixed, not fitted independently per state.

## 2. Strongest exact route: c=1

The unchanged comparison matrix is

    T = [ -1  0  0  0 ]
        [  0  0  0 -1 ]
        [  0 -1  0  0 ]
        [  0  0  1  0 ]

TᵀT=I, rank four, determinant nonzero. Each original source signed operation is mapped to an identical receiver action in its fixed coordinates across all four states. The mapping is a bijective group homomorphism (all 64 products tested). Independently apply every p/q pair to the four explicit signed basis vectors, summing actual cross-incidences; exact equality at all states. All four directly selected source turns still map to directly selected receiver turns. Source group orders 8,32,32,8, receiver group orders 8,8,8,8. The 24 additional source operations at expanded states are **not** claimed readable: comparison against the receiver's selected closure gives exactly eight matches, always the original Q8. The receiver remains a readout of the carried subgroup, not the whole expanded algebra.

Actual removed/added edges:

| State change | Removed | Added | Cost; touched |
|---|---|---|---|
| Pair handoff | (0,5),(1,3),(2,3),(0,11),(3,10) | (0,1),(0,3),(2,5),(4,11),(9,10) | 5; 9 |
| Stationary recovery 1 | (1,4),(8,9) | (1,2),(5,8) | 2; 6 |
| Stationary recovery 2 | (2,4),(5,9) | (0,2),(0,5) | 2; 5 |

Source pair (0,3) transfers to (4,9); crossing links to receiver pair (10,11) move accordingly while all other signed channels are unchanged. The other six source roles stay fixed. All graphs have 70 edges, receiver degree three to source, and a stored Hamiltonian cycle. First and final graph degree multisets differ from starting graph, so genuine graph changes, not vertex permutations. The first affected set is {0,1,2,3,4,5,9,10,11}, connected both before and after. Its move is deliberately enlarged to allow a joint source/interface edit; it is **not** legal under the former separated, six-vertex BRIDGE rule. c=2 and c=3 controls also give full readout, but first costs 11/9 and touches 13/13 vertices, respectively.

## 3. Why the smallest mixed event is not optional here

Consider any transported source opposite pair (a,b) replaced by two disjoint vertices (c,d), with old exteriors fixed and new exteriors fixed under the respective source half-turns. Suppose the receiver pair is fixed and the signed interface matrix T is unchanged between pre and post states, with moving column nonzero. A nonzero signed entry at one receiver-pair representative means the two old source members each have exactly one incidence to the mirrored receiver pair, in opposite rows. After those members become exterior fixed vertices their incidences to the two mirrored receivers must be equal (both or neither). Thus at least one edge toggle at **each** departing member is necessary. Conversely, each arriving member had equal mirrored incidences but must now have one incidence in opposite rows. It also needs at least one edge toggle. This touches all four moving source vertices and at least two receiver vertices; at least four cross-edge toggles, i.e. at least two balanced cross replacements. If TᵀT=cI, the moving column has c nonzero row representatives, so at least 2c cross replacements and 2c distinct receiver vertices touched.

Combine the original source edit's affected set with these four source vertices and at least two receivers: for the exact archived witness it gives 7+2=9 touched vertices and at least 3+2=5 replacements. The c=1 embedding attains both lower bounds. Keeping the crossing graph entirely fixed cannot carry a nonzero moving signed column, irrespective of the surrounding source degrees.

Apply this necessary bound to every COLD-CASE-01 recovered positive seed/action pair, minimizing over retained target/orientation choices. Independent geometry-only count with exact isomorphism classification:

| Necessary minimum touched members for equal-T pair handoff | Genuine cases | Isomorphic controls |
|---:|---:|---:|
| 8 | 412 | 0 |
| 9 | 1,864 | 0 |
| 10 | 3,184 | 48 |
| Total | 5,460 | 48 |

All genuine archived three-source-edit positives are impossible as a *single* exact equal-T full-rank mixed pair handoff under six touched members. This only addresses the specified original source edit, two-member mapping, fixed receiver, shared-centre structure and constant signed T; it is not a no-go theorem for all possible transport laws or time-varying interfaces.

## 4. Partial-edit control: can we preserve everything between smaller steps?

Take the minimum 5-replacement witness and exhaustively enumerate balanced subsets of its actual net removals/additions: sum of choose(5,j)^2 =252 states including endpoints. Test each of the four monotone ordered source frames (old pair, replace one then the other, new pair); require receiver degree three, Hamiltonicity, shared centre and same T, with all eight old group operations included and all four original direct selected turns available. Count graph-state occurrences and frame occurrences separately.

Of 250 proper graph intermediates, all 250 are Hamiltonian; only 78 have receiver degree three. Exactly one proper frame has a shared centre, rank four and identical T. That intermediate has exact C4, not Q8: two old directly selected turns, four old group operations. It removes (0,5),(2,3), adds (0,3),(2,5); its four touched vertices are disconnected in both induced touched subgraphs, so not a legal local edit under the protocol anyway. The remaining three replacements would touch seven. There are **zero** proper states/frames retaining the complete readout, even before requiring local connectivity. Monotone dynamic programming allowing up to four replacements and up to all 18 touched members cannot connect the endpoints. The full five-replacement event works with nine touched. This does not exclude arbitrary longer detours, alternative support frames outside the four mapped choices, or other graph-native operations.

## 5. Consequences and next probe

Cold-case expansion preserves more than a single cyclic carrier: the original full quaternion readout can persist while its source algebra grows and contracts. The price is a cooperative edit that spans the interface. The old six-vertex rule excluded every recovered pair-transfer candidate as a simultaneous full fixed-T event. The positive and negative results are equally important; arbitrary widening of the rule would not explain why such a move should happen naturally. 

Next recommended question: is a connected series of genuinely smaller source/interface changes with temporary wiring sufficient, while retaining the full Q8 signed action at every state? If not, examine two-pair transfer with different receiver coupling, whether the enlarged source algebra can be represented by an enlarged receiver, and a graph-local reason for joint transitions. No proof of autonomous movement, emergent particle identity, physical spin, QFT, or GR. No quantum hardware used.

## Reproduction

Run from this directory using Python 3. The bundle contains the frozen older source/receiver inputs, cold-case target records, new mask census, lower-bound census and partial-state enumeration. Run bash run19.sh. Independent verify19.py explicitly enumerates all 7! anchored tours on each eight-role patch; tests exact whole-host extensions, group products, signed basis-vector crossing action, Hamiltonian witness cycles, and edit connectivity. No archived source research files overwritten. Research saved privately; no new repository publication claimed.
