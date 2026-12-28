# BRIDGE-39 — A graph-local transition receipt prevents confident identity drift

28 December 2026 | Removed-edge subdivision memory, erasure, corruption and Hamiltonian constraint

## Question and scope

BRIDGE-38 constructed two reference patches connected by a closed comparison. With both reference interfaces changing independently, joint matching still inferred a unique wrong inverse-turn pair in 25 of 4,796 cases. A comparison-only graph can undergo an exact common-mode relabelling while the source carrier never changes. Can the graph preserve a record of what happened rather than merely compare its endpoints?

Replay the entire 4,796 independent-moving-reference cohort, not only the 25 errors. Same prepared 26-vertex/116-edge base hosts and same two ordinary crossing replacements as BRIDGE-38. Source interior and ground-truth raw carrier remain fixed. The receipt structures here are explicit local graph extensions attached to the edges actually removed. They are **constructed interventions**, not yet objects shown to form autonomously under the unmodified EHF rules. The underlying host edits are ordinary, but adding the receipt paths adds vertices and edges; it is not itself the fixed-size balanced two-replacement rule.

## 1. Encode a deletion as a physical relationship

For each removed crossing edge (u,v), instead of losing that relationship entirely, put a distinct new vertex m on a retained path u–m–v. The original direct crossing is absent, just as in the unrecorded edit. The actual new crossing edges are still added. Each recorded deletion leaves a length-two path whose internal vertex has degree two. Both members of a shared-centre crossing orbit are recorded, not one preferred orientation.

A decoder can read these receipt paths from adjacency: every new degree-two vertex has two neighbours in the original host. No label or stored name of the intermediate vertex matters. The path endpoints are actual present relationships. On this cohort all original host vertices have degree above two, so the decoder can recognize the receipt class structurally; source and receiver partitions remain supplied. Recording one orbit adds two vertices and four edges relative to the unrecorded successor. Recording both sequential edits adds four vertices and eight edges (30 vertices, 124 edges). The centre extends to the receipt vertices by mapping each path to the corresponding path under the original half-turn.

The original crossing incidence is still supplied as the calibration, as in BRIDGE-37/38. For any candidate correspondence of source vertices and the two receiver automorphisms closed by the R–T matching: each decoded receipt path must connect an edge that **was** part of its proposed calibrated crossing incidence, but **is not** directly present now. Other crossing differences are scored by the same minimum symmetric-difference cost as before. No candidate matching is given actual source identity, nor is target-turn availability used to select the correspondence. With both receipts complete, a stronger variant requires the entire predicted removed set to equal the actual decoded receipt set; with erasure or partial receipt we use only the weaker inclusion constraint, allowing other removed relationships to be unrecorded.

The graph grows in response to a supplied edit event: this is a local recording construction, not proof of a native law for growth or measurement.

## 2. Replaying all outcomes, including genuine failures

| Receipt condition | Correct identity | Ambiguous | Unique wrong identity |
|---|---:|---:|---:|
| No receipt | 4,279 | 492 | 25 |
| Only first-reference deletion paths | 4,593 | 199 | 4 |
| Only second-reference deletion paths | 4,582 | 213 | 1 |
| Both deletion orbits recorded | **4,784** | **12** | **0** |
| Both, complete removed-set equality enforced | **4,784** | **12** | **0** |

The two-receipt results are identical under the weaker inclusion rule and the stricter complete-record equality rule. Recording removed edges is sufficient to stop confident misidentification in this cohort; it does not always resolve every ambiguity. All twelve ambiguous cases have cost eight and two to four possible inverse-pair actions. Knowing old incidence is not always enough to determine which endpoint received every newly added relationship.

For the 25 false-agreement cases specifically:

| Receipt condition | Correct | Wrong |
|---|---:|---:|
| No receipt | 0 | 25 |
| First only | 21 | 4 |
| Second only | 24 | 1 |
| Both | 25 | 0 |

Erasing the receipt vertices (a constructed removal control, not an ordinary fixed-size edit) returns precisely the original 26-vertex final graph and the original wrong decisions. Partial erasure leaves a subset of the old relationships and allows some wrong identities again. This separates the record's contribution from the ordinary host structure, although the new receipt paths necessarily alter the extended graph's degrees.

## 3. Does the receipt fit in a Hamiltonian graph?

Adding a degree-two vertex makes both incident edges mandatory in any Hamiltonian cycle. Contract each receipt path to its removed crossing edge and require those edges in a cycle on the original 26 vertices. If a host vertex is incident to more than two mandatory edges, a Hamiltonian cycle is impossible. Otherwise contract all forced-path components and search both traversal directions of each component.

Of all 4,796 double-receipt graphs, **4,150 admit certified Hamiltonian cycles** and 646 are impossible because a vertex is forced to have degree greater than two in the cycle. No unresolved search-budget cases. All 25 false-agreement witnesses admit Hamiltonian receipt extensions. Restricting to the 4,150 Hamiltonian hosts leaves 4,139 correct, 11 ambiguous, zero wrong. This is a real cost/constraint, not a free memory primitive.

This does not establish dynamical neutrality. Source and receiver degree-selected group orders were checked on the 25 rescued witnesses: all three orders remain unchanged in only three cases. In the strongest common-mode witness the original selected orders are (source,R,T)=(1,8,8), which change to (16,1,8) with the receipt. Raw source tours survive because source-interior edges are untouched, but the observers' selected algebra may change; this matters. The calibrated comparison algorithm treats receipt paths as additional relations rather than requiring the same native degree-selected receiver generators. We have not constructed a neutral, autonomous, always Hamiltonian memory mechanism.

## 4. Concrete common-mode repair and erasure

Use exact BRIDGE-38 configuration 19, independent row 2900. The initial host is 26 vertices/116 edges, both source references mark the hidden pair 7,8. The first reference edit removes 7–15,8–14 and adds 7–14,8–15. The second removes 7–18,8–19 and adds 7–19,8–18. In the unrecorded final host both references agree at zero cost that the wrong conjugated turn is the original; the actual carrier survives.

With receipts, turn the four removed direct crossings into actual retained paths in the successor:

    7 → 26 → 15
    7 → 27 → 18
    8 → 28 → 14
    8 → 29 → 19

The middle vertices (shown numbered solely for reproducibility) are unmarked degree-two vertices; these relationships persist whether or not the direct host crossing profiles swap. The previously preferred hidden-pair reassignment no longer satisfies the local deletion receipts. With either full orbit of paths in this particular witness, the calibrated inverse pair becomes uniquely correct at the actual matching cost eight; with both orbits too. Both the first-receipt intermediate 28-vertex graph and final 30-vertex graph have explicit Hamiltonian cycle certificates. The final graph has 124 edges, an extended shared centre, and the same source interior. Remove the receipt vertices altogether and the underlying final graph is identical to the original false-agreement endpoint: the unique wrong cost-zero inference returns. The evidence lives in the additional paths, not an external history log.

## 5. Disturb the receipt without disturbing the carrier

For all 25 erroneous baseline cases, attempt both receipt-orbit tip swaps: where the two old source endpoints differ, swap the two source-to-receipt incidence edges, keeping each receipt vertex's degree two. Require ordinary legal connected-touched balanced replacement, preserved extended centre, and then check Hamiltonian feasibility. These are genuine graph edits to the receipt itself; all original direct host edges remain fixed.

43 such corruptions are legal and all 43 have Hamiltonian certificates. In 25 of those corruptions a receipt directly contradicts an edge that is currently present. All 43 produce conflict under the tested matching rule with the ordinary two-edit maximum cost eight, both for the weak and complete rules. For the remaining 18 we claim failure within this budget, not impossibility under arbitrary reassignments. No wrong definite identity is produced in this specific class. A conflict is not a successful correction: the observer has detected inconsistency, not recovered which record is truthful. Other corruptions could be more dangerous; this is a restricted stress test, not a proof that graph memory is unforgeable.

## 6. Interpretation and next test

The passive comparison graph cannot determine which history occurred. A minimal memory of a locally deleted relationship, stored in extra actual adjacency paths, substantially repairs that problem. Its success is partly structural by construction: a true deletion history supplies a consistent correspondence, and the decoder reads the added relationship. The empirical findings are the 4,784 unambiguous recoveries, twelve residual ambiguities, all 25 false agreements repaired, restricted corruption detection, and the 646 constructive Hamiltonian obstructions. Receipt placement is tied to the observed deletion event, not to advance knowledge of the true carrier.

The next decisive question is whether the graph can retain a receipt without increasing vertex count every time, perhaps by a temporary edge loan or a bounded existing comparison loop as a reusable memory cell. Require ordinary legal edits wherever possible, preserve the relevant receiver functionality, and test repeated transitions, erasure/repair and whether the twelve ambiguities require added-edge information. Compare costs and selection disturbance, do not discard non-Hamiltonian or non-neutral results without analysing their obstruction. No physical or quantum claim is made and the physics-analogy audit remains deferred.

## Verification and reproduction

Run from extracted archive (Python 3 standard library):

    python receipt39.py
    python stress39.py
    python verify39.py

The independent verifier uses subset-DP minimum assignment, not the original backtracking matcher, and independently constructs the same receipt structures with different intermediate vertex labels. It checks all five conditions across 4,796 graph outcomes (23,980 matching observations), all 4,150 explicit Hamiltonian certificates, all 646 forced-degree obstructions, and 43 legal tip-corruption verdicts. The common-mode witness includes explicit Hamiltonian cycles for receipt intermediate and final, actual recorded path endpoints, and the exact erase-to-original comparison. Full graph witnesses, all counts and original BRIDGE-38 inputs are included.

### Animation

**EHF - When the graph remembers.mp4** illustrates the verified common-mode witness (row 2900). The gold carrier remains present; four green length-two paths retain the removed crossing relationships through distinct degree-two vertices. The two successive receipt extensions have 28/120 and 30/124 vertices/edges, and the constructed erasure returns exactly the original 26/116 endpoint with its zero-cost wrong identity. The renderer uses a consistent receipt-node drawing label across intermediate and final states (receipt vertices themselves are unmarked). The final charts show the matching census, Hamiltonian feasibility and changed selected group orders. Render with `python animate_bridge39.py` (Pillow, FFmpeg, DejaVu Sans); `--preview` renders seven key frames.
