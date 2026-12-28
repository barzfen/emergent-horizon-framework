# EHF BRIDGE-32 — The cost of moving an isolated quaternion source

**28 December 2026 (Queensland) | Exact finite graph handoff census**

## Question

An independent report shared by Barz ("Cost-spectrum census", Fluffy/Muse) reported a spike at three balanced edge replacements for exact carried-Q8 transport of isolated ten-vertex sources; one sparse class remained unresolved. Its raw dataset and code were not supplied with the report, so this probe is an independent comparison, not a replication of its particular 251-start cohort. Use our earlier growth histories and prepared source interiors, compare the isolated and coupled costs, and resolve the sparse class.

A balanced k-replacement simultaneously deletes k present edges and adds k absent edges. Strong exact continuity is defined as follows: replace exactly one vertex of the eight-role source with one exterior vertex, give the arriving vertex the departing role and fix the other seven roles. The endpoint's actual selected group (all Hamiltonian-tour-derived turns that satisfy full-host degree inequality and centre symmetry) must be **exactly equal** to the original eight permutations in that carried frame. Also require whole-host Hamiltonicity and full unmarked nonisomorphism. No receiver or interface is required in the isolated test. A second, stricter local measure additionally requires both swapped vertices to be touched, at most six touched vertices, and connected induced affected sets before and after. This is best-case endpoint analysis, not an unconditioned motion law.

## Cohorts and completeness

* 77 Q8-positive n=10 triangle-growth histories in BRIDGE-10 (24 unmarked source shapes), plus three independent n=10 gate-positive BRIDGE-30 histories (these land in two already observed shapes). Thus 80 archived positive growth histories across 24 shapes. They are conditioned on an actual isolated Q8 source.
* All 96 source interiors from each of the three previously certified coupled switch components, remove the crossing interface and receiver. For 224 of 288 interiors the isolated source has the same selected Q8 group; 64 of root 21 do not. For the 224 positives, there are 13 unmarked shapes, two overlapping archived growth shapes. Total 35 distinct shapes among all eligible starts. Every eligible host has a unique exact-Q8 eight-subset, so unmarked isomorphism maps it and its group consistently; deduplicate by exact adjacency isomorphism, preserving cohort counts.

For any candidate carried group with unique central involution Z, its half-turn must preserve the entire endpoint graph and fix the two exterior vertices. Transport Z by the one-role substitution to Z'. This partitions all 45 possible edges into size-one or size-two orbits. Every mixed two-edge orbit (one edge present) needs repair; if there are M mixed orbits, the minimum possible balanced cost is at least ceil(M/2). For each of sixteen role substitutions, exhaust all balanced edge-orbit repairs (including full/empty orbit changes) at each cost 1 through 4, stop a class once both genuine and local minima are established. This loses no exact-Q8 endpoints because every selected quarter-turn squares to the unique Z' and its square must preserve the full endpoint graph. The isomorphism test is an evaluation filter, never a move rule. All Hamiltonian tests are exact; no sampling of the lower costs.

Verify independent enumeration by recursively assigning each new half-turn orbit present or absent and separately limiting deletions/additions, with anchored-tour selection independent of the primary compiled bitset code and exact adjacency backtracking. Across all screened classes/costs there are 47,584 carried-frame candidates satisfying graph symmetry and edit budget; 1,764 raw exact-group candidates, 1,610 Hamiltonian, 1,276 nonisomorphic, 334 isomorphic, 382 local genuine. 1,092 genuine have changed degree histograms (184 do not). Counts are labelled role/edit occurrences, not probability estimates; per-class cutoffs differ.

## Minimum spectrum (isolated)

| Minimum strong-exact genuine cost | Archived growth histories (80) | Distinct archived growth shapes (24) |
|---|---:|---:|
| 1 | 0 | 0 |
| 2 | 1 | 1 |
| **3** | **77** | **21** |
| 4 | 1 | 1 |
| No possible at any balanced cost (proof below) | 1 | 1 |

Three dominates, but is not an absolute universal lower bound. On the archived BRIDGE-10 cohort alone 74/77 require 3, one requires 2, one requires 4, one is impossible. The three independent BRIDGE-30 positives all require 3. Combined 77/80 = 96.25% of recorded histories, but 21/24 = 87.5% of distinct shapes. In Fluffy's report 242/251 were at cost three. These independently sampled, possibly overlapping classes support recurrence of the spike, not an independent validation of every reported count.

For the 80 growth starts the six-touch connected local minimum agrees in every class with the unrestricted strong-exact minimum. Fifty of 80 already have Hamiltonian strong-exact handoffs costing two, but only one has a genuine nonisomorphic change at that cost. The others are isomorphic endpoints. No cost-one strong exact candidate qualifies. The 35-edge dense class needs four, and its 64 genuine cost-four occurrences all have unchanged degree histograms, so using only degree change as an isomorphism test would miss them.

## Exact theorem for the sparse outlier

The 18-edge archived source class (class 3, policy A trial 39,399, degree histogram 2,2,3,3,3,3,5,5,5,5) admits Hamiltonian exact-Q8 support substitutions at cost three but all are isomorphic. Fluffy observed the same density and degree histogram and conjectured immobility might extend beyond the sampled costs. We can settle this for the actual selector at n=10 and 18 edges.

Rather than enumerate enormous generic k-replacements, exhaust **every** simple 18-edge graph globally invariant under the original fixed centre Z on the eight roles, fixing the two exterior vertices. There are five singleton edge orbits (four diametric edges and the one exterior edge) and twenty two-edge orbits. The exact count is

    C(20,9) + C(5,2) C(20,8) + C(5,4) C(20,7)
    = 1,815,260.

Enumerate all and compute the actual selected group in the fixed frame, Hamiltonicity and unmarked isomorphism.

| Exhaustive filter | Count |
|---|---:|
| Centre-symmetric 18-edge graphs | 1,815,260 |
| Actual selected group exactly the original Q8 | 1,896 |
| Hamiltonian | 96 |
| Nonisomorphic to sparse start | **0** |

An independent enumerator splits the internal core orbits and exterior pair-complete incidence configurations; tests the necessary raw desired-turn availability, then actual full group closure and Hamiltonicity, independently reproduces every count.

**Why this proves impossibility at all balanced costs:** any one-role substituted endpoint with exact carried group can be relabelled back into the original role coordinates and exterior labels; it must then appear in this full finite enumeration. No graph-changing Hamiltonian endpoint exists. More strongly, any exact-Q8 selected group on any eight-subset is a regular action on its eight vertices: the centre is fixed-point-free, every nontrivial subgroup of Q8 contains the centre, so every vertex stabilizer is trivial. Regular Q8 actions are conjugate by relabelling the eight vertices, extended to the two exterior labels. Hence under this selector **every ten-vertex, 18-edge Hamiltonian host with an exact selected Q8 on any eight-subset is isomorphic to this sparse shape**. This goes beyond strong exact carry, and rules out genuine balanced graph changes to any other exact-Q8 host at those fixed n and edge counts. It does not exclude enlarged groups containing Q8, growth, edge-count-changing dynamics, or different selector rules.

## Same exact source before and after removing receiver

All 96 source interiors for each prepared coupled switch component. When isolated, 96/96 of root 2, 96/96 of root 15 and 32/96 of root 21 retain the exact coupled source group. Other 64 of root 21 lose Q8 upon removal of receiver; coupling affects selection via full degree comparisons.

| Coupled preparation | Isolated-source states retaining same group | Isolated genuine min 2 | Isolated genuine min 3 | Isolated local min 2/3/4 |
|---|---:|---:|---:|---:|
| root 2 | 96 | 48 | 48 | 48/0/48 |
| root 15 | 96 | 32 | 64 | 32/64/0 |
| root 21 | 32 (64 not Q8) | 0 | 32 | 0/32/0 |

For the original coupled root-2 context, cost four is ruled out for **every** source interior by the crossing-plus-symmetry lower bound (BRIDGE-28). At five replacements, genuine matched odd-motif handoff requires nine touches. For root 15 and 21, BRIDGE-27 direct genuine matched odd-motif moves exist at four replacements/six touches, minimum cost four in the tested budget.

### Exact same source edit and departing/arriving vertices

Root 2, source interior 0, receiver interior 0: isolated independent cost-two minimum uses role 9→3 with deletions (2,9),(3,5) and additions (1,3),(8,9). It is Hamiltonian, genuine nonisomorphic, touches six and carries exact Q8.

The BRIDGE-28 coupled genuine cost-five witness uses **the identical two source-edge replacements and identical arriving/departing roles**. It must also move the three old receiver crossings (9,10),(9,14),(9,15) to (3,10),(3,14),(3,15). Thus

    2 internal source replacements + 3 receiver crossings = 5.

Both minima are exact in their respective specified contexts. The coupled event touches nine vertices; both patches retain matching Q8 and rank four *at the handoff*. This particular endpoint fails the stronger future-switch gate (background offsets 6,6,5,5; BRIDGE-29). Do not imply the five-cost witness preserves the entire stationary switching component. This is a precise instance where the extra cost is interface relocation, not an intrinsic property of the isolated source.

For the root-15 and root-21 first direct genuine witnesses, both have 3 source replacements +1 crossing replacement, and the isolated source edit itself carries exact Q8 and is nonisomorphic. Initial isolated minima respectively 2 and 3, so coupling can also change which internal route is available, not simply add a fixed crossing cost to every isolated minimum.

More strikingly, the BRIDGE-29 gate-safe and gate-failing genuine five-replacement witnesses from identical root-2 source interior 1 are both **isomorphic on the isolated source alone** (two internal replacements, exact Q8, Hamiltonian). When coupled, the source/interface together become nonisomorphic. The gate-safe one can continue opposite-Q8 switching, whereas the failing witness cannot under the demonstrated T/M choice. Thus coupling can change what counts as genuine structural motion and continued function, as well as its cost. Context matters.

## Reproduction

Python standard library; C++17 bitset implementation with BMI2 (inherited engine). Source data: BRIDGE-10 positive growth histories, BRIDGE-30 positive traces, BRIDGE-RATIO-01 component states, BRIDGE-27/28/29 coupled witnesses. No code provided by Fluffy was executed. Build and run from archive:

    python prepare32.py
    g++ -O3 -mbmi2 -std=c++17 spectrum32.cpp -o spectrum32
    ./spectrum32 4
    python verify32.py
    g++ -O3 -mbmi2 -std=c++17 full_sparse32.cpp -o full_sparse32
    ./full_sparse32
    python verify_sparse32.py
    python compare32.py

The C++ primary orbit enumeration and independent direct presence/absence recursion agree on all class-cost counts, including raw exact-group, Hamiltonian, nonisomorphic, locality and degree checks. Independent sparse enumeration agrees in full. Exact paired comparison includes explicit isolated and full coupled Hamiltonian cycles.

## Interpretation and next question

Three is the recurring minimum of most of the conditioned growth sources but not universal. One source needs only two, one dense source needs four, and the sparse class has no genuine same-edge-count exact-Q8 successor at all. The coupled receiver adds a separate structural relocation cost and even determines whether certain isolated algebra-preserving changes become genuinely nonisomorphic. This is a precise cost spectrum for an explicitly specified combinatorial edit family, **not physical mass or inertia**. No temporal rate, inertial response, energy law or quantum measurement correspondence has been derived.

Next: distinguish costs of structural change from *availability*. At each minimum compare the number of legal moves, locality, return probability and robustness under ordinary graph rules, and examine the 18-edge boundary by permitting edge-count change/growth rather than balanced edits only. This may reveal why a structure can exist but be trapped at fixed edge count. Revisit the unconditioned pair-balanced growth question rather than inferring particles from an integer spectrum.

## Exact visual replay

"EHF - The extra cost of coupling.mp4" shows the identical root-2 source handoff from comparison32.json in isolation and with its fixed receiver. Both begin with the same ten-vertex source graph and role coordinates; both move carried membership from vertex 9 to vertex 3 via removing (2,9),(3,5) and adding (1,3),(8,9). The coupled endpoint additionally transfers crossings (9,10),(9,14),(9,15) to (3,10),(3,14),(3,15). The two highlight phases depict the *same complete atomic endpoint*, not a claimed intermediate 2+3 micro-edit sequence. Red dashed marks removals, green additions inside the source, cyan additions at the interface. Gold outlines mark changed role membership. The renderer independently verifies both isolated and coupled Hamiltonian certificates, exact isolated group continuity, coupled direct sectors and full-rank signed interface, shared symmetry, source edge identity before and after, and full graph nonisomorphism. The coupled endpoint retains Q8 and rank four immediately but fails the future-switching context gate; the closing caption makes that distinction. Run with Pillow and FFmpeg: python animate_bridge32.py (48 s, 1280×720, 24 fps H.264).
