# LOOP-05 — Can a repair survive another missing edge?

14 December 2026 · [Study guide](README.md) · [Growth rule](LOOP-04.md) · [Verifier](check_loop_omissions.py)

**Result.** Once the triangle has formed, the LOOP-04 two-step rule tolerates one missed extra edge at every birth, even indefinitely. A spanning tour may disappear, but it cannot be absent at two consecutive sizes. Two missed edges in one birth can permanently destroy this guarantee. A second exception arises if the triangle itself fails to form.

## Protocol

Keep all previous edges and always link the newcomer to the latest site. Also link to its unique minimum-degree neighbour if one exists. On a tie skip that extra. When the latest site is a leaf with sites two steps away, take all those sites as extras instead. Only after choosing the intended set do we omit extras. Move the marker to the newcomer. Recompute future choices on the damaged graph. A tour means a Hamiltonian cycle on actual edges.

The verifier starts from one site. It exhausts pairs of distinct omitted extra edges through birth 14, including both orders in time when feasible, counting simultaneous omissions as an unordered set. It then continues without errors for six births. Each row counts actual edge choices. There is no probability distribution over errors.

| Time between omissions | No tour throughout | Missing now, back next birth | Present now, missing two births later, back on the third | Present throughout | Total |
| --- | ---: | ---: | ---: | ---: | ---: |
| Same birth | 1 | 0 | 0 | 0 | 1 |
| Consecutive births | 1 | 2 | 14 | 3 | 20 |
| At least one intervening birth | 0 | 48 | 6 | 0 | 54 |
| **Total** | **2** | **50** | **20** | **3** | **75** |

“Now” means immediately after the second omission. The 20 delayed losses explain why an immediate test would miss an important effect.

## A delayed loss you can replay

[Render the delayed failure](animate_loop05.py) with Python 3, Pillow, FFmpeg with libx264 and the Inter regular and bold fonts at the paths in the script. Run `python3 research/foundations/comparison-to-cycle/animate_loop05.py` to create `EHF_LOOP05.mp4` in the working directory. It verifies each displayed tour and checks the counterfactual degrees at size ten.

As in the [LOOP-04 animation](animate_loop04.py), omit 8–6 at birth 8. At birth 9 also omit 9–4. Site 9 still connects to 8 and 6. The old tour can still take 7–8–9–6. Site 10 joins 9 and 8. Both neighbours of 10 now have degree three. This tie leaves 11 with only its mandatory edge. Site 12 joins 11, 9 and 8, restoring a tour. The second omission changes a later degree comparison even though a tour exists right after the omission.

## Proof for arbitrarily many births

Assume the three-site triangle formed and at most one extra edge is omitted per subsequent birth. The following two cases cover every reachable state.

1. **A tour exists.** If the marker has a unique minimum-degree neighbour, some tour uses that edge.
2. **The marker is a leaf.** Removing it gives the preceding graph with a tour.

The triangle starts in case 1 with a tie. From case 1, a tie or omission of the only extra produces case 2. Otherwise insert the newcomer along the chosen tour edge. The newcomer has just those two neighbours, so both its incident edges occur on the resulting tour. This proves case 1 again.

From case 2 write $L$ for the leaf, $a$ for its parent and $R$ for the next site. An old tour uses two distinct neighbours of $a$. Both are proposed as distance-two targets. At least one, say $b$, survives the omission. Replace $a$–$b$ on that tour by $a$–$L$–$R$–$b$. Now $L$ has degree two. Every other neighbour of $R$ has degree at least three, since it lay on the old tour and gained an edge. Thus $L$ is the unique minimum and the constructed tour uses it. This proves case 1 and rules out consecutive losses.

**After errors stop**, a permanent tour is guaranteed by the third subsequent birth. To see the bound, a clean repair from case 2 gives $R$ degree at least three. The next insertion along $R$–$L$ gives the new marker neighbours of degrees at least four and exactly three. The smaller one is the old leaf. Another insertion gives the repeating degree pair three and four from [LOOP-04](LOOP-04.md). In case 1 a tie makes a leaf immediately. A unique choice inserts along a tour edge and leaves two neighbours of degree at least three. If tied they produce a leaf on the second birth and a clean repair on the third. Otherwise the next insertion gives degrees three and at least four. The delayed example attains the bound.

## Why exactly two pairs fail, even without a time limit

The preceding proof handles distinct births after the triangle. If the first omission was 3–1, a clean birth 4 closes the path into a four-cycle via 4–1. This is case 1 with a tie, so any later single omission is covered. With no earlier damage, only birth 5 offers two extras at once. This leaves two exceptions.

- **Omit 3–1 and 4–1.** The path 1–2–3–4 forms. Site 5 joins 4 and 2. Site 6 joins 5 and 4. Site 1 remains a leaf forever.
- **Omit 5–1 and 5–2.** The triangle is followed by a tail 3–4–5. Site 6 joins 5 and 3. Site 7 joins 6 and 5. Removing 3 separates the original pair 1, 2 from all subsequent sites forever.

For both permanence claims, the latest site now has degree two and its closed neighbourhood excludes the bottleneck (2 or 3 respectively). Future ordinary attachments stay within that neighbourhood plus new sites. If a leaf is created, the following distance-two step can reach only neighbours of that leaf's parent, still inside the same region. Induction prevents any return to the original side. During the short prefixes above the leaf or cut already prevents a tour.

## Reproduce and extend

Run `python3 research/foundations/comparison-to-cycle/check_loop_omissions.py` from the repository root. The script imports the earlier verifiers. It checks all seven tour observations per pair and independently tests 2,426 histories from a triangle through size 13 with zero or one omission per birth, continuing each cleanly for five births. The all-size claims follow from the proofs.

**Next — LOOP-06.** Start from the triangle and allow two simultaneous omissions during later repairs after prior damage. Classify which choices remove both available routes, whether a different old tour saves the repair and when a cut becomes permanent. This is a worst-case tolerance result. A probabilistic sharp threshold would require a separate ensemble and scaling test.

*AI-assisted proof and exhaustive finite checks. No claim of priority or physical interpretation.*
