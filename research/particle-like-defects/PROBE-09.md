# Defect probe 09: a snapshot can lose kink identity; some movies do too

**Animation:** [Same movie, different histories (MP4)](https://github.com/barzfen/emergent-horizon-framework/releases/download/particle-defect-animations-v1/probe-09-same-movie-different-histories.mp4).

https://github.com/user-attachments/assets/5eb9cf4b-4187-45ae-a950-864c710ad4d5

**Status:** Exact reachability and observation test for the two fixed-ring preparations in [Probe 08](PROBE-08.md). No quantum model or hardware run is involved.

## What is tracked

Use the same 28-site ring, eight alternating runs and compact footprint at most nine. Keep only transitions for which the two designated candidates remain compact and no overlapping third candidate qualifies. The accepted four-slot reversals preserve the cyclic order of runs. Run indices follow that order for scoring; the observer is not given those indices. All results are restricted to this clean sector with known starting assignment, not to arbitrary tracks that can lose and reacquire candidates.

## What one snapshot cannot tell

| Preparation | Reachable clean run vectors | Internal triples visited by each pair | Fewest moves to swap the internal triples | Fewest moves to return to the same whole unmarked ring with the roles swapped |
| --- | ---: | ---: | ---: | ---: |
| Near | 96 | 14 (same set) | 7 | 13 |
| Far | 220 | 18 (same set) | 27 | 30 |

The last endpoint is the initial run vector rotated by four run indices. It represents the same unmarked ring even if clockwise order is known, but the original pair A now has B's entire environment, and vice versa. This rules out any distinguishing **instantaneous rotation-equivariant label** that is supposed to remain attached to each pair along all these paths. It does not rule out a static descriptor that predicts some outcomes while changing as the pair moves.

For the near seed, the 13 offsets are `8,13,10,7,12,6,5,10,22,4,3,8,27` (zero-based, re-anchor to the beginning of run 0 before every reversal). The endpoint is `(3,4,2,2,10,2,2,3)`.

## Can a movie resolve it?

Compare two evolving copies that start in the same known lifted state. Keep a pair of paths only if they give the same observation after **every** update, including an update that held because the sampled slot did not produce a legal change. A breadth-first search in the product graph tests all compatible paths. A frame has one of these definitions:

- **Oriented whole ring:** discard rotation, but preserve clockwise order. No cycle origin or marker is needed.
- **Unoriented whole ring:** discard rotation and independently identify a frame with its mirror.
- **Widths only:** keep the unordered pair of footprint widths.

**Oriented whole-ring movies:** For both starting preparations, with either one attempt or one successful reversal per update, all reachable compatible product states were diagonal (96 or 220). Thus oriented whole-ring snapshots after every update determined the lifted run state, given the start and the clean-sector restriction. This does not infer an absolute vertex label or a new species.

**Unoriented whole-ring movies with attempted moves:** The near preparation has two seven-tick histories with the same entire movie, but endpoints related by the four-run rotation, with the original kinks exchanging roles:

| History | Update slots (hold means no change) | Endpoint |
| --- | --- | --- |
| A | 17, 26, 19, 20, 26, 19, 8 | (6,4,2,2,6,3,3,2) |
| B | hold, 8, 13, 12, 6, 11, 8 | (6,3,3,2,6,4,2,2) |

The far preparation has an 18-tick witness of the same kind. There is also a shorter mirror-only ambiguity in the near case: one bridge reversal at slot 17 and one hold are already the same frame if mirror images are identified. No role-swapped endpoint was found with the unoriented whole-ring movie when every recorded update is stipulated to be a successful reversal in these clean components. This narrower absence is not a general uniqueness claim. With widths only, ambiguities can occur even under the successful-only clock (far seed).

The script replays indistinguishable paths using literal bit reversals and checks frame equality independently of the run-vector projection.

## Interpretation and next control

There is a difference between a permanent species label and a record that lets an observer follow an object. Even the entire instantaneous state is insufficient for the former here. The latter is possible with oriented, sufficiently frequent observations on this restricted benchmark, but can fail in an otherwise complete movie if orientation is discarded and unsuccessful attempts remain in the clock. The prediction concerns a specifically defined readout, not hidden particle properties.

Next: drop frames at known intervals or use bounded local views while preserving orientation. Measure how much of the tracking result survives those losses and whether a small local marker helps. No QPU is needed for this classical comparison.

## Reproduce

```sh
node research/particle-like-defects/probe09.js
```
