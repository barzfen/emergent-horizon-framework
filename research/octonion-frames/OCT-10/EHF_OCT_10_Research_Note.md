# OCT-10 — Keeping the comparison path open with a temporary edge loan

**28 December 2026 — Emergent Horizon Framework (EHF)**  
Barry Fensom / computational research collaboration

## Result

OCT-09 transferred an actual closed comparison record to a new source pair even when the source had no complete frame. However, moving just one incident matching at a time temporarily made one bit unreadable. OCT-10 asks whether the record can remain readable throughout sequential balanced edits.

**Yes, without increasing the whole-host edge count.** Borrow an unused source interior edge orbit (two actual edges), use it to temporarily make the new SR crossing while the old SR crossing remains, switch the ST crossing, and repay the original source orbit while removing the redundant old SR crossing. Three balanced orbit replacements rather than two. No new whole-host edges, no longer path length at the fixed reference, and an exact whole-host Hamiltonian cycle is preserved at each state.

For all 2,254 tested initial coupled configurations (1,518 at a source no-frame handoff and 736 at a direct handoff), the oriented fixed-reference readout remained unique, complete and correct at all four stages. Every one of 49 source paths has at least one donor orbit preserving both inherited raw-axis masks exactly, including each of the 33 no-frame paths. A reversed observer also has a uniquely determined return among complete paths, but has a dangling alternative branch during the two relay stages. We do not claim strict deterministic routing from both sides.

This is a conditional graph mechanism with an extra edit, temporary edge reallocation, and the prescribed chord receipt/orientation. It is not a native law or physical signal.

## 1. Exact local obstruction (crossing-only)

Consider the affected channel, with two opposite halves in each of old S, new S, receiver R and reference T. Retain invariant RT matching and all seven other channels. The permitted SR/ST orbit resources are old or new support, with either parallel or crossed assignment (eight candidate two-edge orbits). Require truthful readout by T→S→R→T; for strict readout, each half has exactly one such route and no dead-end branch. For a weaker two-direction readout, every reference half has at least one completed path and all completed paths agree; dead-end branches may be ignored.

At the initial minimum crossing budget there are exactly two SR/ST orbits in the affected channel (one per leg). Every valid state must have a common S endpoint for the two legs, so a move of just one orbit cannot switch support while retaining the path. Enumerate every subset with at least two and at most the specified orbit cap, and explore legal one-orbit additions, deletions or replacements between valid states. For fixed record 0:

| Maximum SR/ST orbits in affected channel | T-oriented strict safe states | Shortest truthful handoff | Both-direction strict | Both-direction no-conflicting-completion |
|---|---:|---:|---|---|
| 2 | 4 | Impossible | Impossible | Impossible |
| 3 | 12 | 3 operations, unique shortest route | Impossible | 3 operations, 4 shortest routes |
| 4 | 16 | 3 operations, unique shortest route | Impossible | 3 operations, 4 shortest routes |

For cap 2, only the starting safe state is reachable under the serial rules. The one extra orbit case gives a unique shortest deterministic T-start path: add new SR, replace old ST by new ST, remove old SR. Both-direction strict uniqueness cannot be maintained in this restricted crossing-only family even with cap 4: once a reference reaches two alternative source neighbours, an extra branch exists. The weaker readout can still return an unambiguous bit even when one branch is dead.

This excludes a same-two-orbit serial crossing-only route within the stated matching architecture; it does not rule out arbitrary graph rewiring, alternative comparison definitions, or an atomic combined update. The positive construction adds one transient crossing orbit, then compensates using an equal-size temporary source-interior loan so the *whole-host* edge budget stays fixed.

## 2. Three balanced replacements

Use the OCT-09 50-vertex graph: source 0–17, receiver 18–33, reference 34–49, fixed centre Z(v)=v XOR 1. Receiver and reference interiors never change. At the designated source handoff state, the local removed/added chords of that source transition identify which departing half maps to which arriving half. Each crossing follows the actual edit receipt, not the old loop value.

Let X be old SR matching, Y old ST, A the new SR via the receipt, B new ST via the receipt, Z the stationary RT crossing. X and A share 14 edges (untouched pairs); the old and new two-edge moving orbits differ. Define X∪A as the temporary redundant interface with 18 edges.

Let E be current source interior edges and D a donor orbit **outside the stored whole-source Hamiltonian cycle**, so E−D retains that cycle. This is a conservative donor candidate set, not an exhaustive search over every removable interior orbit.

| State | Source interior | SR | ST | Physical effect |
|---|---|---|---|---|
| 0 | E | X | Y | Old path |
| 1 | E−D | X∪A | Y | Make new SR; old path still closes |
| 2 | E−D | X∪A | B | ST switches; new path closes |
| 3 | E | A | B | Return donor; new path remains |

Each adjacent whole-host graph differs by exactly two deleted and two added edges, balanced and centre-symmetric. The RT links stay unchanged. The angular or Euclidean environment is absent; donor selection and crossing architecture are given. The no-frame source stays no-frame throughout the loan: deleting edges cannot create a new Hamiltonian-supported raw sector, hence cannot produce a previously absent full clique. Restoring D returns the same source interior.

The extra-edge positive control does the same three crossing operations without donor deletion/repayment; total whole-host edges rise by two at the middle stages. The budget-preserving control likewise uses one extra *crossing* orbit but borrows its two edges from the source. It saves peak whole-host edge budget, **not** edit count: two replacements in OCT-09 versus three here. Without the edge loan, a proposal allowing add/remove alone would not satisfy the original balanced edge-count rule.

## 3. Exact six-axis witness: an edge loan in an actual no-frame source

Use OCT-09 case 385, route 0→1→3, source no-frame midpoint, departing (0,1), arriving (16,17). The whole-host has 204 edges. The first witness donor is ((0,16),(1,17)), outside the source Hamiltonian cycle. These edges connect the alternative pairs, so neither of the two induced 16-role supports contains them. Before and during this loan the same six inherited axes remain admissible on old and new supports (masks 63,63). Independent raw-tour scan confirms zero full frames across all nine fixed-centre supports during the loan.

Actual serial balanced replacements and physical reference loops (initial all-parallel crossing, record 0):

| State / edit | Remove | Add | Readout at fixed T role 34 |
|---|---|---|---|
| 0 | — | — | 34→0→18→34 |
| 1 | (0,16),(1,17) | (16,18),(17,19) | 34→0→18→34 |
| 2 | (0,34),(1,35) | (16,34),(17,35) | 34→16→18→34 |
| 3 | (0,18),(1,19) | (0,16),(1,17) | 34→16→18→34 |

Source edge counts 60→58→58→60; SR crossing edge counts 16→18→18→16; ST and RT counts 16 throughout. Stationary interiors occupy 48+48 edges. Whole-host count remains 204 at all stages, every state is Hamiltonian. Exactly one complete T-oriented path for each half at each state; the moving pair's record is no longer temporarily unreadable.

An additional nontrivial donor, (2,12),(3,13), lies within **both** induced supports; it also preserves both six-axis masks and admits the same relay. Other preserving donors are (2,16)/(3,17), (2,17)/(3,16), and (6,9)/(7,8). Thus this example is not solely explained by omitting the connecting edge between old and new pairs: a donor physically visible inside both supports can leave the six inherited turns supported. All five donors have their actual whole-host Hamiltonian certificates checked across all 46 starting matched configurations.

From the other direction at R role 18, state 1 has two alternatives: 18→0→34→18 and dangling 18→16; state 2 has dangling 18→0 and 18→16→34→18. All complete paths return to 18, but not all attempts are complete. The fixed T-origin path has no such branch. This distinguishes continuous *readability* from bidirectional deterministic propagation.

## 4. Matched cohort and donor census

Reuse all 49 actual OCT-09 routes, including all direct/unpacked orders of the ten matched genuine endpoint corridors, explicit six-axis witness, direct control and fixed outcome/stratified samples. Each route has 46 distinct initial physical matching configurations (16 stabilizer values placed on three interfaces, deduplicated zero). Source handoff is at the same designated state; stationary receiver/reference graphs and prior source cycle are unchanged.

Enumerate every occupied source-centre orbit outside the supplied source half-turn Hamiltonian cycle. Compute both inherited raw-axis masks with and without the loan. Rank donors by exact preservation of both masks, then number of shared axes, then total inherited axes. If several donors share the maximum, record all; choose a lexicographic representative only to produce a reproducible constructive path. That is not claimed to be an autonomous donor choice. The record and destination frame outcome are not part of donor ranking.

| Quantity | 33 no-frame routes | 16 direct routes |
|---|---:|---:|
| Tested donor choices (route-counted) | 652 | 326 |
| Exact preservation of both inherited masks | 130 | 37 |
| Such donors visible inside at least one induced support | 127 | 34 |
| Routes with at least one preserving donor | **33/33** | **16/16** |
| Routes with visible preserving donor | 33/33 | 16/16 |
| Routes with multiple best donor options | 32 | 13 |
| Starting physical matching configurations | 1,518 | 736 |
| Fixed T record continually readable and correct | **1,518** | **736** |
| Reverse observer has agreeing completed paths | 1,518 | 736 |
| Reverse observer strictly deterministic at every state | 0 | 0 |

For all 49 constructive paths the selected loan also preserves both inherited axis masks; not even a partial inherited axis was lost by that temporary reallocation. This is a property of the tested candidate set, not a universal theorem that such donors always exist in larger or less redundant graphs.

Each of the 2,254 configurations has four certified balanced graphs (9,016 certificate observations). Two extra-edge control intermediates per configuration yield 4,508 checks. All 44,988 donor×initial-configuration combinations have both borrowed intermediate whole-host Hamiltonian certificate checks (89,976 borrowed graph observations). Donor options and graphs may repeat across matched paths; counts are observations, not independent trials.

## 5. Coherence control: an unbroken path may still carry false history

Invert the new SR backup assignment while leaving the old SR assignment and ST handoff correct. At state 1 the old path still closes; the extra new SR path is not yet active. Upon switching ST, the new path is complete, but the moving bit flips: all eight bits are readable, one is now false. This occurs in all 2,254 matched configurations under this deliberately inverted control. The correct source receipt and absence of a gap are logically separate requirements.

Thus the relay protects access; coherence of the actual orientation protects truth. A structurally unbroken loop is not sufficient by itself. This is the OCT-06/07 distinction revisited in a support-moving setting.

## 6. Exact verification

- Enumerate small crossing graph orbit states and shortest routes using actual reference path traversal (boundary10.py).
- All 978 permitted loan choices independently recompute inherited raw masks via Python raw Hamiltonian-tour scan; 1,327 distinct induced graph/frame scans cached in verification.
- Independently reconstruct all 9,016 selected whole graphs, all 89,976 borrowed donor certificate observations and 4,508 extra-edge controls. Every checked cycle uses actual edges and visits all 50 vertices; centre symmetry retained.
- Independently check the record at each state by enumerating all length-three patch walks, not reading matching masks or relying on expected parity. Confirm actual forward or reverse branch behaviour. Independently certify and check 4,508 inverted-backup control graphs, including the false bit after support switch.
- For the strongest witness independently rescan all nine source supports during the loan, verifying no full frame appears. R/T interiors remain complete as before.
- Archive includes exact boundary enumeration, donor options, cycles, actual witness with all crossing edges and reference paths, coupled OCT-09 input archive and complete verification.

## 7. Interpretation and next direction

The temporary edge loan provides an exact graph-side mechanism for **continuous readable history through a no-complete-frame intermediate without extra total edges**. It is an engineered relay around a constraint, not proof that unconstrained graph dynamics discover it. The resource cost is one extra crossing orbit, funded by borrowing one interior orbit, plus an extra serial edit. A local reference direction matters for deterministic path choice. If the loan's orientation is wrong, the loop never goes dark but still reports false history. This architecture is reproducible and makes concrete which assumptions remain.

Barz and Fluffy proposed revisiting Q8 with these newer instruments. A targeted comparison is a sensible next step: first audit BRIDGE-12/13 failed and partial-carrier states, then test an equivalent edge-loan/receipt mechanism under the quaternion comparison rules, followed by matched lifetime-versus-defect controls. Do not infer a quantum virtual-particle lifetime from graph persistence or train on successful trajectories alone.

## Reproduce

Python 3 standard library:
```sh
python boundary10.py
python relay10.py
python verify10.py
```
The exact OCT-08/09 source and coupled archives required by the scripts, atlas construction, helper modules and outputs are packaged. No physical particle, virtual-particle, force, quantum measurement or lifetime law is claimed.

### Animation
The silent 64-second animation, **EHF - The temporary edge loan.mp4**, replays the archived six-axis witness using the actual crossing edges and decoded reference walks. It distinguishes the original serial gap, the three balanced loan edits, reverse-direction branch, and the inverted-backup false-record control. The displayed crossing view isolates the affected pair; the edge budget counts the entire host. Reproduce with `python animate_oct10.py` (Pillow, FFmpeg and DejaVu Sans fonts required); `--preview` produces key-frame PNGs.
