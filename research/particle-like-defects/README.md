# Particle-like defects

**Status: exploratory.** This is a research log for localised, mobile patterns in EHF growth and reversal models. It is not a model of electrons or quarks.

The fixed-ring watcher work is paused after [Probe 35](PROBE-35.md): compact motion is possible, but the benchmark did not find reliable repetition.

**New fixed-ring control:** [Can a moving defect carry charge?](CHARGE-TRANSPORT-01.md) The binary traveller is neutral; a separate three-colour neutral pair has a legal circuit, but a charged translation control fails.

**Animations:** [Download all 22 clips from the GitHub release](https://github.com/barzfen/emergent-horizon-framework/releases/tag/particle-defect-animations-v1). Each clip is also linked from its corresponding probe.

## Working question

Can the same short, label-independent signature travel through a growing configuration, stay distinguishable from the background, and withstand ordinary allowed updates without a rule that protects it by name? Think of a kink moving along a ring, not a literal knot. An abstract cycle has no embedding or crossing data; all bare unlabelled cycles of the same size are isomorphic. The candidate must live in additional structure that is explicitly part of the model.

## Starting evidence

| Prior result | What it does and does not give us |
| --- | --- |
| [WHEELER-16](../../probes/wheeler/WHEELER-16.md) | Nonzero winding forces some nontrivial local structure, but does not force it to concentrate in one place. |
| [WHEELER-17](../../probes/wheeler/WHEELER-17.md) | The existing MICRO constraint allows many zero-cost configurations; it does not select a locked background. |
| [WHEELER-23](../../probes/wheeler/WHEELER-23.md) and [WHEELER-24](../../probes/wheeler/WHEELER-24.md) | The mobile binary boundary pair is a starting benchmark. Its fixed-size kinetic gap closes diffusively as the ring grows in size, and binding alone did not remove that soft mode. Neither result establishes a relativistic mass or a growing, trackable defect. |
| [Julstce](../../probes/micro/julstce/README.md) | The choice of readout can hide or reveal history. A final-shape memory signal is not by itself evidence for a local travelling object. |

## First probe: follow the moving boundary

[Probe 01 results](PROBE-01.md): the two-run benchmark moves, but the short one-run widens under continued growth. Tracking among multiple candidates remains open.

1. Start with the Wheeler binary ring and its short mobile boundary pair. Reproduce the fixed-size benchmark first. Write down the full state, insertion and reversal rules, and their sampling probabilities before looking at outcomes.
2. Fix a neighbourhood radius that does not grow with ring size. Track a recognisable motif using only local windows and their adjacency across updates, up to rotation and reflection. Keep vertex ancestry, if recorded for scoring, hidden from the tracker. Record ambiguous matches and losses rather than forcing a continuation.
3. Apply unprotected growth and reversals. Compare growth only, reversal only and combined dynamics. Include both an unseeded control and a control matched on size, colour totals and wall count with the short motif absent, where possible.
4. Report width, displacement relative to the background, survival, and false matches as size increases. A conserved wall count with growing width is a negative result for localisation. A durable signature that never moves relative to its surroundings is a negative result for mobility. If the controls produce equally convincing tracks, the readout does not establish persistence of the seed.

Only after that should we test a signed quantity accounting for creation and annihilation, or ask whether separating two endpoints increases a cost derived from the dynamics. A cost added specifically to produce binding is a control, not evidence that EHF generates confinement.

## Physics comparisons, not identifications

- **QED comparison:** An independently mobile defect with a conserved sign would motivate a charge analogy. It would not establish electric charge without a defined coupling and a derived response, and it would not establish the electron's spin or statistics. A mirror image is not automatically an antiparticle.
- **QCD comparison:** Endpoints that can travel as a composite but become harder to separate would motivate a confinement analogy. Three labels are not the SU(3) gauge structure of QCD, and QCD colour charge is not electric charge. See [CERN's Standard Model overview](https://home.cern/science/physics/standard-model/) and the [Particle Data Group QCD review](https://pdg.lbl.gov/2024/reviews/rpp2024-rev-qcd.pdf).

## Progress log

| Date (Brisbane) | Evidence status | Entry |
| --- | --- | --- |
| 2026-12-06 | Scope | Prioritised a mobile, locally readable defect over a literal knot. |
| 2026-12-06 | Exact result; negative for persistent localisation in this model | [Probe 01](PROBE-01.md) reproduces boundary motion. The two walls survive, but the probability of a short one-run falls to zero. Next: matched four-run controls. |

| 2026-12-06 | Exact finite result | [Probe 02](PROBE-02.md) shows that four-run redistribution can shrink a short patch, but did not improve uninterrupted localisation in either tested geometry. The matched control can generate a new short patch. |

| 2026-12-07 | Exact local obstruction and almost-sure loss | [Probe 03](PROBE-03.md) pairs narrowing slots with widening slots and proves the original four-run kink almost surely leaves the short-width class. Matching successful moves gives the same jump kernel at fixed size, not the same timing during growth. |

| 2026-12-07 | Exact transport witness and finite growth result | [Probe 04](PROBE-04.md) moves a unique compact six-run pair two sites relative to the background. Its probability of remaining compact through doubling is only 0.54% with one random attempt per insertion. |

| 2026-12-07 | Effective-model control | [Probe 05](PROBE-05.md) binds a positional mode on an expanding grid with an imposed centre and coherent hopping. The classical equilibrium spreads and the uncoupled internal survival is unchanged. No atomic shell derived. |

| 2026-12-07 | Finite coupled-field result | [Probe 06](PROBE-06.md) lets a centre affect all occupied sites. It biases local reversals and improves compactness through doubling, but more than 98% of seeded trials still lose uninterrupted compactness. |

| 2026-12-07 | Exact growth-rule comparison | [Probe 07](PROBE-07.md) separates fixed-size instability from growth. A local homogeneous-neighbourhood rule sharply improves persistence under random attempts and permits relative motion during growth, but frequent reversals still destroy most pairs. |

| 2026-12-07 | Exact matched encounter | [Probe 08](PROBE-08.md) finds direct footprint exchange and width swaps between two compact pairs across a short gap. A local snapshot can also offer overlapping candidates; neither finding establishes a species label. |

| 2026-12-07 | Exact readout obstruction and control | [Probe 09](PROBE-09.md) shows that clean encounters can exchange roles without changing the whole unmarked snapshot. Complete oriented movies resolve the lifted state in these two preparations; movies that identify mirror frames can be ambiguous. |

| 2026-12-07 | Exact reduced-readout test | [Probe 10](PROBE-10.md) tracks both clean preparations from pooled 7- or 10-site oriented windows. Sparse full-ring views can lose identity; the near successful-move clock has a parity safeguard. |

| 2026-12-07 | Exact fixed-detector test | [Probe 11](PROBE-11.md) needs 25 contiguous sites to guarantee complete tracking with holds. Four observed sites can hide an exactly aligned role swap for the far pair. |

| 2026-12-07 | Exact two-detector comparison | [Probe 12](PROBE-12.md) reduces tracking coverage from 25 contiguous sites to 22 split across two windows, or 19 scattered sites, under the attempted clock. |

| 2026-12-07 | Growing encounter experiment | [Probe 13](PROBE-13.md) finds a clean width exchange and re-separation during growth, but only 122 of 100,000 near attempts survive the encounter through doubling under homogeneous insertion. |

| 2026-12-07 | Exact stretch-and-release test | [Probe 14](PROBE-14.md) finds recovery without simple undo, but recovery depends on the neighbouring run and does not show robust self-stabilisation. |

| 2026-12-07 | Label-blind stabilisation test | [Probe 15](PROBE-15.md) finds that a short-range wall attraction improves compact survival without preventing transport, but does not improve repair after stretching on the two larger rings. |

| 2026-12-07 | Shape sweep and growth test | [Probe 16](PROBE-16.md) finds improved compactness in all 60 tested preparations, but the best growth survival is below 0.07% and 18 fixed preparations cannot translate compactly. |

| 2026-12-07 | Five-site reversal test | [Probe 17](PROBE-17.md) opens compact transport in all 18 previously blocked layouts, but generally reduces persistence for layouts that already moved. |

| 2026-12-07 | Selective five-site reversal test | [Probe 18](PROBE-18.md) finds that slides free six of 18 stuck layouts and improve average persistence, while the other five-site moves free all 18 at a much steeper stability cost. |

| 2026-12-07 | Prime-size and return-phase comparison | [Probe 19](PROBE-19.md) finds a genuine cyclic coverage effect, but attributes the apparent prime-size mobility change to the placement of the extra site. |

| 2026-12-07 | Selective flip and absolute-motion control | [Probe 20](PROBE-20.md) opens all previously stuck layouts using two five-site motifs, but the last twelve require the exterior block to move along the way. |

| 2026-12-07 | Growing transport with site ancestry | [Probe 21](PROBE-21.md) verifies a compact kink moving during doubling while the reference returns to its original sites, but finds low survival and a strong shape tradeoff. |

| 2026-12-07 | Survival mechanism and equal-width controls | [Probe 22](PROBE-22.md) separates initial and later move effects and shows that narrower configurations can have poorer survival prospects. |

| 2026-12-07 | Held-out short-horizon survival test | [Probe 23](PROBE-23.md) finds four-tick survival strongly predicts which same-width kink lasts longer across held-out shapes. |

| 2026-12-07 | Screened compact transport | [Probe 24](PROBE-24.md) finds a growing kink moving against an unchanged background, with a strict joint rate near 0.012% for the best candidate. |

| 2026-12-08 | Exact single-reversal recovery test | [Probe 25](PROBE-25.md) finds that a five-site reversal can leave width unchanged while sharply reducing recovery compared with a widening reversal. |

| 2026-12-08 | Unconditioned repeated motion and repair | [Probe 26](PROBE-26.md) confirms multiple compact move–deform–recover cycles with a site-label-blind tracker, but few remain compact at 48 ticks. |

| 2026-12-08 | Second-kink activation and copying control | [Probe 27](PROBE-27.md) rules out duplicate disjoint same-kind kinks in six runs and finds activation, but not supported copying, in eight. |

| 2026-12-08 | Independent local clocks and second-kink activation | [Probe 28](PROBE-28.md) removes the immediate seed effect but finds a small delayed near effect and a direct short-bridge channel even without a compact seed. |

| 2026-12-08 | First losses after verified transport | [Probe 29](PROBE-29.md) finds that a four-site reversal adding two sites to the middle gap is the leading compactness failure for the mobile layouts. |

| 2026-12-08 | Directional local stabilisation without banning moves | [Probe 30](PROBE-30.md) substantially increases verified compact transport at 48 ticks, but does not preserve mobility for every survivor or layout. |

| 2026-12-08 | Closed-loop test for static graph multiplicity | [Probe 31](PROBE-31.md) rules out an equilibrium multiplicity explanation for the exact directional kernel, without ruling out a dynamically generated bias. |

| 2026-12-08 | Chord counts and hidden vertex order | [Probe 32](PROBE-32.md) finds six versus four legal rewires behind the same binary ring, but no robust helpful bias in the growing host controls. |

| 2026-12-08 | Matched hidden-chord repair forecast | [Probe 33](PROBE-33.md) finds unequal repair odds behind identical colours and equal move counts; the fraction of narrowing moves predicts much of the difference. |

| 2026-12-08 | Naturally grown, matched repair forecasts | [Probe 34](PROBE-34.md) finds the narrowing-move fraction predicts separated repair odds on genuinely growing histories, without an added bias. |

| 2026-12-08 | Fixed-host repeatability benchmark and closeout | [Probe 35](PROBE-35.md) finds that compact translation is possible but no fresh checkpoint meets the 1% repeatability bar. |

Add one row per result, including null results. Link the rules, reproduction code and outputs; state what the readout actually distinguishes and what remains open.
