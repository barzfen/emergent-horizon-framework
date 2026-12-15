# Start here — How can a ring rearrange itself?

Imagine nine numbered beads connected in a ring. Every bead is black or white, and each must touch at least one bead of its own colour. We asked what rearrangements are possible under that rule, whether small edits can build a bigger rearrangement, and how a controller might choose those edits without being given a destination.

This guide follows eight experiments in the order we ran them. You can read the whole story on this page and open any experiment for its definitions, code and checks.

## The starting setup

A **Hamiltonian cycle** is our ring through all the numbered vertices, visiting each once before returning to the start. We keep track of which labels are connected. A **length reversal** flips the order along a consecutive stretch of the ring. LR2, LR3 and LR4 refer to stretches of two, three and four vertices.

We use two constraints in different combinations.

| Term | What it means here |
|---|---|
| **MICRO** | Every vertex must have a neighbour of its own colour. The colours stay with the labels as the ring rearranges. |
| **Pi** | Start at label 0 and head toward its smaller-numbered neighbour. Pi is the set of labels at positions 0, 2, 4 and so on. A Pi-preserving rearrangement keeps that set the same. |

For a running example, use the ring in numerical order from 0 to 8. Give labels 1, 2, 3 and 4 one colour, and the rest the other colour. Its Pi is the set {0, 2, 4, 6, 8}. It starts with two colour blocks. One legal LR4 flips the stretch 8, 0, 1, 2 across the end of the written list. It changes the ring into one that can be read as 0, 1, 2, 7, 6, 5, 4, 3, 8. The new ring has four colour blocks, and each block still has at least two vertices. Its Pi is the same.

## Follow the experiments

### 1. Find out which moves the rules allow

We began with short reversals, then allowed every reversal length. The no-isolated-colour rule by itself allowed longer moves. Even with Pi held fixed, the example above shows that a longer move can change the number of colour blocks. When Pi is dropped, the study proves that all valid cycles are connected by the allowed reversals whenever any valid cycle exists. [REV-01 · Which moves are allowed?](all-length-01/README.md)

### 2. Separate what can happen from how fast it happens

We zoomed in on one set of 96 valid rings connected by the full set of tested moves. We assigned longer moves lower rates and measured how long the starting colour-block signal persisted. Slowing those moves made the signal last longer, even though the same rings remained reachable. The rates were inputs to this experiment. [REV-02 · What happens when longer moves are rare?](rare-channel-02/README.md)

### 3. Give a longer move more chances to be interrupted

We introduced a controller that advances along a proposed reversal one step at a time. An interruption can reset it at each step, so moves requiring more steps are less likely to finish. The ring still changes in one operation at the end. We also counted time both with and without the busy intervals and found that the two clocks give different descriptions of the process. [REV-03 · Can interruptions make longer moves rarer?](assembly-gate-03/README.md)

### 4. Build the rearrangement from nearby edits

On the 96-ring set, 76 LR4 transitions cross between regions that LR2 and LR3 alone cannot connect under the original cycle rules. We allowed the graph to branch temporarily. In a **triangle slide**, two vertices that share a neighbour are joined, then one edge of the triangle is removed. The two remaining edges keep a route open. Search found six-slide paths for all 76 transitions, preserving connectivity and a same-colour neighbour at every edit. The search was given the destination. [REV-04 · Can nearby edits do the whole rearrangement?](local-reconnect-04/README.md)

### 5. Let the controller choose its slides

We gave the controller a small memory. It marks the connection created by the first slide and favours continuing to move that connection without immediately undoing the last step. From the example ring, this raised the chance of first closing at either of two blocked LR4 targets within six slides from about 4 to 18 per million. Many other closures changed Pi, and many graphs remained open. [REV-05 · What does remembering a connection change?](tagged-controller-05/README.md)

### 6. Give it a local rule for which connections fit

We gave each vertex a second tag, recording whether it started at an even or odd position. The controller uses these tags to screen proposed joins and checks the order of the neighbours at vertex 0 when relevant. On a completed odd ring there must be a seam where the alternating tags meet. These local checks put that seam in the correct place for Pi.

On the same starting ring and six-slide window, the rule raised blocked LR4 returns to about 468 per million. Every completed cycle kept Pi, as the rule guarantees. About 39% of runs were still open at the cutoff. [REV-06 · How can local checks preserve Pi?](pi-closure-06/README.md)

### 7. Try the same rule from every ring in the test set

The first controller test started from one ring. We then tried all 96 starting rings and checked both directions of all 76 blocked LR4 transitions. The original triangle slides can reach all 76 without closing another ring along the way. The local seam rule leaves 48 of those pairs reachable within six slides. The exact chances vary widely across the reachable pairs. This separates routes the rule allows but rarely chooses from routes it blocks within the test window. [REV-07 · Does the rule work across the test set?](carrier-audit-07/README.md)

### 8. Follow the open graphs until the search runs out

We removed the six-slide cutoff and searched every reachable graph. The 28 missing pairs all had longer routes, taking 10 to 30 slides at minimum. One connected region of open graphs touches all 96 completed rings. It lets any one of those rings reach any other without completing a different ring in between. The search establishes that a route exists. Its probability depends on the controller's choices along the way. [REV-08 · Where do longer paths lead?](exhaustive-returns-08/README.md)

## Where the series stands

The experiments give explicit paths from short graph edits to longer rearrangements, and one controller that preserves a supplied position constraint when a ring closes. The controller starts with an anchor and parity tags, and the experiments serialize its moves. The first two controller comparisons use one starting ring. The seventh experiment covers the 96-ring set. All three measure probabilities within six slides. The eighth experiment settles reachability on this set without a cutoff. Longer-run probabilities and other sets of rings remain open.

For the wider Emergent Horizon Framework and how this series connects to its other work, see the [foundations map](../../research/foundations/CONNECTIONS-01.md).

### 9. Does adding a vertex really lift the existing dynamics?

[EHF-GROW-LIFT-01 — Hamiltonian growth and reversal compatibility](growth-lift-09/README.md) compares RAW LR3 components over sizes 5–9, MICRO deletion closure, and odd-size OPW3/OPW23 projections. The RAW even/odd component pattern is exact, but child LR3 moves can project to LR2 at the smaller size; in the OPW 7→9 test many legal child moves project to forbidden parent transitions. This is **not yet** a Wieferich-style cycle lift. Reproducible scripts and independent checks are included.

### 10. Can a growth-compatible local orbit split or elongate?

[EHF-GROW-LIFT-02 — local Hamiltonian orbit lifting](growth-lift-10/README.md) gives an all-size MICRO-compatible LR3 marked-triple involution, three OPW23-selected length-4 lifts at n=7, and an exact n=9 obstruction to extending that specific twisted controller. The distinction between local admissible moves, globally selected deterministic controllers and commuting growth projections is explicit. Standard-library code, independent verification and witness results are retained.

### 11. Can longer Hamiltonian orbits survive growth if Pi is relaxed?

[EHF-GROW-LIFT-03 — Pi conservation barrier and MICRO-only macrostep rescue](growth-lift-11/README.md) exhaustively audits the 12 directed exceptional seven-vertex LR2 transitions at nine vertices. Pi-preserving paths match at most 23 of 30 descendants, whereas two MICRO-only microsteps admit a compatible 2,160-state permutation retaining 90 four-step orbits. The selected controller requires global fiber matching; it is not a local autonomous OPW23 rule. Exact code, independent direct-swap verification, and witness data are included.

### 12. Does one bit of memory produce Hamiltonian holonomy?

[EHF-GROW-LIFT-04 — one-bit memory versus reciprocal graph voltage](growth-lift-12/README.md) tests a growth-compatible, time-directed one-bit skew product on MICRO/OPW3 carriers at n=5,7,9. It yields four-step **augmented** orbits but the underlying Hamiltonian geometry remains two-periodic. A naive canonical-orientation bit fails deletion compatibility; a persistent labelled frame repairs it. The n=7 move graph comprises 18 edges and nine commuting squares, giving rank 9 on its bare 1-skeleton but zero first cohomology if those squares are filled. This does not resolve the earlier OPW23 four-step **geometric** lift.

### 13. Does orientation holonomy emerge from EHF reversals?

[EHF-HOL-05 — natural orientation cocycle and growth obstruction](orientation-holonomy-13/README.md) independently audits oriented lifts of admissible LR2/LR3 moves at n=7 and 9. OPW23 (but not OPW3) has an intrinsically defined reciprocal Z2 orientation voltage with nontrivial five-step and ten-step closed-path witnesses. The class survives all four- and six-step loop fillings tested, but becomes exact when restricted to edges respecting the existing 7→9 deletion projection. Includes reproducible computation and independent checks.

### 14. Track actual reversal events under growth

[EHF-HOL-06 — event-labelled orientation and growth](event-groupoid-14/README.md) retains which LR2/LR3 segment was reversed, resolves parallel orientation-carrying events, and shows exact MICRO-only oriented deletion compatibility. The stricter OPW23 Pi restriction still blocks some projected events. The [amplitude-oriented bridge proposal](../../research/amplitudes/ordering-orientation-bridge-01.md) separates established tail/collinear selection rules from unproved cross-programme analogies.

### 15. Preserve comparison transport and distinct sectors through growth

[EHF-HOL-07 — growth coherence and the middle-label rule](growth-coherence-15/README.md) reproduces the event baseline and supplies a rule with exactly three sectors, nonzero natural orientation holonomy in every sector, and compatible newest-label deletion for all n >= 5. It includes an elementary proof and separate exhaustive checks through n=9, including even sizes and direct-versus-staged projection. The finite minimum repair of the older 9→7→5 Pi family adds 156 directed events at size 7 and also yields three sectors; it is smaller than the sufficient all-size rule. The chosen middle-label conservation and labelled carrier remain inputs, and rule selection remains open.

