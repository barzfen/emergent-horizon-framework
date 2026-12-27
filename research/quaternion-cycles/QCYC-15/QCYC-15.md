# QCYC-15 — Transport the pair, carry the algebra

**Question:** instead of moving one vertex, can an entire opposite pair be replaced without losing the identity of the quaternion action on the remaining six vertices?

**Finding:** yes, under a proposed simultaneous four-edge relocation. Among 37,456,686 legal four-edge moves on the tested hosts, 188 preserve the complete permutation group under a pair replacement that fixes all six common vertices. Each has exactly one group-preserving orientation; 152 of these are actual nonisomorphic host changes, not relabels. This differs from QCYC-14's one-member handoffs, which never preserve the old centre under the analogous fixed-overlap bijection. Repeated directed travel is still not demonstrated. The move rule, the selector and the matching are toy-model proposals, not native EHF dynamics or physical transport.

## Preparation and exact meaning of carry

The initial 12 saved n=10–12 cases are the selected QCYC-12 stationary path snapshots used in QCYC-13/14. Add 96 new labelled seed cases, 12 each at n=10 and n=11 per four QCYC-12 growth policies. These are *conditional* samples: start from the saved positive n=9 seed pools, continue ordinary growth, retain only positive samples with unique labelled hosts per policy and size; n=11 is continued from a positive n=10. PRNG seed 20261225150+policy; attempts 784, 20,746, 12,290, 1,986 respectively. They are not independent draws from triangle growth, and some may be structurally equivalent across pools. No pair or target controls growth. Whole-host Q8 recognition as in QCYC-14 (no seven-intrinsic-class gate).

For old patch S and new patch T, require:
1. |S ∩ T| = 6.
2. The two departing vertices form a pair under the unique old central involution Z, and the two arriving vertices form a pair under the unique new central involution.
3. Fix the six shared vertices individually. Test the only two bijections f from S to T that send the two departing vertices to the two arriving vertices. Compare **every** element: f G_old f⁻¹ = G_new (as sets of eight permutations). This guarantees the central involution carries too. It is a stronger test than abstract group isomorphism: any Q8 group is abstractly Q8.
4. Check exact whole-host graph isomorphism independently, with no labels fixed, to distinguish genuine graph change from a merely renamed state. The pair matching is a retrospective best-case algebra comparison, not a physical coupling or a claim of native observer identification. A matching bijection would induce an isometric conjugacy on the real signed opposite-pair difference spaces, if those spaces are chosen as in QCYC-07; it is not a derivation of amplitudes or real-time quantum transport.

## Stage 1: small generic edits fail

All legal checks preserve simple undirected Hamiltonian hosts. Rule legality is never based on a tracked pair or Q8 score.

| Rule | Legal seed-action pairs | Two-member overlap | Opposite-pair replacement | Full group carry |
|---|---:|---:|---:|---:|
| Degree-preserving two-edge switch | 6,648 | 0 | 0 | 0 |
| Local slide (anchor unchanged; old and new endpoints adjacent) | 11,511 | 0 | 0 | 0 |
| Single-edge relocation on connected support of 3–4 vertices (includes slides) | 38,136 | not counted | not counted | 0 |
| Simultaneous two-edge relocation on connected support up to 8 vertices | 7,453,702 | 70 | 70 | 0 |

For the 70 pair replacements under two-edge relocation, no centre carry, hence no full-group carry. The one-edge relocation implementation uses direct centre symmetry screening; zero proposed carried-centre successors. Counts of overlapping rule families should not be added as distinct actions.

## Stage 2: derive a sharper search, then test a generic rule independently

Fix a candidate pair replacement and its carried centre Z'. Edges of the host partition into orbits of size 1 or 2 under Z'. A two-edge orbit containing exactly one present edge must be repaired (either remove its present edge or add its missing edge), so r such asymmetric orbits require at least r bit toggles. With an equal number of removals and insertions, r/2 of each suffice to make Z' an automorphism if r is even. A balanced minimal repair is not automatically Hamiltonian, connected, or compatible with a full carried group. This is a target-aware *analysis* of possible endpoints, not a proposed update law.

Among 928 possible opposite-pair substitutions in the 108 seed cases, ceil(r/2) has histogram {2:178,3:240,4:172,5:166,6:100,7:58,8:14}. Of these, 688 have even r; 240 odd-r candidates are excluded from this minimal-repair screen because a balanced repair requires at least one additional toggle. Enumerating all 171,364 equal-count repairs that toggle exactly the asymmetric orbits in the even-r cohort finds 3,432 full group carries; 3,216 have connected affected support before/after. The smallest connected, degree-multiset-changing example removes four edges and adds four on six vertices. This search suggests a generic rule to test; its outcome must not be confused with unbiased discovery.

**Generic rule:** select k distinct existing edges and k distinct absent edges, replace all simultaneously, require the set of changed endpoints to contain at most six vertices and induce a connected subgraph before/after. Preserve existence of a Hamiltonian cycle. No pair or algebra enters legality. This is reversible and does not require admissible intermediate microscopic moves. Enumerate all possible edits from every host. For speed, the *readout* tests the necessary carried-centre symmetry using edge orbits before computing the group explicitly; it excludes no possible qualifying handoff.

| k | Legal seed-action pairs | Carried Z' symmetry (not necessarily Q8) | Full group carry | Nonisomorphic carries |
|---|---:|---:|---:|---:|
|3|29,680,187|6,416|0|0|
|4|37,456,686|8,472|188|152|

The four-edge results comprise 36 in the prior 12 cases (28 nonisomorphic) and 152 in the 96 new conditional cases (124 nonisomorphic). All 188 have **exactly one** of the two pair orientations that conjugates the complete group. 36 are exact outgoing/incoming pair swaps of the whole host; the other 152 are nonisomorphic (148 have different degree multisets and four have identical degree multisets but fail explicit adjacency-preserving isomorphism). Independent cropped-graph checks also find Q8 on both ends of all 188 using local degrees: no broad-only loosened criterion is needed for these examples. Counts represent legal seed-action pairs, not a trajectory distribution or independent sample probability. Pooled nonisomorphic fraction 152/37,456,686 ≈ 0.000406% (1 in 246,426); not a measured natural transport rate.

## Stage 3: can it keep travelling?

For every one of the eight first full-group pair handoffs at n=12 from the baseline seeds (four nonisomorphic, four isomorphic), exhaustively enumerate the same generic k=4, support <=6 rule on the new graph. 8,850,162 legal second seed-action pairs, 1,136 with carried-centre symmetry, 32 complete-group carries. Each again has one orientation. No two-step route displaces four original members (the strongest net-two-pair travel condition).
- 16 paths end at overlap six: all second changes are whole-host isomorphisms.
- 16 paths end at overlap eight (original subset). Eight of these have two nonisomorphic consecutive transitions; four return to the *exact* starting host and four return to an isomorphic but differently wired labelled host. The other eight are relabellings throughout.
- In repeat-witness.json the whole action is carried twice, the second move is not merely undoing the first exact edge edit, but it still returns to the original patch. The composition of the two matching maps also carries the full group. In this witness vertex 1 maps to 10 and vertex 2 to 9, then 9 maps to 1 and 10 to 2. The composition exchanges 1 and 2 while fixing the other six; the starting central pairing returns, but the full labelled group is conjugated by this transposition rather than equal under the identity map. The final host is isomorphic to the initial host, but has different labelled edges. This is a stronger pair-exchange loop with a nontrivial composed map, not transport away from the original patch or evidence of physical holonomy.

## Interpretation and next steps

QCYC-14 retained Q8 at both endpoints but did not carry the actual central pairing under fixed shared identities. QCYC-15 shows that a pair can transfer and the **complete group of actions** can transfer with it, by a unique orientation and genuine structural change. This is a concrete mathematical bridge; do not infer that the graph's ordinary updates cause this or that an observer has access to the bijection. The four-edge edit is a larger atomic change than previous EHF moves and was identified through an exploratory orbit analysis. The exhaustive generic screen prevents handpicked examples from being mistaken for prevalence. It still does not establish sustained movement, robust physical identity, or Lorentz/quantum dynamics.

Next: test whether a native sequence of smaller admissible updates can implement such a four-edge event without losing the carried action, or whether another structural mechanism can repeat a genuinely nonisomorphic pair transfer away from the original patch.

## Reproducibility

C++17 x86 BMI2 exact bitset implementation reuses previous engine; Python verification independently enumerates Hamiltonian cycles, computes full group closure and conjugates each group element via both bijections. Explicit adjacency backtracking distinguishes isomorphism. It verifies every one of the 188 generic first and 32 second group-carry transitions, rule legality and the second-map composition. The first two-stage analysis runs are deliberately reported separately from the generic rule screen.

```sh
for src in pair orbit generic single second; do
  g++ -O3 -mbmi2 -std=c++17 "$src.cpp" -o "$src"
done
./pair 0 > base.csv
./pair 1 > fresh.csv 2> fresh.log
./orbit > orbit.csv
./generic 76 64 generic-base > generic-base.csv
./generic 172 76 generic-fresh > generic-fresh.csv
./single 172 64 single > single.csv
python3 prepare.py
./second 8 0 second > second.csv
python3 verify.py > verify.log
python3 verify_second.py > verify-second.log
```
Input files include previously saved seeds and host list, plus the conditional fresh host list; outputs include all exact group handoffs, seed-index labels, denominators and witnesses.
