# QCYC-17 — Smaller moves, longer detours

## Question

QCYC-16 found that directly splitting a four-edge relocation destroyed the selected quaternion group at every proper intermediate, whereas some temporary-edge detours with three-edge blocks preserved it. Is an atomic three-edge block actually required, or can ordinary smaller graph edits achieve the same handoff if the graph is allowed to rearrange temporarily?

This is a finite graph experiment using a **proposed** Hamiltonian-cycle turn selector and graph rewiring rule. It is not a derivation of quantum mechanics or evidence of a physical particle.

## State, admissible moves, and continuity

Use the 28 nonisomorphic first-hand-off cases from the saved QCYC-15 baseline (the same cases used for QCYC-16 detour screening, 10–12 vertices). The cases are correlated and are **not** draws from an independent physical ensemble. Each starts and ends with a marked eight-vertex subset whose full-host selected turn group is exactly Q8.

* A move removes and adds the same number of graph edges, either one or two. The union of affected endpoints has at most six vertices and is connected in both the old and new induced host subgraphs; the full host remains Hamiltonian. Nonmonotone edits are allowed, including temporarily removing shared edges and adding edges absent from both endpoints. The moves themselves do not use the target group or vertex labels.
* For every eight-subset, candidate turns are advances by two along spanning Hamiltonian tours of the subset. Accept a turn only if its square preserves the entire host when extended by identity outside the subset, and the turn changes full-host degree at every patch vertex. Generate the group of all accepted turns, not a hand-selected subset. The group must be Q8 (eight elements and exactly one nonidentity involution).
* Continuity is stronger than consecutive detection: retain at least six of eight patch vertices. Any bijection fixing shared members and replacing at most two outgoing members can transport the old group by conjugation. Require the transported **full set of eight permutations** to equal the newly selected group. Keep the ordered eight roles, so identical graph and patch with different composed maps are different search states. Role labels are analysis bookkeeping, not a supplied graph dynamic.
* A goal is the original final labelled graph and the exact QCYC-15 unique composed map, not merely a similar patch.

Search is reversible: the inverse of every accepted relocation obeys the same locality and Hamiltonicity conditions, and the inverse carry map is an exact conjugation. Thus bidirectional breadth-first search is appropriate.

## Enumeration and controls

For a proposed transported role map, the Q8 central involution is known by conjugation. Extending it by identity outside the new eight-member patch gives a required host automorphism. Its action partitions all possible undirected edges into singleton or two-edge orbits. A two-edge orbit with unequal old membership must flip exactly one edge; an equal orbit must flip either both or neither. A singleton may flip or remain. Enumerating every choice with total 2 or 4 toggles and equal removal/addition counts is exhaustive for the permitted moves; discard choices failing connectivity, the exact selected group or Hamiltonicity. The orbit filter is a necessary-condition acceleration, not an imposed special dynamics.

As a cross-check, the separate C++ auditor enumerates all one- and two-edge relocations without using the transported-centre filter, and compares complete carry-arc sets via the broad all-subsets group scan at six states on two replay paths. All six exact sets agree (500,368 legal graph candidates, 461 matching mapped carry arcs across those six states). Independent Python verifies every returned path's group in the common transported role basis, both endpoint graphs and the exact original map, Hamiltonicity, support and connectivity, and whole-host isomorphism for every step.

## Main results

**Single-edge moves alone:** completely explore all 28 rooted components, allowing arbitrary detours and maps. All closed (16 cases of 5 states, 8 of 16 states, 4 of 110 states). Across the correlated rooted components, 648 state occurrences and 5,728 directed carry arcs, zero replacement arcs. None reaches the target.

**One- or two-edge moves:** all 28 exact target handoffs are reachable. Shortest path lengths are 4 (12 cases), 5 (12 cases), and 7 (4 cases). The bidirectional searches met before the 8,000-expansion cap and certify minimality by completing disjoint search layers whose depths sum to one less than the found length. An exploratory 20,000-state-expansion one-sided search of case 16 had missed the target; bidirectional search located the four-step route. This is a useful example of why a bounded failed search does not establish impossibility.

The 28 shortest witness paths use 136 moves: 16 single-edge and 120 two-edge. Each has two one-member substitutions (56 in total); none of those membership-changing steps changes the whole-host isomorphism class. Fifty-three are exact outgoing/incoming label transpositions; three are other isomorphisms. The net initial-to-final graphs are nonisomorphic by construction. This preserves the composition of all eight group operations, but the shortest paths alone could be interpreted as relabelling during a structural preparation and repair.

## Case 16: prepare, hand off, hand off, repair

Same 12-vertex endpoints as QCYC-16, initially tracked opposite pair (1,2), target (10,9). The directed map carries all eight operations and fixes the six unchanged members.

| Step | Remove | Add | Member change | Host isomorphic to previous? |
|---|---|---|---|---|
| 1 | (1,6), (2,6) | (1,2), (4,7) | none | no |
| 2 | (0,1), (1,3) | (0,10), (3,10) | 1→10 | yes |
| 3 | (0,9), (3,9) | (0,2), (2,3) | 2→9 | yes |
| 4 | (1,2), (4,7) | (1,6), (2,6) | none | no |

All five graphs have exactly the carried Q8 group on the tracked subset; the first and last moves prepare/undo temporary wiring. All four moves have two removals and two additions, simultaneous within the proposed edit. This is already sufficient to refute the need for a three-edge block for this particular endpoint transfer.

## Stronger control: require real structural change at each substitution

The shortest-route result leaves a concern: a handoff is isomorphic even though the preparation and repair are genuine structural changes. Repeat the bidirectional search with a stricter *path-selection* criterion. For every membership change, require that the host before and after are nonisomorphic under **any** vertex permutation, and that each changed role is set directly to its final assigned vertex (the reverse search moves directly to its initial assigned vertex). No extra unrelated role replacement or identity swap is permitted. Stationary patch deformations remain unrestricted.

Case 16 has a seven-step route made exclusively of two-edge moves. Each of its seven steps changes the whole-host isomorphism class, and both membership handoffs change structure rather than simply relabel vertices. The tracked pair moves (1,2) → (1,9) → (10,9), with the original full Q8 group conjugated at every stage and the temporary edits completely undone.

| Step | Remove | Add | Member change |
|---|---|---|---|
| 1 | (1,6), (2,6) | (1,2), (6,10) | none |
| 2 | (0,9), (5,9) | (3,10), (8,10) | none |
| 3 | (2,8), (3,9) | (0,2), (5,9) | 2→9 |
| 4 | (2,11), (6,10) | (0,5), (2,6) | none |
| 5 | (1,3), (8,10) | (0,10), (1,5) | 1→10 |
| 6 | (0,1), (1,5) | (2,3), (2,8) | none |
| 7 | (0,5), (1,2) | (1,6), (2,11) | none |

At most six temporary edge-status differences from the common endpoint wiring occur. This is a seven-step **existence** result with exact path-level group continuity, not a probability or demonstration of self-directed motion. It removes the most important relabelling objection for this witness. In particular, an ordinary sequence of proposed two-edge relocations suffices; a simultaneous three- or four-edge block is not necessary here.


Across all 28 cases, the stricter search found **16 complete routes (all 12 cases at n=11, all 4 at n=12)**. The remaining 12 n=10 cases had a closed frontier under the stricter, monotone role-substitution condition, not a claim of impossibility under more general role wanderings. Initially three n=12 cases hit the 8,000-expansion cap; extending them to 40,000 found all three. Four routes have length seven and twelve have length eight. Their 124 moves are all two-edge blocks; 120 moves are nonisomorphic, including all 32 membership-changing steps. All 16 routes are independently rechecked in Python. The seven- and eight-step lengths are minimal in the stricter search by the same completed-layer argument.

These counts are not a statistical test: endpoints are correlated saved graph cases. The valid claim is exact existence per case under specified rules, not an estimate of how often unguided moves achieve the transfer.

## Interpretation

We now have a construction in which the same selected noncommutative algebra can be transferred across changing membership by smaller local rewiring steps, without interrupting its abstract group identity. Crucially, the extra temporary connectivity acts as scaffolding: it allows the transition, then disappears. Direct monotone splitting could not find these routes because it expressly forbade such scaffolding.

What this does **not** show: the graph chooses these routes without endpoint-aware search; stochastic ordinary dynamics favours them; locality in physical space; conserved charge or energy; a physically observable signed amplitude; or a particle. The observer still uses a selected group and explicit mapping. A two-edge block is an elementary proposed graph edit, not a verified native EHF reversal; single-edge substeps can break the group.

Next: test whether the preparation and repair can arise with a target-independent local policy. Compare unbiased dynamics against simple predictors (number of locally admissible Q8-preserving moves, boundary-pair neighbourhood equality and temporary wiring), then quantify first-passage times and survival, with all attempted trials in the denominator. A complementary task is characterizing the precise structural feature that makes the first smaller handoff legal. Distinguish relabelling from genuine structural change as we did here. Do not privilege a path because it gives the desired destination.

## Reproducibility

Run from the supplied folder with Python 3 and a C++17 compiler on x86-64 with BMI2 support (the existing engine uses PEXT).

```sh
g++ -O3 -mbmi2 -std=c++17 search.cpp -o search
g++ -O3 -mbmi2 -std=c++17 meet.cpp -o meet
g++ -O3 -mbmi2 -std=c++17 audit.cpp -o audit
g++ -O3 -mbmi2 -std=c++17 structural-meet.cpp -o structural-meet
./search 0 8000 100 1 31 > single-components.csv
./meet 0 31 8000 > meet-complete.csv
./audit > audit.csv
./structural-meet 0 15 8000 > structural-other1.csv
./structural-meet 16 19 40000 > structural-extended-all.csv
./structural-meet 20 31 8000 > structural-other2.csv
python verify_paths.py
python verify_structural.py
```

`detour-input.txt` contains the exact previous 28 endpoints. `verified-paths.json` and `verified-structural.json` contain explicit vertices, edges, carried roles, and move details. The archived CSVs give search layer depths, counts and caps; `audit-input.txt` gives the six independent enumeration test states. `search.cpp` separately enumerates closed one-edge components and bounded mixed-move components. GitHub publication is pending; research note and reproducible source package are saved together.
