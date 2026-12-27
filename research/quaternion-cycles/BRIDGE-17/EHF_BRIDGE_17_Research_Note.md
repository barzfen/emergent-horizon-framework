# EHF BRIDGE-17 — When the three-edge loop closes

**Date:** 2026-12-27 (Australia/Brisbane). **Predecessor:** BRIDGE-16.

Barz noticed that three keeps appearing. The stronger BRIDGE-16 reconstruction uses one balanced three-edge interface replacement. Its six changed edges trace a cycle through three source and three receiver vertices. Is this just an incidental drawing, or an exact structural restriction?

**Answer:** Under the current model, the six-edge changed-edge cycle is necessary for the full-Q8-compatible genuine three-replacement handoff in a six-vertex touched region. It is not sufficient. In fact, all 35,328 proper partial replacements of the normalized full-rank six-cycle templates fail a stronger interface-only signature consistency condition, ruling out any source permutation extension of the receiver half-turn. Thus the three replacements cooperate, even when all partial graphs remain Hamiltonian.

## 1. Scope and definitions

Fix a 10-vertex source, 8-vertex receiver, exactly 3 source neighbours per receiver vertex, unique tracked shared centre and exact fixed cyclic source/receiver turns p,r squaring to Z. The source graph stays fixed during this single interface-only role substitution, from old roles (0,1,2,3,4,5,6,7) to normalized new roles (8,1,2,3,4,5,6,7). A,R denote signed turn matrices; use T for the signed link matrix. Full-rank exact cyclic comparison requires TA=RT on both sides; full quaternion-compatible readout additionally requires TᵀT=cI for c>0, as proved in BRIDGE-16. The scalar Gram condition is necessary, not by itself sufficient for graph-selected full Q8 correspondence.

The **changed-edge graph** is the symmetric difference of the old and new edge sets. Edges in this graph may be disappearing (red) or appearing (green), not simultaneous edges of either instantaneous host. A six-edge cycle here is not a claim about a Hamiltonian cycle of the whole host or a physical trajectory.

## 2. Exact normalized motif census

Re-run the exhaustive masked-row construction from BRIDGE-15 and 16 with replacement budgets 1, 2 and 3. Do not filter scalar Gram until after determining all full-rank exact cyclic-comparison candidates and classifying the changed-edge graph. Normalize source and receiver signed turns as in BRIDGE-15. Enumerate all 120² old/new representative three-neighbour masks; pair mates under their respective centres. Match full row-pair constraints for exact TA=RT, including both sides of the substitution. Combine both receiver orbits under total replacement budget, retain nonzero determinants on both sides. The counts below are exact normalized ordered templates, not independent graph objects or probabilities.

| Replacements | Changed-edge motif | Touched vertices | Pure relabel? | Exact rank-4 cyclic | Scalar Gram both sides |
|---:|---|---:|---|---:|---:|
| 1 | path of length 2 | 3 | yes | 3,200 | 1,024 |
| 2 | 4-cycle | 4 | yes | 6,336 | 384 |
| 2 | path of length 4 | 5 | no | 1,280 | 0 |
| 3 | branched 5-vertex graph | 5 | yes | 13,056 | 3,200 |
| 3 | branched 6-vertex graph | 6 | no | 5,120 | 0 |
| 3 | 4-cycle plus separate 2-edge path | 7 | no | 6,400 | 3,072 |
| 3 | **6-cycle** | **6** | **no** | **5,888** | **768** |
| 3 | separate 2-edge and 4-edge paths | 8 | no | 5,120 | 0 |

All but the last class retain exactly the same T across the substitution. Every one of the 5,120 templates in the last class changes T, but they exceed the six-vertex touched-region limit. The two-replacement non-relabel set exactly reproduces BRIDGE-15's 1,280 templates. The three-replacement scalar non-relabel set exactly reproduces BRIDGE-16's 3,840 (768+3,072) templates.

Therefore, with the six-vertex bound and no pure relabel, the only scalar-Gram change motif is a simple closed cycle of six changed edges. A loop is necessary **within these assumptions**. Only 768/5,888 of the full-rank exact cyclic six-cycle templates have scalar Gram, so closing a loop does not automatically give full quaternion-compatible readout.

## 3. The same loop can give different results

Fix the actual source internal graph, source/receiver role frames, exact native p and r, and six changed edges of the strong BRIDGE-16 route (state 3→4). Remove (1,17),(9,12),(9,16); add (1,12),(8,16),(8,17). The symmetric difference is the cycle

1–17–8–16–9–12–1.

The departing source role is vertex 1, entering is 9. The changed cycle includes vertex 8, which is outside the eight-vertex carried roles before and after. The three removed and three added edges are not strictly alternating at every source vertex. The receiver vertices each have one removed and one added edge.

Map all 3-replacement non-relabel templates to this exact source/receiver frame; require the same exact removed and added edges. There are **20** distinct interface contexts. All twenty pass full graph legality, unique carried frames both directions, same exact selected two-orbit C4×C2 source sector, original receiver Q8, nonisomorphic handoff and Hamiltonian certification. All retain rank four and the same exact cyclic comparison within each two-state route. Only four have scalar Gram and match the full prospective Q8 group under the fixed receiver. The other 16 do not.

Closest failing matched control differs in eight edge incidences (four balanced cross-link replacements), outside the six changed handoff edges. Starting from the successful interface, remove (8,10),(8,11),(8,14),(8,15) and add (2,10),(3,11),(4,14),(5,15). These four replacements define a separate matched starting context, not an asserted ordinary move under the existing two-edge limit. Source graph, receiver graph, centre frames, p,r and handoff motif stay the same. Both control endpoint graphs are independently verified.

Successful unchanged matrix:
```
T = [[0,-1,-1, 0],
     [1, 0, 0, 1],
     [0, 1,-1, 0],
     [1, 0, 0,-1]]
TᵀT = diag(2,2,2,2)
```

Failing unchanged matrix:
```
T = [[0, 0,-1, 0],
     [1, 0, 0, 1],
     [0, 1, 0, 0],
     [1, 0, 0,-1]]
TᵀT = diag(2,1,1,2)
```
The second is invertible and faithfully carries p/r on all four signed coordinates, but its anisotropic Gram matrix cannot faithfully intertwine all of Q8. Thus the wider wiring determines whether the same local loop preserves the full prospective quaternion comparison.

## 4. Why the loop must close before the centre returns

A three-edge six-cycle consists of three row substitutions (one for each changed receiver vertex); it has six nonempty proper subsets. Take each subset as a partial replacement, preserving each receiver's degree. For each normalized full-rank exact cyclic six-cycle template, compute the multiset of the ten source vertices' receiver-neighbour signatures (8-bit masks). A source permutation extending the receiver half-turn can exist only if this multiset is invariant under swapping the four receiver opposite pairs: every signature must have its mirrored partner with identical multiplicity.

The endpoint multisets satisfy this condition by construction. But **every single one** of the partial replacements fails it:
- 768 scalar-Gram loops × 6 subsets = 4,608 failures.
- 5,120 other exact cyclic loops × 6 subsets = 30,720 failures.
- Total 35,328 partial interfaces; zero with mirrored signature multiset equality.

This is stronger than testing a remembered centre: no permutation whatsoever of the ten source vertices can extend the fixed receiver Z in these partial interfaces, regardless of the source internal graph. It also covers all six possible orders in which the three row substitutions could be performed, and both 1+2 and 2+1 direct decompositions. It is an exact finite normalized template census, not a proof about arbitrary degrees or larger motifs.

### Actual graph check

For 13 distinct stored graph handoffs (12 independently recorded BRIDGE-16 witnesses, both reconstruction handoffs deduplicated against those, and the closest same-loop control), check all six proper partial subsets. Every one of 78 partial graphs has a Hamiltonian cycle. 52 also allow a legal two-step decomposition into one and two replacements, in either order, satisfying the ordinary connected touched-region condition. But none has a shared centre: independently exhaust all 4,725 involutions on 10 source vertices consisting of four swaps and two fixed vertices, testing source adjacency and cross signatures. Zero alternate centres, including ones unrelated to the old or new role frame. The 78 orders consisting entirely of three separate single replacements fail ordinary touched-region connectivity somewhere. Even a partial graph with full signed rank in the old/new coordinates is not a graph-selected quaternion/cyclic carrier if its shared centre is absent.

This does not exclude more elaborate detours using other edges, temporary changes in receiver reference or other move families. It demonstrates that this six-edge change is a cooperative operation when the exact shared-centre comparison is maintained: breaking the loop into its constituent row edits loses the condition until the entire change is completed.

## 5. Interpretation and next step

The important clue is not the number three in isolation. It is the combination of loop closure, shared reference-frame consistency, and the wider interface. Six changed edges give exactly enough room for a genuine full-Q8-compatible role substitution under the current constraints. The identical loop in a different context can retain only cyclic compatibility. We still have only guided graph constructions; no claim of real particles, physical signals, universal loop necessity, or spontaneously chosen dynamics.

Next ask whether graph-native local rules can identify a promising closed exchange *before* inspecting the global algebra, and whether its selection and subsequent ordinary moves generate repeated genuine handoffs without an oracle. The signature criterion offers a structural filter that does not require computing the quaternion group, but scalar Gram and group selection remain separate tests.

## Reproduction
Run `bash run.sh` (standard Python 3). motif17.py exhausts normalized exact cyclic templates through cost three and classifies changed-edge motifs, context17.py maps the entire non-relabel cost-three template set into the actual BRIDGE-16 witness with fixed loop, signature17.py exhaustively tests all partial replacement masks for all 5,888 exact cyclic six-cycles, and partial17.py verifies the actual partial graph Hamiltonicity, legality and complete centre search. Included prior inputs are the BRIDGE-15/16 exact data. The four JSON outputs preserve counts and explicit witnesses.
