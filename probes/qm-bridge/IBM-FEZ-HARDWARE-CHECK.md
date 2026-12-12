# IBM Fez hardware check: LR3 and LR2 circuit order

**Run:** reported 2 December 2026 UTC (3 December in Brisbane). **Backend:** `ibm_fez` (physical IBM Quantum processor). **Job:** `dc82uknm9nnc73d8b0bg`. **Shots:** 2,048 per circuit. This is an archived hardware check, not a new submission.

## What ran

Four six-qubit circuits, labelled `LR3_AB`, `LR3_BA`, `LR2_AB`, and `LR2_BA`, were transpiled for the backend and submitted together with Qiskit Runtime SamplerV2. AB and BA refer to the two operation orders in the supplied circuit. The ideal comparison used the original circuits and matched their measurement wiring to the hardware bit strings.

## Hardware results and ideal comparison

Total variation distance (TVD) is half the sum of the absolute differences between the two outcome distributions. “Odd-site rate” means at least one of classical bits 1, 3 or 5 was set, indexing from the right starting at bit 0. This is not a parity test.

| Circuit pair | Hardware TVD | Ideal TVD | Hardware odd-site rate, AB / BA | Ideal odd-site rate, AB / BA |
| --- | ---: | ---: | ---: | ---: |
| LR3 | 0.1621 | 0.1504 | 0.29% / 0.20% | 0.00% / 0.00% |
| LR2 | 0.1382 | 0.1504 | 25.39% / 12.65% | 22.90% / 7.86% |

For LR3, `000100` fell from **469/2,048** under AB to **161/2,048** under BA: a drop of **15.04 percentage points**. The ideal replay predicts **22.90% → 7.86%**, also a 15.04-point drop at the recorded precision. That agreement is for this outcome, not the full distribution. The LR2 ideal replay predicts **76.56% → 91.61%** for `000100`; hardware gave **1,446/2,048 → 1,702/2,048** (70.61% → 83.11%).

### Top three recorded counts (not complete histograms)

| Circuit | Most frequent | Second | Third |
| --- | --- | --- | --- |
| LR3_AB | `010000`: 1438 | `000100`: 469 | `000000`: 31 |
| LR3_BA | `010000`: 1725 | `000100`: 161 | `000000`: 52 |
| LR2_AB | `000100`: 1446 | `000010`: 454 | `000000`: 39 |
| LR2_BA | `000100`: 1702 | `000010`: 199 | `000101`: 34 |

## Scope and provenance

The job ID, counts and summary statistics were transcribed from the experiment's terminal record. This note does not archive the complete histograms, original circuit file, transpiled circuits or device calibration. The reported hardware TVDs use the full run results and cannot be recomputed from the top-three counts alone. No QPU time was used to prepare this note.

The result checks an order-sensitive readout in the **supplied circuit** on physical hardware. It does not show that native EHF rules generate quantum dynamics, that the order effect lacks a classical explanation, or that a Bell inequality was violated. See the [QM bridge index](README.md) for the separate classical controls.
