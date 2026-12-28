# BRIDGE-35 — Can the receiver tell that the unselected carrier survives?

28 December 2026 | Q8 receiver and no-selected-frame handoff

## Question

BRIDGE-33 found four exact Q8 reconstruction paths in which the selected algebra falls to identity on the arriving support while a raw cyclic turn remains available. BRIDGE-34 separated raw existence from selection stability. Here we separate two further claims: a mathematical receiver response to a supplied raw turn, and reliable passive evidence that the turn is actually available in the source. These are not equivalent.

Use the existing BRIDGE-33 70-edge, 18-vertex coupled graphs, tracked eight-role source support, stationary eight-role receiver, fixed centre and original legal edits. The four exact Q8 paths and 104 carrier-preserving reconstructions into larger groups are all included, not just favourable examples. These 108 route observations share starting graphs and are not statistically independent.

## 1. Exact signed comparison

For the source opposite pairs indexed 0–3 and receiver opposite pairs indexed 0–3, compute the signed crossing matrix directly from actual edges:
$$
T_{ij}=1_{(s_{2j},r_{2i})\in E}-1_{(s_{2j+1},r_{2i})\in E}.
$$
A carried raw turn acts by an exact signed permutation matrix A with A²=−I; a receiver turn acts by B with B²=−I. Full readout requires TA=BT. Independently select the receiver's actual turns from its current internal Hamiltonian tours, full-host degrees and shared-centre condition. Test all twelve candidate signed square-centre turns including every actually selected one.

For a two-dimensional source coordinate plane invariant under A and receiver coordinate plane invariant under B, the corresponding 2×2 block L of T must be invertible and intertwine restricted actions exactly. If the other source plane contributes nothing to that receiver plane, call it isolated (no cross-talk); otherwise the source plane must be prepared by suppressing the other components. Track a fixed receiver selected turn and fixed source/receiver planes along all four states.

| Quantity | All 108 routes | Four exact Q8 routes |
|---|---:|---:|
| Fixed prepared selected receiver plane response across all states | 100 | 4 |
| Fixed isolated selected receiver plane response across all states | 38 | 0 |
| Full 4D signed-turn intertwiner on any of the 432 state observations | 0 | 0 |

At start, unpacked and identity-only handoff, all 108 have some prepared response, 46 have isolated response. On final state, 100 have prepared, 38 isolated. The carrier-preserving exact Q8 cases do not have isolated readout, even though each retains a fixed prepared response. For rank 3 there is a structural reason that full comparison on the four-component source is impossible: the one-dimensional real kernel of T would have to be A-invariant, but a real invariant line cannot carry an operator squaring to −I. This is independent of which receiver action is chosen.

A concrete exact reconstruction witness (BRIDGE-33 archive index 68) carries the B inverse-turn pair. Its fixed prepared source plane is (0,2), receiver plane (1,2), with selected receiver permutation (7,6,5,4,2,3,0,1). The calibrated restricted block is

$$
L=\begin{pmatrix}0&-1\\-1&0\end{pmatrix}
$$

at all four states. Other source components also reach the observed plane, so this is a prepared two-coordinate comparison, not an isolated receiver. The rank drops 4→3 and remains 3.

## 2. Even a general fixed linear quotient does not repair the exact Q8 cases

Permit any rational linear decoder on the four receiver channels, not just choosing two rows. For each selected receiver turn and invariant source coordinate plane, require all states to share the same calibration, annihilate the other source plane, and intertwine the restricted action. Form the span of nuisance columns, comparison-defect columns, differences in desired calibration columns relative to the first state, and their receiver-turn images. Its annihilator has to leave a faithful two-dimensional desired image at every state. This construction is exact linear algebra, sufficient and necessary for this specified fixed quotient that kills nuisance, defect and calibration drift including their receiver-turn images. It is not a claim about arbitrary nonlinear or adaptive decoding.

38/108 full paths admit such a fixed calibrated quotient (46/108 on the two middle states), exactly the isolated-coordinate cases for this cohort. None of the four exact Q8 paths admit it, even for the two central states alone. Thus allowing more general fixed linear combinations does not rescue these four.

Representative isolated (order-16 final recovered group, route index 31) fixes source plane (1,2), selected receiver turn (4,5,7,6,1,0,2,3), receiver rows 1 and 3, and readout

$$
L=\begin{pmatrix}1&-1\\-1&-1\end{pmatrix}.
$$

The rank-2 response holds across all four states, including the identity-only source midpoint. It still presupposes that the source raw turn is available. We test whether that availability is inferable.

## 3. The decisive negative control: identical passive receiver, missing raw carrier

For each of the four distinct identity-only support handoff endpoints recorded by BRIDGE-33, enumerate legal stationary source-interior replacements preserving unique centre-compatible tracked frame, same receiver and crossing edges, and whole-host Hamiltonian certificate. No filtering by recovery outcome.

| Quantity | Count |
|---|---:|
| Legal source-only replacements | 308 |
| Original raw carried inverse pair retained | 224 |
| Carried pair lost entirely (both turn and inverse absent) | 84 |
| Of those, receiver's selected group and every crossing edge identical | 84 |
| Same exact prepared response certificate to the supplied turn | 84 |
| Same exact isolated selected response certificate to the supplied turn | 42 |
| Same induced graph on the collective receiver radius-1 neighbourhood | 8 |
| Same radius-1 induced graph AND every vertex's full labelled degree | 4 |

These are observational collisions, not false detector outputs measured in a physical experiment. The comparison procedure can still evaluate the originally supplied signed matrix after its source tour ceases to exist. Therefore the response certificate cannot certify availability of the raw turn.

Radius-1 neighbourhood here means every receiver vertex plus every vertex directly adjacent to at least one receiver vertex, with **all actual edges induced on that union**. It includes more than a receiver-only interface matrix or separate ego graphs; it includes chords between any of the union vertices. Even the labelled induced radius-1 graph and full degree vector collide in four cases, proving failure of all functions of those specified data – not merely failure of one classifier. All 84 radius-2 induced views differ (so the obstruction does not extend to that view; no general radius-2 detector is proved).

## 4. Explicit matched witness: hidden source switch

Take the identity-only midpoint from the second carried orientation family (travel33 row 2, also initial midpoint of successful order-16 route 31). Source roles [0,1,2,3,4,5,8,7]. The inherited raw signed turn is (6,7,4,5,3,2,1,0), squaring to Z. The receiver already has the isolated signed readout above. Both graphs contain 70 edges and admit a certified full Hamiltonian cycle.

**Before:** the carried raw inverse pair exists; selected source group identity. **After:** perform one legal balanced source-only replacement:

- Remove (2,8), (3,7).
- Add (2,7), (3,8).

The carried raw inverse pair is absent, but the selected source group is still identity. The total raw signed turn count is **54 in both graphs**. Thus even the raw count is not a certificate of the particular raw sector's identity. All 18 vertex degrees are exactly unchanged in physical labels: [8,8,9,9,8,8,7,8,8,15,7,7,7,7,6,6,6,6]. Whole crossing matrix, receiver interior and selected receiver turn are identical. The source pair containing vertices 7 and 8 is completely outside the union of receiver radius-1 vertices:
[0,1,2,3,4,5,9,10,11,12,13,14,15,16,17].
Every changed chord has an endpoint outside that union. The induced graph inside this neighbourhood is **literally identical**, not just isomorphic. Radius two includes all 18 vertices in these graphs and reveals the changed edges.

The same isolated two-coordinate comparison remains algebraically correct for the supplied turn matrix in the invisible-loss graph. It would also remain correct if the receiver merely read the unchanged crossing matrix. This proves that retaining readout capacity and retaining the thing to be read are different. A faithful observation needs additional source-sensitive information.

## 5. Cheap triangle-count clue is insufficient

On all 308 matched source-only outcomes, calculate each of eight receiver vertices' triangle count with two source neighbours. Compare the before/after total, sorted vector and individual labelled vector. Triangle count change is not a reliable indicator:

| Compared feature | Lost pair: changed / total | Retained pair: changed / total |
|---|---:|---:|
| Total receiver-source triangles | 54/84 | 108/224 |
| Sorted counts per receiver vertex | 60/84 | 126/224 |
| Labelled counts per receiver vertex | 60/84 | 126/224 |

In the strongest collision both total and per-vertex counts agree exactly (total 18, vector 1,1,2,2,3,3,3,3). These features are subsets of the identical radius-one observation. No supervised result or probability outside the matched finite cohort is claimed.

## 6. Verification and next test

Independent explicit-tour verification reconstructs the actual receiver selection and signed crossing matrices from graph edges, checks 432 route-state observations and the exact fixed-plane sets, verifies 38 fixed decoder certificates across their full routes, and checks every one of the 84 passive collisions for legal edits, actual Hamiltonian cycle, unchanged receiver data and disappearance of both orientations of the raw turn. Radius-1 and radius-2 induced observations are explicitly constructed, including entire labelled degree vector. Strongest control retains raw count 54 but loses exact axis.

The negative control is the central result: a rank-two response to a supplied action is not a record of the source's actual state. The next experiment should use the radius-two visibility clue to try an actual local closed comparison that can discover or record a disappearing raw turn, rather than assuming a supplied source action. An extra relay or temporary rank restoration may let the receiver query interior geometry, but a passive fixed comparison on the already-blind neighbourhood cannot suffice.

No physical particle, quantum measurement, observer-collapse or decoherence claim; the result is a graph-information obstruction in the stipulated model.

## Reproduce

Python 3 standard library. Run from the extracted archive:

```sh
python read35.py
python quotient35.py
python blind35.py
python triangles35.py
python verify35.py
```

The BRIDGE-33 route archive and comparison dependencies are included. All result paths and exact matrices are saved for reproduction.

### Animation

**EHF - The receiver’s blind spot.mp4** presents the exact matched 70-edge witness side by side. The gold marker follows the original available Hamiltonian tour; after the balanced edit its two missing chords are dashed red and replacements green. The collective radius-one panels deliberately show only the 15 visible vertices and their 50 induced edges. Both retain the identical signed crossing matrix and isolated two-coordinate block for the supplied turn, while the original inverse pair exists only before the edit. Radius two then reveals the hidden chords. The moving marker is a tour-certificate illustration, not a physical signal or simulated particle trajectory. Render from this archive with `python animate_bridge35.py` (Pillow, FFmpeg, DejaVu Sans); use `--preview` for key frames. 
