# EHF OCT-04 — Complete erasure of the stabilizer ledger

**Date:** 28 December 2026 (AEST)  
**Status:** exact finite history-indistinguishability witness and complete four-bit stabilizer saturation on one explicit graph. Conditioned graph model, not a physical memory or information-theory claim beyond the stated observable.

## Question

OCT-03 established a binary eight-bit comparison ledger for a sequence of opposite-frame switches. XOR the bit corresponding to each antipodal reference pair. The selected frame is conjugation by the resulting mask; it returns to its original frame iff the mask lies in a 16-element affine stabilizer. However, that is not yet evidence of a memory observable. Can the *entire final graph*, with all vertex identities and edges available, tell two histories with different stabilizer masks apart?

The decisive test is not merely two equal raw counts or two isomorphic graphs. It is identical labelled initial and final graphs, identical selected frames, and matched edit counts, while the reference ledgers differ. Such a witness rules out every readout that depends only on the terminal graph, even with the initial graph and number of edits supplied.

## 1. Audit the archived paths first

Take the union of all OCT-03 successful recorded opposite-switch histories. Vertices are the full graph edge masks and edges are actual verified one-orbit replacements, labelled by the unique comparison reference pair. There are 568 distinct graph states, 625 undirected recorded transitions, three connected components, and 60 independent fundamental cycles. A spanning-tree XOR potential finds one nonzero ledger cycle (weight four). This is a real loop in graph space, not just frame space.

A bounded search of simple paths through this recorded graph yields two equal-length, three-switch paths between the same initial and terminal labelled graphs:
- A: references 6,6,5; frames 222→214→222→270; ledger 32.
- B: references 6,7,0; frames 222→214→211→270; ledger 193.
- Difference: 32 XOR 193 = 225, a weight-four stabilizer mask.
- Both paths are pairwise nonisomorphic along their individual histories; the four different interior states are nonisomorphic to one another. The full terminal edge set is literally identical, not merely isomorphic.

This already falsifies a uniquely graph-readable full ledger in the tested model.

## 2. One-neighbour expansion, with no target ledger

Enumerate all 768 possible nonantipodal orbit replacements from each of the 568 archived states. Admit candidate states only when there is exactly one selected fixed-centre frame and it is one of the eight opposite-frame neighbours of the current frame (same projected matching group). This is the stipulated comparator-conditioned move rule from OCT-03, not unconditioned EHF dynamics. No ledger target, reference identity, or particular endpoint is used in admitting states.

Primary exact C++ enumeration:
- 436,224 proposals, 376,935 distinct candidate graph scans (including the seeds).
- 4,569 accepted directed seed-to-candidate moves.
- One-hop expanded state set: 3,302 distinct labelled 48-edge Hamiltonian graphs.
- Induce **all** legal opposite-switch edges between these states, not merely the seed-generated edges: 5,541 undirected transitions.

Each vertex has a fixed-centre Hamiltonian tour; the frame selector is re-evaluated by exact half-tour enumeration. Independent Python half-tour DFS and exact graph-automorphism enumeration agree for all 3,302 states: every host has automorphism group {I,Z}, hence exactly one centre/frame pair even if the supplied centre is forgotten. All induced edges independently enumerated from the stored vertex set and exact mask/two-edge condition; all labels independently reconstructed by one-pair frame conjugation. The negative candidates have not all been independently rescanned. This is a bounded one-hop induced graph, not a complete connected component of the global graph space.

### Loop image

Choose a spanning tree in each connected component and take an XOR potential along its edges. For a non-tree edge a→b with reference k, the closed-loop mask is potential(a) XOR 2^k XOR potential(b). The span of these masks over F2 is exactly the ledger image of closed walks in that induced component, since every closed walk is a sum of fundamental cycles. All such masks must fix the original selected frame.

| Expanded component | States | Edges | Independent cycles | Ledger image rank | Reachable closed ledger values |
|---|---:|---:|---:|---:|---:|
|A|1,826|3,019|1,194|4|16|
|B|1,307|2,256|950|2|4|
|C|169|266|98|0|1|

Component A realizes the **entire** affine stabilizer. B and C have lower observed rank within the bounded search. No conclusion that they cannot grow to a higher rank outside it.

Among the induced states, 494 nonzero-ledger two-step path collisions are found (counting unordered endpoints and unordered pairs of two-step paths; the same four-cycle may be counted from its two opposite endpoint pairs). This is stronger than the archived three-step witness. No one-step collision is possible: for any fixed start and finish graph the chosen frame pair determines a unique reference. Two is thus the shortest possible equal-length collision.

## 3. Four independent diamonds at one graph

The crucial result is more than component connectivity. One explicit base graph (mask 55829973947412523, selected frame 214, 157 raw sectors) supports four independent nonzero-ledger diamonds, each using two alternate two-switch paths from the same base to the same terminal graph. All four graphs within each diamond are pairwise nonisomorphic. These are genuine rewires, not relabellings or immediate backtracking.

| Diamond | Route A reference pairs | Route B reference pairs | A XOR B ledger | A/B common terminal frame |
|---:|---|---|---:|---:|
|1|5,7|0,6|225|259|
|2|0,1|5,2|39|215|
|3|0,6|4,2|85|259|
|4|5,3|0,4|57|271|

The two equal-length paths in a diamond begin and finish at identical labelled graphs, retaining the same unique selected frame at that finish. Their differing ledgers are exactly the listed mask. Each move is two graph-edge removals and two additions exchanged under the shared half-turn. For example diamond 1 proceeds through frames 214→262→259 versus 214→267→259, with references 5,7 versus 0,6. Their ledgers are 160 versus 65; the difference is 225.

The four differences are linearly independent over F2. Their XOR span gives exactly the complete 16-member affine stabilizer of the reference frame: {0,30,39,57,75,85,108,114,141,147,170,180,198,216,225,255}.

The same base also has a zero-ledger diamond with references 0,0 on both paths. All its four graphs are pairwise nonisomorphic. Its closed four-switch loop is a genuine loop, not an immediate inverse move.

### All 16 invisible ledgers at equal elapsed length

A diamond gives a closed four-switch route by taking A forward and B backward. Its ledger is the XOR difference. For each of four successive slots, choose either the zero-ledger diamond's closed route or the corresponding independent nonzero diamond's closed route. Reverse the orientation of a loop, when needed, to ensure the first edge is not the inverse of the previous loop's last edge. Orientation does not alter XOR.

This constructs 16 histories, each of **exactly 16 switches**:
- Identical labelled initial graph and literally identical labelled final graph (same 16 roles and all 48 edges).
- Identical unique selected frame 214, same projected matching group, same centre and identical 157 raw sectors.
- No immediate inverse rewire anywhere in any history; every adjacent graph pair is nonisomorphic.
- All 16 possible stabilizer ledger masks realized exactly once.

The four-loop construction is a designed control, not a random-walk frequency claim. The repeated base graph at the end of each four-switch loop is intentional, and serves to match the count and endpoint; we do not assert no repeated graph along the full 16-step histories.

All 256 steps in these 16 histories and all six steps in the archived matched routes were independently replayed. At each step both antipodal signed-unit pointed multiplication tables satisfy the opposite-product relation at the reference. The verifier checks exact graph masks, chosen frames, reference/conjugation, timing as number of switches, absence of immediate inverse edits, and genuine adjacency.

## 4. What this does and does not prove

This is an exact impossibility result for terminal-graph readout of the **stabilizer part** of the carried reference ledger. Even giving an observer the labelled initial graph, the labelled final graph, the entire selected frame, and elapsed switch count cannot distinguish the 16 constructed histories. A deterministic terminal readout can be correct at most once on these equally presented alternatives; with a uniform prior across these controls, the best success probability is 1/16 (four bits of unresolved stabilizer information). This is not a claim of a stochastic prior under ordinary EHF rules.

It does not say that all histories or all information vanish: the selected frame determines the ledger coset modulo its affine stabilizer, relative to a known initial frame. It also does not prove that a separate receiver or additional persistent structural record cannot retain the invisible choices. In fact that is the next natural question: can a graph-side receiver retain the missing ledger without merely injecting it externally? The comparison with BRIDGE-08 is precise at the level of endpoint indistinguishability, but no quantum/nonlocal or physical gauge claim follows.

## Reproduction

Python 3 standard library and C++17. The archive preserves the actual OCT-03 trajectory input, atlas, graph scanner, independent verifiers, all expanded state masks, induced edges, explicit witness graphs, and 16 constructed matched histories.

```sh
python archived04.py
# archived_masks04.txt is supplied; generated by collecting unique mask/frame pairs
# from walks03.jsonl, sorted by integer mask, first line state count.
g++ -O3 -std=c++17 expand04.cpp -o expand04
./expand04
python analyze04.py
python verify04.py
```

The graph masks encode 56 possible nonantipodal edge orbits in lexicographic order. All finite results are conditioned on the same model and 568 archived roots. No proof of global state-space coverage or native particle dynamics.

### Animation

**EHF - Sixteen histories one ending.mp4** (63 seconds) shows the exact first basis diamond at the common base, frame 214. Two genuine two-switch routes use references 5,7 versus 0,6 and finish at the identical graph, frame 259, 155 raw sectors; their ledger masks are 160 and 65. It then shows the four independent loop masks 225, 39, 85, 57 and a genuine zero loop option, replays two of the actual sixteen-switch histories at accelerated speed, and reveals all sixteen verified final masks alongside the one common terminal graph. The gold squares mark the carried comparison ledger, **not** observable graph fields. The renderer checks both paths and all stored equal-length returns. Run `python animate_oct04.py` with Pillow and FFmpeg installed.
