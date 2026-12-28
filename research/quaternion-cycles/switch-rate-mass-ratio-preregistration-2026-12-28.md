# Switch-rate mass-ratio test — preregistration
Date: 2026-12-28 (Australia/Brisbane). Speculative mapping test, stated before computation.

## Hypothesis
Chirality-flip (twin/opposite switch) availability rates cluster into discrete
geometry classes; class rate ratios correspond to charged-lepton mass ratios.

## Targets (fixed now, from PDG values as commonly quoted)
- muon/electron = 206.77
- tau/electron = 3477.2
- tau/muon = 16.82

## Definitions to fix before seeing rate results
- Cohort: existing 251 Q8-positive grown starts + archived classes; any new
  cohort generated with stated seed before analysis.
- Geometry class: isomorphism class of host (primary); density/edge-count
  strata (secondary, reported separately).
- Switch availability: eligible twin-switch edits / total legal balanced
  edits enumerated per state, exact Q8 continuity required; state exact
  edit family (k, touched bound, Hamiltonicity) in code README before run.
- Class rate: mean availability per class with counts and CIs; classes with
  <5 starts reported but excluded from ratio test.

## Success criteria (fixed now)
- Interesting: any pair of class rates (classes ordered by rate, lightest =
  electron calibration) ratio within factor 2 of 206.77.
- Strong: within 10% of 206.77, and a third class within factor 2 of 3477.2
  relative to lightest.
- Null result: no ratio within factor 2, or rates form continuum without
  clustering (report distribution), or ordering unstable under bootstrap.
- Multiple comparisons: report ALL class pairs and ratios, not selected hits.
  With C classes there are C(C-1)/2 ratios; state chance expectation.

## Anti-cheating protocol
- This file hashed and timestamped before computation.
- Code written from definitions; no parameter tuning after seeing ratios.
  Any definition change = new preregistration, old results still reported.
- Holdout: split starts by isomorphism class into exploration/confirmation;
  clustering defined on exploration, ratios tested on confirmation.
- Report all classes, all ratios, bootstrap stability, null cohorts
  (degree-preserving rewired starts) processed identically.
- Negative result published in same format as positive would be.
