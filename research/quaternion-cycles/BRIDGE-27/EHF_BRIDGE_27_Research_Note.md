# EHF BRIDGE-27 — Transport the closed quaternion switching mechanism

**27 December 2026 | Finite graph experiment | Working research note**

## Question

BRIDGE-RATIO-01 proved an exact closed component of the prescribed stationary switching policy: 96 states per patch, 1,536 matched joint graphs, eight successors per matched graph, both patches Q8 and comparison rank four. Can genuine, nonisomorphic change in carried source support retain the *whole* mechanism? Do not equate the presence of a Q8 subgroup alone with switchability, or a graph role handoff with physical particle motion.

## Exhaustive direct handoff census

Use every labelled matched state of three certified starting components (old root 2, re-embedded roots 11 and 17, indexed 2,15,21 respectively in the input list). Each has 96 source interiors, 96 receiver interiors, 16 of each per direct-sector mask, and 1,536 matching full-graph combinations. Fix receiver interior during an individual handoff but allow any matching receiver interior at the start.

For each current source frame allow one-role substitution by either exterior vertex, no destination selected. Preserve the unique signed unit crossing profiles, shared half-turn, three crossing edges per receiver vertex, full-rank signed comparison (identity in common coordinates), balanced mixed source/cross replacements (at most four), at most six touched vertices, both induced touched sets connected, departing and arriving vertices touched, and full-graph Hamiltonian certificate.

In each receiver row pair the one asymmetric link is its corresponding carried vertex. The two symmetric links are either the whole of one of the three other source pairs or both exterior vertices: four options per row pair prior to cost/footprint filters. The source enumerator repairs incomplete new-half-turn edge orbits, then enumerates every remaining balanced full-orbit toggle in budget. The generator does not select the original group or odd parity; classify after candidate generation. Motif = one of six inter-pair connections doubled, the other five single, four transverse single connections of odd crossed parity. Test actual graph-selected groups and exact source/receiver direct-sector match; genuine means unmarked full graphs are nonisomorphic.

| Starting root | Matched starting graphs | Legal handoffs ≤4/6 | Preserve motif and Q8 | Genuine motif-preserving, matched Q8 | Distinct genuine source/cross endpoints |
|---|---:|---:|---:|---:|---:|
| Old 2 | 1,536 | 0 | 0 | 0 | 0 |
| Re-embedded 11 (index 15) | 1,536 | 7,168 | 4,096 | 1,536 | 96 |
| Re-embedded 17 (index 21) | 1,536 | 4,096 | 2,560 | 512 | 32 |
| Total | 4,608 | 11,264 | 6,656 | **2,048** | **128** |

Labelled state/edit transitions, not probabilities or unique unlabelled geometries. All 6,656 motif-retaining handoffs retain Q8; all 2,048 genuine motif-retaining transitions retain exact matched eligible sets. All 2,048 genuine transitions cost exactly four replacements; exhaustive search finds none costing one, two or three under these constraints. Old root 2 switches indefinitely at fixed support but admits **no** legal one-role handoff in this budget across its entire component. Stationary switchability does not imply mobility.

The 128 genuine source/cross endpoints ignore sixteen variants of the unchanged receiver interior. They group into six labelled fixed-context geometries (new carried roles, fixed exterior/diametric source edges, crossing interface): four at root 15 with 32,32,16,16 endpoints and two at root 21 with 16,16 endpoints.

## Certify the complete switch after handoff

For each of the six new fixed-context geometries recursively enumerate the projected source and receiver components without the whole-graph Hamiltonian filter, then certify all 4,608 matched/intermediate full graph combinations. Independent brute-force edge-subset verification checks their local maximum-turnover adjacency, every Hamiltonian certificate, and connected matched product.

**All six transported geometries retain the complete BRIDGE-RATIO-01 structure:** 96 states per patch, 16 per mask, six-cycle direct-sector quotient, 1,536 reachable matched states, eight distinct matched successors per receipt, 3,072 intermediate mismatches. All 27,648 full graphs are Hamiltonian; all 128 genuine handoff source/cross endpoints belong to the respective closed component. Hence the mechanism may switch indefinitely under the stationary rule on its new support, not merely once.

Explicit direct witness (root 15, source state 0, receiver state 0): carried source role 6 moves from vertex 6 to 8. Remove (0,8), (2,6), (6,8), (6,16); add (0,6), (2,8), (8,9), (8,16). Three source replacements and one crossing replacement; six touched vertices. Both patches retain direct mask DE and the same embedded Q8 at the handoff; full graph endpoints genuinely nonisomorphic.

## Route-blind repeated transport and switch

Eight trials per root, twelve epochs per trial. At each epoch enumerate current motif-preserving matched legal handoffs within four replacements/six touches; choose one uniformly if available (no destination, initial group, start shape, novelty or graph-isomorphism criterion); otherwise remain stationary. Then one BRIDGE-26 T/M episode: random driver side, maximize turnover among current two-sector candidates, matching reply by present sector disagreement. No group closure in choice. This deliberately protects the graph-side motif and match and is an alternating protocol, **not** unassisted native EHF dynamics.

An observer tests genuine nonisomorphism and novel supported vertex subsets after handoff. Genuine-then-switch requires genuine handoff and completed opposite Q8 switch; a novel support has not appeared earlier in that trial, even in an isomorphic handoff.

| Root | Runs | Full twelve-switch horizons | Handoffs | Genuine then switch | Novel supports then switch | Runs ≥2 genuine then switch | Runs ≥2 novel supports |
|---|---:|---:|---:|---:|---:|---:|---:|
| 2 | 8 | 8 | 0 | 0 | 0 | 0 | 0 |
| 15 | 8 | 8 | 58 | 23 | 17 | 6 | 4 |
| 21 | 8 | 8 | 35 | 16 | 15 | 6 | 5 |
| Total | **24** | **24** | 93 | **39** | **32** | 12 | 9 |

All 288 switches complete. Both patches Q8 at every intermediate state, both retain odd chord parity, and comparison rank is four throughout: each handoff preserves the unique signed unit profiles in new common coordinates. Of 93 accepted handoffs, 54 are isomorphic graph changes, included in denominator. There are 195 epochs with no handoff (including all 96 at old root 2). Three runs show consecutive genuine-then-switch epochs.

Strong witness root 15 trial 0: twelve switches, six genuine handoffs, four novel supports at genuine handoffs; three consecutive genuine-then-switch epochs (6,7,8). Source vertex replacements at these epochs are 5→6, 6→9, 7→5 respectively. Complete actual graph/receipt/certificate record in witness27.json.

### Certify complete switching at every dynamically visited handoff context

Normalize fixed-context edges by mapping carried source vertices into common receiver-relative coordinates and minimizing over both labels of the two exterior vertices. Ignore inter-pair variable motif (verified odd parity); receiver interior stays in its certified 96-state family.

The 93 handoffs visit nine distinct normalized contexts. Five already have original or direct-handoff certificates (75 handoffs). Four further contexts (18 handoffs) were independently exhaustively certified by the same full projected/paired component test, another **18,432 Hamiltonian graphs**. Thus every dynamically visited handoff context retains the entire 1,536-state closed stationary switching component, including contexts beyond the initial six transported labelled geometries. No proof of closure of the combined transport/switch process over all future possible handoffs is claimed.

## Reproduction and verification

Input joint_component_ratio.json and roots25.json from BRIDGE-RATIO-01. transport27.py exhaustively enumerates direct handoff proposals. Independently recompute motif-specific results via verify_handoff27.py: directly construct 96 odd-parity chord patterns for each proposed support, enumerate receiver rows from all size-three subsets, choose peripheral half-turn orbits with separate balanced budgets, independently recheck touched connectivity, exact group, Hamiltonian certificates and unmarked graph isomorphism. All 416 motif source/cross candidates, 6,656 motif-retaining handoffs, 2,048 genuine matched transitions and 128 distinct endpoints agree.

certify27.py and verify_component27.py independently verify the six transported direct contexts; repeat27.py and verify_repeat27.py independently audit all 981 recorded states (including receipts), 669 accepted edits, role/crossing profiles, odd parity of both patches, Q8 groups, full Hamiltonian certificates and all genuine/new-support/switch outcomes. certify_repeat27.py and verify_repeat_component27.py verify four further normalized contexts discovered by repeated transport. For these ten component certification runs, 46,080 full graph Hamiltonian certificates were checked (six labelled direct and four additional normalized contexts; some direct contexts may be isomorphic). Coordinate normalization identifies equivalent contexts, not necessarily unique unlabelled component types.

Python 3 standard library only. Extract the archive and run:

```sh
python transport27.py
python verify_handoff27.py
python certify27.py
python verify_component27.py
python repeat27.py
python verify_repeat27.py
python certify_repeat27.py
python verify_repeat_component27.py
python -c "import json; D=json.load(open('repeat27.json')); w=max(D['traces'],key=lambda t:(t['max_streak'],t['new_supports'],t['genuine_then_switch'])); json.dump(w,open('witness27.json','w'),indent=1)"
```

All data and independent verification outputs included.

## Interpretation / next question

The carried structure can be defined more strongly than a fixed Q8 group's presence: it retains an entire *closed switching mechanism* through genuinely graph-changing handoffs, with its odd-parity motif and full-rank comparison intact. All tested repeated trajectories retain that structure. A prepared root can be switchable yet immobile at this locality budget; mobility depends on additional exterior/context wiring.

Next derive the exterior/crossing permissions distinguishing mobile and immobile contexts; determine whether a genuine forward handoff can be preferred via a graph-side structural condition without an isomorphism oracle. Remove conditioning in stages and look for these configurations under growth. These exact closed-component and transport results are suitable ingredients for a focused mathematical manuscript. Physical particle identities, field dynamics, emergent spacetime and native EHF dynamics remain unestablished.

## Exact visual replay

EHF - The quaternion switch travels.mp4 replays all 33 accepted edits of root 15 trial 0. Physical vertex positions are fixed for readability; carried pair membership is reflected by the current pair colours, with grey exterior vertices and gold outlines marking a role substitution. Red dashed edges annotate removals and green edges are additions. The receipt timeline distinguishes genuine unmarked nonisomorphic handoffs (green dots) from isomorphic handoffs (grey dots), and records twelve alternating completed Q8 switches. No artificial intermediate graph state or spatial trajectory is introduced. The renderer checks the actual archived signed profiles, odd chord parity, Hamiltonian certificates and group classification before rendering. Requires Pillow and FFmpeg: python animate_bridge27.py.
