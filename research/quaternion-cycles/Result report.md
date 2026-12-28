# Switch-rate mass-ratio test — report

Preregistration `PREREGISTRATION.md` SHA-256 `0f1d9b850c66499d050d9186aeece0ce6caaa9fddf3c960e8a8ef4509ed95204`, committed GitHub `51893b0` before computation. Definitions fixed in `README.md` before ratios. Own code `switch_rate.py`; no bundle code executed. Selector validated against `../null-model/selector.py` on first 20 starts (exact turn-set match).

## Verdict: NULL

No confirmation pair ratio is within factor 2 of 206.77; maximum positive confirmation ratio is 2.0. Strong criterion also fails; no third class near 3477.2 relative to lightest. Rates do not cluster into lepton-like separated classes: positive class rates are all about 3.1–6.8×10⁻⁴ (2 or 4 switch edits per ~4.6–6.4k legal edits), with some exact zeros. This is a null result under the preregistered criteria, reported in the same format a positive would have been.

## Method in brief

- Cohort: 251 unique Q8-positive grown n=10 starts; 27 isomorphism classes.
- Twin: centralizer of original selected Q8 in Sym(8); verified order 8, Q8, intersection {I,Z} for every class representative.
- Legal edits: balanced k=1 or 2 replacements within patch, ≤6 touched, touched connected before/after, endpoint Hamiltonian, support/exterior fixed.
- Switch edit: endpoint selected group exactly twin Q8 on same patch/roles.
- Split by class, seed 20261228: exploration classes [0, 1, 5, 6, 7, 8, 9, 10, 14, 17, 18, 22, 25]; confirmation classes [2, 3, 4, 11, 12, 13, 15, 16, 19, 20, 21, 23, 24, 26].
- Iso-invariance checked on second member of every multi-start class: 19/19 exact legal/switch count matches. Hence within-class bootstrap is degenerate; confirmation ordering stable fraction 1 over 2000 replicates, by construction, not evidence of statistical precision.

## All classes

| class | split | starts | edges | switch/start | legal/start | rate | in ratio test |
|---:|---|---:|---:|---:|---:|---:|---|
| 0 | exploration | 17 | 25 | 0 | 6171 | 0 | yes |
| 1 | exploration | 12 | 24 | 2 | 5854 | 0.000341647 | yes |
| 2 | confirmation | 94 | 32 | 2 | 6171 | 0.000324097 | yes |
| 3 | confirmation | 13 | 27 | 0 | 5854 | 0 | yes |
| 4 | confirmation | 3 | 26 | 0 | 6171 | 0 | no (<5) |
| 5 | exploration | 6 | 31 | 2 | 6171 | 0.000324097 | yes |
| 6 | exploration | 1 | 27 | 4 | 5854 | 0.000683293 | no (<5) |
| 7 | exploration | 18 | 32 | 2 | 5903 | 0.000338811 | yes |
| 8 | exploration | 19 | 31 | 4 | 5854 | 0.000683293 | yes |
| 9 | exploration | 10 | 20 | 0 | 4856 | 0 | yes |
| 10 | exploration | 5 | 19 | 2 | 5864 | 0.000341064 | yes |
| 11 | confirmation | 5 | 20 | 2 | 5692 | 0.00035137 | yes |
| 12 | confirmation | 8 | 30 | 4 | 6171 | 0.000648193 | yes |
| 13 | confirmation | 5 | 23 | 2 | 6171 | 0.000324097 | yes |
| 14 | exploration | 1 | 26 | 4 | 5815 | 0.000687876 | no (<5) |
| 15 | confirmation | 1 | 25 | 2 | 5854 | 0.000341647 | no (<5) |
| 16 | confirmation | 8 | 23 | 2 | 5903 | 0.000338811 | yes |
| 17 | exploration | 5 | 30 | 2 | 6361 | 0.000314416 | yes |
| 18 | exploration | 1 | 25 | 0 | 5734 | 0 | no (<5) |
| 19 | confirmation | 1 | 24 | 0 | 6068 | 0 | no (<5) |
| 20 | confirmation | 1 | 29 | 0 | 6828 | 0 | no (<5) |
| 21 | confirmation | 7 | 18 | 0 | 4638 | 0 | yes |
| 22 | exploration | 4 | 31 | 2 | 6361 | 0.000314416 | no (<5) |
| 23 | confirmation | 2 | 25 | 4 | 5815 | 0.000687876 | no (<5) |
| 24 | confirmation | 2 | 27 | 4 | 5734 | 0.000697593 | no (<5) |
| 25 | exploration | 1 | 20 | 2 | 5714 | 0.000350018 | no (<5) |
| 26 | confirmation | 1 | 24 | 2 | 5812 | 0.000344116 | no (<5) |

All switch edits occur at k=2; k=1 switch count is 0 in every class (per-k counts in `results.json`).

## Confirmation pair ratios (verdict)

| low class | high class | low rate | high rate | ratio | within ×2 of 206.77 |
|---:|---:|---:|---:|---:|---|
| 3 | 2 | 0 | 0.000324097 | — | no |
| 2 | 11 | 0.000324097 | 0.00035137 | 1.08415 | no |
| 2 | 12 | 0.000324097 | 0.000648193 | 2 | no |
| 2 | 13 | 0.000324097 | 0.000324097 | 1 | no |
| 2 | 16 | 0.000324097 | 0.000338811 | 1.0454 | no |
| 21 | 2 | 0 | 0.000324097 | — | no |
| 3 | 11 | 0 | 0.00035137 | — | no |
| 3 | 12 | 0 | 0.000648193 | — | no |
| 3 | 13 | 0 | 0.000324097 | — | no |
| 3 | 16 | 0 | 0.000338811 | — | no |
| 3 | 21 | 0 | 0 | — | no |
| 11 | 12 | 0.00035137 | 0.000648193 | 1.84476 | no |
| 13 | 11 | 0.000324097 | 0.00035137 | 1.08415 | no |
| 16 | 11 | 0.000338811 | 0.00035137 | 1.03707 | no |
| 21 | 11 | 0 | 0.00035137 | — | no |
| 13 | 12 | 0.000324097 | 0.000648193 | 2 | no |
| 16 | 12 | 0.000338811 | 0.000648193 | 1.91314 | no |
| 21 | 12 | 0 | 0.000648193 | — | no |
| 13 | 16 | 0.000324097 | 0.000338811 | 1.0454 | no |
| 21 | 13 | 0 | 0.000324097 | — | no |
| 21 | 16 | 0 | 0.000338811 | — | no |

## Exploration pair ratios

| low class | high class | low rate | high rate | ratio | within ×2 of 206.77 |
|---:|---:|---:|---:|---:|---|
| 0 | 1 | 0 | 0.000341647 | — | no |
| 0 | 5 | 0 | 0.000324097 | — | no |
| 0 | 7 | 0 | 0.000338811 | — | no |
| 0 | 8 | 0 | 0.000683293 | — | no |
| 0 | 9 | 0 | 0 | — | no |
| 0 | 10 | 0 | 0.000341064 | — | no |
| 0 | 17 | 0 | 0.000314416 | — | no |
| 5 | 1 | 0.000324097 | 0.000341647 | 1.05415 | no |
| 7 | 1 | 0.000338811 | 0.000341647 | 1.00837 | no |
| 1 | 8 | 0.000341647 | 0.000683293 | 2 | no |
| 9 | 1 | 0 | 0.000341647 | — | no |
| 10 | 1 | 0.000341064 | 0.000341647 | 1.00171 | no |
| 17 | 1 | 0.000314416 | 0.000341647 | 1.08661 | no |
| 5 | 7 | 0.000324097 | 0.000338811 | 1.0454 | no |
| 5 | 8 | 0.000324097 | 0.000683293 | 2.1083 | no |
| 9 | 5 | 0 | 0.000324097 | — | no |
| 5 | 10 | 0.000324097 | 0.000341064 | 1.05235 | no |
| 17 | 5 | 0.000314416 | 0.000324097 | 1.03079 | no |
| 7 | 8 | 0.000338811 | 0.000683293 | 2.01674 | no |
| 9 | 7 | 0 | 0.000338811 | — | no |
| 7 | 10 | 0.000338811 | 0.000341064 | 1.00665 | no |
| 17 | 7 | 0.000314416 | 0.000338811 | 1.07759 | no |
| 9 | 8 | 0 | 0.000683293 | — | no |
| 10 | 8 | 0.000341064 | 0.000683293 | 2.00342 | no |
| 17 | 8 | 0.000314416 | 0.000683293 | 2.17321 | no |
| 9 | 10 | 0 | 0.000341064 | — | no |
| 9 | 17 | 0 | 0.000314416 | — | no |
| 17 | 10 | 0.000314416 | 0.000341064 | 1.08475 | no |

## Pooled pair ratios (transparency only)

| low class | high class | low rate | high rate | ratio | within ×2 of 206.77 |
|---:|---:|---:|---:|---:|---|
| 0 | 1 | 0 | 0.000341647 | — | no |
| 0 | 2 | 0 | 0.000324097 | — | no |
| 0 | 3 | 0 | 0 | — | no |
| 0 | 5 | 0 | 0.000324097 | — | no |
| 0 | 7 | 0 | 0.000338811 | — | no |
| 0 | 8 | 0 | 0.000683293 | — | no |
| 0 | 9 | 0 | 0 | — | no |
| 0 | 10 | 0 | 0.000341064 | — | no |
| 0 | 11 | 0 | 0.00035137 | — | no |
| 0 | 12 | 0 | 0.000648193 | — | no |
| 0 | 13 | 0 | 0.000324097 | — | no |
| 0 | 16 | 0 | 0.000338811 | — | no |
| 0 | 17 | 0 | 0.000314416 | — | no |
| 0 | 21 | 0 | 0 | — | no |
| 2 | 1 | 0.000324097 | 0.000341647 | 1.05415 | no |
| 3 | 1 | 0 | 0.000341647 | — | no |
| 5 | 1 | 0.000324097 | 0.000341647 | 1.05415 | no |
| 7 | 1 | 0.000338811 | 0.000341647 | 1.00837 | no |
| 1 | 8 | 0.000341647 | 0.000683293 | 2 | no |
| 9 | 1 | 0 | 0.000341647 | — | no |
| 10 | 1 | 0.000341064 | 0.000341647 | 1.00171 | no |
| 1 | 11 | 0.000341647 | 0.00035137 | 1.02846 | no |
| 1 | 12 | 0.000341647 | 0.000648193 | 1.89726 | no |
| 13 | 1 | 0.000324097 | 0.000341647 | 1.05415 | no |
| 16 | 1 | 0.000338811 | 0.000341647 | 1.00837 | no |
| 17 | 1 | 0.000314416 | 0.000341647 | 1.08661 | no |
| 21 | 1 | 0 | 0.000341647 | — | no |
| 3 | 2 | 0 | 0.000324097 | — | no |
| 2 | 5 | 0.000324097 | 0.000324097 | 1 | no |
| 2 | 7 | 0.000324097 | 0.000338811 | 1.0454 | no |
| 2 | 8 | 0.000324097 | 0.000683293 | 2.1083 | no |
| 9 | 2 | 0 | 0.000324097 | — | no |
| 2 | 10 | 0.000324097 | 0.000341064 | 1.05235 | no |
| 2 | 11 | 0.000324097 | 0.00035137 | 1.08415 | no |
| 2 | 12 | 0.000324097 | 0.000648193 | 2 | no |
| 2 | 13 | 0.000324097 | 0.000324097 | 1 | no |
| 2 | 16 | 0.000324097 | 0.000338811 | 1.0454 | no |
| 17 | 2 | 0.000314416 | 0.000324097 | 1.03079 | no |
| 21 | 2 | 0 | 0.000324097 | — | no |
| 3 | 5 | 0 | 0.000324097 | — | no |
| 3 | 7 | 0 | 0.000338811 | — | no |
| 3 | 8 | 0 | 0.000683293 | — | no |
| 3 | 9 | 0 | 0 | — | no |
| 3 | 10 | 0 | 0.000341064 | — | no |
| 3 | 11 | 0 | 0.00035137 | — | no |
| 3 | 12 | 0 | 0.000648193 | — | no |
| 3 | 13 | 0 | 0.000324097 | — | no |
| 3 | 16 | 0 | 0.000338811 | — | no |
| 3 | 17 | 0 | 0.000314416 | — | no |
| 3 | 21 | 0 | 0 | — | no |
| 5 | 7 | 0.000324097 | 0.000338811 | 1.0454 | no |
| 5 | 8 | 0.000324097 | 0.000683293 | 2.1083 | no |
| 9 | 5 | 0 | 0.000324097 | — | no |
| 5 | 10 | 0.000324097 | 0.000341064 | 1.05235 | no |
| 5 | 11 | 0.000324097 | 0.00035137 | 1.08415 | no |
| 5 | 12 | 0.000324097 | 0.000648193 | 2 | no |
| 5 | 13 | 0.000324097 | 0.000324097 | 1 | no |
| 5 | 16 | 0.000324097 | 0.000338811 | 1.0454 | no |
| 17 | 5 | 0.000314416 | 0.000324097 | 1.03079 | no |
| 21 | 5 | 0 | 0.000324097 | — | no |
| 7 | 8 | 0.000338811 | 0.000683293 | 2.01674 | no |
| 9 | 7 | 0 | 0.000338811 | — | no |
| 7 | 10 | 0.000338811 | 0.000341064 | 1.00665 | no |
| 7 | 11 | 0.000338811 | 0.00035137 | 1.03707 | no |
| 7 | 12 | 0.000338811 | 0.000648193 | 1.91314 | no |
| 13 | 7 | 0.000324097 | 0.000338811 | 1.0454 | no |
| 7 | 16 | 0.000338811 | 0.000338811 | 1 | no |
| 17 | 7 | 0.000314416 | 0.000338811 | 1.07759 | no |
| 21 | 7 | 0 | 0.000338811 | — | no |
| 9 | 8 | 0 | 0.000683293 | — | no |
| 10 | 8 | 0.000341064 | 0.000683293 | 2.00342 | no |
| 11 | 8 | 0.00035137 | 0.000683293 | 1.94465 | no |
| 12 | 8 | 0.000648193 | 0.000683293 | 1.05415 | no |
| 13 | 8 | 0.000324097 | 0.000683293 | 2.1083 | no |
| 16 | 8 | 0.000338811 | 0.000683293 | 2.01674 | no |
| 17 | 8 | 0.000314416 | 0.000683293 | 2.17321 | no |
| 21 | 8 | 0 | 0.000683293 | — | no |
| 9 | 10 | 0 | 0.000341064 | — | no |
| 9 | 11 | 0 | 0.00035137 | — | no |
| 9 | 12 | 0 | 0.000648193 | — | no |
| 9 | 13 | 0 | 0.000324097 | — | no |
| 9 | 16 | 0 | 0.000338811 | — | no |
| 9 | 17 | 0 | 0.000314416 | — | no |
| 9 | 21 | 0 | 0 | — | no |
| 10 | 11 | 0.000341064 | 0.00035137 | 1.03022 | no |
| 10 | 12 | 0.000341064 | 0.000648193 | 1.9005 | no |
| 13 | 10 | 0.000324097 | 0.000341064 | 1.05235 | no |
| 16 | 10 | 0.000338811 | 0.000341064 | 1.00665 | no |
| 17 | 10 | 0.000314416 | 0.000341064 | 1.08475 | no |
| 21 | 10 | 0 | 0.000341064 | — | no |
| 11 | 12 | 0.00035137 | 0.000648193 | 1.84476 | no |
| 13 | 11 | 0.000324097 | 0.00035137 | 1.08415 | no |
| 16 | 11 | 0.000338811 | 0.00035137 | 1.03707 | no |
| 17 | 11 | 0.000314416 | 0.00035137 | 1.11753 | no |
| 21 | 11 | 0 | 0.00035137 | — | no |
| 13 | 12 | 0.000324097 | 0.000648193 | 2 | no |
| 16 | 12 | 0.000338811 | 0.000648193 | 1.91314 | no |
| 17 | 12 | 0.000314416 | 0.000648193 | 2.06158 | no |
| 21 | 12 | 0 | 0.000648193 | — | no |
| 13 | 16 | 0.000324097 | 0.000338811 | 1.0454 | no |
| 17 | 13 | 0.000314416 | 0.000324097 | 1.03079 | no |
| 21 | 13 | 0 | 0.000324097 | — | no |
| 17 | 16 | 0.000314416 | 0.000338811 | 1.07759 | no |
| 21 | 16 | 0 | 0.000338811 | — | no |
| 21 | 17 | 0 | 0.000314416 | — | no |

## Multiple comparisons

Confirmation: 7 classes ≥5 starts, 21 pairs. Exploration: 8 classes, 28 pairs. Pooled: 15 classes, 105 pairs. All pairs reported above. Illustrative chance arithmetic only: a factor-2 window around 206.77 has log-width ln4=1.386; if log-ratios were uniform on [0, ln3477.2=8.154], per-pair hit probability would be ~17% and expected confirmation hits ~3.6 of 21 — so even a hit would have needed the holdout/strong criteria to mean much. Actual maximum positive confirmation ratio is 2.0, far below the window [103.385, 413.54]. Zero-rate classes produce undefined ratios and were not counted as hits, per README fixed before ratios.

## Degree-preserving null

5020 rewires (20 per start, 300 successful double-edge swaps each, seed 20261228), processed identically. Retained unique exact-Q8: 23/5020 (0.458%). Conditional on retention, switch rates are similar to grown starts (retained rows in `results.json`; mostly 2 switches, some 4, some 0). Unconditional rates are near zero because retention itself is rare. Null therefore does not rescue a ratio: conditional rates occupy the same ~0–6.8×10⁻⁴ band, no separated classes.

| source class | rewires | retained unique Q8 | conditional mean rate | unconditional mean rate |
|---:|---:|---:|---:|---:|
| 0 | 340 | 2 | 0 | 0 |
| 1 | 240 | 0 | — | 0 |
| 2 | 1880 | 16 | 0.000332373 | 2.82871e-06 |
| 3 | 260 | 0 | — | 0 |
| 4 | 60 | 1 | 0 | 0 |
| 5 | 120 | 0 | — | 0 |
| 6 | 20 | 0 | — | 0 |
| 7 | 360 | 1 | 0.000338811 | 9.41141e-07 |
| 8 | 380 | 3 | 0.000683293 | 5.39442e-06 |
| 9 | 200 | 0 | — | 0 |
| 10 | 100 | 0 | — | 0 |
| 11 | 100 | 0 | — | 0 |
| 12 | 160 | 0 | — | 0 |
| 13 | 100 | 0 | — | 0 |
| 14 | 20 | 0 | — | 0 |
| 15 | 20 | 0 | — | 0 |
| 16 | 160 | 0 | — | 0 |
| 17 | 100 | 0 | — | 0 |
| 18 | 20 | 0 | — | 0 |
| 19 | 20 | 0 | — | 0 |
| 20 | 20 | 0 | — | 0 |
| 21 | 140 | 0 | — | 0 |
| 22 | 80 | 0 | — | 0 |
| 23 | 40 | 0 | — | 0 |
| 24 | 40 | 0 | — | 0 |
| 25 | 20 | 0 | — | 0 |
| 26 | 20 | 0 | — | 0 |

## Edge-count strata (secondary)

| edges | classes | starts | rates |
|---:|---|---:|---|
| 18 | [21] | 7 | ['0'] |
| 19 | [10] | 5 | ['0.000341064'] |
| 20 | [9, 11, 25] | 16 | ['0', '0.00035137', '0.000350018'] |
| 23 | [13, 16] | 13 | ['0.000324097', '0.000338811'] |
| 24 | [1, 19, 26] | 14 | ['0.000341647', '0', '0.000344116'] |
| 25 | [0, 15, 18, 23] | 21 | ['0', '0.000341647', '0', '0.000687876'] |
| 26 | [4, 14] | 4 | ['0', '0.000687876'] |
| 27 | [3, 6, 24] | 16 | ['0', '0.000683293', '0.000697593'] |
| 29 | [20] | 1 | ['0'] |
| 30 | [12, 17] | 13 | ['0.000648193', '0.000314416'] |
| 31 | [5, 8, 22] | 29 | ['0.000324097', '0.000683293', '0.000314416'] |
| 32 | [2, 7] | 112 | ['0.000324097', '0.000338811'] |

## Interpretation and limits

- Speculative mapping tested: switch availability by geometry class ↔ charged-lepton mass ratios. Result: null. Class rates differ by at most about a factor 2 among positive confirmation classes, not ~207 or ~3477.
- This does not test other mappings (switch rate in prepared receiver components, other edit families, larger n, octonion opposite-switch rates). Any such test needs its own preregistration; definitions here were not tuned after ratios.
- Single-patch adaptation: grown starts have no receiver/interface/motif preparation, so twin was defined algebraically as centralizer. That is stated in README before ratios and is a limitation on comparability with Bridge-26 prepared components.
- Availability is exact enumeration for k=1,2 legal edits as defined, not a dynamical rate under a policy.

Files: `README.md` definitions, `switch_rate.py`, `make_report.py`, `results.json` (all classes, pairs, bootstrap, null rows, strata).
