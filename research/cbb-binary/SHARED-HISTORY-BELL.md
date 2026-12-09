# Can shared growth give the disjoint detectors a Bell violation?

**Result:** Shared history changes the observed probabilities, but neither of two fixed settings rules reaches a CHSH score above 2. This is a result for the two decoders and the stipulated scheduler, not a general bound on setting-dependent classical models.

## Protocol

Start from the single protected clock seed and uniformly choose from the available updates listed by [CROSS-46](CROSS-46-local-clock.md) until the third insertion (21 to 24 sites). This first-hit ensemble is not the uniform census of all size-24 words. There is no growth between readouts. Keep the geometry and sign readout of the ordinary size-24 isolated arms in [CROSS-47](CROSS-47-reversal-bell.md), not the special tight control or overlapping arms. For every sampled state and every setting pair, verify that both execution orders and the two isolated detector operations give the same local outcomes. Keep ineligible attempts as holds with a recorded outcome. No trials are discarded.

Both setting rules read the same two events: detector A uses the first insertion; B uses the third. The first rule asks whether that insertion's index was in the second half of the current anchored ring (`2*i >= size`); the second asks whether the replaced edge's pre-insertion sign was positive. Neither rule scores or selects outcomes. Test both on the same 120,000 seeded histories. For each decoder, randomly permute its **joint pairs of settings** across those same histories, retaining exactly the four settings counts. The shuffled repetition is finite; separately factor the preparation distribution and the joint setting distribution to obtain the independent reference without permutation noise.

## Results

| Settings rule | Simulated shared S | Simulated shuffled S | Propagated shared S | Propagated independent S |
| --- | ---: | ---: | ---: | ---: |
| Insertion half | 1.805099 | 1.834613 | 1.815159 | 1.824725 |
| Pre-insertion edge sign | 1.871022 | 1.818466 | 1.866512 | 1.824725 |

The script reports all four cell counts, correlations and marginal gaps. Propagation enumerates growth-stage transitions numerically, leaving at most `1e-15` pending mass per stage (apart from floating-point roundoff), and checks total probability. The maximum change in a local plus-outcome rate between the *observed* groups for the other detector's setting is 2.08 and 2.21 percentage points respectively. These are conditional selection effects in this simulation, not an influence when the other detector is deliberately switched on the same preparation. Joint total variation between the terminal ring/setting distribution and its factorised reference is 0.360 and 0.314: the setting rules are not independent of the prepared ring even though neither breaks the classical bound.

Every setting admits both signs of the product across the full reachable size-24 census; unconstrained setting-by-setting selection is therefore not ruled out by product support alone. That observation is not a demonstration of natural violation or of quantum marginals. The narrower negative result is that neither of the two specified history rules gives a Bell-like result here.

## Reproduce

From the repository root: `python3 research/cbb-binary/shared_history_bell.py`. Uses Python's standard library and the existing CROSS-39–47 modules. Compare the earlier isolated/overlap baseline with `python3 research/cbb-binary/cross47_reversal_bell.py`.
