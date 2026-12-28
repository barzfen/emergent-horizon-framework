# OCT-07 — Can the graph choose the same repair independently?

**28 December 2026 — Emergent Horizon Framework (EHF)**  
Barry Fensom / computational research collaboration

## Question and finding

OCT-06 showed that two independent nearest matching repairs can both restore signed-frame agreement while fabricating a closed-loop record. A common relative correction prevents this, but we had explicitly paired the two choices. OCT-07 removes that pairing instruction and tests structural scoring at each incident interface separately.

**Result:** On 1,908 accepted graph transitions (180 exhaustive eligible root transitions, 576 archived repeated steps and 1,152 fresh repeated steps), a score prioritizing the actual edit footprint and then the changing patch's present local vertex signatures gave a unique, identical relative correction at both incident interfaces in all 127 ambiguous events. It preserved the loop record in every tested transition, including all 144 repeated 12-step runs. Neither interface takes the other interface's answer or the old loop record as input. A strictly present-state neighborhood score tied once in the archive; degree or triangle counts alone tied more often. Giving equal structural consideration to both patches of each interface instead produced **62 uniquely conflicting repairs** among the 127 ambiguous events. More context did not necessarily help.

These are exact finite tests of specified selection rules, not a spontaneous update law. Patch partition, the changing side, sign-pair structure, compatible-frame comparator, matching architecture and score preferences are supplied. The edit-footprint policy requires access to the previous local interior or equivalent edit receipt. It is local to the changing patch and incident interface (not a single-edge physical law).

## Model and policy

Retain OCT-06's three patches S,R,T, each sixteen roles arranged into eight antipodal pairs and 48 edges, joined by matchings SR, ST, RT of sixteen edges each. Each patch has a unique selected seven-axis frame under the supplied centre-conditioned comparison. source S stays stationary. An eligible interior event replaces a symmetric edge orbit by another, changes R or T, and must leave one selected frame with the original projected quotient. Other proposals are not accepted. No history residue is consulted during proposal eligibility.

Each of the two incident interfaces independently computes every closest compatible crossing matching given its current matching and the two current selected frames. If `m` is the old mask and `m'` is a candidate matching mask, the relative correction is `delta = m XOR m'`. Candidate supports used for scoring are the actual endpoints of changed crossing edges on that interface. They are computed separately on each interface. The two resulting option sets are compared only as a diagnostic. A same-family frame change produces four distinct weight-two relative deltas whose supports partition the eight opposite pairs.

Let `L=m_SR XOR m_ST XOR m_RT`. After replies on the two legs incident to the changed patch, `L'=L XOR delta_1 XOR delta_2`. Hence `L'=L` precisely when the replies choose the same relative delta. The equality is exact, independent of the initial record. We do not use L or L' to rank any candidate.

For each vertex v in the present interior define d(v) = degree, t(v) = number of incident triangles, and h(v) = (d(v),t(v), sorted multiset of (d(w),t(w)) over neighbours w). Define c(v) by degree-initialized canonical colour refinement to a stable partition (not a bounded-radius comparator), and e(v) as the number of changed interior edges incident on v, calculated from the symmetric difference of the previous and present interiors.

Predeclared scores maximize the following over the changed endpoints U on the changed patch (lexicographic comparisons where needed):

| Policy | Score |
|---|---|
| Degree | sum d(v) over U |
| Triangles | sum t(v) over U |
| Degree, triangles | (sum d(v), sum t(v)) |
| Present neighborhood | sorted descending multiset of h(v) |
| Refinement | sorted descending multiset of c(v) |
| Edit footprint + neighborhood | (sum e(v), sorted descending multiset of h(v)) |
| Both-side neighborhood (control) | sorted descending multiset of h(v) at changed endpoints on both patches of the individual interface |

All selection inputs are actual graph statistics or actual matching differences, not arbitrary role IDs. Identical opposite halves have equal signatures, so independent coordinate sign conventions cannot break ties. Candidate IDs are for audit only. The maximal set is reported, without selecting arbitrary lowest IDs. For trajectory controls with ties, separate reproducible random draws are used on the legs; these draws are not presented as a deterministic graph rule. A safe alternative is to abstain when the maximal set is not a singleton, but this can stall the route.

## Cohorts

1. All 180 eligible one-edit endpoints from the 1,536 initial OCT-06 interior proposals, starting with all matchings parallel. 11 are ambiguous.
2. All 48 × 12 archived OCT-06 trajectories (576 steps, 44 ambiguous). No trajectory selected based on the new rule.
3. Fresh C++ blind proposal screen: 96 × 12 runs from the stationary original source and two archive hosts selected by distinct degree histograms among 25 frame-214 roots. The roots are fixed before scoring. Both changing patches follow the same set of independently proposed, accepted transitions across policies. Each step picks R or T, samples uniform edge-orbit replacements up to 128 proposals with replacement, and rejects if not unique and same quotient. 13,419 proposals; 13,039 distinct masks looked up; 1,152 accepted steps, 72 ambiguous, all 96 horizons completed. This is a fresh conditional trajectory cohort, not independent newly grown sources or an unconditional probability estimate.

## Results

For ambiguous events, count a unique match only when each incident interface has exactly one maximizing option and their options agree. A unique conflict is two singleton but different maxima.

| Score | Root unique agreement / 11 | Archive / 44 | Fresh / 72 | Total / 127 | Unique conflicts |
|---|---:|---:|---:|---:|---:|
| Degree | 10 | 29 | 47 | 86 | 0 |
| Triangles | 8 | 31 | 57 | 96 | 0 |
| Degree, triangles | 11 | 40 | 65 | 116 | 0 |
| Present neighborhood | 11 | 43 | 72 | 126 | 0 |
| Refinement | 11 | 43 | 72 | 126 | 0 |
| Edit footprint + neighborhood | 11 | 44 | 72 | **127** | 0 |
| Both-side neighborhood | 3 | 19 | 43 | 65 | **62** |

For the one-sided rules, all remaining events have equal maximal sets with unresolved ties, not conflicts. For the both-side control, all events have unique choices but the chosen corrections differ in 8 root, 25 archive and 29 fresh cases. The different outside geometries are enough to drive the same changing patch toward inconsistent repairs.

| Score | Archive false final / 48 | Fresh false final / 96 | Total false final / 144 |
|---|---:|---:|---:|
| Degree | 10 | 14 | 24 |
| Triangles | 5 | 10 | 15 |
| Degree, triangles | 2 | 3 | 5 |
| Present neighborhood | 1 | 0 | 1 |
| Refinement | 1 | 0 | 1 |
| Edit footprint + neighborhood | **0** | **0** | **0** |
| Both-side neighborhood | 17 | 18 | 35 |

These repeated outcomes use fixed separately seeded draws among unresolved candidates. The zero-error edit-footprint policy had no ties and no random tie-break was needed; it also had zero record-changing steps among all 1,908 accepted transitions. Neither absence of error in a finite cohort nor graph-derived scoring shows that the graph itself implements the score or knows which patch changed.

Further diagnostic, evaluated after the primary test: actual edit footprint alone uniquely ranks 72/127 ambiguous events (6 root, 29 archive, 37 fresh). It ties in 55. Present-state neighborhood followed by stable refinement as a tie-break uniquely ranks 127/127; this combination was inspected after primary results and is an exploratory current-only alternative, not an independently preregistered validation. The archive's one neighborhood tie (run 47, step index 8) has only identity and central half-turn as automorphisms; the tie reflects limited structural information rather than exact pair interchangeability. The distinct archive colour-refinement tie (run 25, step 4) is resolved by neighborhood signatures; both present-state refinements fail to distinguish some structurally inequivalent supports.

## Concrete witness: revisit OCT-06's false record

Same source and reference interiors as OCT-06. Receiver mask 1598916548391435 → 1598916548387371; selected frame 214 → 218. Remove edges (0,14),(1,15), add (0,7),(1,6). Relative candidate masks 5, 34, 80, 136 correspond to pair supports {0,2}, {1,5}, {4,6}, {3,7}. Starting matchings all zero.

Both the edit-footprint + neighborhood rule and present-only neighborhood rule uniquely pick 136 on each incident leg. Final masks (136,0,136), all frame comparisons aligned, loop residue 0. The edit footprint alone ties 5 and 136: both touch four changed-edge endpoints counted with incidence multiplicity. The current neighborhood resolves it without role labels. The bilateral control instead picks 34 on SR and 80 on RT, giving (34,0,80), with all three comparisons aligned but residue 114 (34 XOR 80). This is a new false record caused by different structural comparison inputs, not arbitrary randomness.

## Why it works, and what remains

The two incident interfaces see the same set of relative supports because matching-state changes are conjugating sign-pair maps. On the changing patch both see the same physical endpoint sets when they evaluate the same support. If each applies the same structural rank function to those endpoint sets, it gives the same ranking independently, and a unique maximal support forces consistent repair. This is a sufficient condition, not a new claim that the comparator naturally runs in a graph.

The score first privileges the actual graph edit, and then the local layout of the affected graph. The fresh cohort retains the edit-aware policy's tie-free result. The bilateral control disproves the idea that arbitrary independent structural tie-breaking is sufficient. The main unresolved assumptions are a shared changing-patch reference, knowledge of the preceding interior edit, frame-compatible candidate generation, and the prescribed ranking. Current-only selection with a deeper structural signature may remove the previous-interior requirement, but needs new validation; exact unresolved symmetries still may preclude a unique rule in other hosts.

Next: use the now-tested receiver protection to return to the particle question. Ask whether a uniquely selected sixteen-role frame can change its actual support by exchanging roles with exterior vertices, not merely rewire on the same vertices. First test uncoupled support changes (separate relabellings from genuine changes), then test whether the closure record survives the same move. A constructed relocation is only an existence witness; autonomous travel and a physical particle identification would remain separate.

## Verification and reproduction

Independent code rederives the nearest matching candidates directly by permutation conjugation, recomputes each score from antipodal pair representatives rather than crossing endpoint sets, replays all seven arms using the specified seeds and checks all reported counts and matched ambiguous choices. Python raw Hamiltonian scans verify all 1,682 distinct interior masks, including each accepted fresh C++ raw count and selected frame. All 3,647 unique recorded whole-host certificate states (pre-edit, pre-repair and post-repair) possess explicit verified 48-vertex Hamiltonian cycles and 192 edges with common half-turn symmetry. All 5,334 independent relabelling comparisons (127 ambiguous events × 7 policies × 2 legs × 3 permutations) preserve the entire maximizing candidate set. For the 11 ambiguous root events, 16 possible initial records × 7 policies = 1,232 further checks establish score independence of the initial record. These tests do not identify an unconstrained graph's patch partition or centre.

Python 3 standard library and C++17, from extracted archive:
```sh
g++ -O3 -std=c++17 fresh07.cpp -o fresh07
./fresh07
python probe07.py
python verify07.py
```
Inputs and exact outputs (fresh TSV, event-level results and certificates, verification JSON) are included. `fresh_input07.txt` fixes the roots and allowed same-quotient frame IDs before scoring.

**Claim boundary:** conditioned finite graph result only. No physical charge, spin, particle, gauge field, force or quantum measurement is inferred.

## Animation replay

`EHF - When local geometry chooses the repair.mp4` (64 s, silent) shows the exact receiver edit, the four minimum matching repair supports, actual footprint scores (5→4, 34→0, 80→0, 136→4) and the two independently computed rankings. For changed-side edit-aware scoring, both ranks are 136, 5, 34, 80 (highest first); the present-neighborhood-only variant also chooses 136 on both legs. For bilateral neighborhood scoring, the SR ranking is 34, 80, 136, 5 and the RT ranking is 80, 34, 136, 5. Both completed replies match all three frames. The actual pair-1 crossing components form two triangles for (136,0,136) and a six-cycle for (34,0,80), corresponding to loop masks 0 and 114. The renderer checks the actual graph edges, all four whole-host Hamiltonian certificates, matching compatibility and exact loop residues before rendering; the line drawings of patches are schematic for their crossing matchings; pair numerals are recording coordinates, not scoring inputs. The final count panel uses all three cohorts, not only this selected witness. Reproduce with `python animate_oct07.py` (requires Pillow and FFmpeg; `--preview` gives key frames).

## Transport follow-up question

Barz raised the distinction between transient structure and failed structure. A later mobility probe should preserve and classify intermediate lower-algebra and non-frame states instead of rejecting them as automatically irrelevant; compare routes with and without each transient class under identical allowances. BRIDGE-13 already demonstrated an exact constructed quaternion-to-C4-to-quaternion relocation. Test full fixed-centre frame transport first, then allow temporary unpacking as a separately labelled arm. This is an analogy to intermediate contributions in quantum field calculations, not an identification with physical virtual particles.
