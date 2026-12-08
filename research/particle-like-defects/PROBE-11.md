# Defect probe 11: one stationary window

**Animation:** [The four-site blind spot (MP4)](https://github.com/barzfen/emergent-horizon-framework/releases/download/particle-defect-animations-v1/probe-11-the-four-site-blind-spot.mp4).

https://github.com/user-attachments/assets/5422b86e-65fc-4e13-a9ff-e23b7cef6b80

**Status:** Exact finite observation test, extending [Probe 10](PROBE-10.md). Same clean sector, fixed 28-site ring and near and far seeds. No growth or quantum hardware.

## Model and observer

Put a stationary detector over k consecutive sites. At each tick it reads their oriented bits in order. It does not scan around the ring, follow the kink, or see run indices. The initial assignment and alignment are known. The detector defines a fixed reference; it does not change the reversal rule. Track the absolute site of the beginning of run 0 as well as the lifted run lengths, then verify each successor by a literal cyclic reversal at its laboratory-frame slot. Retain the same clean-sector and clock definitions as Probe 10.

## How much does one window need?

| Clock | Single window for unique full lifted state | Pooled windows in Probe 10 (near / far) |
| --- | ---: | ---: |
| One random attempt per tick; holds possible | 25 of 28 sites | 7 / 10 |
| One successful reversal per tick | 24 of 28 sites | 7 / 10 |

Both seeds give the same fixed-window thresholds, for **all 28 sensor placements** relative to the starting run 0. The two columns measure different targets: a fixed-window observer is asked to recover the absolute lifted state, while the pooled observer has no absolute origin. However, in the origin-0 negative witnesses below the hidden alternatives even have *different shapes up to rotation*, so these failures are not just missing absolute coordinates.

For each k and placement, look for two distinct successors of any reachable lifted state that have the same window. Any first divergence must take such a fork. Conversely, any such fork gives a counterexample by sharing a prefix from the known initial state. Uniqueness holds indefinitely if no such fork exists.

**Short witness, near seed:** The detector sees sites 0–23. Both histories reverse at absolute slots 17, 26, 21. On tick 4 one holds, and the other reverses at slot 24. The hidden four-bit segment goes from `1000` to `0001`. The entire visible movie agrees, but the final ring shape differs. With successful updates only, a 23-site window still cannot distinguish reversals at slots 23 and 24 after the supplied six-move prefix.

## Can both histories end at the very same anchored ring with the roles exchanged?

This is a stricter failure than hiding a shape change. The product-graph search checks equal readings at every tick, starting from the same known state.

- **Far seed, sensor starting at site 0:** Four observed bits are insufficient. The script produces two 75-tick histories with matching detector views throughout, identical absolute binary endpoints, and A and B exchanged. Both histories consist entirely of successful reversals, so this witness works under either clock. Five bits at this placement rule out that particular *class* of failure (equal absolute endpoints with roles exchanged) under either clock, not all ambiguity. With 1, 2 and 3 bits the minimum swap-witness times are 29, 33 and 74 ticks respectively. Longer windows contain all shorter prefix readings, so a five-bit negative result extends to all longer windows at this placement.
- **Near seed:** No absolutely aligned role swap is reachable, regardless of sensor size or clock. This is a constraint of the model relative to the fixed reference, not proof that a one-site detector can track the kinks. All 672 reachable anchored lifts were checked (versus 3,080 for the far seed). For example, reaching the near seed's four-run rotation with the **same physical alignment** would require putting run 0 at site 17; that run vector is only reached at sites 3 modulo 4. Losing the absolute reference, as in Probe 09, makes this distinction invisible.

The script replays the swap witnesses and checks matching readings and equal absolute endpoints. The numbers apply only to these two seeds under the clean, fixed-size, noiseless dynamics. The next comparison is whether two or more separated stationary windows can recover the state at much lower total coverage, before testing growth.

```sh
node research/particle-like-defects/probe11.js
```
