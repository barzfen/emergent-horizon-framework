# Foundation

This directory holds the minimal EHF definitions and assumptions.

Planned documents:

- `primitives.md` — primitive objects/relations retained by the framework.
- `admissibility.md` — admissible comparison and transformation rules.
- `growth.md` — intrinsic state-space enlargement.
- `histories.md` — admissible histories and recurrence.
- `observers-records-time.md` — internal records, observers, and clock construction.

Rule: foundational documents should state mathematics first and physical interpretation separately.

Related research on [comparison rules and loops](../research/foundations/comparison-to-cycle/README.md) asks when edge reports can contradict one another without an external reference. [Deterministic growth](../research/foundations/comparison-to-cycle/LOOP-03.md) examines the additional assumptions needed to select attachment sites. [One marked site](../research/foundations/comparison-to-cycle/LOOP-04.md) tests how attachment range affects cycle recovery. [Repeated omissions](../research/foundations/comparison-to-cycle/LOOP-05.md) isolates the role of triangle formation and the number of missing edges per birth.

Completed audits:

- [Assumption audit 01: when are different relational roles forced?](assumption-audit-01/README.md) — a precise graph model, an all-size forcing criterion, assumption-removal counterexamples and exhaustive checks through six vertices. Static structure is distinguished from persistent records.
- [Assumption audit 02: minimum requirements for a record](assumption-audit-02/README.md) — exact preservation, inaccessible information, invariant readouts, and a rational-arithmetic noise benchmark; separates retained information from a derived recording mechanism.
- [Assumption audit 03: can a boundary crossing write a record?](assumption-audit-03/README.md) — an explicit event-coupled register, acquisition from blank, noisy retention, saturation and reversible-toggle controls; accounts for the added observer assumptions.
- [Assumption audit 04: writing a record into cycle structure](assumption-audit-04/README.md) — one allowed event-triggered rearrangement stores a boundary-readable distinction; exhaustive move-graph and retention checks expose the limits of protection by conserved sectors.
- [Assumption audit 05: reversible probe-gated structural writing](assumption-audit-05/README.md) — an always-active represented gate supports writing and reset, but reverse crossings and idle probes undermine retention and selectivity; exact waiting costs and numerical tests.
