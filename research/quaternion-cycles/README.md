# Quaternion cycles, algebraic transport and graph records

Working EHF research. The probes below are mathematical toy models or conditioned graph experiments, not established particle, spin, field or quantum-hardware results. Each note records its assumptions. Preserve negative results and distinguish native rules from supplied selection policies.

## Reading and reproducing the series

- [QCYC-01](QCYC-01.md): quaternion Hamiltonian tours and the inverse-edge control; [verifier](verify-qcyc-01.cjs).
- [Illustrated compendium, QCYC-01–22 (PDF)](QCYC-01-to-22-compendium.pdf).
- [Animation inventory](ANIMATIONS.md) ([42 published MP4s and combined ZIP](https://github.com/barzfen/emergent-horizon-framework/releases/tag/quaternion-cycle-bridge-animations-v1), rather than embedded in Git history).
- Download the archive for each probe and extract it into a fresh directory before executing the commands in the research note. Archives retain code and inputs, including dependencies from earlier experiments. Use the checksums in [SHA256SUMS](SHA256SUMS) to verify downloads.

| Probe | Research note | Exact reproduction archive |
| --- | --- | --- |
| QCYC-02 | [Note](QCYC-02/QCYC-02.md) | [Code and data](QCYC-02/EHF-QCYC-02.zip) |
| QCYC-03 | [Note](QCYC-03/QCYC-03.md) | [Code and data](QCYC-03/EHF-QCYC-03.zip) |
| QCYC-04 | [Note](QCYC-04/QCYC-04.md) | [Code and data](QCYC-04/EHF-QCYC-04.zip) |
| QCYC-05 | [Note](QCYC-05/QCYC-05.md) | [Code and data](QCYC-05/EHF-QCYC-05.zip) |
| QCYC-06 | [Note](QCYC-06/QCYC-06.md) | [Code and data](QCYC-06/EHF-QCYC-06.zip) |
| QCYC-07 | [Note](QCYC-07/QCYC-07.md) | [Code and data](QCYC-07/EHF-QCYC-07.zip) |
| QCYC-08 | [Note](QCYC-08/QCYC-08.md) | [Code and data](QCYC-08/EHF-QCYC-08.zip) |
| QCYC-09 | [Note](QCYC-09/QCYC-09.md) | [Code and data](QCYC-09/EHF-QCYC-09.zip) |
| QCYC-10 | [Note](QCYC-10/QCYC-10.md) | [Code and data](QCYC-10/EHF-QCYC-10.zip) |
| QCYC-11 | [Note](QCYC-11/QCYC-11.md) | [Code and data](QCYC-11/EHF-QCYC-11.zip) |
| QCYC-12 | [Note](QCYC-12/QCYC-12.md) | [Code and data](QCYC-12/EHF-QCYC-12.zip) |
| QCYC-13 | [Note](QCYC-13/QCYC-13.md) | [Code and data](QCYC-13/EHF-QCYC-13.zip) |
| QCYC-14 | [Note](QCYC-14/QCYC-14.md) | [Code and data](QCYC-14/EHF-QCYC-14.zip) |
| QCYC-15 | [Note](QCYC-15/QCYC-15.md) | [Code and data](QCYC-15/EHF-QCYC-15.zip) |
| QCYC-16 | [Note](QCYC-16/QCYC-16.md) | [Code and data](QCYC-16/EHF-QCYC-16.zip) |
| QCYC-17 | [Note](QCYC-17/QCYC-17.md) | [Code and data](QCYC-17/EHF-QCYC-17.zip) |
| QCYC-18 | [Note](QCYC-18/QCYC-18.md) | [Code and data](QCYC-18/EHF-QCYC-18.zip) |
| QCYC-19 | [Note](QCYC-19/QCYC-19.md) | [Code and data](QCYC-19/EHF-QCYC-19.zip) |
| QCYC-20 | [Note](QCYC-20/QCYC-20.md) | [Code and data](QCYC-20/EHF-QCYC-20.zip) |
| QCYC-21 | [Note](QCYC-21/QCYC-21.md) | [Code and data](QCYC-21/EHF-QCYC-21.zip) |
| QCYC-22 | [Note](QCYC-22/QCYC-22.md) | [Code and data](QCYC-22/EHF-QCYC-22.zip) |
| BIQ-01 | [Note](BIQ-01/BIQ-01.md) | [Code and data](BIQ-01/EHF-BIQ-01.zip) |
| BRIDGE-01 | [Note](BRIDGE-01/BRIDGE-01.md) | [Code and data](BRIDGE-01/EHF-BRIDGE-01.zip) |
| BRIDGE-02 | [Note](BRIDGE-02/EHF_BRIDGE_02_Research_Note.md) | [Code and data](BRIDGE-02/EHF_BRIDGE_02_Reproducible.zip) |
| BRIDGE-03 | [Note](BRIDGE-03/EHF_BRIDGE_03_Research_Note.md) | [Code and data](BRIDGE-03/EHF_BRIDGE_03_Reproducible.zip) |
| BRIDGE-04 | [Note](BRIDGE-04/EHF_BRIDGE_04_Research_Note.md) | [Code and data](BRIDGE-04/EHF_BRIDGE_04_Reproducible.zip) |
| BRIDGE-05 | [Note](BRIDGE-05/EHF_BRIDGE_05_Research_Note.md) | [Code and data](BRIDGE-05/EHF_BRIDGE_05_Reproducible.zip) |
| BRIDGE-06 | [Note](BRIDGE-06/EHF_BRIDGE_06_Research_Note.md) | [Code and data](BRIDGE-06/EHF_BRIDGE_06_Reproducible.zip) |
| BRIDGE-07 | [Note](BRIDGE-07/EHF_BRIDGE_07_Research_Note.md) | [Code and data](BRIDGE-07/EHF_BRIDGE_07_Reproducible.zip) |
| BRIDGE-08 | [Note](BRIDGE-08/EHF_BRIDGE_08_Research_Note.md) | [Code and data](BRIDGE-08/EHF_BRIDGE_08_Reproducible.zip) |
| BRIDGE-09 | [Note](BRIDGE-09/EHF_BRIDGE_09_Research_Note.md) | [Code and data](BRIDGE-09/EHF_BRIDGE_09_Reproducible.zip) |
| BRIDGE-10 | [Note](BRIDGE-10/EHF_BRIDGE_10_Research_Note.md) | [Code and data](BRIDGE-10/EHF_BRIDGE_10_Reproducible.zip) |
| BRIDGE-11 | [Note](BRIDGE-11/EHF_BRIDGE_11_Research_Note.md) | [Code and data](BRIDGE-11/EHF_BRIDGE_11_Reproducible.zip) |
| BRIDGE-12 | [Note](BRIDGE-12/EHF_BRIDGE_12_Research_Note.md) | [Code and data](BRIDGE-12/EHF_BRIDGE_12_Reproducible.zip) |
| BRIDGE-13 | [Note](BRIDGE-13/EHF_BRIDGE_13_Research_Note.md) | [Code and data](BRIDGE-13/EHF_BRIDGE_13_Reproducible.zip) |
| BRIDGE-14 | [Note](BRIDGE-14/EHF_BRIDGE_14_Research_Note.md) | [Code and data](BRIDGE-14/EHF_BRIDGE_14_Reproducible.zip) |
| BRIDGE-15 | [Note](BRIDGE-15/EHF_BRIDGE_15_Research_Note.md) | [Code and data](BRIDGE-15/EHF_BRIDGE_15_Reproducible.zip) |
| BRIDGE-16 | [Note](BRIDGE-16/EHF_BRIDGE_16_Research_Note.md) | [Code and data](BRIDGE-16/EHF_BRIDGE_16_Reproducible.zip) |
| BRIDGE-17 | [Note](BRIDGE-17/EHF_BRIDGE_17_Research_Note.md) | [Code and data](BRIDGE-17/EHF_BRIDGE_17_Reproducible.zip) |
| BRIDGE-18 | [Note](BRIDGE-18/EHF_BRIDGE_18_Research_Note.md) | [Code and data](BRIDGE-18/EHF_BRIDGE_18_Reproducible.zip) |
| BRIDGE-19 | [Note](BRIDGE-19/EHF_BRIDGE_19_Research_Note.md) | [Code and data](BRIDGE-19/EHF_BRIDGE_19_Reproducible.zip) |
| BRIDGE-20 | [Note](BRIDGE-20/EHF_BRIDGE_20_Research_Note.md) | [Code and data](BRIDGE-20/EHF_BRIDGE_20_Reproducible.zip) |
| BRIDGE-21 | [Note](BRIDGE-21/EHF_BRIDGE_21_Research_Note.md) | [Code and data](BRIDGE-21/EHF_BRIDGE_21_Reproducible.zip) |
| BRIDGE-22 | [Note](BRIDGE-22/EHF_BRIDGE_22_Research_Note.md) | [Code and data](BRIDGE-22/EHF_BRIDGE_22_Reproducible.zip) |
| BRIDGE-23 | [Note](BRIDGE-23/EHF_BRIDGE_23_Research_Note.md) | [Code and data](BRIDGE-23/EHF_BRIDGE_23_Reproducible.zip) |
| BRIDGE-24 | [Note](BRIDGE-24/EHF_BRIDGE_24_Research_Note.md) | [Code and data](BRIDGE-24/EHF_BRIDGE_24_Reproducible.zip) |
| COLD-CASE-01 | [Note](COLD-CASE-01/EHF_COLD_CASE_01_Research_Note.md) | [Code and data](COLD-CASE-01/EHF_COLD_CASE_01_Reproducible.zip) |
| MUSE-AUDIT | [Note](MUSE-AUDIT/EHF_MUSE_Local_Persistence_Audit.md) | [Code and data](MUSE-AUDIT/EHF_MUSE_Local_Persistence_Audit.zip) |

## Current result and next question

BRIDGE-24 replaces the stored source-shape template with comparisons to a fixed, prepared receiver graph. Across 112 runs and 3,200 edits, 134/134 receiver-guided recovery triggers reproduce the original Q8. Of these, 113 have a different starting-shape signature. In the 48 re-embedded runs, strict complete cycles increase from 7 to 51 and consecutive strict-cycle runs from 0 to 10. No autonomous particle claim follows. The next test is whether the identity survives when the receiver is also allowed to evolve. See [BRIDGE-24](BRIDGE-24/EHF_BRIDGE_24_Research_Note.md) and [the top-level handover](../../HANDOVER.md).
