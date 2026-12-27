# EHF BRIDGE-06 — Denser interfaces remove the rank-one bottleneck

**26 December 2026.** Finite graph/combinatorial model; no quantum hardware, no physical particle claim.

## Main result

The BRIDGE-05 rank-one bottleneck is **not universal**. Holding the exact source route, two-edge rewrite budget, shared-centre rule and both quaternion-compatible patch requirements fixed:

| Connections per receiver vertex | Interface links | Highest minimum signed-interface rank demonstrated across source period |
|---:|---:|---|
| 1 | 8 | 1 (BRIDGE-05 sparse protocol; rank ≥2 impossible) |
| 2 | 16 | No completed route even with rank allowed to drop to zero |
| 3 | 24 | **3**, verified complete graph trajectory; rank four restored at the end |

The density response is non-monotonic. Doubling the links blocks the first source-member handoff entirely for all tested full-rank diagonal starts. Tripling the links gives a verified 58-edit route (the same 19 source edits plus 39 interface edits) with rank never less than 3 and full rank restored.

Three is also the exact upper bound on minimum rank for any fixed-source 19-edit trajectory of this type: each original handoff uses its entire edit allowance, so cross edges cannot change simultaneously, and the signed channel of the moving source pair must vanish at the handoff. This bound does not assume sparse unit-degree interfaces, but does assume the same extended-centre condition and fixed prescribed source path.

## Geometry, algebra and edit protocol

Use the BRIDGE-02 certified source host on vertices 0--9 (an eight-role patch and two external spares). Its 19-edit closed route returns the exact labelled source graph and membership and carries the frame f=(0 2)(1 3)(4 5). The receiver is the lexicographically first 14-edge aligned intrinsic quaternion-compatible eight-vertex graph from BRIDGE-05, on vertices 10--17. Its internal graph and roles stay fixed.

The shared centre extends a candidate source-square permutation by the receiver's opposite-pair involution, and vice versa; the two source exterior vertices are fixed. The selected source and receiver patch groups must each be exactly the original carried Q8, and each available commuting inverse pair J must be retained. Full-degree turn selection and original connected-support graph-edit rules are unchanged. Each prescribed source edit removes and replaces two edges. Each interleaved interface-only move also replaces exactly two cross edges, with connected touched support of at most six vertices before and after. No cross edge changes during source edits. All graph states in a positive witness have exact full host Hamiltonian-cycle certificates.

Choose an integer receiver cross-degree d. Every receiver vertex has exactly d neighbours in the original ten-vertex source graph; consequently each receiver's degree contribution is constant. The cross-neighbour mask m of one receiver pair member determines the other member's mask z(m), where z is the current centre of the source. With d chosen, every admissible shared-centre cross-link pattern is specified by four d-element masks on ten vertices. Cross-degree is fixed through the trajectory. Because the shared centre maps each cross edge to a distinct opposite-receiver edge, a balanced local replacement orbit consists of removing two edges and adding two edges. With receiver cross-degrees fixed and receiver internal graph stationary, a two-edge replacement changes one mask by exchanging one neighbour. This is a structural property, not a new larger-move rule.

The signed 4×4 cross matrix has receiver signed differences as rows, source signed differences as columns. Entry (i,j) is 1_{m_i contains pair member 2j} - 1_{m_i contains member 2j+1}. Its real rank gives the number of independent signed interface directions. The whole interface has 8d cross edges.

Initial interfaces are all diagonal-Q8-equivariant patterns with exactly d selected cross-edge orbits (from BRIDGE-04's eight orbits), retaining only rank-four roots. Thus at d=2 there are 24 rank-four initial patterns, and at d=3 there are rank-four patterns in seven distinct receiver-mask quotient classes. The search target is any compatible full-rank return interface in the transported frame's diagonal-root quotient family. This is an existence test, not a claim that the chosen target or path occurs unassisted.

## Exact negative search and certified positive search

Candidate counts, full source degree selectors and connected-support legality are derived from actual graph adjacency and all Hamiltonian patch tours. For this source route no alternative centre appears in the underlying source full-host automorphisms that satisfy the patch-turn square test. The original receiver patch group survives because every receiver vertex gains the same cross-degree, and the shared centre preserves its original selected turns without admitting extra alternative centres.

For the negative search, **relax only full-host Hamiltonicity** during graph exploration. If no route exists even in this larger network, no route exists in its Hamiltonian subnetwork. For a positive trajectory, lift each step back to actual labelled graphs and require independent direct full-host group checks for both patches, legal connected-support graph edits, exact signed rank and explicit Hamiltonian-cycle certificates. A relaxed search by itself is not a physical or graph-dynamics result.

### Receiver-row quotient (exact for the relaxation)

For the selected receiver graph, none of the four receiver opposite-pair internal edges exists. When one cross-incidence orbit is edited, other receiver vertices are outside the touched set. Therefore connected-support legality is the same for each receiver row. Swapping the two members within a receiver pair maps every allowed mask move to another allowed mask move. Exchanging receiver rows preserves the source degree selector and rank. These statements are checked for every precomputed row edit and centre. Hamiltonicity need not respect arbitrary receiver-role relabelling, which is why the quotient search is a relaxation and the positive lift is independently certified.

Canonically represent each row mask by the smaller of m,z(m), and quotient by sorted multisets of four canonical row masks. This exactly quotients the relaxed transition relation; at a source handoff a physical unchanged interface is compatible with both centres precisely when every mask's mate is unchanged. The quotient transition retains that condition. Actual receiver roles are reconstructed step by step for witnesses without assuming they can be arbitrarily relabelled in the physical graph.

| Receiver cross-degree | Raw masks per row | Canonical masks per row | Raw ordered interface configurations per checkpoint | Quotient configurations per checkpoint |
|---:|---:|---:|---:|---:|
| 2 | 45 | 25 | 4,100,625 | 20,475 |
| 3 | 120 | 64 | 207,360,000 | 766,480 |

Exact integer rank enumeration and a labelled ordered-state search independently confirm the degree-two obstruction. The quotient search independently reproduces the same zero completion, from all full-rank diagonal roots and with arbitrary legal stationary receiver interface edits. The search is complete in the stated relaxed finite interface family.

## Degree two: stronger connectivity does not help

At the first six source handoffs there are compatible shared-centre boundary configurations of maximum rank two, and at later handoffs maximum rank three. Existence of a valid boundary configuration is not sufficient: it must be reachable from the initial interface under the degree rule. In the exact labelled rank-zero-allowed relaxation, the first five visited stationary-closure frontiers have sizes 1,305,933; 1,305,933; 1,189,593; 1,189,593; 801,387. None of the 2,680 compatible labelled states across the first handoff (source step 5) is reachable. The quotient independently gives 47 boundary states and zero reachable. Even allowing disconnected, nonlocal touched-support replacements (still just two edge replacements and preserving the degree/group gate) gives no crossing.

There is a concise degree-order explanation, verified independently of the BFS. Write the source pair full degrees in the carried role order as (D0,D1,D2,D3). Through the first handoff the exact selected-Q8 condition is:

- D0=D1 OR D2=D3;
- every cross comparison between groups {0,1} and {2,3} is unequal.

This equality formula is checked against direct turn selection for all 39,366 pair-degree contribution vectors through source stages 0--5. Diagonal d=2 initial interfaces give (9,8,6,6). Thus both high-group degrees exceed both low-group degrees.

A single allowed interface replacement transfers at most one degree contribution between opposite pairs (or between a pair and an exterior vertex). The cross-group ordering cannot reverse while both endpoint degree patterns satisfy the equality rule: a potential leap from a gap of +1 to -1 requires a simultaneous -1/+1 transfer between the two groups; preserving the within-group tie then forces a pre-existing forbidden cross equality. The early source stationary edits change cross-group comparisons by at most one and also cannot reverse the ordering. This invariant is independently exhaustively checked on 37,283 eligible within-stage degree transitions and 2,394 eligible source-stage degree transitions.

At the first member handoff source pair (0,1) changes to (8,1). A two-neighbour mask that is compatible with both centres must contain either all or none of vertices {0,1,8}; since d=2, none are possible. Let c_i be the cross-degree contribution per member of each source pair. Then c0=0. The base source pair degrees before and after are (6,6,5,3) and (6,6,4,4). Preserving high-group ordering in both states implies c2=0 and c3≤1. The low pair degrees before are unequal, forcing c1=0 by the within-group tie condition. Thus at most two cross edges can touch the source patch. The only allowable exterior neighbour is vertex 9 (at most eight cross edges), so at most ten cross edges can be accommodated, fewer than the required sixteen. Contradiction.

This is why degree two blocks the route, not just why a numerical search had difficulty. It is not a universal even-density theorem: it relies on this particular source path, constant cross-degree family, full-rank diagonal starting conditions and shared-centre/group rule.

## Degree three: rank-three throughout a full source period

At d=3 the triple {0,1,8} can be included as a whole, avoiding the degree-two contradiction. At every original handoff, the maximum shared-compatible relaxed rank is three. The exact quotient reaches 30 of the 36 rank≥3 compatible quotient boundary states at each of the first six handoffs and 529 of 699 at each of the last three. It finds a full source-period path retaining rank≥3 and restoring rank four in the final interface.

The lifted witness in verified-witness-3.json contains 59 complete graph states (58 legal edits: 19 prescribed source + 39 interface). Each full 18-vertex labelled graph has a checked Hamiltonian cycle; each state independently recomputes **both** selected Q8 and J groups; every changed edge is explicitly recorded and every edit verified under the same one-/two-edge and connected-support criterion. Signed matrix rank is independently recomputed by exact rational elimination. Rank is four in 12 states and three in 47 states; all nine source handoffs have rank exactly three. The initial and final matrices are full rank. Both internal graphs return to the exact initial labelled edges. Sixteen cross edges are removed and sixteen added in the net final interface. The receiver's label-free multiset of local degree, neighbour degrees and incident triangle counts changes, giving a real graph history record. The final cross interface is not asserted to be an exact frame-calibrated parity detector, and the selected witness does not prove unique endpoint or spontaneous following of its route.

At the first handoff, the positive witness has source cross-degree contributions (2,2,2,3) and full post-handoff pair degrees (8,8,6,7), satisfying the exact quaternion degree rule. The moving opposite pair still has signed channel zero, but all three other independent directions survive.

## Meaning and limits

We have a sharp positive/negative contrast under the same source trajectory, same receiver geometry and same legal edge-rewiring budget. The rank-one bottleneck from BRIDGE-05 is an interface restriction, not a universal consequence of quaternion algebra. More edges do not monotonically improve transport: d=2 is blocked by a degree-order obstruction while d=3 succeeds at the maximum possible minimum rank for the fixed source path.

No four-direction-throughout trajectory is possible when a source-member handoff consumes the whole allowed edit and shared-centre coupling must remain invariant. A different source path, joint local source/interface movement within an unchanged edit limit, or different interface constraints might change the conclusion; those are separate experiments. We have not tested all densities or unprotected ordinary dynamics, and the reconstructed readout is not evidence for physical spin or elementary particles.

## Next test

Ask whether the first-handoff obstruction can be avoided with a different legal source route while retaining the same receiver and density constraints, or whether a graph-local reorganization naturally redistributes coupling before the handoff. An alternative route that preserves full rank under the same two-edge rule would require eliminating or replacing the present unchanged-interface handoff assumption. Do not increase the edit budget just to target a desired rank. As a control, test whether successful high-rank transport preserves a path-discriminating readout across independent matched-duration return families.

## Reproduction

Run bash run.sh using Python 3 standard library and a C++17 compiler. The package includes the source witness and aligned receiver geometry, both dense interface inputs (or regenerate via prep06.py), exact labelled/quotient finite-network search, disconnected-support ablation, exact degree-order proof audit, and the full Hamiltonian-certified rank-three witness. Search logs record relaxed-network counts. No claim of repository publication made yet.
