# EHF BRIDGE-02 — a closed host route with nonidentity carried orientation

**Date:** 26 December 2026. Independent finite combinatorial probe; no quantum hardware.

## Question and result

BRIDGE-01 found no nonidentity holonomy in 66 independent archived loops. A five-handoff loop of the abstract Johnson support graph could carry a nonidentity map, but its graph edits were not certified. BRIDGE-02 lifts the question into the exact graph-and-patch transport network.

**Result:** for nine host vertices the exhaustive stationary/single-member handoff network has no nonidentity closed host-and-support route at any length. At ten vertices, such routes do exist. The minimum number of membership handoffs is **nine**, with any number of permitted stationary edits allowed. An explicit 19-edit witness has nine handoffs and ten stationary edits. Six of the handoffs change the host graph's unlabelled isomorphism class. The final host has exactly the initial labelled edge set and the same eight-member support, while the carried map is
[
f=(0\;2)(1\;3)(4\;5).
]
This is a nonidentity map of order two. In this witness, it is **not** an automorphism of the initial host, so the route cannot be dismissed as simply applying a final host symmetry. The exact underlying graph nevertheless returns to its initial state; a transported frame is extra path information.

## Rules (unchanged from BRIDGE-01 / QCYC-22)

A state comprises a simple undirected Hamiltonian host, a distinguished eight-vertex patch, and its carried role ordering for verification. A turn is the two-slot advance along an oriented Hamiltonian cycle of the patch. Its square must preserve the full host's adjacency while fixing exterior vertices. Each vertex changes full degree under a selected turn. The selected turns generate exactly a regular Q8, with the unique nonidentity centre Z. The two available commuting order-four turns J and inverse J must also be carried as a set. On the real signed pair-difference sector these retain the BIQ-01 biquaternion operator algebra. The choice of that sector and of the turn-selection rule remains explicit.

An edit removes and adds equal numbers (one or two) of edges, with at most six touched vertices and connected induced edit support both before and after. Both endpoints are Hamiltonian. Stationary transport fixes all roles; a single-member handoff fixes all seven shared vertices and maps the departing role to the incoming vertex. No zero-edit relabelling is counted as a physical edit. Two-member handoffs, growth, loss and later recovery of Q8/J, stochastic move probabilities and untracked spontaneous dynamics are out of scope.

## Exact finite enumeration

Normalize the centre to Z=(0 1)(2 3)(4 5)(6 7). The 4096 four-pair channel wirings and 15 degree partitions reproduce the BIQ-01 atlas of 360 positive combinations. Their six distinct (Q8,J-pair) keys constitute one orbit under centre-preserving relabelling, checked explicitly. Fix one such key, leaving 20 distinct wirings and 60 degree-partition entries. Enumerate each of the 16 within-pair edge masks and all exterior attachment masks constant on opposite pairs. For n=10 also enumerate the edge between exterior vertices. This covers the fixed-key role-coordinate hosts; all original group orientations are equivalent under relabelling. Actual Hamiltonicity and all qualifying turns for alternative centres are checked; no extra selected group elements allowed.

| Search | n=9 | n=10, one active spare | n=10, both spares active |
|---|---:|---:|---:|
| Hamiltonian key-compatible role-coordinate states | 1,392 | 39,216 | 39,216 |
| Directed stationary arcs | 4,640 | 353,824 | 353,824 |
| Directed handoff arcs | 2,304 | 25,120 | 50,240 |
| Stationary components | 280 | 1,504 | 1,504 |
| Reachable nonidentity root/frame endpoints | 0 | 123,536 | 247,072 |
| Components supporting such endpoints | 0 | 128 | 128 |
| Minimum handoffs (arbitrary stationary edits) | none | 9 | 9 |

Counts are role-coordinate enumerations, not distinct unlabelled hosts, independent trials, or probabilities. The one-active-spare search keeps vertex 9 outside throughout but does permit ordinary edits touching it. For both spares the final exterior labels can also exchange. The n=9 graph is independently constructed by brute-force host-pair comparison and by an edge-orbit edit enumerator; all 6,944 directed arcs agree exactly. The n=10 edit enumerator repairs each mismatched centre edge orbit and enumerates every remaining on/off orbit toggle costing <=2 edge removals/additions; candidate membership, edit support and connectivity are verified.

## Why the all-length conclusion is exact

Represent a physical labelled host by a role-coordinate graph H and a frame p from role positions to physical vertices. Each stationary edit leaves p alone; a single-member swap multiplies it on the right by the transposition of the patch role and the exterior role. In all three finite networks every handoff arc joins vertices already belonging to the same stationary component. This is verified on every edge.

Consequently, in a stationary component each available transposition can be performed independently: travel stationarily to its source, apply it, then travel stationarily back. Conversely, every route's carried frame is a product of those transpositions. The graph of available transpositions decomposes role positions into blocks; they generate exactly the symmetric group on each connected block. Thus there is an exact all-length closure test. For a nonidentity f normalizing both Q8 and the J inverse pair (64 possible patch maps including identity), the final role-coordinate graph must equal f^{-1}(H), and it must belong to the same component. The map f must preserve every transposition block. Allow exterior permutations only when both spares are active.

For n=9 these necessary and sufficient conditions fail for all 2,328 block-eligible root/frame checks. For n=10 one-spare they pass in 123,536 of 1,153,912 checks; 96,416 of these have final role-coordinate graph different from the starting one (f not a host automorphism). Both-spare case passes in 247,072 of 2,307,872 checks. This is a count of reachable endpoints, not an event frequency.

For the one-spare case the shortest transposition word for a permutation fixing the spare costs sum(length+1) over each nontrivial patch cycle (star transpositions). For the both-spare case enumerate exact Cayley-graph balls, split a word into two halves, and look for all endpoint maps via meet-in-the-middle. Testing balls of radii 2, 3, 4 and 5 proves no route with fewer than nine handoffs while finding one of nine. Stationary edits have zero handoff cost. This global minimum is **not** a minimum number of total graph edits. The original theoretical support-only five-handoff lower bound is not attained.

## Explicit nonautomorphism witness

The saved `verified-nonauto-witness.json` lists every physical host edge, role ordering, edit and exact isomorphism classification. Initial support 0–7, outside 8 and 9. The role-coordinate handoff word is [0,2,0,1,3,1,4,5,4], each entry swapping that role with exterior role 8. The intervening stationary moves are actual one/two-edge edits. The word exchanges the physical roles at 0 and 2, 1 and 3, 4 and 5; roles 6,7,8,9 return unchanged. Six handoffs are genuinely nonisomorphic, three are isomorphic label-substitution steps, and all ten stationary steps are nonisomorphic. This particular 19-edit route is shortest for the chosen root, word and genuine-arc preference, not asserted globally optimal in edit count.

On the signed differences d0=e0-e1, d1=e2-e3, d2=e4-e5, d3=e6-e7, the resulting map sends d0→d1, d1→d0, d2→-d2, d3→d3. The signed matrix has determinant +1 and square I. Direct enumeration of Hamiltonian tours checks the full selected Q8 group and J pair in each carried frame; every physical vertex handoff is uniquely determined by the shared support. Exact labelled edge sets return. Reversing the actual route undoes transport; replaying the same sequence of physical replacements twice restores the initial carried frame. These controls are computed from membership changes, not just the abstract product.

## Interpretation and limits

This supplies a legal, explicit non-flat connection in the graph-and-support transport model. The abstract support alone is insufficient: permissible lifts and stationary connectivity determine whether a loop can produce a return map. It is a constructive link between Johnson transport and algebraic frame transport. It does **not** repair the older OPW null-channel forest or establish an intertwiner to the old OPW residual commutants. It differs from the older archived network, whose sampled closed routes were flat.

The host and its support are exactly the same after the loop. A static unlabeled observer cannot infer which path happened solely from the final adjacency. The nonidentity operation lives in the transported relation between starting and ending roles. A physical or quantum analogy would require a native comparison protocol with a measurable path-dependent record, not simply treating role labels as hidden physical variables. The route is selected by an exhaustive search; no claim about ordinary dynamics finding it unassisted, sustained particle travel, spin, boost, QFT or physical holonomy is made.

## Next discriminating probe

Test whether relational probes comparing the return frame against a retained external reference can distinguish the two paths without privileged IDs. Then measure whether the nonidentity loop occurs under an unbiased, independently specified move law. Include the trivial return/control, the reverse word and twice-around return. A geometry-only quotient that forgets the frame must not be mistaken for a native observable.

## Reproduction

Run `bash run.sh` using Python 3 and a C++ compiler. No Python packages required. The package contains the atlas, enumerators, candidate counts, exact endpoint results, witness and independent verification. The original nine-vertex brute-force comparison cross-checks the orbit-based enumerator. The archive is a research checkpoint; not yet asserted published on GitHub.
