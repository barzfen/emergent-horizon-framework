# EHF BRIDGE-05 — Two quaternion-compatible patches and the rank-one bottleneck

**26 December 2026.** Exact finite graph model; no quantum hardware and no physical particle claim.

## Main result

We can connect two genuine eight-vertex quaternion-compatible structures in an actual Hamiltonian host, with a nonzero full-rank signed interface. We can also transport the source through the entire certified BRIDGE-02 closed route while the receiver retains its own Q8/J structure, then restore the entire four-dimensional signed interface.

But the interface must pass through an unexpectedly narrow bottleneck: in the tested sparse interface family, **no route can keep two independent signed channels all the way through the source loop.** A rank-one channel can remain throughout. In the minimum-edge receiver, an explicit 30-edit route restores rank four while both internal graphs return to their original edge sets. Six cross edges are replaced and a rooted graph-native local comparison distinguishes the resulting interface.

This is a controlled construction, not spontaneous dynamics or a robust odd/even orientation detector. The exact final interface possibilities of one and two loops still agree.

## 1. Static full-quaternion receiver

BRIDGE-04 found that an orbit with nontrivial Q8 centre needs eight vertices, and identified eight diagonal-Q8 orbits of cross-edge positions in two regular eight-role copies. Screen the 256 binary union patterns of those orbits (including empty). Their signed cross matrices have rank zero in 16 cases and rank four in 240 cases.

The source is the exact BRIDGE-02 ten-vertex host, with eight moving patch roles R and two spare vertices 8,9. Build a disjoint receiver patch on vertices 10--17, with its own genuinely selected regular Q8 and commuting J inverse pair in the aligned coordinate frame. Enumerating the 20 atlas-compatible channel wirings and 16 within-pair edge masks, with direct all-tour selection, yields 120 labelled intrinsic receiver graphs. Edge counts: 14 (16 graphs), 15 (32), 16 (16), 17 (32), 18 (24). These are labelled representatives in the fixed aligned algebra, not 120 different unlabelled classes.

The shared-centre condition extends the square of a candidate source turn with the receiver's centre, and vice versa. The two external source vertices remain fixed. The local turn selection still uses full host degree changes, and each patch's selected group and J class must agree with its original algebra. This does not assert that every individual Q8 turn is an automorphism of the entire assembled host: only the shared half-turn must be. For diagonal-Q8 interface patterns, cross-link degree adds the same integer to each vertex of each patch, preserving degree comparison. No competing turn square can appear under this common degree shift; adding edges cannot create a previously non-automorphic local square, and the original centre remains valid. Full selection independently checked on all 255 nonempty interfaces for the minimum- and maximum-edge receiver representatives.

All 120 × 256 actual 18-vertex combinations tested:

| Interface | Actual host outcome |
|---|---:|
| 240 rank-four patterns × 120 receivers | 28,800 Hamiltonian coupled hosts |
| 15 nonempty rank-zero patterns × 120 | 1,800 Hamiltonian coupled hosts |
| Empty pattern × 120 | 120 disconnected hosts |

Each nonempty case has an actual Hamiltonian cycle certificate by joining exact Hamiltonian paths of source and receiver with two cross links. All certificates checked against the corresponding full edge set. The result is 240 working full-rank interface patterns per receiver, not just abstract matrices.

## 2. Travel and the sparse adaptive interface

Keep the certified BRIDGE-02 source sequence F (19 two-edge edits, nine single-member handoffs), the receiver internal graph stationary, and the original eight receiver roles fixed. Test two preselected receiver geometries: the lexicographically first 14-edge receiver and the lexicographically last 18-edge receiver. Initially each receiver vertex has one cross link to a source vertex and the interface is one of the eight diagonal-Q8-equivariant rank-four matchings. Allow the cross links to adapt using only ordinary balanced connected-support edits. Each receiver vertex always has exactly one cross link; every source step is unchanged; interface-only edits interleave with them. Both patches preserve their selected group and J under the shared centre at every graph state, and the full host remains Hamiltonian. This is a precisely restricted protocol, not all possible interaction dynamics.

For each source checkpoint, a receiver opposite pair has ten possible attachment assignments: parallel or crossed attachment to any of the four source opposite pairs, or both receiver vertices attach to either of the two exterior source vertices. Thus the 10^4 ordered configurations per checkpoint exhaust the **unit cross-degree, shared-centre** family. The one-cross-link-per-receiver constraint is a chosen restriction; it preserves receiver full degrees uniformly. Interface edits of at most two replacements can reassign one receiver opposite pair (two links); no single-side edit can maintain the shared centre at the same source checkpoint, and changing two pairs exceeds the edit budget.

Source group selection can be computed exactly from the cross-degree contributions and candidate centre permutation on the source endpoints. The receiver group survives because its internal graph is unchanged and every receiver vertex gains one degree; the shared centre guarantees its original selected turns are eligible without admitting extra ones. Hamiltonicity is checked by actual cycle-joining certificates where possible and complete Hamiltonian search on all remaining cases. Independent direct full-permutation tests of 200 accepted and 200 rejected masks per receiver agree, as do 78,952 and 80,168 sampled interface arcs respectively; every enumerated arc was checked through the same legal connected-support criterion. All displayed trajectory states are directly reverified.

| Quantity | 14-edge receiver | 18-edge receiver |
|---|---:|---:|
| Candidate occurrences checked across all 20 checkpoints | 200,000 | 200,000 |
| Q8/J-compatible Hamiltonian interface-stage occurrences | 80,440 | 80,440 |
| Directed legal interface-only arcs | 904,976 | 973,296 |
| Initial admissible interface configurations | 4,542 | 4,542 |
| Initial rank-four matchings | 384 | 384 |
| Initially diagonal-Q8-equivariant unit-degree matchings | 8 | 8 |
| Static interface surviving entire path | 0 | 0 |

Other rank-four matchings need not commute with diagonal Q8; they still meet the shared-centre condition. This is not a claim that full diagonal equivariance holds at intermediate steps.

## 3. Rank-one bottleneck: exact reachability

The signed interface matrix maps four source pair-differences into four receiver pair-differences. In this family each row has either one signed entry (+1 or -1) or zero if the receiver pair attaches to an exterior source vertex. Its rank equals the number of distinct source pairs with signed attachments.

During an ordinary source handoff the original two-edge source move consumes its entire edit budget, so no cross links can change at that instant. The departing and arriving vertices are each exterior on one side of the handoff and hence must have centre-invariant incidences to receiver pairs. The moved source pair has zero signed coupling at that handoff. In fact all nonempty fixed diagonal-Q8 interfaces fail a handoff: they have nonzero uniform patch cross-degree but no spare attachments, and the new patch member cannot share the same adjacency with its opposite partner. Thus rank four cannot persist across a source handoff in this prescribed-source protocol.

Compute exact components of all permitted interface-only moves at each checkpoint, under minimum-rank condition k. Propagate the entire reachable set before each source step; allow arbitrarily many interface-only edits. This is a necessary and sufficient reachability test within the stated finite family, not a sampled search.

For both receiver geometries and all eight diagonal-equivariant starting matchings:
- k=0 and k=1: all eight starts complete F, FF and FR. They can reach a final full-rank interface; both the original and the frame-carried matching are reachable.
- k=2,3,4: zero complete F, FF or FR. In fact the first handoff is the obstruction.

For each of the first six handoffs, 120 valid common interface states exist, of which 64 have rank two and 56 rank one, but the rank-two handoff states cannot be reached from the starting matching along the required source evolution while retaining rank two throughout. From the identity matching, the reachable rank-at-least-two state counts at source stages 0 through 5 are 1, 4,064, 2,528, 3,680, 1,632, 0. Both receiver geometries give this same obstruction. The eight surviving rank-at-least-one configurations at the first handoff each connect one receiver opposite pair to source pair (6,7) and all other receiver opposite pairs to fixed exterior vertex 9. All eight are rank one. This is a structural bottleneck for this path and interface family, not a theorem for arbitrary dense interfaces or all source paths.

### Explicit constructive route

The 14-edge receiver admits the verified 30-edit route saved in dynamic-0.json: 19 original source edits, 11 legal interface-only edits. This route is a minimum-interface-edit solution for the specified start, target and rank-at-least-one constraint. It restores rank four after temporarily reaching rank one. Source and receiver internal graphs are exactly unchanged at the endpoint.

The initial interface attaches receiver slot j to physical source vertex j. At the endpoint it attaches receiver slot j to physical source vertex f(j), where the carried frame map f=(0 2)(1 3)(4 5) is exactly the BRIDGE-02 return. Six cross edges have changed; the receiver's role ordering remains fixed. In this sparse witness the initial and final full graphs are not isomorphic under isomorphisms respecting source patch, spare vertices and receiver patch as subsystems. A label-free receiver-local multiset of (receiver degree, attached source neighbour degree, incident triangle count) changes:
- two degree-five receiver vertices attached to degree-seven source vertices go from two to three incident triangles;
- two degree-five receiver vertices attached to degree-eight source vertices go from three to two.
All other entries match. This is directly observed in the graph, not an externally supplied tracker. The 18-edge receiver control also admits an exact 30-edit full-rank-return route with the same endpoint matching but its full graph is isomorphic and the same local multiset does not change. The local geometry of the receiver matters.

## 4. Does the interface read odd/even source orientation?

Let F be one source period, FF two forward periods, FR forward then exact reverse. FF and FR both carry identity and use 38 source edits. For each of the eight starting diagonal matchings and both receiver shapes, exact reachable interface state sets after F and FF are identical. From the identity matching the set contains 1,056 possible final assignments, including all 384 full-rank matchings. Both the original and f-carried matching are possible for F and FF. FR permits a larger set. Therefore the selected witness is **not** an unambiguous detector: no static readout function of these final host states can always distinguish odd and even loops within the tested protocol.

A stochastic, label-equivariant receiver-only clock chooses uniformly among currently legal interface-only edits plus waiting, before each prescribed source step, with no lookahead. Failed source steps terminate the run. The readout is the receiver-local multiset above together with signed interface rank, without vertex labels. Conditioning on completion is explicitly accounted for.

For the 14-edge receiver and identity initial matching, one attempt per source tick yields completion probabilities F, FF, FR of respectively 1.3413400e-9, 4.1956982e-17 and 8.9336175e-17. Exact rational propagation confirms receiver-local total variation F-vs-FF 0.1735873, FF-vs-FR 0.7813216, while rank-distribution F-vs-FF TV is exactly zero. With two and four attempts per tick the local F-vs-FF TV falls to 0.114774 and 0.022819. The tiny unconditional probabilities and the confounding variation with the receiver clock mean these are not reliable physical event rates or a robust parity discriminator.

### Matched duration control

F alone is shorter than FF. To separate clock duration from history, add an exact stationary 19-edit padding route to F. The padding uses a legal three-edit stationary triangle at the source root (one extra source shape) plus eight stationary two-edit out-and-back routes. The extra source shape has the same labelled patch Q8/J, and its 3,502 valid interface states and 32,384 arcs are enumerated separately. The padded odd source route FP, even FF and even FR all use exactly 38 source edits, ending with the same source graph. At the one-attempt clock from the identity matching:

- FP and FF local TV = 0.890067.
- FF and FR local TV = 0.781322 (same **identity** frame).
- FP and FR local TV = 0.643386.
- Conditional receiver completion probabilities for FP, FF, FR are only 1.85844e-10, 4.19570e-17, 8.93362e-17.

The matched-duration result confirms that route history (not merely duration) changes the receiver statistics. But equally strong differences can occur between two identity-frame routes, so it does not isolate parity of the carried frame. The three paths differ in actual graph edits. Two/four clock attempts change those conditional differences; no general parity claim is justified. We need independent families of source trajectories with matched nuisance properties, not hand-selected successful routes.

## 5. Meaning and next test

Two real quaternion-compatible patches can be coupled by ordinary graph edges, survive the same controlled graph trajectory and regain all four signed interface channels. Their coupling must become narrow, rather like a relay handing off one surviving relation and rebuilding the rest. This is an interaction construction in a discrete model, **not** evidence for elementary particles, physical spin, field dynamics or quantum measurement.

The next discriminating question is whether the rank-one bottleneck is an artifact of our very sparse unit-cross-degree interface or a more general restriction. Test denser, independently selected full-rank interface starts and alternative legal source trajectories, allowing nontrivial interface relaxation but preserving both local Q8/J groups and Hamiltonicity. If all such paths must lose several signed directions, that becomes a meaningful constraint; if not, we can see what connectivity preserves them. Do not automatically enlarge the edit budget, introduce a target-seeking transition rule or call the recovered interface a measured frame.

## Reproduction

Run bash run.sh in the extracted directory (Python 3 standard library). The script enumerates all labelled receiver graphs, 30,720 static combinations, two unit-cross-degree interface networks, exact rank-threshold reachability, witness paths, stochastic controls and matched-duration control, and the independent direct sample/exact-clock audit. Local pickle caches are optional, generated only by these scripts to reuse already-enumerated networks; they are not included in this archive. The compressed package contains the input atlas and original certified source witness plus machine-readable summaries and both complete interaction trajectories. This is a private research checkpoint, not an assertion of publication to GitHub.
