# Does a native comparison leave an order record?

Follow-up to [CROSS-48](CROSS-48-reversal-interference.md). Two disjoint native LR3 reversals, P and Q, can occur in either order and produce the same labelled ring. Does ordinary insertion while the routes are apart preserve any record of which came first?

## Matched intervention

Enumerate the CROSS-48 two-reversal squares across the prepared 21–24-site words. Track the ordered ring of vertices and their fixed three-colour assignments. In each route perform the first reversal, insert a fresh vertex of the third colour on the same edge by endpoint identity, then attempt the remaining LR3 using its original two moving vertices. Do not use an order label, attach an amplitude, or call the route that fails to finish an interference cancellation.

- For edges with the same direction around the ring in both intermediate states, the edge is outside both four-edge reversal supports. Inserting there is disjoint from both reversals; the new vertex can be transported through either order without a difference.
- The four shared undirected edges that run in opposite directions are inside one or the other reversal. The insertion goes into the interval spanned by its two moving vertices, so it blocks that LR3 if it has not happened yet. The other route can finish. This is an intervention that changes a legal move, not a difference between two routes that both recombine.
- As a separate no-insertion control, compare the unordered set of all undirected edges ever present during each route, including start, intermediate state and endpoint. It matches: each disjoint reversal contributes the same edge additions regardless of order. The intermediate edge sets, by contrast, are distinct. The original 21-site witness was also checked under a permutation of all labels.

## Counts

| Ring size | Reversal squares | Common same-direction edge insertions | Common reversed-edge insertions |
| --- | ---: | ---: | ---: |
| 21 | 24 | 312 | 96 |
| 22 | 1,215 | 17,010 | 4,860 |
| 23 | 7,608 | 114,120 | 30,432 |
| 24 | 29,776 | 476,416 | 119,104 |
| **Total** | **38,623** | **607,858** | **154,492** |

All same-direction insertions produced **identical labelled endpoints with both routes legal**. Every reversed-edge insertion **blocked exactly one route**. The counts are interventions on generated squares (not statistically independent trials). An edge-union archive is an observable audit, not an added rule affecting the growth.

**Scope:** The native ring and this unordered archive do not retain route order for these squares. Growth can expose order mid-route by disturbing one of the moves, but this does not establish a retained, dynamically readable relative sign when the routes merge. This is not a general bound for longer or noncommuting paths, or for other choices of what constitutes a full state.

Reproduce from the repository root with `python3 research/cbb-binary/native_comparison_square.py`.
