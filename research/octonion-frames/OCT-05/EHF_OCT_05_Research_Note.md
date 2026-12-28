# EHF OCT-05 — Closing the receiver comparison loop

**Date:** 28 December 2026 (AEST)  
**Status:** exact finite comparison receiver construction, independently reproduced on 1,202 source switches; full-graph Hamiltonian certificates and unlabelled terminal readout. Not a natural unconditioned EHF receiver, physical field or quantum memory.

## Question

OCT-04 showed that all sixteen stabilizer ledger values can occur after sixteen switches with the identical entire source graph and selected frame. Could an actual additional graph structure retain the missing four bits without receiving the hidden ledger or reference labels as a direct input?

We test a supplied comparison mechanism, rather than presume the graph will make receiver edits on its own.

## 1. Source and fixed receiver with one signed matching

Use the OCT-04 common base host S (16 roles, 48 edges, unique frame 214, mask 55829973947412523). Choose a different fixed receiver host R with the same unique frame, and different internal degree histogram (mask 1598916548391435). No initial source frame template is hidden in a later update: the receiver's actual induced graph retains its own frame, and both are obtained by the raw Hamiltonian turn comparator from OCT-02. The source and receiver patch partition and their fixed-centre structure are supplied in this experiment.

Join the sixteen source roles to sixteen receiver roles using a perfect matching, one crossing edge per vertex. Within each antipodal pair i there are two possible ways to match: parallel or crossed. The eight crossing choices are represented for computation by a mask m. A parallel pair contributes bit 0 and a crossed pair bit 1. Both representations are actual undirected graph edge sets, not stored variables in an otherwise unchanged graph.

The interface defines a signed permutation D(m) transporting the receiver frame F_R into source coordinates. The matching is compatible iff

    D(m) F_R D(m)^(-1) = F_S .

The comparison rule uses only:
- the current source's selected frame,
- the actual fixed receiver frame,
- the current crossing matching (read from its edges).

After the source switches, examine complete compatible matchings and choose one of minimum graph-edit distance from the present interface. Equivalently inspect the eight candidates that toggle one parallel/crossed pair. The update does **not** use the recorded source ledger, previous source frame, target reference pair, or future route. We compare against the stored ledger only *after* choosing the reply.

### Why one compatible reply is unique

From OCT-03, the 256 possible sign masks are partitioned into 16 frame cosets, each a translate of the 16-member affine stabilizer RM(1,3), whose minimum nonzero Hamming weight is four. An opposite switch changes the coset by exactly one sign position. Given a matching aligned with the old source frame, one of the eight one-pair toggles reaches the new coset. If two did, their masks would differ by a weight-two stabilizing mask, impossible. Thus the nearest compatible matching is unique at distance one, with actual edit cost two crossing-edge replacements (delete two, add two). No patch labels are needed to assign an orientation to either half of a matched pair: the interface itself supplies that relative correspondence.

This is an exact **comparison-conditioned repair rule**. It does not show that unfiltered ordinary EHF edits implement the repair, nor that the source would follow the same trajectories under arbitrary coupling.

## 2. Matched histories and independent check

Replay all 16 actual equal-length OCT-04 source return routes, 256 source switches total. For every step:
- The current matching is mismatched after the source edit (no-repair control).
- Exactly one nearest compatible interface exists among all 16 compatible masks.
- The chosen reply changes exactly two crossing edges.
- The changed bit agrees with the previously hidden comparison reference, when checked retrospectively.

All 16 terminal matching masks equal the 16 different original stabilizer ledgers even though source S returns to the identical graph and R never changes internally. There are 167 distinct (source graph, interface) states including post-source/pre-reply intermediates. Each full 32-vertex graph (112 edges) is Hamiltonian: explicit Hamiltonian cycle witnesses are constructed by splicing source and receiver tours across two matching edges. The common half-turn remains a graph automorphism.

## 3. A crucial limitation: two patches hide one bit

The 16 crossing masks are distinct as labelled graphs. But an observer must not gain information from an arbitrary choice of which antipodal half is labelled positive. An independent exact full-graph isomorphism census, without supplying patch membership or orientation to the isomorphism test, finds eight classes:

    {0,255}, {30,225}, {39,216}, {57,198},
    {75,180}, {85,170}, {108,147}, {114,141}.

Complementary masks are isomorphic: applying the receiver's own shared half-turn exchanges parallel and crossed at every pair. Thus a two-patch graph recovers only eight distinguishable terminal classes, or three binary bits of the four-bit stabilizer ledger under a uniform matched-control prior. This is not a limitation of the labelled matching arithmetic; it is an exact gauge ambiguity of the unlabelled graph.

## 4. Close the comparison loop

Add a third fixed reference patch T, also a 16-role 48-edge Hamiltonian host with the same unique frame and a third distinct internal degree histogram (mask 1661571531305479). Keep fixed parallel signed matchings S–T and R–T. Only the S–R matching is allowed to repair. The source and receiver update remains unchanged; no history ledger is fed to the third patch or its connections.

Each opposite-pair triple now contains six vertices. Its crossing-edge-only subgraph is:
- two disjoint triangles if the S–R matching is parallel (bit 0);
- one six-cycle if the S–R matching is crossed (bit 1).

This is a closed comparison around three patches. Individual parallel/crossed labels depend on pair orientation; the cycle type does not. Flipping the sign convention at one patch changes two adjacent interface descriptions and cannot change their closed product. The new record is actual graph connectivity, not a separate external counter.

All 167 three-patch host and intermediate states (48 vertices, 192 edges) have explicit Hamiltonian cycle certificates by another splice, and collective half-turn symmetry. The two fixed patch interiors and fixed interfaces are untouched. The 16 matched histories finish on 16 **pairwise nonisomorphic complete graphs**. A full 120-pair isomorphism audit confirms this without supplying patch membership, compared with the two-patch audit of another 120 pairs.

### Unlabelled decoder

In all 16 terminal three-patch hosts, iterative degree/neighbour going-to-stability colour refinement resolves 24 structural colour classes, each consisting of exactly one antipodal pair. The classes are consistent across all terminal graphs. From the prepared baseline, remember the eight triples of structural pair colours (S,R,T); this is a reference calibration, not the ledger or a vertex-label table. The decoder examines the induced six-vertex graph for each triple and reads the component size (3 or 6). It does not receive the arbitrary vertex IDs or the hidden reference history.

All sixteen masks decode correctly. Additionally, each terminal graph was independently randomly relabelled ten times; all 160 blinded label-permutation tests recovered the correct mask. Aggregate triangle/six-cycle counts alone would not distinguish the fourteen weight-four masks; the structural baseline distinguishes the eight reference channels.

The exact full-graph isomorphism result proves that the different records are in the graph itself, even for an observer who does not receive the partition or the arbitrary vertex labels. Our explicit decoder does use the prepared baseline's structural triples; we do not assert that such a reference or a patch decomposition emerges under ordinary growth.

## 5. Additional source trajectories

Replay all 946 successful opposite switches from the 96 OCT-03 adaptive/fixed-reference walks, beyond the 16 OCT-04 matched histories. For each of the three original roots choose fixed receiver/reference graphs with the same initial frame and distinct internal degree histograms. No target route or terminal ledger is used. The unique minimum repair succeeds on every switch and preserves the corresponding matching record. Full 32- and 48-vertex Hamiltonian certificates are constructed before and after each receiver reply (1,146 distinct coupled states across these three preparations).

| Source root | Walks | Successful source switches | Distinct coupled states |
|---:|---:|---:|---:|
|480|32|285|181|
|1810|32|306|446|
|7651|32|355|519|
|Total|96|946|1,146|

An independent verifier enumerates the eight actual crossing-edge replacement candidates directly from the current graph interface, rather than the sign-mask minimization, and checks the conjugated frame using the interface permutation. It reproduces all 1,202 replies (256+946), all 2,626 full graph Hamiltonian certificates (334+2,292), all 240 full-graph terminal isomorphism comparisons and 160 relabelled readouts. These are replays of existing source trajectories, not fresh unconditioned growth or dynamics of a coupled system.

## Interpretation

OCT-04 proves the full stabilizer ledger cannot be read from the terminal source graph. OCT-05 shows a sufficient graph-side receiver extension to retain it through a comparison-conditioned repair mechanism:
- The source alone has one terminal graph class for all sixteen histories.
- The source plus matching receiver has eight unlabelled distinguishable classes.
- A closed three-patch interface has all sixteen classes and an explicit label-blind decoder.

The additional closed comparison cancels the orientation-convention ambiguity, rather than postulating a physically absolute sign. This is a precise connection with the earlier loop thesis and a finite graph analogue of cycle comparison. It does **not** prove a Wilson loop, gauge field, charge, physical entanglement or particle model. The comparator and fixed reference architecture are supplied, and the graph does not yet spontaneously write or preserve this record.

The next test is to remove protection of the receiver and reference interfaces and examine whether ordinary legal local choices can stably retain the relative record, or whether the ability depends on engineered repair access. Support mobility and bioctonion complexification remain open.

## Reproduce

Python 3 standard library. Includes the OCT-04 matched routes and expanded state list, OCT-03 held-out trajectory data, the core catalogue/verification helpers and the exact results/certificates.

```sh
python receiver05.py
python verify05.py
python heldout05.py
python verify_heldout05.py
```

The returned graph masks and patch indices are recording coordinates. All edge sets in the actual host are undirected; Hamiltonian splicing certificates and full unlabelled isomorphism checks are independent of drawing layout.

### Animation

**EHF - Closing the comparison loop.mp4** (58 seconds) shows the first actual source switch in the matched all-zero-loop route: source frame 214→267, fixed receiver frame 214, unique crossing matching repair 0→1. It then zooms into the exact six-role crossing subgraph of reference pair 0, showing the two triangles for parallel matching and the six-cycle for crossed matching when the third patch closes the comparison. The dots trace actual connectivity rather than representing particles. The final panel shows the eight complementary two-patch isomorphism classes versus all sixteen nonisomorphic closed three-patch graphs and the independently verified relabelled decodes. Run `python animate_oct05.py` with Pillow and FFmpeg installed; the renderer checks the exact matching reply, subgraph, and full-host Hamiltonian cycle certificates.
