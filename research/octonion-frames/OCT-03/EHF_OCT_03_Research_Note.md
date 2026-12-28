# EHF OCT-03 — The two octonion frame families and four-reference closure

**Date:** 28 December 2026 (AEST)  
**Status:** exact fixed-quotient frame theorem and finite census; conditioned repeated-switch experiments independently replayed. No physical claim.

## Question

OCT-02 found that a small graph rewire can replace all seven signed axes while preserving their projected pair matchings. At one antipodal reference pair, the new pointed multiplication is the opposite law: x*y becomes y*x. Can this switch repeat without undoing the last graph edit, and what remains invariant when different reference pairs are used?

## 1. The algebraic skeleton: two families of eight

Fix a shared half-turn Z and eight antipodal pairs. An inverse quarter-turn sector consists of P and ZP with P²=Z. A complete frame consists of seven pairwise anticommuting sectors. Project to the eight pairs: the seven induced involutions are the nonidentity translations of a regular elementary abelian order-eight group.

For each of the 30 labelled regular quotient groups, the census from OCT-01 gives exactly 16 signed frames. A pair relabelling (sign flip) swaps the two roles of any selected antipodal pair and conjugates each sector. This coordinate action is separate from a graph rewire. It can be encoded by an eight-bit sign mask s. The effect on the sign of a turn with projected translation d at pair x is the Boolean derivative s(x)+s(x+d).

### Exact quotient and stabilizer

A sign mask preserves every inverse sector precisely when the derivative s(x)+s(x+d) is independent of x for each d. Since all nonzero translations occur, this holds iff s is affine over the binary translation group. Thus the sign masks fixing the frame are the 16 affine functions on three binary coordinates (the first-order Reed–Muller code RM(1,3)). Their weight distribution is 1 at zero, 14 at four, and 1 at eight.

The 256 sign masks therefore fall into 16 equivalence classes for a given quotient frame, realizing all 16 frames. Each class has an unambiguous parity relative to an initial frame, since all stabilizing masks are even weight. There are eight even and eight odd classes. Flipping one pair moves to an odd-parity neighbour; the eight single-bit masks give distinct cosets (a weight-two difference is not a stabilizer). Thus every frame has eight opposite neighbours, giving the complete bipartite graph K8,8.

Exhaustive independent enumeration (algebra03.py):
- All 30 quotient groups produce this K8,8 structure.
- 480 frames, 3,840 directed one-pair sign-conjugation switches.
- All eight single-pair switches of each frame are exactly the eight disjoint signed frames with the same quotient; the other seven frames share one sector.
- 7,680 opposite signed-unit multiplication tables verified across the two antipodal references for every directed switch.

For the single-pair flip at reference u, the new normalized pointed multiplication is exactly the opposite multiplication at u and its antipode. Sketch: conjugating by the swap of u and −u changes the representative for every imaginary left turn at u by the central sign; for two different imaginary units the output is outside the reference pair and its sign reverses, while identity and squares are unchanged. The new law consequently equals the old law with operands exchanged. The reference is unique up to its antipode because the opposite multiplication determines every left turn and the eight one-pair flips give distinct frames.

This is **coordinate/gauge equivalence of the abstract frames**, not 16 different abstract octonion algebras, a physical chirality claim, or a new dynamical law. The host itself may change nonisomorphically.

## 2. Repeated rewire test

Use the same three fresh 48-edge positive roots (trials 480, 1810, 7651) from OCT-02. They have unique complete frames and a graph-identifiable centre. Graph state contains 16 roles, 48 edges, and Z-invariant nonantipodal edge orbits. Each edit replaces one present two-edge orbit by one absent orbit (768 choices). A raw Hamiltonian half-tour and the selected frame are recomputed at each candidate. An opposite switch requires exactly one new fixed-centre frame and the same quotient with no signed sectors in common. Equivalently, the frame is the one-pair conjugate for a unique reference pair (no target frame or reference label supplied to identify it).

Three policies, 16 seeded runs per root per policy (48 runs per arm), horizon 12 switches:
- Blind: draw one of the 768 moves at random and stop on failure to produce an opposite switch.
- Adaptive: enumerate all eligible opposite switches, excluding every labelled graph previously visited within the run, and choose randomly among these. The reference can change each switch.
- Fixed-reference: same policy for the first move (same seed), then require the first move's reference pair for every further switch, while excluding visited labelled graphs. No initial destination or precomputed trajectory is supplied.

The adaptive/fixed-reference policies are **comparison-conditioned searches**, not spontaneous dynamics. The novelty restriction excludes exact undo and all repeated labelled host graphs within the run; it does not by itself exclude relabellings. Exact isomorphism is audited separately. Choice uses the present frame and inspected candidate graphs, not future route success.

| Policy | Completed 12 / 48 | Switches | Genuine nonisomorphic adjacent edits | Novel unlabelled hosts vs all earlier in run | Full runs with every host novel |
| --- | ---: | ---: | ---: | ---: | ---: |
| Blind | 0 | 0 | 0 | 0 | 0 |
| Adaptive | 43 | 551 | 508 | 482 | 17 |
| Fixed reference | 18 | 395 | 388 | 382 | 15 |

Blind first proposals: 44 lose all frames, 1 gives multiple frames, 3 give a unique non-opposite frame; all 48 rejected proposals independently replayed. This is evidence against readily occurring opposite moves under the blind paired-edit model, not a proof about standard EHF growth.

Adaptive runs visit more than two distinct frames in 46/48; mean distinct frames per run 243/48. Fixed-reference runs visit exactly two frames and alternate between them (including 18 full horizons). Thus a persistent reference restricts access to algebraic frame variety while allowing substantial genuine host variation. Both still preserve the projected quotient.

All 946 successful switches (551+395), 1,090 recorded history states including initial states (568 distinct labelled graphs), independently rescanned using an independent half-tour DFS. Each host has exactly one centre/frame pair: exact graph automorphism group is {I,Z}, raw counts and chosen frame agree. Every transition is an exact balanced pair-orbit swap; opposite multiplication independently checked at both references. All 3,840 candidate moves at five selected decision states independently enumerate the same candidate counts as the primary policy. Exact isomorphism checks, not degree-histogram proxies, distinguish genuine and novel hosts.

## 3. The four-reference closure

For a sequence of opposite-frame switches, XOR the reference-pair bits into a ledger mask s. The final selected frame is exactly conjugation of the initial frame by s. Returning to the initial frame occurs iff s lies in the affine stabilizer (weight zero, four, or eight). This conclusion is algebraic; a return in frame space is not necessarily a return in graph space.

The adaptive trajectories contain 656 frame-return segments of weight zero and 32 frame-return segments with nonzero weight four (counting overlapping segments, not independent trials). Fixed-reference trajectories contain 952 weight-zero segments, with no weight-four segments, as expected.

### Witness: four different references, exact frame returns, host does not

Fresh root 1810, seed 6, adaptive policy, first four moves. All five stored host graphs are pairwise nonisomorphic. Their unique frames and raw sector counts:

| Step | Reference pair for switch | Frame ID | Raw sectors |
| ---: | ---: | ---: | ---: |
| 0 | — | 214 | 138 |
| 1 | 6 | 222 | 141 |
| 2 | 7 | 219 | 138 |
| 3 | 0 | 262 | 130 |
| 4 | 5 | 214 | 130 |

All four reference pairs are distinct. The mask is 2^6+2^7+2^0+2^5=225, weight four, one nonzero affine stabilizer codeword. The exact original seven inverse sectors return, but the underlying graph is different. The four edits are:
1. Remove (9,11),(8,10); add (6,9),(7,8).
2. Remove (6,12),(7,13); add (6,15),(7,14).
3. Remove (0,2),(1,3); add (1,11),(0,10).
4. Remove (1,11),(0,10); add (9,11),(8,10).

A cancelling link in history is not an undo of the full graph. Endpoint graph and reference ledger are distinct objects. A genuine graph move sequence realizes an exact closed frame-space route with nonzero ledger mask. The mask is a chosen comparison record on carried opposite pairs; it is not proved to be observable from the terminal graph or a physical gauge field.

## Next

The natural next probe is to ask whether this frame-space closure can be used as a genuinely graph-readable record, or whether different histories ending at the same entire graph erase it as in earlier BRIDGE-08. Another path is whether graph growth can preserve or change the underlying quotient and whether individual quaternion slices survive transport. Bioctonion complexification and unconditioned EHF growth remain open.

## Reproduce

Python 3 standard library and C++17. The archive carries the OCT-01 atlas constructor, OCT-02 scanner/verifier and all three witness roots.
```sh
python algebra03.py
g++ -O3 -std=c++17 walk03.cpp -o walk03
./walk03 16
python verify03.py
python options03.py
g++ -O3 -std=c++17 blind03.cpp -o blind03
./blind03 16
python verify_blind03.py
```
All graph masks, reference choices, raw counts, and JSON witness graphs are stored. A mask encodes the 56 nonantipodal Z-edge orbits in lexicographic order. Reproduction preserves the given centre and root ensemble. No claim of all-size EHF growth, transport, particle identities, or physical algebra.

### Animation

**EHF - Four references close the frame.mp4** (58 seconds) shows the actual trial 1810 seed 6 four-switch witness, with the algebraic K8,8 frame graph on the left and the exact sixteen-role host on the right. Frame IDs, raw counts, simultaneous rewires, reference pairs and cumulative ledger bits are read from the verified history. The full K8,8 diagram is a diagram of possible algebraic switches, not a claim that every edge is available as a graph move. The final comparison uses the exact original and terminal host graphs. Four reference bits remain set, but the mask 225 is in the stabilizer, so the original frame returns. Run `python animate_oct03.py` with Pillow and FFmpeg installed; the renderer checks the exact host scans, centre, all pairwise nonisomorphisms, every signed-frame conjugation and the ledger closure.
