# Defect addendum: can a travelling defect carry signed charge?

Date: 19 December 2026 (Australia/Brisbane). Research direction: Barry Fensom; analysis and verification assisted by ChatGPT.

**Result:** The recorded binary traveller carries no net signed boundary excess. In the separate proper three-colour model, a compact pair of opposite excesses can travel without disappearing. A charged translation control is forbidden by the fixed-ring first moment. This is not a derivation of electric charge, binding, or a particle species.

## 1. Measure the actual binary traveller

Replay trial 1006490 with the unchanged radius-six 36-site host and random move order from [Probe 35](PROBE-35.md). Take all 23 frames from ticks 25 through 47 of the reported first compact leg. A width-seven ordered (3,2,2) footprint returns three slots to the left, from 14 to 11. The signed boundary field from [WHEELER-21](../../probes/wheeler/WHEELER-21.md) is obtained by subtracting the bit before each edge from the bit after it. Score all edges from the left exterior bit through the right exterior bit, including both seams. Every frame has signed sum 0 and unsigned wall count 4; maximum width is 8. Neither the score nor vertex identity changes the moves.

This zero is exact for any interval whose two exterior bits agree: the differences telescope to right bit minus left bit. It is not a low success rate and another such binary replay cannot rescue this particular charge candidate. A single interface across different exterior phases may have a sign, but this finite two-patch traveller is not such an interface.

## 2. Independent three-colour control

Use only legal nontrivial LR3 reversals on a fixed proper cyclic three-colour word. Encode reverse-colour steps as 1 and forward steps as 0 on the edges. The existing [TRI-03](../cbb-binary/TRI-03-winding-conservation.md) and [CROSS-38](../cbb-binary/CROSS-38-cyclic-dipole-and-transport.md) give conservation of the number of 1s and of the slot-weighted sum modulo the ring length. The legal rewrite is 0110 ↔ 1001; both sides occupy two positions with the same sum. Independently verified on 768 legal directed moves among 672 proper rings of sizes 5–10 with slot 0 initially fixed to colour 0.

Take the twelve-edge alternating reference 010101010101, and start with 010110010101. Against that fixed reference the excesses are +1 at edge 4 and −1 at edge 5 (positions zero-based). The admissible three-slot colour reversals at vertex starts 3, 1, 11, 9, 7, 5 move both excesses two edges left each step and close the circuit. The pairs of edge slots are (4,5), (2,3), (0,1), (10,11), (8,9), (6,7), (4,5). No marks or dynamics were added; the alternating reference is a scoring convention fixed in advance. This demonstrates a repeatable route, not a guaranteed direction under random updates or a mechanism of physical attraction.

**Charged comparison:** Add excess 1s at edges 0,2,4 of the same reference, then ask for the rigidly translated endpoint at 2,4,6. Both are valid closed colour rings with signed colour winding −2. The first moment changes from 6 to 0 modulo 12, so no legal LR3 path connects them, even with intermediate deformation. In general on a period-two background unchanged at both endpoints, a rigid shift by an even displacement d of a packet with sum of excesses E changes the first moment by dE modulo n. If this is nonzero, translating that packet alone is impossible. This does not rule out compensating rearrangements, shifts with dE = 0 modulo n, other rule sets or growth.

The original binary kink and the three-colour neutral pair are different objects in different models. The next test worth doing is whether a nonzero local excess can move while its compensating change is tracked elsewhere, rather than assigning the moving pair a sign by hand.

Run `node research/particle-like-defects/verify-charge-transport.cjs` from the repository root.
