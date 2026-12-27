# QCYC-08 — Reverse growth: keeping versus replacing the split edge

25 December 2026 (Brisbane). Exact finite graph experiment. Follows QCYC-07, where seven nonisomorphic eight-vertex graphs generated Q8, and the chosen real antisymmetric representation gave the quaternion algebra. None of the 77,416 labelled graphs grown from a triangle by the previous mixed insertion protocol were positive.

## Question

Can those seven target structures be reconstructed by reversing the growth steps? Identify a missing operation rather than changing the quaternion selector to fit the growth family.

A growth step chooses an edge ab on any Hamiltonian cycle of the parent, creates a new vertex v and attaches it to a and b. The three previously tested attachment options are endpoints only (E), endpoints plus common neighbours (C), and endpoints plus union of neighbours (U). All old edges were retained. At each reverse step remove a possible newborn v, enumerate every parent edge that is on a parent spanning cycle, and check the three possible newborn neighbourhoods exactly. Vertex labels do not restrict which was born last. At n=3 the only starting graph is the triangle.

## Exact reverse audit

Targets follow the seven QCYC-07 representatives, in their original order. Last-step match counts count (removed vertex, chosen parent edge, rule name) triples, with distinct rule names counted even if their effects coincide. Eligible parent edges require both endpoints to have been joined to the newborn.

| Target | Edges | Hamiltonian cycles | Eligible (vertex, edge) pairs | Exact last-step matches | Minimum last-step attachment edits | Minimum total attachment edits with old edges retained | Minimum split-edge deletions with exact attachments |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1 | 14 | 9 | 14 | 2 | 0 | impossible | 3 |
| 2 | 15 | 9 | 14 | 2 | 0 | 2 | 2 |
| 3 | 15 | 13 | 24 | 0 | 1 | 2 | 4 |
| 4 | 16 | 15 | 24 | 0 | 1 | 2 | impossible |
| 5 | 17 | 33 | 30 | 0 | 1 | 3 | impossible |
| 6 | 18 | 69 | 36 | 0 | 1 | 3 | impossible |
| 7 | 18 | 79 | 30 | 0 | 2 | 4 | impossible |

Attachment edit = one addition or omission relative to an E/C/U newborn-neighbour set, without removing either required endpoint and without altering any pre-existing edge. The minimum total is computed over all valid backwards paths, adding costs. It is not distance to the nearest arbitrary graph.

Five targets fail immediately. Targets 1 and 2 both allow two reverse routes through the last two insertions; these terminate at a six-vertex parent with 6 or 7 edges, respectively, too sparse for that size under original growth (triangle + three insertions at least two edges each = 9). The original 14-edge witness has no construction even if arbitrary newborn-neighbour edits are allowed, provided a split parent edge is always retained and its endpoints both joined to the newborn. This is a stronger obstruction than a simple choice of chord radius. It also follows from the exact dynamic program, which allows every newborn attachment set containing the two endpoints.

## One change: actual edge splitting

Retain the exact E/C/U options. Permit the selected old edge ab either to stay or to be deleted when a-v-b replaces it. Compute neighbourhoods from the parent before deletion. No other edges are deleted, no new phase or tag is inserted, no quaternion test guides a growth step. The reverse test restores ab if absent and checks that the restored edge belonged to a Hamiltonian cycle in that parent. Every resulting graph still has a spanning cycle, since the chosen edge has been replaced by two consecutive edges.

The altered family reaches three of the seven targets. Their exact minimum numbers of edge deletions are 3, 2, 4 respectively. Targets 4–7 are impossible under even this mixed protocol at n=8.

Complete deletion-count histograms for the positive fixed labelled targets (all reverse histories, all three named modes treated separately):
- Target 1: 2,560 at 3 deletions.
- Target 2: 208 at 2, 96 at 3.
- Target 3: 576 at 4.
No histories for other four. These are labelled route/parameter counts, not probabilities; a uniform random growth process may weight them differently. Neither always-retain nor always-delete can reach any target. Mixed retention is necessary within this tested family.

### Exact forward replay: original 14-edge witness

Start triangle on final vertex identities 4, 6, 7. Each row names a concrete split and indicates whether the split edge is removed. Identities are assigned for audit only. All other edges remain. Graph edge counts and legal parent cycles are independently checked on forward replay.

| Newborn | Split edge | Attach mode | Old edge | Total edges |
|---:|---|---|---|---:|
| 0 | 4–7 | E | delete | 4 |
| 5 | 0–4 | U | retain | 8 |
| 3 | 0–4 | E | delete | 9 |
| 2 | 0–3 | E | delete | 10 |
| 1 | 2–3 | U | retain | 14 |

Final graph is isomorphic to the QCYC-07 original host. Under the old-to-new relabelling (2,3,1,4,6,7,5,0), the two spanning cycles become 23146750 and 23456701; their union is exactly the replayed graph. Thus it has precisely the previously audited Q8 turn group under the proposed QCYC-07 selector (which itself is not yet a native dynamical rule). For the second target, an alternate replay changes the third step above to retain; the second target is reached with only two deletions.

## What this means, and does not mean

The absence of positives under the old growth protocol was a structural constraint, not just an insufficient random search. Relaxing which old split edges survive makes three exact positive structures reachable without changing the turn selector or attachment modes. It is worth asking whether a neutral, locally motivated rule for retaining versus replacing old edges generates this result with non-negligible probability.

We have not established a spontaneous emergence rate, a native selection rule, dynamics of signed amplitudes, physical spin, or a physical dimension. The successful histories were reconstructed from known target structures. The new optional deletion protocol is a candidate growth family, not a validated law.

Next: test a predeclared retention/deletion policy across unbiased fresh histories, reporting the full denominator and controls, rather than promoting the reconstructed path as typical.

## Reproduce

Python 3, standard library only. In this directory:

    python verify-qcyc-08.py
    python verify-independent.py

qcyc07-classes.json contains the previous seven exact representative edge sets (and their previous screen metadata).
verification.json records all eligible exact and nearest reverse steps, optimal attachment-edit histories, full deletion histograms, minimum deletion histories, and independently replayed forward trajectories for positive cases. The sentinel 999 in totalMin means no permitted retained-edge construction, not an edit count. In splitDeletionMin, null means impossible.
verify-independent.py independently checks all seven retained-edge minima and deletion histograms with original vertex labels and a different spanning-cycle traversal. independent-check.txt records its successful run.
