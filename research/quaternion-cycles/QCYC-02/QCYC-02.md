# QCYC-02 — Native LR3 return loops: order four without anticommutation

Date: 23 December 2026 (Australia/Brisbane). Status: exact mathematical obstruction and finite verification. Not a physical-spin or quaternion claim.

## Setup

Use the existing EHF three-colour separation-admissible ring ([TRI-03](https://github.com/barzfen/emergent-horizon-framework/blob/main/research/cbb-binary/TRI-03-winding-conservation.md)). LR3 reverses a length-three block modulo n, retaining only colour-changing moves that keep neighbouring colours different. Use n >= 5, fixed oriented slots, and exact rooted colour-word returns (no quotient by reflection, rotation, or global colour permutation). Vertex identity is retained solely for auditing, not for move legality.

## Order-four witness

On the ten-vertex word `0201010101`, use zero-based block starts 1, 3, 5, 7, 9. The sole colour-2 vertex moves across the four colour-1 vertices on the odd-position track and returns to its start. Each move remains admissible. The visible colour word returns after five moves, but its four colour-1 vertex identities rotate cyclically by one place. Four repetitions restore every identity, while the first three do not. This is a prescribed legal route, not demonstrated autonomous motion or an operational identity detector.

## All-size obstruction

The outer two slots of each LR3 block are neighbours on the stride-two graph with edges {i, i+2 mod n}. That graph consists of one cycle for odd n and two cycles for even n. Every accepted LR3 exchanges two adjacent vertices on a stride-two track and the exchanged vertices have different colours. Equal-colour vertices never pass one another within a track, so their cyclic order is invariant.

After an exact return to the initial colour word, the slot permutation preserves the positions of each colour within each stride component. As it also preserves cyclic order, it is a cyclic rotation of those positions. The full permutation belongs to a direct product of cyclic rotation groups, one per colour and stride component. These permutations all commute. Two such return loops therefore cannot generate an anticommuting quaternion group by native vertex-permutation composition, despite the presence of order-four loops.

This conclusion is limited to the specified fixed-slot model and colour-only legality. It does not cover longer reversals, growth, supplied phases, an independently justified observer quotient, or other history-sensitive state.

## Verification

The included standalone verifier enumerates all proper oriented, position-indexed colour words of sizes 5 through 12. In each connected component, a spanning tree carries vertex identities along root-to-state paths. For each directed accepted reversal, close the route by returning along the inverse spanning-tree path and check that the resulting identity permutation is a cyclic shift in every colour-stride group. Such fundamental loops generate the closed walks; the all-size proof does not depend on enumeration.

- 8,160 colour states
- 11,268 directed accepted reversals
- 564 directed fundamental-loop occurrences with nonidentity permutations, not unique group elements
- 144 order-four occurrences (48 at n=10 and 96 at n=12)
- All checked permutations obey the cyclic-shift constraint.

Run: `node verify-qcyc-02.cjs`

The next useful probe is whether an already documented longer reversal rule lets equal-colour vertices change order and produces noncommuting closed routes without supplying quaternion labels or multiplication.

