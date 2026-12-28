# BRIDGE-40 — Reusing bounded transition memory

28 December 2026 | Fixed-size receipt vertices, legal rewrites, rolling calibration

## Question

BRIDGE-39 preserved removed crossing relationships as degree-two receipt paths. Four added vertices and eight edges repaired all 25 historical identity errors in the BRIDGE-38 independent-reference cohort, but some larger receipt hosts could not be Hamiltonian and repeated new receipts would grow indefinitely. Can the graph reuse the same receipt vertices through the original fixed-size legal edit rule?

Start with each of the 25 certified Hamiltonian, centre-compatible 30-vertex/124-edge double-receipt hosts that repaired a previously wrong BRIDGE-38 inference. These starts are derived from the same archived root family, not 25 independent random cosmologies. Each has source/exterior X=0..9, receivers R=10..17 and T=18..25, and four already allocated degree-two receipt vertices (two paths with endpoints in X and R, two in X and T). Receiver interior graphs, the R–T matching and the source interior stay fixed. Only direct crossings and receipt tips change. No new vertices or edges are allocated during this test.

## 1. Legal rewriting of a receipt cell

Each proposed core change replaces one occupied centre-symmetric crossing orbit (two edges) with an absent orbit incident to the same opposite receiver pair. Enumerate the legal proposals on either reference, target-blind. To record the two deleted crossings, assign the two already existing degree-two receipt vertices on that reference to the two old-edge endpoint relationships. Try both assignments of receipt vertices to removed edges; replace a symmetric pair of source-side receipt tips and/or a symmetric pair of receiver-side tips, as required. The old crossing orbit must then be removed and the new crossing orbit added.

Try all permutations of the required operations:

* Source tip rewrite (up to two replacements).
* Receiver tip rewrite (up to two replacements).
* Actual crossing edit (two replacements).

Omit an operation that changes no edge. Each individual graph edit must meet the original connected-touched rule (one or two balanced edge replacements, at most six touched vertices, induced touched graph connected before and after). After **every** individual edit, require the extended shared centre to be an exact graph automorphism and explicitly certify a whole-host Hamiltonian cycle by contracting the forced degree-two receipt paths. A write may be staged before or after the core crossing; no inference is attempted from a partially rewritten receipt. This is a constructed finite transaction protocol that uses legal graph moves, not yet a rule that spontaneously chooses transactions or a proof that longer detours are impossible.

At commit, the two paths on the active receiver must encode exactly the actual removed crossings. The other receiver's old receipt is stale and stays in the graph; it is not claimed to describe the current transition.

The host remains exactly 30 vertices and 124 edges during all accepted intermediate and committed states. The same four receipt vertices are reused. The source interior and original raw carrier never change.

## 2. One-step exhaustive proposal census

Across all 25 repaired starting hosts, enumerate every locally legal centre-preserving same-receiver-pair crossing-orbit replacement:

| Quantity | Count |
|---|---:|
| Candidate ordinary core edits | 2,728 |
| Direct staged receipt transactions found, with legal and Hamiltonian intermediates | 1,062 |
| Correctly tracked historical turn | 991 |
| Ambiguous historical correspondence | 71 |
| Unique wrong historical correspondence | 0 |

Each feasible transaction takes either two legal ordinary graph edits (722 cases) or three (340). The 1,666 not found by the specified short write schedule are not proven impossible under longer legal paths, other memory topologies or a larger move budget.

In particular, the graph can overwrite a receipt by ordinary legal tip rewiring. This is qualitatively different from allocating new degree-two vertices for every recorded event as in BRIDGE-39.

## 3. Rolling bounded calibration and repeated use

Read the active receiver's actual receipt paths from the committed graph. Match the previous committed crossing profiles to the current profiles, requiring each decoded path to be a deleted calibrated incidence and minimizing remaining total crossing-incidence symmetric difference over source bijections and coherent receiver automorphisms. The affected receiver is supplied by the local edit event (no source identity supplied to the matcher). The previous comparison snapshot and previously inferred inverse pair are carried forward, not an unlimited list of edits. The graph holds only two receipt paths per reference; the decoder also uses a bounded-size previous crossing snapshot and the last inferred action. That external calibration/history is important: we have not yet encoded the entire observer and its rolling comparison state as graph-only dynamics.

When the decoder yields exactly one inverse pair, carry that inferred action forward under the chosen correspondence. When there are competing possibilities, stop rather than arbitrarily choose a favourable one. Truth is evaluated using the originally calibrated raw inverse pair on physical source roles; the evaluation answer does not guide proposal or correspondence choice.

From each of the 25 starts, run four seeded trials (100 total, seed 40001) for at most 16 committed transitions. At each step shuffle all ordinary candidate core edits uniformly and choose the first for which the graph can write the receipt with the specified legal staged protocol (choose the first certified orientation/order in the fixed search). No target-identity success filter. Stop on ambiguity, unique wrong identity or no feasible write. This is route-blind *feasibility-filtered* scheduling, not unbiased native graph motion.

| Result | Count |
|---|---:|
| Actual committed transactions | 788 |
| Individual legal graph edits, including receipt writes | 1,801 |
| Correct committed historical action | 707 |
| Ambiguous committed action | 81 |
| Unique wrong committed action | 0 |
| Runs completing all sixteen transitions correctly | 19/100 |
| Runs stopping at ambiguity | 81/100 |
| Runs stopping due to no feasible write | 0/100 |
| Runs stopping due to wrong action | 0/100 |

All 788 committed steps and all 1,801 individual graph edits have explicit Hamiltonian certificates, including noncommitted receipt rewrites. No growth beyond the prepared 30 nodes. Stopping on ambiguity is essential: this is not a claim of indefinite reliable identity tracking.

### Matched ablation on exactly the same visited transitions

For each committed step, independently re-evaluate the incoming calibrated action using the same previous and current underlying crossing graphs, without the active receipt, or mistakenly treating all four paths as recent deletions. Do not alter the trajectory or feed the control's result back into future steps.

| Readout | Correct | Ambiguous | Unique wrong | Conflict |
|---|---:|---:|---:|---:|
| Current active receipt | 707 | 81 | 0 | 0 |
| Ignore receipt | 589 | 190 | 9 | 0 |
| Treat both active and stale receipts as current deletion records | 0 | 0 | 0 | 788 |

The active receipt is informative: without it nine visited transitions would confidently infer the wrong identity. Reading stale records as new transitions instead makes the matcher inconsistent within the actual one-orbit maximum cost four. The protocol needs to distinguish the active local event from retained old memory; merely having paths is insufficient. The result does not claim that retaining and interpreting a full multi-step record correctly would be inconsistent.

## 4. Actual bounded-memory rescue and sixteen-step witness

One exact rescue (BRIDGE-38 archive row 2162, repeated trial 0, transition 1): the relevant receipt already has its receiver tips in place but both source tips are attached to physical vertex 9. The intended ordinary edit removes direct edges (7,17),(8,16) and adds (7,16),(8,17).

1. Overwrite the same receipt paths: remove (9,26),(9,28), add (7,28),(8,26). The original receipt vertices are 26 and 28; their receiver tips remain attached to 16/17 in the corresponding orientation. Both old edges now have an actual two-edge receipt path. This is an ordinary legal balanced replacement, not an insertion.
2. Perform the direct crossing edit above. Another ordinary legal balanced replacement. The removed relationships are now the completed deletion receipt.

Both intermediate and final 30-vertex graphs have explicit Hamiltonian cycles and retain the shared centre. The underlying crossing matcher without receipt finds a unique wrong identity with cost zero; reading the current receipt forces the true inverse pair at the actual cost four. Neither source labels nor the target turn enters the matching score. Nothing is grown. This is a constructive reusable memory event, not a graph that remembers the entire past without any rolling calibration.

A separate complete repeated witness (archive row 936, trial 0) completes sixteen correct core transitions with forty ordinary legal moves, reusing exactly four receipt vertices. Ten transitions change R, six T; no immediate reversal of the prior core edit. Including the start, all seventeen committed direct-host edge sets and all seventeen extended graph edge sets differ, with thirteen distinct full vertex-degree multisets. Thus at least thirteen genuinely nonisomorphic extended graph shapes occur along the witness. All intermediate graphs are Hamiltonian. This is not just an oscillation between two saved drawings.

The observer/selection disturbance remains measurable. Across all 788 committed transitions, the tuple of selected group orders on source/R/T changes in 340 and matches the preceding tuple in 448; order agreement does not prove exact action agreement. In the sixteen-step witness both receiver group orders stay eight at commit, while the source takes orders 1, 8, 16 and 32. The final source order is 16. We do not assert uninterrupted selected receiver identity or measurement neutrality; the decoder reads calibrated crossing relations and receipts, and the actual raw source turn remains available.

## 5. Interpretation and next question

Bounded memory is feasible in this class without continuous growth. Reusing memory is not sufficient to make every history readable: ambiguity survives, and correct tracking requires keeping the previous calibrated comparison and selecting which receipt is current. The graph records transition information with constant structural capacity, but the decoder is still a supplied rolling observer. Memory is not a passive static graph invariant, and indefinite stable memory or autonomous dynamics have not been shown.

We should now ask whether a graph itself can distinguish a fresh receipt from a stale one and commit a new comparison, without an externally supplied active-receiver signal. A small cyclic marker/clock or a closed comparison that updates by ordinary local legal rules might make the receipt self-identifying. Evaluate ambiguous runs rather than choosing lucky ones; test longer horizons and whether a second independently readable record can resolve ambiguity while preserving fixed size.

No physical, particle or quantum measurement interpretation is claimed.

## Reproduction

Python 3 standard library. Extract archive and run:

    python reuse40.py
    python verify40.py
    python census40.py
    python orders40.py

The primary program performs staged legality, centre and Hamiltonian checks, and enumerates candidate writes. Independent verifier checks the 1,801 explicit run edits, 788 current receipts and inverse-pair results via subset DP (including both ablations), and the census certificate program reconstructs and independently validates every one of the 1,062 found one-step transactions and corresponding action sets. It retains the full traces, explicit Hamiltonian cycles, stronger no-immediate-undo witness, and all early stops. The raw inputs are included; one-step search results are scoped to the specified short transaction family.

### Animation

**EHF - Bounded memory in motion.mp4** replays all forty ordinary legal moves of the no-immediate-undo sixteen-transaction witness (archive row 936, trial 0), in their actual order. Each drawing uses fixed positions for all thirty vertices; green-highlighted receipt vertices/paths identify the active reference for the currently staged write, red dashed and cyan lines mark the actual removed and added edges, and gold traces the unchanged raw carrier. The commit counter advances only at the verified transaction boundary, not during a partially rewritten receipt. Every displayed graph is an actual certified Hamiltonian state. The four labelled receipt vertices remain the same throughout; labels are visual bookkeeping, not decoder inputs. The final charts report the matched ablation and ambiguity stops. Render with `python animate_bridge40.py` (Pillow, FFmpeg, DejaVu Sans); `--preview` renders ten key frames.
