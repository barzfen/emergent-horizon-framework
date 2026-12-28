# EHF BRIDGE-28 — The cost of moving, and the cost of keeping the mechanism

**27 December 2026 | Finite graph experiment | Working research note**

## Question

BRIDGE-27 found that one prepared geometry (old root 2) could switch indefinitely yet had no legal support handoff within four edge replacements and six touched vertices. Two other geometries (indices 15 and 21) were mobile. Can we derive the obstruction from local graph incidences? Can we prefer genuine support changes without querying an isomorphism oracle, and does the wider budget preserve switching?

## Graph-side lower bound

Use the 96 source states in each of the three certified stationary components (1,536 matched starts per component including the 16 matching receiver variants). Consider all eight departing source roles and both available exterior vertices. The receiver interior remains fixed during each support substitution; preserve the new shared half-turn, rank-four signed comparison, three crossing edges per receiver vertex, source/receiver exact sector match, odd doubled-chord motif, edge counts, induced connectivity of the touched vertices before and after, and a full Hamiltonian cycle. One replacement means one deletion plus one addition.

Let C be the minimum number of crossing-edge deletions required by the new signed interface; independently enumerate all four choices of each receiver row pair. In these three initial geometries neither exterior vertex has a crossing edge. For that special case C equals the crossing degree of the departing vertex v: each asymmetric row must transfer its signed link from v to the arriving vertex, and each symmetric row containing v must either transfer that link to the new role or change the two-link symmetric pair. At least one deletion per such row is necessary; directly relabelling v and the arriving exterior vertex attains the bound. This argument does not generalize unchanged to nonzero exterior crossing degree. All 48 root/frame combinations verify C = d_cross(v).

Let M count the two-edge source half-turn orbits with exactly one edge present, for the *proposed* new half-turn. Each such orbit requires at least one edge toggle to become invariant. A balanced source replacement supplies at most two toggles, so the necessary cost is

    B = C + ceil(M/2).

No collective result or target group is used to compute B. The two terms describe different parts of the same graph: interface connectivity and repair of shared symmetry. This is a lower bound, not a sufficient legal-mobility rule; motif, match, footprint, connectivity and Hamiltonicity impose additional constraints.

| Root | Role substitutions over 96 source interiors | Pass B ≤ 4 | B distribution |
|---|---:|---:|---|
| 2 | 1,536 | 0 | 5:576; 6:864; 7:96 |
| 15 | 1,536 | 352 | 3:64; 4:288; 5:576; 6:224; 10:96; 11:288 |
| 21 | 1,536 | 256 | 3:32; 4:224; 5:608; 6:288; 9:96; 10:288 |

Root 2 has C=3 for every departing role and at least M=4. Thus every role substitution requires at least five balanced replacements, even without any footprint cap and without protecting Q8. In the other initial geometries C=1,3,7 according to the departing role. The locally lightly connected roles are the only ones that can move within budget four.

## Exact budget/footprint contrast

Counts are labelled starting-state/edit transitions, not distinct unlabelled graphs or frequencies. Preserve both Q8 actions and the exact matched eligible-sector set *at the handoff*. Genuine means full unmarked endpoint graphs are nonisomorphic.

| Root | Max replacements / max touched vertices | Legal matched motif/Q8 handoffs | Genuine |
|---|---:|---:|---:|
| 2 | 4 / 6 | 0 | 0 |
| 15 | 4 / 6 | 4,096 | 1,536 |
| 21 | 4 / 6 | 2,560 | 512 |
| 2 | 5 / 8 | 8,704 | 0 |
| 2 | 5 / unrestricted (18) | 14,848 | 6,144 |
| 2 | 6 / 10 (exploratory) | 74,752 | 48,896 |

At cost five in root 2, every isomorphic handoff touches exactly seven vertices (8,704); every genuine handoff touches exactly nine (6,144). This is an exact threshold within the tested family: cost four is excluded by a mathematical bound regardless of footprint; cost five needs nine touched vertices for genuinely different endpoints. Cost six/ten is an additional primary-enumerator exploratory census, not independently fully enumerated.

In the original budget-four roots, all 2,048 genuine handoffs cost four and touch six. There are also 1,536 cost-three, five-touch handoffs, all isomorphic. The remaining 3,072 isomorphic handoffs cost four and touch six.

An unusually clean paired witness uses root 2, source interior 0, receiver interior 0, and identical departure/arrival vertex 9→3 in both cases. Both have five replacements (two source and three crossing); at seven touches, the graph is only relabelled, while at nine touches its degree multiset changes. Both immediately retain the exact same Q8 action and full signed rank. Exact edge lists and Hamiltonian certificates are in mobility28_2_5_18.json.

## Local invariant instead of a graph-isomorphism oracle

A degree histogram is invariant under graph isomorphism. Comparing the degree counts before and after only on touched vertices suffices: unchanged vertices' contributions cancel. Prefer current admissible proposals whose degree histogram changes. This guarantees nonisomorphism, but equality of histograms cannot generally certify isomorphism.

In the three budget-four components it detects **all 2,048 genuine transitions and rejects all 4,608 isomorphic matched motif transitions**. At the exact root-2 cost-five threshold it detects all 6,144 genuine transitions and rejects 8,704 isomorphic ones. At the exploratory six/ten budget, the same detector finds 46,080 of 48,896 genuinely nonisomorphic endpoints, missing 2,816; this is not an exact universal isomorphism criterion.

### Fresh-seed policy comparison

For indices 15 and 21, 12 seeds per arm per root (seed 28000000 + root*1000 + trial), 12 epochs each. Same legal candidates and stationary T/M switch policy as BRIDGE-27. Uniform picks any legal motif/mask-preserving handoff; degree preference picks among changed-histogram candidates if present, otherwise uniform. Track genuine and novel support only after the chosen move. No destination, isomorphism, starting group or history consulted by the handoff chooser. These are new seeds on the same prepared geometries, not held-out geometry. The two arms have shared initial seeds, not identical random actions after state-dependent draws.

| Root | Policy | Full 12-switch runs | Handoffs | Genuine | Novel genuine supports |
|---|---|---:|---:|---:|---:|
| 15 | Uniform | 12/12 | 96 | 28 | 18 |
| 15 | Degree | 12/12 | 99 | 63 | 49 |
| 21 | Uniform | 12/12 | 73 | 26 | 19 |
| 21 | Degree | 12/12 | 51 | 32 | 24 |
| Total | Uniform | 24/24 | 169 | 54 | 37 |
| Total | Degree | 24/24 | 150 | 95 | 73 |

All 576 switches completed, with both Q8 groups, odd motif and rank four checked at all 1,519 stored states, 1,471 edits. Genuine moves rose from 54 to 95, novel genuine supports from 37 to 73. Preference is not a direction-of-travel, speed, force or mass law. It selects an isomorphism-breaking structural change, not continued spatial motion by native EHF dynamics.

## Wider locality exposes a second obstruction

Repeat the fresh-seed protocol on initially immobile root 2 at five/nine. Uniform: 12 trials, 45 handoffs, 16 genuine, 15 novel genuine; 35 completed opposite-Q8 switches and just one full 12-switch horizon. That successful trial (trial 1) has 3 genuine handoffs, 2 novel supports, and both patches Q8 at all intermediate states.

Degree preference: all 12 trials immediately pick genuine new supports, but **zero complete even the first opposite-Q8 switch**. Five fail with matched order-eight groups that are not Q8; seven end mismatched. The direct handoff retains rank, odd motif and the matched Q8 in both patches, yet the subsequent ordinary T/M turnover/reply stops preserving the original switching mechanism. All 197 stored states and 173 edits independently audited, including failures. We do not infer indefinite motion from the one successful run.

This is a useful negative result: there are at least two distinct gates, first the legal structural handoff, second the ability of the resulting graph to support a full stationary switching component. The odd motif that was sufficient *within the previously certified fixed contexts* plus the instant group match is not sufficient for a repeatable switch in arbitrary new contexts. Merely widening locality or selecting a degree-changing shift may trade mobility against algebraic continuity.

## Reproduction

Python standard library. Input roots25.json, joint_component_ratio.json and handoff27.json copied from earlier experiments. The primary enumerator enumerates source half-turn orbit repairs and all possible crossing choices, then tests motif and current sector match. The independent enumerator explicitly constructs the 96 odd chord patterns, all size-three receiver row subsets and peripheral orbits; it independently checks exact groups, affected-set connectivity and unmarked isomorphism using the alternate implementation. It reproduces all primary budget-four matched counts and the root-2 unrestricted cost-five counts with the exact touch breakdown. All Hamiltonian certificates are validated. Both replay auditors recompute signed interface, symmetry, algebra and edge legality; expanded replay includes departures from Q8.

```sh
python mobility28.py 2 4 6
python mobility28.py 15 4 6
python mobility28.py 21 4 6
python mobility28.py 2 5 8
python mobility28.py 2 5 18
python mobility28.py 2 6 10
python guided28.py
python guided28_expanded.py
python verify28.py
python verify_expanded28.py
```

All JSON outputs, witnesses, script sources and verification results included. No external dependencies.

## Interpretation and next question

The stuck geometry is not intrinsically immobile. It has a larger structural rearrangement threshold: five replacements/nine touched for genuine direct change, versus four/six in the other prepared contexts. This is **not physical mass**. The wider budget can get the structure moving, yet often damages the graph-side switching mechanism despite immediately retaining Q8. Define the local context condition that continues to enable exact sector turnover after a handoff; then derive whether the growth process naturally generates that condition. For a focused mathematical paper, the distinction between an invariant, its local legal motion, and preservation of its full switching component is important. Physical particle identity or a dynamical law independent of supplied conditions remains unestablished.

## Exact visual replay

"EHF - The two gates of mobility.mp4" compares the actual isomorphic seven-touch and genuine nine-touch handoffs from identical root-2 source/receiver interiors (0,0), both changing role 9→3 at cost five. The nine-touch endpoint is exactly the first accepted handoff of expanded degree-policy trial 7. Its two subsequent accepted stationary edits produce source mask BD, then receiver mask BD. In both patches the common group now has order eight, is abelian, has three nonidentity involutions and elements of order four: C4 × C2, not Q8. Signed comparison rank four remains intact. The rendered graph positions are fixed; colours show carried pair membership, dashed red edges mark removed links, green edges mark newly added links, green rings mark touched vertices, and gold rings mark changed role membership. Degree histograms compare the same fixed graph before and after (outline = initial). No invented intermediate graph states. The renderer independently verifies the exact witness match, graph isomorphism contrast, group classification, shared signed interface and Hamiltonian cycles. Run `python animate_bridge28.py` with Pillow and FFmpeg (51 s, 1280×720, 24 fps H.264).
