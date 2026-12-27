# EHF BRIDGE-09 — route-blind motion in the coupled graph

**Status:** finite toy-model computational probe, 27 December 2026 (Queensland). Follows BRIDGE-06/08. No implication that a physical particle, spin, or autonomous quantum dynamics has been derived.

## Question

BRIDGE-08 certified real shape-changing handoffs and exact full-graph closure along an intentionally chosen route. Here we ask whether the same structure stays intact and transfers to new vertices when no path, target support, preferred direction, or movement reward is supplied.

### Fixed model

Use the exact 18-vertex BRIDGE-08 initial graph: a ten-vertex source host containing an eight-role patch, a fixed eight-vertex receiver with 14 internal edges, 24 cross edges (three per receiver vertex), and 24 source-host internal edges. Source and receiver initially select the same quaternion group Q8 and commuting imaginary pair J under the previously proposed full-degree / Hamiltonian-turn rule. The shared centre Z pairs vertices in each patch; exterior source vertices are fixed. The signed interface matrix initially has rank four.

The source can be changed by a balanced one- or two-edge replacement entirely within its ten vertices. Alternatively change one or two cross edges, preserving each receiver vertex's degree. These are the two previously used edit families, now without the prescribed BRIDGE-08 path. Every accepted move must change at most six touched vertices whose induced subgraphs are connected before and after, and both full graphs must have a Hamiltonian cycle. No mixed source/interface move or receiver-internal edit, growth, or direction rule is included. The stricter BRIDGE-08 rank >=3 floor is deliberately **not** imposed; we record rank along saved witnesses. This is a new proposal distribution, not a claim that these are established physical laws.

This test tracks a particular carried algebra in the given partitions, not the existence of an arbitrary new Q8 elsewhere. At each step test the old roles and every single-vertex substitution into the same role from the two exterior vertices; accept tracking only when the full selected group and J on *both* patches agree uniquely with the carried operators. An ambiguous match stops the trace. A genuine handoff changes this support by one vertex and the unmarked full graph is non-isomorphic across the edit; isomorphic exchanges are counted separately. For onward motion we require a second or later genuine handoff reaching a support not visited previously in that trajectory.

## Protocol

Seven starts: BRIDGE-08's rank-four root and the six states immediately preceding its genuine handoffs (steps 12,18,24,25,31,37). The latter are deliberately favourable, not randomly drawn independent initial graphs. All seven independently checked for exact starting algebra and full Hamiltonian cycle. Three distinct laws:

1. **Topology-only.** Equal probability for source vs interface, and one vs two replacements. Sample uniformly within that category (for two cross replacements, sample from 504 same-row or 12,348 distinct-row edits with the appropriate weights). Reject disconnected touched supports or non-Hamiltonian full graphs. The carried-group check is applied *after* acceptance; loss terminates the observed survival trace. Seed 9082026, 1,000 trajectories/start, up to 32 accepted edits. Proposal rejections are not counted as movement or failure. This clock counts accepted edits, not physical time.
2. **Shared-centre control.** Enumerate all such edits that preserve the paired half-turn on either the current frame or a single substitution, choose uniformly among unique legal graph outcomes, not among frame labels. Hamiltonicity is screened before acceptance. Q8/J are tested after acceptance and cannot reject a move. This uses the tracked centre as a structural restriction, so it is not an unconditioned native dynamics claim.
3. **Full-algebra oracle control.** Same centre-neighbour graph and uniform graph-outcome law, but additionally reject every move without a unique exact Q8/J continuation before choosing. No mobility target. This deliberately enforces algebra survival and is a positive control, not an explanation of it.

Controls use seed 9092026, 30 trajectories per start and per law, 32 accepted edits maximum. A shuffled unique candidate list and first eligible choice implements the uniform accepted-outcome distribution. The two controls do not share an identical proposal clock with topology-only. Comparisons indicate bottlenecks, not a calibrated rate ratio. Hamiltonian certificates use the preceding cycle when still valid and exact DFS otherwise.

## Outcomes

| Law | Starting cohort | Runs | Runs with genuine handoff | Runs with >=2 genuine handoffs | Runs with onward genuine handoff | Survive 32 accepted edits |
|---|---|---:|---:|---:|---:|---:|
| Topology-only | Root | 1,000 | 0 | 0 | 0 | 0 |
| Topology-only | Six prepared | 6,000 | 0 | 0 | 0 | 0 |
| Shared centre | Root | 30 | 0 | 0 | 0 | 0 |
| Shared centre | Six prepared | 180 | 1 | 0 | 0 | 0 |
| Full algebra oracle | Root | 30 | 0 | 0 | 0 | 30 |
| Full algebra oracle | Six prepared | 180 | 17 | 2 | 0 | 180 |

Topology-only: 12,952 proposed edits, 7,008 accepted until stopping across 7,000 runs. At the **first** accepted edit, 6,957 lost every admissible tracked shared centre, 35 retained a centre but lost the carried algebra, and eight uniquely carried the algebra (all stationary); all eight failed on the following accepted move. No handoff, genuine or isomorphic. This is a fixed-seed finite experiment, not a proof that random motion cannot occur.

Shared-centre rule: 294 accepted edits until stopping in 210 runs; 84 carry, 210 lose the algebra. Seven prepared runs have a handoff, one genuine, six isomorphic handoffs. No uninterrupted 32-edit survival. The single genuine witness preserves both Q8/J and rank >=3 through its two carried edits before loss on the next accepted edit. The saved successful prefix is exact; no failed subsequent state is stored.

Oracle rule: 6,720 accepted edits and every run reaches horizon by construction. Root remains stationary in all 960 edits. Six prepared starts yield 63 handoff edits (44 isomorphic, 19 genuine), 50/180 runs with some handoff, 17/180 with a genuine handoff, two with two genuine handoffs. Neither recurrent run reaches a previously unseen support on the second genuine handoff. We did not obtain sustained onward motion, despite explicitly protecting the algebra. Saved witness minimum signed ranks vary (1–3), so do not interpret the oracle as continuous rank-three transport.

## Exact immediate-neighbour census

| Start | Legal shared-centre graph outcomes | Unique full algebra carry | Genuine full-algebra handoff |
|---|---:|---:|---:|
| root | 125 | 55 | 0 |
| before step 12 | 132 | 26 | 2 |
| before step 18 | 131 | 28 | 2 |
| before step 24 | 132 | 26 | 2 |
| before step 25 | 131 | 28 | 2 |
| before step 31 | 132 | 26 | 2 |
| before step 37 | 131 | 28 | 2 |

Every row is a count of distinct graph outcomes within the fixed edit families, not a frequency from stochastic trials. The six favourable graphs each have four distinct algebra-preserving handoff outcomes, two genuine and two isomorphic. The root has none. Across seven rows: 914 legal graph outcomes, 217 unique carrying outcomes. Some graph outcomes have multiple possible shared-centre frames, so the separate frame diagnoses sum to 926, not 914.

### What breaks even when the shared centre survives?

At root the 125 legal outcomes each have one centre correspondence. Of 70 failed algebra continuations:

* 22 lose some raw turns required to generate the carried Q8 before the degree condition is applied.
* 30 allow extra selected operations (the fixed-centre selected group strictly contains the original Q8).
* 18 select a different group under the degree comparison rule.

Across all seven starts' 926 candidate frame occurrences: 217 preserve; 304 lack the required raw quaternion turns; 129 lose an axis through the degree filter; 126 open extra operations; 150 have a different filtered group. These diagnoses are not probabilities. The detailed classifications compare the actual raw turn set, the fixed-centre degree-filtered group and the full selection including other possible half-turns.

**Exact rank-four failure witness:** At the BRIDGE-08 root replace edges (4,7),(5,6) with (0,5),(1,4). The original shared half-turn survives, receiver unchanged, interface rank remains four and a full Hamiltonian cycle exists. Full degrees on the four original opposite pairs change from (10,9,7,7) to (11,9,7,6). Direct full Hamiltonian-turn enumeration now selects eight turns generating a group of order **32**, rather than the old Q8 of order eight. The unwanted operations arise without changing the interface itself; unequal degrees open additional source turns. This is more specific than saying the defect "breaks": it may lose its identity by gaining available operations.

## What is and is not established

The selected BRIDGE-08 existence path remains valid. But local rewiring legality alone does not preserve the observed structure; retaining paired symmetry alone almost always fails. Even if full algebra is protected by an oracle, the tested root runs have no mobility and genuinely changed prepared paths do not maintain onward transport. A stable defect requires not just opening motion but also protecting the proper *set* of operations without using that set as a hidden oracle.

Next test: can a graph-local comparison of degrees **and** available chord/turn support prevent unwanted operations and missing axes, without querying Q8 or the destination? Prospectively test independent states and compare to exact oracle labels. The mechanism must retain genuine motion, not just freeze the graph. Continue to separate the structural toy model from proposed physical analogies.

## Reproduction / verification

Requires Python 3 standard library. Inside this bundle run `sh run.sh`. Runtime is a few minutes depending on hardware. `probe09.py` uses the exact BRIDGE-08 reset trajectory and fixed seeds. `diagnose09.py` enumerates the immediate structural neighbourhood and directly audits group order of representative outcomes. `audit09.py` independently brute-enumerates all one/two-source and single/double interface edits at root and step 11; 127 and 132 connected-touch / centre-preserving graph outcomes before Hamiltonicity screen, exact agreement with the orbit enumeration. Checks every candidate frame and directly compares both group selections. It independently verifies all 194 carried transitions in seven saved successful witness prefixes: full Hamiltonian certificates, touched support legality, both Q8/J selections, exact signed ranks, one-substitution rule, genuine graph isomorphism checks and onward counts. Every one of the 67 initial BRIDGE-08 states is independently checked by the new fast selector against the earlier full cycle selector. No external dependencies or quantum hardware.
