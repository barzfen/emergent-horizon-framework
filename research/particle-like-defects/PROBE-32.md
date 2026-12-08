# Defect probe 32: legal chord pairs and hidden vertex order

**Animation:** [Same colours, two moves missing (MP4)](https://github.com/barzfen/emergent-horizon-framework/releases/download/particle-defect-animations-v1/probe-32-same-colours-two-moves-missing.mp4).

https://github.com/user-attachments/assets/2178cb72-797c-4ce9-97d4-791e845360a2

**Status:** Graph-based control following [Probe 31](PROBE-31.md), not a derivation from a uniquely specified EHF substrate. Run `node probe32.js`.

## Move generator

Start with 36 labelled vertices in cyclic order. The host is either the complete graph or a cyclic band graph with edges between vertices whose original circular separation is at most the band radius. The active Hamiltonian cycle is a separate object. Each vertex carries a fixed binary decoration, which is read in the active cycle's order. Reversing a segment is a 2-opt rewire: remove the edges at the two ends and add the crossed endpoint pairs. Both new edges must be in the host. Every admissible pair has the same raw proposal weight.

To keep comparison with the motivating experiment, count the four-slot and selected five-slot reversals that pass the existing binary six-run admissibility test. No wall weighting, separate normalised family draw, or quarter multiplier is used. The binary mask and homogeneous growth clock are retained controls, not claimed to emerge from the host. On the fixed host, an accepted reversal leaves both removed edges in the host, so its exact inverse is eligible as well. Sampled accepted steps are checked by literal reversal of the labelled vertex list and matching its binary word to the predicted projection.

For growth, use [Probe 26](PROBE-26.md)'s uniform eligible homogeneous edge insertion. The new vertex inherits the split edge's colour and connects to both endpoints. In the common-neighbour and union variants it also connects to the intersection or union of the endpoints' host neighbour sets, respectively. Existing host edges are not removed. The complete control connects the new vertex to every existing vertex. Host eligibility never receives a kink label or a width limit.

## Frozen graph: the apparent loop is not a microscopic loop

Replay Probe 31's three moves at 36 sites. Band radius four blocks the second move (one required chord spans five original slots). Radius five and six and the complete host allow the complete visible return. But the labelled vertex list does **not** return: slots 8 through 13 contain original vertices `[9,13,8,12,11,10]`, not `[8,9,10,11,12,13]`. All have the correct colours, so the binary observer sees exactly A again. Write the terminal microscopic state as A′.

At band radius five or six, A has six eligible colour-filtered chord pairs but A′ has only four. In particular the length-four reversal at slot 13 and length-five reversal at slot 10 cease to be legal even though the bit word is identical. At radius seven and on the complete host both endpoints have six eligible pairs. This is a concrete loss of the Markov property on binary readout across these preparations: the next visible move probabilities can depend on the hidden vertex arrangement.

On the band-five host the forward microscopic path has jump-clock probability `1/6³ = 1/216`. Its literal inverse **starting at A′** has probability `1/(4×6×6) = 1/144`. Under uniformly attempted slots both paths have probability `1/72³`. The jump-clock ratio of 2/3 is the endpoint degree ratio, not a circulating current around a closed microscopic loop. No quarter factor was put in.

## Growing graph and mobility

Each row uses 10,000 unconditioned trajectories, read after 24 ticks. The **jump** clock chooses uniformly among eligible moves (if any). The **attempt** clock chooses uniformly from all slots at lengths four and five and can hold. A path is compact if its original ordered triple never exceeds nine through any substep. “Moved” requires shape deformation, restoration, and net reversal-only leading-edge displacement of at least two **cycle-order slots** across an excursion. This measures transport in the binary cycle-order representation, not independent vertex-ancestry transport or motion in an embedding. The admissibility columns pool the visited compact-state candidate exposures: they are fractions of binary-legal narrowing or widening moves that also have the required host chords.

| Seed | Ring | Host / growth wiring | Clock | Moved by 24 | Compact to 24 | Moved and compact | Narrowing allowed | Widening allowed |
| --- | --- | --- | --- | ---: | ---: | ---: | ---: | ---: |
| `2,3,3` | Fixed | clique | jump | 455 | 60 | 30 | 100.0% | 100.0% |
| `2,3,3` | Fixed | frozen 5 | jump | 357 | 64 | 16 | 80.3% | 79.6% |
| `2,3,3` | Fixed | frozen 6 | jump | 322 | 485 | 29 | 81.5% | 71.8% |
| `2,3,3` | Growing | clique | jump | 433 | 45 | 20 | 100.0% | 100.0% |
| `2,3,3` | Growing | common | jump | 381 | 58 | 10 | 81.4% | 81.1% |
| `2,3,3` | Growing | union | jump | 383 | 55 | 11 | 81.4% | 80.6% |
| `2,3,3` | Growing | clique | attempt | 14 | 6891 | 12 | 100.0% | 100.0% |
| `2,3,3` | Growing | common | attempt | 13 | 7185 | 10 | 93.4% | 90.9% |
| `2,3,3` | Growing | union | attempt | 16 | 7211 | 16 | 93.0% | 90.3% |
| `2,2,3` | Growing | clique | jump | 505 | 42 | 19 | 100.0% | 100.0% |
| `2,2,3` | Growing | common | jump | 9 | 55 | 2 | 63.7% | 80.2% |
| `2,2,3` | Growing | union | jump | 7 | 83 | 1 | 64.5% | 80.7% |

- For the main `(2,3,3)` growing layout, both radius-five wiring rules admit about **81% of narrowing and 81% of widening** candidate exposures under the jump clock. Neither gives a clear directional advantage. Under the attempt clock they retain more short patterns, but do not clearly improve the already-rare joint motion-and-compactness outcome.
- For the second growing `(2,2,3)` layout, the radius-five hosts retain about **64%** of narrowing and **80%** of widening candidates under the jump clock. The complete host gives 505 motion-and-recovery hits by tick 24, versus 9 with common-neighbour growth and 7 with union growth. So a local chord constraint can change what the kink does without helping it repair, and may greatly reduce mobility.
- The exact hidden-order result is stronger than the sampled outcome contrasts. These particular host rules did not produce a robust helpful asymmetry. A useful next control is to search for host chord statistics that predict future narrowing from *matched visible shapes and histories*, before changing the move weights or targeting a ratio.
