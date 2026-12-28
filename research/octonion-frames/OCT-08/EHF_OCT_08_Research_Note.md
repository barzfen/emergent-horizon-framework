# OCT-08 — The frame that temporarily disappears during transport

**28 December 2026 — Emergent Horizon Framework (EHF)**  
Barry Fensom / computational research collaboration

## Question and result

Until now OCT examined octonion-compatible frames on the same sixteen roles while the host rewired. Can the *support* of an exact inherited frame move to previously exterior vertices? Barz's additional question was whether structures that do not persist might nevertheless mediate an essential transition. The probe compares direct full-frame transport with temporary unpacking within the same bounded edit corridors.

**Result:** We found both direct relocation and genuine unpacking/reconstruction. Of 789 matched endpoints whose whole 18-vertex host graphs are nonisomorphic, 25 admit a route preserving a unique complete inherited frame at every step, 773 admit a route with at least one intermediate host containing *no complete frame on any fixed-centre sixteen-role support*, 10 admit both, and 763 admit only the unpacking route under this corridor's allowed edit orders. One genuine corridor has neither kind of admissible route because another full frame intervenes.

The strongest unpacking witness transfers a pair in two balanced orbit replacements. At the midpoint, six identical inherited, mutually anticommuting turn sectors are admissible on both the old and new supports, yet none of the nine possible supports has any complete seven-axis frame. The seventh sector then returns on the arriving support. A different witness has exactly the same initial and terminal graphs, moves and cost but the order of the two edits determines whether the intermediate frame disappears or moves intact.

These are existence and conditional-reachability results with prescribed edge-transfer corridors, not evidence of autonomous motion, quantum virtual particles, or an emergent physical particle.

## 1. Fixed-centre support and carry map

A complete OCT frame with centre Z is closed under the involution Z, so its sixteen roles occupy eight whole opposite pairs. Start with a 16-role graph H containing a unique OCT frame and Z(v)=v XOR 1. Add an exterior antipodal pair (16,17), giving 18 vertices. No antipodal self-pair edges are introduced. All edges are undirected and invariant under Z.

There are nine possible 16-vertex supports at fixed Z, obtained by omitting one pair. For labels 0–7, map the exterior pair into the omitted pair's slots in the usual atlas order (16→2p, 17→2p+1); omission 8 is the original support, unchanged. Predeclare departure pair p and carry map 2p→16, 2p+1→17, all retained vertices fixed. This fixes the signs and all seven turn identities before a destination is evaluated. No best-fitting conjugation, basis relabelling, or target-dependent sign flip is allowed.

A raw sector is supported when a Hamiltonian half-turn tour of the induced support realizes that sector as a quarter-turn. A complete frame is a seven-sector mutually anticommuting clique in the OCT-01 atlas (840 sectors, 480 frames). Screen **all nine candidate supports**, not only the desired old and new two. Frame counts and raw counts are derived from actual graph edges. The centre is supplied as a conditioning assumption; another centre or a support not composed of its pairs was not searched.

A support move is accepted at a terminal graph only if the sole complete frame among all nine supports is the exact carried frame on the designated arriving support. Classify whole-host endpoints by exact unlabelled graph isomorphism as well as support movement. A relabelled but isomorphic host is kept in the archive, not counted as genuine topology-changing relocation.

## 2. Matched corridor and edit budget

Choose six archived exact-frame hosts: three frame-214 originals S,R,T and three different-frame roots 223,258,210 (see roots08.txt). For each root and each of eight departing pairs sample 24 distinct exterior attachments at each of 3,4,5,6 occupied exterior edge orbits, without replacement within that root/departure/density cell. Fixed RNG seed 202612280807. There are 4,608 draws (39 repeated attachment draws rejected).

For every root edge orbit incident to departure p whose carried copy is missing at arrival (16,17), the allowed operation deletes that orbit (two actual edges) and adds its carried copy (two actual edges); all other chords remain. The budget is the number k of missing copies. Keep 1≤k≤4. This is a specified corridor, not an unrestricted search over all balanced replacements, and the transfer direction is prescribed. Total degree and host edge counts are not required to be invariant at individual vertices, but the total edge count and centre symmetry are conserved. Exterior extra chords are retained, hence the arriving induced graph may differ structurally, not simply be a renamed copy.

Evaluate initial and final states for their unique frames and whole-host Hamiltonian half-turn cycles. Keep only matched eligible endpoints and enumerate **every permutation** of the same k orbit replacements. All orders use the same operations, endpoints and cost (2k edges removed and 2k added, or k balanced two-edge orbit replacements). Store all 2^k subset states, including those with no full frame, even those with additional or different frames. Require a whole-host Hamiltonian cycle at every step (explicit half-turn cycle witness). No source history or target frame is forced by the scan; the specified endpoints are then assessed against the predeclared carry map.

Classification:
- **Direct:** every state has exactly one complete frame, and it is the original or inherited arriving frame. One move changes its fixed-centre support. No old support may reappear after the new one is selected.
- **Unpack:** same conditions at full-frame states, but at least one intermediate state has *zero complete frames across all nine supports*. Not just a failure of the chosen readout.
- **Other-frame route:** a full frame not meeting the exact carried, unique requirement intervenes. This is not evidence of identity-preserving transport and is not discarded.
- Non-Hamiltonian or backtracking routes would be flagged separately.

## 3. Census

| Screening stage | Count |
|---|---:|
| Sampled exterior attachments | 4,608 |
| Within 1–4 edit budget | 2,591 |
| Eligible initial unique full-frame Hamiltonian hosts | 2,484 |
| Eligible final uniquely carried Hamiltonian hosts | 917 |
| Whole-host endpoints nonisomorphic | 789 |
| Whole-host endpoints isomorphic | 128 |
| Distinct subset cells (counted per corridor) | 10,724 |
| Ordered paths evaluated | 13,758 |

Every retained subset cell was whole-host Hamiltonian; all explicit cycles and centre invariance were independently checked. The 10,724 cells include 1,169 old full-frame states, 1,320 new full-frame states, 8,194 zero-frame states and 41 other/multiple-frame states. The 13,758 paths include 58 direct, 13,555 unpacking and 145 other-frame orders. Counts are per selected endpoint corridor, not independent sample estimates of a natural probability.

| Corridor type | All 917 | Nonisomorphic 789 |
|---|---:|---:|
| Direct only | 19 | 15 |
| Both | 11 | 10 |
| Unpack only | **886** | **763** |
| Neither | 1 | 1 |

Thus 25/789 genuine endpoint corridors admit at least one direct order, 773/789 admit an unpacking order. In this specific monotone graph-edit family, 763/789 have no direct order but at least one qualifying unpacking order. This does not exclude an intact alternative outside the tested corridor.

Genuine endpoints by budget:

| Budget k | Genuine endpoints | Direct only | Both | Unpack only | Neither |
|---|---:|---:|---:|---:|---:|
| 1 | 6 | 6 | 0 | 0 | 0 |
| 2 | 92 | 6 | 7 | 79 | 0 |
| 3 | 258 | 3 | 3 | 251 | 1 |
| 4 | 433 | 0 | 0 | 433 | 0 |

Each of the six root hosts has genuine unpack-only examples. The cohort includes three different frame IDs besides the original 214. The result is not peculiar to one starting shape.

## 4. Direct one-edit transport (existence witness)

Root 0 mask 55829973947412523, frame 214; departure pair p=2 (4,5); exterior attachment mask 3162. Delete (2,4),(3,5); add (2,16),(3,17). The unique old frame on vertices 0–15 becomes the unique carried frame on the support excluding (4,5). The full 18-vertex hosts have different degree histograms, so they are not isomorphic. The arriving support has 50 edges rather than 48, so it is not a mere copy. All seven original turn identities are recovered under the specified carry map. Both graphs are Hamiltonian.

## 5. The six-axis no-frame mediator (unpack-only witness)

Root 2 mask 1661571531305479, unique frame 214, departure p=0 (0,1), exterior mask 51237. Move the role of pair (0,1) to (16,17), with the fourteen other support vertices fixed.

| Step | Remove | Add | Full frame on any support | Inherited raw axes on old / new support |
|---|---|---|---|---|
| 0 | — | — | Original support only, frame 214 | 7 / 6 |
| 1 | (0,3),(1,2) | (2,17),(3,16) | **None on any of the nine** | **6 / 6 (same six)** |
| 2 | (0,4),(1,5) | (4,16),(5,17) | New support only, carried frame 214 | 5 / 7 |

At step 1 both supports admit sectors (53,188,335,466,483,624) in the predeclared carry coordinates. They are six mutually anticommuting sectors of the seven-axis frame; only sector 781 is missing on both. Inherited-support masks are 127/63 → 63/63 → 55/127. The raw sector counts on the old and new induced graphs are 124/114 → 116/122 → 85/140. All other supports were scanned as well, with zero complete frame at the midpoint. Six axes survive as a partial compatibility structure under the carry map; they are not claimed to be six independent particles or an already complete algebra. The same six can be tracked through the old support up to step 1 and through the arriving support from step 1, with simultaneous overlap on both.

The *exact same* whole-host Hamiltonian cycle exists at all three states:
`0 2 4 6 8 12 10 17 14 1 3 5 7 9 13 11 16 15` (then closes to 0).
The whole-host endpoints have distinct degree distributions and hence genuinely different topology. Both possible edit orders have a no-frame intermediate; the no-frame state cannot be removed by merely reversing these two edits. We never require the whole graph to break or disconnect.

For each qualifying unpacking order, we also tested whether some subset of inherited turns can be supported throughout on the old support before a no-frame midpoint, on both supports at that midpoint, and on the new support after it. Among genuine endpoints, 9,226 ordered paths have such a nonempty simultaneous overlap at a no-frame intermediate (1,2,3,4,5,6 retained axes counts 2,906 / 3,819 / 1,802 / 648 / 50 / 1). Another 2,709 genuine unpacking paths lack that tested simultaneous-overlap witness; do not assume a carrier in those cases. The overlap is a graph admissibility statement about the carried operations, not a dynamical proof of information transfer.

## 6. Exact matched-order comparison

Root 2 same mask, departure p=5 (10,11), exterior mask 4774. Two prescribed orbit edits:
- A: remove (2,11),(3,10), add (2,17),(3,16).
- B: remove (4,10),(5,11), add (4,16),(5,17).

Route A→B: unique full frame old → new → new. Route B→A: old → **no complete frame anywhere** → new. The full host graph and inherited frame at the start and finish are literally identical between routes, and each route costs exactly two balanced orbit replacements. Both endpoints are nonisomorphic to one another. Both routes have the same whole-host Hamiltonian cycle at every state. In route B→A five of the inherited turns have the stronger same-state overlap witness at the no-frame midpoint. This compares temporal order without different endpoints, edge counts, or edit budgets. It also shows that intermediate absence of a full frame need not imply inability to move.

## 7. Independent verification

- Reconstruct all 10,724 cells from the recorded actual orbit edits, verify whole-host Hamiltonian certificates and centre symmetry, check all 13,758 ordered paths and exact whole-host isomorphism classification.
- Export all 96,516 support observations as 65,634 distinct (induced graph, inherited frame) queries, across 65,535 distinct induced graph masks.
- Independently verify every query using a second C++ **sector-by-sector orbit-path** algorithm, rather than half-tour enumeration. For a candidate P, P²=Z, four 4-cycles partition the support. An edge is eligible when both itself and its P-transform exist (Z gives the remaining powers). A path 0→a→b→c→P(0) choosing a,b,c from the other three distinct P-orbits exists iff a compatible Hamiltonian quarter-turn tour exists: concatenate all four translated quarters. This directly tests each of the 840 sectors, constructs the raw set, verifies full-frame IDs and the seven carried-axis bits independently for every query.
- Python half-tour enumeration independently verifies all nine supports for nine distinct states of the three illustrative witnesses (81 support scans).
- Results and exact witnesses are in analysis08.json and overlap08.json. The full screen includes rejected endpoint candidates; no claims about paths for those endpoints.

## 8. Interpretation and next tests

The mathematical object under this test is the selected full frame, not a rigid set of vertices. Its prescribed carry can move to a different actual support and retain all seven operations at the end. A nonpersistent full-frame state is not automatically a useless transition. Partial admissible turns in the six-axis mediator are a quantitatively testable intermediary. This is the cleanest bridge yet from Barz's suggestion that transient structures might contribute to motion.

Still imposed: existing exact roots, fixed global centre, exterior attachment distribution, known support replacement, monotone transfer direction, raw-sector comparator and minimum endpoint tests. Some genuine endpoints permit direct transport, so unpacking is not universally necessary. We have not shown unassisted proposal dynamics locate these routes, transport over many fresh supports, an incoming trigger or force, or that a physical virtual particle is represented. The observer/readout and coupled receiver record have not been transported in this 18-vertex probe.

Next test: remove the prescribed direction or test a repeated relocation through multiple exterior pairs with the same carry and without targeting the final frame. Then attach the OCT-05/07 receiver architecture and verify record preservation by actual crossing-edge loop closure from a fixed reference. Keep zero-frame intermediates as an allowed class and test ablation against matched direct and unrestricted controls.

## 9. Reproduce

From the extracted archive, Python 3 standard library and C++17:
```sh
g++ -O3 -std=c++17 transport08.cpp -o transport08
./transport08
python analyze08.py
python verify08.py
g++ -O3 -std=c++17 verify_sectors08.cpp -o verify_sectors08
./verify_sectors08
```
Included: exact input roots and atlas, screen, cells, orders, selected witnesses, independent check inputs and outputs. The current result is a conditioned finite graph experiment, **not** a claim about physical particles, spin, charge, virtual particles, or quantum fields.

## Animation replay

`EHF - Six axes survive the handoff.mp4` (68 seconds, silent) depicts the exact root-2 six-axis mediator from section 5. The 18 vertex positions are fixed recording coordinates; gold nodes are departing roles 0,1 and purple nodes arriving roles 16,17. Green node rims identify the unique complete frame support when present. Cyan edges and the moving white dot trace the same certified whole-host Hamiltonian cycle at each state, not a physical signal or moving particle. Dashed red chords are the two just-removed edges; green chords are the two just-added edges. In the midpoint split view, hollow nodes are omitted from the respective induced support and incident edges are not drawn. The seven axis chips use frame-214 sector IDs; six shared chips are exactly the same on both supports under the predeclared carry map, even though all nine candidate supports lack a complete frame. The second, explicitly distinguished corridor from section 6 shows how switching the edit order changes whether the inherited frame temporarily disappears while the literal terminal host is identical. The summary uses the complete matched-corridor census.

Renderer `animate_oct08.py` reconstructs the actual graph edges from the replay records, independently rescans all nine supports per state using the Python Hamiltonian-tour check, asserts the carry masks, exact edge changes and whole-host cycle, and confirms nonisomorphic host endpoints. Reproduce with Pillow and FFmpeg using `python animate_oct08.py`; `--preview` renders key frames.
