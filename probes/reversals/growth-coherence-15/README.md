# EHF-HOL-07 / GROW-COHERENCE-01 — Comparison transport that survives growth

**Date:** 16 December 2026 (Australia/Brisbane).  
**Status:** **COMPUTATIONAL** exhaustive audits at sizes 5–9 with a separate verifier; **PROVED** elementary all-size proposition for the explicitly specified three-mark model. This is an application of standard orientation-cover and path-groupoid mathematics. No general novelty or physical gauge-theory claim is made.  
**Research direction:** Barry Fensom. Formalisation, code, verification and writing assisted by ChatGPT.

## What was asked and what was already known

Can retaining the actual reversal event make comparison paths compatible with growth, while preserving some separation into sectors?

[EVENT-01 / HOL-06](../event-groupoid-14/README.md) had already established the basic event-deletion identity, growth-compatible MICRO-only orientation transport, and the remaining canonical-Pi obstruction. We reproduced its primary and independent checks before extending it. The event construction itself is an existing result, not a new result of this note.

Two findings add to that baseline:

1. A simple rule preserving the **middle label of the three-mark run** has exactly three sectors, nonzero natural orientation holonomy in every sector, and compatible deletion maps at every size. A proof is below; exhaustive tests cover all sizes 5 through 9, including the even sizes.
2. On the original odd-size Pi family, the smallest downward repair forced by **9 → 7 → 5** adds **156 directed events** at size 7. Its 15 components merge to three, each retaining nonzero orientation holonomy. This finite minimal repair is smaller than the full middle-preserving rule.

Thus, for this carrier, coherent growth transport can coexist with a fragmented state space. The admissibility rule remains a specified input.

## Exact carrier and event definitions

Vertices have distinct labels `0,...,n-1`, with `n >= 5`. The three marked vertices are `M={1,2,3}`; every other vertex is unmarked. MICRO requires a same-colour neighbour at every vertex. Consequently the three marks form one consecutive run and the `q=n-3 >= 2` unmarked vertices form the other.

States are Hamiltonian cycles modulo rotation and reflection. Their written representatives start at vertex 0 and use the lexicographically smaller orientation. There are `3 q!` states. Distinguished labels, colour assignments and the deletion birth order are supplied structure.

An event reverses a contiguous block of length 2 or 3, retaining orientation during the operation. We retain the **set of labels in that block** as part of the arrow. On these carriers, that support determines one contiguous segment at a specified source. This is equivalent to retaining the ordered event block up to the source's orientation chart. Distinct supports can give the same unoriented endpoints and must remain distinct arrows.

The inverse event reverses the same support. The path groupoid identifies an event followed by its exact inverse with the identity. It does not identify distinct events merely because their endpoints coincide.

Let `m(C)` be the marked vertex with both neighbours marked: the middle of the three-mark run. Reflection and rotation preserve this label. Compare three event families:

| Model | Permitted MICRO-preserving LR2/LR3 events |
|---|---|
| MICRO | Every such event |
| Pi | Events preserving the labels at even positions in the canonical state representative |
| Middle | Events preserving `m(C)` |

The middle rule has an equivalent local event description: permit LR2/LR3 within the unmarked run, together with LR3 reversing the entire marked triple. This equality is checked exhaustively at sizes 5–9 and justified in the proof below. It uses the existing marked/unmarked distinction and adds no passive memory register or extra reference marker.

## Finite results

All counts retain parallel reversal events. Components refer to the unoriented state graph; a component has nonzero holonomy when some closed event path reverses the lifted orientation.

| n | States | MICRO components | Pi components | Middle directed events | Middle components | Middle components with nonzero holonomy |
|---:|---:|---:|---:|---:|---:|---:|
| 5 | 6 | 1 | 3 | 12 | 3 | 3 |
| 6 | 18 | 1 | 9 | 72 | 3 | 3 |
| 7 | 72 | 1 | 15 | 432 | 3 | 3 |
| 8 | 360 | 1 | 30 | 2,880 | 3 | 3 |
| 9 | 2,160 | 1 | 111 | 21,600 | 3 | 3 |

Each middle sector contains `q!` unoriented states. At sizes 5 and 6 there are parallel events with opposite orientation voltages; suppressing event identity would lose information.

For the middle family every map between tested sizes is legal, allowing collapsed identity events. In particular:

| Projection | Directed child events | Legal nonidentity images, counted with multiplicity | Identity images | Forbidden images |
|---|---:|---:|---:|---:|
| 7 → 5 | 432 | 180 | 252 | 0 |
| 9 → 7 | 21,600 | 13,392 | 8,208 | 0 |
| 9 → 5 | 21,600 | 4,608 | 16,992 | 0 |

Direct and staged projection agree on **138,672 event instances** for the middle model, over all ten triples of distinct sizes in `{5,6,7,8,9}`. The unrestricted MICRO control adds 166,896 such checks. The separate verifier also projects every retained nonzero middle witness to every smaller tested size and checks its closed return and nonzero voltage.

The original Pi obstruction reproduces exactly: **2,640 of 8,160 directed events** at size 9 have forbidden images at size 7. Event labels resolve ambiguity but do not make this endpoint restriction deletion-closed.

## All-size proposition and proof

**Proposition.** On the stated three-mark carrier, the middle-preserving LR2/LR3 event family has, for every `n >= 5`:

- exactly three unoriented components, classified by `m(C)`;
- a connected oriented double cover on each component, hence nonzero natural orientation holonomy there;
- event/path projections under deletion of newest unmarked labels which preserve orientation transport and compose strictly.

### 1. Characterise the permitted events

An LR2 crossing a colour boundary isolates a marked vertex and fails MICRO. An LR2 within the marked triple changes its middle label. An LR2 within the unmarked run preserves both conditions.

For LR3, reversing a monochromatic triple either reverses the complete marked run or acts within the unmarked run. Both preserve the middle label. A mixed block meeting a single colour boundary leaves either a single reversed marked vertex or a single remaining marked vertex isolated. When `q=2`, the extra possibility is a block containing the whole unmarked run and one marked endpoint; its reversal changes the middle marked label. Thus every permitted middle event has exactly the local description above, for all valid sizes.

### 2. Prove the three components and nonzero transport

Orient the cycle and start its word at the unique unmarked-to-marked boundary. With middle label fixed, the two possible orders of the marked endpoints give a two-element choice, and the unmarked run gives an arbitrary permutation of its `q` distinct labels.

Reversing the marked triple switches the two endpoint orders. Adjacent unmarked swaps generate every unmarked permutation. Hence the oriented event graph is connected at fixed middle, with `2 q!` states. No event changes the middle.

Reflection reverses both runs and preserves the middle. It acts freely because the labels are distinct. Taking the reflection quotient therefore gives precisely three components, each of size `q!`. The connected oriented graph contains a path from any cycle to its reflected orientation. Its unoriented image is a closed event path with orientation voltage 1.

As a separate count check, every state has `q-1` unmarked LR2 events, `q-2` unmarked LR3 events and one marked-triple LR3 event. Therefore the directed event count is

`3 q! [(q-1)+(q-2)+1] = 6(q-1)q!`.

### 3. Prove deletion and composition compatibility

Let `P_nm` remove labels `m,...,n-1`, for `n >= m >= 5`, retaining cyclic orientation. For an event reversing block `b`, let `b|m` be its retained subsequence. Deletion and reversal commute:

`P_nm(e_b(C)) = e_(b|m)(P_nm(C))`.

This follows by restricting the reversed order to the surviving labels. A surviving block is still contiguous. A projected unmarked event remains an unmarked LR2/LR3 or becomes an identity when at most one support label remains. The marked-triple event remains unchanged. MICRO and the middle label persist because at least two unmarked vertices remain.

Inverse events project to inverse events. Consequently the map extends to paths modulo inverse cancellation, preserving concatenation. Restricting label lists twice is the same operation as restricting directly, so `P_mk P_nm = P_nk` on oriented states and events.

Let `alpha_n(e)` be the orientation bit of an actual event relative to the canonical source and target charts. Let `gamma_nm(C)` record whether oriented deletion of the canonical child differs from the canonical parent orientation. Then

`alpha_n(e) = alpha_m(P_nm e) + gamma_nm(source) + gamma_nm(target) (mod 2)`.

This is the chart-correct form of transport compatibility, checked on every tested event. On a closed path the chart terms cancel, giving `Omega_n(path) = Omega_m(P_nm path)`. A nonzero closed-path orientation return therefore survives every valid deletion. QED.

This is an elementary construction using standard graph-cover facts. The middle is conserved by the chosen rule; the rule has not been selected by a physical principle.

## Smallest finite repair of canonical Pi

Hold the state sets and the size-9 Pi event family fixed. Starting with the original Pi events at sizes 7 and 5, add every nonidentity image forced by deletion, then repeat downwards. This set union is the smallest enlargement closed under the specified **9 → 7 → 5** maps: every closed enlargement must contain these images, and the resulting family does contain them.

| Parent size | Original Pi directed events | Distinct forced images | Repaired events | Added events | Repaired components | Components with nonzero holonomy |
|---:|---:|---:|---:|---:|---:|---:|
| 7 | 168 | 324 | 324 | 156 | 3 | 3 |
| 5 | 12 | 12 | 12 | 0 | 3 | 3 |

At size 7 this repair is a proper subset of the middle family's 432 events; both have the same three middle-labelled components. Thus the local middle rule is a convenient all-size sufficient construction, **not the minimal finite repair**. The minimality statement fixes the state sets, reversal operations, deletion map and top-level Pi family. It is not an optimisation over arbitrary new dynamics or growth rules.

## Relation to Witten's admissibility discussion

The motivation was Edward Witten, *A Note On Lattice Definition of Gauge Theories With Chiral Fermions*, [arXiv:2611.05051v2](https://arxiv.org/html/2611.05051v2#S3), version dated 13 December 2026. Sections 1.2 and 3 were inspected. Witten uses a small-plaquette-holonomy restriction and constructs compatible local continuum descriptions, including the transition compatibility in equation (31).

The transferable question is what a specified admissibility condition guarantees about reconstruction and composition. Our test supplies event/deletion compatibility and an orientation-cover invariant on a discrete labelled model. It does not reproduce his continuum interpolation, fermion construction or gauge-bundle theorem. Bundle transition compatibility and nonzero transport around a spatial loop are separate concepts; this probe does not identify them.

There is no contribution ready to send to the source author and no claim that this construction modifies his result.

## Reproduce and assess the evidence

From the repository root, using Python 3.10+ and only its standard library:

```sh
python3 probes/reversals/growth-coherence-15/probe.py
python3 probes/reversals/growth-coherence-15/verify.py
```

The primary program writes [results.json](results.json), including counts, explicit event witnesses, projection failures, composition counts and finite repairs. The verifier imports neither the primary program nor EVENT-01: it enumerates full rooted permutations, implements LR2/LR3 as direct endpoint swaps, and detects holonomy through union-find connectivity of the double cover. It checks the raw event identities, all reported projection censuses, all retained witnesses and their compatible projections, composition counts, repair minimality by reconstruction, and the analytic sector/count formulas.

The prior result was also reproduced with:

```sh
python3 probes/reversals/event-groupoid-14/probe.py
python3 probes/reversals/event-groupoid-14/verify.py
```

The programs independently implement the same stated model. This is internal computational verification, not external peer review or a machine-checked proof of the all-size proposition.

## Inputs, limitations and stopping point

- The carrier has exactly three marked vertices in one run. Its three middle-labelled sectors inherit that input and the selected conservation rule.
- Labels, an orientation cover and newest-label deletion are supplied. Forgetting vertex identity removes the distinction between the three middle labels.
- The orientation signal is a defined transport invariant. An operational detector, quantum phase, probability rule and physical interpretation have not been derived.
- Growth compatibility here describes projection of histories. It does not choose insertion probabilities, prove every parent path lifts from every child state, or make a growth projection a graph covering map.
- The comparison category is the free event path groupoid modulo inverse cancellation. Additional identifications of paths would require a separate audit.

The bounded investigation is complete. The unresolved selection question is why this admissibility rule, or another rule with comparable compatibility, should be preferred independently of the desired invariant. That is separate from the existence result established here.
