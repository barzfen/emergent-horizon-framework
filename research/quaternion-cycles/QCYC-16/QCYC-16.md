# QCYC-16 — Temporary edges carry the action through

**Question:** are QCYC-15's four-edge simultaneous pair handoffs intrinsically indivisible, or can smaller rearrangements carry the same quaternion action using an intermediate graph?

**Finding:** direct splitting fails sharply. In all 152 nonisomorphic QCYC-15 handoffs, not one of the 68 proper balanced intermediate graphs has any qualifying Q8 patch. But a *detour* through temporary edges succeeds: in 104 two-step routes across 24 of the 28 baseline nonisomorphic handoffs, the exact group is carried at every step. Each step replaces one member, keeps the other seven fixed, and composes to the original uniquely oriented pair handoff. Sixteen routes have nonisomorphic graphs at **both** steps. This is a real improvement on QCYC-14's first handoffs (which did not preserve the centre), not evidence of a physical particle or long-range travel.

## Inputs and unchanged definitions

Reuse all 188 exact complete-group-carrying first transitions from QCYC-15 (36 baseline, 152 conditional fresh; 152 nonisomorphic and 36 isomorphic). The groups are the whole-host selected permutation groups on eight vertices, defined by all spanning-cycle turns whose square preserves the graph fixing exterior vertices, and whose turn changes full-host degree at each vertex. Closure is exactly Q8. Track patch continuity with at least six shared vertices at each step; fix every shared vertex and enumerate all permutations of arriving vertices (one or two) to test full group conjugation. Track the composed mapping and require it to equal the original QCYC-15 unique carry map. Vertex names identify vertices retrospectively; none enters move legality. This comparison does not itself give a graph-native dynamical coupling.

A block of k relocations removes k existing and adds k absent edges simultaneously. Require simple Hamiltonian hosts and the support of changed edges (<=6 vertices here) to induce a connected subgraph before and after. These are *proposed* reversible rules, not the earlier native fixed-host EHF LR rule. Test smaller blocks (k<=1,2,3); no k=4 in decomposition. Some controls drop connected support but preserve Hamiltonicity.

## A. Direct, monotone splitting

Each original transition removes a fixed set R of four edges and adds a fixed set U of four. Its balanced intermediates are described by subsets of R and U of equal size:
sum from j=0 to 4 of binomial(4,j)^2 = 70 graph states, including endpoints. The 68 proper states and all monotone paths between those states are exact, not samples. Check Hamiltonicity, whole-host Q8 positivity on every eight-subset, overlap, exact conjugating maps, map composition. No temporary edges in this stage.

| Cohort | Transitions | Proper graph-state occurrences | Hamiltonian | Q8-positive proper states |
|---|---:|---:|---:|---:|
|Nonisomorphic|152|10,336|10,336|0|
|Isomorphic control|36|2,448|2,448|8|

All 152 nonisomorphic transitions admit direct sequences of locally connected one-edge relocations on Hamiltonian graphs: 11,504 paths across them (87,552 if dropping locality). There are 36,948 local paths with blocks of size <=2 and 39,612 with blocks <=3. **Not one carries Q8 at every state**, even dropping locality. Since no proper intermediate has any Q8-positive patch, a change of tracker cannot fix this.

All 36 isomorphic controls also have graph-only paths; four permit exact decompositions into two 2-edge blocks (eight paths), and none into single-edge blocks. These are only relabellings. Python explicit-cycle group scans and independent C++ bit-packed broad scans agree on the Hamiltonian and positive intermediate counts for all 188 transitions.

## B. Two smaller blocks with a detour

For all 28 nonisomorphic *baseline* transitions, enumerate every graph K obtainable from start H by a block of <=3 edges and reaching final J by another block of <=3 edges, each locally connected support <=6 and Hamiltonian. Require at least one edit not in the final net change (temporary removal of an edge shared by H,J or temporary addition of an edge absent in both).

Exact enumeration: if the first block removes x of the four final removals and adds y of the four final additions, and its size is k, use k−x other old edges and k−y other absent edges. Second block then has size 4+k−x−y. This enumerates all two-block intermediates with total net change four; no Q8 enters legality.

| First/second block size | Candidate intermediates | Local + Hamiltonian | Positive Q8 | Exact carry with matching final map |
|---|---:|---:|---:|---:|
|2,3|29,760|8,324|0|0|
|3,2|29,760|8,128|0|0|
|3,3|711,296|53,758|104|104|

All 104 qualifying paths are in the 3,3 cohort and have two temporary toggles (a shared old edge removed then restored, and/or an edge absent at both ends inserted then removed). 24 of 28 baseline cases have such a path. Each path is unique as (case, intermediate graph, patch); all have overlap seven at both steps. Independent explicit group and graph-isomorphism checks classify:
- 40 first isomorphic, second nonisomorphic;
- 48 first nonisomorphic, second isomorphic;
- **16 first nonisomorphic AND second nonisomorphic**.

Both individual handoffs in the last 16 preserve the exact group while replacing one member (three fully shared opposite pairs stay intact). This does not contradict QCYC-14: its one-member handoff cohort and max-two-relocation rule were different, and those 182 failed the same continuity test. Here a new intermediate permits the transfer.

### Exact selected example

See detour-False-False-7-7.json (baseline hit id 16, n=12). Start patch contains vertices 0,1,2,3,4,5,7,8. Its opposite pairs are (0,5), (1,2), (3,8), (4,7). The ordered pair 1,2 moves to 10,2 and then 10,9; the other six remain fixed. First remove edges (0,1),(1,3),(2,6); add (0,10),(1,2),(3,10). Second remove (0,9),(1,2),(3,9); add (0,2),(2,3),(2,6). Edge (2,6) is temporarily removed; edge (1,2) temporarily inserted. Each change is nonisomorphic (degree multiset differs); the group under the chosen maps is conjugated exactly, not just abstractly isomorphic. Composition equals QCYC-15's unique mapping 1→10, 2→9.

## C. Can the detour blocks themselves be split?

For every one of the 104 verified two-step routes, check all balanced monotone decompositions of each of its two three-edge blocks into one- or two-edge moves. Keep the prescribed full-group map of each block, with connected support.
- First block: no proper intermediate has any Q8 (all 104).
- Second block: 24 of 104 have a proper Q8 intermediate and can be split into two smaller moves with the same exact composed action (one successful decomposition per case). The other 80 cannot.
- All 16 two-nonisomorphic detours permit refinement of their second block; no route reduces **both** blocks to size two or smaller in this tested monotone refinement.

The selected n=12 witness also has a verified 3→2→1 route. See three-step-witness.json. The patch sequence replaces 1 with 10 (nonisomorphic), then 2 with 9 (isomorphic), then a stationary wiring change (nonisomorphic). The final full group and complete mapping are identical to that of the original four-edge atomic event. This provides a smaller maximum atomic block (three rather than four), not proof of a native one-edge solution, and not sustained long-range travel. The two-step route of section B is stronger for showing two genuine one-member handoffs in sequence. Do not conflate the intermediate-decomposition paths or equate label continuity with physical identity.

## Interpretation / next step

The striking negative direct-split result was not a fundamental impossibility: revisiting the graph's wiring via temporary edges enables an exact carried action at every intermediate. The temporary edges may act as a kind of staging scaffold. A native reason for a three-edge atomic event is still needed; the shortest successful route under one- or two-edge graph rewrites with arbitrary longer detours is not settled. A sensible next experiment is to search the continuous carried-group component using only those smaller generic moves (allowing arbitrary temporary changes, and strong group tracking), and classify whether the endpoint is reachable without protecting any pair. Alternatively examine whether the simultaneous three-edge rule is naturally expressible in the EHF move language.

No physical spin, electron, quantum amplitude, or emergent distance claim. All searches are conditional on selected prior handoffs and cannot be quoted as unbiased natural generation rates.

## Reproduction

Inputs are the saved QCYC-15 transition and host files. Explicit Python independent group closure is reused from QCYC-15. C++ uses BMI2 for bit-packed scanning. All returned first-pair and detour group maps are verified explicitly by conjugation, plus Hamiltonicity, connected support, and graph isomorphism.

```sh
python3 decompose.py > run.log
python3 prepare.py
g++ -O3 -mbmi2 -std=c++17 check.cpp -o check
./check > check.csv
g++ -O3 -mbmi2 -std=c++17 detours.cpp -o detours
./detours > detours.csv
python3 verify_detours.py > verify-detours.log
python3 refine.py > refine.log
```
decomposition.csv records both local and locality-relaxed control paths (positive, weak overlap, exact and any full carry), detours.csv records proposal denominators and exact successes, refinement.csv tests subsequent smaller splits.
