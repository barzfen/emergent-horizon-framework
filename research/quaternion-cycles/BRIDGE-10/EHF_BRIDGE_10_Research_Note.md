# EHF BRIDGE-10 — recurrence and reversibility of expanded algebra classes

27 December 2026 (Queensland). Motivated by BRIDGE-09's unexpected group expansions and Barz's suggestion not to treat them as simple failures. All claims are finite graph combinatorics; no particle, spacetime, quantum dynamics or physical field is derived.

## Definitions and hypotheses

Retain the BRIDGE-09 model, shared centre Z, the same fixed eight-vertex receiver with 14 internal edges, 24 inter-patch links (degree three per receiver vertex), and a ten-vertex source. The original BRIDGE-09 source host has 24 edges, but fresh sources need not. Ordinary admissibility: replace one or two edges in the source alone or in the interface alone (the latter preserving degree three at each receiver vertex); touched set has at most six vertices and is connected before and after; full graph has a Hamiltonian cycle. Receiver internal edges fixed. No growth during testing; no mixed or receiver-only edits. The shared-centre control is an additional explicit restriction, not an assumed native physical law.

Source refers to a tracked eight-role patch within the ten source vertices. The carried Q8 group G acts regularly and shares its central sign swap Z with the receiver. Recompute the full selected group by enumerating Hamiltonian tours on the eight-role patch, their advance-by-two turns, whose squares preserve full adjacency extended by the shared receiver half-turn, and whose turns change full degree at every role. Include alternative half-turns. Selection is a model rule, not physical dynamics itself.

Class 8 means the selected group is exactly the carried G (the auxiliary rejected J need not still be present). Class 16 is G central product C4, and class 32 is G central product Q8, classified by actual group closure, centralizer of G, intersection {I,Z}, and multiplication exhaustiveness. The other category includes different groups, including some of order 8 or 16 that do not contain G. Receiver must retain exact G and its original raw commuting imaginary pair; otherwise explicitly label receiver-other. The source signed real linear spans for the three classes have dimensions 4, 8, 16 respectively; these are representation/algebra dimensions, NOT spacetime dimensions.

Hypotheses: recurrence in independently grown source shapes, reversible transitions within the family, and greater persistence or mobility under a route-blind law that does **not** screen only for Q8.

## Fresh growth and coupling

Use the previously studied QCYC-11 four growth policies, but fresh RNG seeds 202612270910+k (k=0..3) and independent 200,000 triangle-to-ten-vertex histories under each. Each split chooses uniformly among distinct edges belonging to some Hamiltonian cycle, attaches a new vertex to the endpoints and uniformly chooses endpoint-only/common-neighbour/union-neighbour wiring. Policy A deletes split edge in E/C, retains U; B retains E, deletes C/U; T deletes if common-neighbour triangle exists; I independently deletes with probability 2/3. No algebra test is used to choose growth moves. At n=10, scan all 45 eight-subsets for a regular Q8 group under the earlier full-host selector; this unbiased-growth screen uses broad cycle enumeration, not seven preselected intrinsic graph isomorphism types.

| Growth policy | Histories | Histories with source Q8 | Positive patches |
|---|---:|---:|---:|
| A | 200,000 | 44 | 44 |
| B | 200,000 | 8 | 8 |
| T | 200,000 | 18 | 18 |
| I | 200,000 | 7 | 7 |
| Total | 800,000 | 77 | 77 |

All 77 growth histories independently checked for compatible legal source insertion and Hamiltonian certificates. Deduplicate exact unmarked source graph isomorphism in generation order and exclude original BRIDGE-09 source shape (none matched original; 53 duplicates among new positives). Retain 24 distinct source shapes, one Q8 patch per shape. Direct turn enumeration verifies Q8 and J; relabel roles to align with the original group and commuting imaginary convention. For each source sample 512 independent four-row interface masks, receiver mates forced by Z, uniform 3-subsets of the 10 source vertices, seed 1042026. No expansion test is involved in selection. Of 12,288 mask proposals, 3,162 satisfy both carried Q8/J selectors, 1,416 have rank four and a full Hamiltonian cycle. Retain first qualifying mask per source shape. The 24 coupled roots are deliberately conditioned on a compatible algebra and rank-four interface, so these results are not unconditional rates for randomly grown coupled graphs.

## Exact recurrence census

For each root enumerate all symmetry-preserving edits in the same two edit families, including one or two replacements and all permitted unique centre correspondence frames. Enforce full Hamiltonicity and connected touched support; do not select or weight by group. Count outcomes separately per distinct source root.

| Unique carried class after edit | All outcomes | Rank-four outcomes |
|---|---:|---:|
| 8 | 752 | 605 |
| 16 | 595 | 503 |
| 32 | 61 | 61 |
| Other | 1,624 | 1,501 |
| Total | 3,032 | 2,670 |

All 24 distinct source graph shapes have rank-four class-16 expansions. Eleven have rank-four class-32 expansions. None required mixing source and cross-interface edits. The rank-four growth of the operation group is not peculiar to the BRIDGE-09 starting graph. Across all 3,032 legal outcomes, no ambiguity of the centre correspondence or receiver group loss occurred. The counts are occurrences in separate root neighbourhoods, not independent trial probabilities.

## Reversible three-edit loops

Check every rank-four class-16 and class-32 neighbour of each root with **unchanged source support and order**. Require a direct allowed one/two-edge edit joining the two, in the same two edit families. This constructs exact closed three-edit triangles:

    original 8 → expanded 16 → expanded 32 → exact original 8.

The opposite direction is also legal. The starting and final labelled graph (not only isomorphism class), source and receiver roles, signed interface rank four, and shared centre all agree. The selected groups contain the original Q8 throughout; each class is recomputed, not prescribed as an acceptance filter. The triangle count is a number of distinct choices of intermediate neighbours per root, not a count of autonomous events, nor a nontrivial holonomy. 10 fresh source roots contain 177 such triangles; the archived BRIDGE-09 root independently contains four. The eleventh fresh class-32-positive root did not have a direct triangle under this edit limit.

The direct all-tour selector independently reconstructs the 3,032 fresh legal outcomes and the triangle recount with identical counts; a brute enumeration at fresh root 1 independently confirms all 132 connected-touch/centre-preserving graph outcomes. Retained triangle witness states are exact full-graph certificates.

## Expanded-state immediate neighbourhoods

Use all 30 archive expansion outcomes and first rank-four expansion of each larger class in six fresh growth-order roots per class (12 fresh starts; some source roots appear in both cohorts). Do not choose by future mobility or stability. Record all legal shared-centre outcomes.

| Expanded starts | Starts | Legal outcomes | Class 8 | Class 16 | Class 32 | Other | Same-class genuine handoffs |
|---|---:|---:|---:|---:|---:|---:|---:|
| Archive class 16 | 26 | 3,248 | 538 | 1,006 | 382 | 1,322 | 0 |
| Archive class 32 | 4 | 472 | 8 | 132 | 192 | 140 | 0 |
| Fresh class 16 | 6 | 796 | 87 | 171 | 67 | 471 | 0 |
| Fresh class 32 | 6 | 793 | 22 | 210 | 235 | 326 | 0 |

Every archive class-16→32 and class-32→16 immediate transition retains rank four (382 and 132 respectively). Fresh rank-four counterparts: 59 of 67 class-16→32 and 161 of 210 class-32→16. These exist without preserving the starting class, and demonstrate reversible algebra-class transitions in the model. The 32 group is not an immovable isolated class, but no genuine same-class handoff is available immediately from these rank-four starts. This is not a general impossibility at different interface ranks or topology.

A concrete independent witness is fresh root 1 (growth policy A, trial 17,582; 32 source edges, 70 full edges). Its entire triangle is source-internal: the 24 interface links and receiver graph remain identical.

| Edit | Remove | Add | Pair degrees | Selected class |
|---|---|---|---|---:|
| Initial | — | — | (7,8,9,9) | 8 |
| 1 | (0,9),(1,9) | (0,1),(6,7) | (7,8,9,10) | 16 |
| 2 | (0,1),(6,7) | (0,5),(1,4) | (7,8,10,9) | 32 |
| 3 | (0,5),(1,4) | (0,9),(1,9) | (7,8,9,9) | 8 |

All edits have connected touched sets, full Hamiltonian certificates, and rank four. The last edge set is exactly the initial edge set. Explicit group labels track the unchanged roles; this is a change in the selected operation algebra, not physical propagation of a defect. The two expanded states have the same multiset of pair degrees, and different wiring.

## Route-blind stochastic tests

For the 42 expanded starting graphs in the previous census, run 50 ordinary topology-only trials and 6 shared-centre-control trials per start, up to 16 accepted edits. Run four cohorts (archive / fresh × class 16 / 32) with matched fixed seed streams 1092027 for ordinary and 1092026 for centre. These are counts from a finite set of deliberately selected expansion starts, not independent draws from a stationary population. Ordinary proposals choose source/interface and one/two replacements with equal probability as BRIDGE-09, reject non-connected touched sets or non-Hamiltonian graphs. The shared-centre control uniformly chooses a unique legal graph outcome preserving a possible tracked centre, then stops if there is no unique frame correspondence. There is **no group acceptance filter**; it can keep evolving through other algebra classes so long as centre tracking remains possible. Track class, exact order, signed rank, and the strict same-class genuine mobility criterion. Initial membership and group labels are not used to favour movement.

| Cohort | Law | Runs | Same class through first 2 edits | Same class through first 4 edits | At least one direct 16↔32 change | All 16 steps in 8/16/32 family |
|---|---|---:|---:|---:|---:|---:|
| Archive 16 | ordinary | 1,300 | 0 | 0 | 1 | 0 |
| Archive 32 | ordinary | 200 | 0 | 0 | 0 | 0 |
| Fresh 16 | ordinary | 300 | 0 | 0 | 0 | 0 |
| Fresh 32 | ordinary | 300 | 0 | 0 | 0 | 0 |
| Archive 16 | centre | 156 | 17 | 6 | 51 | 0 |
| Archive 32 | centre | 24 | 3 | 1 | 14 | 0 |
| Fresh 16 | centre | 36 | 2 | 0 | 9 | 0 |
| Fresh 32 | centre | 36 | 9 | 2 | 20 | 1 |

Ordinary: 2,100 runs, 2,124 accepted edits before tracking becomes impossible. Every run loses the centre, no two consecutive edits retain the initial class. Seven have the same class after first accepted edit. Eight runs change known class, including one independently selected rank-four class-16→32 edit from an archived expansion, without specifying a target. That witness loses tracked centre on the next accepted move; only its two valid tracked states are retained. No genuine same-class handoff. The fresh group of order 16 sometimes appears without containing G, so order alone is not evidence of class continuity.

Centre-conditioned: all 252 runs reach 16 edits (4,032 accepted edits) without centre tracking failure. Seventy retain their initial class after the first accepted edit, 31 for two edits, nine for four edits, none for eight. 140 trajectories change between known classes; 94 contain a direct 16↔32 transition. 163 trajectories leave the tracked algebra family and later recover a member of it. One fresh class-32 trajectory remains in the 8/16/32 family for all 16 accepted edits, but rank four does not last throughout. No genuine same-class handoff is observed. Other class-changing handoffs were not a primary measured endpoint of this protocol, so the absence of same-class mobility does not exclude travel in another class or via a class change.

Thus recurrence and reversible algebra transformation are strongly supported within the specified finite system, while autonomous, sustained particle-like mobility is not. Under the centre control, algebraic class changes and recoveries are much less exceptional than long same-class persistence. Do not conflate the availability of exact cycles with their frequency under ordinary unconditioned edits.

## Next test

The 1,624 other fresh-root outcomes are not necessarily uninteresting, just as BRIDGE-09's "failure" category turned out to contain larger structured groups. Enumerate their true group isomorphism types and signed matrix algebras (without insisting they contain the original Q8); distinguish reversible transformations from loss of the centre and test whether any class has better persistence. Then ask which graph-local features predict a stable class without using an abstract algebra oracle. No particle assignment is warranted.

## Reproduction & verification

Run `sh run.sh` in included bundle, Python 3 standard library plus C++17 compiler on an x86 BMI2-capable machine (the growth scanner uses bit extraction). The growth seeds and all 77 positive source histories are included. `prep10.py` independently verifies growth, labels Q8 and J, and constructs the fixed-seed coupled interfaces. `probe10.py` enumerates fresh and expanded neighbours; `triangle10.py` enumerates exact three-edit loops; `random10.py` runs each bounded cohort (no group-biased acceptance). `audit10.py` independently uses direct all-tour group selection instead of the cached shortcut on all 3,032 fresh outcomes, independently recounts all 177 triangles, brute-checks fresh root 1's connected neighbourhood, verifies every one of 59 fresh and 125 expanded saved rank-four neighbour witnesses, all 11 stored triangle examples, and each archived random path witness. Exact rational rank and actual group centralizer/product checks for the known classes. Code and outputs included, no quantum hardware.
