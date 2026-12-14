# LOOP-04 — Can one marked site sustain a spanning cycle?

14 December 2026 · [Study guide](README.md) · [LOOP-03](LOOP-03.md) · [Verifier](check_loop_marker.py)

**Yes, with a temporary loss.** A deterministic rule with one marker can sustain a Hamiltonian cycle from size five onwards. The rule can attach two steps away when the marked site is a leaf. Under the assumptions below, that extra reach is minimal for eventual Hamiltonicity with sparse growth.

## What the rule can see

Start with one site. Add one vertex per step and retain every old edge. Always attach to the newest existing site (the marker), then move the marker to the newcomer. The input is the graph and marker. A relabelling must carry the chosen attachment set with it. Birth numbers below describe the proof and never resolve ties. A tour uses actual edges and visits each site once before returning.

- **One step, planned test.** Also attach to the unique lowest-degree neighbour of the marker. If there is a tie or no neighbour, skip this extra edge.
- **Two steps, follow-up after the first test.** Use the same rule except when the marker has degree one and there are sites at distance exactly two from it. In that case attach to the marker and all those distance-two sites, skipping the usual neighbour choice.
- **Two remembered sites, control.** Attach to the latest two existing sites when available, as in LOOP-03.

Reach here bounds eligible endpoints. Degree comparisons use the current degrees of neighbours. The follow-up changes the permitted attachments and can add more edges in a single step. It uses no extra history register. The graph itself retains history.

## Why one step fails for an entire class of rules

On a complete graph the marker distinguishes one vertex. All others are interchangeable. An invariant choice containing the marker takes either the marker alone or the entire graph. Always taking everyone grows cliques. The first departure from clique growth creates a leaf attached to the old marker $a$, with at least one other old site.

If future attachments can only reach the current marker and its neighbours, they stay on the new side together with $a$. This holds inductively because only each newcomer receives the marker and none has an edge to the old side outside $a$. Deleting $a$ separates the two sides forever. A spanning cycle would give a connected path after that deletion.

Thus within this class even a rule with global graph information cannot leave clique growth and later recover a spanning cycle using only one-step attachments. This conclusion depends on mandatory attachment to the marker, deterministic symmetry, irreversible edge addition and moving the marker to the newcomer. With any reach, the first departure still loses the tour at that step.

For the planned rule the first tie occurs on the triangle. Site 4 attaches only to 3. Each subsequent block of three births adds one, two and two edges respectively, starting with site 4. After the leaf, the next site copies the leaf's parent. The third copies the former leaf because its degree is two and its parent has degree at least three. Both neighbours of the new marker then have degree three, repeating the tie. All edges are independently checkable again at size five under [LOOP-01](LOOP-01.md), even though the cut vertex remains.

## How two steps restore a tour

| New site | Attaches to | Spanning cycle exists |
| ---: | --- | --- |
| 2 | 1 | No |
| 3 | 2, 1 | Yes |
| 4 | 3 | No |
| 5 | 4, 1, 2 | Yes |
| 6 | 5, 4 | Yes |
| 7 | 6, 4 | Yes |
| 8 | 7, 6 | Yes |

At size five a tour is **1 → 3 → 4 → 5 → 2 → 1**. The next insertion replaces the tour edge 4–5 by 4–6–5 while keeping the old graph edge. At size six the marker has degree two, its neighbours have degrees three and four, and a tour uses its edge to the lower-degree neighbour.

This condition repeats. Insert the newcomer along that tour edge. The old marker rises from degree two to three, the chosen neighbour from three to four. The newcomer has degree two and the new tour uses its edge to the old marker. Induction proves survival for all sizes from five. The graph has $2n-3$ edges at these sizes. The marker need not reconstruct the previous birth exactly, as the choice of 4 instead of 5 at size seven illustrates.

## One omitted attachment

Delete one intended extra edge at birth while keeping the mandatory marker edge. Resume the same rule immediately. This models a missing comparison, with no adversarial rewiring or further errors.

**Recovery proof for any single omission at birth six or later under the two-step rule.** Before the error a tour exists. The faulty newcomer $L$ is a leaf at the old marker $a$. The next newcomer $R$ joins $L$ and every old neighbour of $a$. For any tour edge $a$–$b$, take the detour $a$–$L$–$R$–$b$. The tour returns after one birth.

Now $L$ has degree two and the other neighbours of $R$ have degree at least three because they were on the old tour and gained an edge. The next insertion uses $R$–$L$. Its endpoints rise to at least four and exactly three respectively. This restores the induction condition, proving continued survival. The same argument covers the original leaf at size four.

## Animated replay

[Render the 24-second replay](animate_loop04.py) with Python 3, Pillow, FFmpeg with libx264 and the Inter regular and bold fonts at the paths in the script. Run `python3 research/foundations/comparison-to-cycle/animate_loop04.py` to create `EHF_LOOP04.mp4` in the working directory. The replay omits 8–6 at birth eight. It checks the displayed seven- and nine-site tours against the verifier and confirms that eight has no spanning tour.

## Reproduction

Run `python3 research/foundations/comparison-to-cycle/check_loop_marker.py` from the repository root. It imports [the LOOP-03 graph routines](check_loop_growth.py). Tests use exact tour search and edge deletion through size 18, plus every permutation of baseline inputs through seven sites for both single-marker rules.

| Rule | Single extra-edge omissions at births 3–14 | With a later tour by size 18 |
| --- | ---: | ---: |
| One step | 8 | 0 |
| Latest two sites | 12 | 0 |
| Two steps at a leaf | 12 | 12 |

Each eligible extra edge is a separate trial. The one-step rule sometimes adds no extra edge. The two-step rule adds two extras at birth five. Omitting one there leaves a tour at size five, followed by a tour at six, loss at seven and recovery at eight. Omitting the extra at birth three gives a tour at four, loss at five and recovery at six. These early cases are finite checks. The counts are not probabilities.

**Scope and next test.** This result concerns the existence of a cycle. It supplies no observer that identifies the tour and no physical arrow of time. [LOOP-05](README.md#research-sequence) should test two omissions with varying separation, including a second omission during the repair itself. Record whether each failure leaves a permanent cut or only delays recovery.

*AI-assisted derivation and finite checks. No claim of priority.*
