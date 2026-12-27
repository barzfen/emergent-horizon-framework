# EHF — Muse local persistence audit (pre-BRIDGE-22)

27 December 2026. Independent source review and finite first-edit test, not a full replication of the supplied experiment.

## Source review

Barry supplied Muse's `Muscles report.md` and `muscles-code.zip` (SHA-256 a5cb9c749d9df8ff9f2586a0a1eeb6c7efec2b884c5fbc90f0ef74ca38e4fc06). The archive contains ten entries: Python/C source for selector, growth, feature computation, logistic/tree policy tests, two reports, and summary JSON. The code's graph feature definition does not explicitly consult a patch identity, selected algebra, centre, or global frame when ranking candidates. Hamiltonian legality is still a whole-graph test; labels are consulted for training and evaluation, and for the oracle control.

The supplied source and summary JSON support the stated experimental design and headline *reported* counts. However, the exact experiment cannot be regenerated from this archive alone: `null-model/grown_A.bin.pos`, `muscles/grown2.bin.pos`, and `muscles/dataset.npz` are absent. Although normalized logistic coefficients are in results.json, the fitted per-feature means, standard deviations and intercept used by `Logistic.spec()` are not serialized there. The selector source is present (the binary could be rebuilt after review), but the actual start split and training dataset are missing. Request those files, or raw starts + complete model specification + exact seed/build/run commands. The included matched-null report is interesting but its raw data are likewise absent.

Other points for a corrected reproduction:
- Distinct angles on the same two-edge edit can be counted repeatedly because sampled removal/addition tuples are not canonicalized before deduplication.
- Exact-Q8 loss terminates most labelled walks, including proposal-biased policies; expanded-inclusive survival after exact loss is consequently censored differently from the uniform control.
- The supplied expansion flag is merely “order greater than eight” or any Q8. It does not demonstrate containment of the original Q8.
- A train/test split by labelled start is sensible, but verify disjoint unmarked isomorphism classes and prevent descendants from crossing the split. Later training/evaluation feature states are generated via oracle-continued histories, so they do not sample ordinary trajectories.
- The radius-2 features may cover much of a dense ten-vertex graph. Candidate-set sizes and rejection counts are computational effort, not a demonstrated physical local rule.
- Group-order eight with one nonidentity involution is sufficient here because all generators have order four, excluding cyclic order eight.

## Independent check on our archived roots

Without executing the supplied code, independently enumerate every balanced *one-edge* replacement on the 24 distinct source-patch-shape roots archived in BRIDGE-10. Before and after, the touched set must induce a connected graph and the result must be Hamiltonian. The full host is n=10. No receiver is included; this is a separate audit from the BRIDGE-21 18-vertex coupled graph. These are prepared positive roots, not independent natural-growth trials.

For each legal graph, compute all selected groups by enumerating compatible centre matchings, available tours and the full-host degree contrast. Score:
1. Any exact Q8 anywhere in the resulting host.
2. All original selected turns survive in the original ordered patch, or via a one-/two-role substitution using touched vertices only.
3. Exact original group in that carried frame.

The second is stricter than “some Q8 exists.” It also implies containment of the original eight-element group. The two simple graph feature filters use Muse's reported thresholds, not its fitted classifier:
- **Overlap:** added edge's pre-edit neighborhood Jaccard overlap ≥0.6071428571; variance of touched degrees after edit ≤0.6875.
- **Degree:** minimum pre-edit touched degree >5 and equal pre-edit degrees at the two removed-edge endpoints.

| Filter | Legal edits | Any exact Q8 | Original direct turns retained | Exact original Q8 retained |
|---|---:|---:|---:|---:|
| All | 6,248 | 55 (0.88%) | 33 (0.53%) | 31 (0.50%) |
| Overlap | 164 | 10 (6.10%) | **0** | **0** |
| Degree | 157 | 15 (9.55%) | **15 (9.55%)** | **15 (9.55%)** |

No one-/two-role substitution with all original turns retained was found among these 6,248 one-edge edits, so the positive direct-turn cases are stationary. Of the 55 any-Q8 positives, 24 did not carry all original directly selected turns; two additional continuous states preserved the original subgroup inside a larger selected group.

### The important counterexample

All ten overlap-filter positives keep an exact Q8 on **the very same eight vertex support**, but the newly selected group is different. Its intersection with the old permutation group is exactly the identity and it shares **none** of the old directly selected turns. This is a replacement of the algebra, not evidence of its persistence. Roots 1, 6 and 9 contain these cases. This does not refute Muse's reported any-Q8 measurement; it demonstrates why the measurement alone cannot establish transport of an existing object.

The degree-balance filter, by contrast, identifies 15 genuine *stationary* preservation edits in this set. The rate is about 18 times the unfiltered directly-selected-turn preservation rate (9.55% vs 0.53%), conditional on the filter; coverage is 157/6,248 = 2.51%.

## Independent one-step ranking comparison

For each of the 24 roots and each K = 32 or 128, sample K distinct legal one-edge replacements uniformly without replacement, 32 deterministic replicates per root. All policies choose from identical sampled sets. The degree-greedy ranking prefers the degree filter, then smaller removed-edge degree contrast, greater common-neighbor count for the added edge, and random tie order. The overlap-greedy ranking prefers the overlap filter, then the same features and smaller updated touched-degree variance. No group labels enter the rankings. The oracle checks whether any candidate carries the original turns. These are simple independent rankings, not a reconstruction of Muse's fitted model. Values are first-step survival, not lifetime.

| Candidate count | Uniform | Overlap-first | Degree-first | Full-turn oracle availability |
|---:|---:|---:|---:|---:|
| 32 | 4/768 | 42/768 | 64/768 | 129/768 |
| 128 | 2/768 | 76/768 | 153/768 | 344/768 |

All numerator values are preservation of the original directly selected turns. Repeated samples from 24 roots are paired trials, not 768 independent graph roots. The greedy result is promising but could not approach the oracle here, and no travel was demonstrated.

## Validation and next step

`verify_independent.py` independently enumerates anchored eight-vertex tours and explicitly tests whole-graph centre automorphisms for every positive endpoint and 24 negative controls (81 endpoint records). It confirms all 55 any-Q8 positives, all 33 direct-turn positives, all 31 exact-original positives, and all ten identity-intersection replacements. `continuity.py` independently checks permitted substitution frames for the exact one-edge census. All checks passed.

**Recommendation:** use local degree balance and common-neighbor structure as proposed candidate features, with strict original-operation continuity as the observer label. Compare to the BRIDGE-21 cycle-room policy, test genuine onward handoffs and eventual exact recovery. Do not use the overlap rule as a survival guarantee and do not claim the original Muse result independently replicated.

Reproduce the independent audit: `python independent.py && python continuity.py && python verify_independent.py`. Archive includes independent source code, exact archived root inputs, per-edit labels, summary and verification. The third-party ZIP remains separately preserved as supplied. Repository publication pending.
