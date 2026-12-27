# QCYC-13 — Deform, recover, but do not travel

**Question.** Can the quaternion-compatible eight-vertex structure from QCYC-07–12 behave more like a particle under reversible rearrangements, without a target-aware rule?

**Result.** Yes to continuous structural deformation and recovery, no to mobility in the tested components. This is a finite combinatorial model, not a physical particle, quantum spin, or EHF's established fixed-host reversal dynamics.

## Protocol
- Reuse all 64 labelled nine-vertex seeds drawn with full QCYC-12 positivity (27/6/28/3 across the four growth policies). Also use the twelve n=10–12 snapshots of the four previously saved stationary paths. The extra snapshots are selected case studies, not independent fresh draws.
- At fixed size, consider every degree-preserving two-edge switch: remove two disjoint present edges, add either other perfect matching on their four endpoints if both new edges are absent. Require the resulting simple undirected host still has a spanning Hamiltonian cycle (existence, not preservation of any chosen active cycle). All legal switches are reversible. No motif, vertex label, colour, or score enters legality. This is a proposed graph rewiring rule, not the earlier EHF LR move on a fixed graph; the four endpoints need not be close in emergent graph distance.
- Scan all eight-subsets after every move. Primary criterion matches QCYC-12: induced graph belongs to one of seven QCYC-07 classes; central half-turn extends to an automorphism fixing every outside vertex; select all turns obtained by advancing two along each induced Hamiltonian cycle when their square preserves whole-host wiring and the turn changes full-host degree at every vertex. Generated group must be Q8 with the same central half-turn. Reversal orientations give inverse turns, so one orientation per undirected cycle suffices.
- A continuing path requires overlap of at least seven vertices between successive Q8-positive subsets. No gaps. A replacement changes one member; this is a deliberately weak proxy for motion, not a physical distance. Keep all matching paths. Vertex IDs only track retrospectively.
- As a control, repeat the entire component search with no seven-class filter: directly compute the group on each eight-subset and require an order-eight group with exactly one nonidentity involution (Q8). The two criteria agree on initial sets, one-move positivity and all reachable continuous components in this experiment.
- Enumerate every legal first and second switch, then breadth-first explore the entire component reachable under continuous full positivity. No target-aware moves are promoted in the primary enumeration. Recovering after a gap is a separate statistic; it fails continuous persistence.

## Exact first switch and components
| Host size | Seed cases | Legal first switches | Same subset continues | Replacement | Sum of component sizes (per seed, includes root) |
|---|---:|---:|---:|---:|---:|
|9|64|2889|187|0|2898|
|10|4|222|12|0|192|
|11|4|290|12|0|192|
|12|4|390|12|0|192|
|Total|76|3791|223|0|3474|

For n=9, 187/2889 = 6.47% of legal seed-switch pairs retain Q8 (pooled count); sampling a seed uniformly then a legal switch uniformly gives 6.90%. All continuing single switches change internal wiring, and none replace a member. Component sizes at n=9: 3 of size 2, 3 of size 4, 57 of size 48, 1 of size 144. All twelve larger snapshots have size 48. Complete continuous component traversals find no replacement arcs in any case (10,974 directed arcs counted per seed). Components can overlap across seeds, so these are not unique graph counts or independent trials. No conclusion is claimed for other graphs or move families.

A two-step control at n=9: 128,095 ordered legal paths whose first move loses the qualifying patch; 2,702 restore it by immediately undoing; another 3,613 restore positivity of the original subset without the second move being the inverse. These are interrupted paths, not continuous particle survival. Among 8,262 ordered two-move paths whose first move continued, 577 remain continuous. These are counts of paths, not probabilities under uniform sequential proposals, since numbers of legal moves differ.

## Genuine deformation and exact recovery
Across 47 of 64 nine-vertex seeds, both intrinsic QCYC-07 classes 2 and 3 occur in their continuous components. Three additional larger snapshots have this same property. Both classes have 15 edges but are nonisomorphic, established by adjacency-preserving backtracking, so this cannot be accounted for by simply relabelling vertices. In the other components, all states are isomorphic to the starting host even fixing outside vertices. The 48-state mixed components have 24 states of each class; two 2-state components have one of each.

The example in deform-recover.json is the first saved QCYC-12 seed (n=9, fixed eight-set bitmask 479, outside vertex 5). Its induced structure visits classes 3,2,2,3,3,3,2,2,3,3,3. It makes ten legal switches, never loses full Q8, never swaps a member, and restores the exact labelled host. All ten pre-return states are distinct; the first switch is not undone immediately. The central half-turn takes three distinct arrangements along this loop. The vertex degree vector stays (5,5,4,4,6,8,6,4,4); the outside vertex remains fixed. The example was found after enumeration, not produced by an unbiased walk and is not a measured natural recurrence rate. Abstract Q8 persistence does not establish continuity of a particular signed amplitude, generator, or physical identity.

## Verification and limits
- C++ enumeration uses bit-packed graphs and exact group closure, checks Hamiltonicity explicitly, and runs byte-identically on repetition. Broader full-group search checks that the intrinsic-class restriction is not hiding accessible movement. The portable Python independent verifier enumerates switches by pairs of existing edges, cycles by DFS, and group closure by explicit permutations. It checks all 76 first neighborhoods, every listed continuing state's Q8 group, graph isomorphism fixing outside vertices, and full component closure independently for one case per component size. The separate witness script checks every step of the ten-switch loop, distinct intermediate hosts, intrinsic class changes and final equality.
- The motion test remains negative, even considering repeated moves in these *entire* continuous components. Rewiring allows nontrivial reconfiguration that growth-only rules could not permit. It does not yet give a travelling particle. A mathematically meaningful next question is whether a different generic reversible local rule can permit the exterior connection pattern to migrate, without intentionally protecting the Q8 structure. Also test the significance of changing central pairings for continuous relational observables.
- Tests depend on the proposed QCYC selector; no natural selection of Q8 from unmodified EHF, no quantum dynamics, no evidence of electrons or quarks.

## Reproduction
From the bundle directory on x86 with BMI2 support (`g++ -O3 -mbmi2 -std=c++17`):
```sh
g++ -O3 -mbmi2 -std=c++17 probe.cpp -o probe
./probe > results.csv
g++ -O3 -mbmi2 -std=c++17 components.cpp -o components
./components > components.csv
python3 independent.py > independent.log
python3 witness.py
```
The inputs are the previous QCYC-12 seed and stationary path JSONs, flattened in hosts.txt; targets.txt gives the seven intrinsic templates and central permutations. Results and witness JSONs are included. The Python verifier works on explicit edge sets and does not require BMI2.
