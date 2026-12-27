# EHF BRIDGE-15 — Both complex planes, one fixed receiver
**Date:** 2026-12-27 (Australia/Brisbane). **Predecessor:** BRIDGE-14.

## Question and answer
BRIDGE-14 kept all four signed channels full rank but only one complex plane was faithfully readable by an unchanged graph-selected receiver turn. Can the whole four-dimensional signed state be read, with the same graph-derived cyclic action throughout a genuine Q8 unpack/handoff/repack?

**Yes, as a guided existence construction in the current finite graph model.** A seven-edit witness keeps the very same invertible signed adjacency matrix and the same selected source and receiver turns through every state. It reconstructs the opposite Q8 family on a genuinely different graph and support. The cyclic action is faithfully read on the whole signed space, including arbitrary simultaneous inputs in both two-dimensional invariant planes. This is not a demonstration of autonomous travel or full Q8 measurement.

## Exact combinatorial search
We retain the BRIDGE-14 rules: 10 source vertices, 8 receiver vertices, fixed receiver graph, each receiver vertex linked to exactly 3 source vertices, shared half-turn Z, graph-selected turns T=h² whose square preserves the joint graph and whose single turn changes degree everywhere. Rewiring replaces one or two edges with the same number, touches at most 6 vertices, and has connected touched regions before and after. Source-only and interface-only edits are separate. Full host Hamiltonicity is required.

Let A and R be signed permutation matrices of selected source and receiver turns with A²=R²=−I, and T the integer cross-link difference matrix. Require det(T)≠0 and TA=RT on the entire 4D real signed space, not merely on a prepared coordinate plane. No learned weights or changes to the observer.

For a one-role interface handoff normalize the old roles to 0..7, new roles to (8,1,2,3,4,5,6,7), and both turns to (2,3,1,0,6,7,5,4). This is without loss for two order-four permutations squaring to Z: relabel each of their two four-cycles while preserving opposite-pair structure; start the source's first cycle at the departing role. The other unused source vertex is 9. The canonical relabelling is undone for all actual graphs.

Each representative receiver row mask has 120 possible three-element source subsets. Its mate is fixed by the appropriate Z. Enumerate 120² old/new representative masks, retaining those with at most two total replacements across the two rows (1,632 pairs). For the two output rows belonging to an invariant receiver plane, the second signed row is forced by the first via row multiplication by A and the sign of R. Join the old/new pairs using these exact row relations; 36, 80, 248 two-receiver-pair blocks have cost 0, 1, 2 respectively. Combine two such blocks with total cost 1 or 2 and require det(T),det(U) nonzero. All 10,816 admissible-by-interface-constraints normalized patterns have T=U, without assuming that equality. Of these, 9,536 are precisely the transposition of departing and entering vertices and 1,280 are not. These counts are ordered interface possibilities, **not** independent graph shapes or a statistical survival probability. Source graph legality, uniqueness of centre, degree filter, Hamiltonicity and actual isomorphism are tested separately.

Map all non-pure-relabel templates into the 12 archived twin-source frames identified in BRIDGE-14, for each raw source fixed-Z inverse-pair representative and each of the four receiver raw degree-changing turns. Two frames have no raw eligible source turn to test. For each remaining frame, stop when three distinct (source turn, receiver turn) positive witnesses have been stored, or exhaust the patterns. Across 71,684 frame/turn/template combinations: 30,724 legal; 10,244 pass the source degree filter on both sides, unique frame both directions, same selected two-orbit C4×C2 sector and unchanged receiver G; all 10,244 are nonisomorphic full graphs with Hamiltonian certificates. Four of 12 source cases give positives; each supplies three stored handoffs, all 12 independently verified with direct all-tour enumeration, full integer matrix equation and explicit signed basis vectors. Counts are deliberately conditioned and positive-stopping, not frequencies or independent discoveries.

## Seven-edit reconstruction
Use first saved native receiver witness from each positive source case in seed order. Search separately from each side with a fixed source role frame, exact same T, same selected p and r, original receiver G, unique centre and abelian intermediate group. At most 120 expanded stationary states per side and at most five edits; priority favours missing raw quaternion axes and degree conflicts. Seeds 8 and 9 fail to reach the required Q8 on the left within the bound. Seed 10 reconstructs both sides (82 and 52 expansions). No claim that the graph selects this path under unbiased dynamics.

Carrier p=(4,5,6,7,1,0,3,2); receiver r=(4,5,7,6,1,0,2,3). In pair coordinates (0/1,2/3,4/5,6/7), their signed matrices are

```
A = [[ 0, 0,-1, 0],       R = [[ 0, 0,-1, 0],
     [ 0, 0, 0,-1],            [ 0, 0, 0, 1],
     [ 1, 0, 0, 0],            [ 1, 0, 0, 0],
     [ 0, 1, 0, 0]]            [ 0,-1, 0, 0]]

T = [[ 0,-1, 0,-1],
     [ 0,-1,-1, 0],
     [ 0, 1, 0,-1],
     [-1, 0, 0, 1]]
```

The same T has determinant −2 and TA=RT at every step; no inverse of T used to create R, no changing observer or graph-dependent fitted readout. The direct test applies p to each of the four explicit signed 8-vector basis differences before sending and independently applies r after sending, using raw binary cross adjacency, yielding equal full receiver vectors each time. By linearity this proves equality on every real signed input. Unlike the one-plane readout in BRIDGE-14, the output may mix coordinate planes, but nothing is lost and the complete cyclic operation is preserved.

| State | Remove | Add | Selected group |
|---|---|---|---|
| 0 | — | — | Q8 opposite |
| 1 | 2–6, 3–7 | 2–9, 3–9 | C4 |
| 2 | 0–3, 1–2 | 2–4, 3–5 | C4×C2 two orbits |
| 3 | 0–1, 4–5 | 0–5, 1–4 | same sector |
| 4 | 4–13, 9–12 | 8–12, 8–13 | same sector; role 4 moves 4→9 |
| 5 | 0–9, 1–5 | 0–1, 5–9 | same sector |
| 6 | 2–9, 3–5 | 0–3, 1–2 | C4 |
| 7 | 2–8, 3–8 | 2–7, 3–6 | Q8 opposite |

All eight states have 70 edges, a Hamiltonian cycle, fixed receiver graph and receiver Q8, 24 cross edges; both selected turns are unchanged in carried coordinates. Step 4 is the unique membership substitution and source internal graph is unchanged then. The source roles change from (0,1,2,3,4,5,6,7) to (0,1,2,3,9,5,6,7). Endpoints are nonisomorphic full graphs, with 18 edges in symmetric difference. Direct all-tour checks validate all states and legal edits.

## Limit: cyclic readout, not full quaternion readout
At the endpoints test every one of the eight source Q8 operations against every one of the eight receiver Q8 operations: exactly I, Z, p, p⁻¹ have a matching receiver operation. Both independent noncommuting quaternion axes are **not** faithfully transmitted. TᵀT is not scalar and its written matrix is recorded in audit15.json. The full-rank cyclic readout is strictly stronger than BRIDGE-14, but it is not a demonstration of transmitting the entire quaternion algebra.

A natural next question is whether a receiver can preserve two anticommuting source generators simultaneously at the Q8 endpoints while carrying the exact cyclic subgroup between them. Separately, a target-blind recurrence test is still needed. We have not derived physical particle identity, physical spin, time propagation, quantum measurement, or an autonomous graph-native evolution law.

## Reproduce
Run `bash run.sh` (Python 3, standard library). template15.py exhausts normalized interface patterns, screen15.py checks the archived source frames, detour15.py performs the bounded fixed-matrix reconstructions, and audit15.py performs the direct full-tour, explicit signed-vector and Q8 endpoint comparison checks. audit15.json includes all graph edges and exact matrices. The included prior source data are from BRIDGE-10–14. 
