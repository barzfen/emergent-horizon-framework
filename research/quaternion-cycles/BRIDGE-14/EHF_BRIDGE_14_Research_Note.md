# EHF BRIDGE-14 — A second complex sector keeps the channel open

**Date:** 2026-12-27 (Australia/Brisbane). Predecessor: BRIDGE-13.  
**Question:** Can a receiver follow the cyclic carrier during a Q8 unpack/handoff/repack, or can all four signed channels remain intact?  
**Result:** Exact C4-only obstruction plus a positive five-edit route using C4×C2 (two complex sectors). All four signed channels remain full rank, and one fixed complex component has an exact, uncontaminated receiver readout throughout. Guided existence witness under centre-preserving graph rules, not autonomous physical dynamics.

## 1. A cyclic carrier uniquely determines its possible Q8 reconstruction

Let p be a permutation of eight carried roles consisting of two four-cycles, with p²=Z. The second quaternion generator b must satisfy b²=Z, bp=p⁻¹b. On a single p-orbit, such a reversing action would square to identity, so b must exchange the two cycles. Write their vertices x_i,y_i with p advancing the index modulo four. If b(x_0)=y_k, then b(x_i)=y_(k−i), b(y_i)=x_(k+2−i). The four choices of k give one coset of <p>; all generate exactly the same Q8 together with p. Exact enumeration of all 40,320 permutations confirms four possible second generators for the actual BRIDGE-13 carrier. This uniqueness does not imply that the graph's selector activates the group, nor that a particular second generator survives. It clarifies why preserving the C4 frame constrains any possible Q8 rebuild.

## 2. BRIDGE-13's original route fails exact receiver readout

Recompute all signed link matrices T and receiver selected turns via full Hamilton-tour enumeration extending each square by the source half-turn. The receiver selects the same original Q8 throughout. Let A be the signed carrier matrix and R a candidate receiver turn on signed pairs. Exact readout of the action would require T A=R T.

At rank three this is impossible on the full space for any linear R: ker T is a real line and would have to be A-invariant, but A²=−I. More strongly, for all 12 permutations satisfying r²=Z (including all selected, generated, raw-but-unselected and unavailable candidates with that square), the integer determinant of T A−R T is nonzero at each of the three distinct matrices in the seven BRIDGE-13 states (84 state-by-turn comparisons). No nonzero source input satisfies the one-turn equality for those receiver permutations under this unmodified link readout.

Test every A-invariant source coordinate plane (two) and every R-invariant receiver coordinate plane (two), each of the 12 candidate R, at each state. This is 48 plane tests per state. At rank-three states 3/4, none of the 48 gives an invertible exact two-channel intertwiner even for a prepared source plane. Neither does the quotient that removes the R-invariant span of the other source plane's image. Before and after there are some prepared-plane matches, but none is cross-talk-free for arbitrary other-plane source input, and none is fixed through all seven states. This is a bounded exact readout test, not a universal impossibility of temporal or nonlinear observers.

## 3. Why C4 alone must lose rank in a one-role handoff

Under the established move families (source-only or interface-only balanced one/two-edge replacement), suppose the old opposite pair is a,c and the new one b,c, replacing a by b. The other three pair swaps remain unchanged.

**Source-only:** the interface is unchanged. Since b is fixed by old Z, its receiver-neighbour signature is symmetric under receiver Z. Since a is fixed by new Z, its unchanged signature is also symmetric. Since c is paired with a before and b after, all three signatures are equal to each other. Thus the moving pair's signed column is zero on both sides. Rank ≤3 necessarily.

**Interface-only:** the source graph is unchanged. It admits both source half-turns; their product is a 3-cycle on a,b,c fixing all remaining vertices. Hence these three vertices have identical outside neighbourhoods and their internal triangle is either complete or empty. Every transposition of this triple is a source automorphism. If an order-four turn p with p²=Z is selected, conjugate it by the transposition of a and c only. This reverses p on the four-cycle containing a,c while leaving the other four-cycle unchanged. The conjugated turn p' has the same square Z and is raw because the source graph automorphism maps its Hamiltonian tour to a tour. Each degree comparison is identical because p and p' send each role into the same opposite pair, whose members have equal total degree under the shared-centre automorphism. Thus p' is selected too. It is distinct from p and p⁻¹; p,p' commute, and their closure is C4×C2, not C4. Consequently no interface-only one-role handoff can continuously select *exactly C4* under this rule. Combining the two cases, a rank-four exact-C4 one-role handoff is impossible here. The statement does not apply to mixed simultaneous source/interface edits, different centres tracked differently, or different move rules.

Sanity screen: 487 rank-four C4 outcomes of BRIDGE-11 plus 28 distinct BRIDGE-12 trajectory and 3 BRIDGE-13 witness states (518 distinct fixed-carrier starts), no alternate centre in the fixed source graph. Deduplicate source edge sets and role frames across the full 3,032-outcome census and saved centre trajectories: 2,070 source frames, 12 alternate-source-centre occurrences (8 two-orbit C4×C2 and 4 identity at the saved interfaces). Exact verify every corresponding triple transposition preserves source edges. Sampling 2,048 independently paired uniform interface row masks for each of 12 twin-source cases finds no exact C4 with rank four and original receiver, as expected by the proof. This sampling is only a check, not the proof.

## 4. The workaround: two complex sectors

With C4×C2 accepted rather than rejected, test the same 12 source frames with a twin triple. Draw independent representative receiver mask of size 3 for each of four receiver pairs, mate by current source centre. Same fixed receiver graph as BRIDGE series; no handoff target encoded in mask generation. Retain rank-four two-orbit C4×C2 and original receiver group; enumerate all balanced interface-only moves with one-role replacement to the alternate source centre. Require unique frame, same exact embedded group, rank four, legal touched region, full Hamiltonian certificates, and nonisomorphic full graphs. Stop each seed at first positive trial (or 2,048 trials exhausted), enumerating all legal matches for that trial.

4,338 mask proposals across 12 seed cases; 1,771 rank four; 65 rank-four initial sector+receiver states; 23 same-sector rank-four frame changes before Hamilton/isomorphism test, 4 isomorphic, **19 nonisomorphic and Hamilton-certified matches** across 10/12 seed cases. These are conditioned, positive-stopping counts, not a probability estimate. First witness for each positive seed saved and independently verified by all 2,520 tours on both endpoints. Direct three-edit Q8→sector→sector→same Q8 screen for those ten handoffs, both possible Q8s (the sector contains one axis from each), has zero complete routes. Seed 1 has recovery in one stationary edit on one side for either Q8.

### Rank-four reconstruction detour

Bounded guided search from both sides of known sector handoffs, stationary role frame on each side, requiring an unchanged C4 subgroup of chosen Q8 at every interior step, selected group abelian (exact C4 or either C4×C2 orbit type), full signed rank and original receiver. Prioritise missing raw Q8 axes and degree conflicts (heuristic, not native dynamics); at most 100 expanded states per side, depth at most five, stop first Q8 endpoint. Select direct-recovery seed 1 first; endpoint pairs there are isomorphic, so not accepted. Next seed 0 yields nonisomorphic endpoints with exact original Q8 after 5 and 3 expansions. All six states independently checked.

| State | Remove | Add | Selected group | Rank |
|---|---|---|---|---:|
| 0 | — | — | Q8 original | 4 |
| 1 | 2–4, 3–5 | 4–7, 5–6 | C4 | 4 |
| 2 | 0–2, 1–3 | 0–5, 1–4 | C4×C2 (two orbits) | 4 |
| 3 | 6–16, 7–17 | 4–17, 9–16 | same C4×C2 | 4 |
| 4 | 0–5, 1–9 | 0–1, 2–3 | C4 | 4 |
| 5 | 0–1, 5–9 | 2–9, 3–5 | same Q8 original | 4 |

All six graphs have 61 edges, Hamiltonian cycle, fixed 24-link receiver interface count and unchanged receiver algebra. State 3 is genuine interface-only membership substitution of role 4: vertex 4→9. Source internal graph unchanged during this one move. Endpoints differ by 14 edges in symmetric difference and are nonisomorphic. Source Q8 exactly returns in unique carried frame; same C4 generator p=(6,7,4,5,3,2,1,0) active throughout. Both intermediate sector groups identical in carried roles. The entire four-channel interface is rank four and determinant −1 throughout, not the BRIDGE-13 rank dip. No autonomous motion shown.

## 5. One native complex component can actually be followed

Repeat signed receiver readout screen on these six graphs (72 full tests, 288 coordinate-plane tests). Still **no full four-channel exact intertwiner** for any of the 12 fixed-square receiver turns. However a unique selected-receiver, cross-talk-free coordinate-plane readout works at every state, with unchanged action and matrix. The source carrier acts on source pairs S0 and S3 as A2=[[0,−1],[1,0]]. The receiver's selected turn r=p⁻¹ acts on receiver pairs R1 and R2 as R2=[[0,1],[−1,0]]. In all six graphs the receiver's two output rows are precisely y1=x3 and y2=x0, independent of the other two source inputs. The fixed map L=[[0,1],[1,0]] is invertible and obeys L A2=R2 L exactly. Thus it reads one whole complex line under the cyclic action, not merely a prepared source with other amplitudes zero. No fitted linear combination, changing receiver reference, or endpoint-only readout is needed. The selected receiver plane is identified within the two coordinate planes of each exact selected turn using the cross-talk-free compatibility test. A different prepared-plane match also works throughout but has cross-talk; this is not counted as a clean readout. Signed coordinates and graph-derived linear comparison remain specified model conventions, not evidence that physical amplitudes propagate through an actual time evolution.

## Interpretation and next step

This answers both parts: the exact-C4-only handoff has an obstruction, but the two-complex-sector algebra offers a different path. The five-edit construction recovers the same quaternion action with full rank and a persistent, precise receiver readout of one complex component. The full interface does not intertwine all four real channels under a native receiver turn. Next: test whether the graph's ordinary dynamics can enter and leave the sector transition without target-directed selection, and search whether the second complex line can also be read without cross-talk or whether the remaining mismatch is intrinsically tied to the other channel. Separate these claims from physical particle identity and relativistic/quantum dynamics.

## Reproduction

Run bash run.sh in the ZIP (standard Python 3). receiver14.py verifies the unique Q8 conditional, exact BRIDGE-13 readout failures, and plane/quotient tests; handoff14.py tests the rank-four C4 starts; prep14.py locates and verifies twin source graphs; twin14.py and sector14.py perform the paired masks tests; rebuild14.py exhausts direct reconstructions for the first ten positive handoffs; detour14.py finds the full-rank five-edit witness; audit14.py directly verifies all ten saved handoff first witnesses, entire guided route and exact readout. Inputs from BRIDGE-11–13 included. audit14.json contains full exact edge lists and readout matrices; receiver14.json gives all old route tests, sector14.json seed counts, detour14.json bounded search records.
