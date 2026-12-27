# EHF BRIDGE-12 — Target-blind persistence, loss, recovery and a second centre

Date: 2026-12-27 (Australia/Brisbane). Predecessor: BRIDGE-11. Finite combinatorial toy model, no quantum hardware or physical-particle identification.

## Method

Test all nine observed embedded-type categories (identity; cyclic C4; both C4×C2 orbit types; original and alternate Q8; both Q8·C4 variants; Q8·Q8). Select first rank-four neighbour per type/root, first six roots for each type: 54 predetermined starts (some growth roots recur across strata). No future outcome used to choose them. Receiver internal graph fixed, three cross edges per receiver vertex.

- Ordinary topology-only: 32 replicates/start, 1,728 runs, 27,648 accepted edits. Equal probability source/interface and one/two replacements; uniform within each category. Reject only connected-touched or Hamiltonian invalid edits. Continue after centre and algebra loss. Rank observed, not protected. Fixed initial source support for comparison does not constrain sampler. Seed 1202026 + 101×root + 100003×type index.
- Shared-centre control: 6 replicates/start, 324 runs, 5,184 edits. Uniform among distinct legal graph outcomes with unique shared-centre continuation, same frame or one role substituted. No group, rank, future state or direction filter. Seed 1202027 with same offsets. Explicit centre protection, not ordinary dynamics. All 5,184 direct selectors agree with fast selector.
- Replay ordinary paths with an observer exhausting all 4,725 source involutions of type four transpositions and two fixed vertices on ten source vertices, extended by reference receiver Z. Cross-neighbour signatures and source adjacency invariance find every such support/centre without initial source-role labels. Compare with brute enumeration at all 54 start states and three selected ticks each (216 checks). Directly verify all 16 nonidentity centre occurrences. Bounded to specified receiver and source/receiver partition, not arbitrary EHF graphs.

## Ordinary results

10/1,728 retained initial shared centre at first edit; zero continuously retained it beyond first. Seven retained original exact group at first edit. Exhaustive all-support/centre search finds only 18/27,648 accepted states with shared centre, all on original support and centre. Seven states contain quaternion-family groups, six at rank four. No alternative support or centre found. Four runs rediscover quaternion-family group after a loss; all four at second edit, same algebra type as initial. Three exact undo operations; one genuinely different final host. No sustained unprotected persistence or travel.

### Exact non-undo recovery

Root 2, alternate order-16 start, ordinary replicate 29. All three graphs have 68 edges; receiver and cross interface unchanged, rank four in tracked coordinates throughout.

| Edit | Removed | Added | Centre | Selected group |
|---|---|---|---|---|
| Start | — | — | present | alternate Q8·C4 |
| 1 | (5,6) | (1,5) | absent | identity only |
| 2 | (4,7) | (0,4) | restored | alternate Q8·C4 |

The edits are two distinct single-edge replacements. Final host is nonisomorphic to initial under exact unmarked isomorphism. Both endpoints have order 16 and M2(C) algebra *type*; their intersection is exactly the commuting Q8 subgroup C (eight operations). The extra original C4 axes differ, so not the same full group. Paired degrees (8,7,9,8) → intermediate unequal paired degrees (8,9),(7,7),(9,9),(7,8) → (9,7,9,7). The intermediate rank is a matrix statistic in old coordinates, not an invariant signed representation while centre is absent. Receiver and interface unchanged. Sampler was not told to repair or preserve the centre. Rare recovery witness, not evidence of reliable self-repair or persistent motion.

## Centre-conditioned control

| Initial type | First edit same type / 36 | Four continuous | Eight continuous | Sixteen continuous |
|---|---:|---:|---:|---:|
| Identity | 17 | 4 | 0 | 0 |
| C4 | 15 | 4 | 1 | 0 |
| C4×C2 two orbits | 18 | 3 | 0 | 0 |
| C4×C2 transitive | 20 | 1 | 0 | 0 |
| Q8 original | 8 | 0 | 0 | 0 |
| Q8 opposite | 11 | 1 | 0 | 0 |
| 16 original | 6 | 1 | 0 | 0 |
| 16 opposite | 10 | 0 | 0 | 0 |
| 32 both | 14 | 0 | 0 | 0 |

168/324 leave and later recover initial type; 122 recover exact starting group after break. Of 180 initial quaternion-family runs, 83 stay in family after one edit, 14 through four, three through eight, none for all sixteen. 98/144 initially non-quaternion runs later visit quaternion-containing group. Across all 324, 130 identity→quaternion-family accepted transitions, 73 at rank four at both endpoints. Identity means no nonidentity selected source turn, not an empty graph. One rank-four opposite Q8→original Q8 switch; 87 runs contain at least one rank-four change between quaternion-family types.

Nine runs have 12 genuine (nonisomorphic full host) one-role substitutions: four C4→C4, three two-orbit C4×C2→same, two identity→identity, two C4→two-orbit C4×C2, one identity→two-orbit C4×C2. All nine same-type genuine edits preserve exact group in carried frame (two trivial identity). No quaternion-family-to-family genuine handoff. Smaller commuting groups are now mobility candidates under constrained centre rule; signed rank not necessarily preserved. Example root 1, order-32 start, replicate 3, edits 13 and 14 carry two-orbit C4×C2 with rank three, support 6→9→6, both nonisomorphic. Back-and-forth, not onward propagation.

## Another order-32 group: two distinct squares

One of 5,184 centre-conditioned steps, root 8 initial order 32, edit 14, selects a 32-element group outside BRIDGE-11 fixed-centre taxonomy. Remove (2,9),(3,9), add (2,3),(8,9). Eight selected directed turns have two distinct squares: Z=(0 1)(2 3)(4 5)(6 7) and Z'=(0 2)(1 3)(4 5)(6 7). Both extend to full-host automorphisms with reference receiver half-turn. Neither is central in selected group. Exact group invariants: element orders 1:1, 2:11, 4:20; centre order two; lower central series orders 32→4→2→1 (nilpotency class three). Previous 32-element central product orders 1:1, 2:19, 4:12; class two. These are not isomorphic. Only 16/32 elements commute with Z; old four-dimensional signed-pair sector is not invariant under entire group. Full eight-dimensional permutation representation matrix-span dimension 20; Z-preserving subgroup signed span dimension six. The fixed-centre ceiling was expressly conditional on each selected turn squaring to Z. The alternative group is retained with full permutation table and witness; no asserted abstract group name or physical interpretation.

## Interpretation and next question

Broadening taxonomy avoids discarding structures but does not solve persistence. Ordinary rewiring destroys the shared-centre structure almost immediately; the conditioned control allows births, recoveries and lower-order commuting group handoffs. Rare non-undo recovery preserves the same Q8 core but changes extra axis. Next exhaust independent two-single-edge breaks/repairs of the centre and compare literal undo, isomorphic and nonisomorphic repair; test repeated travel of simpler commuting structures without protecting their group. Extend group detection to multiple admissible centres and invariant subspaces. No physical particle or spontaneous stable dynamics established.

## Reproduction

Run bash run.sh (Python 3 standard library). All BRIDGE-11 inputs needed by reusable core included. summary12.json includes per-type transition counts, exact repair, alternate group and audit. ordinary/centre/scan JSON files contain per-root counts and deterministically chosen witnesses. Audit: 31 saved trajectories, 406 states directly verified for edge legality, Hamiltonian cycle, centre, group and rank; all 5,184 centre-conditioned steps directly checked during sampling.
