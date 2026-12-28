# BRIDGE-42 — The mirror twin: graph orientability and transport of the reference
28 December 2026, Australia/Brisbane. Barry Fensom / EHF research.

**Attribution:** ClaudeAI independently identified the mirror-twin classification in BRIDGE-37/38, proposed the Pfaffian interpretation and supplied `twin_check.py` and `Mirror_twin_argument.md`. Both supplied documents are included in this archive, credited to ClaudeAI. BRIDGE-42 reproduces Claude's census and extends it with a graph-derived orientation reader and a new fault census. This is a finite graph-model result, not a claim of physical chirality.

**Revision 1 — AI review, 28 December 2026.** ClaudeAI subsequently identified a crucial distinction: the existence of orientation is graph-invariant, but a fresh canonical ordering of a changed graph is an arbitrary ruler. The original counts remain valid as *standard-form reading changes*, not intrinsic handedness flips. We independently reproduced Claude’s follow-up and checked every proposed two-edit trajectory for ordinary legality and Hamiltonicity. Comparing actual successive graphs is substantially better, but missed intermediate states can still cause definite mirror errors. Read Section 6 for the corrected interpretation and new controls. The original note is archived verbatim as `BRIDGE_42_v0_original_note.md`; Claude’s follow-up is included verbatim with its script.

## 1. Reproduce the external check

Claude's independent subset-DP correspondence solver reproduced all original 13,044 verdicts. Its classification is conditional on the prepared graph cohorts and the original crossing matcher: 136/136 definite errors in BRIDGE-37 and 25/25 in BRIDGE-38 independent-receiver edits report the opposite Q8 family. Same-edit controls had no definite errors. These are repeated observations from one archived root family, NOT 161 independent confirmations.

| Archived cohort | Observations | Correct | Ambiguous | Wrong | Wrong mirror twin |
|---|---:|---:|---:|---:|---:|
| BRIDGE-37 | 4,796 | 3,076 | 1,584 | 136 | 136 |
| BRIDGE-38 independent | 4,796 | 4,279 | 492 | 25 | 25 |
| BRIDGE-38 same edit | 3,452 | 3,032 | 420 | 0 | 0 |

Claude's mathematical explanation: if the eight roles form four antipodal pairs, restrict the quarter-turn to the signed-difference subspace. Its 4x4 signed-permutation matrix A has A²=-I and Aᵀ=-A. For an orthogonal signed pair permutation g, Pf(gAgᵀ)=det(g)Pf(A). The six inverse-turn pairs divide into two sets of three with opposite Pfaffian signs, the two commuting Q8 families. Exactly 192 of 384 pair-preserving role relabellings preserve family, exactly 192 interchange it. The algebra is standard; identifying this as the tracking-error mechanism is the specific contribution here. Independently enumerated the six sectors and checked all 384×6 conjugations, and the 840 sectors/480 seven-clique frames on eight opposite pairs: all frames have uniform sign, 240 per sign. The octonionic sign does not identify individual frames.

## 2. Can the graph itself choose handedness?

An orientation between paired roles is a *relative* bit. An arbitrary ordering of pairs and their two halves is only a coordinate chart. To obtain a chart-independent comparison, enumerate all 384 signed pair permutations and the two permutations of the remaining fixed points. Transform the 10-vertex induced source-neighbourhood edge mask under all 768 permutations; take the lexicographically canonical mask (implemented as an integer bitmask). Collect the determinants on the paired subspace of **all** minimizers. If both signs occur, orientation is ambiguous. If only one occurs, the determinant of the transformation into the canonical graph is readable from the graph. No source axis, history label or preferred vertex name is used to choose the canonical graph.

Exact criterion: a sign exists iff every graph automorphism preserving the supplied opposite-pair partition has positive signed determinant. Indeed the minimizers form a coset of the automorphism subgroup. If one is orientation reversing, there are minimizers of both signs. Otherwise all minimizers share their determinant. Under a change of chart by g, the output sign multiplies by det(g), so comparing two charts through this orientation is equivariant. The ordering convention itself has no physical meaning; the statement does NOT provide a canonical identification across nonisomorphic graphs.

**Important conditioning:** source neighbourhood, eight-vertex support and pairing are supplied from the prepared experiment; vertex identities and the target axis are not used to choose a correspondence. We do not claim the support or centre is automatically discovered, nor that a ten-vertex induced patch is always accessible to an embedded observer. This is a graph readout, not a passive no-access tracker.

The result surprised us: all 30 archived terminal source neighbourhoods are canonically orientable on ten vertices; only 10 of 30 are orientable using their eight carrier vertices alone. All four root states used in the BRIDGE-37/38 census have the same canonical ten-vertex graph and the same ambiguous eight-vertex core; they have one centre-fixed neighbour adjacent to all eight carrier vertices and the other adjacent to six (missing an entire opposite pair). Remove the universal neighbour and all four remain orientable; remove the six-neighbour instead and all four become ambiguous. Thus for this geometry **carrier plus one background vertex** makes an orientation readable, whereas the carrier alone does not. This does not define an absolute orientation sign across graph changes. On the whole 30-case archive, the analogous fixed-point ablation (sorted external vertex indices 8 and 9 in the archived charts) leaves 10 and 30 readable respectively; this is a conditioned census, not a general nine-vertex minimality theorem.

Independently verified determinant equivariance under 240 arbitrary centre-preserving chart changes across the 30 archived graphs. No orientation is inferred by vertex numbering.

## 3. Replay with the graph-derived comparison

Match all support/pairing-compatible candidate correspondences, allowing receiver automorphisms exactly as in the archived matcher. Rank by crossing-edge symmetric-difference cost (joint sum for two references). Compare each candidate determinant with the sign inferred separately from the two source-neighbourhood graphs. For each cohort first retain candidates only at the original unconstrained minimum, then as a separate control recompute the minimum among the compatible candidates. No true handedness oracle is supplied. In the crossing-only replay the source neighbourhood is stationary; the graph-derived sign is therefore stable in this particular cohort.

| Experiment | Correct | Ambiguous | Wrong | Alarm |
|---|---:|---:|---:|---:|
| 37, patch/pair only, reoptimize | 3,376 | 1,284 | 136 | 0 |
| 37, graph orientation, original minimum | 4,428 | 128 | 0 | 240 |
| 37, graph orientation, reoptimize | 4,588 | 208 | 0 | 0 |
| 38 independent, patch/pair only, reoptimize | 4,458 | 311 | 27 | 0 |
| 38 independent, graph orientation, original minimum | 4,746 | 4 | 0 | 46 |
| 38 independent, graph orientation, reoptimize | **4,792** | **4** | **0** | **0** |
| 38 same edit, graph orientation, reoptimize | **3,452** | **0** | **0** | **0** |

All 25 originally wrong independent two-reference cases recover the true turn after reoptimization; 56/136 originally wrong single-reference cases recover, 80 abstain as ambiguous. The min-only results match Claude's patch/pair + true-handedness oracle tables exactly. Our graph-based condition is equally effective on this cohort because the source chart is stationary. That is not a proof of invariance when it evolves. Reoptimization can be a stronger or more dangerous inference than abstention.

## 4. Try to break the graph's orientation

Enumerate balanced one- or two-edge replacements wholly within each of the 30 archived ten-vertex source neighbourhoods, invariant under the supplied centre. Require the ordinary BRIDGE local move predicate: same number of added and removed edges (1 or 2), at most six touched vertices, connected touched subgraph before and after; require a Hamiltonian 18-vertex host after the move. Crossings and receiver remain untouched. Compare the orientation relative to the fixed roles for evaluation only, separate from the graph-derived reader.

| Outcome | Count | Original raw turn survives |
|---|---:|---:|
| Same chart handedness | 800 | 600 |
| Orientation ambiguous | 800 | 500 |
| Opposite chart handedness | 740 | 590 |
| Total | 2,340 | 1,690 |

340 of the 740 sign changes are core-only moves; 400 involve background vertices. Therefore protecting the background vertex alone does not in general protect the canonical chart.

Next replay these source-only edits on the 88 clean single-reference preparations from BRIDGE-38 (one R reference per configuration). 6,776 legal prepared-host moves, of which 4,928 retain the original raw turn. For that raw-retaining subset:

| Graph orientation status | Count | Reoptimized readout |
|---|---:|---|
| Same sign | 1,672 | 1,672 correct |
| Unreadable sign | 1,584 | abstain, no orientation readout |
| Flipped sign | 1,672 | **912 unique wrong, 760 ambiguous** |

At the original crossing minimum (zero on clean stationary crossings), all 1,672 flipped signs raise an alarm rather than producing a false definite result. This is because the original clean crossing correspondence uniquely identified the calibrated turn at cost zero. It is not a universal alarm rule when crossings also change.

### Exact failure witness of the standard-form reader

BRIDGE-38 configuration 4, archived source row 1; support roles [0,1,2,3,4,5,8,7]. Just **one balanced edge replacement** removes (6,9) and adds (0,1), between the two formerly fixed/background vertices and an opposite pair respectively. The affected region is connected before and after; the full shared half-turn is preserved, the graph remains Hamiltonian, and the crossing graph plus exact receiver selected generators stay constant. The original source raw turn, [4,5,7,6,1,0,2,3] in role coordinates, remains available in both graphs. The source degree-selected generator set changes, so this is not a neutral intervention.

The chosen canonical orientation reading changes sign even though the original raw carrier did not disappear or switch. The tracker had a unique correct result at zero cost before the edit and, with the new imposed orientation, a unique opposite-family result at cost four. Actual inverse-pair action (one presentation): 0→4,1→5,2→7,3→8,4→1,5→0,7→3,8→2. Reported mirror: 0→4,1→5,2→8,3→7,4→1,5→0,7→2,8→3. The original-minimum policy raises an alarm instead. This is a graph-derived *reference-chart drift*, not a physical transformation of the carrier.

## 5. What this means

Claude's mirror-twin finding is explanatory: a specific orientation degree of freedom was missing in the earlier matcher. The surrounding graph CAN supply sufficient orientation at a particular snapshot, and on a stationary source it eliminates the entire set of definite mirror errors. But readability is not persistence. Ordinary changes can flip the canonical orientation without changing the historical raw carrier; a previously helpful readout can then create false confidence. This complements BRIDGE-37/38 reference drift, BRIDGE-39 graph receipts, and BRIDGE-41 freshness markers.

The graph-derived orientability theorem is exact within the supplied pairing group. General persistence, fresh independent roots, autonomous centre/support discovery, and a mechanism in which the bit changes only with actual carrier turnover remain open. The original suggested next probe was an independent orientation reference or graph-local receipt. After AI review, first test how many legal edits may be missed between observations before a relative comparison fails; then ask if an internal reference or receipt can protect this comparison. Separate a protection rule from a rule which merely discards uncomfortable transitions.

The reported counts come from one root family, two canonical terminal neighbourhood shapes, overlapping archived and prepared cohorts; do not report them as statistical independent samples. No physical particle, mass or chirality claim is made.

## 6. AI review: the ruler is not the thing being measured

**Credit ClaudeAI** for identifying the convention dependence, proposing the closest-match source-plus-crossing comparator, and supplying `BRIDGE_42_ruler_check.md` and `ruler_check.py`. We ran Claude's code unchanged and independently reproduced its results using exact transformed-edge symmetric differences and the previous integer crossing matcher. The issue is not that the original calculations were wrong; the interpretation of the standard-form sign changes must be narrower.

### 6.1 Ten coordinate conventions

For all 2,340 accepted source edits, change only the order of the 45 possible edges used to compare canonical forms, with the ten original fixed/random orders from Claude's seed-1 experiment. The graph, centre, readout axis and edits are the same.

| Quantity | Across 10 edge orders |
|---|---:|
| Same standard-form sign | 700–1,060 |
| Opposite standard-form sign | 480–840 |
| Unreadable | 800 in every order |
| Readable cases | 1,540 in every order |
| Sign comparison agrees across all ten | 160 |
| Of these, always opposite | 100 |

Of the 1,540 readable observations, 1,380 (89.6%) vary in sign-change verdict with the arbitrary edge order. This does not invalidate the exact orientability criterion: symmetry determines whether a sign can be read, independent of canonical ordering convention. It invalidates interpreting the 740 original standard-form flips as a convention-free dynamical observable.

### 6.2 Relative transport of the comparison

Instead of choosing a new canonical ruler after each edit, enumerate the same 768 permitted source correspondences and the same receiver automorphisms. For each correspondence minimize the *sum* of source-interior edge symmetric difference and crossing-edge symmetric difference. Retain all equal minima; report unique correct, unique wrong or ambiguous action as before. No historical vertex ID preference or true axis is used to rank candidates. The supplied support/pairing and access to previous source graph are important scaffolding. The chosen equal weighting is a tested comparison rule, not an EHF law.

| Cohort | Correct | Ambiguous / abstain | Wrong |
|---|---:|---:|---:|
| Source edits, original raw turn retained; canonical sign then reoptimize | 1,672 | 2,344 | 912 |
| Same 4,928 source edits; relative joint comparison | **4,928** | **0** | **0** |
| BRIDGE-37 crossing edits, stationary source; canonical sign then reoptimize | 4,588 | 208 | 0 |
| Same 4,796 crossing edits; relative joint comparison | **4,708** | **88** | **0** |

Source-interior-only closest correspondence (no receiver) over all 2,340 original moves yields 1,180 orientation-preserving, 1,020 ambiguous, 140 orientation-reversing best alignments. Thus nearest alignment alone is not a magic invariant. In the prepared retained-turn source cases, it is the *joint* source plus crossing information that succeeds.

### 6.3 Skipped observations: validate the combined trajectory

Claude randomly chose one source edit preserving the original raw turn for each of 4,796 crossing-edit observations (fixed RNG seed 7). Claude explicitly described this as a rough stress test because the combined states had not been checked for legal moves or Hamiltonicity. We reproduced his counts, then checked the actual initial, after-crossing, and after-source graphs. **Every one of the 4,796 combined sequences consists of two ordinary legal balanced local moves and has a Hamiltonian host at all three states, with the shared centre preserved.** The second edit involves only source vertices and its connected footprint remains valid. The raw source turn is retained by construction. This is still a selected archived root cohort, not a fresh independent root population.

Read only the initial and final graph using the same relative joint comparison: 4,586 correct, 187 ambiguous, 23 unique wrong. Read each step individually in the common calibrated action chart: both steps independently correct in 4,596 cases. Of the 23 final-to-initial wrong comparisons, **four have both consecutive comparisons individually unique and correct**; the other 19 first comparisons are ambiguous, then correct. That is an exact subdivision effect, not simply a failure of the original source sign reader. All 4,586 correct endpoint comparisons also had both individual comparisons correct, independently checked; skipping the middle never improved a definite correct identity in this cohort. The retrospective two-step checks use the known calibrated chart to evaluate correctness; they are not an autonomous stored-memory implementation.

**Witness, `bridge37/drift37.json` rows[1761] (zero-based), starting-graph index 2:** initial reference remove (2,17),(3,16), add (7,16),(8,17). First actual edit remove (4,13),(5,12), add (7,12),(8,13). Second actual source edit remove (4,9),(5,9), add (0,4),(1,5). Both consecutive joint matches return the original calibrated inverse-turn pair, but joint matching across the full interval uniquely reports the wrong one. The best true-action cost is 8, whereas the best mirror-action cost is 6 (margin −2). All three Hamiltonian cycles are saved in the new result file. The source degree-selected frame is not assumed invariant. This is a direct graph-history comparison, not a physical assertion.

### 6.4 Revised conclusion

Do not try to protect an absolute canonical sign: the sign's cross-graph convention dependence is the wrong target. Protect (or carry) the **relative comparison between observations**. A graph may make a hand readable without providing a unique history relating it to another graph. The strong result is that the eighth-role carrier's symmetry obstruction is resolved by one background vertex in this preparation, and the best joint relative comparison eliminates all 4,928 errors/ambiguities in the retained-turn single-source-edit cohort. The new validated two-edit false-match witness establishes the importance of intermediate information. Test a controlled observation-window sweep (one, two, three, four edits), recording the margin Δ = best mirror-family cost − best true-action cost (negative favours the mirror), and all other competing actions where relevant. Truth is used only after matching to score the margins, never to choose the correspondence. Use actual legal intermediate graphs, matched starts, and preserved raw carrier; then compare receipts or structural references. Do not confuse discrete update counts with physical time.

## Reproduce

Python 3 with NumPy. From unpacked archive:

    python twin_check.py bridge37 bridge38
    python algebra42.py
    python orientation42.py
    python replay42.py
    python stress42.py
    python decoder_stress42.py
    python verify42.py
    python ruler_check.py .
    python ruler_verify42.py
    python witness_check42.py

The first script and `ruler_check.py` are Claude's supplied independent implementations. The other scripts are Dot's BRIDGE-42 extensions. The verifier independently checks 240 chart changes, all 2,340 stress edit legality/centre/sign classifications, the key witness Hamiltonian cycle and raw-turn availability, and 96 stratified direct exhaustive matching replays across the archived conditions. The original stress script checks Hamiltonian feasibility for every accepted move. All passed; see logs and JSON data. The sign census uses exact integer graph masks and finite permutations, not floating point. The NumPy matcher uses integer crossing costs. The supplied archived data and replay sources are bundled.

## Animation companion — The missed observation

The 75-second silent visualization uses the validated drift37.json zero-based row 1761 (starting-graph index 2) from Section 6.3, not an invented path. Eighteen vertices and 70 edges at each boundary; the same gold eight-vertex Hamiltonian carrier tour [0,2,8,4,1,3,7,5] is present in all three graph states. Each real edge replacement is drawn only at the archived state boundary. The two individual graph comparisons have minimum cost 4 and uniquely recover the calibrated raw inverse-turn action. Skipping the actual middle observation gives minimum cost 6 and a unique mirror-twin action, versus minimum cost 8 for the true action. Action diagrams at the end depict permutations, not graph adjacency edges. The nine-vertex orientability panel includes the existing degree-six background neighbour in the comparison; it does not add a new vertex to the host. The animation credits ClaudeAI for the mirror-twin mechanism and moving-ruler correction, and labels the supplied support/pairing and finite-graph scope.

Render using Pillow and FFmpeg from the archive:

    python animate_bridge42.py --preview
    python animate_bridge42.py

The renderer asserts the archived Hamiltonian cycles, common raw tour, precise edge differences and the three computed comparison minima/verdicts before rendering.
