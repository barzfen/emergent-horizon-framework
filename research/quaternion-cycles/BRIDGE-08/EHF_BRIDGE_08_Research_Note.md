# EHF BRIDGE-08 — Genuine mobility, and a full-graph parity counterexample

**27 December 2026 (Queensland).** Exact finite graph experiment. No quantum hardware, no claim of real particles or physical spin.

## Main results

1. The 24-link rank-three transport witness from BRIDGE-06 already used the original genuinely shape-changing BRIDGE-02 source path. An independent all-state audit now confirms that **six of its nine source membership handoffs are nonisomorphic even as unmarked full 18-vertex graphs**, and six are nonisomorphic as unmarked source graphs. The other three are isomorphic. Both patches retain their selected Q8/J groups, and rank stays at least three. This establishes genuine shape-changing handoff reachability, rather than simply finding abstract compatible boundaries.
2. Eight further legal receiver-interface edits after the source return can restore the **entire exact labelled 18-vertex graph**, not merely the source. The source's carried frame remains the nonidentity order-two map f. Repeating the same physical graph sequence twice gives identity carried frame and again exactly the same whole graph. The receiver's vertex set, internal graph and carried role ordering stay fixed throughout. Thus a deterministic observer of the final adjacency alone cannot distinguish these permitted one- and two-cycle histories.
3. This indistinguishability also holds for **two explicitly matched 132-edit histories**, each with 38 source edits and 94 interface edits, identical initial and final labelled graphs, but different carried frames. Their source handoff counts differ. Matching total duration and edit-type counts therefore does not resolve the static-observer ambiguity.

These are constructive results, not estimates of spontaneous trajectories. The first is a useful clarification of existing BRIDGE-06 evidence, not an invented new mobility path. The second and third are new controlled counterexamples to guaranteed endpoint-only orientation readout.

## Context and model

Source: ten vertices, eight carried patch roles and spare vertices 8 and 9. Receiver: fixed eight-role intrinsic quaternion-compatible patch on vertices 10--17, the minimum-edge 14-edge receiver of BRIDGE-05/06. Every receiver vertex has exactly three cross neighbours, yielding 24 cross edges. The source and receiver each retain the original exact Q8 selected turn group and available commuting J inverse pair. The shared-centre extension applies the respective opposite-pair involutions to both patches; exterior source vertices are fixed. Full hosts must be Hamiltonian.

The original 19-step BRIDGE-02 source sequence contains nine one-member handoffs and ten ordinary stationary edits. The carried map at the end is f=(0 2)(1 3)(4 5), represented as [2,3,0,1,5,4,6,7]. It normalizes both the original Q8 and J pair. The BRIDGE-06 certified degree-three route interleaves 39 interface-only edits and retains signed-interface rank at least three. It changes receiver interface edges in the course of source transport. All edits obey the original balanced one-/two-edge replacement rule, with connected touched support of at most six vertices, before and after. The receiver's own internal edge set, membership and role assignment remain fixed; only its incidence links to the source adapt.

We do not claim that the full source and receiver cross relation must commute with diagonal Q8 at every step; the shared-centre and both local group selection tests are explicitly maintained. Receiver-interface edits preserve each receiver vertex's constant cross-degree. The signed cross matrix in the carried source frame is computed directly from its binary cross-link adjacency (difference of the two opposite source incidences), not inserted amplitudes.

## 1. Independent mobility audit of BRIDGE-06 witness

The 58-edit certified 24-link route is included in this bundle. Recompute each state's full permutation turn selection and J availability, signed-interface rank by exact rational matrix elimination, and the stored full-host Hamiltonian cycle; verify the changed edge sets and connected touched support on each consecutive pair. At every membership handoff the cross-edge set is physically unchanged, exactly as required by the original source edit budget. Compare the graphs with **unmarked** isomorphism tests: no privileged source-role identities, receiver labels, source/receiver partition labels or marked vertices enter these tests. Use degree-neighbour signature refinement and exact adjacency-preserving backtracking.

| Handoff source stage | Source graph structurally changes | Full 18-vertex host structurally changes |
|---|---|---|
| 5 | yes | yes |
| 6 | yes | yes |
| 7 | yes | yes |
| 8 | yes | yes |
| 9 | yes | yes |
| 10 | yes | yes |
| 16 | no | no |
| 17 | no | no |
| 18 | no | no |

All nine have signed-interface rank three, and the original diagonal interface started at rank four. Thus the earlier unresolved accessibility question for the 24-link family has a concrete positive answer: a legitimate full-rank diagonal initial interface can reach six actual shape-changing handoffs while retaining rank three and both patch algebras. It is not necessary to search every abstract boundary to establish existence. Whether the behavior repeats under ordinary unforced dynamics remains open.

## 2. Reset of the entire graph without undoing the source frame

The 58-edit route returns the exact labelled ten-vertex source and the original receiver internal graph, but the cross interface differs from its initial state. Its final source orientation is f.

At this final source graph, search for a stationary interface-only return from the actual final four labelled receiver masks to their original masks. Group/stationary connected-support candidates are the independently enumerated degree-three BRIDGE-06 rules at source stage zero (same physical source as stage 19). Receiver roles are not quotiented or permuted during this search. Use A* with the sum of the counts of unmatched neighbour incidences in the four receiver masks as the admissible heuristic (each interface orbit replacement moves at most one of those incidences in one receiver row). Preserve signed rank ≥3. Both actual group filters and Hamiltonicity are then checked on every reconstructed state.

The search found **eight** interface-only edits, the minimum for this specific endpoint-to-start mask transfer in the relaxed interface network (nine expanded nodes; 482 candidate group/rank checks), and the resulting path is directly certified Hamiltonian. Each edit is a legal two-edge paired replacement. Every one preserves both selected Q8/J structures, full host Hamiltonicity, and rank at least three. All physical graph edges now equal those at the original start, while the carried source frame remains f. Receiver roles and internal graph have remained fixed.

The combined exact route C consists of:
- 19 source edits, including nine membership handoffs (six genuinely nonisomorphic);
- 47 interface edits, including the eight reset edits;
- 66 total graph edits;
- minimum signed interface rank 3, initial and final rank 4.

This is an explicit closed graph/patch loop with a nonidentity carried orientation and genuine shape changes on the way. It is more stringent than closing only the internal source graph. Its complete machine-readable graph states and Hamiltonian certificates are in reset-result.json.

### One versus two traversals

Repeat the **identical physical labelled graph sequence** C from its endpoint. The next carried source frame is computed from actual membership changes, fixing all shared members and mapping the unique departing vertex to the unique incoming vertex at each handoff. No role labels are used to create membership replacements. Recompute both group/J selections and signed matrix rank in the newly carried frame at each step. The order-two source frame composes f with itself, giving identity. The whole graph again returns exactly to its starting labelled edge set.

| History | Exact labelled full graph at endpoint | Carried source frame | Receiver roles |
|---|---|---|---|
| C (once) | initial 18-vertex graph | f | fixed |
| CC (twice) | initial 18-vertex graph | identity | fixed |

The indistinguishability is not due to a receiver-role coordinate drift or a quotient imposing equality on distinct graph states. The full graph adjacency is literally identical. No static deterministic function of that graph, even if permitted to use vertex identities, can certify which of these two allowed histories occurred. A temporal observer retaining the path history, or a separately maintained memory outside the closed system, is not covered by this impossibility.

## 3. Match total duration and edit counts

Different path lengths could otherwise be used as a clock cue. Construct an odd-return history of the same length and edit-type count as the two-cycle even-return history. After C completes, append an explicitly legal padding sequence at the restored full graph, with no membership handoffs:

- 19 ordinary stationary source edits: a legal three-edit source triangle through the starting graph and two adjacent compatible source graphs, followed by eight two-edit out-and-back loops. The physical receiver interface is kept fixed.
- 47 interface-only edits: a legal triangle of interface states at the starting source graph, followed by 22 two-edit out-and-back loops. The physical source is kept fixed.

For every actual padding state, check both Q8/J groups, Hamiltonicity and rank ≥3. No edge-budget relaxation is required. This restores the original entire graph yet leaves the source frame f because no padding edit replaces a source patch member. The machine-readable padding is saved in matched-result.json.

| History | Total edits | Source edits | Interface edits | Source handoffs | Final carried frame |
|---|---:|---:|---:|---:|---|
| CC | 132 | 38 | 94 | 18 | identity |
| C + padding | 132 | 38 | 94 | 9 | f |

Their entire final labelled graph, source support, receiver support and receiver role assignment are identical. The matched control removes total edit count and coarse source/interface edit count cues. The histories are not identical time series: their handoff counts and detailed path information differ. Any observer given such history may distinguish them; the counterexample is specifically to deterministic **endpoint-only** detection.

## Interpretation and Google's prediction

The prediction was that even with three signed channels, a receiver would not deterministically distinguish one versus two traversals, because an unanchored reference frame might absorb the twist. BRIDGE-08 gives a controlled counterexample that supports the predicted endpoint indistinguishability in this expanded model, but **does not need receiver frame drift**. In this witness, the receiver's internal graph, vertex membership and role frame stay exactly fixed. Its adaptive interface legally resets, and the entire graph closes despite the nonidentity carried-source map. This is a more specific mechanism.

One should not identify graph frame transport with physical gauge theory, quantum phase, or spin. A path product or its conjugacy class can distinguish a transport history even when the static endpoint cannot. A graph-native protocol must retain an additional comparison record if it is to make that history observable. Our prior receiver memories show such records are possible for some histories, not that they robustly encode the carried frame. The positive genuine handoffs establish existence of shape-changing transport in our finite toy model, not dynamical particle identity, spontaneous stable propagation, or a quantum measurement procedure.

## Next question

Now that genuine shape-changing transport and a clean full-graph closure are established, the next informative split is between **path memory and a genuinely persistent excitation**. Can the graph-native local reference retain a comparison record across many independent shape-changing paths without an externally scheduled interface reset or postselection? Require a readout on actual graph structure, not a remembered path label; compare matched distinct histories and include histories with the same frame but different routes. Separately test whether our coupled source and receiver ever execute a legal nontrivial handoff spontaneously under a predeclared local move law. No claim of autonomous motion is justified by the existence witness.

## Reproduce

Run bash run.sh using Python 3 standard library. It independently verifies the existing 24-link graph path, its unmarked graph-isomorphism classifications, the optimal eight-edit interface reset for the given endpoints, repeated physical route legality with the carried frames, and the equal-length/edit-type matched histories. The input includes the certified BRIDGE-06 witness, the exact receiver-interface phase adjacency rules, and prior source witness. The JSON outputs contain every verified edge set, source/receiver role ordering, ranks, Hamiltonian-cycle certificates and comparison traces. This is a saved research checkpoint; not yet asserted published to GitHub.
