# EHF OCT-06 — False records and the need for coherent local repair

**Date:** 28 December 2026 (AEST)  
**Status:** exact finite stress census; matched conditioned stochastic trajectory comparison; independently verified failure and sufficient repair rule. Not a spontaneous EHF memory, particle or physical error-correction claim.

## Question

OCT-05 retained the stabilizer ledger using a source, fixed receiver and fixed reference patch joined by three signed pair matchings. A closed comparison restored the last unlabelled bit. What happens if the receiver or reference patch is also allowed to rewire, or the interface suffers a fault? Can the stored record change even when the source has not moved?

Start from the exact OCT-05 three-patch host, with all interiors frame 214. The source remains completely fixed. The interior graphs are the same stored 16-role/48-edge hosts S,R,T. The three interfaces are perfect matchings of corresponding opposite pairs. Write masks (m_SR,m_ST,m_RT). A bit is the cycle type of the six roles in a reference triple. Its carried-coordinate value is

    L = m_SR XOR m_ST XOR m_RT.

The closed six-role connectivity gives two triangles for bit zero and one six-cycle for bit one. Neither this identity nor the decoder presumes absolute orientation of an individual pair.

All edits below preserve the shared half-turn and edge counts. This is a wider stress ensemble than the protected mechanism, but not every conceivable graph change or ordinary unconditioned EHF growth.

## 1. Removing interior protection

At both R and T, enumerate all 768 balanced nonantipodal two-edge orbit replacements, regardless of resulting algebra. Recompute the entire local raw Hamiltonian turn census and selected frame. Every one of the 1,536 perturbed interiors retains a fixed-centre Hamiltonian tour, and the complete 48-vertex/192-edge graph has a certified full Hamiltonian cycle before repair, even where the algebra is lost.

| Result of one interior edit | Receiver | Reference |
|---|---:|---:|
| No full frame | 654 | 631 |
| Multiple complete frames | 26 | 26 |
| Unique frame, different quotient | 12 | 7 |
| Unique same frame | 61 | 93 |
| Unique opposite frame in same quotient | 7 | 8 |
| Unique different same-family frame in same quotient | 8 | 3 |
| Total | 768 | 768 |

Only 180 of 1,536 endpoints retain a unique frame in the same quotient and thus can be aligned via the original diagonal pair-matching interface family. The unprotected first-step result is not encouraging for spontaneous persistence: 1,285 lose every frame, another 52 become ambiguous, and 19 unique frames are not alignable through this interface. An independent exact C++ half-tour scan reproduces all 1,536 raw-sector and frame counts.

## 2. The previously hidden repair ambiguity

At any patch, changing its frame affects the two incident comparisons. For each, choose a compatible matching at minimum number of pair toggles from the actual current matching. No hidden source ledger is supplied.

By the affine stabilizer code from OCT-03:
- Same frame: zero toggles, the unique minimum.
- Opposite frame in the same quotient: one toggle, the unique minimum.
- Different frame in the **same parity family**: two toggles, **four** equally near compatible masks. There are 28 weight-two masks distributed over seven nontrivial even cosets, four per coset.

If both incident interfaces choose the same relative correction d, the closed record is unchanged: L'=L XOR d XOR d=L. This is a coordinated local repair condition, independent of L's actual value. But if independently chosen equally minimal corrections d1,d2 differ, the closed record changes by d1 XOR d2, a nonzero affine stabilizer mask. Every local frame comparison can still be satisfied. Thus local agreement does **not** certify retained history.

Exhaust all minimum repair combinations at both legs for all 180 eligible interior endpoints and all sixteen starting stabilizer records.

| Interior outcome | Joint minimum reply combinations | Record retained | Record changed |
|---|---:|---:|---:|
| Same frame (154) | 2,464 | 2,464 | 0 |
| Opposite frame (15) | 240 | 240 | 0 |
| Different same-family frame (11) | 2,816 | 704 | 2,112 |

When the two choices among four equal nearest repairs are independent and uniform, only 1/4 preserve the original closed record. The other 3/4 produce a false stabilizer residue while the source stays fixed. This probability refers to the specified equal-minimum choice policy, not native dynamics. The certificate set covers every resulting full host (3,984 distinct coupled states within this cohort).

### Explicit false record, with all interiors returning

Receiver graph mask 1598916548391435 → 1598916548387371 changes frame 214→218 under one actual paired replacement. The source and third reference do not change. From matching masks (0,0,0), both incident legs have the same four relative minimum correction choices {5,34,80,136}. Choosing 5 on S–R and 34 on R–T yields (5,0,34), with record 39. Both leg comparisons agree and the third unchanged leg remains aligned.

Now reverse the receiver interior edit to restore the **exact original receiver graph** and choose a common relative minimum correction 5 at both legs. Matching masks become (0,0,39). All three original interiors and frame 214 return, all comparisons are aligned, and the record is still 39 rather than 0. The source has not moved even once. The full terminal 48-vertex graph is nonisomorphic to the original, and the calibrated label-blind cycle readout detects this false record. All intermediate graphs have explicit Hamiltonian certificates. The reversed interior edit is a deliberate stress control, not a transport witness.

## 3. Interface faults: one is correctable, two can be ambiguous

Hold all interiors fixed at frame 214. Select one of the three interfaces and corrupt its matching at either one or two distinct opposite-pair positions; start from each of the sixteen valid closed records.

| Fault | Error events | Nearest repair choices per event | Total nearest options | Restores original | False record |
|---|---:|---:|---:|---:|---:|
| One pair toggle | 384 | 1 | 384 | 384 | 0 |
| Two pair toggles | 1,344 | 4 | 5,376 | 1,344 | 4,032 |

The result follows from minimum distance four of the affine stabilizer: uniquely correct all isolated single-pair flips, but a two-pair fault is equidistant from four valid matchings. Local alignment alone cannot choose the original. Example: initial (0,0,0), damage S–R at pairs 0 and 1, giving (3,0,0). Nearest S–R masks are {0,39,75,147}; choosing 39 creates record 39 with no source or receiver interior edit. This is a mathematical error-correcting-code analogy with an explicit graph realization. It is not proof of an error-correcting native law.

Every repaired state and every damaged intermediate has a full Hamiltonian cycle certificate. Combined with all 1,536 interior perturbations, the pre-repair cohort covers 2,928 distinct full graph states.

## 4. Repeated stress: paired vs independent repair

Keep source S fixed throughout. At each step choose receiver or reference at random, propose a random balanced orbit replacement, and reject it unless the endpoint has a unique frame in the original quotient. Cap attempts at 128 per step. This is route-blind relative to the record but **frame-conditioned**, so not an unfiltered survival experiment. Both arms replay precisely the same accepted interior trajectories (48 seeded runs ×12 steps). Starting record is zero.

- Independent minimum repair: choose independently among equally near corrections for the two incident matchings.
- Paired minimum repair: pick one relative correction and use it on both incident interfaces. This does not use the hidden ledger, the desired loop residue, or a target source history. It does require coordination of the local reply.

| Measure | Result |
|---|---:|
| Completed interior horizons | 48/48 |
| Interior proposals | 5,995 |
| Accepted steps | 576 |
| Ambiguous minimum-repair steps | 44 |
| Independent repair record-changing steps | 37 |
| Independent arm runs ever giving a false record | 24/48 |
| Independent arm runs finishing with a false record | 23/48 |
| Coordinated arm record-changing steps | 0/576 |
| Coordinated arm ever/final false records | 0/48 |

Both arms always restore all three frame comparisons on every accepted step. Source stationary throughout. The record difference is specifically caused by inconsistent relative repairs, not by successful delivery of a source signal. The coordinated correction can retain the closed record without reading it, but the common-choice rule is added by us. The archive includes 880 distinct stable or pre-reply coupled states in this trajectory sample, all with explicit Hamiltonian cycles.

Independent verification: 8,256 full-graph Hamiltonian certificate entries across the repaired census, damaged/pre-repair census and trajectory cohort (counting entries per cohort, not necessarily distinct across cohorts). Reconstruct actual crossing permutations and minimum matching candidates independently, reproduce every aggregate outcome and fault result, and replay all 576 paired trajectories. Exact unlabelled isomorphism test verifies the false-record terminal host differs from the initial host despite identical all-patch interiors.

## Interpretation and next probe

OCT-05 shows a sufficient relational receiver. OCT-06 shows why that alone is not enough for robust memory: the same comparison agreement can hide different compatible records. The major mathematical distinction is between single-switch unique repair and same-family ambiguous repair. Closing a comparison makes a residue readable; it does not guarantee the residue is truthful.

Coordinating both incident relative repairs protects the loop residue without retrieving the old record. A next question is whether actual local graph move restrictions can force those compatible replies to coordinate, rather than imposing a shared-choice rule. Another independent direction is the particle-like support mobility test: can a whole frame move through the host while keeping the appropriate comparison record?

These are finite, conditioned graph and code results. No charge, gauge field, spin, quantum measurement, actual particle, or ordinary dynamical law is established.

## Reproduce

Python 3 standard library and C++17. Run from the extracted archive:
```sh
python stress06.py
python walk06.py
python return06.py
g++ -O3 -std=c++17 scan06.cpp -o scan06
./scan06
python verify06.py
```
Included: all OCT-05 source/receiver/reference input data needed by the scripts, signed frame catalogue, independent raw scanner, stress rows, full graph Hamiltonian certificates and false-record witness.

## Animation replay

`EHF - A false record from a stationary source.mp4` compares the archived false-record witness with an alternative coordinated minimum-repair replay. Both hold source and reference interiors fixed. Receiver removes edges (0,14),(1,15), adds (0,7),(1,6), then exactly reverses that edit. Independent matching path (SR,ST,RT): (0,0,0) → (5,0,34) → (0,0,39); coordinated: (0,0,0) → (5,0,5) → (0,0,0). Intermediate mismatched states are shown explicitly. Final pair-zero crossing edges form one six-cycle versus two triangles, respectively. Both paths' five displayed graph states are certified Hamiltonian and every completed reply is verified minimum and compatible; the source never changes. Patch-level lines denote matching masks, not individual host edges. The renderer traces actual crossing cycles and displays pair bits in index order 0–7. The 23/48 versus 0/48 panel reports the matched trajectory cohort, not probabilities inferred from the selected witness.

Reproduce the silent 62-second clip with Pillow and FFmpeg: `python animate_oct06.py` (or `--preview` for representative frames).
