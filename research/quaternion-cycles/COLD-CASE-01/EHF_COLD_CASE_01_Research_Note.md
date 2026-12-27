# EHF COLD-CASE-01 — The rejected three-edge handoffs

**27 December 2026 (Brisbane).** Retrospective audit following BRIDGE-18. Barry Fensom suggested reviewing discarded outcomes before continuing. Exact finite graph-model investigation, not a particle or quantum-hardware result. The original QCYC reports remain unchanged: their exact-group criteria and negative results were correct. This note changes the question, not those observations.

## 1. Scope and method

Revisit QCYC-14, 15, 16 and 20 using the recent distinction between exact selection of Q8, an embedded Q8 subgroup, a surviving selected cyclic turn, and reformation after all action is lost. This is the first audit tranche, focused on graph transport and stored rejection data, not an exhaustive review of EHF.

For an eight-member ordered support, directly enumerate anchored Hamiltonian tours on its induced graph and turn each tour by two slots. A turn passes the older selector if it changes full-host degree at every role and its square extends to an automorphism of the entire host fixing exterior vertices. Generate the full permutation group by closure, without the old early stop at order eight. Handoff comparisons fix retained members individually and map departing to arriving members. Compare actual permutations in carried coordinates, not simply group orders. “Native selected” refers to this proposed graph-derived selector, not established physical native dynamics. A common directly selected turn supplies an order-four cyclic action including its inverse. Generated-only common operations need not pass the selector themselves. A mapped endpoint is not a trajectory unless every accepted atomic state is checked. Graph isomorphism ignores vertex labels. These old one-host studies have **no receiver**; their results do not establish BRIDGE full-rank readout.

## 2. QCYC-15: Recover the previously discarded centre-compatible three-edge pool

The archived C++ enumeration counted 29,680,187 legal exact three-edge relocations across 108 conditional hosts, with 6,416 centre-compatible seed/action pairs and zero exact full-group transports. Only full-group hits were saved. We copied the original generator and replayed its k=3 branch, logging every centre-compatible target before the old exact-Q8 filter. All 324 k=3 per-seed/support rows match the original CSVs, including proposal, legal, centre-compatible and exact-group counts. Replay contains 8,292 target occurrences (some edits admit multiple targets), each with two possible pair orientations. Independent direct-tour Python checks legal local touched regions (≤6 members, connected before/after), Hamiltonicity and carried central automorphism for both orientations. Count each seed/edited graph once for existence of a qualifying target/orientation.

| Rescored criterion | Unique seed/action pairs |
|---|---:|
| Carried centre exists (old recorded count) | 6,416 |
| At least one old order-four element in generated endpoint group | 5,808 |
| At least one old turn directly selected, entire original Q8 included | 5,508 |
| Of those, genuine nonisomorphic graph handoffs | **5,460** |
| Isomorphic controls | 48 |
| Exact original Q8 as whole selected group (old result) | 0 |

The genuine outcomes span 59 of 108 conditional host occurrences, not necessarily independent or nonisomorphic hosts. Another 300 seed/action pairs have an old order-four element only in generated closure, not a common directly selected turn on any tested target. The remaining 608 have no retained order-four element in this comparison. This is not an unbiased natural transport rate.

Every positive has group order 32 under the **carried-centre restriction**, with all eight original Q8 elements embedded. Of the 5,508, 4,784 select order 32 unrestricted (48 isomorphic, 4,736 nonisomorphic); 724 select order **576** unrestricted (all nonisomorphic). The latter have two distinct squares among selected turns; restricting to turns squaring to the carried half-turn reduces closure to order 32. No physical meaning is assigned to 576. Group order is not a particle count or physical dimension. Every successful target orientation includes the old Q8 in the restricted generated group, with either two or four common directly selected turns. The old zero at exact equality remains correct.

## 3. QCYC-20: “No Q8” was not no surviving action

Re-read all 1,457 qualifying exterior-edge toggle interventions. Starting group was preserved exactly by the matched preparation; 606 lacked Q8 anywhere after the same local move. All 606 were stationary in support, not handoffs.

| New classification of rejected result | Count |
|---|---:|
| Order 16; entire original Q8 embedded, all four original selected turns still selected | **542** |
| C4×C2; one original selected turn and inverse still selected | **64** |
| No common directly selected turn | **0** |

In all 542 expansions, the extra selected inverse-turn pair commutes with every member of old Q8 and squares to the original half-turn. All 64 C4×C2 outcomes retain the old half-turn as square of every selected turn. QCYC-20 already described the order-16 mechanism for one witness; this audit quantifies it over every archived rejection and finds the second class. No travel or receiver result follows.

## 4. Two old negatives still hold

- QCYC-14: all **182** genuine nonisomorphic one-member replacements mapped fixing the seven common members. The two Q8 groups intersect only in identity under every tested carry (one mapping per case): not even a generated cyclic operation survives. Remain weak membership replacements.
- QCYC-16: all **10,336** proper balanced intermediate graph occurrences (152 genuine four-edge full-group endpoint cases ×68) reconstructed; all Hamiltonian. Test four monotone carried role frames (old pair, either one mapped member replaced, both mapped members replaced). All **41,344** graph/frame occurrences select identity only. No native or generated cyclic carrier passes the monotone split into ≤3-edge locally connected moves in these frames. Does not rule out arbitrary temporary members, different mappings or detours. Earlier QCYC-16 positive temporary-edge detours stand.

## 5. Follow-up: expansion and reconstruction

Take replay's first genuine positive of each unrestricted order-32 and order-576 class (both seed 64, ten vertices). Starting at the carried frame, enumerate all stationary balanced one-/two-edge edits toggling complete edge orbits of the carried half-turn. Require touched support ≤6, connected before/after, and Hamiltonicity; no group/target enters move generation. Retrospectively ask whether exact original Q8 returns without losing every old selected turn en route. Designed centre-preserving search, not unconditioned dynamics.

Neither immediate repair search (72 and 60 legal edits) reconstructed exact Q8 in one edit. Extending a second stationary edit after a first retaining a common selected turn:

| Initial recovered handoff | First legal / continuous | Second legal / continuous path occurrences | Exact Q8, nonisomorphic to original |
|---|---:|---:|---:|
| order 32 | 72 / 69 | 5,095 / 3,910 | **10** |
| order 576 | 60 / 50 | 3,694 / 2,416 | **18** |

These are path occurrences, not independent trials or unique terminal graphs.

### Strong witness: 8 → 32 → 32 → 8

Old ordered support [0,1,2,3,5,6,7,8]; new [4,1,2,9,5,6,7,8]. Opposite pair (0,3) replaced by (4,9), six roles fixed. Edges removed / added:

1. Remove (0,5),(1,3),(2,3); add (0,1),(0,3),(2,5). **Genuine three-edge handoff.**
2. Remove (1,4),(8,9); add (1,2),(5,8). Stationary on new support.
3. Remove (2,4),(5,9); add (0,2),(0,5). Stationary on new support; exact original Q8 selected again.

All **four original directly selected turns** survive every state under the role map, and the entire original Q8 is contained in every group. This is not Q8 disappearing and coincidentally reforming. The final graph is nonisomorphic to the original; edge symmetric difference 12. The first handoff changes the degree multiset too. The second witness has orders 8 → 576 → 8 (C4×C2) → 8 (Q8); one original inverse-turn pair survives, but full Q8 is not continuously included. Independent verification enumerates every 7! anchored tour, explicitly extends half-turns to the host, checks closure, Hamiltonicity, connected edit supports, role maps and degree-respecting graph bijections. Both pass.

This is transport of carried algebra via **expansion**, rather than unpacking into a smaller sector. No receiver or demonstration of autonomous motion.

## 6. What changes

Keep exact-selection tests, but do not discard every other outcome. Proposed pipeline categories: exact / expanded with old subgroup / direct cyclic survivor / generated-only survivor / centre-only / no retained continuity. Preserve graphs and role maps, or sufficient inputs to reproduce negatives. Receiver rank and readout are distinct conditions and cannot be inferred from these results.

Recommended next: bring expansion/reconstruction into coupled BRIDGE models; test whether both old noncommuting axes and full-rank receiver readout survive a route-blind walk. Audit remaining BRIDGE rejection traces and older kink/transport/OPW studies separately with a coverage register; missing raw traces are not negative results. There are no physical particles, spin, GR or quantum dynamics established here.

## Reproduction

Bundle includes copied archive inputs, replay-only modified C++ generator, direct-tour audit sources and output CSV/JSON, with independent witness verifier. The 324 original CSV rows are checked byte-for-value by compare15.py. Extract with sibling directories intact; from root run bash coldcase01/run.sh (Python 3, C++17, BMI2 x86). Lightweight witness check: python coldcase01/verify_repair.py. No original research files overwritten. Saved privately pending GitHub publication.
