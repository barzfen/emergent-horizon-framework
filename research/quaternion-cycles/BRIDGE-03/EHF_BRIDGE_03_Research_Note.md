# EHF BRIDGE-03 — Can the graph read its own return frame?

**26 December 2026.** Finite graph probe. No quantum hardware, no particle or spin interpretation asserted.

## Main result

A minimal graph-native reference can store a record of the **route** taken by the source, but it does not reliably read the BRIDGE-02 carried orientation. The strongest positive witness is a receiver vertex with an ordinary edge that can switch when an exterior chord opens and is then locked when that chord closes. The source returns to precisely its original graph and patch, but the receiver can remain changed; its degree is unchanged while the number of triangles incident on it changes from 22 to 20. This readout uses adjacency only, not vertex identities.

A second, connected two-vertex receiver was screened. It avoids exact one-versus-two distribution collapse for some starts under a particular stochastic clock, but the bias is weak, highly conditioned on completion, and diminishes when the clock or relaxation changes. **No deterministic odd/even orientation readout was found.** The single and double receiver both have exact identical reachable receiver attachment sets after one or two forward loops, not merely overlapping distributions.

## Source and controls

Use the complete 19-edit certified BRIDGE-02 trajectory in the accompanying JSON. Each source edit removes two and adds two edges and preserves the tracked Q8 and commuting J inverse pair. It has nine membership handoffs, and its final carried map is f=(0 2)(1 3)(4 5).

Three prescribed source routes:
- F: one forward traversal, 19 source edits, carried map f.
- FF: the exact forward traversal twice, 38 source edits, map identity.
- FR: forward then the exact physical reverse, 38 source edits, map identity.

The final ten-vertex source has identical labelled edges and the same patch in all three cases. Unique membership replacements verify actual carried maps independently of the readout. FF and FR are equal-duration, same-orientation controls, so a receiver difference between them is **history memory, not evidence of orientation measurement**.

## Reference preparation and admissible moves

Add one exterior receiver vertex r (11-node host) or two connected receiver vertices r,s (12-node host, receiver-receiver edge fixed). Arbitrarily designate the reference vertex/pair for preparation and reading, just as a subsystem is designated. It is not selected by an autonomous native observer. Consider every possible adjacency mask to the original ten source vertices. The receiver(s) are fixed by the centre Z, as were all exterior vertices in BRIDGE-02. No internal patch links are added. Require the full host to remain Hamiltonian and the original carried Q8 and J pair to remain exactly valid. Every receiver-only edit preserves each receiver's individual degree, changes at most two edges in and two edges out, and has connected touched support (at most six vertices) before and after. Original source edits are unchanged. This is a controlled, restricted experiment; it does not claim free evolution under all possible host edits.

At a checkpoint the graph can take a receiver-only edit before the prescribed next source edit, which must also remain legal. One edit may be a no-op (the receiver simply waits). Source edits and receiver edits are separately verified; no compound change is smuggled into an already full two-edge edit budget. A legal state is checked using all patch Hamiltonian tours, full host degrees, the centre automorphism test and exact group selection. The single-reference configurations were all cross-checked with direct Q8/J enumeration. The paired reference was cross-checked with 500 accepted and 500 rejected direct all-tour cases (seed fixed), all 107,226 directed receiver arcs, and exact full Q8/J checks on the selected statistical witness.

The **existential envelope** allows arbitrarily many receiver-only moves before each source edit; traverse stationary receiver components exactly, then intersect with states compatible with the next source stage. This enumerates possibilities, not typical trajectories. Separately, a fixed stochastic clock chooses uniformly from all currently legal receiver-only moves plus waiting before each source step, with no lookahead. Failure to accommodate the next source step terminates the run; it is not resampled. The choice among moves is label-equivariant, but the source schedule, reference-only edit restriction and compatibility gate are imposed. The readout has no access to labels: for the single receiver it is degree, sorted neighbour degrees and triangle count through the receiver; for the pair it is the unordered sorted pair of the same local summaries. No tracking labels or frame are fed to it.

## Single reference: exact results

| Quantity | Result |
|---|---:|
| Compatible masks at initial source graph | 36 |
| Compatible mask-stage occurrences across full path | 692 |
| Directed receiver-only arcs across phases | 1,238 |
| Static masks compatible at every source stage | 2 |
| Starts allowing all three completed paths (arbitrary receiver edits) | 17 |
| Starts succeeding under one-attempt clock | 17 |
| Distinct complete one-vs-two reachable attachment sets | 0 |
| Exact conditional probability differences, F vs FF | 0 of 17 |

The two static masks connect r to all of vertices 0–8 or all 0–9; neither produces a static return-frame signal. At initial graph, 36 masks reduce to 32 exact receiver-rooted isomorphism classes, matched by 32 local signature classes. The same confirmed conditional distributions follow one or two forward loops for every viable start, not just the same local readout: exact labelled receiver masks also have identical distributions (rational calculation). For each receiver degree with successful histories, the substochastic one-loop transfer matrix has rank one, so conditional on completion the output is independent of initial receiver wiring within that degree. The four conditional distributions are:

- Degree 5 (eight starts): masks 271,316 with weight 4/9 each; 527,572 with weight 1/18 each.
- Degree 6 (six starts): masks 783,828 with weight 1/2 each.
- Degree 9 (two starts): mask 511 with certainty.
- Degree 10 (one start): mask 1023 with certainty.

The mask numbers are internal reproduction data, not observer inputs. The collapse is early: by source edit 5 all successful starts of each degree 5,6,9 have converged to one normalised distribution supported on one receiver mask. In the 0,1,2,4 attempts per source edit controls, the F-versus-FF total variation (TV) is exactly zero for every successful start. Two repetitions cannot reveal a sign change to this receiver.

### Positive memory witness: a temporarily opened local switch

Start with degree-nine receiver connected to vertices 0–8, not vertex 9 (mask 511). In the root graph, edge 8–9 is missing, so exchanging receiver edge r–8 for r–9 is not a legal connected-support edit. During the source path at stage 3, 8–9 is present. The receiver switch becomes a legal **one-edge replacement**. During FR, the reverse passage brings that gate back; the receiver can switch and keep the changed edge when the source returns and the gate closes. The direct witness uses 38 prescribed source edits plus one receiver edit at reverse source stage 3, and preserves exact Q8/J and Hamiltonicity throughout. The final source and frame are unchanged.

| Route | Completion probability | Receiver output given completed route |
|---|---:|---|
| F | 1/4 | Original attachment (22 triangles): 100% |
| FF | 1/16 | Original attachment (22 triangles): 100% |
| FR | 1/8 | Original (22 triangles): 50%; changed (20 triangles): 50% |

Here the one-attempt receiver clock is used. The receiver degree stays nine; sorted neighbour-degree multisets differ as well. The terminal changed graph is nonisomorphic as a receiver-rooted graph (already separated by the local triangle count). Equal prior completed FF and FR runs have 75% optimal classification accuracy from the local readout (TV 1/2). All completion probabilities are under the prescribed source schedule, not free EHF event probabilities. No legal receiver-only moves exist from either final degree-nine receiver mask at the starting source graph. This makes the memory stable under the restricted receiver-only rule, not under arbitrary full-host dynamics. The recorded output reads some of the actual route history even though both FF and FR return the same carried identity.

## Linked two-vertex reference

With two receivers connected by a fixed edge and both fixed by Z, screen every nonempty pair-compatible attachment mask for each receiver. The screen yields 2,030 initial labelled reference configurations, 36,547 compatible mask-stage occurrences, 107,226 directed receiver-only arcs, and 16 static attachment combinations compatible throughout.

Exact reachability: 1,444 starts allow all three completed routes with arbitrary receiver edits. For **all 2,030 starts**, including the starts with no completion, F and FF have identical reachable final reference attachment sets; F's set is always a subset of FR's. No disjoint local output classes certify orientation. Under the one-attempt clock, 1,195 starts complete all three protocols with nonzero probability. Exact rational propagation verifies:
- 466 / 1,195 starts have a nonzero conditional local-readout F-vs-FF TV.
- Mean TV across successful starts: 0.0028190642; best TV 0.0780292982.
- 1,194 / 1,195 have nonzero FF-vs-FR TV; mean 0.6995078672. Both of these paths carry the identity, so the much stronger signal is ordinary path history.

The best odd/even conditional TV is an exploratory maximum, selected with all starts in view, not a holdout result. Even this corresponds to just 53.90% optimal equal-prior completed-run accuracy. Its completion probabilities for F, FF and FR are respectively 2.13019e-5, 1.76879e-9 and 4.10564e-9. The best receiver has attachment degrees 7 and 3 to the source (full receiver degrees 8 and 4). With 2 or 4 allowed receiver attempts per source step, its F-vs-FF TV falls to 0.00652274 and 0.0000390418; after 64 receiver-only relaxation attempts at the starting source, the one-attempt result falls to 0.00755793. Longer source durations can also change conditional distributions, so this weak F-vs-FF difference does not establish parity sensitivity or a robust readout. No matched independent families of odd and even carried maps have yet been tested.

## Structural obstruction and next probe

There is a simple exact reason to be cautious. Each exterior vertex is fixed by the centre Z, while Z exchanges the members of each opposite pair inside the patch. Full-host Z symmetry implies
A[r,u] = A[r,Z(u)]
for every exterior r. Thus for the pair-difference d=e_u-e_Z(u), direct adjacency to every exterior vertex gives zero. This holds for **every** compatible single- or double-reference configuration screened, not just for the witness. A direct linear exterior adjacency probe cannot see the signed-difference sector if the exterior itself lies entirely in the Z-even sector. More generally an equivariant linear map from Z-odd to Z-even vanishes. This does not forbid nonlinear even observables, pair exchange readouts, temporal memory, or a reference that shares the centre action.

A natural next discriminating experiment would allow two reference vertices to be exchanged by the same extended involution Z instead of each being fixed. Between two opposite pairs the adjacency block would have form [[a,b],[b,a]], so the signed-difference channel is a-b: parallel versus crossed incidences can transmit opposite signs. This is a proposed **change** to the current centre rule, not yet shown to retain Q8/J, Hamiltonicity or legal transport. Test the extension, then require a reference to carry a comparison and remain readable across fresh odd/even paths with matched durations and ordinary dynamics.

## Reproducibility

Run `bash run.sh` (Python 3, standard library only). It regenerates the exact single-reference search, rational transfer analysis, paired reference screen, exact selected-witness and all-start checks, and independent direct-tour audit. Machine-readable results include the degree-nine gate witness and data for animation or independent replication. This is a private research checkpoint; it is not asserted published to the repository.
