# LOOP-02 — When can a tree contradict itself?

14 December 2026 · [Study guide](README.md) · [Binary baseline](LOOP-01.md) · [Verifier](check_loop_rules.py)

**Finding.** The comparison rule determines whether a loop is necessary. A tree can expose a contradiction if reports restrict which values a shared site can take. There is an exact test for whether *every* report pattern on *every* finite tree can be realised. Even when trees always pass, closing a loop need not determine the missing report.

## Two experiments on paths

**Strict order.** Suppose A < B and B < C. Both comparisons are individually possible with two available ranks, but together they require three. With unrestricted ranks every orientation of a tree works. In general, a strict orientation of a tree fits $q$ ranks exactly when its longest directed path visits at most $q$ vertices. Necessity follows by strict increase. For sufficiency assign each vertex the number of vertices in a longest directed path ending there. Every arrow increases that number because the orientation is acyclic.

**A symmetric report that singles out zero.** Give each site a bit. Each edge reports whether *at least one* endpoint is 1 (Boolean OR). On A–B–C–D, let the reports be 0, 1, 0. The outer zeros force B and C both to be zero. The middle 1 is impossible. If we hide that report, the outer two uniquely predict 0. This is already a tree, with one rule, no fixed site and no external reference measurement.

This is the smallest OR contradiction. Set every site incident to a zero report to 0 and all remaining sites to 1. This works unless a 1 edge has both endpoints forced to zero. On a tree that requires two distinct flanking edges. OR treats the endpoints equally but distinguishes the two bit values, unlike XOR.

## Exact criterion for finite rules

Let $D$ be a nonempty finite set of site values. Each report permits a nonempty relation $R$ of ordered pairs in $D\times D$. Either endpoint can occupy either argument, so include the transpose of each relation in the family $\mathcal R$. Reports and argument orders can be chosen independently on each edge, with repetitions allowed. There are no anchors, degree limits or constraints on which reports may occur together.

Start with $S_0=D$ and repeatedly retain only values that have a possible neighbour for every report within the current set.

$$
S_{k+1}=\{a\in S_k:\ \forall R\in\mathcal R,\ \exists b\in S_k,\ (a,b)\in R\}.
$$

**Claim.** Every report assignment on every finite tree is consistent exactly when the final set is nonempty.

*If values survive*, choose any surviving root value and work outwards. Each child has a surviving choice for its edge and the separate branches impose no further constraints on one another.

*If the set empties*, construct a witness. Start with a single rooted site. At each round keep the previous rooted tree and attach to its root one fresh copy of the previous tree for each oriented report, joining the roots by that report. The possible root values after each round are exactly $S_k$ by induction. An empty set therefore gives a finite contradictory tree. There are at most $|D|$ strict reductions. The constructed witness need not be minimal.

A useful intermediate case is a single report permitting 00 or 01 in its chosen argument order, with transposes allowed. Value 1 disappears from the candidate set for universal extension, but 0 survives. Assigning every site 0 works on every tree. Thus requiring every value to extend immediately would be too strong.

## What symmetry buys us

If, for any two values, a common relabelling of the value set takes one to the other while preserving **each** report relation, every nonempty report supports every value in its first argument. Apply that relabelling to any allowed pair. The same holds for transposes. Hence no value is removed. This is symmetry of the hidden values, distinct from exchanging the endpoints of an edge.

For a fixed vocabulary of at least two alternative reports, universal tree consistency also means every missing tree edge can receive any report. Conversely, if any tree pattern fails, take a minimal inconsistent connected subtree. Deleting an edge leaves consistent pieces, so the rejected report is ruled out. That alone need not leave a unique alternative when there are more than two reports or when the alternatives do not cover every pair.

**A cycle may still leave ambiguity.** With three colours and only same/different reports, any tree works. On a triangle, A different from B and B different from C permit both A = C and A different from C. The assignments (0,1,0) and (0,1,2) witness both answers. By contrast, two same reports force a third same report. The binary equivalence in LOOP-01 therefore does not extend to three colours.

## Reproduction and checks

Run from the repository root with standard Python 3.

~~~sh
python3 research/foundations/comparison-to-cycle/check_loop_comparisons.py
python3 research/foundations/comparison-to-cycle/check_loop_rules.py
~~~

The second script enumerates 145 labelled trees on 2–5 vertices and 2,142 complete report strings per model. For each tree it enumerates hidden assignments directly. A forced context counts a tree, a missing edge and a remaining report string with exactly one feasible completion among the two symbols. In strict order the symbols are < and >, so this assumes the withheld comparison is strict. Ties are excluded. Counts are exhaustive within this range and carry no sampling interpretation.

| Reports | Inconsistent strings | Forced contexts |
| --- | ---: | ---: |
| Two values, same/different | 0 | 0 |
| Two values, OR | 432 | 1,236 |
| Three values, same/different | 0 | 0 |
| Strict order, two ranks | 1,852 | 1,108 |
| Strict order, three ranks | 744 | 1,992 |
| Strict order, as many ranks as vertices | 0 | 0 |

The script also tests all $2^{15}-1=32{,}767$ nonempty families of nonempty binary relations on two values, counted before adding transposes. A second algorithm builds all attainable root-value sets by attaching a child tree to a parent tree until no new set appears. Every rooted tree decomposes this way. Both algorithms agree throughout.

| Outcome | Families |
| --- | ---: |
| Some values survive | 575 |
| Empty after one round | 30,848 |
| Empty after two rounds | 1,344 |

## Next experiment

[Deterministic growth](README.md#research-sequence) asks a separate question. Given a rule under which trees always pass, does growth ever create an independently checkable edge without explicitly scoring cycles? Keep site symmetry, hidden-value symmetry and history separate. This static test supplies no mechanism for growth or physical dynamics.

*AI-assisted proof and finite checks. The criterion is derived here for the stated assumptions. No claim of mathematical priority.*
