# QCYC-09 — Unbiased growth: retention versus deletion

25 December 2026 (Brisbane). Finite eight-vertex toy model. Continuation of QCYC-08 (reachable quaternion-compatible graphs under mixed split-edge retention). The selector from QCYC-07 is unchanged. This is not a derivation of physical quaternions or a natural dynamical rule.

## Protocol (fixed before running)

From K3, at each of five insertions choose uniformly from the distinct edges appearing in at least one spanning cycle of the current graph (not uniformly from cycles). Independently choose one of three newborn attachments: endpoints only, endpoints plus common neighbours, endpoints plus union of neighbours; probability 1/3 each. Independently remove the split edge with probability p (computed after the attachment neighbourhood is determined); otherwise retain it. Any chosen edge can be replaced by two new edges, preserving a spanning cycle. Other existing edges are never changed.

The growth engine receives no target labels or quaternion tests. Only at eight vertices is the final host compared, up to exact relabelling, with the seven exhaustive QCYC-07 positive graph classes. We use 200,000 trials per deletion probability p in {0, .10, .25, .50, .75, .90, 1}, independent fixed pseudorandom seeds 20261225 + grid index (1.4 million trials total). The exact-rate calculation is independent of the Monte Carlo.

## Forward simulation and exact predictions

| Delete probability | Target 1 | Target 2 | Target 3 | Targets 4–7 | Total observed / 200,000 | Exact expected count | Exact hit rate |
|---:|---:|---:|---:|---:|---:|---:|---:|
|0%|0|0|0|0|0|0|0%|
|10%|1|0|0|0|1|0.86|0.0004299%|
|25%|5|3|0|0|8|6.64|0.0033192%|
|50%|14|1|1|0|16|21.43|0.0107137%|
|75%|19|0|4|0|23|20.03|0.0100152%|
|90%|3|0|2|0|5|7.84|0.0039219%|
|100%|0|0|0|0|0|0|0%|

Total: 53 hits in 1,400,000 trials across the mixed grid, 56.80 expected. All three reachable classes appeared. Their observed totals were 42, 4, 7. All seven classes' exact labelled orbits were generated (75,600 distinct graphs across the seven). No positives under either extreme, exactly as QCYC-08 predicted. The 75% setting had more sampled hits than 50%, but the exact probabilities order these differently. Sparse samples must not select the optimum by themselves.

## Exact probability, not a fitted curve

Let p be the probability of deleting the selected old edge at each independent insertion; q = 1-p. For a labelled final host, enumerate all reverse histories as in QCYC-08. Weight each admissible parent step by 1/(3E), where E is the number of distinct edges in any Hamiltonian cycle of that parent. Three named attachment modes are counted separately, even when they produce identical wiring. Accumulate rational coefficients according to the number k of deletions; each coefficient multiplies p^k q^(5-k).

Relabel the final vertices uniformly at random. The initial unordered labelled triangle and subsequent birth order occur with probability 3!/8!. For a target orbit with automorphism group size |Aut|, multiply the fixed labelled target's reverse weighted sums by 8!/|Aut| * 3!/8! = 6/|Aut|. This yields the following exact orbit probabilities:

- Target 1 (14 edges, 9 cycles): (2/729) p^3 q^2
- Target 2 (15 edges, 9 cycles): (29/109350) p^2 q^3 + (8/54675) p^3 q^2
- Target 3 (15 edges, 13 cycles): (19/69498) p^4 q
- Targets 4–7: zero

Total P(p) = (29/109350) p^2 q^3 + (158/54675) p^3 q^2 + (19/69498) p^4 q.

The exact model probability reaches its unique maximum at p ≈ 0.61558320, retention ≈ 0.38441680. Maximum P ≈ 0.0001204174 = 0.01204174%, or approximately one in 8,304 independent growth histories. Let x = p/q. Then P = (b x^2 + a x^3 + c x^4)/(1+x)^5 for b,a,c the respective coefficients above. On differentiating, the nonzero positive stationary points are roots of 2b + (3a-3b)x + (4c-2a)x^2 - c x^3. Its coefficients have one sign change, so with positive derivative near zero and negative derivative for large x there is exactly one positive root. The endpoints are zero.

An independent forward calculation starts at the triangle, propagates coefficient weights for all edge/mode/retain-delete choices, deduplicates graphs by birth-labelled adjacency at each size, and streams final outcomes. This is not a reverse enumeration. The intermediate distinct labelled graphs (including all retention patterns) are n=4: 10; n=5: 154; n=6: 3,531; n=7: 111,781. The total mass coefficients agree with (p+q)^5, namely 1,5,10,10,5,1, and all seven class coefficients agree with the exact rational calculation to <1e-13 absolute. This independently verifies normalisation, classification, and exact probabilities.

## Interpretation

We no longer need to hand-select a favourable sequence or reconstruct from a desired graph: unsteered growth under the proposed mixed rule can produce the same quaternion-compatible structures. However, the maximum hit rate is very low and arises under a specific stipulated stochastic policy at one size. It is not a universal forgetting ratio, a physical probability, a prediction of spin, or evidence for a natural EHF law. The fact that p=0 and p=1 have zero exact probability and interior p is nonzero says that some retained connections and some replaced connections are necessary for these targets under this particular policy.

Next, derive retention decisions from local topology (rather than external probability): candidate rules should be defined and tested across all histories, with controls and frequency denominators, and should not use the quaternion target in the decision. Reserve the distinct question of how the selected turns and antisymmetric amplitude sector become physical dynamics for later.

## Reproduction

Read protocol.md. Python 3 standard library and C++17 compiler:
```sh
python exact.py
g++ -O3 -std=c++17 monte_carlo.cpp -o monte_carlo
./monte_carlo > monte_carlo.csv
g++ -O3 -std=c++17 forward_check.cpp -o forward_check
./forward_check > forward_check.csv
python check.py
```
Exact fractions and full per-class grid predictions: exact.json. Full Monte Carlo counts: monte_carlo.csv. Independent forward coefficient check: forward_check.csv and check.py. qcyc07-classes.json records seven input graph representatives; targets.txt is generated by exact.py.
