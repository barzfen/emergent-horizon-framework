# BRIDGE-38 — Redundant references improve identity tracking, but closed agreement can still be false

28 December 2026 | Blind reference placement, neutral-at-start control, and two changing references

## Question

An internal observer is part of the graph it observes. BRIDGE-37 showed a graph-native reference can make a calibrated historical carrier readable, and found 136 unique incorrect identities under a profile-only minimum-cost matcher when that reference changes. Can a second independently changing reference, linked to the first by an actual closed comparison, protect historical identity? We also check the two critical review questions: blind placement and neutral reference construction before adding the second receiver.

This is a finite prepared-host experiment, not a claim about physical measurement. The four starting contexts descend from the same root and have repeated source and reference patterns. Reference/source patches and initial calibration are supplied; no hidden vertex labels are used by the matching score.

## 1. Blind reference placement and disturbance

Revisit every one of the 214 BRIDGE-37 legal one-orbit reference edits. Choose solely by maximizing the number of distinct exterior crossing-neighbour profiles (an incidence-based objective, with receiver known as a set; no target turn, hidden-pair designation or outcome used). Every one of the four contexts has maximum diversity ten.

Exactly 88 preparations attain this maximum: all 88 of the previously identified clean references, and none of the eight with a newly created ambiguity or the 118 non-hidden-pair controls. The observed one-to-one pointwise exterior assignment and two setwise assignments (related by shared centre) give the same calibrated inverse pair. This is a blind structural preference over the enumerated legal candidate edits, not an autonomous local dynamical rule or a passive observer that can already see all hidden vertices.

Among the 88 maximum-diversity references:

| Selected source order at preparation | Rank 3 | Rank 4 |
|---|---:|---:|
| 1 (unchanged identity-only group) | 8 | 24 |
| 8 | 4 | 24 |
| 16 | 4 | 24 |

Thus **eight** references preserve the original identity-only selected group and rank 3 at preparation while making the target unambiguous. A neutral-at-start reference exists in this restricted sense. But none of the 96 new hidden-pair references leaves all four matched BRIDGE-37 source groups identity-only, so neutral preparation does not mean undisturbed dynamics. The eight neutral-at-start cases have order 1→16 on both genuine endpoint branches and order 1 at the relabelled-loss branch. Source edges and raw availability are preserved by placement; interface wiring changes by definition.

## 2. Two physical graph references and an actual comparison link

Construct an explicit 26-vertex host from the archived 18-vertex source/reference model: source/exterior X=0..9, first receiver R=10..17, second receiver T=18..25. The source interior is fixed; each receiver has the same 14-edge internal graph and 24 actual source crossing edges. T is a separate copy of the receiver graph, but is prepared with a different maximum-diversity interface. For each of the 88 first-reference preparations, choose a second maximum-diversity reference whose newly added edges meet a different receiver opposite pair and whose crossing-edge symmetric difference from R is maximal; choose uniformly among tied candidates with seed 38001. This is a topology-only choice from a supplied shared source arrangement, not selected by the historical carrier.

Add eight actual R–T perfect-matching edges (u,u+8) between the copies, preserving the common half-turn. The resulting graph has 26 vertices and 116 edges and admits a certified Hamiltonian cycle. All 88 starting hosts and every subsequently visited intermediate/final state retain the original exact selected receiver turns on each receiver. Each receiver's degree increases by one relative to the isolated-reference preparation; its original degree contrasts and shared centre persist. The source selected order at two-reference preparation is identity in 23, order 8 in 5, order 16 in 34 and order 32 in 26. We do not require the source selection to be neutral. The source interior and its raw carrier remain unchanged.

For each of the 4,796 archived legal second edits of R:

* Frozen control: T does not change.
* Independent-moving control: choose one ordinary legal second edit of T uniformly with the same seeded generator, independently of R edit/outcome. Execute R edit, then T edit. The two edits are separate legal graph moves, not a simultaneous four-edge replacement.
* Same-edit control: if the precise source/receiver-coordinate edit is legal for both different interfaces, apply it to each (3,452 pairs). This is a restricted matched-edit cohort, not an independently sampled population.

Hamiltonian certificates are obtained by splicing a T Hamiltonian path through an actual R–T matching edge pair and a receiver edge of the 18-vertex Hamiltonian cycle. Receiver interiors and R–T links are kept fixed: the references' source-crossing relationships change; their interior structure and the direct comparison are not allowed to drift in this experiment.

## 3. Three different inference rules

Each receiver has four automorphisms of its internal graph. Its own individual matcher minimizes crossing-incidence symmetric difference over all receiver automorphisms and all bijections of ten exterior vertices, as in BRIDGE-37. Each minimum gives a candidate historical inverse pair, not necessarily truthful.

1. Independent agreement: intersect the two sets of possible target actions. Empty intersection means conflict, not a detection; one action is a definite answer.
2. Open joint comparison (ignore R–T edges): use a single common source correspondence but allow R and T automorphisms independently. Minimize the sum of the two crossing-incidence mismatch costs, retain all tied correspondences.
3. Closed joint comparison: additionally require the two receiver automorphisms to preserve the actual R–T matching edges, i.e. the same indexed automorphism on both. All candidate source actions are extracted from the same optimized joint correspondence. No source chords or original-labelled carrier criterion enter the matching score.

Compare to the true tracked carrier only after matching. For every case the real correspondence has cost 4 if one reference changes, or 8 if both do. Wrong/ambiguous results are not filtered.

## 4. Results

| Regime / matcher | Correct | Ambiguous | Unique wrong | Conflict |
|---|---:|---:|---:|---:|
| Frozen T, R alone | 3,076 | 1,584 | 136 | 0 |
| Frozen T, T alone | 4,796 | 0 | 0 | 0 |
| Frozen T, independent agreement | 4,556 | 0 | 0 | 240 |
| Frozen T, open or closed joint | 4,613 | 183 | 0 | 0 |
| Both independent, R alone | 3,076 | 1,584 | 136 | 0 |
| Both independent, T alone | 3,088 | 1,574 | 134 | 0 |
| Both independent, independent agreement | 4,084 | 276 | 51 | 385 |
| Both independent, open or closed joint | **4,279** | **492** | **25** | 0 |
| Same edit, R alone | 2,490 | 928 | 34 | 0 |
| Same edit, T alone | 2,491 | 926 | 35 | 0 |
| Same edit, independent agreement | 2,976 | 407 | 9 | 60 |
| Same edit, open or closed joint | **3,032** | **420** | **0** | 0 |

Redundancy helps considerably in the independent regime: 25 unique wrong joint answers instead of 136 from R alone and 134 from T alone. But these are exact finite-cohort counts with one seeded independent T draw per R edit, not universal error probabilities. Independent-set intersection alone can produce confidently wrong agreement. The same-edit control eliminates unique wrong joint outcomes in the sampled legal overlap, but leaves ambiguity and is not evidence that arbitrary coordinated changes must work.

**The direct closed comparison adds no improvement over the open joint comparison in this cohort.** The minimum costs and complete sets of inferred inverse pairs coincide for all 13,044 comparisons, independently verified. The link is real, but it constrains relative receiver orientation, not the shared source reassignment that both references can absorb. Adding a loop is not sufficient for trustworthy memory.

## 5. Exact common-mode failure even with identity-only source throughout

Configuration 19 (travel33 index 1). First reference preparation removes (9,14),(9,15), adds (7,15),(8,14). The separate T reference preparation, in its copy-local receiver coordinates, removes (0,10),(1,11), adds (7,10),(8,11). In actual T IDs this adds (7,18),(8,19). The two references mark different receiver opposite pairs. R–T matching carries eight fixed crosslinks.

Perform two ordinary legal moves, sequentially:

* R: remove (7,15),(8,14); add (7,14),(8,15).
* T: remove (7,18),(8,19); add (7,19),(8,18).

All three graphs are 26-vertex, 116-edge Hamiltonian hosts, exact cycles provided. The source interior and original raw signed inverse pair p=(4,5,7,6,1,0,2,3) on source roles [0,1,2,3,4,5,8,7] remain unchanged; the source selected group is identity-only at all three states. Its actual tour remains:

    0 → 2 → 4 → 7 → 1 → 3 → 5 → 8 → 0.

After the first move, R confidently infers the wrong pair and T the correct pair; independent agreement conflicts and joint comparison admits two actions (minimum cost 4). After the second move both references agree perfectly on the same wrong pair. Joint open and closed comparison both have cost zero and give one unique wrong action. The two optimal closed alignments differ only by global centre; one fixes every receiver vertex and exchanges physical source vertices 7 and 8. The inferred turn's physical action differs from the historical carrier and neither inferred orientation is available on the unchanged source support. The matcher would falsely declare disappearance if it asked for that inferred turn's raw availability.

There is an exact obstruction for the restricted comparison graph: remove source-interior edges from each host, retaining all actual source-R, source-T, R-T and receiver-interior edges. Exchanging source vertices 7 and 8 maps this entire initial comparison graph precisely to its final comparison graph, fixing **every** R and T vertex. It does not map the entire host, because the source interior is not invariant under this swap. The 20 actual cross-patch triangles (one vertex in each patch) remain individually unchanged throughout. A five-edge comparison loop through the affected hidden pair,

    7 → 15 → 23 → 21 → 18 → 7,

is carried by the comparison isomorphism to

    8 → 15 → 23 → 21 → 18 → 8.

Both are actual graph cycles. Closing the reference comparison therefore does not break the simultaneous hidden-pair reassignment. Any static invariant of this restricted comparison graph (even with receiver vertices identified) is blind to the relabelling. This is not an impossibility theorem for observers that also compare source-interior information or keep track of edit receipts. It is an exact common-mode counterexample within the comparison architecture.

Across all 25 wrong joint independent cases: 16 are R ambiguous/T wrong; 8 R wrong/T ambiguous; one both uniquely wrong at zero cost, as above. In 24 cases every compatible inferred action is absent or availability is ambiguous; one has a wrong but actually available inferred action. Redundancy is not sufficient to establish historical truth.

## 6. Next test

An internal observer may have access to its own edit footprint and a record of an earlier disagreement; a graph change that looks like relabelling at the endpoints need not look like a continuous truthful comparison. Test whether a persisted local edit receipt or overlapping source-interior reference, rather than simply adding another receiver, distinguishes the common-mode witness and eliminates the 25 false joint identities. Include both a full-source oracle control and strictly bounded local information, and do not choose correspondences by checking whether the target turn survives. Further test multiple moving comparison links and fresh roots. Since the user's analogy audit is deferred, no physics analogy is scored here.

## Verification and reproduction

Independent verification uses subset dynamic programming and exact tied-match recovery, rather than the primary bounded backtracking solver. It recomputes all 13,044 joint and individual cases, confirms the exact equality of the open and closed inferred inverse-pair sets, validates all 88 constructed host certificates, recomputes availability by direct interleavings of the signed-turn orbits and verifies the exact common-mode witness. The primary census certifies Hamiltonian splices, legal sequential replacements and receiver selection on all constructed states. The common-mode certificate includes actual three graph states, cycles, both optimal alignments, missed turn, surviving carrier tour, graph bijection and loop witnesses. Source selection is checked from actual full-host degrees and common-centre symmetry.

Extract the archive and use Python 3 standard library:

    python probe38.py
    python verify38.py
    python witness38.py
    python source38.py

The BRIDGE-37 source inputs and outputs are included. No claim of autonomous dynamics, a quantum measurement result, or a physical identity law is made.

### Animation

**EHF - When two references agree wrongly.mp4** illustrates the exact configuration-19 common-mode witness on its 26 actual vertices and 116 edges. Gold follows the surviving raw tour; cyan highlights the actual five-edge closed path (initially through 7, finally through 8); red dashed and green show the respective removed and added crossing edges. The two reference-status panels display the calibrated start, conflict/ambiguous joint match after the first move, then unique wrong agreement at zero cost after the second. The profile comparison shows the verified hidden-pair exchange; source-only panels contrast the real tour with one mapped candidate with missing chords (both orientations are independently checked absent). The final census uses all 4,796 independent-reference pairs. Markers illustrate tour certificates and the profile lines illustrate a comparison, not physical signals. Render with `python animate_bridge38.py` (Pillow, FFmpeg, DejaVu Sans); `--preview` renders eight key frames.
