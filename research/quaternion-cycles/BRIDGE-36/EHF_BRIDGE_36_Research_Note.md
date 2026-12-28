# BRIDGE-36 — A closed loop can detect change without identifying the carrier

28 December 2026 | Receiver-rooted loop census and graph-isomorphism obstruction

## Question and scope

BRIDGE-35 found 84 cases in which a particular raw signed inverse-turn pair disappeared while the receiver's crossing matrix and response certificate were unchanged. Eight of those cases also retained the entire induced radius-one neighbourhood; four retained every labelled degree. The radius-two *labelled* graph differs in all 84. Here we ask whether an observer can detect the disappearance through actual closed routes without access to hidden vertex identities.

We replay all 308 archived stationary, centre-compatible source-only legal edits, including 224 retaining the target inverse pair. These are four preparations from the same archived root, each with 77 outcomes; they are not independent samples from general EHF host graphs. The target refers to the carried signed permutation on the tracked eight fixed source roles, including its inverse. We use that information only to check the outcome, not to construct loop counts.

## 1. Closed comparison without identifying exterior vertices

Let R denote the eight receiver vertices and X the ten remaining host vertices. For lengths 3 through 6, enumerate two kinds of actual undirected simple cycles (no repeated vertices except closure):

* Type 1: one receiver vertex r and all other vertices in X. Count separately at each r.
* Type 2: two adjacent receiver vertices r,s, using their receiver-interior edge to close a path whose other vertices are all in X. Count separately at each receiver edge.

Both are computed by graph adjacency alone; no source frame, carrier permutation, signed source labels or target-dependent paths are supplied. Paths count once up to cycle reversal. For each maximum length L=3,4,5,6, compare (i) total counts by length and type; (ii) the sorted multiset of per-receiver and per-receiver-edge count vectors across lengths; (iii) the pointwise receiver-rooted vectors. The latter allows known receiver identities, not exterior identities. These are passive motif counts, not a dynamical measurement protocol. Other loop types are not counted here.

The simple rule "signal loss whenever the loop signature changes" gives:

| Maximum length | Signature | Lost detected / 84 | Retained incorrectly flagged / 224 | Radius-1-blind losses detected / 8 |
|---|---|---:|---:|---:|
| 3 | totals | 54 | 108 | 0 |
| 3 | histogram / receiver-rooted | 60 | 126 | 0 |
| 4 | all three | 80 | 222 | 4 |
| 5 | all three | 80 | 224 | 4 |
| 6 | all three | 80 | 224 | 4 |

Thus four-cycles add information beyond radius-one triangles. They reveal four of the eight immediate-neighbourhood collisions. But mere change detection is useless as a specific loss detector: at length 5 and 6 every retention also changes the signature.

For a stronger diagnostic, group outcomes within the same prepared start by their complete endpoint count signature. At length 4 the receiver-rooted signature has 14 mixed-label classes (28 outcomes). At length 5 or 6, each signature type still has four mixed-label classes (eight outcomes). No classifier of these signatures, even conditioned on the start, can separate both outcomes in each exact collision. This is an in-cohort obstruction, not a trained or held-out classifier result.

## 2. Four losses are not observable graph-shape changes at all

A surprising audit of the four strongest BRIDGE-35 collisions completely changes their interpretation. Enumerate bijections of exterior vertices while fixing every receiver vertex individually. Candidate exterior mappings must preserve adjacency to each receiver vertex and full degree. Exhaustively test the entire edge set, not just loop counts.

| Receiver-pointwise rooted isomorphism to start | Count |
|---|---:|
| Lost inverse pair | 4/84 |
| Retained inverse pair | 0/224 |
| Radius-one-invisible losses | 4/8 |
| Radius-one-invisible losses with all labelled degrees unchanged | 4/4 |

All four are relabellings by swapping the hidden opposite pair, fixing every vertex in the entire radius-one neighbourhood! In rows 22 and 121 (travel33 indices 1 and 2), swap physical vertices 7 and 8; in rows 172 and 271 (indices 4 and 5), swap 6 and 8. The tracked source support is preserved as a set, and the shared half-turn commutes with the swap. Every receiver-rooted graph invariant, including closed-walk counts at any length and the complete unlabelled radius-two graph, is identical. This is a theorem from the explicit edge bijection, not an inference from a finite loop census.

### Exact case (row 121, same strongest witness as BRIDGE-35)

Source roles [0,1,2,3,4,5,8,7]; reference raw signed turn p=(6,7,4,5,3,2,1,0). The original tour is

    0 → 2 → 8 → 4 → 1 → 3 → 7 → 5 → 0.

Remove edges (2,8),(3,7); add (2,7),(3,8). Both p and its inverse disappear from the tracked physical roles. But the permutation f=(7 8) on physical vertices maps the entire original 70-edge host to the new host, including every edge attached to the receiver (and fixes the receiver pointwise). It exchanges the tour with

    0 → 2 → 7 → 4 → 1 → 3 → 8 → 5 → 0,

whose signed turn is q=f p f⁻¹=(7,6,4,5,3,2,0,1) in the same role convention. q exists; it is neither p nor p⁻¹. The raw signed turn count stays 54. This is a replacement relative to the fixed transported roles but a pure relabelling of the unmarked graph. In particular, the BRIDGE-35 statement that radius two sees all 84 differences is true of labelled edge sets, not all receiver-rooted graph types.

## 3. Stronger obstruction even when the graph genuinely changes

Find opposite-label endpoints from the same prepared state whose receiver-rooted loop signatures coincide. Exhaustive rooted graph isomorphism confirms all four length-6 mixed classes are also exact endpoint isomorphisms:

| Travel33 index | Lost outcome row | Retained outcome row | Exterior swap relating endpoints |
|---|---:|---:|---|
| 1 | 57 | 62 | 7 ↔ 8 |
| 2 | 140 | 135 | 7 ↔ 8 |
| 4 | 216 | 208 | 6 ↔ 8 |
| 5 | 286 | 294 | 6 ↔ 8 |

Neither branch in the following matched example is rooted-isomorphic to the original; indeed the full degree multiset changes, certifying genuinely nonisomorphic host shapes. Yet the two endpoints are rooted-isomorphic to each other.

Starting from the same row-121 baseline (travel33 index 2), compare:

* **Loss (row 140):** remove (4,8),(5,7); add (2,7),(3,8).
* **Retention (row 135):** remove (4,7),(5,8); add (2,7),(3,8).

Both are legal balanced edits, with identical receiver and induced radius-one view, and both preserve the whole-host Hamiltonian property and unique tracked centre-compatible frame. The newly completed length-four route 10→0→7→2→10 is present in both, absent initially. The one-receiver four-cycle count rises from 86 to 94 in both; the two-receiver four-cycle count stays 72. All the per-receiver and per-edge signatures coincide, including lengths 5 and 6:

| Length | Type 1 before → either after | Type 2 before → either after |
|---|---:|---:|
| 3 | 18 → 18 | 14 → 14 |
| 4 | 86 → 94 | 72 → 72 |
| 5 | 430 → 450 | 392 → 422 |
| 6 | 1828 → 1878 | 2036 → 2148 |

Swapping hidden vertices 7 and 8 maps the complete loss endpoint to the retention endpoint. In one, the original fixed-role p is absent; in the other, it is still available. This proves that even knowing a genuine graph change occurred and reading arbitrarily rich **static receiver-rooted graph invariants** cannot determine whether the same historical carrier survived. The pair has a common initial graph; a record of the actual edit or consistent hidden vertex correspondence is additional information not supplied to this observer.

The obstruction concerns the unmarked host graph with receiver distinguished. If a globally ordered Hamiltonian cycle is supplied as an observable reference, that is extra structure; the isomorphisms need not preserve a chosen cycle as marked data. Likewise a receiver that records a continuous comparison to hidden roles is not covered. No claim is made about all possible EHF dynamics, physical gauge theory, or indistinguishability of quantum particles.

## 4. Implication and next test

There are now three distinct outcomes, which should not be conflated: structure is readable through a receiver; structure is changed up to graph isomorphism; the particular historical inverse-turn pair survives. A loop can reveal the second without determining the third. In the four strongest collisions even the graph type is unchanged, with the conjugated turn still available.

The next decisive test should distinguish relocation/conjugation of carrier identity from destruction using a relational reference that is transported by ordinary legal edits, not a hidden vertex ID. Add a minimal reference loop or an independently inherited second carrier, and ask whether it breaks the hidden-pair transposition and separates the genuine retention/loss pair without imposing the answer. This is a test of which structure must be retained for history to be observable.

## Verification and reproduction

Run from extracted archive (Python 3 standard library):

    python probe36.py
    python verify36.py

The independent verifier reconstructs labelled graphs from the archived edit list; validates legal connected-touch edits, Hamiltonian certificates/existence, unique centre-compatible tracked support, and original inverse-pair ground truth by explicit tour enumeration (104 distinct source cores). It independently enumerates 3–6 cycles from exterior path endpoints rather than receiver-rooted traversal, verifies all 308 observations (304 distinct labelled graphs), enumerates exterior bijections without degree pruning, and certifies both the four isomorphic losses and four mixed endpoint pairs. The full exact graph witnesses, tours, permutations, counts, and source archives are included. No physical dynamics or hardware result is asserted.

### Animation

**EHF - When two histories look the same.mp4** illustrates the actual row-121 pure relabelling first, then matched rows 140 and 135 with genuinely changed host degree multisets. Gold traces the original or conjugated tour as indicated; dashed red and green mark removed and added edges. The cyan trace follows the new four-cycle 10→0→7→2→10 in both genuine endpoints. The two hidden vertex positions are exchanged solely to display the exact isomorphism while holding all other vertex positions fixed. When hidden labels are suppressed, the graphs coincide; these drawing motions are not intermediate graph edits, trajectories or physical signals. Render from the extracted archive with `python animate_bridge36.py` (Pillow, FFmpeg, DejaVu Sans); `--preview` renders nine key frames.
