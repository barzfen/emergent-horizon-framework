# EHF BRIDGE-16 — One extra replacement opens full quaternion comparison

**Date:** 2026-12-27 (Australia/Brisbane). **Predecessor:** BRIDGE-15.
**Question:** Can a graph-selected Q8 be unpacked, move and reconstruct while the receiver reads its entire quaternion algebra at the endpoints and the same cyclic action throughout?

**Result:** Under the original move limit, a genuine one-role handoff and unchanged full-Q8-compatible readout are incompatible with the fixed cyclic comparison. Relax only the handoff from two to three balanced edge replacements, keeping at most six connected touched vertices, fixed receiver and all other constraints. This gives an explicit five-edit route matching all eight Q8 operations at both ends, and a stronger seven-edit route matching both directly selected noncommuting source generators with directly selected receiver generators. In both cases the exact integer link matrix stays fixed throughout and the middle carries C4 plus another commuting turn. These are guided existence results, not spontaneous motion.

## 1. Why full quaternion comparison imposes a stronger condition

For an invertible signed link matrix T, a faithful group-level comparison means there is a bijection f from source Q8 to receiver Q8 such that T A_g = R_f(g) T for every group operation g. All these signed permutation matrices are orthogonal. Thus TᵀT commutes with each source operation.

Two anticommuting orthogonal quaternion generators A,B satisfy A²=B²=−I and AB=−BA. A,B,AB are skew-symmetric. For any nonzero vector x the four vectors x,Ax,Bx,ABx are pairwise orthogonal with equal norms; they span R⁴. Take an eigenvector of the symmetric matrix TᵀT. Commutation implies that all four of those vectors have the same eigenvalue. Therefore TᵀT=cI for c>0 is necessary for full quaternion comparison. It is not sufficient; actual graph-selected receiver operations must also be checked.

BRIDGE-15's T has non-scalar Gram matrix and fails all other quaternion axes, even though its cyclic comparison is exact on four coordinates.

### Obstruction under the original edit families

Require the same source carrier p and receiver r throughout, both squaring to the shared half-turn Z, rank four, with exact T A=R T at every step. At fixed support, source-only rewires leave T unchanged. A balanced interface-only replacement of at most two edges preserving Z must remove and add a complete two-link orbit (receiver Z has no fixed vertex); receiver degree 3 forces both orbits to touch the same receiver pair. Hence T can change at most one row. If T and U both intertwine the same A and R, then Δ=T−U also intertwines. A nonzero rank-one Δ would have an R-invariant real line as image, impossible as R²=−I. Thus Δ=0.

A source-only one-role handoff forces rank loss (BRIDGE-14). For interface-only one-role changes, normalize the two signed order-four actions and the moving role as in BRIDGE-15. All 10,816 full-rank normalized old/new interface patterns with at most two replacements have identical T in the two carried frames. Therefore the exact same matrix must be retained along routes of these move families and one-role substitutions. The new exhaustive scalar-Gram screen (row-mask enumeration, not stochastic) finds:
- One replacement: 1,024 scalar-Gram patterns, all pure relabellings of departing and entering vertices.
- Two replacements: 384 scalar-Gram patterns, all pure relabellings.
- Zero non-relabel scalar-Gram patterns.

A fixed source graph admitting both old and new centres has the departing, entering and surviving opposite vertices as a twin triple (BRIDGE-14); their transpositions preserve source edges. A pure relabelling is therefore a full-graph isomorphism and is not a genuine handoff. Under these precise assumptions, a genuine single-role handoff preserving full-Q8-compatible T requires more than two edge replacements. This is not an obstruction to mixed simultaneous source/interface edits, other shapes of membership change, alternate observers, or a route that loses the exact cyclic comparison.

## 2. Minimal extension to three edge replacements

Keep 10 source and 8 receiver vertices, 24 cross-links (3 per receiver vertex), all graph-selected turn rules, unique carried centre, host Hamiltonicity and the connected touched region of **at most six vertices**. The only extension is one balanced 3-edge interface handoff. Stationary edits are still ordinary one- or two-replacement moves.

Exact normalized census at cost three gives 7,040 scalar-Gram patterns, of which 3,840 are not pure relabellings and all 3,840 have identical T across the handoff. Norm counts for the 7,040 are c=1: 6,144; c=2: 768; c=3: 128. Cost-four data were also enumerated as a structural check, but not used for the witness search. These are normalized ordered possibilities; not counts of independent physics systems.

Map the 3,840 templates into the 12 saved twin-source frames; ten have eligible source turns, two have none. Test each raw source inverse-pair representative and all four actually selected receiver turns, stop each seed once three distinct turn-pair positive witnesses are stored. 215,044 template/frame/turn combinations satisfy group-level full-Q8 potential (equal sets of T A_g and R_h T). 30,724 also satisfy the three-edge connected six-vertex legality requirement; 6,148 pass degree comparisons on both ends, unique role frame both directions, exact same C4×C2 group, fixed receiver, nonisomorphism and Hamiltonicity. Four of twelve seed cases yield positives. These are conditioned, possibly duplicated, positive-stopping counts, not unbiased rates. All twelve stored witnesses pass independent direct Hamilton-tour, signed link, and graph audits.

## 3. The five-edit group-level witness

Seed 8, first native handoff. Bounded stationary search at most 160 expansions per side, path length at most five stationary edits, priority from missing raw quaternion axes/degree conflicts; require constant T, same selected p and r, and only cyclic or abelian sector interiors. 16 and 7 expansions give:

Q8 original → C4×C2 → C4×C2 → handoff → C4×C2 → Q8 original.

Six states, 70 edges each, one genuine role-0 replacement 0→9, source internal graph unchanged at handoff. Endpoint graph nonisomorphic and symmetric difference 10 edges. The matrix
```
T = [[ 0,-1,-1, 0],
     [-1, 0, 0,-1],
     [ 0, 1,-1, 0],
     [-1, 0, 0, 1]]
```
has det(T)=4, TᵀT=2I. Thus it is a scaled orthogonal map, not a fitted inverse. All eight source Q8 operations match distinct receiver Q8 operations. One directly selected source axis maps to an operation generated by two receiver turns, not a directly selected receiver turn. This is a valid group-level comparison, but motivates the stricter test.

## 4. Stronger witness: both noncommuting axes directly selected

Search first and third stored turn-pair witnesses for each seed, with the same bounds and filters except at most 100 expansions per side and require every selected source generator to map to a selected receiver turn at both Q8 endpoints. Seed 8 fails on the right in two attempts; seed 9 first witness succeeds after 36 left and 49 right expansions. This gives an eight-state, seven-edit route.

Carrier p=(6,7,4,5,3,2,1,0) and receiver r=(4,5,7,6,1,0,2,3). In pair coordinates the exact link matrix, derived from actual unweighted adjacency, is

```
T = [[0,-1,-1, 0],
     [1, 0, 0, 1],
     [0, 1,-1, 0],
     [1, 0, 0,-1]]
```

TᵀT=2I and det(T)=4 at all eight states. Both selected noncommuting source generators p and b=(2,3,1,0,6,7,5,4) map to selected receiver generators r and s=(6,7,4,5,3,2,1,0), respectively. Their products map exactly, including order reversal: p b = Z b p, r s = Z s r. Every one of the eight operations has a unique match, the map preserves all 64 products, and the maps at the two endpoints are identical. Direct verification uses explicit signed eight-component vectors on all four basis inputs before and after applying each permutation, not just an inferred group name.

| State | Remove | Add | Selected source group |
|---|---|---|---|
| 0 | — | — | Q8 original |
| 1 | 0–6, 1–7 | 4–7, 5–6 | C4×C2 two orbits |
| 2 | 0–1, 8–9 | 0–3, 1–2 | same sector |
| 3 | 0–9, 1–9 | 6–7, 8–9 | same sector |
| 4 | 1–17, 9–12, 9–16 | 1–12, 8–16, 8–17 | same sector; role 1 moves 1→9 |
| 5 | 1–8, 6–7 | 0–1, 1–9 | same sector |
| 6 | 0–3, 2–9 | 0–9, 1–8 | same sector |
| 7 | 4–7, 5–6 | 0–6, 7–9 | Q8 original |

The unique three-edge handoff touches {1,8,9,12,16,17}; the touched region is connected before and after. Every other edit replaces exactly two edges. All eight states have 70 edges and a certified Hamiltonian cycle, fixed receiver graph and Q8, constant signed matrix T, and same selected carrier p/r. Roles start (0,1,2,3,4,5,6,7) and finish (0,9,2,3,4,5,6,7). Start and end are nonisomorphic unmarked full graphs, differ by ten edges in symmetric difference, and have exactly the same selected source Q8. The complete full-Q8 readout is restored at the endpoint and the cyclic action is continuously readable en route.

**Middle-sector limitation.** The second, commuting turn during the abelian sector does not have a raw receiver Hamiltonian turn in this receiver, even though its corresponding signed permutation exists algebraically. Direct middle-turn checks are recorded in audit16.json. The result is not a simultaneous full Q8 measurement while the source is unpacked, nor a demonstration of continuously transmitting all intermediate algebraic operations.

## 5. Interpretation
The distinction is now exact: four readable coordinates are not the same as faithful quaternion action. Retaining the latter at endpoints constrains the matrix to a scaled isometry; our old two-replacement rule cannot achieve a genuine full-rank one-role handoff with that continuous cyclic comparison. One extra balanced replacement, still in a connected six-vertex neighbourhood, removes that obstruction. Two noncommuting graph-selected axes are faithfully compared at both endpoints of the stronger route. We have constructed legal routes, not shown a local dynamics would choose them without guidance, nor established a physical particle, spin or propagation law. Next test: can the single three-replacement handoff be realised by a sequence of ordinary moves while keeping a weaker graph-derived comparison, or do autonomous rules naturally select three-edge cooperative events? The strict exact readout would be obstructed under the original separated move families as above.

## Reproduction
Run `bash run.sh` (Python 3, standard library). template16.py enumerates normalized scalar-Gram patterns; screen16.py maps them to source/receiver frames; detour16.py and direct16.py search bounded reconstruction routes; audit16.py independently verifies all 12 handoffs, both full routes, all exact quaternion endpoint products and signed-vector comparisons. audit16.json contains both explicit witnesses and all edges; template16.json preserves complete non-relabel templates, screen16-3.json records stop rules and counts. Prior input files are from BRIDGE-10–15.
