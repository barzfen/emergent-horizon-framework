# QCYC-14 — A boundary handoff, or just a relabelling?

**Question:** can the embedded quaternion-compatible patch migrate under a generic reversible graph change, without target-aware protection?

**Finding:** yes to a single nonisomorphic structural handoff under a proposed simultaneous two-edge relocation, if the quaternion selector uses the whole host rather than imposing the additional intrinsic eight-vertex class condition. No to demonstrated sustained, observer-native transport. Apparent subsequent replacements in the tested multi-step paths were relabellings. This does not establish particle identity, spin, or physical motion.

## Protocol and comparability

Reuse QCYC-13's 76 cases: all 64 fresh labelled n=9 Q8-positive seed hosts from QCYC-12, plus twelve selected n=10–12 snapshots on four stationary growth paths. These are conditional, often correlated cases, not a fresh population. Every edit retains a simple undirected graph with a spanning Hamiltonian cycle. Moves are enumerated independently of patch labels, algebra scores or target shapes; the selection of paths in the later analyses is retrospective.

Two recognition criteria:
1. **Strict (QCYC-12/13):** one of the seven QCYC-07 intrinsic eight-vertex graph classes, whose central half-turn extends to the host fixing every exterior vertex. Select all spanning-cycle turns on the eight vertices that change full-host degree everywhere and have a square preserving the whole host; closure must be Q8 with that central element.
2. **Whole-host (QCYC-13 control):** exactly the same full-host turn closure and boundary requirements, but no restriction to the seven intrinsic classes. The group of order eight must have one nonidentity involution. Because the selected generators have order four and their square swaps all four pairs, the involution is fixed-point-free on the patch and fixes its exterior. This control is not fitted to the new results. It permits the outside graph to influence the degree selector. It does *not* demonstrate that ordinary EHF dynamics select this algebra.

Continue a path only with Q8 present at each atomic state and eight-set overlap >=7; a one-member replacement is an initial transport proxy. Check exact graph isomorphism ignoring vertex labels to distinguish representation changes from actual structural changes. This is stronger than merely checking an identity swap, but even nonisomorphic consecutive hosts do not guarantee continuous algebraic identity.

## Stage 1 — smaller reversible moves

| Rule | Legal first actions | Q8-positive successors | Replacement |
|---|---:|---:|---:|
| Anchored edge slide ab→ac, with bc already present | 5,425 | 111 | 0 |
| Anchored edge slide, no bc condition (control) | 10,461 | 113 | 0 |
| Disjoint one-edge relocation, induced four-endpoint region connected before and after | 10,687 | 99 | 0 |
| Disjoint one-edge relocation without that locality condition (control) | 17,211 | 141 | 0 |

All these positive successors pass the strict criterion too. At n=9, pure local-slide continuous components were all exhausted (64 cases, 878 seed-state expansions); no replacement. Combining local slides with QCYC-13 degree-preserving switches exhausts 58/64 components, with six capped at 10,000 discovered states. 77,599 expansions total, 489,293 positive directed continuation arcs; no replacements detected. Nonlocal slide control plus switches produced the same recorded counts. Capped components are not exclusion proofs.

A further control exchanges any subset of at least two exclusive neighbours of an adjacent vertex pair. Such simultaneous swaps are reversible because the pair remains adjacent. 13,876 legal actions (action multiplicity can give the same successor), including 12,230 proper partial exchanges and 1,646 entire exclusive-neighbour exchanges. 610 replacement actions, every one a complete neighbourhood exchange (exactly a transposition of two vertex identities); no proper partial exchange moves the patch. This makes clear why an identity tracker alone can be misleading.

## Stage 2 — two edges out, two edges in

**Proposed atomic rule:** choose two distinct existing edges and two distinct absent edges, remove the first pair and insert the second simultaneously. At most six affected vertices (the union of the four edge endpoints), and the induced affected region must be connected before and after. The host must remain Hamiltonian. This rule allows an atomic multi-edge change; it is NOT two ordinary moves guaranteed to have Q8 at their intermediate state, nor native EHF dynamics. Every allowed move can be reversed under the same rule.

| Support size | Legal seed-action pairs | Positive endpoint | Replacement | Strict replacement | Nonisomorphic replacement |
|---|---:|---:|---:|---:|---:|
|4|37,630|488|98|98|0|
|5|470,445|924|146|74|72|
|6|1,104,164|520|144|34|110|
|Total|1,612,239|1,932|388|206|182|

All 206 strict replacements are isomorphisms of the full host. All 182 whole-host-only replacements are genuinely nonisomorphic consecutive hosts, including 146 n=9 and 36 n=10–12 cases. Pooled fraction 182/1,612,239 (0.01129%, roughly 1 in 8,858 seed-action pairs) is not the probability of a random trajectory. Some qualifying successors have multiple patches; fourteen ambiguous endpoints in the size-four cohort are recorded in double.csv. Each transition is counted once for whether any qualifying replacement exists.

The first nonisomorphic n=9 support-five example (noniso-9-5-0.json) changes the exterior vertex from 6 to 3 (6 enters the patch and 3 leaves): the internal membership changes by one, the induced graph still has 15 edges, but is not intrinsically Q8 under the cropped degree rule. Full-host degree changes permit Q8; two of four old central pairs remain. In most nonisomorphic transitions the central pairs all change. In the 12-vertex support-six example (noniso-12-6-0.json), the eight-set admits vertex 4 and releases vertex 2, 15→19 internal edges, with exterior 9,10,11 unchanged. All four central pairs change, so the observation of Q8 before and after does not by itself demonstrate continuity of one particular quaternion action. The 19-edge crop is outside the earlier seven classes. Independent explicit group computation verifies full Q8, and fails to find Q8 when using only the cropped graph in each of these examples.

## Stage 3 — repeated membership replacement

From **every one of the 36 nonisomorphic first replacements at n>=10**, enumerate every allowed second atomic move (same support <=6 rule). 1,706,388 legal second moves, 1,920 whole-host-positive continuing endpoints, 1,040 with another replacement, 240 with exactly two original members displaced (overlap six). All 240 paths have a nonisomorphic first transition but their *second* transition is an isomorphism; final host is nonisomorphic to the starting host. Thus the apparent second hop is not evidence of another genuine structural displacement.

From all 144 n=12 second endpoints with overlap six, enumerate every third atomic move. There are 8,872,560 legal third moves, 9,936 positive continuous endpoints and 4,608 replacement moves; 576 displace three original members (overlap five). Every one of those 576 third steps is an exact transposition of the outgoing and incoming vertex, with all other labels fixed, and contains no additional structural change. The second steps in these paths are also exact transpositions. The actual first/second/third groups remain Q8 under the whole-host criterion. See third.csv, third-replacements.jsonl, verify.log and three-replacements-witness.json. This shows how even a sequence of three apparent hops can have only one nonisomorphic change.

## Interpretation

We have identified a new mechanism: a connected simultaneous multi-edge rearrangement can change *which vertices support* a full-host quaternion group while changing the underlying graph topology. The whole-host context matters; the motif is not a self-contained eight-vertex object. The strong test remains unmet: repeated nonisomorphic migration relative to a graph-native reference, with a continuous observable identifying the algebra across the handoffs. It is particularly important not to count the transposition of indistinguishable labels as physical transport. No physical particle claim.

A useful next test is to define an invariant across the shared seven vertices (for example, track the central involution or operators on the overlap) and look for recurring genuinely structural handoffs without relying on vertex labels. Also investigate whether simultaneous edits are justified by a graph-native update event rather than being imposed to jump over intermediate states that lose the group.

## Reproduction

C++17 exact bit-packed engine (x86 BMI2) and explicit Python independent group/graph checks. Run from bundle directory:
```sh
for p in probe walk relocate exchange double repeated third; do
  g++ -O3 -mbmi2 -std=c++17 "$p.cpp" -o "$p"
done
./probe > first.csv
./walk 9 10000 > components.csv
./relocate > relocate.csv
./exchange > exchange.csv
./double > double.csv
python3 prepare.py first
./repeated > repeated.csv
python3 prepare.py second
./third > third.csv
python3 verify.py > verify.log
```
The included hosts.txt derives from the four seed files and four stationary paths. engine.hpp contains previous tested exact recognition and switch functions; its broad screen additionally requires even counts of full-degree/exterior-neighbour signatures, a necessary condition for a fixed-point-free automorphism fixing all exterior vertices. independent.py supplies explicit adjacency, spanning-tour and permutation-closure functions. verify.py checks every reported replacement independently for group positivity, Hamiltonicity, connected support, overlap and graph isomorphism (third direct transposition control inherits exact positivity by isomorphism).
