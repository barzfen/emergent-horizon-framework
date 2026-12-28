# EHF BRIDGE-29 — The three-equal switching-context gate

**27 December 2026 | Finite graph experiment | Exact algebraic criterion and conditioned simulations**

## Question

BRIDGE-28 separated genuine motion from the ability to keep switching. At the five-replacement/nine-vertex threshold, old root 2 admits 6,144 genuine matched quaternion handoffs, yet degree-change preference alone completed zero subsequent opposite-Q8 switches across twelve trials. Can the graph itself distinguish the safer handoffs without anticipating the future switch?

## The context variable

In the supplied four-opposite-pair partition, let the background degree (b_i) be the number of incident edges at either vertex of pair (i), **excluding** all connections to the other three pairs of its own patch. Include diametric, exterior and source-receiver crossing edges. Shared half-turn symmetry ensures each pair's two background degrees agree. These are four integers measured from the graph, not assigned masses or energies.

The odd-chord motif has a doubled pair connection (D=\{i,j\}), five single pair connections and odd transverse parity. Each vertex in pair (i) has total degree

    d_i = b_i + 3 + 1(i belongs to D).

An eligible turn compares degrees across two disjoint opposite-pair matchings: its projected axis is one of the three perfect matchings of four pairs. The rule requires unequal degrees along both matching edges, in addition to a raw Hamiltonian tour. Independent raw-tour enumeration of all 96 odd motifs finds exactly three inverse-turn sectors in each, one on each axis. When all four background degrees agree, the matching joining the two doubled endpoints and the two complementary endpoints is disallowed, while the two transverse matchings are permitted. The selected two sectors are the appropriate L or R quaternion generators.

### Exact criterion on this motif family

**All 96 odd motif patterns select exactly the same sectors as the equal-background reference if and only if:**

* all four background degrees agree; **or**
* exactly three agree and the singleton differs from their common degree by at least two.

Proof: Preservation of the reference mask for every doubled connection requires the nontransverse matching to be blocked for each of the three matchings. For that matching the two vertices of either compared pair are raised together or unraised together, so at least one of its paired background values must be equal. If no degree occurs at least three times, choose a perfect matching pairing unequal values: this is possible for all-distinct, 2+1+1 and 2+2 multiplicities. The corresponding nontransverse axis would incorrectly be permitted. If three match and the singleton differs by one, choose the doubled pair membership of the singleton and a common-degree pair so their degree increments cancel the offset; because they lie on opposite sides of the cut, a transverse matching then fails incorrectly. If the singleton differs by at least two, its comparison with any common-degree pair remains unequal irrespective of membership; the two other common-degree pairs in a transverse matching have unequal increments. The nontransverse matching still contains an equal-background pair whose increments agree. All equal is the original case. This proves the degree-axis equivalence using the independently verified raw-tour table. The result is for the supplied motif and selector, not arbitrary graphs.

An exhaustive finite independent check suffices for arbitrary **integer** offsets: sort the four background degrees and clamp each adjacent gap to 0, 1, or at least 2 (represented by 2). Every comparison depends only on differences 0 or ±1, because the motif increments are binary. Thus the 27 ordered-gap classes cover all integer backgrounds. Check every distinct permutation of each representative (365 ordered vectors), all 96 patterns. Exactly 9 ordered representatives pass, comprising gap classes (0,0,0), (0,0,2), (2,0,0); checks for every class also establish these are the only classes for which all 96 patterns select a Q8 group. Two independent anchored-tour enumerations reproduce the criterion.

## Exact handoff census

The handoff generator is unchanged. It evaluates the context gate from a proposed endpoint only; no future route, isomorphism, starting template or group closure is used for the gate.

| Root and budget (replacements/touches) | Matched Q8 motif handoffs | Genuine | Genuine passing context gate |
|---|---:|---:|---:|
| 15, 4/6 | 4,096 | 1,536 | 1,536 |
| 21, 4/6 | 2,560 | 512 | 512 |
| 2, 5/9 | 14,848 | 6,144 | **1,536** |
| 2, 6/10 (additional primary census) | 74,752 | 48,896 | 10,496 |

All three original budget censuses independently reproduced by explicit 96-pattern/peripheral enumeration. The 6/10 count is a primary enumeration extension; its passing contexts receive full independent component certification below.

Old root 2 at the five/nine threshold divides especially cleanly by sorted source offsets:

| Background offsets | Match-preserving legal handoffs | Genuine | Gate |
|---|---:|---:|---|
| (4,6,6,6) | 8,704 | 0 | pass |
| (2,6,6,6) | 1,536 | 1,536 | pass |
| (4,4,6,6) | 1,536 | 1,536 | fail |
| (5,5,6,6) | 3,072 | 3,072 | fail |

One quarter of genuine cost-five handoffs retain the complete reference selector over the motif family. The previous failed animation displayed context (6,6,5,5), whose two-plus-two multiplicity is a failure despite instant Q8 agreement and full rank.

## Full component certification (additional local-edit and Hamiltonian constraints)

The algebraic context gate certifies selector equivalence, **not on its own** global legal closure. Enumerate all maximally turning stationary local edits including nonmotif alternatives, without the full Hamiltonian constraint; then check every required full graph. From the 25 normalized endpoint contexts of root 2 at six/ten, six pass the context gate. All six have the complete BRIDGE-RATIO-01 switching component: 96 states per patch; six masks, 16 states per mask; four maximal-turnover driver choices (two per target), 1,536 connected matched receipts, eight successor receipts; 3,072 intermediate mismatches. Each has 4,608 explicit Hamiltonian certificates, 12,288 directed receipt arcs and 24,576 ordered driver/reply choices. Independently verified **27,648** full Hamiltonian graphs; 1,152 patch states and 4,608 directed local arcs. The six contexts are normalized relative to carried source role coordinates and both exterior labels, not asserted distinct up to arbitrary unmarked isomorphism.

The two contexts visited at five/nine are among those certified: (6,6,4,6) and (6,6,2,6). All 1,536 genuine gate-passing handoffs at five/nine therefore land in one of the fully certified stationary mechanisms. The wider six/ten contexts include some genuine changes with unchanged degree histograms, independently establishing why histogram change is only a sufficient nonisomorphism indicator, not a universal discriminator.

## Route-blind conditioned replay on old root 2

Run the same five/nine budget at root 2 with the new background-offset gate: restrict legal matched odd-motif handoffs to those passing the gate and prefer a changed degree histogram among survivors. If no passes, do not move, then try the previous graph-side T/M switching rule. Initial templates, future edits, graph isomorphism and support history are never used at choice time. The first 12 seeds match BRIDGE-28 (seed 28002000 + trial); twelve further seeds test repeatability. These are not independent newly grown geometries and do not define an unconditioned EHF move law.

| Policy | Trials | Completed 12-switch horizon | Handoffs | Genuine | Novel genuine supports | Completed switches |
|---|---:|---:|---:|---:|---:|---:|
| Previous uniform (BRIDGE-28) | 12 | 1 | 45 | 16 | 15 | 35 |
| Previous degree preference (BRIDGE-28) | 12 | 0 | 12 | 12 | 12 | 0 |
| Offset + degree, same initial seeds | 12 | **12** | 136 | 71 | 39 | **144** |
| Offset + degree, further seeds | 12 | **12** | 132 | 53 | 29 | **144** |
| Offset + degree total | **24** | **24** | **268** | **124** | **68** | **288** |

Each of the 24 runs has genuine movement, 22 have at least two novel genuine supports. Independent replay verifies 868 states and 844 accepted edits, all Q8 both patches, full signed rank and odd motif throughout, valid Hamiltonian certificates, legal edit footprints and correct switching counts. Twenty epochs remain stationary. Of 268 handoffs, 153 visit the normalized (6,6,4,6) context (54 genuine) and 115 visit (6,6,2,6) (70 genuine). Full stationary component certificates cover both; no claim of global combined transport closure.

Strong trial 3 has twelve handoffs (seven genuine and five novel supports) and twelve completed opposite-Q8 switches. All 36 actual edits are recorded. The initially immobile geometry repeatedly returns to its original background offset family and switches to the alternate family (6,6,2,6) on genuine changes; no initial support restored by design.

## Exact contrasting witness

Starting source interior 1, receiver interior 1, both initially matched Q8 mask BF, offsets (6,6,4,6). Two legal genuine handoffs each five replacements and nine touched:

* Unsafe: carried vertex 9→4, offsets (4,6,4,6); immediate Q8 preserved. Under source-driven T/M, both sides agree on BD, C4 × C2 rather than Q8.
* Safe: carried vertex 8→3, offsets (6,6,2,6); immediate Q8 preserved. Under identical source-driver and seed-zero choice rule, both agree on AD, the opposite quaternion group.

Exact accepted edge lists, group operations, source/receiver masks and full Hamiltonian certificates are stored in witness29.json. Note that the two handoffs have different departing carriers, but the exact same prepared starting graph, replacement and touch costs. The replay is illustrative; the census and full-component certificates, not a specially chosen path, substantiate the claim.

## Reproduction

Python standard library. Input roots25.json and joint_component_ratio.json from BRIDGE-RATIO-01; repeat27.py and supporting routines reused. Use:

```sh
python context29.py
python handoff29.py 15 4 6
python handoff29.py 21 4 6
python handoff29.py 2 5 9
python handoff29.py 2 6 10
python certify29.py
python verify_component29.py
python guided29.py
python verify29.py
python witness29.py
```

Algebra, census, independent verification, full component certificates, all trial histories and representative paired witness included.

## Interpretation and next step

The shape-changing gate and continued-algebra gate are distinguishable: the latter depends on background degree composition across the four opposite pairs. None of this assigns physical dimensions, charge, mass, spin, or a QFT dynamics. This is a precise graph-derived necessary-and-sufficient selector criterion on a bounded motif class plus individually certified examples of legal mathematical transport. It strengthens the potential mathematical paper substantially: an exact condition, a counterexample when it fails and a prospective validation on the entire fixed-context switch component.

Next ask whether a growth procedure that is **not** conditioned on this degree pattern generates the motif and permitted offsets naturally, and whether these permissions persist when the common centre/partition is no longer protected. In particular, quantify how often the all-equal and three-equal alternatives arise under matched growth controls, not just hand-picked examples.

## Visual replay

"EHF - The three-equal quaternion gate.mp4" gives a side-by-side exact replay of witness29.json: identical starting graph, two distinct genuine five-replacement/nine-touch support handoffs, then source and receiver T/M edits with the same fixed seed. Route A initially retains Q8 BF but its (4,6,4,6) background fails the context gate. It ends with matched BD and the commuting group C4 × C2. Route B retains Q8 BF with background (6,6,2,6) passing the gate; its next matching switch yields Q8 AD. Pair-coloured vertex numbers refer to fixed graph labels, gold rings identify role substitutions, green rings show the affected set, red dashed links indicate removals, green links additions. During the background-degree scene the source inter-pair connections are dimmed but remain present in the graph; the numbers are per-vertex counts outside those inter-pair chords. No intermediate graph state is invented. The renderer checks exact initial identity, handoff cost, touch and nonisomorphism, all Hamiltonian cycles, shared half-turn, signed rank-four interface, degree offsets, and independent group classifications. Run `python animate_bridge29.py` with Pillow and FFmpeg (51 seconds, 1280×720, 24 fps, H.264).
